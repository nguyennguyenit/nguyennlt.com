/** Shape of generated/posts.json, written by the root `pnpm mcp:index`. Keep in sync with src/lib/ai-search/mcp-index.ts (a root unit test guards the keys). */
export interface McpPost {
  slug: string;
  category: "AI" | "SEO" | "DigitalMarketing";
  categorySlug: "ai" | "seo" | "digital-marketing";
  categoryLabel: "AI" | "SEO" | "Digital Marketing";
  title: string;
  description: string;
  tags: string[];
  lang: "vi" | "en";
  author: string;
  pubDatetime: string;
  modDatetime?: string;
  url: string;
  markdownUrl: string;
  body: string;
}

export interface McpIndex {
  site: { name: "nguyennlt"; url: "https://nguyennlt.com" };
  generatedAt: string;
  posts: McpPost[];
}

export type PostMeta = Omit<McpPost, "body">;
