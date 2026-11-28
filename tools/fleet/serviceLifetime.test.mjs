import { createServer } from 'node:net';
import { afterEach, expect, it, vi } from 'vitest';
import { startService } from '../../src/fleet/service/http.mjs';

const { close } = vi.hoisted(() => ({ close: vi.fn(async () => undefined) }));

vi.mock('../../src/fleet/service/subscriptions.mjs', () => ({ subscriptions: async () => ({ close }) }));

afterEach(() => vi.resetAllMocks());

it('releases the notification connection when binding HTTP fails, preserving the bind error', async () => {
  const occupied = createServer();

  await new Promise((resolve) => occupied.listen(0, '127.0.0.1', resolve));

  try {
    close.mockRejectedValueOnce(new Error('Listener close failed'));
    await expect(
      startService({ pool: {}, origin: `http://127.0.0.1:${occupied.address().port}` }),
    ).rejects.toMatchObject({
      code: 'EADDRINUSE',
    });
    expect(close).toHaveBeenCalledOnce();
  } finally {
    await new Promise((resolve) => occupied.close(resolve));
  }
});

it('closes its HTTP socket even when notification cleanup fails', async () => {
  const service = await startService({ pool: {}, origin: 'http://127.0.0.1:7440', port: 0 });
  const port = service.server.address().port;
  const failure = new Error('Listener close failed');

  try {
    close.mockRejectedValueOnce(failure);
    await expect(service.close()).rejects.toBe(failure);
    expect(service.server.listening).toBe(false);
    await expect(fetch(`http://127.0.0.1:${port}`)).rejects.toThrow();
  } finally {
    service.server.closeAllConnections();
    await new Promise((resolve) => service.server.close(resolve));
  }
});
