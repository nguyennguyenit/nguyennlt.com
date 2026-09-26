import { describe, expect, it } from 'vitest';
import {
  checkArticle,
  loadLexicon,
  packetForTerms,
  searchTerms,
  validateLexicon,
} from '../../.agents/skills/blog-write/scripts/lib/editorial-terminology.mjs';

type TermRecord = {
  id: string;
  bucket?: string;
  expansion?: string | null;
  firstUse?: string | null;
};
type GlossHit = { label: string };

const lexicon = loadLexicon();

describe('editorial terminology lexicon', () => {
  it('validates the committed lexicon', () => {
    expect(validateLexicon(lexicon)).toEqual([]);
    expect(lexicon.terms.length).toBeGreaterThan(10);
  });

  it('finds keep-english model by English and by the false friend', () => {
    const byEnglish = searchTerms(lexicon, 'model');
    const byFriend = searchTerms(lexicon, 'mô hình');
    expect(byEnglish[0]?.id).toBe('model-ml');
    expect(byFriend[0]?.id).toBe('model-ml');
    expect(byEnglish[0]?.bucket).toBe('keep-english');
  });

  it('finds a gloss-once term from either language', () => {
    expect(searchTerms(lexicon, 'domain knowledge')[0]?.id).toBe('domain-knowledge');
    expect(searchTerms(lexicon, 'kiến thức chuyên môn')[0]?.id).toBe('domain-knowledge');
  });

  it('builds a packet with hits and unmatched terms', () => {
    const result = packetForTerms(lexicon, [
      'model',
      'domain knowledge',
      'công cụ tìm kiếm',
      'xyzzy',
    ]);
    expect(result.matched.map((term: TermRecord) => term.id)).toEqual([
      'model-ml',
      'domain-knowledge',
      'search-engine',
    ]);
    expect(result.unmatched).toEqual(['xyzzy']);
  });

  it('checks an article for lexicon hits and false-friend glosses', () => {
    const markdown = `---
title: Test
---

Giữ model, không viết model (mô hình).

Lần đầu: domain knowledge (kiến thức chuyên môn).
`;
    const result = checkArticle(lexicon, markdown);
    expect(result.hits.some((term: TermRecord) => term.id === 'model-ml')).toBe(true);
    expect(result.hits.some((term: TermRecord) => term.id === 'domain-knowledge')).toBe(true);
    expect(result.falseFriendGlosses.some((item: GlossHit) => item.label.startsWith('model'))).toBe(
      true,
    );
  });

  it('does not treat a licensed first-use gloss as a false friend', () => {
    const markdown = 'Dùng domain knowledge (kiến thức chuyên môn) rồi chỉ viết domain knowledge.';
    const result = checkArticle(lexicon, markdown);
    expect(result.falseFriendGlosses).toEqual([]);
  });

  it('expands abbreviations to English once', () => {
    const saas = searchTerms(lexicon, 'SaaS')[0];
    expect(saas?.expansion).toBe('Software as a Service');
    expect(saas?.firstUse).toBe('SaaS (Software as a Service)');

    const packet = packetForTerms(lexicon, ['SaaS']);
    expect(packet.matched[0]?.expansion).toBe('Software as a Service');

    const missing = checkArticle(lexicon, 'GoClaw có chế độ SaaS và Personal.');
    expect(missing.missingExpansions.some((item: TermRecord) => item.id === 'saas')).toBe(true);

    const expanded = checkArticle(
      lexicon,
      'GoClaw có chế độ SaaS (Software as a Service). Sau đó chỉ viết SaaS.',
    );
    expect(expanded.missingExpansions.some((item: TermRecord) => item.id === 'saas')).toBe(false);
  });

  it('keeps Dewee as a keep-english product name', () => {
    const dewee = searchTerms(lexicon, 'Dewee')[0];
    expect(dewee?.id).toBe('dewee');
    expect(dewee?.bucket).toBe('keep-english');
    expect(dewee?.firstUse).toBe('Dewee');
  });
});
