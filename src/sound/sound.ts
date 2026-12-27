import * as T from 'three';
import type { Ambience, V3 } from '../level';

export type Footstep = 'tile' | 'gravel' | 'water' | 'puddle' | 'metal' | 'wood' | 'grass';
/** A short sound: a heavy part that hits its stop, or small wood against small wood. */
export type Impact = 'thud' | 'knock';
/** Overall level: background around -34 dB, footsteps -24 dB, a heavy door -18 dB; a whole tour at -25 LUFS. */
const LOUDNESS = 3;
const { random } = Math;
/** Fully synthesised sounds: footsteps, water, drips, wind, fire, birds, doors, with hall reverberation. */
export class Sound {
  ctx: AudioContext | null = null;
  private out!: GainNode;
  private wet!: GainNode;
  private nz!: AudioBuffer;
  private wind!: BiquadFilterNode;
  private wg!: GainNode;
  private ng!: GainNode;
  vol = 0.8;
  private next = 0;
  private nextC = 6;
  night = 0;
  private nextCrackle = 0;
  private nextBird = 4;
  private lapping!: GainNode;
  /** A heavy door on its rail: where it is heard, rollers, screech and its pitch. */
  private door!: {
    place: StereoPannerNode;
    rumble: GainNode;
    screech: GainNode;
    voice: OscillatorNode;
    tone: BiquadFilterNode;
  };
  private a!: Required<Ambience>;
  constructor(a: Ambience = {}) {
    this.ambience = a;
  }
  /** What is heard all the time, 0 to 1. */
  set ambience(a: Ambience) {
    this.a = { wind: 1, echo: 1, drips: 0, creaks: 0, crickets: 1, lapping: 0, birds: 0, fires: [], ...a };
  }
  /** Placement of the head: the camera. */
  ear = new T.Matrix4();
  /** Where the drop falls: heard side and strength. */
  drop: (() => [number, number]) | null = null;
  /** How a sound made at p is heard: side, -1 to 1, and strength. reach: metres at which it has lost half of it. */
  hear(p: V3, reach = 9): [number, number] {
    const v = new T.Vector3(...p).sub(new T.Vector3().setFromMatrixPosition(this.ear)),
      d = v.length(),
      side = v.dot(new T.Vector3().setFromMatrixColumn(this.ear, 0)) / Math.max(d, 0.3);
    return [Math.max(-0.9, Math.min(0.9, side)), 1 / (1 + (d / reach) ** 2)];
  }
  start() {
    if (this.ctx) {
      this.ctx.resume();
      return;
    }
    const c = (this.ctx = new AudioContext());
    this.out = c.createGain();
    this.out.gain.value = this.vol * LOUDNESS;
    const lim = c.createDynamicsCompressor();
    this.out.connect(lim).connect(c.destination);
    const len = c.sampleRate * 3.4,
      ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / c.sampleRate,
          k = 0.12 + 0.75 * Math.min(1, t / 1.8);
        lp += (Math.random() * 2 - 1 - lp) * (1 - k);
        d[i] = lp * Math.pow(1 - i / len, 2.2) * Math.exp(-t * 1.5);
      }
      for (const [t, g] of [
        [0.021, 0.5],
        [0.037, 0.4],
        [0.058, 0.34],
        [0.091, 0.25],
      ])
        d[Math.floor((t + ch * 0.003) * c.sampleRate)] += g;
    }
    const rv = c.createConvolver();
    rv.buffer = ir;
    this.wet = c.createGain();
    this.wet.gain.value = 0.55 * this.a.echo;
    this.wet.connect(rv).connect(this.out);
    this.nz = c.createBuffer(1, c.sampleRate * 4, c.sampleRate);
    const d = this.nz.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const w = c.createBufferSource();
    w.buffer = this.nz;
    w.loop = true;
    this.wind = c.createBiquadFilter();
    this.wind.type = 'bandpass';
    this.wind.frequency.value = 260;
    this.wind.Q.value = 0.5;
    this.wg = c.createGain();
    this.wg.gain.value = 0.03;
    w.connect(this.wind).connect(this.wg).connect(this.out);
    w.start();
    const r = c.createBufferSource();
    r.buffer = this.nz;
    r.loop = true;
    r.playbackRate.value = 0.5;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 95;
    const rg = c.createGain();
    rg.gain.value = 0.07;
    r.connect(lp).connect(rg).connect(this.out);
    r.start();
    const cr = c.createOscillator();
    cr.frequency.value = 4200;
    const am = c.createOscillator();
    am.type = 'square';
    am.frequency.value = 23;
    const ag = c.createGain();
    ag.gain.value = 0.5;
    const cg = c.createGain();
    cg.gain.value = 0;
    am.connect(ag).connect(cg.gain);
    this.ng = c.createGain();
    this.ng.gain.value = 0;
    cr.connect(cg).connect(this.ng).connect(this.wet);
    cr.start();
    am.start();
    this.build(c);
  }
  /** A filtered breath that never stops. */
  private breath(c: AudioContext, f: number, q: number, rate = 1) {
    const s = c.createBufferSource(),
      b = c.createBiquadFilter();
    s.buffer = this.nz;
    s.loop = true;
    s.playbackRate.value = rate;
    b.type = 'bandpass';
    b.frequency.value = f;
    b.Q.value = q;
    s.connect(b);
    s.start(0, random() * 3);
    return b;
  }
  /** Sources that wait in silence: a heavy door, water against a wall. */
  private build(c: AudioContext) {
    const gain = (v = 0) => {
        const g = c.createGain();
        g.gain.value = v;
        return g;
      },
      swing = (type: OscillatorType, f: number, depth: number, to: AudioParam) => {
        const o = c.createOscillator(),
          g = gain(depth);
        o.type = type;
        o.frequency.value = f;
        o.connect(g).connect(to);
        o.start();
      };
    // cast iron rollers on a rail: a rumble chopped at each turn; the iron screeches when they go slowly
    const place = c.createStereoPanner(),
      rumble = gain(),
      turns = gain(1),
      screech = gain(),
      voice = c.createOscillator(),
      tone = c.createBiquadFilter();
    place.connect(this.out);
    place.connect(gain(1.1)).connect(this.wet);
    this.breath(c, 150, 0.8, 0.6).connect(rumble);
    this.breath(c, 430, 1.4, 0.8).connect(rumble);
    rumble.connect(turns).connect(place);
    swing('sawtooth', 5.3, 0.45, turns.gain);
    voice.type = 'sawtooth';
    voice.frequency.value = 330;
    tone.type = 'bandpass';
    tone.Q.value = 11;
    tone.frequency.value = 1240;
    voice.connect(tone).connect(screech).connect(place);
    voice.start();
    this.door = { place, rumble, screech, voice, tone };
    // lapping: breaths that swell and fall, each at its own pace
    this.lapping = gain();
    for (const [f, q, pace, k] of [
      [420, 1.1, 0.37, 0.6],
      [980, 1.6, 0.61, 0.34],
      [230, 0.9, 0.23, 0.5],
    ]) {
      const g = gain(k * 0.5);
      swing('sine', pace, k * 0.5, g.gain);
      this.breath(c, f, q).connect(g).connect(this.lapping);
    }
    this.lapping.connect(this.out);
    this.lapping.connect(gain(0.5)).connect(this.wet);
  }
  /** A heavy door rolling on its rail: speed in metres per second, 0 once it has stopped. */
  roll(speed: number, at: V3) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime,
      { place, rumble, screech, voice, tone } = this.door,
      v = Math.abs(speed),
      fast = Math.min(1, v / 1.1),
      slow = v > 0.02 ? Math.exp(-(((v - 0.34) / 0.26) ** 2)) : 0,
      [pan, g] = this.hear(at);
    place.pan.setTargetAtTime(pan, t, 0.08);
    rumble.gain.setTargetAtTime(fast * 0.4 * g, t, 0.06);
    screech.gain.setTargetAtTime(
      slow * 0.022 * g * (0.4 + 0.6 * Math.abs(Math.sin(t * 3.1) * Math.sin(t * 7.7))),
      t,
      0.04,
    );
    voice.frequency.setTargetAtTime(300 + 60 * Math.sin(t * 2.3) + 90 * fast, t, 0.05);
    tone.frequency.setTargetAtTime(1180 + 260 * Math.sin(t * 1.9 + 1), t, 0.05);
  }
  /** A short sound, heard from its place. */
  play(kind: Impact, at: V3, force = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime,
      [pan, heard] = this.hear(at, kind === 'thud' ? 9 : 5),
      g = heard * force;
    if (kind === 'thud') {
      this.tone(t, 74, 38, 0.34 * g, 0.34, pan, 1.3);
      this.burst(t, 210, 0.8, 'lowpass', 0.46 * g, 0.003, 0.16, pan, 1.2);
      for (let i = 0; i < 4; i++) {
        const at = t + 0.03 + i * 0.055 + random() * 0.02;
        this.burst(at, 900 + random() * 1400, 5, 'bandpass', (0.1 * g) / (i + 1), 0.001, 0.05, pan, 1.2);
      }
    } else {
      const f = 620 + random() * 500;
      this.tone(t, f, f * 0.8, 0.05 * g, 0.045, pan, 0.9, 'triangle');
      this.burst(t, 1900, 3, 'bandpass', 0.04 * g, 0.001, 0.02, pan, 0.6);
    }
  }
  private burst(
    t: number,
    f: number,
    q: number,
    type: BiquadFilterType,
    g: number,
    a: number,
    d: number,
    pan = 0,
    wet = 0.5,
    f2 = f,
  ) {
    const c = this.ctx!,
      s = c.createBufferSource();
    s.buffer = this.nz;
    const b = c.createBiquadFilter();
    b.type = type;
    b.frequency.setValueAtTime(f, t);
    b.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + a + d);
    b.Q.value = q;
    const e = c.createGain();
    e.gain.setValueAtTime(0, t);
    e.gain.linearRampToValueAtTime(g, t + a);
    e.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    const p = c.createStereoPanner();
    p.pan.value = pan;
    s.connect(b).connect(e).connect(p);
    p.connect(this.out);
    const w = c.createGain();
    w.gain.value = wet;
    p.connect(w).connect(this.wet);
    s.start(t, Math.random() * 3);
    s.stop(t + a + d + 0.05);
  }
  private tone(
    t: number,
    f: number,
    f2: number,
    g: number,
    d: number,
    pan: number,
    wet: number,
    type: OscillatorType = 'sine',
  ) {
    const c = this.ctx!,
      o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + d);
    const e = c.createGain();
    e.gain.setValueAtTime(0, t);
    e.gain.linearRampToValueAtTime(g, t + 0.004);
    e.gain.exponentialRampToValueAtTime(0.0001, t + d);
    const p = c.createStereoPanner();
    p.pan.value = pan;
    o.connect(e).connect(p);
    p.connect(this.out);
    const w = c.createGain();
    w.gain.value = wet;
    p.connect(w).connect(this.wet);
    o.start(t);
    o.stop(t + d + 0.05);
  }
  step(kind: Footstep, run: boolean, land = 0) {
    if (!this.ctx) return;
    if (kind === 'wood' || kind === 'grass') return this.softStep(kind, run, land);
    const t = this.ctx.currentTime,
      g = (run ? 0.62 : 0.38) * (1 + Math.min(1.2, land * 0.18)),
      r = Math.random;
    const pan = (r() - 0.5) * 0.25;
    this.burst(t, 130 + r() * 40, 0.9, 'lowpass', g * 1.5, 0.004, 0.07, pan, 0.35);
    if (kind !== 'water') {
      this.burst(t + 0.006, 1500 + r() * 700, 0.8, 'bandpass', g * 0.42, 0.003, 0.04, pan, 0.5);
      const n = kind === 'gravel' ? 9 : 4;
      for (let i = 0; i < n; i++)
        this.burst(
          t + 0.01 + r() * 0.11,
          2400 + r() * 3800,
          3,
          'bandpass',
          g * (0.1 + r() * 0.22),
          0.001,
          0.008 + r() * 0.018,
          pan + (r() - 0.5) * 0.2,
          0.4,
        );
    }
    if (kind === 'metal') this.tone(t, 310 + r() * 60, 280, g * 0.3, 0.5, pan, 0.8, 'triangle');
    if (kind === 'puddle' || kind === 'water') {
      this.burst(t, 900, 0.6, 'bandpass', g * 1.1, 0.012, 0.16, pan, 0.55, 2600);
      for (let i = 0; i < 6; i++)
        this.tone(
          t + 0.03 + r() * 0.2,
          500 + r() * 900,
          1100 + r() * 900,
          g * 0.13,
          0.035 + r() * 0.03,
          pan + (r() - 0.5) * 0.5,
          0.6,
        );
    }
  }
  /** Hollow boards, or grass and earth. */
  private softStep(kind: 'wood' | 'grass', run: boolean, land: number) {
    const t = this.ctx!.currentTime,
      g = (run ? 0.3 : 0.17) * (kind === 'grass' ? 2 : 0.75) * (1 + Math.min(1.2, land * 0.18)),
      r = random,
      pan = (r() - 0.5) * 0.25;
    if (kind === 'wood') {
      const f = 92 + r() * 34;
      this.tone(t, f, f * 0.62, g * 1.5, 0.12, pan, 0.5, 'triangle');
      this.burst(t, 420 + r() * 180, 1.6, 'bandpass', g * 1.1, 0.002, 0.06, pan, 0.5);
      this.burst(t + 0.004, 1700 + r() * 900, 1.2, 'bandpass', g * 0.22, 0.002, 0.025, pan, 0.4);
      if (r() < 0.22)
        for (let i = 0; i < 4; i++)
          this.tone(t + 0.05 + i * 0.035, 260 + r() * 60 + i * 14, 300 + i * 18, g * 0.05, 0.05, pan, 0.8, 'sawtooth');
    } else {
      this.burst(t, 120 + r() * 40, 0.8, 'lowpass', g * 1.1, 0.006, 0.08, pan, 0.1);
      for (let i = 0; i < 6; i++) {
        const side = pan + (r() - 0.5) * 0.3,
          force = g * (0.1 + r() * 0.14);
        this.burst(t + r() * 0.12, 2600 + r() * 3600, 0.9, 'bandpass', force, 0.012, 0.05 + r() * 0.05, side, 0.05);
      }
    }
  }
  click() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.burst(t, 3200, 2, 'bandpass', 0.36, 0.001, 0.012, 0.1, 0.2);
    this.burst(t + 0.045, 2300, 2, 'bandpass', 0.25, 0.001, 0.014, 0.1, 0.2);
  }
  /** Wood that crackles in a hearth, and now and then a log that settles. */
  private crackle(t: number) {
    const r = random;
    this.nextCrackle = 0.05 + r() * r() * 0.5;
    for (const { position, reach = 2.6, force = 1 } of this.a.fires) {
      const [pan, heard] = this.hear(position, reach),
        g = heard * force;
      if (g < 0.02) continue;
      const snap = (0.05 + r() ** 5 * 0.42) * g;
      this.burst(t, 1500 + r() * 3200, 2 + r() * 3, 'bandpass', snap, 0.0006, 0.006 + r() * 0.02, pan, 0.35);
      if (r() < 0.1) this.burst(t, 240, 0.8, 'lowpass', 0.11 * g, 0.05, 0.5, pan, 0.3);
    }
  }
  /** Birds by day, an owl at night. */
  private sing(t: number) {
    const r = random,
      pan = r() * 1.6 - 0.8,
      k = this.a.birds;
    if (this.night < 0.4) {
      this.nextBird = 1.2 + r() * 5.5;
      const f = 2700 + r() * 1900,
        notes = 2 + Math.floor(r() * 5),
        pace = 0.07 + r() * 0.09,
        slide = r() < 0.5 ? 1.22 : 0.82;
      for (let i = 0; i < notes; i++) {
        const g = 0.011 * k * (0.6 + r() * 0.6);
        this.tone(t + i * pace, f * (1 + 0.06 * (i % 2)), f * slide, g, 0.05 + r() * 0.03, pan, 1.1);
      }
      return;
    }
    this.nextBird = 16 + r() * 34;
    const f = 385 + r() * 30;
    for (const [at, d] of [
      [0, 0.32],
      [0.62, 0.14],
      [0.84, 0.14],
      [1.05, 0.55],
    ])
      this.tone(t + at, f, f * 0.94, 0.018 * k, d, pan, 1.8);
  }
  tick(dt: number) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.wind.frequency.setTargetAtTime(230 + 90 * Math.sin(t * 0.23) + 60 * Math.sin(t * 0.61), t, 0.5);
    this.wg.gain.setTargetAtTime((0.022 + 0.014 * Math.sin(t * 0.17) * Math.sin(t * 0.41)) * this.a.wind, t, 0.6);
    this.ng.gain.setTargetAtTime(this.night * this.a.crickets * 0.0045 * (Math.sin(t * 1.7) > -0.2 ? 1 : 0), t, 0.05);
    this.out.gain.setTargetAtTime(this.vol * LOUDNESS, t, 0.05);
    this.lapping.gain.setTargetAtTime(0.2 * this.a.lapping, t, 0.3);
    if (this.a.fires.length && (this.nextCrackle -= dt) < 0) this.crackle(t);
    if (this.a.birds && (this.nextBird -= dt) < 0) this.sing(t);
    if (this.a.drips && (this.next -= dt) < 0) {
      this.next = (0.5 + Math.random() * 2.6) / this.a.drips;
      const f = 700 + Math.random() * 1300,
        [p, k] = this.drop?.() ?? [Math.random() * 1.6 - 0.8, 1];
      this.tone(t, f, f * 1.9, (0.03 + Math.random() * 0.03) * k, 0.05, p, 1.6);
      this.burst(t, 3000, 1, 'highpass', 0.007 * k, 0.001, 0.02, p, 1);
    }
    if (this.a.creaks && (this.nextC -= dt) < 0) {
      this.nextC = (9 + Math.random() * 20) / this.a.creaks;
      const p = Math.random() * 1.4 - 0.7,
        f = 90 + Math.random() * 120;
      for (let i = 0; i < 5; i++)
        this.tone(
          t + i * 0.09 + Math.random() * 0.05,
          f * (1 + i * 0.05),
          f * (1.1 + i * 0.07),
          0.012,
          0.16,
          p,
          1.8,
          'sawtooth',
        );
    }
  }
}
