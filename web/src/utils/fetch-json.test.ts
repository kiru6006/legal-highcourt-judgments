import { describe, it, expect } from 'vitest';
import { gzipSync } from 'zlib';
import { readJsonOrGzip } from './fetch-json';

describe('readJsonOrGzip', () => {
  it('parses plain JSON response without throwing', async () => {
    const payload = [{ jid: 'abc', title: 'Test v. State' }];
    const res = new Response(JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });
    const parsed = await readJsonOrGzip<typeof payload>(res);
    expect(parsed).toEqual(payload);
  });

  it('decompresses raw gzipped JSON response', async () => {
    const payload = [{ jid: 'xyz', title: 'Gzip v. State' }];
    const gz = gzipSync(Buffer.from(JSON.stringify(payload), 'utf-8'));
    const res = new Response(gz, {
      headers: { 'Content-Type': 'application/gzip' },
    });
    const parsed = await readJsonOrGzip<typeof payload>(res);
    expect(parsed).toEqual(payload);
  });
});
