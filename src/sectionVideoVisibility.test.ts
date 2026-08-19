import { describe, expect, it } from 'vitest';
import { shouldShowSectionVideo } from './sectionFrames';

describe('section video visibility', () => {
  it('hides the video when the matching static keyframe is visible', () => {
    expect(shouldShowSectionVideo(3, 3)).toBe(false);
    expect(shouldShowSectionVideo(3, 2)).toBe(true);
  });
});
