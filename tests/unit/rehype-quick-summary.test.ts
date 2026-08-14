import { describe, expect, it } from 'vitest';
import { markQuickSummary, type HastNode } from '@/lib/rehype-quick-summary';

const text = (value: string): HastNode => ({ type: 'text', value });

const element = (tagName: string, children: HastNode[] = [], properties = {}): HastNode => ({
  type: 'element',
  tagName,
  properties,
  children,
});

describe('markQuickSummary', () => {
  it('turns the first Tóm tắt ngắn blockquote into a framed aside', () => {
    const lead = element('blockquote', [
      element('p', [element('strong', [text('Tóm tắt ngắn:')]), text(' SEO là quá trình tối ưu website.')]),
    ]);
    const tree: HastNode = {
      type: 'root',
      children: [text('\n'), lead, element('p', [text('Body continues.')])],
    };

    markQuickSummary(tree);

    expect(lead.tagName).toBe('aside');
    expect(lead.properties).toEqual({ 'data-quick-summary': '' });
  });

  it('leaves a later Tóm tắt ngắn blockquote unmarked', () => {
    const later = element('blockquote', [
      element('p', [element('strong', [text('Tóm tắt ngắn:')]), text(' Not the lead.')]),
    ]);
    const tree: HastNode = {
      type: 'root',
      children: [element('p', [text('Opens with a paragraph.')]), later],
    };

    markQuickSummary(tree);

    expect(later.tagName).toBe('blockquote');
    expect(later.properties).toEqual({});
  });

  it('leaves a Trả lời nhanh lead blockquote as a normal quote', () => {
    const callout = element('blockquote', [
      element('p', [element('strong', [text('Trả lời nhanh:')]), text(' GoClaw là runtime.')]),
    ]);
    const tree: HastNode = {
      type: 'root',
      children: [callout],
    };

    markQuickSummary(tree);

    expect(callout.tagName).toBe('blockquote');
    expect(callout.properties).toEqual({});
  });

  it('leaves an ordinary first paragraph unmarked', () => {
    const paragraph = element('p', [text('GoClaw là một gateway.')]);
    const tree: HastNode = {
      type: 'root',
      children: [paragraph],
    };

    markQuickSummary(tree);

    expect(paragraph.tagName).toBe('p');
    expect(paragraph.properties).toEqual({});
  });
});
