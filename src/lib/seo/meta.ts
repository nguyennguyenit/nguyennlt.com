export interface SeoInput {
  title: string;
  description?: string;
  url: string;
  image?: string;
  isArticle?: boolean;
  siteName?: string;
  locale?: string;
  twitterHandle?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

export interface MetaTag {
  name?: string;
  property?: string;
  content: string;
}

export function buildMetaTags(input: SeoInput): MetaTag[] {
  const {
    title,
    description,
    url,
    image,
    isArticle = false,
    siteName = 'nguyennlt.com',
    locale = 'vi_VN',
    twitterHandle,
    publishedTime,
    modifiedTime,
  } = input;

  // Allow large image previews (Discover, Search); indexing rules stay page-specific.
  const tags: MetaTag[] = [{ name: 'robots', content: 'max-image-preview:large' }];

  if (description) tags.push({ name: 'description', content: description });

  tags.push(
    { property: 'og:title', content: title },
    { property: 'og:type', content: isArticle ? 'article' : 'website' },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: locale },
    { property: 'og:site_name', content: siteName },
  );
  if (description) tags.push({ property: 'og:description', content: description });
  if (image) tags.push({ property: 'og:image', content: image });
  if (publishedTime) tags.push({ property: 'article:published_time', content: publishedTime });
  if (modifiedTime) tags.push({ property: 'article:modified_time', content: modifiedTime });

  tags.push(
    { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' },
    { name: 'twitter:title', content: title },
  );
  if (description) tags.push({ name: 'twitter:description', content: description });
  if (image) tags.push({ name: 'twitter:image', content: image });
  if (twitterHandle) tags.push({ name: 'twitter:creator', content: twitterHandle });

  return tags;
}
