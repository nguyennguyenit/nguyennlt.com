import { describe, expect, it } from 'vitest';
import {
  addRule,
  fold,
  loadRules,
  mergeRules,
  packetForStage,
  searchRules,
  validateOverlay,
  validateRules,
} from '../../.agents/skills/blog-write/scripts/lib/editorial-rules.mjs';

type Rule = { id: string; tier: string };
type PacketItem = { rule: Rule; conditions: string[] };

const base = (overrides: Record<string, unknown> = {}) => ({
  stages: ['draft'],
  tier: 'default',
  severity: 'MINOR',
  tags: ['opening'],
  source: 'test',
  ...overrides,
});

const fixture = () => ({
  version: 1,
  updated: '2026-09-26',
  rules: [
    base({ id: 'callout-first', tier: 'hard', severity: 'MAJOR', tags: ['callout', 'opening'], rule: 'Open the body with the Trả lời nhanh callout.' }),
    base({ id: 'sapo-no-scene', tier: 'taste', tags: ['sapo'], rule: 'Keep the sapo to why it matters; do not open with an example scene.', good: ['Mở bài nói vì sao cần'] }),
    base({ id: 'faq-before-close', tags: ['faq', 'close'], when: { format: ['la-gi'] }, rule: 'Put the FAQ before the closing H2.' }),
    base({ id: 'price-dated', stages: ['research', 'audit'], tier: 'hard', severity: 'MAJOR', tags: ['freshness'], when: { funnel: ['MOFU'] }, rule: 'Date every price.' }),
    base({ id: 'style-note', stages: ['visuals'], tier: 'guide', severity: null, tags: ['visual-style'], rule: 'Sketchnote uses a warm grid background; mentions sapo in passing.' }),
  ],
});

describe('validateRules', () => {
  it('accepts a well-formed dataset', () => {
    expect(validateRules(fixture())).toEqual([]);
  });

  it('rejects duplicate ids, unknown stages, and hard rules without blocking severity', () => {
    const data = fixture();
    data.rules.push(base({ id: 'callout-first', rule: 'dup' }));
    data.rules.push(base({ id: 'bad-stage', stages: ['writing'], rule: 'x' }));
    data.rules.push(base({ id: 'soft-hard', tier: 'hard', severity: 'MINOR', rule: 'x' }));
    const errors = validateRules(data).join('\n');
    expect(errors).toContain('duplicate id: callout-first');
    expect(errors).toContain('(bad-stage).stages');
    expect(errors).toContain('(soft-hard) hard rules need severity');
  });

  it('rejects when-conditions outside the known vocabulary', () => {
    const data = fixture();
    data.rules.push(base({ id: 'bad-when', when: { funnel: ['TOP'] }, rule: 'x' }));
    data.rules.push(base({ id: 'bad-key', when: { mood: ['calm'] }, rule: 'x' }));
    const errors = validateRules(data).join('\n');
    expect(errors).toContain('(bad-when).when.funnel');
    expect(errors).toContain('(bad-key).when.mood');
  });
});

describe('searchRules', () => {
  it('matches Vietnamese text without diacritics', () => {
    expect(fold('Trả lời nhanh, mở bài, Đ')).toBe('tra loi nhanh, mo bai, d');
    expect(searchRules(fixture(), 'tra loi nhanh')[0]?.id).toBe('callout-first');
  });

  it('ranks a tag or id match above an incidental mention', () => {
    const ids = searchRules(fixture(), 'sapo').map((rule: Rule) => rule.id);
    expect(ids[0]).toBe('sapo-no-scene');
    expect(ids).toContain('style-note');
  });

  it('narrows by stage and tier', () => {
    expect(searchRules(fixture(), 'sapo', { stage: 'visuals' }).map((rule: Rule) => rule.id)).toEqual(['style-note']);
    expect(searchRules(fixture(), 'sapo', { tier: 'taste' }).map((rule: Rule) => rule.id)).toEqual(['sapo-no-scene']);
  });
});

describe('packetForStage', () => {
  it('orders hard rules first and keeps unset conditions flagged instead of dropping them', () => {
    const packet = packetForStage(fixture(), 'draft');
    const items = packet.items as PacketItem[];
    expect(items.map((item) => item.rule.id)).toEqual(['callout-first', 'sapo-no-scene', 'faq-before-close']);
    expect(items.find((item) => item.rule.id === 'faq-before-close')?.conditions).toEqual(['format=la-gi']);
  });

  it('drops a conditional rule when the supplied context does not match', () => {
    const ids = (packetForStage(fixture(), 'draft', { format: 'so-sanh' }).items as PacketItem[]).map((item) => item.rule.id);
    expect(ids).not.toContain('faq-before-close');
    const audit = (packetForStage(fixture(), 'audit', { funnel: 'TOFU' }).items as PacketItem[]).map((item) => item.rule.id);
    expect(audit).not.toContain('price-dated');
  });

  it('leaves guide entries out unless asked for', () => {
    expect(packetForStage(fixture(), 'visuals').items).toEqual([]);
    const ids = (packetForStage(fixture(), 'visuals', { includeGuide: true }).items as PacketItem[]).map((item) => item.rule.id);
    expect(ids).toEqual(['style-note']);
  });

  it('rejects an unknown stage', () => {
    expect(() => packetForStage(fixture(), 'writing')).toThrow('Unknown stage');
  });
});

describe('addRule', () => {
  it('refuses an invalid rule and leaves the dataset unchanged', () => {
    const data = fixture();
    expect(() => addRule(data, { id: 'new-rule', stages: ['draft'], tier: 'hard', tags: ['x'], rule: 'r', source: 's' })).toThrow('hard rules need severity');
    expect(data.rules).toHaveLength(5);
  });
});

describe('site layer', () => {
  const overlay = (rules: unknown[] = [], disable: string[] = []) => ({ version: 1, updated: '2026-09-27', rules, disable });

  it('adds site rules, replaces non-hard core rules by id, and disables non-hard ones', () => {
    const merged = mergeRules(
      fixture(),
      overlay(
        [
          base({ id: 'faq-before-close', rule: 'Site wording.' }),
          base({ id: 'site-brand', stages: ['visuals'], tags: ['visual-style'], rule: 'Accent blue.' }),
        ],
        ['sapo-no-scene'],
      ),
    );
    const byId = new Map(merged.rules.map((rule: { id: string; rule: string }) => [rule.id, rule.rule]));
    expect(byId.get('faq-before-close')).toBe('Site wording.');
    expect(byId.get('site-brand')).toBe('Accent blue.');
    expect(byId.has('sapo-no-scene')).toBe(false);
    expect(byId.has('callout-first')).toBe(true);
  });

  it('refuses to override or disable a hard rule, or disable an unknown one', () => {
    const errors = validateOverlay(
      overlay([base({ id: 'callout-first', rule: 'weaker' })], ['price-dated', 'no-such-rule']),
      fixture(),
    ).join('\n');
    expect(errors).toContain('cannot override hard rule: callout-first');
    expect(errors).toContain('cannot disable hard rule: price-dated');
    expect(errors).toContain('disables unknown core rule: no-such-rule');
    expect(() => mergeRules(fixture(), overlay([], ['callout-first']))).toThrow('hard rule');
  });
});

describe('committed dataset', () => {
  it('validates and gives every stage at least one rule', () => {
    const data = loadRules();
    expect(validateRules(data)).toEqual([]);
    for (const stage of ['brief', 'research', 'outline', 'draft', 'links', 'visuals', 'audit', 'publish']) {
      expect(packetForStage(data, stage).items.length, stage).toBeGreaterThan(0);
    }
  });
});
