import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const launcherPath = 'start-dev.cmd';
const packageJson = JSON.parse(readFileSync('package.json', 'utf8')) as {
  scripts?: { dev?: string; build?: string; preview?: string };
};

describe('Windows development launcher', () => {
  it('runs Vite from the project directory with a local host and stable port', () => {
    let launcher = '';
    try {
      launcher = readFileSync(launcherPath, 'utf8');
    } catch {
      // Keep the assertion below focused on the missing launcher file.
    }
    expect(launcher).not.toBe('');
    expect(launcher).toContain('cd /d "%~dp0"');
    expect(launcher).toContain('call npm run dev -- --host 127.0.0.1 --port 5173');
  });

  it('uses the native Vite config loader to avoid sandboxed config bundling', () => {
    expect(packageJson.scripts?.dev).toContain('--configLoader native');
    expect(packageJson.scripts?.build).toContain('--configLoader native');
    expect(packageJson.scripts?.preview).toContain('--configLoader native');
  });
});
