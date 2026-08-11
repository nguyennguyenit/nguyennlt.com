export type PostCover = { kind: 'image'; src: string } | { kind: 'fallback' };

export function resolvePostCover(ogImage?: string): PostCover {
  const src = ogImage?.trim();
  return src ? { kind: 'image', src } : { kind: 'fallback' };
}
