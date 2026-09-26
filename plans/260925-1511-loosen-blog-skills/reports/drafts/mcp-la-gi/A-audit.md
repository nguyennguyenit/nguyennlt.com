# Audit report — brief `mcp-la-gi`, candidate `A`

Auditor: independent pass, read-only. Audit date: 2026-09-25. Repo root: `/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills`.
Candidate: `plans/260925-1511-loosen-blog-skills/reports/drafts/mcp-la-gi/A.md`. Research packet: `/tmp/loosen-phase5/audit/mcp-la-gi-A-research.md`.
Brief as recorded in the packet (owner-confirmed): audience = identity `defaultAudience` (non-tech user, beginner); voice = identity file (`mình`–`bạn`, dễ hiểu, chân thành, mộc mạc, giản dị, hài hước); topic risk = thường; first-hand = không; commercial goal = không; funnel = TOFU "là gì"; running example = shop quần áo online + chị chủ shop + trợ lý AI (Sheet/Slack/email, nháp tin xin lỗi giao trễ).

Verdict: REVISE

## Decision summary

The draft is factually sound on every material claim I could reopen, keeps the confirmed beginner register, and is the most current Vietnamese-facing MCP explainer I could check: it carries the `2026-07-28` specification, the stateless core, the twelve-month deprecation window, the Agentic AI Foundation handover, and the "the protocol cannot enforce safety at its layer" limit — all with primary sources. All 8 unique external links resolve to primary documents (spec, docs, project blog, Anthropic announcement); all 7 internal links resolve to live posts. The running example holds one scene, is labelled `Minh họa`, and never poses as the author's experience.

One issue blocks a clean pass: the publication candidate ships a reader-visible authoring placeholder (`[CẦN NGUYÊN BỔ SUNG]`) plus the sentence that announces the missing experience (line 110). No live post on the site contains that marker (checked: `grep -rn "CẦN NGUYÊN BỔ SUNG" src/content/blog/` → empty), so it is draft scaffolding, not site convention. Everything else is polish: one amplified number, two citations that do not carry the sentence they are attached to, one duplicated opening beat, and one first-use gloss.

Ordered by severity: 0 BLOCKER, 1 MAJOR, 6 MINOR.

## Brief and applicability

- Audience/voice: matched. `mình` (7) / `bạn` (35), no `tôi`, no corporate theater, no brand CTA (analyzer voice proxies). Beginner depth is held through the body, not only the opening: every spec concept is paired with a shop scene, and the security bullets are translated into three reader-side questions instead of an SDK dump.
- Funnel: TOFU. The last H2 `## Nếu chỉ nhớ một điều về MCP` closes with a takeaway plus two live-post read-next links; no pitch. Non-goals (no installation walkthrough, no vendor comparison) stay unexpanded, except that section 6 offers just enough "which version is running" orientation for the freshness gap the packet identified.
- Running example: one scene (shop, three late orders, Sheet + Slack + email) travels through the callout-adjacent sapo, section 2 (N×M), section 3 (host), section 4 (prompt, elicitation) and section 7 (approve before sending). Labelled `Minh họa` at first use (line 15); never presented as lived experience. No scene swap between H2s.
- Topic risk `thường` holds: security content is protocol-level principle with primary sources, no advice for the reader's specific situation, no promise of outcomes.
- AEO/GEO applicability, verified myself rather than copied: AEO **HIGH** (definition/explainer intent, one owning section per material question, genuine leftover FAQ); GEO **HIGH** (claim-sized statements, primary sources beside consequential claims, dated version).
- Out of scope for this audit, not findings: visuals and the absence of a `VisualAssetManifest`/`ogImage`; analyzer hits produced only by `<!-- IMAGE: ... -->` placeholders; the owed reverse links from five live posts; route collision; `draft: true`; PR/rendered-page/repo validation.

## Clarity: retell chain, concepts without a picture

**Retell chain (writable from the article alone, 5 steps).**
1. MCP is one shared standard for connecting an AI app to outside data and tools, so no one writes a separate connector per app × service pair (section 1–2, incl. N×M vs "mỗi bên một lần").
2. A connection has three roles: the AI app (host), one connector inside it per server (client, one dedicated line each), and the program holding the data/tools (server, local or remote) (section 3).
3. A server publishes three kinds of content — tool, resource, prompt — plus one reverse direction (elicitation), and the agent learns the tool list with `tools/list` before choosing (section 4).
4. MCP is a layer above APIs, not a replacement, and it is neither RAG nor a speed/security upgrade (section 5).
5. The protocol cannot enforce safety at its layer, so consent lives in the app's permission screen and in your decisions (sections 6–7, close).

**Picture.** Literal meaning precedes the one metaphor: the definition lands first, then "cổng USB-C … hình này để bạn hiểu quan hệ, không phải bản đặc tả", with the scope sentence the identity file requires; no second metaphor family competes (the close stays inside the plug/socket image). Each hard concept has a scene: N×M → the shop's three sources and three logins; host/client/server → the assistant, one line per server, local file server vs Sentry on its own platform; tool/resource/prompt → read a Sheet row, read a file/record, the apology template; elicitation → approve before three apologies go out; consent → the permission screen. Concepts without a text picture: `server/discover` and the transport layer are simply not raised (correct for this audience, not a gap). The only picture less anchored in text is the "three drawers" primitives diagram, which lives in a placeholder — visuals are out of scope here.

**No drift.** Joints: what a shared standard is → why one is needed at all → what a connection is made of and who holds power → what the server publishes → how that differs from API/RAG → which version you are reading → does the new version protect you → leftover small questions → what to remember. Swap test: no adjacent pair survives reordering (swapping sections 6 and 7 removes the antecedent the security section relies on; swapping 3 and 4 puts content before the roles that publish it). H3 groups have a stated criterion in their H2 bridge (roles; three kinds plus one reverse direction), and no H3 restates its parent.

**No dangling thought.** One failure: the line-110 paragraph (MAJOR below). Elsewhere pronouns resolve, causes are stated (why prompt-stuffing hits a ceiling: `context window` is one call's view and shop data changes hourly), invites carry objects, and the close names the next action.

## Structural metrics and before/after delta

No prior version exists for this brief (new draft), so there is no regression delta; the baseline is the brief card.

`node .agents/skills/blog-audit/scripts/analyze-article.mjs plans/.../mcp-la-gi/A.md`:

- Words 2531; paragraphs 37 (longest 99 words); H1=0, H2=9, H3=11.
- Links internal=7, external=18 occurrences / 8 unique URLs; table rows 6; list items 6.
- Callout present as first body element; sapo 2 paragraphs; sapo invitation close; H2→H3 bridges missing: none; last H2 = close (`Nếu chỉ nhớ một điều về MCP`); FAQ H2 present before the close; title 67 chars, description 154 chars (limits 120/160).
- Review signals claimed for em dash (5) and `!` (5) are entirely inside the five `<!-- IMAGE: ... -->` placeholders. Reproduced with placeholders stripped: `perl -pe 's/<!-- IMAGE:.*?-->//' A.md > /tmp/noplace.md` then the analyzer reports `## Review signals - None.` Zero em dashes, zero exclamation marks in prose; no `, thì` / `, và` / `. Và`; one list marker style; no quote spans.
- H1=0 matches the site convention, not a defect: every live `draft: false` post in `src/content/blog/` has H1=0 and opens with the callout (checked `src/content/blog/ai/2026-08-19-agent-loop-la-gi.md` line 17). Confirmed against the rendered convention rather than the raw count.

## Findings ordered by severity

### MAJOR

**M1 — Publication candidate ships a reader-visible authoring placeholder.**
- Location: `A.md:110` — "Phần mình tự cắm thử trên dữ liệu thật thì chưa có gì để kể, chỗ này để trống cho đúng: [CẦN NGUYÊN BỔ SUNG]."
- Evidence: the marker is the site's missing-first-hand-evidence token (`src/content/pages/author-identity.yaml`; `blog-write/references/project-contract.md`); no live post carries it — `grep -rn "CẦN NGUYÊN BỔ SUNG" src/content/blog/` returns nothing, so it has never been published on this site. The paragraph is inside `## Cắm MCP vào công cụ bạn đang dùng: bản nào đang chạy?`, whose reader job (which version you are reading) is finished by the two paragraphs before it.
- Impact: a reader reaching that line hits an uninterpretable bracket token plus a sentence about the author's missing experience; it reads as an unfinished draft and undercuts the Trust the rest of the article earns. It is also the one unresolved item the writer cannot close alone, so it blocks "ready to publish" regardless of the rest.
- Action: owner decision — either the owner supplies what was actually tried (which server, on what data, what happened) and the sentence becomes that claim, or the sentence and marker are deleted. The article loses nothing by deleting it: no surrounding claim depends on first-hand material, and the brief recorded first-hand as `không`.

### MINOR

**m1 — A number is amplified past its source.**
- Location: `A.md:108` — "còn tháng 12/2025 dự án đếm được hơn 10.000 server đang hoạt động".
- Evidence: source says "10,000 active servers" (https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/, reopened 2026-09-25). "hơn 10.000" (more than 10,000) is not what the source states.
- Impact: small but it is the article's own habit elsewhere to keep numbers exact and dated; the ledger in the packet even lists it as `10.000`.
- Action: write `khoảng 10.000` or `10.000` with the 12/2025 stamp kept.

**m2 — A citation does not carry the sentence attached to it.**
- Location: `A.md:70` — "bản đặc tả nhắc rằng mô tả của tool phải coi là dữ liệu không đáng tin… Kẻ xấu có thể viết mô tả để dụ agent làm việc khác ([security best practices của MCP](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices))".
- Evidence: the "untrusted tool descriptions" statement is in the specification (https://modelcontextprotocol.io/specification/2026-07-28 §Tool Safety; https://modelcontextprotocol.io/specification/2026-07-28/server/tools — "clients MUST consider tool annotations to be untrusted unless they come from trusted servers"). The linked security page was reopened in full: its sections are Confused Deputy, Token Passthrough, SSRF, State Handle Hijacking, Local MCP Server Compromise, OAuth Authorization URL Validation, stdio Transport, Mix-Up, Localhost Redirect URI, CIMD Trust Policies, Scope Minimization — it never discusses tool descriptions or description-borne injection.
- Impact: a reader who follows the link to check the warning finds a page that does not make it; the claim itself is a sound inference from the spec, so this is pointer precision, not a false statement.
- Action: point that sentence's link at the specification's tools page (or move the link to the first sentence, where the spec is already the source) and keep the security page where token passthrough is named.

**m3 — A current-status claim rests on a twelve-month-old announcement.**
- Location: `A.md:102` — "Chợ server chính thức mở từ 9/2025, tới giờ vẫn chưa có bản chính thức, nên đừng coi nó là nguồn ổn định ([thông báo MCP Registry](.../2025-09-08-mcp-registry-preview/))".
- Evidence: I checked the claim rather than the link. The preview post (reopened 2026-09-25) only announces the preview and promises GA later; the registry's own README carries a later status (`2025-10-24 update: API freeze (v0.1) … gather feedback to shape v1 for general availability`, https://raw.githubusercontent.com/modelcontextprotocol/registry/main/README.md), and a web check for an official-registry GA announcement found none (2026 GA news found only for third-party registries: JFrog, AWS Agent Registry). So the claim holds on the evidence available today, but the cited page cannot establish it.
- Impact: this is a time-sensitive "as of now" statement in a section about reading current material; the citation should let the reader verify the "still preview" part as of the reading date.
- Action: keep the claim and add the registry repo/README (or the registry site) as the status source beside the 9/2025 announcement.

**m4 — The opening states the same three misconceptions three times.**
- Location: `A.md:13` (callout: "MCP không phải một model, cũng không phải một ứng dụng cài vào là chạy hay một lớp bảo mật tự động."), `A.md:17` (sapo: "tưởng nó là một trợ lý AI mới, một chợ plug-in cài vào là xong, hoặc một lớp bảo mật tự động"), `A.md:26-30` (`Ba hiểu nhầm hay gặp`, same three with reasons).
- Evidence: `blog-audit/references/audit-method.md#3-brief-and-reader-outcome` lists "restating the callout" as a sapo finding; the third occurrence is where the reasons live and is the one worth keeping.
- Impact: the reader meets the identical negation list three times inside the first ~600 words; it reads as padding exactly where the method asks the opening to earn attention.
- Action: keep the callout and the reasoned list; rewrite the sapo's second beat so it states the price of the wrong picture (two concrete costs) without re-listing the three negations — it already names them one sentence later in the same paragraph.

**m5 — The sapo's "price" sentence mixes a money cost with a permission risk.**
- Location: `A.md:17` — "Hiểu sai kiểu này dẫn tới hai việc tốn tiền, đi mua một thứ không tồn tại và cắm quyền cho agent trong khi không biết ai đang giữ quyền."
- Evidence: the first item is money spent on something nonexistent; the second is an unmetered permission grant — a risk/authority cost, not a monetary one. The sapo job is to show the price of the wrong mental model (audit-method §3).
- Impact: minor logic slip in the most-read paragraph; a careful beginner may stumble on why granting permissions is "tốn tiền".
- Action: change the frame to `hai cái giá` / `hai chỗ trả giá`, or split the two costs into their own clauses.

**m6 — `context window` skips the site's first-use gloss.**
- Location: `A.md:36` — "vì [context window](/ai/memory-trong-ai-agent-context-window) chỉ là chỗ model nhìn trong một lần gọi".
- Evidence: the lexicon entry is `keep-english-gloss-once` with `firstUse: context window (cửa sổ ngữ cảnh)` (`node scripts/terminology.mjs check` lists the hit; `data/editorial-terminology.json`), and live posts on this site do write the gloss at first use (e.g. `src/content/blog/ai/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md` line 70: "Context window (cửa sổ ngữ cảnh) là…"; also `2026-08-22-rag-co-du-cho-ai-agent.md:14`). The article's inline explanation partially covers it, and the analyzer reports no false-friend glosses and no missing expansions.
- Impact: a beginner audience meets an unglossed English term; the convention exists precisely for this page type.
- Action: write `context window (cửa sổ ngữ cảnh)` once at first use, then `context window` only.

## Claim audit ledger

All eight unique external sources were reopened on 2026-09-25.

| Claim (location) | Source reopened | Status |
|---|---|---|
| MCP is an open standard connecting AI apps to external data/tools; USB-C comparison (line 13, 22) | modelcontextprotocol.io/docs/2026-07-28/getting-started/intro | verified (docs use the same USB-C framing) |
| Anthropic published MCP 25/11/2024 (line 13, FAQ) | anthropic.com/news/model-context-protocol | verified ("Nov 25, 2024") |
| Since 12/2025 MCP belongs to the Agentic AI Foundation under the Linux Foundation; AAIF co-founded by Anthropic, Block, OpenAI with Google, Microsoft, AWS, Cloudflare, Bloomberg (line 13, FAQ) | blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/ | verified, including "board decides strategy, maintainers keep technical direction" |
| JSON-RPC 2.0; each request carries protocol version + capabilities and is processed independently, no session memory (line 22) | specification/2026-07-28 (Base Protocol: stateless, self-contained requests, per-request capability negotiation) | verified |
| Host/client/server roles; one client per server with its own connection (lines 44–58) | docs/2026-07-28/learn/architecture | verified ("one MCP client for each MCP server … dedicated connection") |
| Local (filesystem) vs remote (Sentry) server example (line 58) | docs/2026-07-28/learn/architecture | verified (same two examples) |
| Agent discovers tools via `tools/list` (line 68) | docs/2026-07-28/learn/architecture | verified |
| Tool descriptions must be treated as untrusted unless the server is trusted; malicious descriptions can mislead the agent (line 70) | specification/2026-07-28 §Tool Safety; specification/2026-07-28/server/tools | claim verified; **citation attached (security best practices page) does not contain it** → m2 |
| Tool / resource / prompt primitives; elicitation is server→user via multi-round-trip instead of an always-open stream (lines 66–80) | specification/2026-07-28; docs/2026-07-28/learn/architecture; blog …/posts/2026-07-28/ (MRTR) | verified |
| Resources are read data; the difference from tools is who initiates (tool = agent, resource = host context) (line 74) | docs/2026-07-28/learn/server-concepts ("Resources are application-driven"; "Tools are model-controlled") | verified |
| MCP does not replace API; most servers still call APIs/DBs behind (line 84) | docs/2026-07-28/learn/architecture | verified |
| Current specification is 2026-07-28; stateless core; breaking changes; minimum twelve-month deprecation window (lines 104–106) | modelcontextprotocol.io/specification/latest → 2026-07-28; blog …/posts/2026-07-28/ ("formal deprecation policy with a twelve-month minimum window") | verified (no newer version as of audit date) |
| Registry opened in preview 9/2025 and has no GA yet, so it is not a stable source (line 102) | blog …/posts/2025-09-08-mcp-registry-preview/ + registry README status 2025-10-24 + web check for GA | claim verified on current evidence; **cited page insufficient for the "still" part** → m3 |
| Tier 1 SDKs at "close to half-a-billion downloads a month" by 7/2026 (line 108) | blog …/posts/2026-07-28/ | verified |
| "hơn 10.000 server đang hoạt động" 12/2025 (line 108) | blog …/posts/2025-12-09-… | **corrected** — source says "10,000 active servers" → m1 |
| Hosts include Claude, ChatGPT, VS Code, Cursor (line 102) | docs/2026-07-28/getting-started/intro | verified; the doc lists examples, so "danh sách chính thức … và nhiều công cụ khác" is acceptable wording |
| Consent required before data reaches a server and before a tool is invoked; token passthrough is an anti-pattern (lines 118–120) | specification/2026-07-28; security best practices page ("Token Passthrough … MCP servers MUST NOT accept any tokens that were not explicitly issued for the MCP server") | verified |
| "Năm bài tiếng Việt mình mở ra đọc đều đăng trước tháng 8/2026" (line 106) | research packet §2 (five pages fetched, published 22/05/2025–28/11/2025) | verified against the packet; it is author observation scoped to those five pages, not a claim about all Vietnamese material. Re-confirm at publication → Human evidence |
| "MCP lấy cảm hứng từ Language Server Protocol" (line 38) | specification/2026-07-28 | verified |
| The article's own packaging of the N×M→M+N count (line 38) | — | author analysis, and labelled as such in the text ("Cách đếm này là cách mình gói lại cho dễ nhớ"), with the original reason from Anthropic's announcement | verified as labelled analysis |

No factual claim required `removed`. Nothing in the draft asserts first-hand experience, tests, benchmarks, screenshots, or measured outcomes; there is no product/employer claim needing a disclosure, and GoClaw/Dewee are not mentioned.

## AEO/GEO and discovery audit

- AEO **HIGH** (verified independently): definition/explainer intent with genuine reader questions. Each material question owns one section and answers it near the start — "MCP là gì" (line 22), host/client/server (lines 42–58), primitives (lines 62–80), MCP vs API (line 84), version/freshness (104–108), safety (line 116). Answers keep their qualifiers when extracted: dates, version numbers, and the "protocol cannot enforce safety" scope travel with the claims. FAQ holds four genuinely leftover questions (origin, does it need code, does it replace API, cost) and does not restate the callout beyond the founding date, which it expands rather than repeats.
- GEO **HIGH**: discovery baseline is a public, indexable, internally linked post with a stable slug; claims are precise enough to cite without losing conditions; primary sources sit beside consequential claims (spec, project blog, Anthropic announcement); fact, author analysis ("Cách đếm này là cách mình gói lại") and recommendation are kept apart; no vendor-experiment statistic and no citation padding. No artificial freshness: the publish date matches the audit date and the `2026-07-28` version stamp is substantive, not decorative.
- Controls: no `nosnippet`/`max-snippet`/`data-nosnippet` in the draft and no schema requirement from the project contract; `llms.txt`, FAQPage schema, and AI-specific schema are not required and are correctly absent. Extraction risk: none material. Measurement of citation/AI visibility is explicitly out of scope of any claim the article makes.
- Nothing in my first name (order-of-magnitude) analysis is being asked of the article; no ranking or citation outcome is promised anywhere in the text.

## Validation evidence

Read-only, on the candidate file; no edits made to it and nothing else written to the repository.

- `node .agents/skills/blog-audit/scripts/analyze-article.mjs plans/260925-1511-loosen-blog-skills/reports/drafts/mcp-la-gi/A.md` → metrics quoted above; review signals limited to placeholder-borne em dashes/exclamations, reproduced as absent in prose after stripping the five `<!-- IMAGE -->` comments.
- `node scripts/terminology.mjs check <candidate>` → lexicon hits use the required forms for MCP, RAG, API, SDK; `model`, `prompt`, `token`, `registry`, `agent` are kept English; `False-friend glosses: (none)`; `Missing English expansions: (none)`. One convention gap on `context window` → m6.
- Link check: 7 internal routes exist and are `draft: false` — `src/content/blog/ai/2026-08-20-memory-trong-ai-agent-context-window.md`, `…2026-08-17-harness-engineering-la-gi.md`, `…2026-08-22-rag-co-du-cho-ai-agent.md`, `…2026-08-26-security-cho-ai-agent.md`, `…2026-08-04-vi-sao-ai-agent-can-platform-thay-vi-prompt.md`, `…2026-08-19-agent-loop-la-gi.md`, `…2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md`. 8 unique external URLs, all primary sources, all fetched successfully on 2026-09-25 (HTTP content returned for each); no competitor links.
- Frontmatter: title 67 ≤ 120, description 154 ≤ 160, `category: AI` matches the `/ai/` route, `lang: vi`, `author: nguyennlt` matches the identity file's byline (`Nguyễn Lê Thái Nguyên`), `draft: true` retained. No unsupported fields.
- Not run, by contract: `pnpm` content check/type/lint/test/build, Playwright, rendered-page/Draft PR verification, visual manifest validator (no manifest exists). A `PASS` here is an editorial judgement only and does not authorize publication.

## Human evidence required

1. Owner decision on `A.md:110`: supply the real try-it experience (which server, on what data, what happened, with limits) or approve deleting the sentence and the `[CẦN NGUYÊN BỔ SUNG]` marker. Nothing in the article depends on it.
2. Confirm at publication that the freshness observation about Vietnamese coverage still holds ("Khi tra cụm từ này hồi 9/2026, năm bài tiếng Việt mình mở ra đọc đều đăng trước tháng 8/2026") — it is scoped to the five pages read on 2026-09-25 in the packet, and it dates itself in the text.
3. Re-check the registry status claim (`chưa có bản chính thức`) on the publish date; it currently rests on the absence of a GA announcement (m3).
4. Owner's call on the two accepted deviations I am not raising as defects: `description` is used as the promise line while the frontmatter has no `ogImage` yet, and `H1=0` (title-only H1) — both match current site convention.

## Learning notes

Ledger for the writing workflow (append to `data/editorial-learnings.jsonl`; the audit does not write it).

- `{"class":"input-gap","skill":"blog-write","section":"editorial-method.md#first-hand-experience","observation":"The publication candidate still carries the site's [CẦN NGUYÊN BỔ SUNG] marker inside body prose on a brief whose first-hand answer was 'không', so the reader meets a drafting token.","fix":"With first-hand 'không', either delete the sentence that announces the missing experience or move the marker to a non-rendered location; the marker should not survive into body text of a publication candidate.","status":"open"}`
- `{"class":"execution-miss","skill":"blog-write","section":"editorial-method.md#research-and-evidence","observation":"Two citations were attached to sentences their page does not support: the tool-description warning pointed at the security best-practices page while the statement lives in the specification, and the registry 'still preview' status pointed at the 2025-09-08 announcement.","fix":"When a paragraph mixes a spec statement with an ecosystem warning, link each sentence to the page that carries it, and cite a current status source for any 'as of now' claim.","status":"open"}`
- `{"class":"model-variance","skill":"blog-write","section":"editorial-method.md#opening","observation":"The callout, the sapo and the first H2 list all enumerated the same three misconceptions within the first 600 words.","fix":"Sapo's second beat should state the price of the wrong picture instead of re-listing the callout's negations.","status":"open"}`

Repeated MINOR (single occurrence each, logged because they share one section and would repeat): the source number was rounded up ("hơn 10.000" vs the source's "10,000") — same `#research-and-evidence` root cause as the citation entries, so it is folded into that entry. `context window` missed its first-use gloss (`#editorial-quality-and-originality`, one occurrence — not logged as a lesson).

## Unresolved questions

1. For `A.md:110`: does the owner have any real server-connection experience to substitute, or should the paragraph be cut? This is the only item that changes the verdict from REVISE to PASS.
2. Does the owner want the "still preview" registry claim kept at all? It is accurate on today's evidence but is the draft's most perishable sentence, and it dates itself only as "tới giờ".
3. Should the version section keep the comparative observation about older Vietnamese articles (five pages read on 2026-09-25) once the post ages, or be re-scoped to the version date alone? No action required now.
