import type { BlockKind, LinkType, PhaseId } from "../schema/framework";
import type { PublicData, PublicPhase } from "../schema/public";

export type UrlKind = "block" | "phase" | "channel" | "platform" | "link" | "notes";

export interface BlockRef {
  id: string;
  name: string;
  phase: PhaseId;
  channel: string;
  channelName: string;
  kind: BlockKind;
  kindLabel: string;
  url: string;
}
export interface LinkRef {
  id: string;
  order: number;
  from: BlockRef;
  to: BlockRef;
  type: LinkType;
  typeLabel: string;
  label: string;
  why: string;
  url: string;
}
export interface SearchHit {
  kind: "block" | "channel" | "platform" | "link" | "notes";
  id: string;
  title: string;
  snippet: string;
  url: string;
}
export interface NotFound {
  error: "not_found";
  query: string;
  suggestions: SearchHit[];
}
export interface Ambiguous {
  error: "ambiguous";
  query: string;
  candidates: BlockRef[];
}
export type Status = "present" | "absent" | "unknown" | "not_applicable";

export interface NamedRef {
  id: string;
  name: string;
  url: string;
}
export interface ChannelSummary extends NamedRef {
  covers: string;
}
export type PhaseWithUrl = PublicPhase & { url: string };
export type Counts = { phases: number; platforms: number; channels: number; blocks: number; links: number; noteItems: number };

export interface OverviewResult {
  meta: PublicData["meta"];
  counts: Counts;
  phases: PhaseWithUrl[];
  platforms: (NamedRef & { channels: ChannelSummary[] })[];
  blockKinds: { kind: BlockKind; label: string; count: number }[];
  linkTypes: { type: LinkType; label: string; count: number }[];
}
export interface PhaseResult {
  phase: PhaseWithUrl;
  blocksByChannel: { channel: NamedRef; blocks: BlockRef[] }[];
  outgoingLinks: LinkRef[];
  incomingFromOtherPhases: number;
}
export type ChannelResult =
  | { kind: "channel"; channel: ChannelSummary & { platform: NamedRef }; blocks: BlockRef[]; linksIn: LinkRef[]; linksOut: LinkRef[] }
  | { kind: "platform"; platform: NamedRef; channels: ChannelSummary[]; blocks: BlockRef[] };
export interface BlockResult {
  block: BlockRef & { tactic: string };
  inputs: LinkRef[];
  outputs: LinkRef[];
}
export interface SearchResult {
  query: string;
  hits: SearchHit[];
}
export interface Endpoint extends NamedRef {
  kind: "block" | "channel" | "platform";
}
export interface PathResult {
  from: Endpoint;
  to: Endpoint;
  paths: LinkRef[][];
  reason?: "same_node" | "no_path";
}
export interface PlanResult {
  channels: NamedRef[];
  unknownChannels: string[];
  phases: { phase: PhaseId; url: string; blocks: BlockRef[] }[];
  internalLinks: LinkRef[];
  outboundOpportunities: { channel: NamedRef; links: LinkRef[] }[];
}
export interface AuditInput {
  channels: { channel: string; status: Status }[];
  blocks?: { block: string; status: Status }[];
}
export interface AuditResult {
  mode: "coverage" | "chain";
  scopeChannels: string[];
  excludedChannels: { channel: string; status: "absent" | "not_applicable" | "unknown" }[];
  unknownInputs: { query: string; reason: "not_found" | "ambiguous" | "out_of_scope"; candidates?: BlockRef[] }[];
  phases: { phase: PhaseId; covered: BlockRef[]; missing: BlockRef[]; unverified: BlockRef[]; notApplicable: BlockRef[] }[];
  links: { active: LinkRef[]; broken: LinkRef[]; unverified: LinkRef[]; opportunities: LinkRef[] };
  summary: string;
}
export interface NotesResult {
  updatedAt: string;
  disclaimer: string;
  sources: string[];
  groups: { id: string; title: string; url: string; items: string[] }[];
}

export interface Core {
  overview(): OverviewResult;
  phase(id: string): PhaseResult | NotFound;
  channel(q: string): ChannelResult | NotFound;
  block(q: string): BlockResult | Ambiguous | NotFound;
  link(id: string): { link: LinkRef } | NotFound;
  search(q: string, limit?: number): SearchResult;
  path(from: string, to: string, maxPaths?: number): PathResult | Ambiguous | NotFound;
  plan(channels: string[]): PlanResult;
  audit(input: AuditInput): AuditResult;
  notes(topic?: string): NotesResult;
}
