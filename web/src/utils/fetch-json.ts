/**
 * Reads a fetch Response that may be either raw gzipped bytes (e.g. .json.gz on GitHub Pages)
 * or already transparently decompressed JSON (e.g. when served with Content-Encoding: gzip).
 */
export async function readJsonOrGzip<T>(res: Response): Promise<T> {
  const buf = await res.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const isGzip = bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;

  if (isGzip && typeof DecompressionStream !== 'undefined') {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const text = await new Response(stream).text();
    return JSON.parse(text) as T;
  }

  const text = new TextDecoder('utf-8').decode(bytes);
  return JSON.parse(text) as T;
}
