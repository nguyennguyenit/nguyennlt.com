import { z } from "zod";

const Text = z.string().min(1);
export const Slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const PhaseId = z.enum(["P0", "P1", "P2", "P3", "P4", "P5"]);
export const BlockKind = z.enum(["paid", "owned", "earned", "organic", "data"]);
export const LinkType = z.enum(["audience", "flow", "content-reuse", "data-insight", "social-proof", "loop"]);

export const Meta = z
  .object({
    title: Text,
    idea: Text,
    updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    disclaimer: Text,
    noteSources: z.array(Text),
  })
  .strict();
export const Phase = z
  .object({
    id: PhaseId,
    name: Text,
    customerQuestion: Text,
    producesForNextPhase: z.array(Text).min(1),
    saleSeasonRhythm: Text,
    rewritten: z.boolean(),
  })
  .strict();
export const Platform = z.object({ id: Slug, name: Text }).strict();
export const Channel = z.object({ id: Slug, name: Text, covers: Text, platform: Slug, rewritten: z.boolean() }).strict();
export const Block = z
  .object({ id: Slug, name: Text, phase: PhaseId, channel: Slug, kind: BlockKind, tactic: Text, rewritten: z.boolean() })
  .strict();
export const Link = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+--[a-z0-9-]+$/),
    order: z.number().int().positive(),
    from: Slug,
    to: Slug,
    type: LinkType,
    label: Text,
    why: Text,
    rewritten: z.boolean(),
  })
  .strict();
export const NoteItem = z.object({ text: Text, rewritten: z.boolean() }).strict();
export const NoteGroup = z.object({ id: Slug, title: Text, items: z.array(NoteItem).min(1) }).strict();
export const Baseline = z
  .object({
    phases: z.number().int(),
    platforms: z.number().int(),
    channels: z.number().int(),
    blocks: z.number().int(),
    links: z.number().int(),
    noteItems: z.number().int(),
  })
  .strict();

export const SourceData = z
  .object({
    meta: Meta,
    phases: z.array(Phase),
    platforms: z.array(Platform),
    channels: z.array(Channel),
    blocks: z.array(Block),
    links: z.array(Link),
    notes: z.array(NoteGroup),
  })
  .strict();
export type SourceData = z.infer<typeof SourceData>;
export type Baseline = z.infer<typeof Baseline>;
export type PhaseId = z.infer<typeof PhaseId>;
export type BlockKind = z.infer<typeof BlockKind>;
export type LinkType = z.infer<typeof LinkType>;
export type Phase = z.infer<typeof Phase>;
export type Channel = z.infer<typeof Channel>;
export type Block = z.infer<typeof Block>;
export type Link = z.infer<typeof Link>;
export type NoteGroup = z.infer<typeof NoteGroup>;
// Public shape = SourceData with every `rewritten` key removed (src/schema/public.ts).
