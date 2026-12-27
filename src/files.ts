/** Downloads a file. One compressed with gzip is expanded on arrival, whatever the server says about it. */
export async function download(url: string, priority: RequestPriority = 'auto'): Promise<ArrayBuffer> {
  const q = await fetch(url, { priority });
  if (!q.ok) throw new Error(`missing file: ${url}`);
  const d = await q.arrayBuffer(),
    [a, b] = new Uint8Array(d, 0, Math.min(2, d.byteLength));
  if (a !== 0x1f || b !== 0x8b) return d;
  return new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
