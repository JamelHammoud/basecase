import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import {
  EMPTY_TREE,
  knowsFrame,
  linkAnchor,
  resolveFrame,
  tfTree,
  type FrameAnchors,
  type FrameTransform,
} from './dataFrames';

const UPRIGHT = [1, 0, 0, 0];
const TURN_Z = [Math.SQRT1_2, 0, 0, Math.SQRT1_2];

const edge = (
  parent: string,
  child: string,
  p: [number, number, number],
  moving?: { stamp: number },
): FrameTransform => ({
  parent,
  child,
  stamp: moving?.stamp ?? 0,
  pose: { p, q: [0, 0, 0, 1] },
  fixed: !moving,
});

const at = (m: THREE.Matrix4 | null, local: [number, number, number] = [0, 0, 0]) =>
  new THREE.Vector3(...local)
    .applyMatrix4(m!)
    .toArray()
    .map((v) => Math.round(v * 1000) / 1000 || 0);

const anchors = (links: Record<string, THREE.Matrix4>, base: THREE.Matrix4 | null = null): FrameAnchors => ({
  links: new Map(Object.entries(links)),
  base,
});

describe('frame membership', () => {
  it.each([300, 600])('stops reading a %i-edge tree at the first matching parent', (size) => {
    const tree = tfTree(Array.from({ length: size }, (_, i) => edge(`parent-${i}`, `child-${i}`, [0, 0, 0])));
    const placed = anchors({ robot: new THREE.Matrix4() });
    const values = tree.edges.values.bind(tree.edges);
    const reads = vi.fn();

    vi.spyOn(tree.edges, 'values').mockImplementation(() => {
      const iterator = values();
      const next = iterator.next.bind(iterator);

      vi.spyOn(iterator, 'next').mockImplementation(() => {
        reads();

        return next();
      });

      return iterator;
    });

    expect(knowsFrame(tree, 'robot', placed)).toBe(true);
    expect(knowsFrame(tree, 'child-0', placed)).toBe(true);
    expect(reads).not.toHaveBeenCalled();
    expect(knowsFrame(tree, 'parent-0', placed)).toBe(true);
    expect(reads).toHaveBeenCalledTimes(1);

    reads.mockClear();

    expect(knowsFrame(tree, `parent-${size - 1}`, placed)).toBe(true);
    expect(reads).toHaveBeenCalledTimes(size);

    reads.mockClear();

    expect(knowsFrame(tree, 'missing', placed)).toBe(false);
    expect(reads).toHaveBeenCalledTimes(size + 1);
  });

  it('observes replaced parents and empty trees without retaining membership', () => {
    const tree = tfTree([edge('old', 'sensor', [0, 0, 0]), edge('current', 'sensor', [1, 0, 0])]);
    const placed = anchors({ robot: new THREE.Matrix4() });

    expect(knowsFrame(tree, 'old', placed)).toBe(false);
    expect(knowsFrame(tree, 'current', placed)).toBe(true);

    tree.edges.get('sensor')!.parent = 'next';

    expect(knowsFrame(tree, 'current', placed)).toBe(false);
    expect(knowsFrame(tree, 'next', placed)).toBe(true);
    expect(knowsFrame(EMPTY_TREE, 'missing', placed)).toBe(false);
    expect(knowsFrame(EMPTY_TREE, 'robot', placed)).toBe(true);
  });
});

describe('resolving a message frame to the robot', () => {
  it('maps ROS metres, Z up, onto the scene in millimetres, Y up', () => {
    expect(at(linkAnchor([1, 2, 3], UPRIGHT))).toEqual([1000, 3000, -2000]);
    expect(at(linkAnchor([0, 0, 0], TURN_Z), [1, 0, 0])).toEqual([0, 0, -1000]);
  });

  it('places a camera frame on its link through a static chain', () => {
    const tree = tfTree([
      edge('base_link', 'camera_link', [0.2, 0, 0.3]),
      edge('camera_link', 'camera_optical', [0, 0, 0.05]),
    ]);
    const links = anchors({ base_link: linkAnchor([1, 0, 0], TURN_Z) });

    expect(at(resolveFrame(tree, 'camera_optical', 0, links))).toEqual([1000, 350, -200]);
  });

  it('interpolates a moving chain at the asked time and holds a static one', () => {
    const tree = tfTree([
      edge('odom', 'base_link', [0, 0, 0], { stamp: 0 }),
      edge('odom', 'base_link', [2, 0, 0], { stamp: 2 }),
      edge('base_link', 'laser', [0.1, 0, 0.2]),
    ]);
    const world = anchors({}, linkAnchor([0, 0, 0], UPRIGHT));

    expect(at(resolveFrame(tree, 'laser', 0, world))).toEqual([100, 200, 0]);
    expect(at(resolveFrame(tree, 'laser', 1, world))).toEqual([1100, 200, 0]);
    expect(at(resolveFrame(tree, 'laser', 5, world))).toEqual([2100, 200, 0]);
  });

  it('anchors a root above the robot through a link below it', () => {
    const tree = tfTree([edge('odom', 'base_link', [3, 0, 0]), edge('base_link', 'laser', [0, 0, 0.2])]);
    const placed = anchors({ base_link: linkAnchor([0.5, 0, 0], UPRIGHT) });

    expect(at(resolveFrame(tree, 'odom', 0, placed))).toEqual([-2500, 0, 0]);
    expect(at(resolveFrame(tree, 'laser', 0, placed))).toEqual([500, 200, 0]);
  });

  it('skips a frame it can’t resolve', () => {
    const tree = tfTree([edge('base_link', 'laser', [0, 0, 0.2])]);

    expect(resolveFrame(tree, 'gripper_cam', 0, anchors({}, new THREE.Matrix4()))).toBeNull();
    expect(resolveFrame(tree, 'laser', 0, anchors({}))).toBeNull();
  });
});
