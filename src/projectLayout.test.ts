import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const styles = readFileSync('src/styles.css', 'utf8');

describe('project index layout', () => {
  it('keeps the archive directory compact enough for its fixed section viewport', () => {
    const archiveRule = styles.match(/\.archive-section\s*\{[^}]*padding-top:\s*10vh[^}]*\}/s);
    const rowRule = styles.match(/\.project-row\s*\{[^}]*padding:\s*11px 0[^}]*\}/s);

    expect(archiveRule).not.toBeNull();
    expect(rowRule).not.toBeNull();
  });

  it('clamps mobile project descriptions to a single scan line', () => {
    const mobileDescriptionRule = styles.match(/\.project-row__description\s*\{[^}]*-webkit-line-clamp:\s*1[^}]*\}/s);

    expect(mobileDescriptionRule).not.toBeNull();
  });

  it('removes default heading margins from project rows', () => {
    const titleRule = styles.match(/\.project-row__title\s*\{[^}]*margin:\s*0[^}]*\}/s);

    expect(titleRule).not.toBeNull();
  });
});
