import { describe, expect, it } from 'vitest';
import { getAdjacentSectionIndex, getSectionVideoTime } from './sectionTimeline';

describe('section timeline', () => {
  it('maps each section to its two-second video marker', () => {
    expect([0, 1, 2, 3].map(getSectionVideoTime)).toEqual([0, 2, 4, 6]);
  });

  it('moves by exactly one section and clamps at both ends', () => {
    expect(getAdjacentSectionIndex(0, -1, 4)).toBe(0);
    expect(getAdjacentSectionIndex(0, 1, 4)).toBe(1);
    expect(getAdjacentSectionIndex(2, 1, 4)).toBe(3);
    expect(getAdjacentSectionIndex(3, 1, 4)).toBe(3);
  });
});
