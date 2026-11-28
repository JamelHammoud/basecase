import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { fleetFixture } from './fixture.mjs';
import { fixtureAttempt } from './fixtureSetup.mjs';

const { postgresFixture, freePort, database, startService } = vi.hoisted(() => ({
  postgresFixture: vi.fn(),
  freePort: vi.fn(),
  database: vi.fn(),
  startService: vi.fn(),
}));

vi.mock('./postgres.mjs', () => ({ postgresFixture, freePort }));
vi.mock('../../src/fleet/service/database.mjs', () => ({ database }));
vi.mock('../../src/fleet/service/http.mjs', () => ({ startService }));

let releases;

beforeEach(() => {
  releases = [];
  vi.spyOn(console, 'info').mockImplementation(() => undefined);
  postgresFixture.mockResolvedValue({ url: 'postgres://fixture', close: vi.fn(async () => releases.push('postgres')) });
  freePort.mockResolvedValue(7440);
  database.mockResolvedValue({ end: vi.fn(async () => releases.push('database')) });
  startService.mockResolvedValue({ close: vi.fn(async () => releases.push('http')) });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetAllMocks();
});

it.each([
  ['postgres', []],
  ['port', ['postgres']],
  ['database', ['postgres']],
  ['http', ['database', 'postgres']],
])('releases acquired Fleet resources when %s setup fails and preserves the setup error', async (stage, expected) => {
  const failure = new Error('Setup failed');
  const operations = { postgres: postgresFixture, port: freePort, database, http: startService };

  operations[stage].mockRejectedValueOnce(failure);
  await expect(fleetFixture()).rejects.toBe(failure);
  expect(releases).toEqual(expected);
});

it('continues every cleanup after a failure and closes the fixture only once', async () => {
  const failure = new Error('HTTP close failed');

  startService.mockResolvedValueOnce({
    close: vi.fn(async () => {
      releases.push('http');

      throw failure;
    }),
  });

  const fixture = await fleetFixture();

  await expect(fixture.close()).rejects.toBe(failure);
  await expect(fixture.close()).rejects.toBe(failure);
  expect(releases).toEqual(['http', 'database', 'postgres']);
});

it('preserves the acquisition error even when cleanup also fails', async () => {
  const failure = new Error('HTTP startup failed');

  database.mockResolvedValueOnce({ end: vi.fn(async () => Promise.reject(new Error('Pool close failed'))) });
  startService.mockRejectedValueOnce(failure);
  await expect(fleetFixture()).rejects.toBe(failure);
  expect(releases).toEqual(['postgres']);
});

it('reports completed and failed stages without connection credentials or error text', async () => {
  const failure = new Error('secret-token');

  startService.mockRejectedValueOnce(failure);
  await expect(fleetFixture()).rejects.toBe(failure);

  const output = console.info.mock.calls.map(([line]) => JSON.parse(line).fleetFixture);

  expect(output).toEqual([
    { stage: 'http.port', state: 'started', elapsedMs: expect.any(Number) },
    { stage: 'http.port', state: 'completed', elapsedMs: expect.any(Number) },
    { stage: 'database.migrate', state: 'started', elapsedMs: expect.any(Number) },
    { stage: 'database.migrate', state: 'completed', elapsedMs: expect.any(Number) },
    { stage: 'http.start', state: 'started', elapsedMs: expect.any(Number) },
    { stage: 'http.start', state: 'failed', elapsedMs: expect.any(Number) },
    { stage: 'http.close', state: 'started', elapsedMs: expect.any(Number) },
    { stage: 'http.close', state: 'completed', elapsedMs: expect.any(Number) },
    { stage: 'database.close', state: 'started', elapsedMs: expect.any(Number) },
    { stage: 'database.close', state: 'completed', elapsedMs: expect.any(Number) },
    { stage: 'postgres.close', state: 'started', elapsedMs: expect.any(Number) },
    { stage: 'postgres.close', state: 'completed', elapsedMs: expect.any(Number) },
  ]);
  expect(JSON.stringify(output)).not.toMatch(/postgres:\/\/|secret-token/);
});

it('keeps the current pool getter and releases replacements after a restart', async () => {
  const fixture = await fleetFixture();
  const original = fixture.pool;
  const replacement = { end: vi.fn(async () => releases.push('replacement')) };

  database.mockResolvedValueOnce(replacement);
  await fixture.restart();
  expect(fixture.pool).toBe(replacement);
  expect(fixture.pool).not.toBe(original);
  await fixture.close();
  expect(releases).toEqual(['http', 'database', 'http', 'replacement', 'postgres']);
});

it('retains a pending setup through retirement and refuses late delivery after cleanup', async () => {
  const acquisition = Promise.withResolvers();
  const close = vi.fn(async () => undefined);
  const attempt = fixtureAttempt(() => acquisition.promise);
  const retired = attempt.close();
  const result = expect(attempt.ready).rejects.toThrow('Fleet fixture setup was closed.');

  acquisition.resolve({ close });
  await result;
  await retired;
  await attempt.close();
  expect(close).toHaveBeenCalledOnce();
});

it('retains a rejected acquisition without masking its error or inventing a resource', async () => {
  const failure = new Error('Setup refused');
  const attempt = fixtureAttempt(async () => Promise.reject(failure));

  await expect(attempt.ready).rejects.toBe(failure);
  await attempt.close();
});

it('releases the database cluster after a failed restart without closing retired resources again', async () => {
  const fixture = await fleetFixture();
  const failure = new Error('Restart migration failed');

  database.mockRejectedValueOnce(failure);
  await expect(fixture.restart()).rejects.toBe(failure);
  await fixture.close();
  expect(releases).toEqual(['http', 'database', 'postgres']);
});

it('retains cleanup failure from a late acquisition and attempts that cleanup only once', async () => {
  const acquisition = Promise.withResolvers();
  const failure = new Error('Late cleanup failed');
  const close = vi.fn(async () => Promise.reject(failure));
  const attempt = fixtureAttempt(() => acquisition.promise);
  const retired = attempt.close();
  const readiness = expect(attempt.ready).rejects.toBe(failure);
  const cleanup = expect(retired).rejects.toBe(failure);

  acquisition.resolve({ close });
  await Promise.all([readiness, cleanup]);
  await expect(attempt.close()).rejects.toBe(failure);
  expect(close).toHaveBeenCalledOnce();
});

it.each(['database', 'http'])(
  'retains a pending %s restart until teardown releases its replacement resources',
  async (stage) => {
    const fixture = await fleetFixture();
    const started = Promise.withResolvers();
    const acquisition = Promise.withResolvers();
    const replacement = {
      end: vi.fn(async () => releases.push('replacement database')),
      close: vi.fn(async () => releases.push('replacement http')),
    };
    const operations = { database, http: startService };

    operations[stage].mockImplementationOnce(() => {
      started.resolve();

      return acquisition.promise;
    });

    const restarting = fixture.restart();

    await started.promise;

    const joined = fixture.restart();
    const closing = fixture.close();

    acquisition.resolve(replacement);
    await Promise.all([restarting, joined, closing]);
    expect(stage === 'database' ? replacement.end : replacement.close).toHaveBeenCalledOnce();
    expect(database).toHaveBeenCalledTimes(2);
    expect(startService).toHaveBeenCalledTimes(2);
    expect(releases.at(-1)).toBe('postgres');
    await expect(fixture.restart()).rejects.toThrow('Fleet fixture setup was closed.');
  },
);
