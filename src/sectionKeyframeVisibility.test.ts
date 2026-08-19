import { describe, expect, it } from 'vitest';
import { shouldShowSectionKeyframe } from './sectionFrames';

describe('section keyframe visibility', () => {
  it('keeps the destination still hidden until its video segment completes', () => {
    expect(shouldShowSectionKeyframe(1, 0)).toBe(false);
    expect(shouldShowSectionKeyframe(1, 1)).toBe(true);
  });
});
