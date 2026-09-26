# Audit — brief `mcp-la-gi`, candidate `B`

Artifact audited: `plans/260925-1511-loosen-blog-skills/reports/drafts/mcp-la-gi/B.md` (read-only, 165 lines)
Research packet: `/tmp/loosen-phase5/audit/mcp-la-gi-B-research.md`
Audit date: 2026-09-25. Sources reopened 2026-09-25.
Skill: `.agents/skills/blog-audit/` + `blog-write/references/` (editorial-method, vietnamese-punctuation, project-contract, learning-loop), identity file `src/content/pages/author-identity.yaml`.

Verdict: PASS

## Decision summary

The draft is factually clean. Every material claim — the MCP definition and USB-C framing, the host/client/server model, the one-client-per-server rule, the three server primitives, stdio vs Streamable HTTP, the `2026-07-28` revision's statelessness and mandatory `server/discover`, the SSE deprecation lineage, the 25/11/2024 announcement, the 09/12/2025 donation to AAIF and its quoted ecosystem numbers, plus the OpenAI plugin/deep-research/API statement — was reproduced against the primary source today, including the arithmetic in the N×M example. The two vendor-sourced figures are attributed as vendor-reported and explicitly bounded ("không phải con số mình tự đo; nó chỉ nói số lượng, không nói chất lượng").

Structure obeys the hard rules: `Trả lời nhanh` is the first body element, 4 sentences, no heading, and it answers the primary intent; the sapo is 3 paragraphs doing picture/stakes/contract with the shop scene; the last H2 (`## Điều cần nhớ về MCP`) closes the TOFU job with two live internal reads; FAQ sits before the close. Voice is `mình`–`bạn` throughout, the example is labelled as illustration, and no first-hand experience is claimed.

Four MINOR findings remain: one imprecise sentence about who executes a tool, one pronoun that does not resolve cleanly, one running-example artifact that swaps meaning, and one unsupported quantity word. None of them misleads the reader on the primary intent, changes the retell chain, or touches Trust; they are one-line fixes the owner can take in the next pass, and they do not gate publication. No BLOCKER and no MAJOR finding.

## Brief and applicability

| Item | Recorded value | Audit result |
|---|---|---|
| Audience | identity `defaultAudience`: non-tech user, beginner, no assumed stack | Held. Every specialist term is glossed on first use (`host`, `client`, `server`, `stdio`, `Streamable HTTP`, `context`, `HTTP`, `API`, `RAG`); no code, no SDK, no JSON-RPC dump anywhere in the body. |
| Voice + xưng hô | identity file: writer `mình`, reader `bạn`, dễ hiểu/chân thành/mộc mạc/giản dị/hài hước tự trào | Held. Analyzer proxies: writer `mình` ×10, reader `bạn` ×42, company theater 0, brand CTA 0, unglossed initialisms 0. Humor sits in the sapo/body register, not in the callout. |
| Funnel | TOFU — "MCP là gì" | Held. Definition first, then roles, capabilities, transport, where you meet it, risk, "khi nào chưa cần". Close is a TOFU takeaway (three questions to keep) plus two reads, not a pitch. |
| Topic risk | thường (owner-confirmed, not YMYL) | Consistent. Security advice stays at consent/permission/origin level and points the deeper decision to `/ai/security-cho-ai-agent`; no outcome promise, no dosing-style advice that would need a credential. |
| First-hand | không | Held. Line 17 labels the scene: "Người bán hàng ở trên là cảnh minh họa mình dựng cho bài này, không phải ca thật của mình." No invented screenshots, logs, results, or "mình đã thử". No `[CẦN NGUYÊN BỔ SUNG]` needed, and none is used. |
| Commercial goal | không | Held. GoClaw/Dewee absent, so no disclosure obligation arises. |
| Running example | terminology-heavy article, one scene | Held and single-threaded through callout (implicit), sapo, three roles, three primitives, transport, risk. One artifact inside it drifts (finding 1). |
| AEO applicability | packet says HIGH | Independent classification: **HIGH**. Definitional query, one owning section per material question, extractable qualified answers with dates and revision. |
| GEO applicability | packet says HIGH | Independent classification: **HIGH**. Evidence-led explainer, entity-stable, primary sources beside consequential claims; nothing here depends on a cross-platform citation claim. |

## Clarity: retell chain, concepts without a picture

**Retell (passes).** A reader can retell it from the article alone:
1. An AI app that must reach many outside sources otherwise needs one hand-built connection per app–source pair, and the count explodes (3 apps × 5 sources = 15; a 4th app = 20).
2. MCP replaces that with one open standard, so each side builds once; it standardises the path, it does not make the model smarter.
3. Inside one MCP connection there are three roles: the app you open (host), the connector piece inside it (one client per server), and the program serving data/tools (server, local or remote).
4. A server offers three kinds of things: tools to call, resources to read, prompts as reusable templates.
5. Servers run on your machine over stdio or on the network over Streamable HTTP; you meet them as Claude connectors or ChatGPT plugins, and the price is permission width, server origin, actions with real consequences, and data leaving into the context.
6. With one source, one app, and a fixed path, you do not need MCP yet.

The chain holds; no paragraph breaks it, and the "MCP is not a model/feature" correction lands twice (callout line 11, §"MCP là gì" line 33) consistently.

**Picture.** Literal meaning before any analogy throughout:
- N×M problem → the 15/20 arithmetic on line 29.
- host/client/server → the shop scene (Excel orders, late deliveries) plus the one-liner "một cửa cho một nguồn" (line 55).
- tools / resources / prompts → late-order filter, the Excel file itself, the apology template (lines 67–77).
- stdio vs Streamable HTTP → the 4×3 comparison table (lines 81–86) plus the store file on the machine vs the Google Calendar service (line 51).
- `context` and `API`/`HTTP`/`RAG` → inline parentheses glosses at first use.
- Weakest picture: the currency paragraph on statelessness and `server/discover` (lines 94–96) is carried literally, with no scene. Accepted at this depth: the reader's usable takeaway there is a rule ("bài nào nói MCP dùng SSE hoặc nói MCP có phiên làm việc là bài viết theo bản cũ"), not the mechanism. No reader loss observed; noted, not filed.

**No drift.** Joints hold and the order is not swappable: definition → who talks to whom → what the far side offers → where it runs and over what → where you meet it → what it costs → whether you need it → leftover boundaries → what to keep. The riskiest pair (capabilities vs transport) is locked by the opening sentence of §"MCP server chạy ở đâu" ("Biết server cấp được gì rồi…"), and the FAQ is the only place where API/RAG boundaries appear, after the definition exists. FAQ and close agree with the body; the FAQ does not restate `Trả lời nhanh`.

**No dangling thought.** One failure: the `nó` on line 51 (finding 2). Everything else states what, how, and why at beginner depth; the two lists (lines 126–127, 158–160) carry parallel items with an object, and every H2/H3 without children opens with its own answer.

## Structural metrics and before/after delta

Analyzer run on the candidate:

- Words 3254 (analyzer count, includes headings and the 5 placeholder comments); packet-recorded body length 3099 words.
- Paragraphs 50, longest 106 words.
- Headings H1=0, H2=9, H3=10, no skipped levels. H1=0 is correct for this repository: the page H1 comes from frontmatter `title`, and live posts (`2026-08-19-agent-loop-la-gi.md` etc.) carry no `# ` in the body. Not a finding.
- Images 0 real, 5 `<!-- IMAGE: … -->` placeholders. Out of scope per the audit contract; the analyzer's image-density line is not assessed.
- Links internal=6, external=11 (8 distinct external destinations, all previously used ones repeated as "cùng nguồn"/"cùng tài liệu").
- Table rows 6; list items 5.
- Dash punctuation em=5; exclamation=5; sentence punctuation semicolon=16, question=11 (` , thì`=0, `, và`=0, `. Và`=0).
- Terminology check: 0 false-friend glosses, 0 missing English expansions, 0 repeated gloss pairs; keep-English terms (`model`, `prompt`, `tool`, `API`, `HTTP`, `MCP`, `RAG`) and the Vietnamese working term `truy xuất` are internally consistent.
- Title 60 chars (≤120), description 129 chars (≤160).
- Frontmatter validated against `src/lib/content-schema.ts`: `title`/`description`/`pubDatetime`/`category: AI`/`tags[]`/`draft: true`/`featured: false`/`author: nguyennlt`/`lang: vi` all accepted by the zod schema; no unsupported field; `ogImage` omitted (optional, and its absence is out of scope).

Placeholder-caused analyzer noise (not findings, contractually excluded): all 5 em dashes and all 5 `!` come from `<!-- IMAGE: … -->` lines — verified by grepping `—` and `!` with the placeholder lines excluded, which returns nothing in the prose; and "sapo paragraphs=4 / sapo invitation close=missing" comes from the fifth placeholder being counted as a sapo paragraph, which also hides the real invitation close on line 17 ("Cùng mình tìm hiểu nhé."). Real sapo is 3 paragraphs and does close with the invitation.

Material deviation from the packet's own plan: **length**. Plan target 2.100–2.400 body words, actual ~3.099 (+29% to +48%). Explained: the overrun is concentrated in the currency and risk sections, and no paragraph reads as padding (longest paragraph 106 words, 0 paragraphs ≥120). Length is an editorial decision, Google prescribes no word count, and no reader cost is demonstrated, so this is reported as a metric, not a finding. If the owner wants the plan honoured, the cheapest trims are the currency paragraph (lines 92–96) and risks 2–4, which can lose one sentence each without losing a claim.

Before/after delta: not applicable — this candidate is a new draft with no prior version, and no live page corresponds to it (`draft: true`, and rendered/repo validation is out of scope for this audit).

## Findings ordered by severity

No BLOCKER. No MAJOR.

**MINOR — `## Một MCP server có thể đưa ra những gì?` → H3 "Prompts" (line 77) — running-example artifact swaps meaning.**
Evidence: the sapo scene is a seller asking the assistant to "soạn tin nhắn xin lỗi khách" about late orders; the Tools H3 and Risks H3 reuse that scene correctly. The Prompts H3 first builds "một mẫu soạn tin nhắn xin lỗi khách khi đơn trễ" and then closes with "Trong ví dụ ở đầu bài, mẫu tin nhắn xác nhận giao hàng là một prompt" — an artifact that never appears in the opening scene. §5 "Do examples preserve the same actors, constraints, and failure conditions?"
Impact: the reader who is tracking the thread hits a name that is not in the picture and may re-scan the sapo looking for it. Small, local, does not break the retell chain.
Action: make the closing sentence point at the template already named in the same H3, e.g. "Trong ví dụ ở đầu bài, mẫu tin nhắn xin lỗi khách khi đơn trễ chính là một prompt."

**MINOR — `## Một MCP server có thể đưa ra những gì?` → H3 "Tools" (line 67) — imprecise actor for tool execution, in tension with the article's own role model and its next paragraph.**
Evidence: "model chỉ đề xuất việc gọi tool, còn phần thực thi nằm ở code của ứng dụng." The official architecture doc states that the server is the participant that provides tools and that clients invoke them ("Tools: Executable functions that AI applications can invoke"; "MCP Server: A program that provides context to MCP clients"), and the article itself defines the server as "chương trình đưa dữ liệu và công cụ ra" (line 55) and then says the assistant would otherwise "tự tính trong đầu thay vì gọi một hàm đã được viết và kiểm soát sẵn" (line 69), i.e. a function on the serving side.
Impact: the sentence's real job — the model is not the executor — is delivered, and the surrounding sections keep the roles straight, so the reader's operative model survives; but the sentence installs a small wrong actor (app runs the tool) that the next sentence contradicts. Precision defect, not a misleading architecture claim.
Action: name the far side, e.g. "model chỉ đề xuất việc gọi tool; lệnh đó được chuyển sang chương trình ở đầu bên kia và chạy ở đó, không chạy trong model."

**MINOR — `## Trong MCP có những vai nào?` → H3 "Client" (line 51) — pronoun without a clean antecedent.**
Evidence: "Bạn hiếm khi nhìn thấy client, nhưng nó giải thích vì sao rút một nguồn ra không làm đứt những nguồn còn lại." The thing that explains the behaviour is the one-client-per-server design described in the previous sentence, not the client object itself; `nó` can be read as either. §5 "No dangling thought" lists an ambiguous `nó` as a failure.
Impact: momentary ambiguity for a beginner audience; the mechanism is still recoverable from the sentence before it.
Action: "…nhưng chính cách một client giữ riêng một kết nối giải thích vì sao rút một nguồn ra không làm đứt những nguồn còn lại."

**MINOR — `## MCP server chạy ở đâu và nói chuyện với app bằng cách nào?` (line 92) — unsupported quantity word.**
Evidence: "Hai điểm về tình trạng hiện tại, vì phần lớn bài viết trên mạng còn mô tả MCP theo bản cũ." Nothing in the article or its cited sources measures that share; the packet's evidence is a 10-page SERP sample plus the pages actually reopened today. One of the pages the article itself cites, the Google Cloud guide, is in fact still stale on this exact point (it lists "Server-sent events (SSE): Preferred for remote resources"), which supports the warning in principle but not the magnitude "phần lớn".
Impact: a reader-facing scope claim the article cannot evidence; the corrective rule that follows ("Bài nào nói MCP dùng SSE hoặc nói MCP có phiên làm việc là bài viết theo bản cũ") is what the reader needs, and it is well supported.
Action: drop the quantifier or anchor it: "Nhiều bài viết trên mạng, kể cả trang giới thiệu của Google Cloud, còn mô tả MCP theo bản cũ."

Strength worth recording alongside the findings (evidence-based, brief): the two vendor statistics are handled the right way (attributed, dated, bounded), the transport table is the piece's best scanability device, and the piece deliberately does not cite Google Cloud for transport even though it uses that page elsewhere — which keeps the currency section internally honest while its own source is outdated there.

## Claim audit ledger

Every material claim was reopened against its cited source on 2026-09-25 (not against the packet's summary).

| # | Claim (line) | Source reopened | Status |
|---|---|---|---|
| 1 | MCP is an open standard for connecting AI applications to external systems; "cổng USB-C cho ứng dụng AI"; clients/servers list incl. VS Code and Cursor (11, 25, 101) | `modelcontextprotocol.io/docs/2026-07-28/getting-started/intro` | verified (analogy and client list verbatim) |
| 2 | 3 apps × 5 sources = 15 connections; a fourth app = 20 (29) | own arithmetic on the N×M model | verified (3×5=15, 4×5=20) |
| 3 | "N x M" naming, and connections grow fast with every new model or tool (31) | `cloud.google.com/discover/what-is-model-context-protocol` | verified |
| 4 | Anthropic open-sourced MCP on 25/11/2024 because every new data source needed its own custom implementation (33) | `anthropic.com/news/model-context-protocol` | verified (Nov 25, 2024) |
| 5 | MCP focuses only on context exchange and does not dictate which model the app uses or how it handles the context (35) | architecture doc (Note box) | verified |
| 6 | host = the AI app; one client per server, dedicated connection each; server name is role-based, local or remote (41–55) | architecture doc, Participants | verified |
| 7 | Server exposes exactly three core kinds of things: tools, resources, prompts, with `*/list` and `tools/call` (59–77) | architecture doc, Primitives | verified |
| 8 | "model chỉ đề xuất việc gọi tool, còn phần thực thi nằm ở code của ứng dụng" (67) | architecture doc | **imprecise** — see MINOR finding 2; the model is not the executor, but the executing code is the server's, not the app's |
| 9 | Transports: stdio for local, Streamable HTTP for remote; HTTP is the web protocol (80–86) | architecture doc, Transport layer | verified |
| 10 | Current revision is `2026-07-28` (checked 25/09/2026) (94) | `specification/latest` resolves to `/specification/2026-07-28`; changelog "since 2025-11-25" | verified |
| 11 | Since that revision: no protocol-level sessions; each request carries protocol version and sender capabilities; the `initialize` handshake is gone; servers must implement `server/discover` (94) | `specification/2026-07-28/changelog` items 1–3 | verified |
| 12 | HTTP+SSE deprecated since `2025-03-26`, now in the Deprecated list; current transport is Streamable HTTP (96) | changelog, Deprecated items 2 | verified |
| 13 | Claude exposes these connections as connectors; Anthropic states Claude has more than 75 MCP-powered connectors (101) | `anthropic.com/news/donating-…-agentic-ai-foundation` | verified (vendor-reported, attributed) |
| 14 | OpenAI calls the add-on for ChatGPT a plugin, and its developer docs state that plugins, deep research, and the API all use MCP (103) | `developers.openai.com/api/docs/mcp` | verified |
| 15 | More than 10,000 active public MCP servers, plus an official registry (105) | donation post | verified (vendor-reported; the article states this and bounds it) |
| 16 | Consent comes first: the reader should see the name and the permissions of what they are about to connect (107) | Google Cloud page, "User consent and control" | verified |
| 17 | A server allowed to read a whole folder can read every file in it (112) | author analysis on the folder-scope model | verified as scoped analysis (no source claim made) |
| 18 | Official security docs cover attacks around granting access, including an attacker exploiting the login/authorisation flow to obtain access as the user (114) | `…/tutorials/security/security_best_practices`, Confused Deputy; Token Passthrough | verified |
| 19 | Google Cloud advises not trusting tool descriptions from untrusted servers, and understanding a tool before letting it run (116) | Google Cloud page, "Tool safety" | verified |
| 20 | Content returned from an outside source is content the AI also reads and trusts, so a file or page can carry instructions (116) | author analysis; consistent with the docs' untrusted-description and output-handling guidance | verified as analysis |
| 21 | Actions with real consequences should be approved by a human before they run (118) | Google Cloud page, consent/tool-safety principles | verified |
| 22 | Data read into context stays in conversation history and in the app's records; keep reads to the minimum needed (120) | Google Cloud page, "avoid including sensitive data in the prompts" | verified as the cited recommendation |
| 23 | No general number exists for time saved by MCP; only the direction can be stated (129) | own analysis; no such figure in any cited source | verified as analysis |
| 24 | MCP is not an API: it is a layer above that standardises discovery and invocation, including change notifications, and a server usually calls APIs underneath (138) | architecture doc (primitives, notifications) | verified |
| 25 | Using MCP needs no programming if you use ready connectors; writing a new server does (140) | intro doc (build-server vs connect) | verified |
| 26 | MCP was published by Anthropic in 2024; on 09/12/2025 it was donated to the AAIF, a directed fund under the Linux Foundation co-founded by Anthropic, Block and OpenAI, with support from Google, Microsoft, AWS, Cloudflare, Bloomberg; the governance model is unchanged (142) | donation post | verified (all names and the governance sentence) |
| 27 | RAG retrieves documents; MCP standardises how an AI app reaches data and tools, including actions; they are not substitutes (144) | architecture doc + Google Cloud MCP-vs-RAG table | verified |

Nothing was `corrected` or `removed` by this audit; one item is `imprecise` (row 8) and is filed as MINOR. No item needs human evidence.

## AEO/GEO and discovery audit

**AEO (HIGH).** Each material reader question has exactly one owning section, and each opens with a direct, qualified answer: definition and problem (§1), roles (§2), capabilities (§3), local vs remote and transport currency (§4), where the reader meets it (§5), risk (§6), when it is not needed (§7). Extracted answers keep subject, scope, dates, and revision — the currency statements carry both the revision identifier `2026-07-28` and the check date 25/09/2026, and the vendor statistics carry their source and date, which is what makes them safe to quote out of context. The FAQ answers four leftover boundaries (API, programming, ownership, RAG) rather than restating the callout, and no special answer schema is claimed or required. `nosnippet`-style controls are a repository concern and are out of scope here.

**GEO (HIGH).** Discovery/indexing, retrieval relevance, and use/fidelity all hold at the article level: single clear topic, stable entities (`MCP`, `Model Context Protocol`, `host`, `client`, `server`, `tool`, `resource`, `prompt`, `stdio`, `Streamable HTTP` used consistently), primary sources beside every consequential claim (spec docs, changelog, security doc, two Anthropic announcements, OpenAI developer docs; Google Cloud used as secondary for the N×M naming and the security principles only), fact and recommendation visibly separated, dates and versions current without artificial freshness. One scope note for the record: the two ecosystem counts (10,000+ servers, 75+ connectors) are vendor-reported, which the article states; a retrieval engine quoting them should keep that qualifier, and the article's own sentence gives it. Robots/CDN/sitemap/WAF and `OAI-SearchBot`/`PerplexityBot` allowlisting are deployment concerns inside repository validation and are out of scope for this audit. No GEO tactic is recommended, and no citation, ranking, or traffic outcome is promised here.

## Validation evidence

Commands run (repo root `/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills`):

- `node .agents/skills/blog-audit/scripts/analyze-article.mjs plans/260925-1511-loosen-blog-skills/reports/drafts/mcp-la-gi/B.md` → metrics and signals quoted above. All four review signals (5 em dashes, 5 `!`, 4 sapo paragraphs, missing sapo invitation close) trace to the 5 placeholder comments; a grep for `—` and `!` excluding `IMAGE` lines returns no prose hit, so these are placeholder artifacts and are excluded by the audit contract. The dash/exclamation review signals therefore do not indicate a punctuation defect, and the prose has `, thì`=0, `, và`=0, `. Và`=0.
- `node scripts/terminology.mjs check …/B.md` → 0 false-friend glosses, 0 missing English expansions, 0 repeated gloss pairs.
- Frontmatter cross-checked against `src/lib/content-schema.ts` (zod): valid; title 60 ≤ 120, description 129 ≤ 160, `category: AI` in the enum, `draft: true`, `lang: vi`.
- Internal destinations checked against the live tree: `/ai/agent-loop-la-gi` (`2026-08-19-agent-loop-la-gi.md`), `/ai/harness-engineering-la-gi` (`2026-08-17-…`), `/ai/security-cho-ai-agent` (`2026-08-26-…`), `/ai/rag-co-du-cho-ai-agent` (`2026-08-22-…`) — all four files present with `draft: false`, so no link points at a draft or a missing route. Six internal link instances, four distinct, each anchor naming its destination.
- External destinations reopened today and returning content: the five MCP doc/spec URLs (intro, architecture, changelog, security best practices, specification/latest), both Anthropic announcements, the OpenAI developer MCP page, and the Google Cloud discover page. No dead, redirected, or irrelevant destination among the 11 external link instances.
- Not run, by scope: `blog-visuals` validator (no manifest exists; visuals are out of scope), Draft PR / rendered page / build / repo-gate validation (§13 out of scope per the audit contract).

## Human evidence required

None. The article claims no first-hand experience; the running example is explicitly labelled as an illustration in the sapo (line 17) and referenced as "ví dụ ở đầu bài" in the body, never as the author's own case. Every fact-dependent claim is source-backed, and the two vendor figures are attributed. No `[CẦN NGUYÊN BỔ SUNG]` marker is owed.

## Learning notes

For the writing workflow's log (`data/editorial-learnings.jsonl`); this audit stays read-only and does not append.

- MINOR, running-example artifact swap (line 77) — class `execution-miss`, skill section `blog-write/references/editorial-method.md#running-example`. Guidance was explicit ("keep that one scene", "do examples preserve the same actors…"); the run renamed the artifact inside the retained scene. Fix: point the sentence at the template already named in the same H3.
- MINOR, tool-execution actor (line 67) — class `model-variance`, skill section `blog-write/references/editorial-method.md#clarity-tests` (Picture/consistency) and `blog-audit/references/audit-method.md#4-factual-and-source-audit`. The corpus-wide simplification "app code executes the tool" was imported into an MCP explainer whose role model puts the tool on the server. Fix: name the far side. Watch for recurrence across the AI cluster before promoting a rule.
- MINOR, ambiguous `nó` (line 51) — class `execution-miss`, skill section `blog-write/references/editorial-method.md#clarity-tests` ("No dangling thought" lists ambiguous `nó`). One instance in an otherwise clean pronoun record; not yet a pattern.
- MINOR, unsupported quantifier "phần lớn" (line 92) — class `execution-miss`, skill section `blog-audit/references/audit-method.md#4-factual-and-source-audit` (scope words). Fix: drop or anchor the quantifier; the Google Cloud guide reopened today is itself stale on transport, which is a usable, verifiable anchor.

## Unresolved questions

1. The packet lists owed `terminology.mjs add` commands for `server`, `client`, `plugin`, `connector`, `stdio`, `streamable-http`, `protocol` — they were not run because the producing run was forbidden from writing to the repo, and the lexicon currently has none of them (the `check` output contains no such hits, so drift on those terms would go unflagged in future runs). Repo-level, not a defect of this draft; still owed to whoever merges.
2. The packet's owed reverse cluster links (three live AI posts linking back to `/ai/mcp-la-gi`) are not added; owed reverse links are out of scope for this audit.
3. Owner decision: whether to apply the four MINOR one-line fixes in the next pass, or accept them. The audit's verdict does not depend on it, and no fix was applied here (first pass is read-only).
4. Owner decision: the candidate runs ~3.099 body words against the packet's own 2.100–2.400 target. No reader cost was demonstrated, so it is reported as a deviation, not a defect; if the plan should hold, the currency paragraph and risks 2–4 are the cheapest trims.
