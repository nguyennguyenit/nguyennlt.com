/**
 * Pure JSON-LD schema builders. No Astro deps — callable from Vitest.
 */

export interface BlogPostingInput {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorUrl?: string;
  siteName?: string;
  siteUrl: string;
}

export function buildBlogPostingSchema(i: BlogPostingInput): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: i.title,
    description: i.description,
    url: i.url,
    ...(i.image && { image: i.image }),
    datePublished: i.datePublished,
    ...(i.dateModified && { dateModified: i.dateModified }),
    author: {
      '@type': 'Person',
      name: i.authorName,
      ...(i.authorUrl && { url: i.authorUrl }),
    },
    publisher: {
      '@type': 'Organization',
      name: i.siteName ?? 'nguyennlt.com',
      url: i.siteUrl,
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': i.url },
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface PersonInput {
  name: string;
  alternateName?: string;
  url: string;
  description?: string;
  image?: string;
  sameAs?: string[];
  jobTitle?: string;
}

export function buildPersonSchema(i: PersonInput): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: i.name,
    ...(i.alternateName && { alternateName: i.alternateName }),
    url: i.url,
    ...(i.description && { description: i.description }),
    ...(i.image && { image: i.image }),
    ...(i.sameAs?.length && { sameAs: i.sameAs }),
    ...(i.jobTitle && { jobTitle: i.jobTitle }),
  };
}

export interface WebsiteInput {
  name: string;
  url: string;
  description?: string;
  searchUrl?: string;
  locale?: string;
}

export function buildWebsiteSchema(i: WebsiteInput): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: i.name,
    url: i.url,
    ...(i.description && { description: i.description }),
    ...(i.locale && { inLanguage: i.locale }),
    ...(i.searchUrl && {
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${i.searchUrl}?q={query}` },
        'query-input': 'required name=query',
      },
    }),
  };
}

export interface OrganizationInput {
  name: string;
  url: string;
  logo?: string;
  sameAs?: string[];
}

export function buildOrganizationSchema(i: OrganizationInput): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: i.name,
    url: i.url,
    ...(i.logo && { logo: i.logo }),
    ...(i.sameAs?.length && { sameAs: i.sameAs }),
  };
}

export interface CollectionPageInput {
  name: string;
  description: string;
  url: string;
}

export function buildCollectionPageSchema(i: CollectionPageInput): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: i.name,
    description: i.description,
    url: i.url,
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildFaqSchema(items: FaqItem[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.question,
      acceptedAnswer: { '@type': 'Answer', text: i.answer },
    })),
  };
}
