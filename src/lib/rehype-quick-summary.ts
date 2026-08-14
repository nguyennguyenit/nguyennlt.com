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

const SUMMARY_LABEL = /^tóm tắt ngắn:\s*/i;

function isElement(node: HastNode | undefined): node is HastElement {
  return node?.type === 'element' && typeof node.tagName === 'string' && Array.isArray(node.children);
}

function isWhitespaceText(node: HastNode | undefined): boolean {
  return node?.type === 'text' && !String(node.value ?? '').trim();
}

function meaningfulChildren(node: HastElement): HastNode[] {
  return node.children.filter((child) => !isWhitespaceText(child));
}

function collectText(node: HastNode): string {
  if (node.type === 'text') return node.value ?? '';
  if (!node.children) return '';
  return node.children.map(collectText).join('');
}

function firstMeaningfulChild(tree: HastNode): HastElement | undefined {
  for (const child of tree.children ?? []) {
    if (isWhitespaceText(child)) continue;
    if (isElement(child)) return child;
  }
  return undefined;
}

function startsWithSummaryLabel(blockquote: HastElement): boolean {
  const first = meaningfulChildren(blockquote)[0];
  if (!isElement(first) || first.tagName !== 'p') return false;
  return SUMMARY_LABEL.test(collectText(first).trim());
}

export function markQuickSummary(tree: HastNode): void {
  const first = firstMeaningfulChild(tree);
  if (!first || first.tagName !== 'blockquote') return;
  if (!startsWithSummaryLabel(first)) return;

  first.tagName = 'aside';
  first.properties = {
    ...first.properties,
    'data-quick-summary': '',
  };
}

export function rehypeQuickSummary() {
  return (tree: HastNode) => {
    markQuickSummary(tree);
  };
}
