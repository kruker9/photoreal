/** What the browser says of the machine, before anything is downloaded. */
export interface Device {
  /** Can the engine run here? */
  ok: boolean;
  /**
   * Why not: no WebGL 2, no floating-point render targets, textures too small, or no graphics card (the processor
   * draws, a few images per second).
   */
  reason: 'webgl2' | 'float' | 'textures' | 'software' | null;
  gpu: string;
  /** Graphics built into the processor, phone or old card: prefer light textures and automatic quality. */
  modest: boolean;
  /** The main pointer is a finger. */
  touch: boolean;
}

/** Name of the graphics card. */
export function cardName(gl: WebGLRenderingContext | WebGL2RenderingContext) {
  const e = gl.getExtension('WEBGL_debug_renderer_info');
  return e ? String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL)).replace(/^ANGLE \(|\)$/g, '') : 'unknown GPU';
}
const SOFTWARE = /swiftshader|llvmpipe|softpipe|basic render|software/i,
  // Firefox hides recent cards behind a GTX 980 and a Radeon R9 200
  STRONG = /rtx|gtx (1[06]\d0|980)|quadro|\brx \d{3}|radeon pro|r9 200|arc\W+[ab]\d|apple m\d+ (pro|max|ultra)/i;
export const isModest = (gpu: string) => !STRONG.test(gpu);

/** To call before createEngine, to offer something else when the machine cannot follow. */
export function inspectDevice(): Device {
  const canvas = document.createElement('canvas'),
    gl = canvas.getContext('webgl2', { powerPreference: 'high-performance' }),
    touch = matchMedia('(pointer: coarse)').matches;
  if (!gl) return { ok: false, reason: 'webgl2', gpu: 'unknown GPU', modest: true, touch };
  const gpu = cardName(gl),
    reason = !gl.getExtension('EXT_color_buffer_float')
      ? 'float'
      : gl.getParameter(gl.MAX_TEXTURE_SIZE) < 8192
        ? 'textures'
        : SOFTWARE.test(gpu)
          ? 'software'
          : null;
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return { ok: !reason, reason, gpu, modest: isModest(gpu), touch };
}
