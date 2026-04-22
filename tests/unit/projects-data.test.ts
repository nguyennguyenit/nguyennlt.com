import { describe, it, expect } from 'vitest';
import { loadProjects } from '@/lib/projects';

describe('loadProjects', () => {
  const projects = loadProjects();

  it('returns non-empty list', () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it('every project has https URL', () => {
    for (const p of projects) {
      expect(p.url).toMatch(/^https:\/\//);
    }
  });

  it('every project has name, description, tags[]', () => {
    for (const p of projects) {
      expect(p.name).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(Array.isArray(p.tags)).toBe(true);
    }
  });
});
