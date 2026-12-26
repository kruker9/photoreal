/** Reproducible random numbers: same seed, same sequence between 0 and 1. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Simple 3D value noise to warp volumes. */
export function vnoise(x: number, y: number, z: number, s = 0) {
  const h = (i: number, j: number, k: number) => {
    let n =
      Math.imul(i, 374761393) +
      Math.imul(j, 668265263) +
      Math.imul(k, 2147483647 ^ 1274126177) +
      Math.imul(s, 1103515245);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const xi = Math.floor(x),
    yi = Math.floor(y),
    zi = Math.floor(z);
  const f = (t: number) => t * t * (3 - 2 * t),
    u = f(x - xi),
    v = f(y - yi),
    w = f(z - zi);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return (
    l(
      l(l(h(xi, yi, zi), h(xi + 1, yi, zi), u), l(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v),
      l(l(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), l(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v),
      w,
    ) *
      2 -
    1
  );
}
