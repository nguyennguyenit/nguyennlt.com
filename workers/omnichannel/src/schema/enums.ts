// Zod-free value lists so browser code can use them without bundling the schema.
export const PHASE_IDS = ["P0", "P1", "P2", "P3", "P4", "P5"] as const;
export const BLOCK_KINDS = ["paid", "owned", "earned", "organic", "data"] as const;
export const LINK_TYPES = ["audience", "flow", "content-reuse", "data-insight", "social-proof", "loop"] as const;
