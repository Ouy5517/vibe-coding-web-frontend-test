import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const styles = readFileSync('src/styles.css', 'utf8');

describe('hero pixel accent', () => {
  it('uses the red design token for the highlighted hero word', () => {
    expect(styles).toMatch(/\.hero-pixel-word\s*\{[^}]*color:\s*var\(--red\)/s);
  });
});
