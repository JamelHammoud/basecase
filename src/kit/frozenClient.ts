import type { frozenPartOutput } from './frozenPartOutput';
import type { KitJob } from './types';
import { workerClient, type WorkerClient } from '../utils/workerRpc';
import { type freezeBuildKit, type PreparedFrozenKit, type FrozenKit } from './frozenKit';
import type { copySourcesFromMeshes } from './frozenCopySources';

type FrozenHandlers = {
  partOutput: (
    input: Parameters<typeof frozenPartOutput>[0],
  ) => Promise<{ result: ReturnType<typeof frozenPartOutput> }>;
  copySources: (input: Parameters<typeof copySourcesFromMeshes>[0]) => Promise<{ result: Record<string, string> }>;
  source: (input: Pick<KitJob, 'parts' | 'project'>) => Promise<{ result: string }>;
  prepare: (input: Parameters<typeof freezeBuildKit>[0]) => Promise<{ result: PreparedFrozenKit }>;
  read: (input: PreparedFrozenKit) => Promise<{ result: FrozenKit }>;
};

function checkLocalSupport() {
  if (typeof document !== 'undefined') throw new Error('Kit export needs a worker.');
}

export function frozenClient(): WorkerClient<Omit<FrozenHandlers, 'read'>> {
  return workerClient<Omit<FrozenHandlers, 'read'>>(
    () => new Worker(new URL('./frozen.worker.ts', import.meta.url), { type: 'module' }),
    async () => {
      checkLocalSupport();

      const { freezeBuildKit } = await import('./frozenKit');
      const { jsonHash } = await import('../utils/geometryHash');
      const { copySourcesFromMeshes } = await import('./frozenCopySources');
      const { frozenPartOutput } = await import('./frozenPartOutput');

      return {
        partOutput: async (input) => ({ result: frozenPartOutput(input) }),
        copySources: async (input) => ({ result: copySourcesFromMeshes(input) }),
        source: async (input) => ({ result: jsonHash(input) }),
        prepare: async (input) => ({ result: await freezeBuildKit(input) }),
      };
    },
  );
}

export function frozenReadClient(): WorkerClient<Pick<FrozenHandlers, 'read'>> {
  return workerClient<Pick<FrozenHandlers, 'read'>>(
    () => new Worker(new URL('./frozenRead.worker.ts', import.meta.url), { type: 'module' }),
    async () => {
      checkLocalSupport();

      const { readFrozenKit } = await import('./frozenRead');

      return { read: async (input) => ({ result: readFrozenKit(input) }) };
    },
  );
}

export async function productionCopySources(input: Parameters<typeof copySourcesFromMeshes>[0]) {
  const client = frozenClient();

  try {
    const transfer = Object.values(input.meshes).flatMap((mesh) => [
      mesh.vertices.buffer as ArrayBuffer,
      mesh.indices.buffer as ArrayBuffer,
    ]);

    return await client.call('copySources', input, [...new Set(transfer)]);
  } finally {
    client.dispose();
  }
}

export async function frozenSourceFingerprint(source: Pick<KitJob, 'parts' | 'project'>, signal: AbortSignal) {
  const client = frozenClient();

  signal.throwIfAborted();
  signal.addEventListener('abort', client.dispose, { once: true });

  try {
    return await client.call('source', source);
  } finally {
    signal.removeEventListener('abort', client.dispose);
    client.dispose();
  }
}
