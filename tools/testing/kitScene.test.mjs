import { afterEach, expect, it, vi } from 'vitest';
import { openRetainedKitScene } from '../../e2e/kitScene';

afterEach(() => vi.unstubAllGlobals());

it('retains the exact editable source before loading it and serves later saves through the same store', async () => {
  let handler;
  const load = vi.fn();
  const source = { name: 'Rover', parts: [{ id: 'motor' }, { id: 'plate' }], project: { labelParts: false } };
  const page = {
    route: vi.fn(async (_pattern, serve) => {
      handler = serve;
    }),
    evaluate: async (run, value) => run(value),
  };

  vi.stubGlobal('window', { __studio: { load } });
  await openRetainedKitScene(page, source);

  const loaded = load.mock.calls[0][0];
  const request = async (url, body) => {
    const fulfill = vi.fn();

    await handler({
      request: () => ({ url: () => `http://localhost/api/bridge/${url}`, postDataJSON: () => body }),
      fulfill,
    });

    return JSON.parse(fulfill.mock.calls[0][0].body);
  };

  expect(loaded).toEqual({
    ...source,
    id: 'retained-kit-source',
    globalGoal: '',
    annotations: [],
    updatedAt: '2026-11-16T00:00:00.000Z',
    partCount: 2,
  });
  expect(await request(`scene?id=${loaded.id}`)).toEqual(loaded);
  expect(await request('scenes')).toEqual([loaded]);
  expect(await request('scene?id=missing')).toBeNull();

  const edited = { ...loaded, name: 'Edited rover', parts: [{ id: 'plate' }] };

  await request('save-scene', edited);

  const saved = await request(`scene?id=${loaded.id}`);

  expect(saved).toEqual({ ...edited, partCount: 1, updatedAt: expect.any(String) });
  expect(Number.isFinite(Date.parse(saved.updatedAt))).toBe(true);
  expect(await request('scenes')).toEqual([saved]);
});
