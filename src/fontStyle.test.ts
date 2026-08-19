import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const typography = readFileSync('src/typography.css', 'utf8');
const styles = readFileSync('src/styles.css', 'utf8');

describe('future-forward typography', () => {
  it('loads and applies the geometric display font while preserving pixel accents', () => {
    expect(html).toContain('family=Space+Grotesk');
    expect(typography).toContain("--font-body: 'Space Grotesk'");
    expect(typography).toContain('font-family: var(--font-body);');
    expect(styles).toContain("--font-pixel: 'basis33'");
  });

  it('declares Chinese copy support with explicit system fallbacks', () => {
    expect(html).toContain('<html lang="zh-CN">');
    expect(typography).toContain("'Microsoft YaHei'");
    expect(styles).toContain("--font-pixel: 'basis33'");
    expect(styles).toContain("'Microsoft YaHei'");
  });
});
