import type { Grading, Moment, NightGrading, V3 } from '../level';
import { smoothstep } from './hour';

const mix = (a: number, b: number, k: number) => a + (b - a) * k,
  mix3 = (a: V3, b: V3, k: number): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

/**
 * Exposure of the outdoors, in stops, from the height of the sun: a sunny landscape, a low sun, dusk, then the moon.
 */
export const outdoorStops = ({ elevation: el, night }: Pick<Moment, 'elevation' | 'night'>) =>
  mix(mix(mix(-1.9, -1.3, smoothstep(36, 4, el)), 0.5, smoothstep(3, -4, el)), 2, night);

/** Night of the photographic preset: contrasted, lamps and coloured things keep their colour, nothing turns to milk. */
const night: NightGrading = {
  adaptation: [0.6, -0.1],
  adaptationLit: [0.5, 0],
  rods: [0.72, 1.03, 1.3, 0.5],
  colour: [-2, -1, 0.86, 1],
  shadows: [0.88, 1, 1.18],
  shadowsLit: [0.86, 1, 1.22],
  lift: [0.001, 0.0042, 0.0084],
  lights: [0.94, 1, 1.08],
  knee: 0.8,
  saturation: 1.07,
  contrast: 0.3,
  black: [0.012, 0.008, 0],
  glare: [0.74, 2, 15],
  shoulder: [1.9, 0.4],
  curve: 0,
  fusion: 1,
  tones: 0.6,
};

/**
 * Photographic preset, the default of every level: rooms and outdoors each have their own exposure, like two pictures
 * taken well, the shadows are deep and cool, the lights warm without turning yellow, from dawn to night. A level calls it
 * from its `grading` to change only what is its own: `grading: (m) => photographic(m, { night: { blackRoom: 1 } })`.
 */
export function photographic(m: Moment, own: Partial<Grading> = {}): Grading {
  const { hour, elevation: el, outside } = m,
    day = 1 - m.night,
    // colours slide towards those of the open air on the way out
    k = outside * day,
    evening = smoothstep(16.6, 18.6, hour),
    morning = smoothstep(16.4, 13.2, hour),
    golden = smoothstep(56, 24, el),
    low = smoothstep(22, 6, el),
    // grazing light: rosy gold, never mustard; then slightly quieter colours
    rosy = smoothstep(24, 9, el) * day,
    grazing = smoothstep(13, 4, el) * day,
    dusk = smoothstep(3, -1.5, el),
    // neither sun nor moon
    between = smoothstep(3, -3.5, el) * day,
    air = (a: number, b: number) => mix(a, b, k),
    air3 = (a: V3, b: V3) => mix3(a, b, k);
  return {
    tint: air(0.24 + 0.1 * evening, 0.32),
    exposure: (0.78 - 0.12 * evening + 0.34 * morning) * mix(1, 1 - 0.24 * low, outside) * air(1 + 1.6 * between, 0.62),
    highlights: (1 - 0.9 * evening) * smoothstep(-2, 6, el) * (1 - k),
    evening: 0,
    held: outdoorStops(m),
    indoors: 1 + 4 * k + 1.7 * outside * m.night,
    adaptation: [0.9, 2.1],
    // a low sun leaves most of a room in the shade: its shadows open a little more
    fusion: [6.2, 1.15 + 0.6 * golden * day * (1 - outside) - 0.45 * outside, 0.66, 25],
    balance: air3([0.98, 1.01, 1.02], [0.93, 1, 1.09]),
    contrast: air(0.46, 0.52),
    saturation: air(0.995, 1.04) - 0.13 * grazing,
    split: [air(1.2, 0.7), air(1, 0)],
    sunlit: [1.01, 0.985, 0.93],
    ...own,
    shade: { amount: k * (1 - Math.min(1, dusk * 1.6)), ...own.shade },
    tones: {
      browns: 0.36,
      shadows: 0.18,
      cool: [0.93, 1.02, 1.1],
      middle: mix3(air3([1.02, 1, 0.97], [1, 1, 1]), [1.01, 0.99, 1], rosy),
      lights: mix3(
        air3([1.02 + 0.05 * golden, 1, 0.93 - 0.11 * golden + 0.07 * low], [1.01, 1, 0.965]),
        [1.06, 0.97, 0.94],
        rosy,
      ),
      ...own.tones,
    },
    night: { ...night, bias: mix(-0.4, -2.08, outside), ...own.night },
  };
}
