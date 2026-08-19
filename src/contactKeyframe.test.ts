import { describe, expect, it } from 'vitest';
import { getSectionKeyframeSource } from './sectionFrames';

describe('section keyframes', () => {
  it('uses the clean Contact still instead of the transitional frame', () => {
    expect(getSectionKeyframeSource(6)).toBe('./assets/section-contact-clean.jpg');
  });
});
