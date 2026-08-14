import { describe, expect, it } from 'vitest';
import { wrapImageCaptions, type HastNode } from '@/lib/rehype-image-captions';

const text = (value: string): HastNode => ({ type: 'text', value });

const element = (tagName: string, children: HastNode[] = [], properties = {}): HastNode => ({
  type: 'element',
  tagName,
  properties,
  children,
});

describe('wrapImageCaptions', () => {
  it('wraps an image paragraph and the following italic paragraph as a figure', () => {
    const tree: HastNode = {
      type: 'root',
      children: [
        element('p', [element('img', [], { alt: 'Diagram', src: '/hero.webp' })]),
        text('\n'),
        element('p', [element('em', [text('Caption under the image.')])]),
        element('p', [text('Body continues.')]),
      ],
    };

    wrapImageCaptions(tree);

    expect(tree.children).toEqual([
      element('figure', [
        element('img', [], { alt: 'Diagram', src: '/hero.webp' }),
        element('figcaption', [text('Caption under the image.')], { 'data-image-caption': '' }),
      ], { 'data-article-figure': '' }),
      element('p', [text('Body continues.')]),
    ]);
  });

  it('leaves italic disclosure paragraphs that are not under an image', () => {
    const disclosure = element('p', [element('em', [text('Lưu ý minh bạch: nguồn công khai.')])]);
    const tree: HastNode = {
      type: 'root',
      children: [disclosure, element('p', [text('Next paragraph.')])],
    };

    wrapImageCaptions(tree);

    expect(tree.children?.[0]).toBe(disclosure);
  });

  it('leaves images without an italic caption paragraph', () => {
    const imageParagraph = element('p', [element('img', [], { alt: 'Solo', src: '/solo.webp' })]);
    const tree: HastNode = {
      type: 'root',
      children: [imageParagraph, element('p', [text('Not a caption.')])],
    };

    wrapImageCaptions(tree);

    expect(tree.children?.[0]).toBe(imageParagraph);
  });
});
