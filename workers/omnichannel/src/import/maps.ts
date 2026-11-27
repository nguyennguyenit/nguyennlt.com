import type { BlockKind, LinkType } from "../schema/framework";
import { LINK_TYPE_LABEL } from "../schema/labels";

export function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function lookup<V>(table: string, map: Record<string, V>, key: string): V {
  if (!Object.hasOwn(map, key)) throw new Error(`UNMAPPED ${table}: ${key}`);
  return map[key]!;
}

const PLATFORM_ID: Record<string, string> = {
  "KOL, KOC, PR": "kol-koc-pr",
  Offline: "offline",
  TikTok: "tiktok",
  Meta: "meta",
  Zalo: "zalo",
  Google: "google",
  "Tìm kiếm và AI": "tim-kiem-va-ai",
  "Website, email": "website-email",
  "Sàn TMĐT": "san-tmdt",
  "Dữ liệu, đo lường": "du-lieu-do-luong",
};

const CHANNELS: [letter: string, name: string, id: string][] = [
  ["A", "KOL, KOC, PR", "kol-koc-pr"],
  ["V", "Sự kiện", "su-kien"],
  ["O", "Quảng cáo ngoài trời", "quang-cao-ngoai-troi"],
  ["K", "Frame tòa nhà", "frame-toa-nha"],
  ["C", "TikTok", "tiktok"],
  ["B", "Meta Ads", "meta-ads"],
  ["P", "Facebook Fanpage", "facebook-fanpage"],
  ["I", "Instagram", "instagram"],
  ["T", "Threads", "threads"],
  ["Z", "Zalo", "zalo"],
  ["Y", "YouTube", "youtube"],
  ["H", "Google Ads", "google-ads"],
  ["S", "SEO", "seo"],
  ["Q", "AEO", "aeo"],
  ["D", "GEO", "geo"],
  ["E", "OpenAI Ads", "openai-ads"],
  ["W", "Website, email", "website-email"],
  ["F", "Sàn TMĐT", "san-tmdt"],
  ["G", "Dữ liệu, đo lường", "du-lieu-do-luong"],
];
const CHANNEL_BY_LETTER = Object.fromEntries(CHANNELS.map(([l, , id]) => [l, id]));
const CHANNEL_BY_NAME = Object.fromEntries(CHANNELS.map(([, n, id]) => [n, id]));

const KIND: Record<string, BlockKind> = { Paid: "paid", Owned: "owned", Earned: "earned", Organic: "organic", Data: "data" };

const LINK_TYPE_BY_LABEL = Object.fromEntries(Object.entries(LINK_TYPE_LABEL).map(([k, v]) => [v, k])) as Record<
  string,
  LinkType
>;

export const platformIdByName = (name: string) => lookup("platform", PLATFORM_ID, name);
export const channelIdByLetter = (letter: string) => lookup("channel letter", CHANNEL_BY_LETTER, letter);
export const channelIdByName = (name: string) => lookup("channel name", CHANNEL_BY_NAME, name);
export const mapKind = (kind: string) => lookup("kind", KIND, kind.trim().split(/\s+/)[0] ?? "");
export const mapLinkType = (label: string) => lookup("link type", LINK_TYPE_BY_LABEL, label);
