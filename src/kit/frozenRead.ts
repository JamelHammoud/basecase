import type { FrozenKit } from './frozenKit';
import { hydrateFrozenKit, type PreparedFrozenKit } from './frozenContent';
import { checkKitSource } from './limits';
import { frozenViewParts } from './frozenView';
import { copySourceKeys } from '../print/copySource';
import { shapeKey } from '../print/shapeKey';

export function readFrozenKit(content: PreparedFrozenKit): FrozenKit {
  const kit = hydrateFrozenKit(content);

  checkFrozenEnvelope(kit);

  checkKitSource(kit.parts);
  checkFrozenReferences(kit);

  frozenViewParts(kit);

  checkFrozenOutputs(kit);

  const printedIds = new Set(kit.manifest.printed.map((part) => part.id));
  const printed = kit.parts.filter((part) => printedIds.has(part.id));

  return {
    ...kit,
    productionKeys: copySourceKeys(printed, kit.geometry),
    legacyKeys: Object.fromEntries(printed.map((part) => [part.id, shapeKey(part)])),
  };
}

function checkFrozenOutputs(kit: FrozenKit) {
  const files = [
    ...kit.manifest.printed.flatMap((part) => part.outputs.map((output) => `plates/${output.file}`)),
    ...kit.manifest.sheets.map((sheet) => sheet.file),
    ...(kit.manifest.electrical ? [kit.manifest.electrical.manifest] : []),
    ...(kit.manifest.drawings?.sheets.flatMap((sheet) => [`drawings/${sheet.svg}`, `drawings/${sheet.geometryFile}`]) ??
      []),
  ];

  if (kit.manifest.printed.some((part) => !part.outputs.length) || files.some((file) => !kit.outputs[file]?.length))
    throw new Error('The build kit is damaged.');
}

function checkFrozenEnvelope(kit: FrozenKit) {
  if (
    kit.format !== 'basecase-frozen-build' ||
    kit.schema !== 1 ||
    kit.manifest?.format !== 'basecase-manufacturing-kit' ||
    kit.manifest.schema !== 1 ||
    !kit.parts?.length ||
    !kit.manifest.guide?.steps.length ||
    !kit.project ||
    !kit.geometry
  )
    throw new Error('The build kit is damaged.');
}

function checkFrozenReferences(kit: FrozenKit) {
  const ids = new Set(kit.parts.filter((part) => part.role === 'solid').map((part) => part.id));
  const plan = kit.manifest.guide;
  const covered = new Set(plan.steps.flatMap((step) => step.partIds));

  if (
    ids.size !== plan.partIds.length ||
    plan.steps.length > 10000 ||
    plan.partIds.some((id) => !ids.has(id) || !covered.has(id)) ||
    [...covered].some((id) => !ids.has(id))
  )
    throw new Error('The build kit is damaged.');

  for (const id of ids) checkGeometry(kit.geometry[id]);
}

function checkGeometry(geometry: FrozenKit['geometry'][string] | undefined) {
  if (
    !geometry ||
    !Array.isArray(geometry.positions) ||
    !Array.isArray(geometry.indices) ||
    geometry.positions.length < 9 ||
    geometry.positions.length % 3 ||
    geometry.indices.length < 3 ||
    geometry.indices.length % 3 ||
    !geometry.positions.every(Number.isFinite)
  )
    throw new Error('The build geometry is missing.');

  const count = geometry.positions.length / 3;

  if (geometry.indices.some((index) => !Number.isInteger(index) || index < 0 || index >= count))
    throw new Error('The build geometry is missing.');
}
