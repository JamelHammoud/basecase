export { frozenViewParts } from './frozenView';
export { readFrozenKit } from './frozenRead';

import { checkedKitElectrical } from './electrical';
import { checkedKitDrawings } from './drawings';
import type { MeshData } from '../print/threeMf';
import type { ProjectSettings, ScenePart } from '../types/robotics';
import { frozenKitContent } from './frozenContent';

export { frozenKitContent, type PreparedFrozenKit } from './frozenContent';

import { kitManifest } from './buildKit';
import { kitSheets } from './sheets';
import { checkKitSource } from './limits';
import type { KitJob, KitManifest } from './types';
import { copySourceKeys } from '../print/copySource';
import { purchaseSnapshot } from '../utils/purchaseSnapshot';

export interface FrozenKit {
  format: 'basecase-frozen-build';
  schema: 1;
  manifest: KitManifest;
  parts: ScenePart[];
  project: ProjectSettings;
  geometry: Record<string, { positions: number[]; indices: number[] }>;
  outputs: Record<string, number[]>;
  productionKeys?: Record<string, string>;
  legacyKeys?: Record<string, string>;
  provenance: Pick<KitJob, 'purchases' | 'measures' | 'spec'> & { printPlan: KitJob['print']['plan'] };
}

export async function freezeBuildKit({ job, meshes = {} }: { job: KitJob; meshes?: Record<string, MeshData> }) {
  checkKitSource(job.parts);

  const electrical = await checkedKitElectrical(job);
  const drawings = job.drawings ? (await checkedKitDrawings(job)).files : {};
  const manifest = kitManifest(job);
  const printedIds = new Set(manifest.printed.map((part) => part.id));
  const geometry = Object.fromEntries(
    Object.entries(meshes).map(([id, mesh]) => [
      id,
      { positions: Array.from(mesh.vertices), indices: Array.from(mesh.indices) },
    ]),
  );

  return frozenKitContent({
    format: 'basecase-frozen-build',
    schema: 1,
    manifest,
    parts: job.parts,
    project: job.project,
    geometry,
    productionKeys: copySourceKeys(
      job.parts.filter((part) => printedIds.has(part.id)),
      geometry,
    ),
    outputs: Object.fromEntries(
      Object.entries({
        ...Object.fromEntries(Object.entries(job.files).map(([key, bytes]) => [`plates/${key}.3mf`, bytes])),
        ...Object.fromEntries(kitSheets(job).map((sheet) => [sheet.file, new TextEncoder().encode(sheet.dxf)])),
        ...electrical,
        ...drawings,
      }).map(([key, bytes]) => [key, Array.from(bytes)]),
    ),
    provenance: {
      purchases: purchaseSnapshot(job.purchases),
      measures: job.measures,
      spec: job.spec,
      printPlan: job.print.plan,
    },
  });
}
