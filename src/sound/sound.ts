import type { Ambience } from '../level';

export type Footstep = 'tile' | 'gravel' | 'water' | 'puddle' | 'metal';
/** Fully synthesised sounds: footsteps, water, drips, wind, creaks, with hall reverberation. */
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
  private a: Required<Ambience>;
  constructor(a: Ambience = {}) {
    this.a = { wind: 1, echo: 1, drips: 0, creaks: 0, crickets: 1, ...a };
  }
  /** Where the drop falls: heard side and strength. */
  drop: (() => [number, number]) | null = null;
  start() {
    if (this.ctx) {
      this.ctx.resume();
      return;
    }
    const c = (this.ctx = new AudioContext());
    this.out = c.createGain();
    this.out.gain.value = this.vol;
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
    const t = this.ctx.currentTime,
      g = (run ? 0.3 : 0.17) * (1 + Math.min(1.2, land * 0.18)),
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
  click() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.burst(t, 3200, 2, 'bandpass', 0.16, 0.001, 0.012, 0.1, 0.2);
    this.burst(t + 0.045, 2300, 2, 'bandpass', 0.11, 0.001, 0.014, 0.1, 0.2);
  }
  tick(dt: number) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.wind.frequency.setTargetAtTime(230 + 90 * Math.sin(t * 0.23) + 60 * Math.sin(t * 0.61), t, 0.5);
    this.wg.gain.setTargetAtTime((0.022 + 0.014 * Math.sin(t * 0.17) * Math.sin(t * 0.41)) * this.a.wind, t, 0.6);
    this.ng.gain.setTargetAtTime(this.night * this.a.crickets * 0.0045 * (Math.sin(t * 1.7) > -0.2 ? 1 : 0), t, 0.05);
    this.out.gain.setTargetAtTime(this.vol, t, 0.05);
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
