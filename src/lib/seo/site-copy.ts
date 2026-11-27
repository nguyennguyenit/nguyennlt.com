import { charCount } from './document-title';

export const SITE_NAME = 'nguyennlt.com';

/** Homepage meta description — matches the profile + AI-in-marketing positioning. */
export const HOME_DESCRIPTION =
  'Nguyễn Lê Thái Nguyên viết về ứng dụng AI trong Digital Marketing tại Việt Nam: AI Agent, automation, SEO và growth cho SME — ghi chú nghề thật.';

export const META_DESCRIPTION_MIN = 140;
export const META_DESCRIPTION_MAX = 160;

export function isMetaDescriptionLength(value: string): boolean {
  const n = charCount(value);
  return n >= META_DESCRIPTION_MIN && n <= META_DESCRIPTION_MAX;
}

/**
 * Tag archive meta description. Includes the tag so each URL stays unique.
 */
export function tagPageDescription(tag: string, postCount: number): string {
  const countLabel = `${postCount} bài viết`;
  return `Tổng hợp ${countLabel} gắn tag ${tag} trên ${SITE_NAME}: ghi chú thực tế về AI Agent, automation, SEO và Digital Marketing cho marketer Việt Nam.`;
}
