import type * as T from 'three';

const halton = (i: number, b: number) => {
  let fr = 1,
    v = 0;
  while (i > 0) {
    fr /= b;
    v += fr * (i % b);
    i = Math.floor(i / b);
  }
  return v;
};
/** Shifts a projection by a fraction of a pixel, different for each of 16 images: temporal smoothing turns it into clean edges. */
export function jitter(projection: T.Matrix4, image: number, w: number, h: number) {
  const n = (image % 16) + 1;
  projection.elements[8] += ((halton(n, 2) - 0.5) * 2) / w;
  projection.elements[9] += ((halton(n, 3) - 0.5) * 2) / h;
  return projection;
}
