import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const styles = readFileSync('src/styles.css', 'utf8');

describe('project index text contrast', () => {
  it('uses high-contrast colors for project rows over the video background', () => {
    expect(styles).toMatch(/\.project-row\s*\{[^}]*color:\s*rgba\(255,\s*255,\s*255,\s*0\.94\)/s);
    expect(styles).toMatch(/\.project-row__year,\s*\.project-row__status\s*\{[^}]*color:\s*rgba\(255,\s*255,\s*255,\s*0\.82\)/s);
    expect(styles).toMatch(/\.project-row__title\s*\{[^}]*color:\s*#fff/s);
    expect(styles).toMatch(/\.project-row__discipline,\s*\.project-row__description\s*\{[^}]*color:\s*rgba\(255,\s*255,\s*255,\s*0\.88\)/s);
    expect(styles).toContain('text-shadow: 0 1px 8px rgba(0, 0, 0, 0.7);');
  });
});
