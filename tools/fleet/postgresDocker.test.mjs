import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { postgresFixture } from './postgres.mjs';

const { execute, spawn } = vi.hoisted(() => ({ execute: vi.fn(), spawn: vi.fn() }));

vi.mock('node:child_process', async (original) => {
  const { promisify } = await import('node:util');

  return { ...(await original()), execFile: Object.assign(vi.fn(), { [promisify.custom]: execute }), spawn };
});

let logs;

beforeEach(() => {
  vi.spyOn(console, 'info').mockImplementation(() => undefined);
  vi.stubGlobal('process', { ...process, platform: 'linux' });
  vi.stubEnv('FLEET_TEST_DATABASE_URL', '');
  logs = Object.assign(new EventEmitter(), { stdout: new PassThrough(), stderr: new PassThrough(), kill: vi.fn() });
  execute.mockResolvedValue({ stdout: 'fixture-container' });
  spawn.mockImplementation(() => {
    queueMicrotask(() => logs.stdout.write('listening on IPv4\ndatabase system is ready to accept connections'));

    return logs;
  });
});

afterEach(() => {
  logs.stdout.destroy();
  logs.stderr.destroy();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.resetAllMocks();
});

it.each(['ready', 'port'])('stops the owned Docker cluster after %s failure', async (stage) => {
  const failure = new Error('Docker fixture failed');

  if (stage === 'ready') {
    spawn.mockImplementationOnce(() => {
      queueMicrotask(() => logs.emit('error', failure));

      return logs;
    });
  }

  if (stage === 'port') execute.mockResolvedValueOnce({ stdout: 'fixture-container' }).mockRejectedValueOnce(failure);

  await expect(postgresFixture()).rejects.toBe(failure);
  expect(logs.kill).toHaveBeenCalledOnce();
  expect(execute.mock.calls.at(-1)).toEqual(['docker', ['stop', '--time', '0', 'fixture-container']]);
});

it('keeps an externally supplied database outside fixture ownership', async () => {
  vi.stubEnv('FLEET_TEST_DATABASE_URL', 'postgres://external');

  const fixture = await postgresFixture();

  expect(fixture.url).toBe('postgres://external');
  await fixture.close();
  expect(execute).not.toHaveBeenCalled();
});
