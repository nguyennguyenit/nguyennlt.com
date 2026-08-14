interface HastElement {
  type: 'element';
  tagName: string;
  properties?: Record<string, unknown>;
  children: HastNode[];
}

export interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

function isElement(node: HastNode | undefined): node is HastElement {
  return node?.type === 'element' && typeof node.tagName === 'string' && Array.isArray(node.children);
}

function isWhitespaceText(node: HastNode | undefined): boolean {
  return node?.type === 'text' && !String(node.value ?? '').trim();
}

function meaningfulChildren(node: HastElement): HastNode[] {
  return node.children.filter((child) => !isWhitespaceText(child));
}

function onlyChildElement(node: HastElement, tagName: string): HastElement | undefined {
  const kids = meaningfulChildren(node);
  const [only] = kids;
  if (kids.length !== 1 || !isElement(only) || only.tagName !== tagName) return undefined;
  return only;
}

function isImageParagraph(node: HastNode | undefined): node is HastElement {
  return isElement(node) && node.tagName === 'p' && Boolean(onlyChildElement(node, 'img'));
}

function isItalicCaptionParagraph(node: HastNode | undefined): node is HastElement {
  return isElement(node) && node.tagName === 'p' && Boolean(onlyChildElement(node, 'em'));
}

export function wrapImageCaptions(tree: HastNode): void {
  const children = tree.children;
  if (!children) return;

  for (const child of children) {
    if (isElement(child)) wrapImageCaptions(child);
  }

  const next: HastNode[] = [];
  for (let index = 0; index < children.length; index += 1) {
    const current = children[index]!;
    if (!isImageParagraph(current)) {
      next.push(current);
      continue;
    }

    let captionIndex = index + 1;
    while (captionIndex < children.length && isWhitespaceText(children[captionIndex])) {
      captionIndex += 1;
    }

    const captionParagraph = children[captionIndex];
    const image = onlyChildElement(current, 'img');
    const emphasis = isItalicCaptionParagraph(captionParagraph)
      ? onlyChildElement(captionParagraph, 'em')
      : undefined;

    if (!image || !emphasis) {
      next.push(current);
      continue;
    }

    next.push({
      type: 'element',
      tagName: 'figure',
      properties: { 'data-article-figure': '' },
      children: [
        image,
        {
          type: 'element',
          tagName: 'figcaption',
          properties: { 'data-image-caption': '' },
          children: emphasis.children,
        },
      ],
    });
    index = captionIndex;
  }

  tree.children = next;
}

export function rehypeImageCaptions() {
  return (tree: HastNode) => {
    wrapImageCaptions(tree);
  };
}
