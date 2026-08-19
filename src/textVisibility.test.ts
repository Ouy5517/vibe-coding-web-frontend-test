import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { videoBackgroundStyles } from './components/VideoBackground';

const styles = readFileSync('src/styles.css', 'utf8');

describe('text visibility over the video background', () => {
  it('uses readable secondary and tertiary text tokens', () => {
    expect(styles).toContain('--muted: rgba(255, 255, 255, 0.78);');
    expect(styles).toContain('--quiet: rgba(255, 255, 255, 0.66);');
  });

  it('protects small text and headings across changing video frames', () => {
    expect(styles).toContain('0 2px 12px rgba(0, 0, 0, 0.85)');
    expect(styles).toContain('0 6px 24px rgba(0, 0, 0, 0.45)');
    expect(videoBackgroundStyles).toContain('linear-gradient(180deg');
  });

  it('keeps compact supporting copy at a readable size and weight', () => {
    expect(styles).toMatch(/\.footer-strip,[\s\S]*?\.project-meta-line\s*\{[^}]*font-size:\s*12px;[^}]*font-weight:\s*500;/);
  });
});
