import { afterEach, expect, it, vi } from 'vitest';
import { database } from '../../src/fleet/service/database.mjs';

const { Pool } = vi.hoisted(() => ({ Pool: vi.fn() }));

vi.mock('pg', () => ({ Pool }));

afterEach(() => vi.resetAllMocks());

it.each(['connect', 'migration'])(
  'closes a pool after %s failure without replacing the original error',
  async (stage) => {
    const failure = new Error('Database setup failed');
    const client = { query: vi.fn(async () => ({})), release: vi.fn() };
    const pool = {
      connect: vi.fn(async () => client),
      end: vi.fn(async () => Promise.reject(new Error('Pool cleanup failed'))),
    };

    if (stage === 'connect') pool.connect.mockRejectedValueOnce(failure);

    if (stage === 'migration') client.query.mockResolvedValueOnce({}).mockRejectedValueOnce(failure);

    Pool.mockImplementation(function () {
      return pool;
    });
    await expect(database('postgres://fixture')).rejects.toBe(failure);
    expect(pool.end).toHaveBeenCalledOnce();
    expect(client.release).toHaveBeenCalledTimes(Number(stage === 'migration'));
  },
);
