import { describe, expect, it } from 'vitest';
import { videoBackgroundStyles } from './components/VideoBackground';

describe('video focus mask', () => {
  it('uses an alpha mask so the video remains visible at its center', () => {
    expect(videoBackgroundStyles).toContain('mask-mode: alpha');
    expect(videoBackgroundStyles).toContain('rgba(255, 255, 255, 0.94)');
    expect(videoBackgroundStyles).toContain('video-vignette');
  });
});
