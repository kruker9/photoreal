import type { Desktop } from '../../desktop';

const STOPPED = 'the ray tracing program stopped';

/** What the native program can be asked: see native/src/gpu.rs. Sizes in bytes, except where said. */
export type Op =
  | { op: 'buffer'; name: string; length: number }
  | { op: 'write'; name: string; to?: number; data: ArrayBufferView }
  | {
      op: 'texture';
      name: string;
      width: number;
      height: number;
      format: string;
      levels: number;
      data: ArrayBufferView;
    }
  | { op: 'mesh'; name: string; opaque: number; crossed: number; data: ArrayBufferView }
  | { op: 'scene'; name: string; instances: Placed[] }
  | { op: 'program'; name: string; source: string; binds: Bind[] }
  | { op: 'run'; program: string; groups: [number, number, number]; with?: Record<string, string> }
  | { op: 'read'; name: string; size: number };
/** A mesh in the scene. mask: the rays that share a bit with it can meet it, 255 by default. */
export interface Placed {
  mesh: string;
  matrix: number[];
  number: number;
  mask?: number;
}
export interface Bind {
  name: string;
  kind: 'uniform' | 'read' | 'write' | 'texture' | 'repeat' | 'clamp' | 'scene';
}
export interface Answer {
  /** What the `read` operations asked for, one after the other. */
  data: ArrayBuffer;
  /** Milliseconds of each `run` on the graphics card. */
  times: number[];
}

// Large answers are received in another thread: the one of the game never copies them
const RECEIVER = `onmessage = async ({ data: { id, url } }) => {
  try {
    const answer = await fetch(url),
      data = answer.ok ? await answer.arrayBuffer() : null;
    postMessage({ id, data }, data ? [data] : []);
  } catch {
    postMessage({ id, data: null });
  }
};`;

/** The connection with the native program that casts rays on the graphics card. */
export class Link {
  private id = 0;
  private waiting = new Map<number, { ok(times: number[]): void; ko(e: Error): void }>();
  private fetching = new Map<number, (data: ArrayBuffer | null) => void>();
  private receiver: Worker;
  /** Called once if the program stops. */
  lost: () => void = () => {};
  private constructor(
    private socket: WebSocket,
    private address: string,
  ) {
    const code = URL.createObjectURL(new Blob([RECEIVER], { type: 'text/javascript' }));
    this.receiver = new Worker(code);
    URL.revokeObjectURL(code);
    this.receiver.onmessage = ({ data: { id, data } }) => {
      this.fetching.get(id)?.(data);
      this.fetching.delete(id);
    };
    socket.onmessage = ({ data }) => {
      const { id, times, error } = JSON.parse(data),
        job = this.waiting.get(id);
      this.waiting.delete(id);
      if (error) job?.ko(new Error(error));
      else job?.ok(times);
    };
    socket.onclose = () => {
      this.receiver.terminate();
      for (const { ko } of this.waiting.values()) ko(new Error(STOPPED));
      for (const ok of this.fetching.values()) ok(null);
      this.waiting.clear();
      this.fetching.clear();
      this.lost();
    };
  }
  /** Null without the application, or when the graphics card has no cores for ray tracing. */
  static async open(app: Desktop | undefined): Promise<Link | null> {
    const at = await app?.rays?.();
    if (!at) return null;
    if ('missing' in at) {
      console.info('without ray tracing:', at.missing);
      return null;
    }
    const address = `127.0.0.1:${at.port}/${at.key}`,
      socket = new WebSocket(`ws://${address}`);
    return new Promise((ok) => {
      socket.onopen = () => ok(new Link(socket, `http://${address}`));
      socket.onclose = () => ok(null);
    });
  }
  private fetch(id: number): Promise<ArrayBuffer | null> {
    return new Promise((ok) => {
      this.fetching.set(id, ok);
      this.receiver.postMessage({ id, url: `${this.address}/${id}` });
    });
  }
  /** Sends operations, carried out in order. */
  async send(ops: Op[]): Promise<Answer> {
    const id = ++this.id,
      parts: ArrayBufferView[] = [];
    let size = 0;
    const head = JSON.stringify({
        id,
        ops: ops.map((o) => {
          if (!('data' in o)) return o;
          const { data, ...rest } = o,
            at = size;
          parts.push(data);
          size += data.byteLength;
          return { ...rest, at, size: data.byteLength };
        }),
      }),
      header = new TextEncoder().encode(head),
      message = new Uint8Array(4 + header.length + size);
    new DataView(message.buffer).setUint32(0, header.length, true);
    message.set(header, 4);
    let to = 4 + header.length;
    for (const p of parts) {
      message.set(new Uint8Array(p.buffer, p.byteOffset, p.byteLength), to);
      to += p.byteLength;
    }
    if (this.socket.readyState !== WebSocket.OPEN) throw new Error(STOPPED);
    const done = new Promise<number[]>((ok, ko) => this.waiting.set(id, { ok, ko }));
    this.socket.send(message);
    if (!ops.some(({ op }) => op === 'read')) return { data: new ArrayBuffer(0), times: await done };
    // asked for before it is there, not to lose the time of a question
    const early = this.fetch(id),
      times = await done,
      data = (await early) ?? (await this.fetch(id));
    if (!data) throw new Error(STOPPED);
    return { data, times };
  }
  close() {
    this.socket.close();
  }
}
