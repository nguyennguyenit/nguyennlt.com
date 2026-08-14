# Independent editorial audit — 2026-08-14-ai-agent-khac-chatbot-o-diem-nao

Candidate: `src/content/blog/ai/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md`
Branch: `cursor/ai-agent-khac-chatbot-0f4d`
Live URL: not published; intended canonical after merge is `https://nguyennlt.com/ai/ai-agent-khac-chatbot-o-diem-nao`
This file records the first independent pass (REVISE) and the requested fix + re-audit.

Verdict: PASS

## Decision summary

Four agreed edits applied. The Microsoft sentence no longer attributes idempotency to that architecture guide. The table now states that write/tool workflows sit between the poles. The unsourced “phần lớn” clause and the refund “Đây là agent” label are gone. Remaining items are accepted minor (3:2 raster; loop-arrow label covered by adjacent prose). No unresolved blocker or major.

## Brief and applicability

Unchanged from the first pass. Primary intent learn/compare; audience marketers / SME / practitioners; AEO HIGH; GEO HIGH; no first-hand fabrication.

## Structural metrics and before/after delta

After the four sentence-level edits:

- Words: 3177 (was 3128). Paragraphs: 39 (longest 115). H2=10, H3=4.
- Images: 2, missing alt: 0. Links: internal=2, external=7.
- Dash: em=0, en=0, spaced hyphen-as-dash=0. Quotes clean. Lists: hyphen only.
- Terminology: false-friend glosses=0, missing expansions=0.
- Title 83 / description 156.
- Analyzer review signals: none.

Delta is local: one market clause softened, one source sentence split, one table caveat, one hypothetical reclassified. No heading, source URL, or visual change.

## Findings ordered by severity

### Resolved — MAJOR Microsoft source-scope (idempotency)

- Was: one sentence grouped idempotency with approval gates and checkpoints, then “đúng như hướng dẫn kiến trúc của Microsoft.”
- Now: idempotency is a standalone author recommendation. Microsoft is cited only for cổng phê duyệt and checkpoint, which the reopened Learn page does discuss (HITL gates on sensitive tools; checkpoints / durable state).
- Status: resolved.

### Resolved — MINOR binary table vs four-rung spectrum

- Now: “Workflow có tool hoặc có ghi theo đường code cố định nằm giữa hai cột: chưa phải chatbot thuần, cũng chưa phải agent.”
- Status: resolved.

### Resolved — MINOR unsourced market clause

- Was: “phần lớn sản phẩm đang nằm ở giữa phổ đó.”
- Now: “nhiều sản phẩm đang nằm ở giữa phổ đó.” Matches the following paragraph’s analysis without a census claim.
- Status: resolved.

### Resolved — MINOR refund hypothetical labeled agent

- Now: needs tool + state + HITL; workflow if the path is fixed; agent only if the model chooses the path. Anthropic CS citation remains as domain illustration, not as a classification of this hypothetical.
- Status: resolved.

### Accepted MINOR — Loop visual labels “Quyền hành động” on the observe→LLM arrow

Explicitly left unfixed (regenerating the raster costs more than the adjacent caption and body already carry). Not material.

### Accepted MINOR — Raster is 3:2, not 16:9

Generator constraint. Recorded in the private manifest.

## Claim audit ledger

| Claim | Source | Status |
|---|---|---|
| IBM agent / nonagentic chatbot definitions | https://www.ibm.com/think/topics/ai-agents | verified (first pass; wording unchanged) |
| Tool-calling alone ≠ agent; memory ≠ retraining | https://www.ibm.com/think/topics/ai-agents-vs-ai-assistants | verified |
| Anthropic workflow vs agent; start simple; CS domain | https://www.anthropic.com/engineering/building-effective-agents | verified |
| AWS: humans set goals | https://aws.amazon.com/what-is/ai-agents/ | verified |
| OpenAI five-step function calling | https://developers.openai.com/api/docs/guides/function-calling | verified |
| Microsoft complexity ladder; persist state; HITL / checkpoints | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns | verified |
| Idempotency as author recommendation, not Microsoft | — | corrected |
| ReAct 2022 | https://arxiv.org/abs/2210.03629 | verified |
| Retail / caption / ads / refund hypotheticals | none | analysis; labeled **Giả sử**; refund no longer forced to “agent” |
| “Nhiều sản phẩm đang nằm ở giữa phổ” | none | analysis |
| Internal links | published posts | verified |

## AEO/GEO and discovery audit

Unchanged applicability. The table is now harder to extract without the between-the-poles caveat. Production page still does not exist until merge.

## Validation evidence

- `node .agents/skills/blog-audit/scripts/analyze-article.mjs` after edits: no dash/quote/list defects.
- `node scripts/terminology.mjs check`: no false-friend glosses, no missing expansions.
- Visuals and external URLs were not changed; first-pass inspection still holds.
- Live production correspondence: not applicable until merge.

## Human evidence required

None.

## Unresolved questions

None.
