import type { V3 } from '../level';

const D = Math.PI / 180;
const toVector = (azimuth: number, height: number): V3 => [
  -Math.sin(azimuth) * Math.cos(height),
  Math.sin(height),
  Math.cos(azimuth) * Math.cos(height),
];

export interface SunPath {
  /** Orientation of the level, in degrees: at 0, the midday sun is towards +z and sets towards -x. */
  bearing?: number;
  latitude?: number;
  /** Season: +23.4 summer solstice, 0 equinox, -23.4 winter solstice. */
  declination?: number;
  /** Direction of the moon at 21:00, in degrees. By default it follows `bearing`. */
  moon?: number;
}

/** Path of the sun and the moon. Game time is solar time plus one hour. */
export class Celestial {
  private bearing: number;
  private phi: number;
  private dec: number;
  private rise: number;
  constructor({ bearing = 0, latitude = 48, declination = 20, moon = bearing + 29.5 }: SunPath = {}) {
    this.bearing = bearing;
    this.phi = latitude * D;
    this.dec = declination * D;
    this.rise = moon * D;
  }
  /** Direction of the sun, unit vector. */
  sun(hour: number): V3 {
    const { phi, dec } = this,
      h = (hour - 13) * 15 * D,
      s = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(h),
      el = Math.asin(s),
      ca = (s * Math.sin(phi) - Math.sin(dec)) / (Math.cos(el) * Math.cos(phi)),
      sa = (Math.cos(dec) * Math.sin(h)) / Math.cos(el);
    return toVector(Math.atan2(sa, ca) + this.bearing * D, el);
  }
  /** Height of the sun, in degrees: below zero once it has set. */
  elevation(hour: number) {
    return Math.asin(this.sun(hour)[1]) / D;
  }
  /** Direction of the moon, which glides from one point of the sky to another between 21:00 and 05:00. */
  moon(hour: number): V3 {
    const t = hour < 12 ? hour + 24 : hour,
      k = Math.min(1, Math.max(0, (t - 21) / 8)),
      a = toVector(this.rise, 40 * D),
      b = toVector(this.rise + 34 * D, 24 * D),
      v = [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k),
      l = Math.hypot(v[0], v[1], v[2]);
    return v.map((x) => x / l) as V3;
  }
}
