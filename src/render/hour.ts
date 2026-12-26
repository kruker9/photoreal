import type * as T from 'three';
import type { Grading, TimeOfDay, Uniforms } from '../level';
import type { Celestial } from './celestial';

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** Sunlight above the atmosphere, in the engine's unit. */
const SUN = 21;
/** Optical thickness of the air for red, green and blue: this is what turns the low sun golden. */
const TAU = [0.07, 0.128, 0.255];
/** Air mass crossed at height el (degrees), sine s. */
const mass = (s: number, el: number) => 1 / (Math.max(s, 0.01) + 0.15 * Math.pow(Math.max(el, 0) + 3.885, -1.253));

/** Default grading: blue shadows and low light in the evening, more neutral during the day. */
export const grading = ({ hour, elevation }: TimeOfDay): Grading => {
  const evening = smoothstep(16.6, 18.6, hour);
  return {
    tint: 0.2 + 0.13 * evening,
    exposure: 0.78 - 0.12 * evening,
    highlights: (1 - 0.9 * evening) * smoothstep(-2, 6, elevation),
  };
};

/** Sets the sun, the moon, the sky and the mist for a given hour. */
export function applyHour(
  G: Uniforms,
  celestial: Celestial,
  h: number,
  mist = 1,
  /** Colour of the sun on the clouds, still lit when the ground no longer is. */
  clouds?: T.Vector3,
): TimeOfDay {
  const hour = ((h % 24) + 24) % 24,
    sd = celestial.sun(hour),
    el = Math.asin(sd[1]) * 57.2958,
    am = mass(sd[1], el),
    up = smoothstep(-0.5, 4, el),
    sc = TAU.map((t) => SUN * Math.exp(-t * Math.min(am, 14)) * up),
    md = celestial.moon(hour),
    night = 1 - smoothstep(-9, -3, el),
    mk = night * smoothstep(-4, -9, el),
    mc = [0.225 * mk, 0.275 * mk, 0.34 * mk],
    day = smoothstep(-8, 18, el),
    or = Math.exp(-(((el - 6) / 13) ** 2));
  G.uSkyZen.value.set(
    0.024 + 0.463 * day + 0.05 * or,
    0.043 + 0.603 * day + 0.035 * or,
    0.07 + 0.812 * day + 0.04 * or,
  );
  G.uSkyHor.value.set(
    0.036 + 0.89 * day + 0.3 * or * up,
    0.062 + 0.946 * day + 0.2 * or * up,
    0.09 + 0.995 * day + 0.05 * or * up,
  );
  const inSun = sc[0] > mc[0] * 0.6 && el > -0.4;
  G.uNight.value = night;
  G.uSunDir.value.set(...(inSun ? sd : md));
  G.uMoonDir.value.set(...md);
  G.uSunCol.value.set(...(inSun ? sc : mc));
  if (clouds) {
    const e2 = el + 2.6,
      a2 = mass(Math.sin(e2 / 57.2958), e2),
      u2 = smoothstep(-1.5, 3, e2),
      c = TAU.map((t, i) => SUN * Math.exp(-t * Math.min(a2, 16)) * u2 + mc[i] * 0.5);
    clouds.set(c[0], c[1], c[2]);
  }
  const so = smoothstep(16, 19.5, hour) * (1 - night),
    ma = smoothstep(9, 6, hour) * (1 - night);
  G.uMist.value.set(0.0003 + (0.00026 * so + 0.0005 * ma) * mist, 1, (0.16 * so + 0.4 * ma) * mist, 0);
  return { hour, elevation: el, night };
}
