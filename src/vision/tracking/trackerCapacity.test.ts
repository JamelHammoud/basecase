import { expect, it } from 'vitest';
import { ObjectTracker } from './tracker';
import type { TrackInput } from './types';

const detection = (label: string): TrackInput => ({ label, score: 0.9, box: [0.2, 0.2, 0.1, 0.1] });

it.each([
  { name: 'equal timestamps', renew: [], arrivals: ['d'], expected: ['b', 'c', 'd'] },
  { name: 'a refreshed first track', renew: ['a'], arrivals: ['d'], expected: ['a', 'c', 'd'] },
  { name: 'a refreshed last track', renew: ['c'], arrivals: ['d'], expected: ['b', 'c', 'd'] },
  { name: 'multiple arrivals', renew: [], arrivals: ['d', 'e'], expected: ['c', 'd', 'e'] },
  { name: 'all tracks matched', renew: ['a', 'b', 'c'], arrivals: ['d'], expected: ['a', 'b', 'c'] },
])('preserves eviction priority with $name', ({ renew, arrivals, expected }) => {
  const tracker = new ObjectTracker({ minHits: 1, maxTracks: 3 });
  const initial = tracker.update(['a', 'b', 'c'].map(detection), 1000);

  tracker.update(renew.map(detection), 1100);

  const tracks = tracker.update([...renew, ...arrivals].map(detection), 1200);

  expect(tracks.map((track) => track.label)).toEqual(expected);
  expect(tracker.size).toBe(3);

  for (const track of tracks) {
    const previous = initial.find((entry) => entry.label === track.label);

    expect(track.coasting).toBe(!renew.includes(track.label) && !arrivals.includes(track.label));
    expect(track.id).toBe(previous?.id ?? 4 + arrivals.indexOf(track.label));
  }
});

it('evicts older missed tracks before a previously refreshed track', () => {
  const tracker = new ObjectTracker({ minHits: 1, maxTracks: 3 });
  const initial = tracker.update(['a', 'b', 'c'].map(detection), 1000);

  tracker.update(['a'].map(detection), 1100);

  const tracks = tracker.update(['d', 'e'].map(detection), 1200);

  expect(tracks.map((track) => track.label)).toEqual(['a', 'd', 'e']);
  expect(tracks.map((track) => track.id)).toEqual([initial[0].id, 4, 5]);
  expect(tracks[0]).toEqual({ ...initial[0], seenMs: 1100, hits: 2, missed: 1, coasting: true });
  expect(tracker.size).toBe(3);
});
