import type { Tris } from './triangles';

const DEEPEST = 62;

/**
 * Cuts the long slanted triangles, such as the rafters of a roof. The box around one of them is a hundred times larger
 * than what it covers, and every ray that crosses the box tests the triangle for nothing. Each one is halved along its
 * longest side until its box wastes less than `waste` square metres.
 */
export function split(tris: Tris, waste = 1): Tris {
  const stack = new Float32Array(9 * (DEEPEST + 2)),
    from = tris.pos;
  let room = Math.ceil(tris.n * 1.25),
    pos = new Float32Array(room * 9),
    col = new Uint8Array(room * 4),
    n = 0;
  for (let i = 0; i < tris.n; i++) {
    stack.set(from.subarray(i * 9, i * 9 + 9));
    for (let s = 1; s > 0;) {
      const o = --s * 9;
      if (s < DEEPEST && wasted(stack, o) > waste) {
        halve(stack, o);
        s += 2;
        continue;
      }
      if (n === room) {
        room = Math.ceil(room * 1.5);
        const p = new Float32Array(room * 9),
          c = new Uint8Array(room * 4);
        p.set(pos);
        c.set(col);
        pos = p;
        col = c;
      }
      for (let k = 0; k < 9; k++) pos[n * 9 + k] = stack[o + k];
      for (let k = 0; k < 4; k++) col[n * 4 + k] = tris.col[i * 4 + k];
      n++;
    }
  }
  return { n, pos: pos.subarray(0, n * 9), col: col.subarray(0, n * 4) };
}

/** Half the surface of the box, minus what the triangle covers of it, seen along each axis. */
function wasted(P: Float32Array, o: number) {
  const ax = P[o],
    ay = P[o + 1],
    az = P[o + 2],
    bx = P[o + 3],
    by = P[o + 4],
    bz = P[o + 5],
    cx = P[o + 6],
    cy = P[o + 7],
    cz = P[o + 8],
    X = Math.max(ax, bx, cx) - Math.min(ax, bx, cx),
    Y = Math.max(ay, by, cy) - Math.min(ay, by, cy),
    Z = Math.max(az, bz, cz) - Math.min(az, bz, cz),
    ux = bx - ax,
    uy = by - ay,
    uz = bz - az,
    vx = cx - ax,
    vy = cy - ay,
    vz = cz - az;
  return (
    X * Y + Y * Z + Z * X - Math.abs(uy * vz - uz * vy) - Math.abs(uz * vx - ux * vz) - Math.abs(ux * vy - uy * vx)
  );
}

/** Replaces the triangle at o by its two halves, the second one just after it. */
function halve(P: Float32Array, o: number) {
  const side = (a: number, b: number) =>
      (P[o + a * 3] - P[o + b * 3]) ** 2 +
      (P[o + a * 3 + 1] - P[o + b * 3 + 1]) ** 2 +
      (P[o + a * 3 + 2] - P[o + b * 3 + 2]) ** 2,
    s = [side(0, 1), side(1, 2), side(2, 0)],
    a = s[0] >= s[1] && s[0] >= s[2] ? 0 : s[1] >= s[2] ? 1 : 2,
    b = (a + 1) % 3,
    q = o + 9;
  P.copyWithin(q, o, q);
  for (let k = 0; k < 3; k++) P[o + b * 3 + k] = P[q + a * 3 + k] = (P[o + a * 3 + k] + P[o + b * 3 + k]) / 2;
}
