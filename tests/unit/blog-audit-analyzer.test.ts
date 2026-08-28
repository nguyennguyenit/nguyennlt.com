import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { afterEach, describe, expect, it } from 'vitest';

const ANALYZER = resolve('.agents/skills/blog-audit/scripts/analyze-article.mjs');
const temporaryDirectories: string[] = [];

function writeArticle(name: string, body: string): string {
  const directory = mkdtempSync(join(tmpdir(), 'blog-audit-analyzer-'));
  temporaryDirectories.push(directory);
  const file = join(directory, name);
  writeFileSync(file, body, 'utf8');
  return file;
}

function runAnalyzer(...args: string[]) {
  return spawnSync(process.execPath, [ANALYZER, ...args], {
    cwd: process.cwd(),
    encoding: 'utf8',
  });
}

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('blog-audit analyzer CLI contract', () => {
  it('returns its current structured JSON without importing the CLI entry point', () => {
    const article = writeArticle(
      'agent-loop-la-gi.md',
      `---
title: "Agent Loop là gì?"
description: "Một bài giải thích ngắn cho người mới."
author: "Nguyễn Lê Thái Nguyên"
lang: "vi"
---

> **Trả lời nhanh:** Agent Loop là vòng lặp để một agent quan sát, chọn hành động rồi kiểm tra kết quả.

Bạn có thể hình dung nó như một người vừa làm vừa nhìn lại kết quả.

Mình sẽ dùng một ví dụ nhỏ để giải thích vì sao vòng lặp cần điều kiện dừng.

## Agent Loop hoạt động thế nào?

Agent đọc trạng thái hiện tại rồi chọn bước tiếp theo.

## Câu hỏi thường gặp

Agent Loop có tự chạy mãi không? Không, hệ thống cần điều kiện dừng.

## Điều cần nhớ

Bạn nên giới hạn công cụ và kiểm tra từng bước quan trọng.
`,
    );

    const result = runAnalyzer(article, '--json');

    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
    const report = JSON.parse(result.stdout);
    expect(report.base).toBeNull();
    expect(report.comparison).toBeNull();
    expect(report.candidate.frontmatter.title).toBe('Agent Loop là gì?');
    expect(report.candidate.openingSummary.present).toBe(true);
    expect(report.candidate.closeAndFaq.hasFaqH2).toBe(true);
    expect(report.candidate.headingCounts.h2).toBe(3);
    expect(report.candidate.warnings).toEqual(expect.any(Array));
  });

  it('preserves before-and-after delta fields for callers', () => {
    const base = writeArticle(
      'base.md',
      '> **Trả lời nhanh:** Một câu trả lời.\n\nMình giải thích cho bạn.\n',
    );
    const candidate = writeArticle(
      'candidate.md',
      '> **Trả lời nhanh:** Một câu trả lời rõ hơn.\n\nMình giải thích từng bước cho bạn.\n',
    );

    const result = runAnalyzer(candidate, '--base', base, '--json');

    expect(result.status).toBe(0);
    const report = JSON.parse(result.stdout);
    expect(report.base.path).toBe(base);
    expect(report.comparison.wordCount.base).toBe(report.base.wordCount);
    expect(report.comparison.wordCount.candidate).toBe(report.candidate.wordCount);
    expect(report.comparison.wordCount.difference).toBe(
      report.candidate.wordCount - report.base.wordCount,
    );
  });

  it('fails closed for a missing candidate file', () => {
    const result = runAnalyzer('/definitely/missing/article.md', '--json');

    expect(result.status).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).toMatch(/^File not found:/);
  });
});
