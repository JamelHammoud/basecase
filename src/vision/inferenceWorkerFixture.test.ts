import { afterEach, expect, it, onTestFinished, vi } from 'vitest';
import { openInferenceWorker } from './inferenceWorkerFixture';

const fixture = vi.hoisted(() => ({
  launch: vi.fn(),
  build: vi.fn(),
}));

vi.mock('playwright-core', () => ({ chromium: { launchPersistentContext: fixture.launch } }));
vi.mock('vite', () => ({ build: fixture.build }));

afterEach(() => vi.resetAllMocks());

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });

  return { promise, resolve };
}

function retireOpening(setup: AbortController, finish: () => void, opening: ReturnType<typeof openInferenceWorker>) {
  onTestFinished(async () => {
    setup.abort();
    finish();
    await opening.then(
      (app) => app.close(),
      () => undefined,
    );
  });
}

function bundle() {
  const output = {
    output: [
      { type: 'chunk', fileName: 'worker.js', code: 'worker' },
      { type: 'asset', fileName: 'runtime.wasm', source: new Uint8Array([1, 2]) },
    ],
  };

  fixture.build.mockResolvedValue(output);

  return output;
}

function url() {
  const options = fixture.launch.mock.calls[0][1] as { args: string[] };

  return options.args.find((argument) => argument.startsWith('--app='))!.slice(6);
}

it('serves production worker assets and closes the owned browser and server', async () => {
  bundle();

  const page = {};
  const close = vi.fn().mockResolvedValue(undefined);

  fixture.launch.mockResolvedValue({ pages: () => [page], close });

  const app = await openInferenceWorker(new AbortController().signal);
  const origin = url();

  expect(app.page).toBe(page);
  expect(await (await fetch(new URL('worker.js', origin))).text()).toBe('worker');
  expect((await fetch(origin)).headers.get('cross-origin-embedder-policy')).toBe('credentialless');
  expect((await fetch(new URL('runtime.wasm', origin))).headers.get('content-type')).toBe('application/wasm');
  await app.close();
  await app.close();
  expect(close).toHaveBeenCalledTimes(1);
  await expect(fetch(origin)).rejects.toThrow();
});

it('closes a browser that arrives after setup cancellation', async () => {
  bundle();

  const setup = new AbortController();
  const close = vi.fn().mockResolvedValue(undefined);

  fixture.launch.mockImplementation(async () => {
    setup.abort();

    return { pages: () => [{}], close };
  });
  await expect(openInferenceWorker(setup.signal)).rejects.toThrow();
  expect(close).toHaveBeenCalledTimes(1);
  await expect(fetch(url())).rejects.toThrow();
});

it('launches Chrome while compiling and waits for both before publishing the fixture', async () => {
  const output = bundle();
  const compiling = deferred<typeof output>();
  const setup = new AbortController();
  const close = vi.fn().mockResolvedValue(undefined);
  const completed = vi.fn();

  fixture.build.mockReturnValue(compiling.promise);
  fixture.launch.mockResolvedValue({ pages: () => [{}], close });

  const opening = openInferenceWorker(setup.signal).then((app) => {
    completed();

    return app;
  });

  retireOpening(setup, () => compiling.resolve(output), opening);
  await vi.waitFor(() => expect(fixture.launch).toHaveBeenCalledOnce());
  expect((await fetch(url())).ok).toBe(true);
  expect(completed).not.toHaveBeenCalled();
  compiling.resolve(output);

  const app = await opening;

  expect(await (await fetch(new URL('worker.js', url()))).text()).toBe('worker');
  await app.close();
  expect(close).toHaveBeenCalledOnce();
});

it('awaits and closes a late browser when compilation fails', async () => {
  const launching = deferred<unknown>();
  const setup = new AbortController();
  const close = vi.fn().mockResolvedValue(undefined);
  const browser = { pages: () => [{}], close };

  fixture.build.mockRejectedValue(new Error('Compilation failed'));
  fixture.launch.mockReturnValue(launching.promise);

  const opening = openInferenceWorker(setup.signal);
  const failed = expect(opening).rejects.toThrow('Compilation failed');

  retireOpening(setup, () => launching.resolve(browser), opening);
  await vi.waitFor(async () => {
    expect(fixture.launch).toHaveBeenCalledOnce();
    await expect(fetch(url())).rejects.toThrow();
  });
  launching.resolve(browser);
  await failed;
  expect(close).toHaveBeenCalledOnce();
});

it('refuses publication when setup is cancelled after Chrome arrives but before compilation finishes', async () => {
  const output = bundle();
  const compiling = deferred<typeof output>();
  const setup = new AbortController();
  const close = vi.fn().mockResolvedValue(undefined);

  fixture.build.mockReturnValue(compiling.promise);
  fixture.launch.mockResolvedValue({ pages: () => [{}], close });

  const opening = openInferenceWorker(setup.signal);
  const failed = expect(opening).rejects.toThrow();

  retireOpening(setup, () => compiling.resolve(output), opening);
  await vi.waitFor(() => expect(fixture.launch).toHaveBeenCalledOnce());
  expect((await fetch(url())).ok).toBe(true);
  setup.abort();
  compiling.resolve(output);
  await failed;
  expect(close).toHaveBeenCalledOnce();
  await expect(fetch(url())).rejects.toThrow();
});

it('closes its server when Chrome launch fails', async () => {
  bundle();
  fixture.launch.mockRejectedValue(new Error('Chrome unavailable'));
  await expect(openInferenceWorker(new AbortController().signal)).rejects.toThrow('Chrome unavailable');
  await expect(fetch(url())).rejects.toThrow();
});

it('releases both resources when Chrome has no initial page', async () => {
  bundle();

  const close = vi.fn().mockResolvedValue(undefined);

  fixture.launch.mockResolvedValue({ pages: () => [], close });
  await expect(openInferenceWorker(new AbortController().signal)).rejects.toThrow('Expected the inference test page.');
  expect(close).toHaveBeenCalledTimes(1);
  await expect(fetch(url())).rejects.toThrow();
});

it('preserves setup failure and closes the server when browser cleanup rejects', async () => {
  bundle();

  const close = vi.fn().mockRejectedValue(new Error('Chrome cleanup failed'));

  fixture.launch.mockResolvedValue({ pages: () => [], close });
  await expect(openInferenceWorker(new AbortController().signal)).rejects.toThrow('Expected the inference test page.');
  expect(close).toHaveBeenCalledTimes(1);
  await expect(fetch(url())).rejects.toThrow();
});

it('owns custom main-module installation and releases its resources when installation fails', async () => {
  bundle();

  const close = vi.fn().mockResolvedValue(undefined);
  const addScriptTag = vi.fn().mockRejectedValue(new Error('Module installation failed'));

  fixture.launch.mockResolvedValue({ pages: () => [{ addScriptTag }], close });
  await expect(openInferenceWorker(new AbortController().signal, 'camera-fixture.ts')).rejects.toThrow(
    'Module installation failed',
  );
  expect(addScriptTag).toHaveBeenCalledWith({ url: '/worker.js', type: 'module' });
  expect(close).toHaveBeenCalledTimes(1);
  await expect(fetch(url())).rejects.toThrow();
});
