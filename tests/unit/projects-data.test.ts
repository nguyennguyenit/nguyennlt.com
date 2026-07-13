import { describe, it, expect } from 'vitest';
import { featuredProjectSchema, loadFeaturedProjects, loadProjects } from '@/lib/projects';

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

describe('loadFeaturedProjects', () => {
  const projects = loadFeaturedProjects();

  it('returns the four approved projects in display order', () => {
    expect(projects.map(({ name }) => name)).toEqual([
      'GoClaw',
      'MultiClaude',
      'Sapo MCP',
      'Pancake MCP',
    ]);
  });

  it('uses the approved destinations', () => {
    expect(projects.map(({ url }) => url)).toEqual([
      'https://github.com/nextlevelbuilder/goclaw',
      'https://github.com/nguyennguyenit/MultiClaude',
      'https://sapo-mcp-overview.pages.dev/',
      'https://pancake-pos-mcp-overview.pages.dev/',
    ]);
  });

  it('has unique names and URLs with complete content', () => {
    expect(new Set(projects.map(({ name }) => name)).size).toBe(projects.length);
    expect(new Set(projects.map(({ url }) => url)).size).toBe(projects.length);

    for (const project of projects) {
      expect(new URL(project.url).protocol).toBe('https:');
      expect(project.description.trim()).not.toBe('');
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.image.src).toMatch(/^\/images\/projects\/[a-z0-9-]+\.webp$/);
    }
  });

  it.each(['http://example.com', 'mailto:test@example.com', '//example.com'])(
    'rejects non-HTTPS destinations: %s',
    (url) => {
      expect(() =>
        featuredProjectSchema.parse({
          name: 'Unsafe',
          url,
          description: 'Invalid URL test',
          tags: ['Test'],
          image: {
            src: '/images/projects/example.webp',
            alt: 'Example',
            width: 100,
            height: 100,
          },
        }),
      ).toThrow();
    },
  );
});
