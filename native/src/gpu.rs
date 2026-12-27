//! The graphics card: what a page can create there, and the programs it runs.
use glslang::{
    Compiler, CompilerOptions, ShaderInput, ShaderSource, ShaderStage, SourceLanguage,
    SpirvVersion, Target, VulkanVersion,
};
use serde::Deserialize;
use std::{collections::HashMap, ops::Range};
use wgpu::{util::DeviceExt, BufferUsages as Use, Features};

/// The card and the queue that feeds it.
pub struct Card {
    device: wgpu::Device,
    queue: wgpu::Queue,
    /// Nanoseconds per tick of its clock.
    tick: f32,
}

impl Card {
    /// The strongest card, if it has cores for ray tracing. PHOTOREAL_RTX_SOFTWARE accepts one imitated by the
    /// processor, slow, for the tests.
    pub fn open() -> Result<Self, String> {
        let mut settings = wgpu::InstanceDescriptor::new_without_display_handle();
        settings.backends = wgpu::Backends::VULKAN;
        settings.flags = wgpu::InstanceFlags::empty();
        let adapter = pollster::block_on(wgpu::Instance::new(settings).request_adapter(
            &wgpu::RequestAdapterOptions {
                power_preference: wgpu::PowerPreference::HighPerformance,
                ..Default::default()
            },
        ))
        .map_err(|e| e.to_string())?;
        let info = adapter.get_info();
        let needed = Features::EXPERIMENTAL_RAY_QUERY
            | Features::PASSTHROUGH_SHADERS
            | Features::TIMESTAMP_QUERY;
        if !adapter.features().contains(needed) {
            return Err(format!("{}: no hardware ray tracing", info.name));
        }
        if info.device_type == wgpu::DeviceType::Cpu
            && std::env::var("PHOTOREAL_RTX_SOFTWARE").is_err()
        {
            return Err(format!("{}: not a graphics card", info.name));
        }
        let (device, queue) = pollster::block_on(adapter.request_device(&wgpu::DeviceDescriptor {
            required_features: needed,
            required_limits: adapter.limits(),
            // SAFETY: wgpu still calls ray tracing experimental, and asks for this explicit consent
            experimental_features: unsafe { wgpu::ExperimentalFeatures::enabled() },
            ..Default::default()
        }))
        .map_err(|e| e.to_string())?;
        eprintln!("{} {}", info.name, info.driver_info);
        let tick = queue.get_timestamp_period();
        Ok(Self {
            device,
            queue,
            tick,
        })
    }
}

/// What the page can ask. `at` and `size` place its data in the message, in bytes.
#[derive(Deserialize)]
#[serde(tag = "op", rename_all = "lowercase")]
pub enum Op {
    /// Room for `length` bytes, at zero.
    Buffer { name: String, length: u64 },
    /// Writes into a buffer, from `to`. What runs before is sent to the card on its own: between two parts of a long
    /// work, it can draw an image of the game.
    Write {
        name: String,
        #[serde(default)]
        to: u64,
        at: usize,
        size: usize,
    },
    /// An image of `width` × `height` pixels, of `format`, with all its levels one after the other.
    Texture {
        name: String,
        width: u32,
        height: u32,
        format: wgpu::TextureFormat,
        levels: u32,
        at: usize,
        size: usize,
    },
    /// Triangles, nine floats each: first the opaque ones, then those a ray may cross, about which it asks.
    Mesh {
        name: String,
        opaque: u32,
        crossed: u32,
        at: usize,
    },
    /// Meshes put in place: three rows of four numbers, the last column being the translation.
    Scene {
        name: String,
        instances: Vec<Placed>,
    },
    /// A program and what it is bound to, in the order of its binding numbers.
    Program {
        name: String,
        source: String,
        binds: Vec<Bind>,
    },
    /// Runs a program over `groups`. `with`: what stands behind some of its names, for this time.
    Run {
        program: String,
        groups: [u32; 3],
        #[serde(default)]
        with: HashMap<String, String>,
    },
    /// Sends `size` bytes of a buffer back.
    Read { name: String, size: u64 },
}

fn every_ray() -> u8 {
    0xff
}

#[derive(Deserialize)]
pub struct Placed {
    mesh: String,
    matrix: [f32; 12],
    /// Read by the programs, on 24 bits.
    number: u32,
    /// Rays whose mask shares no bit with this one pass through.
    #[serde(default = "every_ray")]
    mask: u8,
}

#[derive(Deserialize, Clone)]
pub struct Bind {
    name: String,
    kind: Kind,
}

#[derive(Deserialize, Clone, Copy, PartialEq)]
#[serde(rename_all = "lowercase")]
enum Kind {
    Uniform,
    Read,
    Write,
    Texture,
    Repeat,
    Clamp,
    Scene,
}

impl Kind {
    fn layout(self) -> wgpu::BindingType {
        let buffer = |ty| wgpu::BindingType::Buffer {
            ty,
            has_dynamic_offset: false,
            min_binding_size: None,
        };
        match self {
            Self::Uniform => buffer(wgpu::BufferBindingType::Uniform),
            Self::Read => buffer(wgpu::BufferBindingType::Storage { read_only: true }),
            Self::Write => buffer(wgpu::BufferBindingType::Storage { read_only: false }),
            Self::Texture => wgpu::BindingType::Texture {
                sample_type: wgpu::TextureSampleType::Float { filterable: true },
                view_dimension: wgpu::TextureViewDimension::D2,
                multisampled: false,
            },
            Self::Repeat | Self::Clamp => {
                wgpu::BindingType::Sampler(wgpu::SamplerBindingType::Filtering)
            }
            Self::Scene => wgpu::BindingType::AccelerationStructure {
                vertex_return: false,
            },
        }
    }
}

struct Program {
    pipeline: wgpu::ComputePipeline,
    layout: wgpu::BindGroupLayout,
    binds: Vec<Bind>,
    groups: HashMap<Vec<String>, wgpu::BindGroup>,
}

/// The answer to a page: the bytes it wanted to read, and the time of each program, in milliseconds.
pub struct Done {
    pub data: Vec<u8>,
    pub times: Vec<f32>,
}

const TIMED: u32 = 64;

/// All that one page has created.
pub struct Gpu<'a> {
    card: &'a Card,
    buffers: HashMap<String, wgpu::Buffer>,
    textures: HashMap<String, wgpu::TextureView>,
    meshes: HashMap<String, wgpu::Blas>,
    scenes: HashMap<String, wgpu::Tlas>,
    programs: HashMap<String, Program>,
    repeat: wgpu::Sampler,
    clamp: wgpu::Sampler,
    clock: wgpu::QuerySet,
    ticks: wgpu::Buffer,
    staging: Option<wgpu::Buffer>,
}

impl<'a> Gpu<'a> {
    pub fn new(card: &'a Card) -> Self {
        let sampler = |mode| {
            card.device.create_sampler(&wgpu::SamplerDescriptor {
                address_mode_u: mode,
                address_mode_v: mode,
                mag_filter: wgpu::FilterMode::Linear,
                min_filter: wgpu::FilterMode::Linear,
                mipmap_filter: wgpu::MipmapFilterMode::Linear,
                ..Default::default()
            })
        };
        Self {
            card,
            buffers: HashMap::new(),
            textures: HashMap::new(),
            meshes: HashMap::new(),
            scenes: HashMap::new(),
            programs: HashMap::new(),
            repeat: sampler(wgpu::AddressMode::Repeat),
            clamp: sampler(wgpu::AddressMode::ClampToEdge),
            clock: card.device.create_query_set(&wgpu::QuerySetDescriptor {
                label: None,
                ty: wgpu::QueryType::Timestamp,
                count: TIMED * 2,
            }),
            ticks: card.device.create_buffer(&wgpu::BufferDescriptor {
                label: None,
                size: TIMED as u64 * 16,
                usage: Use::QUERY_RESOLVE | Use::COPY_SRC,
                mapped_at_creation: false,
            }),
            staging: None,
        }
    }

    /// Does all the page asks, in order, and waits for the end.
    pub fn run(&mut self, ops: Vec<Op>, data: &[u8]) -> Result<Done, String> {
        let errors = self
            .card
            .device
            .push_error_scope(wgpu::ErrorFilter::Validation);
        let done = self.follow(ops, data);
        match pollster::block_on(errors.pop()) {
            Some(e) => Err(e.to_string()),
            None => done,
        }
    }

    fn follow(&mut self, ops: Vec<Op>, data: &[u8]) -> Result<Done, String> {
        let card = self.card;
        let part = |at: usize, size: usize| {
            at.checked_add(size)
                .and_then(|end| data.get(at..end))
                .ok_or("data cut short")
        };
        let mut encoder = card.device.create_command_encoder(&Default::default());
        let (mut runs, mut sent, mut reads) = (0u32, 0u32, Vec::<(String, u64)>::new());
        for op in ops {
            match op {
                Op::Buffer { name, length } => {
                    let buffer = card.device.create_buffer(&wgpu::BufferDescriptor {
                        label: Some(&name),
                        size: length.next_multiple_of(16),
                        usage: Use::STORAGE | Use::UNIFORM | Use::COPY_SRC | Use::COPY_DST,
                        mapped_at_creation: false,
                    });
                    self.buffers.insert(name, buffer);
                    self.forget();
                }
                Op::Write { name, to, at, size } => {
                    if runs > sent {
                        let next = card.device.create_command_encoder(&Default::default());
                        card.queue
                            .submit([std::mem::replace(&mut encoder, next).finish()]);
                        sent = runs;
                    }
                    card.queue
                        .write_buffer(self.buffer(&name)?, to, part(at, size)?);
                }
                Op::Texture {
                    name,
                    width,
                    height,
                    format,
                    levels,
                    at,
                    size,
                } => {
                    let texture = card.device.create_texture_with_data(
                        &card.queue,
                        &wgpu::TextureDescriptor {
                            label: Some(&name),
                            size: wgpu::Extent3d {
                                width,
                                height,
                                depth_or_array_layers: 1,
                            },
                            mip_level_count: levels,
                            sample_count: 1,
                            dimension: wgpu::TextureDimension::D2,
                            format,
                            usage: wgpu::TextureUsages::TEXTURE_BINDING,
                            view_formats: &[],
                            texture_binding_view_dimension: None,
                        },
                        wgpu::util::TextureDataOrder::MipMajor,
                        part(at, size)?,
                    );
                    self.textures
                        .insert(name, texture.create_view(&Default::default()));
                    self.forget();
                }
                Op::Mesh {
                    name,
                    opaque,
                    crossed,
                    at,
                } => {
                    let size = (opaque as usize + crossed as usize) * 36;
                    let mesh = self.mesh(&mut encoder, opaque, crossed, part(at, size)?);
                    self.meshes.insert(name, mesh);
                }
                Op::Scene { name, instances } => self.place(&mut encoder, name, instances)?,
                Op::Program {
                    name,
                    source,
                    binds,
                } => {
                    let program = self
                        .program(&source, binds)
                        .map_err(|e| format!("{name}: {e}"))?;
                    self.programs.insert(name, program);
                }
                Op::Run {
                    program,
                    groups,
                    with,
                } => {
                    let key = self.gather(&program, &with)?;
                    let clock = (runs < TIMED).then(|| wgpu::ComputePassTimestampWrites {
                        query_set: &self.clock,
                        beginning_of_pass_write_index: Some(runs * 2),
                        end_of_pass_write_index: Some(runs * 2 + 1),
                    });
                    let p = &self.programs[&program];
                    let mut pass = encoder.begin_compute_pass(&wgpu::ComputePassDescriptor {
                        label: Some(&program),
                        timestamp_writes: clock,
                    });
                    pass.set_pipeline(&p.pipeline);
                    pass.set_bind_group(0, &p.groups[&key], &[]);
                    pass.dispatch_workgroups(groups[0], groups[1], groups[2]);
                    drop(pass);
                    runs += 1;
                }
                Op::Read { name, size } => reads.push((name, size)),
            }
        }
        self.finish(encoder, runs.min(TIMED), reads)
    }

    /// Sends the work to the card, waits for it and reads back what was asked, and the clock.
    fn finish(
        &mut self,
        mut encoder: wgpu::CommandEncoder,
        timed: u32,
        reads: Vec<(String, u64)>,
    ) -> Result<Done, String> {
        let card = self.card;
        let clock = timed as u64 * 16;
        let wanted: u64 = reads.iter().map(|r| r.1).sum();
        let total = wanted + clock;
        if self.staging.as_ref().is_none_or(|b| b.size() < total) {
            self.staging = Some(card.device.create_buffer(&wgpu::BufferDescriptor {
                label: Some("staging"),
                size: total.max(16),
                usage: Use::MAP_READ | Use::COPY_DST,
                mapped_at_creation: false,
            }));
        }
        let staging = self.staging.as_ref().unwrap();
        let mut to = 0;
        for (name, size) in &reads {
            encoder.copy_buffer_to_buffer(self.buffer(name)?, 0, staging, to, *size);
            to += size;
        }
        if timed > 0 {
            encoder.resolve_query_set(&self.clock, 0..timed * 2, &self.ticks, 0);
            encoder.copy_buffer_to_buffer(&self.ticks, 0, staging, to, clock);
        }
        card.queue.submit([encoder.finish()]);
        if total == 0 {
            return Ok(Done {
                data: vec![],
                times: vec![],
            });
        }
        staging
            .slice(..total)
            .map_async(wgpu::MapMode::Read, |_| {});
        card.device
            .poll(wgpu::PollType::wait_indefinitely())
            .map_err(|e| e.to_string())?;
        let done = {
            let view = staging
                .slice(..total)
                .get_mapped_range()
                .map_err(|e| e.to_string())?;
            let ticks: Vec<u64> = bytemuck::pod_collect_to_vec(&view[wanted as usize..]);
            Done {
                data: view[..wanted as usize].to_vec(),
                times: ticks
                    .chunks(2)
                    .map(|t| t[1].wrapping_sub(t[0]) as f32 * card.tick / 1e6)
                    .collect(),
            }
        };
        staging.unmap();
        Ok(done)
    }

    fn buffer(&self, name: &str) -> Result<&wgpu::Buffer, String> {
        self.buffers
            .get(name)
            .ok_or_else(|| format!("no buffer {name}"))
    }

    /// A buffer or a texture was replaced: what was bound to the old one is made again.
    fn forget(&mut self) {
        self.programs.values_mut().for_each(|p| p.groups.clear());
    }

    fn mesh(
        &self,
        encoder: &mut wgpu::CommandEncoder,
        opaque: u32,
        crossed: u32,
        triangles: &[u8],
    ) -> wgpu::Blas {
        use wgpu::AccelerationStructureGeometryFlags as Flags;
        let device = &self.card.device;
        let vertices = device.create_buffer_init(&wgpu::util::BufferInitDescriptor {
            label: None,
            contents: triangles,
            usage: Use::BLAS_INPUT,
        });
        let ranges: [(Range<u32>, Flags); 2] = [
            (0..opaque, Flags::OPAQUE),
            (
                opaque..opaque + crossed,
                Flags::NO_DUPLICATE_ANY_HIT_INVOCATION,
            ),
        ];
        // both parts are always there, even empty: their number tells the programs which triangle was met
        let sizes: Vec<_> = ranges
            .iter()
            .map(|(range, flags)| wgpu::BlasTriangleGeometrySizeDescriptor {
                vertex_format: wgpu::VertexFormat::Float32x3,
                vertex_count: range.len() as u32 * 3,
                index_format: None,
                index_count: None,
                flags: *flags,
            })
            .collect();
        let blas = device.create_blas(
            &wgpu::CreateBlasDescriptor {
                label: None,
                flags: wgpu::AccelerationStructureFlags::PREFER_FAST_TRACE,
                update_mode: wgpu::AccelerationStructureUpdateMode::Build,
            },
            wgpu::BlasGeometrySizeDescriptors::Triangles {
                descriptors: sizes.clone(),
            },
        );
        let geometries = ranges
            .iter()
            .zip(&sizes)
            .map(|((range, _), size)| wgpu::BlasTriangleGeometry {
                size,
                vertex_buffer: &vertices,
                first_vertex: range.start * 3,
                vertex_stride: 12,
                index_buffer: None,
                first_index: None,
                transform_buffer: None,
                transform_buffer_offset: None,
            })
            .collect();
        encoder.build_acceleration_structures(
            [&wgpu::BlasBuildEntry {
                blas: &blas,
                geometry: wgpu::BlasGeometries::TriangleGeometries(geometries),
            }],
            [],
        );
        blas
    }

    fn place(
        &mut self,
        encoder: &mut wgpu::CommandEncoder,
        name: String,
        list: Vec<Placed>,
    ) -> Result<(), String> {
        let count = list.len() as u32;
        if self
            .scenes
            .get(&name)
            .is_none_or(|s| (s.get().len() as u32) < count)
        {
            let scene = self.card.device.create_tlas(&wgpu::CreateTlasDescriptor {
                label: Some(&name),
                max_instances: count.max(1),
                flags: wgpu::AccelerationStructureFlags::PREFER_FAST_TRACE,
                update_mode: wgpu::AccelerationStructureUpdateMode::Build,
            });
            self.scenes.insert(name.clone(), scene);
            self.forget();
        }
        let scene = self.scenes.get_mut(&name).unwrap();
        for (i, slot) in scene
            .get_mut_slice(0..scene.get().len())
            .unwrap()
            .iter_mut()
            .enumerate()
        {
            *slot = match list.get(i) {
                None => None,
                Some(p) => {
                    let mesh = self
                        .meshes
                        .get(&p.mesh)
                        .ok_or_else(|| format!("no mesh {}", p.mesh))?;
                    Some(wgpu::TlasInstance::new(
                        mesh,
                        p.matrix,
                        p.number,
                        p.mask,
                        0,
                        wgpu::AccelerationStructureInstanceFlags::empty(),
                    ))
                }
            };
        }
        encoder.build_acceleration_structures([], [&*scene]);
        Ok(())
    }

    fn program(&self, source: &str, binds: Vec<Bind>) -> Result<Program, String> {
        let device = &self.card.device;
        let spirv = compile(source)?;
        // SAFETY: the program comes from the page of the game, the only one that holds the key
        let module = unsafe {
            device.create_shader_module_passthrough(wgpu::ShaderModuleDescriptorPassthrough {
                entry_points: vec![wgpu::PassthroughShaderEntryPoint {
                    name: "main".into(),
                    workgroup_size: (8, 8, 1),
                }]
                .into(),
                spirv: Some(spirv.into()),
                ..Default::default()
            })
        };
        let entries: Vec<_> = binds
            .iter()
            .enumerate()
            .map(|(i, b)| wgpu::BindGroupLayoutEntry {
                binding: i as u32,
                visibility: wgpu::ShaderStages::COMPUTE,
                ty: b.kind.layout(),
                count: None,
            })
            .collect();
        let layout = device.create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor {
            label: None,
            entries: &entries,
        });
        let whole = device.create_pipeline_layout(&wgpu::PipelineLayoutDescriptor {
            label: None,
            bind_group_layouts: &[Some(&layout)],
            immediate_size: 0,
        });
        let pipeline = device.create_compute_pipeline(&wgpu::ComputePipelineDescriptor {
            label: None,
            layout: Some(&whole),
            module: &module,
            entry_point: Some("main"),
            compilation_options: Default::default(),
            cache: None,
        });
        Ok(Program {
            pipeline,
            layout,
            binds,
            groups: HashMap::new(),
        })
    }

    /// Binds a program to what its names stand for now, and returns the key of that set.
    fn gather(
        &mut self,
        program: &str,
        with: &HashMap<String, String>,
    ) -> Result<Vec<String>, String> {
        let p = self
            .programs
            .get(program)
            .ok_or_else(|| format!("no program {program}"))?;
        let key: Vec<String> = p
            .binds
            .iter()
            .map(|b| with.get(&b.name).unwrap_or(&b.name).clone())
            .collect();
        if p.groups.contains_key(&key) {
            return Ok(key);
        }
        let mut entries = vec![];
        for (i, (bind, name)) in p.binds.iter().zip(&key).enumerate() {
            let missing = || format!("{program}: nothing called {name}");
            let resource = match bind.kind {
                Kind::Texture => {
                    wgpu::BindingResource::TextureView(self.textures.get(name).ok_or_else(missing)?)
                }
                Kind::Repeat => wgpu::BindingResource::Sampler(&self.repeat),
                Kind::Clamp => wgpu::BindingResource::Sampler(&self.clamp),
                Kind::Scene => self.scenes.get(name).ok_or_else(missing)?.as_binding(),
                _ => self
                    .buffers
                    .get(name)
                    .ok_or_else(missing)?
                    .as_entire_binding(),
            };
            entries.push(wgpu::BindGroupEntry {
                binding: i as u32,
                resource,
            });
        }
        let group = self
            .card
            .device
            .create_bind_group(&wgpu::BindGroupDescriptor {
                label: Some(program),
                layout: &p.layout,
                entries: &entries,
            });
        self.programs
            .get_mut(program)
            .unwrap()
            .groups
            .insert(key.clone(), group);
        Ok(key)
    }
}

/// GLSL to what the driver reads. The errors name the lines of the source.
fn compile(source: &str) -> Result<Vec<u32>, String> {
    let compiler = Compiler::acquire().ok_or("the GLSL compiler did not start")?;
    let source = ShaderSource::from(source.to_string());
    let options = CompilerOptions {
        source_language: SourceLanguage::GLSL,
        target: Target::Vulkan {
            version: VulkanVersion::Vulkan1_2,
            spirv_version: SpirvVersion::SPIRV1_5,
        },
        ..Default::default()
    };
    let none: Option<&[(&str, Option<&str>)]> = None;
    let input = ShaderInput::new(&source, ShaderStage::Compute, &options, none, None)
        .map_err(|e| e.to_string())?;
    let shader = compiler.create_shader(input).map_err(|e| e.to_string())?;
    shader.compile().map_err(|e| e.to_string())
}
