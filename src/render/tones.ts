import * as T from 'three';
import type { Grading, Level, Moment, NightGrading, Uniforms, V3 } from '../level';
import type { Pipeline } from './pipeline';
import { smoothstep } from './hour';

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const mix3 = (a: V3, b: V3, k: number): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const ONE: V3 = [1, 1, 1];

/** Default grading: blue shadows and low light in the evening, more neutral during the day. */
export const grading = ({ hour, elevation }: Moment): Grading => {
  const evening = smoothstep(16.6, 18.6, hour);
  return {
    tint: 0.2 + 0.13 * evening,
    exposure: 0.78 - 0.12 * evening,
    highlights: (1 - 0.9 * evening) * smoothstep(-2, 6, elevation),
  };
};

/** Night by default: navy shadows that stay readable, lamps that keep their colour. */
export const NIGHT: Required<NightGrading> = {
  adaptation: [0.6, 0.3],
  adaptationLit: [0.6, 0],
  ceiling: 5.2,
  givesIn: [1.4, 1.2],
  blackRoom: 2,
  bias: -0.45,
  rods: [0.66, 1, 1.42, 0.6],
  colour: [0.04, 0.22, -1, 0],
  shadows: [0.72, 0.98, 1.42],
  shadowsLit: [0.9, 1, 1.14],
  lift: [0.001, 0.0024, 0.005],
  lights: [0.88, 1, 1.12],
  knee: 0.5,
  saturation: 0.92,
  contrast: 0.34,
  black: [0.006, 0.004, 0],
  glare: [0.4, 2.5, 14],
  shoulder: [0.6, 0.8],
  curve: 0.85,
  fusion: 0.7,
  tones: 0,
};

/** Strength of the indirect light, before the hour has its say. */
const AMBIENT = 1.6;

/** What the last passes read: the settings of the hour, of the place and of the flashlight, already mixed. */
export const toneUniforms = () => {
  const v2 = () => ({ value: new T.Vector2() }),
    v3 = () => ({ value: new T.Vector3() }),
    v4 = () => ({ value: new T.Vector4() }),
    f = () => ({ value: 0 });
  return {
    /** Adaptation: slope, offset, ceiling, bias in stops; then share of a fixed exposure, its value, held flashlight. */
    uEye: v4(),
    uEyeB: v3(),
    uGive: v2(),
    uBlackRoom: f(),
    uExposure: f(),
    uBalance: v3(),
    uInShade: v4(),
    uAutoBalance: v2(),
    uFuse: f(),
    /** Sleepy cones: colour they drift to and strength; then what keeps its colour. */
    uRods: v4(),
    uRodsB: v4(),
    uShade: v3(),
    uLift: v3(),
    uLights: v3(),
    uKnee: f(),
    uSat: f(),
    uGlare: v3(),
    /** Held-back highlights: all day, on sun patches, after sunset. */
    uHigh: v3(),
    uSunlit: v3(),
    uShoulder: v2(),
    uCurve: f(),
    /** Gamma, contrast. */
    uGamma: v2(),
    uSplit: v2(),
    uBlack: v3(),
    /** Developed tones: browns calmed, shadows calmed, share applied; colour of the shadows, middle, lights. */
    uTones: v3(),
    uToneA: v3(),
    uToneB: v3(),
    uToneC: v3(),
  };
};
export type ToneUniforms = ReturnType<typeof toneUniforms>;

/**
 * Develops the image like a photograph. Once the sun is down, the eye opens: the contrast softens, the windows keep
 * their colour, the sky fills the shadows and the cones begin to tire. Night then has its own tones.
 */
export function develop(image: Pipeline, G: Uniforms, look: Level['look'], g: Grading, t: Moment) {
  const u = image.tones,
    { night, elevation } = t,
    N = { ...NIGHT, ...g.night },
    lit = G.uTorchCol.value.x > 1,
    closed = Math.max(night, t.dark),
    down = (1 - smoothstep(-2.5, 2, elevation)) * (g.evening ?? 1),
    [slope, offset] = g.adaptation ?? look?.eyeAdaptation ?? [0.9, 1],
    [dark, light, amount, spread] = g.fusion ?? look?.fusion ?? [5.2, 0.8, 0.6, 25],
    [nightSlope, nightOffset] = lit ? N.adaptationLit : N.adaptation,
    [share, value] = g.fixed ?? [0, 0],
    set = (k: { value: T.Vector2 | T.Vector3 | T.Vector4 }, ...v: number[]) => void k.value.fromArray(v);
  // exposure
  set(
    u.uEye,
    mix(mix(slope, 0.8, down), nightSlope, night),
    mix(mix(offset, 0.05, down), nightOffset, night),
    mix(g.ceiling ?? 4.4, N.ceiling, night),
    N.bias * night,
  );
  set(u.uEyeB, share, value, lit ? closed : -1);
  set(u.uGive, N.givesIn[0], lit ? 0 : N.givesIn[1] * night);
  u.uBlackRoom.value = N.blackRoom * night * (1 - t.outside);
  u.uExposure.value = mix(g.exposure, 1, night);
  set(u.uBalance, ...mix3(g.balance ?? ONE, ONE, night));
  set(
    u.uInShade,
    ...(g.shade?.balance ?? [1.1, 0.97, 0.93]),
    (g.shade?.amount ?? Math.min(1, share * 2)) * (1 - night),
  );
  set(u.uAutoBalance, ...(g.autoBalance ?? [1.25, 0.6]));
  image.fu.value.set(mix(dark, 3.2, down), light, amount && mix(amount, 0.66, down), spread);
  u.uFuse.value = image.fu.value.z * (lit ? 1 - closed : mix(1, N.fusion, night));
  G.uGIK.value = AMBIENT * (1 + 1.1 * down * (1 - night));
  // colour of the shadows and of the lights
  set(u.uRods, N.rods[0], N.rods[1], N.rods[2], G.uTorchCol.value.x < 1 ? Math.max(night * N.rods[3], 0.45 * down) : 0);
  set(u.uRodsB, ...N.colour);
  const shade = mix3(mix3(ONE, [0.76, 0.97, 1.72], g.tint), [0.85, 1, 1.22], down);
  set(u.uShade, ...mix3(shade, lit ? N.shadowsLit : N.shadows, night));
  set(u.uLift, ...mix3([0, 0.00025, 0.0009], N.lift, lit ? night * 0.25 : night));
  set(u.uLights, ...mix3([1.08, 0.985, 0.92], N.lights, night));
  u.uKnee.value = mix(0.8, N.knee, night);
  u.uSat.value = mix(g.saturation ?? 0.995, N.saturation, night);
  // sources and highlights
  set(u.uGlare, N.glare[0] * night, N.glare[1], N.glare[2]);
  set(u.uHigh, g.highlights, 0.85 * (1 - night), 1.1 * down * (1 - night));
  set(u.uSunlit, ...(g.sunlit ?? [1.02, 0.965, 0.83]));
  set(u.uShoulder, mix(1.9, N.shoulder[0], night), mix(0.4, N.shoulder[1], night));
  u.uCurve.value = image.hu * mix(1, N.curve, night);
  // display
  const base = g.contrast ?? 0.4;
  set(u.uGamma, mix(2.18, 2.2, night), mix(mix(base, base * 0.4, down), N.contrast, night));
  const [cool, gold] = g.split ?? [1.2, 1];
  set(u.uSplit, cool * (1 - night), gold * (1 - night));
  const b = mix(1, 0.35, down);
  set(u.uBlack, ...mix3([0.012 * b, 0.008 * b, 0], N.black, night));
  const s = g.tones;
  set(u.uTones, s?.browns ?? 0, s?.shadows ?? 0, s ? (s.amount ?? 1) * mix(1, N.tones, night) : 0);
  if (!s) return;
  set(u.uToneA, ...(s.cool ?? [0.93, 1.02, 1.1]));
  set(u.uToneB, ...(s.middle ?? ONE));
  set(u.uToneC, ...(s.lights ?? ONE));
}
