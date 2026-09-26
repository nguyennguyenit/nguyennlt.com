/**
 * Representative image for Article structured data.
 * Google wants a relevant image of the article, not a logo or a text card, and
 * recommends omitting `image` when none exists.
 */

const FENCE = /^\s*(```|~~~)/;
const MARKDOWN_IMAGE = /!\[[^\]]*\]\(\s*<?([^\s)>]+)>?(?:\s+"[^"]*")?\s*\)/;

/** First Markdown image URL in the body, skipping fenced code blocks. */
export function firstBodyImage(body: string | undefined): string | undefined {
  if (!body) return undefined;
  let inFence = false;
  for (const line of body.split('\n')) {
    if (FENCE.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = MARKDOWN_IMAGE.exec(line);
    if (match) return match[1];
  }
  return undefined;
}

function absolute(src: string, site: string): string {
  return src.startsWith('http') ? src : `${site}${src.startsWith('/') ? '' : '/'}${src}`;
}

/**
 * `ogImage` when the author set one, otherwise the first article image.
 * Returns undefined rather than the generated title card.
 */
export function articleSchemaImage(
  ogImage: string | undefined,
  body: string | undefined,
  site: string,
): string | undefined {
  const src = ogImage?.trim() || firstBodyImage(body);
  return src ? absolute(src, site) : undefined;
}
