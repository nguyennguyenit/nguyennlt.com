# Independent editorial audit — 2026-08-14-ai-agent-khac-chatbot-o-diem-nao

Verdict: PASS

## Decision summary

Publication candidate after source-fidelity corrections (memory first-use gloss, unsourced Vietnam-market claim softened, Microsoft HITL overstatement qualified). Remaining issues are non-material (3:2 raster instead of 16:9; length above the outline target but not padded).

## Brief and applicability

- Primary intent: learn/compare — how AI Agent differs from chatbot, via Tool + Memory + authority to act.
- Audience: Vietnamese marketers / SME / practitioners. Depth matches.
- AEO: HIGH. Direct answers open owning H2s.
- GEO: HIGH. Claim-sized passages with primary sources. No engine-gaming FAQ schema.
- YMYL: not medical/legal; operational risk qualified (side effects, approval).

## Structural metrics and before/after delta

New article. Analyzer (after corrections): ~3100 words, H2=10 H3=4, images=2 with alt, internal links=2, external=7, em dash=0, list markers clean, title 83, description 156.

## Findings ordered by severity

None unresolved at BLOCKER or MAJOR.

Corrected during audit:

- MINOR/MAJOR-adjacent: unsourced “phần lớn … thị trường Việt Nam” → analysis without market claim.
- MINOR: Microsoft HITL described as universal mandatory gate → scoped to sensitive tool calls as in the source.
- MINOR: memory gloss was not on first mention → moved to lead; second gloss removed.
- MINOR: “chatbot phi agentic” calque → “chatbot không agentic”.
- MINOR: typo “liên kết tiếp thị liên kết” already removed when saving.

Accepted MINOR: generated rasters are 3:2 not 16:9 (same generator constraint as prior articles); recorded in visual manifest.

## Claim audit ledger

| Claim | Source | Status | Action |
|---|---|---|---|
| IBM agent definition: autonomously performs tasks by designing workflows with tools | https://www.ibm.com/think/topics/ai-agents | verified | paraphrase kept |
| Nonagentic chatbots lack tools, memory, reasoning; short-term; need continuous input | same | verified | wording aligned |
| Tool-calling alone does not make an LLM an agent; must decide which/when/how | https://www.ibm.com/think/topics/ai-agents-vs-ai-assistants | verified | |
| Assistants reactive vs agents plan/act toward a goal with tools and permissions | same | verified | |
| Memory/adapt ≠ retraining the underlying model | same | verified | |
| Anthropic workflow vs agent; Dec 2024 | https://www.anthropic.com/engineering/building-effective-agents | verified | |
| Start simple; latency/cost tradeoff; single LLM call often enough | same | verified | |
| Augmented LLM: retrieval, tools, memory | same | verified | |
| Agents = LLM + tools in a loop; max iterations; sandbox; guardrails; CS refund example | same | verified | |
| AWS: humans set goals; agent chooses actions | https://aws.amazon.com/what-is/ai-agents/ | verified | |
| OpenAI function calling 5-step flow; app executes; JSON schema | https://platform.openai.com/docs/guides/function-calling | verified | |
| Microsoft complexity ladder; persist durable state; HITL on sensitive tools | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns | verified | HITL sentence corrected |
| ReAct 2022 interleaved reasoning and acting | https://arxiv.org/abs/2210.03629 | verified | no benchmark numbers |
| Hypothetical retail/ads examples | none | analysis | labeled giả sử |
| No affiliate links | repo disclosure + article | verified | |

## AEO/GEO and discovery audit

AEO HIGH still fits. GEO HIGH still fits. No `llms.txt` or FAQ schema added. Important information is in text, not only pixels. Crawler/preview controls unchanged. Measurement: do not promise citations.

## Validation evidence

- `node .agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs` pass (sanitized summary only)
- `node scripts/terminology.mjs check` : no false-friend glosses, no missing expansions
- `node .agents/skills/blog-audit/scripts/analyze-article.mjs` : no dash/quote/list defects

Repository type/test/build/e2e run after this audit as publication gates.

## Human evidence required

None. No first-hand claims remain. Nguyên may add a personal example later; not required to publish.

## Unresolved questions

None.
