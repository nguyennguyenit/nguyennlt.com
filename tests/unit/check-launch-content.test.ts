import { describe, expect, it } from 'vitest';
import { inspectLaunchPost } from '../../scripts/check-launch-content';

const post = (frontmatter: string, body = 'Reviewed editorial content.') => `---
title: "Launch content"
description: "Content used to verify the launch gate."
pubDatetime: 2026-07-23T00:00:00Z
category: AI
${frontmatter}
---

${body}
`;

describe('launch content gate', () => {
  it('allows draft fixtures', () => {
    expect(
      inspectLaunchPost(
        'src/content/blog/ai/2026-07-23-sample-draft.md',
        post('draft: true', 'Không dùng khi deploy.'),
      ),
    ).toEqual([]);
  });

  it('allows reviewed non-fixture content', () => {
    expect(
      inspectLaunchPost('src/content/blog/ai/2026-07-23-ai-workflow.md', post('draft: false')),
    ).toEqual([]);
  });

  it('rejects a live sample filename', () => {
    expect(
      inspectLaunchPost('src/content/blog/ai/2026-07-23-sample-live.md', post('draft: false')),
    ).toEqual([
      {
        file: 'src/content/blog/ai/2026-07-23-sample-live.md',
        reason: 'live sample filename',
      },
    ]);
  });

  it('rejects a live deployment marker', () => {
    expect(
      inspectLaunchPost(
        'src/content/blog/ai/2026-07-23-ai-workflow.md',
        post('draft: false', 'Không dùng khi deploy.'),
      ),
    ).toEqual([
      {
        file: 'src/content/blog/ai/2026-07-23-ai-workflow.md',
        reason: 'live deployment marker',
      },
    ]);
  });
});
