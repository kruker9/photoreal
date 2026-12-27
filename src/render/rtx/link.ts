import type { Desktop } from '../../desktop';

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
  /** Where it starts. */
  at: number;
  /** Milliseconds of each `run` on the graphics card. */
  times: number[];
}

/** The connection with the native program that casts rays on the graphics card. */
export class Link {
  private id = 0;
  private waiting = new Map<number, { ok(a: Answer): void; ko(e: Error): void }>();
  /** Called once if the program stops. */
  lost: () => void = () => {};
  private constructor(private socket: WebSocket) {
    socket.onmessage = ({ data }) => this.receive(data);
    socket.onclose = () => {
      for (const { ko } of this.waiting.values()) ko(new Error('the ray tracing program stopped'));
      this.waiting.clear();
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
    const socket = new WebSocket(`ws://127.0.0.1:${at.port}/${at.key}`);
    socket.binaryType = 'arraybuffer';
    return new Promise((ok) => {
      socket.onopen = () => ok(new Link(socket));
      socket.onclose = () => ok(null);
    });
  }
  /** Sends operations, carried out in order. */
  send(ops: Op[]): Promise<Answer> {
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
    return new Promise((ok, ko) => {
      if (this.socket.readyState !== WebSocket.OPEN) return ko(new Error('the ray tracing program stopped'));
      this.waiting.set(id, { ok, ko });
      this.socket.send(message);
    });
  }
  private receive(data: ArrayBuffer) {
    const size = new DataView(data).getUint32(0, true),
      { id, times, error } = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, size))),
      job = this.waiting.get(id);
    this.waiting.delete(id);
    if (error) job?.ko(new Error(error));
    else job?.ok({ data, at: 4 + size, times });
  }
  close() {
    this.socket.close();
  }
}
