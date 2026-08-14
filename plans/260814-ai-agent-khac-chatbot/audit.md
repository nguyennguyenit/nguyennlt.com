# Independent editorial audit — 2026-08-14-ai-agent-khac-chatbot-o-diem-nao

Candidate: `src/content/blog/ai/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md`
Branch: `cursor/ai-agent-khac-chatbot-0f4d`
Live URL: not published; intended canonical after merge is `https://nguyennlt.com/ai/ai-agent-khac-chatbot-o-diem-nao`
Prior PASS in this folder is treated as a claim, not evidence. Sources reopened 2026-08-14. Article not edited on this pass.

Verdict: REVISE

## Decision summary

The article delivers the comparison brief, leads with the answer, cites official sources next to material claims, and does not invent first-hand experience. One source-scope issue remains material: the Microsoft architecture guide is made to cover idempotency, which that page does not discuss. Fix that sentence, then re-audit. Remaining issues are minor (binary table vs four-rung spectrum, one unsourced market clause, one visual label).

## Brief and applicability

- Primary intent: learn/compare. Title and description promise the real boundary (tool, memory, quyền hành động), not a UI difference.
- Audience: Vietnamese marketers / SME / practitioners. Depth and vocabulary match. Specialist terms are keep-English with licensed first-use glosses.
- Reader outcome: classify a product or use case before setting expectations or choosing architecture. Observable in the short answer, spectrum, table, “khi nào”, and FAQ.
- Non-goals preserved: no affiliate, no product pitch, hypotheticals labeled **Giả sử**, no fabricated Nguyên experience.
- AEO: HIGH. Definition/comparison/FAQ with a direct answer near each owning H2.
- GEO: HIGH. Informational decision content with primary sources next to claims. No engine-gaming schema.
- YMYL: not medical/legal. Operational-risk advice (side effects, HITL, guardrails in the tool layer) is qualified.

## Structural metrics and before/after delta

New article. Analyzer on this pass:

- Words: 3128. Paragraphs: 39 (longest 115). H2=10, H3=4 (H1 comes from frontmatter title at render).
- Images: 2, missing alt: 0. Links: internal=2, external=7. Table rows: 10. List items: 19.
- Dash: em=0, en=0, spaced hyphen-as-dash=0. Quotes: 0 spans, unpaired=false. Lists: hyphen only, lowercase start=0, no `•`.
- Terminology check: false-friend glosses=0, missing English expansions=0.
- Title 83 / description 156 (contract: ≤120 / ≤160).
- Review signals: none from the analyzer. Judgment still required.

No live prior version. This independent pass does not inherit the earlier PASS.

## Findings ordered by severity

### MAJOR — Microsoft source-scope: idempotency

- Location: H2 “Quyền hành động: vòng lặp, side effect và điểm dừng”, sentence ending “đúng như hướng dẫn kiến trúc của Microsoft.”
- Evidence: The sentence groups idempotency for write actions with approval gates and checkpoints, then attributes the package to Microsoft. Reopened https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns (ms.date 2026-02-12, updated_at 2026-05-12). That page tells architects to persist durable state, use SDK checkpoints to resume after interruption, and scope HITL gates to sensitive tool invocations. It does not mention idempotency.
- Impact: A named official source is made to support a claim it does not make. The operational advice is reasonable as author analysis; the attribution is not.
- Action: Split the sentence. Keep Microsoft only on checkpoints / durable state / HITL. Leave idempotency as author recommendation, or cite a source that actually discusses it.

### MINOR — Decision table is two poles; body is four rungs

- Location: H2 “Bảng so sánh theo tiêu chí quyết định” vs H2 “Chatbot, workflow và agent nằm trên một phổ”.
- Evidence: Body lists rule-based chatbot → LLM chatbot → assistant/workflow with tools → agent. The table has only Chatbot | AI Agent. Chatbot “Không tạo side effect” and Agent “Có quyền ghi hoặc gửi” leave a write-capable workflow with a fixed path in neither column, while the ads-report example in the next section tells the reader to prefer that workflow.
- Impact: A scanner using only the table can over-classify a Zapier-style write path as an agent.
- Action: Add a Workflow column, or one footnote under the table that write-capable workflows sit between the poles.

### MINOR — Unsourced market clause

- Location: “Thực tế có một phổ, và phần lớn sản phẩm đang nằm ở giữa phổ đó.”
- Evidence: No survey, vendor census, or dated market source. The rest of the section is definitional.
- Impact: Weakens Trust on an otherwise sourced page; not high-impact advice.
- Action: Recast as analysis (“nhiều sản phẩm được gọi là agent thực ra nằm ở hai nấc giữa”) without “phần lớn”.

### MINOR — Refund hypothetical labeled “Đây là agent”

- Location: H2 “Khi nào chatbot vẫn đủ”, third **Giả sử** bullet.
- Evidence: The case needs tool, state, and HITL. Anthropic’s CS appendix is a valid nearby citation for conversation-plus-tools-plus-actions. The article’s own next bullet says a fixed multi-step path should be a workflow. Lookup → đề xuất hoàn tiền → người duyệt is often that fixed path.
- Impact: Slight over-classification against the article’s own rule.
- Action: Call it agentic / needs tool+state+HITL, and say it is an agent only if the model chooses the path; otherwise it is a workflow.

### MINOR — Loop visual labels “Quyền hành động” on the observe→LLM arrow

- Location: `public/images/blog/ai-agent-khac-chatbot-o-diem-nao/chatbot-vs-agent-loop.webp`
- Evidence: Independent inspection of the 1536×1024 raster (converted from WebP). Style is explainer-sketchnote. Layout matches catalog `linear-vs-branch` (linear chatbot vs branching agent loop). The feedback arrow from observe back to LLM is labeled “Quyền hành động”. Body defines that phrase as loop + side effect + stop/limit, not one arrow.
- Impact: A reader can think agency is only the feedback path. Adjacent prose still carries the full definition.
- Action: Relabel that arrow “quan sát / loop”, or drop the phrase from the arrow.

### Accepted MINOR — Raster is 3:2, not 16:9

Generator constraint recorded in the private manifest. Files are 1536×1024 WebP (~70KB and ~80KB). ogImage uses the loop asset. Same constraint as prior articles. Not blocking.

Manifest validator sanitized summary: pass. Self-reported `inspection: pass` was not trusted; style, dimensions, alt, caption, and absence of fabricated UI/people/metrics were reproduced. `three-blocks` LTR arrows on the second image match the layout catalog for three system parts; caption “ba trục độc lập” is a mild tension, not a separate major. `longDescriptionRequired: false` is acceptable because surrounding sections already state the same topology.

## Claim audit ledger

| Claim | Source (reopened 2026-08-14) | Status |
|---|---|---|
| IBM: agent autonomously performs tasks by designing workflows with available tools | https://www.ibm.com/think/topics/ai-agents | verified |
| IBM: nonagentic chatbots lack tools, memory, reasoning; short-term; need continuous user input | same | verified |
| IBM: tool-calling alone does not make an LLM an agent; agent decides which/when/how | https://www.ibm.com/think/topics/ai-agents-vs-ai-assistants | verified |
| IBM: assistants reactive vs agents plan/act toward a goal with tools and permissions | same | verified |
| IBM: memory/adapt ≠ continually retraining the underlying model | same | verified |
| Anthropic: workflow = predefined code paths; agent = LLM directs process and tool use; Dec 19 2024 | https://www.anthropic.com/engineering/building-effective-agents | verified |
| Anthropic: start simple; latency/cost tradeoff; single LLM call with retrieval often enough | same | verified |
| Anthropic: augmented LLM = retrieval, tools, memory | same | verified |
| Anthropic: agents = LLM + tools in a loop; ground truth each step; max iterations; sandbox; guardrails | same | verified |
| Anthropic: customer support as an agent-fit domain (tools + refunds/tickets) | same, Appendix 1 | verified |
| AWS: humans set goals; agent chooses actions to achieve them | https://aws.amazon.com/what-is/ai-agents/ | verified |
| OpenAI: function calling is a five-step app↔model loop; app executes; JSON schema | https://developers.openai.com/api/docs/guides/function-calling (linked as platform.openai.com) | verified |
| Microsoft: complexity ladder direct call / single agent with tools + loop limits / multiagent when one agent is unreliable; if prompt engineering solves it you do not need an agent | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns | verified |
| Microsoft: persist durable state outside in-memory context; checkpoints; HITL scoped to sensitive tools | same | verified |
| Microsoft: also recommends idempotency for write actions | same | **source-scope** — not on that page |
| “Cùng ý tưởng” as if Microsoft’s middle rung were Anthropic’s predefined workflow | both | analysis stretch; Microsoft’s middle rung is a looping tool-using agent. Description of the three Microsoft levels is still accurate. |
| ReAct: interleaved reasoning and acting, 2022 | https://arxiv.org/abs/2210.03629 | verified (no benchmark numbers claimed) |
| Retail / caption / ads hypotheticals | none | analysis; labeled **Giả sử** |
| “Phần lớn sản phẩm đang nằm ở giữa phổ” | none | unsourced market clause |
| ChatGPT “tùy cách dùng” | mechanism, not a product-spec citation | analysis; qualified |
| No affiliate / paid-product pitch | article + repo | verified |
| Internal links `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt`, `/ai/goclaw-la-gi` | published posts, `draft: false` | verified |

## AEO/GEO and discovery audit

AEO HIGH: each material question has an owning section; the short answer, spectrum, tool/memory/authority, table, when-to-use, and FAQ all lead with a usable rule. FAQ is for readers, not keyword stuffing. No `nosnippet` contradiction in source Markdown.

GEO HIGH: topic focus is stable (chatbot vs agent via three axes). Consequential claims are mostly precise enough to cite with qualifiers. Primary sources sit next to the claims they support, except the Microsoft/idempotency sentence. Fact vs analysis is mostly visible (Giả sử, “Bài viết mô tả… tra cứu ngày 14/08/2026”). Extraction risk: the two-column table can be lifted without the spectrum caveat.

Discovery: `draft: false`, `featured: false`, `author: nguyennlt`, `lang: vi`, `category: AI`, slug `ai-agent-khac-chatbot-o-diem-nao`. Production page does not exist until merge. Do not invent a PR preview URL. No promise of snippets, AI citations, or ranking.

## Validation evidence

- `node .agents/skills/blog-audit/scripts/analyze-article.mjs` — metrics above; no dash/quote/list defects.
- `node scripts/terminology.mjs check` — no false-friend glosses, no missing expansions.
- `node .agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs` — sanitized summary pass; full private manifest reviewed separately.
- Visual rasters independently opened (WebP → PNG): 1536×1024 RGB, sketchnote on grid paper, no fabricated people/logos/scores.
- Internal destinations exist as published posts.
- External destinations resolved on this date except the OpenAI HTML fetch timed out; the markdown/docs mirror at developers.openai.com confirmed the five-step flow.
- Prior type/test/build/e2e on this branch were publication gates for the draft, not a substitute for this editorial verdict.
- Live production correspondence: not applicable until merge.

## Human evidence required

None. No first-hand claims remain. A personal Nguyên example is optional, not required to publish.

## Unresolved questions

None.
