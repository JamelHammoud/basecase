import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { build } from 'rolldown';
import { expect, it, onTestFinished, vi } from 'vitest';
import { readContent } from '../../src/kit/buildPersistence';
import { repairKitFixture } from '../../src/kit/buildRepair.fixtures';

it('opens and rejects retained kits through the reader worker without loading manufacturing producers', async () => {
  const bundled = await build({
    input: fileURLToPath(new URL('../../src/kit/frozenRead.worker.ts', import.meta.url)),
    platform: 'node',
    write: false,
    output: { format: 'cjs', codeSplitting: false },
  });
  const chunk = bundled.output.find((entry) => entry.type === 'chunk');

  expect(chunk).toBeDefined();
  expect(Object.keys(chunk.modules).some((file) => file.endsWith('/frozenRead.ts'))).toBe(true);
  expect(Object.keys(chunk.modules).some((file) => /\/(buildKit|electrical|drawings|frozenKit)\.ts$/.test(file))).toBe(
    false,
  );

  const threads = [];
  const urls = [];
  const source = `const { parentPort } = require('node:worker_threads');
    globalThis.self = { postMessage: (data) => parentPort.postMessage(data) };
    ${chunk.code}
    parentPort.on('message', (data) => self.onmessage({ data }));`;

  onTestFinished(async () => {
    vi.unstubAllGlobals();
    await Promise.all(threads.map((thread) => thread.terminate()));
  });
  vi.stubGlobal(
    'Worker',
    class {
      constructor(url) {
        urls.push(url);
        this.thread = new Worker(source, { eval: true });
        threads.push(this.thread);
        this.thread.on('message', (data) => this.onmessage?.({ data }));
        this.thread.on('error', (error) => this.onerror?.({ message: error.message }));
      }

      postMessage(data) {
        this.thread.postMessage(data);
      }

      terminate() {
        void this.thread.terminate();
      }
    },
  );

  const fixture = await repairKitFixture();

  expect(await readContent(fixture.content)).toEqual(fixture.kit);

  const damaged = structuredClone(fixture.content);
  const asset = Object.values(damaged.assets)[0];

  asset.text += ' ';
  await expect(readContent(damaged)).rejects.toThrow('The build kit is damaged.');
  expect(urls).toHaveLength(2);
  expect(urls.every((url) => url.pathname.endsWith('/frozenRead.worker.ts'))).toBe(true);
});
