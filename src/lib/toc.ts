export interface MarkdownHeading {
  depth: number;
  slug: string;
  text: string;
}

export interface TocNode {
  slug: string;
  text: string;
  depth: number;
  children: TocNode[];
}

/**
 * Build a nested table-of-contents tree from a flat list of Markdown headings.
 * Supports arbitrary depth; skips `h1` (page title lives outside TOC).
 * Stack-based: each heading becomes a child of the nearest ancestor with smaller depth.
 */
export function buildToc(
  headings: readonly MarkdownHeading[],
  minDepth = 2,
  maxDepth = 4,
): TocNode[] {
  const roots: TocNode[] = [];
  const stack: TocNode[] = [];

  for (const h of headings) {
    if (h.depth < minDepth || h.depth > maxDepth) continue;
    const node: TocNode = { slug: h.slug, text: h.text, depth: h.depth, children: [] };

    while (stack.length && stack[stack.length - 1]!.depth >= h.depth) {
      stack.pop();
    }

    if (stack.length === 0) {
      roots.push(node);
    } else {
      stack[stack.length - 1]!.children.push(node);
    }
    stack.push(node);
  }

  return roots;
}
