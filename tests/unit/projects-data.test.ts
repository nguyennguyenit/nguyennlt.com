import { describe, it, expect } from 'vitest';
import { featuredProjectSchema, loadFeaturedProjects } from '@/lib/projects';

describe('loadFeaturedProjects', () => {
  const projects = loadFeaturedProjects();

  it('returns the four approved projects in display order', () => {
    expect(projects.map(({ name }) => name)).toEqual([
      'GoClaw',
      'MultiClaude',
      'Sapo MCP',
      'Pancake MCP',
    ]);
    expect(projects.map(({ category }) => category)).toEqual(['AI/ML', 'AI/ML', 'MCP', 'MCP']);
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
      const result = featuredProjectSchema.safeParse({
        name: 'Unsafe',
        category: 'MCP',
        url,
        description: 'Invalid URL test',
        tags: ['Test'],
        image: {
          src: '/images/projects/example.webp',
          alt: 'Example',
          width: 100,
          height: 100,
        },
      });

      expect(result.success).toBe(false);
      if (!result.success) expect(result.error.issues[0]?.path).toEqual(['url']);
    },
  );

  it.each([undefined, 'Web3'])('rejects missing or invalid category: %s', (category) => {
    const result = featuredProjectSchema.safeParse({
      name: 'Category test',
      category,
      url: 'https://example.com/project',
      description: 'Otherwise valid project',
      tags: ['Test'],
      image: {
        src: '/images/projects/example.webp',
        alt: 'Example',
        width: 100,
        height: 100,
      },
    });

    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues[0]?.path).toEqual(['category']);
  });
});
