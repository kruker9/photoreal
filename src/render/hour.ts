import type * as T from 'three';
import type { Daylight, TimeOfDay, Uniforms } from '../level';
import type { Celestial } from './celestial';

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** Sunlight above the atmosphere, in the engine's unit. */
const SUN = 21;
/** Optical thickness of the air for red, green and blue: this is what turns the low sun golden. */
const TAU = [0.07, 0.128, 0.255];
/** Glow of the sunset: when the sun touches the horizon, then well after. */
const GLOW = [
  [1, 0.43, 0.13],
  [0.52, 0.27, 0.25],
];
/** Air mass crossed at height el (degrees), sine s. */
const mass = (s: number, el: number) => 1 / (Math.max(s, 0.01) + 0.15 * Math.pow(Math.max(el, 0) + 3.885, -1.253));

/** Sets the sun, the moon, the sky and the mist for a given hour. */
export function applyHour(
  G: Uniforms,
  celestial: Celestial,
  h: number,
  mist = 1,
  /** What the level changes. */
  choose: (t: TimeOfDay) => Daylight = () => ({}),
  /** Colour of the sun on the clouds, still lit when the ground no longer is. */
  clouds?: T.Vector3,
): { time: TimeOfDay; light: Daylight } {
  const hour = ((h % 24) + 24) % 24,
    sd = celestial.sun(hour),
    el = Math.asin(sd[1]) * 57.2958,
    am = mass(sd[1], el),
    up = smoothstep(-0.5, 4, el),
    night = 1 - smoothstep(-9, -3, el),
    time = { hour, elevation: el, night },
    light = choose(time),
    sc = TAU.map((t) => SUN * (light.sun ?? 1) * Math.exp(-t * Math.min(am, 14)) * up),
    md = celestial.moon(hour),
    mk = night * smoothstep(-4, -9, el),
    mc = (light.moon ?? [0.225, 0.275, 0.34]).map((v) => v * mk),
    day = smoothstep(-8, 18, el),
    or = Math.exp(-(((el - 6) / 13) ** 2)),
    dusk = (1 - smoothstep(-2.5, 2, el)) * (1 - night) * (light.blueHour ?? 1);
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
  // blue hour: the sun is down, its light only reaches us through the ozone, which keeps the red
  const tinted = (v: T.Vector3, r: number, g: number, b: number) =>
    v.set(v.x * (1 + (r - 1) * dusk), v.y * (1 + (g - 1) * dusk), v.z * (1 + (b - 1) * dusk));
  tinted(G.uSkyZen.value, 0.36, 0.7, 1.12);
  tinted(G.uSkyHor.value, 0.46, 0.76, 1.1);
  const inSun = sc[0] > mc[0] * 0.6 && el > -0.4;
  // the glow: golden as the sun touches the horizon, then a deep red that fades
  const gk = (light.glow ?? 0) * smoothstep(9, 0.5, el) * smoothstep(-11, -3, el),
    gl = smoothstep(1, -8, el),
    flat = Math.hypot(sd[0], sd[2]) || 1;
  G.uGlow.value.set(...GLOW[0].map((v, i) => (v + (GLOW[1][i] - v) * gl) * gk));
  G.uGlowDir.value.set(sd[0] / flat, sd[2] / flat);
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
  const [air, valley] = light.mist ?? [0.0003 + (0.00026 * so + 0.0005 * ma) * mist, (0.16 * so + 0.4 * ma) * mist];
  G.uMist.value.set(air, 1, valley, 0);
  return { time, light };
}
