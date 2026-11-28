export interface FixtureAttempt<T> {
  ready: Promise<T>;
  close(): Promise<void>;
}

export function fixtureAttempt<T extends { close(): Promise<void> }>(open: () => Promise<T>): FixtureAttempt<T>;

export function fixtureStep<T>(stage: string, run: () => Promise<T>): Promise<T>;

export function fixtureSetup<T>(run: (defer: (release: () => Promise<unknown>) => void) => Promise<T>): Promise<
  T & {
    close(): Promise<void>;
  }
>;
