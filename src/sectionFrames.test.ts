import { describe, expect, it } from 'vitest';
import { getSectionKeyframeSource } from './sectionFrames';

describe('section keyframes', () => {
  it('maps each section stop time to its extracted still frame', () => {
    expect(getSectionKeyframeSource(0)).toBe('./assets/section-hero.jpg');
    expect(getSectionKeyframeSource(2)).toBe('./assets/section-services.jpg');
    expect(getSectionKeyframeSource(4)).toBe('./assets/section-archive.jpg');
    expect(getSectionKeyframeSource(6)).toBe('./assets/section-contact-clean.jpg');
  });
});
