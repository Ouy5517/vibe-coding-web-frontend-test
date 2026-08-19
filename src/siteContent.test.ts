import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { featuredProject, navItems, projectCopy, projects } from './siteContent';

const appSource = readFileSync('src/App.tsx', 'utf8');

describe('project content model', () => {
  it('contains four uniquely identified projects with complete index fields', () => {
    expect(projects).toHaveLength(4);
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);

    for (const project of projects) {
      expect(project.title).toBeTruthy();
      expect(project.discipline).toBeTruthy();
      expect(project.year).toMatch(/^20\d{2}$/);
      expect(project.status).toBeTruthy();
      expect(project.description).toBeTruthy();
    }
  });

  it('exposes a single featured project and project-focused copy', () => {
    expect(featuredProject.featured).toBe(true);
    expect(projectCopy.latest.eyebrow).toContain('最新项目');
    expect(projectCopy.index.eyebrow).toContain('项目索引');
    expect(projectCopy.index.title).toContain('项目');
    expect(projectCopy.index.title).not.toContain('文章');
    expect(navItems.map((item) => item.href)).toEqual([
      '#hero',
      '#services',
      '#archive',
      '#archive',
      '#contact',
      '#contact',
    ]);
  });

  it('connects the page sections to project content instead of archive statistics', () => {
    expect(appSource).toContain("from './siteContent'");
    expect(appSource).toContain('projectCopy.latest');
    expect(appSource).toContain('projectCopy.index');
    expect(appSource).not.toContain('archiveStats');
    expect(appSource).not.toContain('A living index');
  });
});
