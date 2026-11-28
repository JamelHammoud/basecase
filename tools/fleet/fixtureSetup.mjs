export async function fixtureStep(stage, run) {
  const started = performance.now();
  const report = (state) =>
    console.info(
      JSON.stringify({ fleetFixture: { stage, state, elapsedMs: Math.round(performance.now() - started) } }),
    );

  report('started');

  try {
    const value = await run();

    report('completed');

    return value;
  } catch (error) {
    report('failed');

    throw error;
  }
}

export async function fixtureSetup(run) {
  const resources = new AsyncDisposableStack();
  let closing;
  const close = () => (closing ??= resources.disposeAsync());

  try {
    const fixture = await run((release) => resources.defer(release));

    return Object.assign(fixture, { close });
  } catch (error) {
    await close().catch(() => undefined);

    throw error;
  }
}

export function fixtureAttempt(open) {
  let retired = false;
  let closing;
  const acquiring = Promise.resolve().then(open);
  const close = () => {
    retired = true;
    closing ??= acquiring.then(
      (fixture) => fixture.close(),
      () => undefined,
    );

    return closing;
  };
  const ready = acquiring.then(async (fixture) => {
    if (!retired) return fixture;

    await close();

    throw new Error('Fleet fixture setup was closed.');
  });

  return { ready, close };
}
