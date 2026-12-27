import * as T from 'three';
import type { Lamp, TimeOfDay, Uniforms, V3 } from '../level';
import { smoothstep } from './hour';

const place = new T.Vector3();
/** Share of a lamp that burns at this hour. */
const burning = ({ lit = 'always', power = 1 }: Lamp, { elevation, night }: TimeOfDay) =>
  power *
  { always: 1, dusk: smoothstep(3, -1.5, elevation), night: Math.min(1, Math.max(0, (night - 0.12) / 0.5)) }[lit];

/**
 * The lamps a level declares: they burn at their hour, flicker, and the light moves with them by a few millimetres,
 * shadows included. At night the eye opens: a flame then counts half as much and pulls less towards orange, or it
 * would tint the whole room.
 */
export function burn(
  lamps: readonly Lamp[],
  { uPtP, uPtC }: Uniforms,
  time: number,
  now: TimeOfDay,
  /** Where the moving parts are. */
  parts: ReadonlyMap<string, { matrix: T.Matrix4 }>,
) {
  lamps.forEach((l, i) => {
    const { color: c, range, flicker = 0.5 } = l,
      carrier = l.follows && parts.get(l.follows),
      p = carrier ? place.fromArray(l.position).applyMatrix4(carrier.matrix).toArray() : l.position,
      t = time + i * 17.3,
      // the eye opens little by little, from sunset on
      open = Math.max(now.night, 0.44 * smoothstep(3, -1.5, now.elevation)),
      slow = Math.sin(t * 9.1) * Math.sin(t * 3.7 + 1),
      fast = Math.sin(t * 23.3) * 0.5 + Math.sin(t * 41.7) * 0.35,
      force = burning(l, now) * (1 - 0.5 * open) * (1 + flicker * (0.1 * slow + 0.06 * fast)),
      grey = c[0] * 0.3 + c[1] * 0.6 + c[2] * 0.1,
      // a flame that sinks loses its blue, then its green
      tone = [1, 1 - 0.03 * flicker * slow, 1 - 0.08 * flicker * slow];
    uPtP.value[i].set(
      p[0] + flicker * 0.004 * Math.sin(t * 7),
      p[1] + flicker * 0.005 * slow,
      p[2] + flicker * 0.004 * Math.sin(t * 5.3 + 2),
      range,
    );
    uPtC.value[i].set(...(c.map((x, k) => (x + (grey - x) * 0.15 * now.night) * force * tone[k]) as V3));
  });
}
