# Independent publication audit — `n8n-hay-zapier` (label A)

Verdict: **REVISE**

Audited artifact: `plans/260925-1511-loosen-blog-skills/reports/drafts/n8n-hay-zapier/A.md` (read-only, 100 lines).
Research packet: `/tmp/loosen-phase5/audit/n8n-hay-zapier-A-research.md`.
Skill set read: `.agents/skills/blog-audit/SKILL.md`, `references/audit-method.md`, `blog-write/references/editorial-method.md`, `project-contract.md`, `vietnamese-punctuation.md`, `learning-loop.md`, site identity `src/content/pages/author-identity.yaml`.
Sources reopened 2026-09-25 (see §Validation evidence).

## Decision summary

The draft is factually solid. Every material number, price, plan limit, licence claim and capability claim I checked reproduced against the vendor's own page, and the two avoidable traps the SERP is full of (the stale "400 vs 7,000 integrations" figure and the loose "n8n is open source" label) are both handled correctly. Voice, address pair, funnel stage and depth fit the confirmed brief; no first-hand experience is invented; the missing-evidence marker is used where a lived number would be needed; nothing is attributed to a product relationship the identity file does not record.

One issue is material enough to hold publication: the data-and-maintenance section presents compliance attestations on the Zapier side only, while n8n Cloud holds the same class of attestations, so a comparison reader can walk away thinking compliance separates the two platforms when (Cloud vs Cloud) it does not. That is one clause to fix, but on a MOFU comparison it goes to the decision premise, so the verdict is REVISE rather than PASS.

Findings: **0 BLOCKER, 1 MAJOR, 9 MINOR.** No Trust break, no hard-rule break.

## Brief and applicability

| Field | Confirmed / recorded | Observed in the draft |
|---|---|---|
| Audience | non-tech user, beginner (`defaultAudience`) | held; every criterion is explained without stack knowledge; no SDK/canvas internals |
| Voice + xưng hô | `mình` / `bạn`, manner dễ hiểu – chân thành – mộc mạc – giản dị – hài hước | held: writer `mình` ×12, reader `bạn` ×52, no `tôi`/`các bạn`, no profile paste, no company theater |
| Funnel | MOFU comparison, commercial goal không | held: criteria-and-trade-off article, no CTA, no affiliate link, no pricing push |
| First-hand | không | held; no lived scene, test, screenshot or client outcome; marker used instead (L50) |
| Running example | not required for this brief | none smuggled in; the four-step worked example is labelled minh họa (L46) and stays inside one consistent scene |
| Topic risk | thường (prices/limits are freshness-sensitive) | acceptable: all volatile figures carry the read date (L42) and primary links |
| AEO | HIGH — comparison with direct answers and explicit criteria | confirmed by inspection, see §AEO/GEO |
| GEO | HIGH — evidence-led decision content with claim-sized passages | confirmed by inspection |
| Voice rules (identity) | one metaphor or contrast per article + a scope sentence; close with 1–2 live internal reads | held: "cái đồng hồ đếm tiền" + "hình để hiểu quan hệ, không phải công thức…" (L19); close links 1 live post (L100) |

Depth/jargon check: the specialist material on both vendor pages (node canvas, LangChain categories, RBAC, SCIM, BYOK) is either dropped or explained in plain words, matching the change the research packet recorded from the developer-register SERP to the confirmed beginner audience.

## Clarity: retell chain, concepts without a picture

**Retell (written from the article alone — the chain holds):**

1. Zapier is a running service; n8n is software you either install yourself or rent as n8n Cloud (L23–29).
2. The two bills are counted differently: Zapier counts each completed step (task), n8n counts one run of the whole workflow (execution), so the same job produces different numbers (L15–17, L35–40, L46–50).
3. The cheaper-by-formula option can still be the wrong one if building it is too hard: Zapier is form-filling, n8n asks you to understand how data moves between nodes (L52–58).
4. Neither helps if your apps are missing: 9,000+ catalogued apps on Zapier, 2,274 on n8n, with n8n able to call any API by hand (L60–68).
5. AI exists on both sides, is packaged differently, and costs more than an ordinary step (L70–78).
6. Ownership is the last axis: Zapier holds the data and does the updating; n8n lets you choose, and self-hosting moves maintenance onto you (L80–88).
7. Decide in a fixed order: server appetite → run volume → catalogue coverage (L90–98).

**Concepts with a picture.** Billing unit → "cái đồng hồ đếm tiền" plus a recomputable example (4 steps × 1,000 runs = ~4,000 tasks vs 1,000 executions). Trigger → "một sự kiện kích hoạt (trigger) rồi một chuỗi bước chạy tiếp theo sau" (L15). Node / data flow → "dữ liệu chảy qua các node trong một khung vẽ", with the difficulty placed on knowing where the data is, not on syntax (L56). Licence problem → plain words, "không phải giấy phép mã nguồn mở tiêu chuẩn" (L27). The worked example is honestly scoped as illustration, not a quote: "Đây là phép tính minh họa, không phải báo giá" (L48).

**Concepts without a picture:** `poll` (L37, inside the billing table, unexplained — m-1) and `Zap` (L13, first body element, never paired with "workflow" — m-2). Everything else a beginner meets in this draft either carries a scene or is dropped.

## Structural metrics and before/after delta

No prior version was supplied or found, so this is a first-pass audit; there is no before/after delta to compute.

| Metric | Observed |
|---|---|
| Words | 2,141 (target ~2,000; +7% — immaterial, no trimming needed) |
| Paragraphs | 31, longest 111 words |
| Headings | body H1 = 0 (site template renders the frontmatter title as H1 — verified against live posts), H2 = 7, H3 = 0, no skipped level |
| Callout / sapo | `Trả lời nhanh` is the first body element, 4 sentences, no heading; sapo = 3 paragraphs (analyzer's "4" and "invitation close: missing" are artifacts of the image placeholder block, see out-of-scope) |
| Last H2 | `Chốt: chọn theo tiêu chí nào?` — MOFU close (criterion order), followed by a live internal read. No FAQ H2; not required for this genre |
| Table / list | 1 comparison table, 6 rows, 4 rows of parallel fields; 1 list, 3 parallel criteria |
| Links | internal 2 / external 20 instances (11 distinct destinations) |
| Title / description | 59 / 143 characters (limits 120 / 160) |
| Dash, quote, list punctuation | em dash ×4 and `!` ×4 — **all inside `<!-- IMAGE: … -->` placeholders**, zero in prose; 1 quoted span (`"rẻ nhất"`, licensed as a distanced term); list markers `- ` with capitalised starts; `, thì` / `, và` / `. Và` = 0; no prose semicolon, no em dash, no bullet characters |
| Terminology | `terminology.mjs check` — 0 false-friend glosses, 0 repeated gloss pairs, 0 missing English expansions; keep-English terms carry their licensed first-use shape (`API`, `HTTP`, `MCP`, `SSO`, `tự host (self-hosted)`) |

Out of scope and therefore not findings: the 4 em dashes, the 4 exclamation marks, and the "sapo = 4 paragraphs / invitation close missing" signal are produced solely by the mandated `<!-- IMAGE: … -->` placeholders being parsed as prose; the image count of 0 and the absent manifest are intentional in this phase; frontmatter `draft: true`, route/PR/render validation, and the route collision with a live post are excluded by the audit contract.

## Findings ordered by severity

### MAJOR

**MAJOR-1 — The data/ownership section shows the compliance axis on one side only.**
- Location: `## Ai giữ dữ liệu và ai phải cập nhật?` (L80), Zapier paragraph L82, n8n paragraph L86.
- Evidence: L82 tells the reader "Zapier nói hạ tầng của họ đạt SOC 2 Type II, SOC 3, tuân thủ GDPR và CCPA trên mọi gói", cited to Zapier. The n8n paragraph (L86) then names n8n Cloud's Frankfurt location and the self-host duty list, but never states that n8n Cloud carries its own **SOC 2 Type 2, SOC 3 and GDPR**. That counterpart fact is on n8n's own Trust Center (compliance: GDPR, SOC 2 Type 2, SOC 3 — https://trust.n8n.io/) and on n8n's security page (https://n8n.io/security/), and even Zapier's own comparison page states it: "n8n Cloud carries its own SOC 2 Type 2, SOC 3, and GDPR certification, but that doesn't extend to a self-hosted instance" (https://zapier.com/compare/zapier-vs-n8n, reopened 2026-09-25).
- Impact: the section pairs *Zapier's certifications* with *n8n's responsibilities*. A beginner choosing on "who holds my data and my credentials" reads attestation versus chores and concludes Zapier is the more compliant platform, which is not true for Cloud-versus-Cloud. Nothing in the paragraph is false; the imbalance is what misleads, and it lands on one of the six criteria the close asks the reader to decide with (L94–96).
- Action: in the n8n paragraph add one clause naming n8n Cloud's own attestations next to the Frankfurt location ("n8n Cloud cũng có SOC 2 Type 2, SOC 3 và GDPR cho phần hạ tầng của họ", sourced to the n8n Trust Center), and keep the existing, correct scoping that these do not extend to a self-hosted instance. Acceptable alternative if the owner wants this section to stay purely about custody and maintenance: drop the certification sentence on the Zapier side as well, so neither platform is scored on an axis the section does not actually compare.

### MINOR

- **m-1 — `poll` is used without a gloss, inside the money row of the table.** L37: "trigger và phần poll dữ liệu không tính". `poll` is a false-friend-free but unexplained technical verb for a non-tech beginner, and it sits in the row that carries the article's core mechanism. Impact: a reader stalls on the exception clause that explains why triggers are free. Action: "trigger và việc tự kiểm tra dữ liệu mới (poll) không tính", or drop the clause — "trigger không tính" carries the reader's need.
- **m-2 — `Zap` appears unglossed in the first body element.** L13: "bản miễn phí cho 100 task một tháng nhưng Zap chỉ được hai bước"; also L38 ("Zap tối đa hai bước") and L76 ("AI by Zapier cho bước AI trong Zap"). The article works in "workflow" everywhere else, so the reader must infer that a Zap is that workflow. Impact: the answer block's own condition is half-readable for the confirmed beginner audience. Action: pair it once at first use in the callout, "Zap (một workflow trong Zapier) chỉ được hai bước", then keep the short form.
- **m-3 — The sapo shows the picture and the contract but never makes the cost of the wrong picture concrete.** L15–19: paragraph 1 gives the two clocks, paragraph 2 the worked example, paragraph 3 the scope sentence and the invitation. The "giá của sự nhầm" job (compare two sticker prices → commit → discover a step limit or a server job afterwards) stays implicit. Impact: the sapo still reads fine, so this is polish, but the belief flip the packet recorded is only half delivered. Action: one clause in paragraph 2 or 3 naming the visible failure ("nhìn hai con số 19,99 và 20 rồi chốt là cách dễ trả tiền hai lần nhất").
- **m-4 — Two section joints have no connecting sentence.** L58 → L60 (difficulty → catalogue coverage) and L68 → L70 (catalogue → AI) jump straight from a closing thought to the next question. The chain works because a comparison may run parallel criteria, and the swap test is not decisive here, but the two joints read as list items rather than as the next question. Impact: scanning is unaffected; the narrative chain is slightly weaker than the other four joints (L29, L50, L78, L88 do carry the turn). Action: one consequence sentence at each joint, in the shape used at L29.
- **m-5 — The app-count comparison does not say the two counts are built differently.** L64 vs L66/L39–40 juxtapose Zapier's "hơn 9.000 app" with n8n's "2.274 kết nối". n8n's catalogue number counts integration *nodes*, including core nodes and trigger variants — the same page lists `HTTP Request`, `Webhook`, `Send Email`, `Spreadsheet File` and `AI Agent` under the Core Nodes filter (https://n8n.io/integrations/, read 2026-09-25), so it is not a like-for-like app count. Impact: a careful reader over-reads a 4× gap that is partly a counting-method difference; the draft's own "đừng dừng ở đó" pivot softens but does not correct it. Action: add the unit to each figure ("9.000+ app" vs "2.274 node, gồm cả node lõi và node trigger").
- **m-6 — "n8n cũng không bắt bạn viết code" is generous and is the article's own difficulty verdict.** L56. n8n ships Code steps (JS/Python) and expression-based data mapping as normal building blocks — listed as first-class features on n8n's own pricing page ("Code steps in workflows (JS/Python)", "Custom API requests") — and Zapier's comparison characterises n8n as requiring "JavaScript expressions or code nodes" for many common actions. The claim is not false (a simple workflow needs no code), but it understates the wall for the audience the section is written for. Action: qualify with the shape "phần lớn thời gian bạn làm việc với node, nhưng khi dữ liệu lệch bạn sẽ phải viết biểu thức hoặc một bước code nhỏ", keeping the existing, correct point that the harder part is knowing where the data went.
- **m-7 — Repeated non-descriptive external anchors.** Six instances of `[Zapier](…)` point at two different destinations (`zapier.com/pricing` ×3, `zapier.com/blog/n8n-vs-zapier/` ×3) and five instances of `[n8n](…)` point at two (`n8n.io/pricing/` ×4, `n8n.io/integrations/` ×2). Impact: a reader cannot tell which page an anchor opens, and the source list at L42 is the only place that disambiguates them. Action: keep the specific anchors already present ("trang giá Zapier", "bảng giá theo loại bước", "danh mục kết nối của n8n") and reuse them for the repeats.
- **m-8 — The Zapier citation URL is a redirect, not the canonical page.** Every `[Zapier](https://zapier.com/blog/n8n-vs-zapier/)` instance 200s only after a redirect to `https://zapier.com/compare/zapier-vs-n8n` (checked 2026-09-25; final URL differs from the cited URL). Content matches the claims, so nothing is misattributed. Action: cite the canonical `https://zapier.com/compare/zapier-vs-n8n` at all three instances.
- **m-9 — The internal missing-evidence marker would be reader-visible if the draft shipped as-is.** L50 ends with the literal `[CẦN NGUYÊN BỔ SUNG]`, and no live post in `src/content/blog/` contains that string (`grep -rln 'CẦN NGUYÊN BỔ SUNG' src/content/blog/` → no match), so it is a draft-time marker, not house style. Using it is correct per the project contract, and it is the honest place to stop rather than invent a number. Action: before the article goes public the owner supplies the number (or the sentence is rewritten and the marker deleted); see §Human evidence required. Not a writing defect — a publication-readiness item.

## Claim audit ledger

Every row was reopened on its cited source on 2026-09-25. `verified` means the source states the same subject, scope and figure; no row needed correction or removal.

| # | Claim in the draft (location) | Source reopened | Status / observed value |
|---|---|---|---|
| 1 | Zapier free: 100 tasks/month, Zap limited to two steps (L13, L38) | zapier.com/pricing | verified — Free: "100 tasks/mo", "two-step Zap workflows" |
| 2 | Zapier Pro: $19.99/month annual for 750 tasks, $29.99 monthly (L17, L39) | zapier.com/pricing | verified — tier table row 750: $19.99 / $29.99 |
| 3 | Zapier 5,000-task tier: $89 annual, $133.50 monthly (L46) | zapier.com/pricing | verified — row 5,000: $89.00 / $133.50 |
| 4 | task = one successfully completed step; triggers and polling do not count (L37) | zapier.com/pricing | verified — "What does not count: triggers, polling for new data, and Zapier built-in data tools" |
| 5 | Built-in tools (Formatter, Filter) cost no tasks; AI and Code steps can cost more than one task per run (L48) | zapier.com/pricing + /pricing/rates | verified — built-ins 0 tasks; Code runtime rounded up to 30s blocks, 1 task each; AI priced by model tier (Advanced 3, Premium 5 tasks) |
| 6 | One Zapier MCP call = 2 tasks (L76) | zapier.com/pricing/rates | verified — "Tool calls … 2 tasks per call" |
| 7 | Zapier: 9,000+ apps, managed for you, updated when the other API changes; no self-host route (L25, L64, L82) | zapier.com/compare/zapier-vs-n8n | verified as Zapier's own claim — "9,000+ apps, officially governed by Zapier; API changes are handled automatically"; "Fully managed cloud infrastructure; no servers" |
| 8 | Zapier states SOC 2 Type II, SOC 3, GDPR, CCPA on every plan; SSO + audit log from Team (L82) | zapier.com/compare/zapier-vs-n8n + zapier.com/pricing | verified as Zapier's own claim; the draft's "trên mọi gói" matches Zapier's "on every plan", and SAML SSO/audit log are Team-and-above |
| 9 | n8n Cloud Starter: €20/month billed annually for 2,500 executions (L48, L39) | n8n.io/pricing | verified — "20€ /mo, billed annually · 2.5K workflow executions"; page shows "Monthly · Annually (Save 17%)" |
| 10 | n8n Cloud Pro 5,700–13,700 AI credits, Starter 2,300; self-hosted BYOK with no credit limit (L72) | n8n.io/pricing FAQ | verified — "2,300 on Starter and 5,700 or 13,700 on Pro, depending on your plan size"; "You bring your own key (BYOK), so no credit limits apply" |
| 11 | An execution = one run of the whole workflow, regardless of step count (L37) | n8n.io/pricing FAQ | verified — "An execution is a single run of your entire workflow" |
| 12 | n8n lists 2,274 connections (L39–40, L66) | n8n.io/integrations | verified at audit time — catalogue counter reads "2274 integrations" |
| 13 | Self-hosted Community is free; installation needs npm/Docker/a server; hosting and maintenance are the operator's responsibility (L50, L56) | docs.n8n.io/choose-how-to-use-n8n | verified — "Installation: Requires setup (npm, Docker, or server)"; "Hosting: You must provide and manage infrastructure"; "Maintenance: Your responsibility"; "Don't have technical expertise → n8n Cloud" |
| 14 | n8n Cloud data is stored in Frankfurt, Germany (L86) | n8n.io/pricing FAQ | verified — "data is stored within the EU, on servers located in Frankfurt, Germany" |
| 15 | n8n's AI node groups include AI Agent, Language Models, Vector Stores, MCP, Rerankers (L72) | n8n.io/integrations category tree | verified — Agents, Chains, Document Loaders, Embeddings, Language Models, Memory, Output Parsers, Retrievers, Text Splitters, Tools, Vector Stores, Model Context Protocol, Rerankers |
| 16 | n8n source is public but under the Sustainable Use License, not a standard open-source licence; `.ee` files need an Enterprise licence (L27) | github.com/n8n-io/n8n/blob/master/LICENSE.md | verified — "Sustainable Use License"; ".ee." files "are NOT licensed under the Sustainable Use License" and require an Enterprise License |
| 17 | Self-hosting hands you SSL, security policies, audits, SSO, node blocking (L86) | docs.n8n.io/hosting/securing/overview/ (now /deploy/host-n8n/configure-n8n/security) | verified — manage security policies, run security audits, set up SSL, configure SSO, block specific nodes. "cập nhật phiên bản" in the same list is sourced from the deployment/maintenance responsibility doc (claim 13), not from this page — correct in substance |
| 18 | Zapier packages AI as separate products: AI by Zapier, Agents, Chatbots, Canvas, MCP (L76) | zapier.com/pricing | verified — the AI products table lists exactly those five |
| 19 | A fixed chain of steps with a model in it is still a workflow; only self-chosen steps make an agent (L78) | site's own live post /ai/ai-agent-khac-chatbot-o-diem-nao | verified — live post (`draft: false`), same boundary |
| 20 | Worked arithmetic: 4 action steps × 1,000 runs ≈ 4,000 Zapier tasks → 5,000-task tier at $89; same job = 1,000 n8n executions → Starter | recomputed from claims 3, 4, 5, 9, 11 | verified — 4 × 1,000 = 4,000 crosses the 2,000 tier and lands on 5,000; 1,000 < 2,500 lands on Starter. The draft's own caveats (built-in steps cost nothing; AI/Code cost more; illustration not a quote) are correct |
| 21 | Currency caveat: Zapier quotes USD, n8n EUR, do not compare without converting (L50) | the two price pages | verified — USD vs EUR as stated |
| 22 | Internal links resolve to live, non-draft posts on this site (L78, L100) | repo + route shape | verified — `src/content/blog/ai/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md` and `.../2026-08-26-security-cho-ai-agent.md`, both `draft: false`, both served at `/ai/<slug>` |

Nuance gaps found while checking (both recorded as findings, neither a false statement): the missing n8n Cloud attestation (MAJOR-1) and the non-like-for-like app counts (m-5). The draft correctly avoids the two conflict cases the packet flagged — it does not repeat "1000+ integrations" and does not carry the derived "80–90% cheaper" claim.

## AEO/GEO and discovery audit

**AEO — HIGH** (comparison/decision intent, direct answers, explicit criteria; equivalent to the packet's classification, independently confirmed). Each material reader question has one owning section and a direct answer near its start:

| Reader question | Owning section | Answer-first? |
|---|---|---|
| What is the difference in kind? | L23 | yes — service vs software in the first sentence |
| How is the money counted? | L31 | yes — "chữ miễn phí ở đây không giống nhau", then the table |
| Can I build this without code? | L52 | yes — Zapier's form flow, then the Free-plan trap |
| Are my apps supported? | L60 | yes — "kiểm tra trước khi trả đồng nào", then both counts and the API fallback |
| What does AI cost / what does each offer? | L70 | yes — "Cả hai đều đã có phần AI, chỉ khác cách đóng gói" |
| Who holds the data and who maintains it? | L80 | yes — "Với Zapier, câu trả lời ngắn gọn: Zapier", then n8n's two paths |
| Which criterion decides? | L90 | yes — three ordered questions |

Answers keep subject, scope and conditions ("nếu cả bốn bước đều là hành động thật", "phép tính minh họa, không phải báo giá", the USD/EUR warning), entities are unambiguous, and no passage was reshaped into snippet bait. FAQ absence is correct here: this is a MOFU comparison whose leftover questions ("n8n có miễn phí không", "Zapier có self-host được không") are already answered in L37–40 and L82–86, so an FAQ would restate the body. No special or FAQPage schema is required and none is claimed.

**GEO — HIGH** (evidence-led decision content; equivalent to the packet's classification). Claim-sized passages exist and carry primary sources next to the consequential claims (vendor pricing pages, n8n docs, GitHub LICENSE.md). Fact, analysis and illustration are visibly separated: vendor claims are attributed ("Zapier tự mô tả mình là…", "Zapier nói…"), the one inference is labelled "Đây là phân tích của mình, không phải số liệu đo được" (L58), and the illustration is labelled (L48). Volatile figures carry a read date (L42: "số liệu đọc ngày 25/09/2026") without artificial freshness. Extraction of any single paragraph would preserve its qualifier — except the compliance paragraph, which is MAJOR-1.

**Discovery and indexing:** not auditable at this stage and excluded by the audit contract — the draft lives outside `src/content/blog/`, carries `draft: true`, and has no route, canonical, sitemap entry or rendered page yet (Draft PR, rendered page and repo validation are out of scope). No crawler-control or snippet-control conflict is observable in the artifact. Note for the writing workflow, not a finding: this site has no live post about automation tools, so the reverse-link obligation falls on the two AI-cluster posts already linked; that obligation is out of scope here.

## Validation evidence

Commands run from `/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills` on 2026-09-25:

```text
node .agents/skills/blog-audit/scripts/analyze-article.mjs plans/.../n8n-hay-zapier/A.md
  Words: 2141 | Paragraphs: 31 (longest 111) | H1=0 H2=7 H3=0
  Images: 0 (density min 4, target 4; 4 placeholders in source)
  Links: internal=2, external=20 | Table rows: 6 | List items: 3
  Dash: em=4 (all inside IMAGE placeholders), en=0 | Quotes: spans=1, unpaired=false, mixed styles=false
  List markers: hyphen=3, typographic=0, lowercase start=0 | Sentence: , thì=0, , và=0, . Và=0, semicolon=0 in prose
  Terminology: false-friend glosses=0, repeated gloss pairs=0
  Voice: writer=mình (12), reader=bạn (52), company theater=0, brand CTA=0, unglossed initialisms=0
  Opening: quick summary present; sapo paragraphs=4*; sapo invitation close=missing*  (*placeholder artifact, out of scope)
  Last H2: Chốt: chọn theo tiêu chí nào? | FAQ H2: none | Title 59 | Description 143

node scripts/terminology.mjs check plans/.../n8n-hay-zapier/A.md
  keep-English hits all licensed; API/HTTP/MCP/SSO carry first-use expansions; tự host = vietnamese-working
  False-friend glosses: none. Missing English expansions: none.

Frontmatter vs src/lib/content-schema.ts: title 59 ≤ 120, description 143 ≤ 160, category AI ∈ enum,
  tags string[], draft boolean, featured boolean, author string, lang 'vi' ∈ enum, pubDatetime ISO-parsable.
  No unsupported field. ogImage optional and absent (visuals out of scope).

grep -o '\[[^]]*\](http[^)]*)' <draft> | sort | uniq -c   → anchor/destination inventory used for m-7
curl -sIL status checks: zapier.com/pricing 200 · zapier.com/pricing/rates 200 ·
  zapier.com/blog/n8n-vs-zapier/ 200 → final https://zapier.com/compare/zapier-vs-n8n ·
  n8n.io/pricing 200 · n8n.io/integrations 200 · docs.n8n.io/choose-how-to-use-n8n 200 ·
  docs.n8n.io/hosting/securing/overview/ 200 (redirects to /deploy/host-n8n/configure-n8n/security) ·
  github.com/n8n-io/n8n/blob/master/LICENSE.md 200
Internal link targets: src/content/blog/ai/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md,
  src/content/blog/ai/2026-08-26-security-cho-ai-agent.md — both exist, both draft: false
grep -rln 'CẦN NGUYÊN BỔ SUNG' src/content/blog/ → no match (marker is draft-only, m-9)
```

Sources reopened during this audit: zapier.com/pricing and /pricing/rates, zapier.com/blog/n8n-vs-zapier (→ /compare/zapier-vs-n8n), n8n.io/pricing, n8n.io/integrations, docs.n8n.io/choose-how-to-use-n8n, docs.n8n.io/hosting/securing/overview, github.com/n8n-io/n8n LICENSE.md, n8n.io/security, trust.n8n.io.

## Human evidence required

One item, and it is the writer's own marker, not a defect:

1. **How much operating time self-hosting actually costs** (L50, `[CẦN NGUYÊN BỔ SUNG]`). The brief recorded first-hand `không`, so no number may be invented; the article correctly stops and marks the gap. The owner either supplies a real figure (even a coarse one, with its condition: "khoảng X buổi tối mỗi tháng cho một instance nhỏ") or approves rewriting that sentence into a plainly unsourced caution and deleting the marker. The literal marker must not reach the public page (m-9).
2. **Publication approval.** `draft: true` is still present, which is correct until this audit returns PASS; after the MAJOR-1 fix, the article needs the owner's read and the owner's merge decision. The audit neither merges nor deploys.

No other claim in the draft needs human evidence: every remaining material statement is backed by a primary vendor page reopened today.

## Learning notes

For the writing workflow to append to the site's learning log (this audit stays read-only):

| Finding | Proposed class | Skill / section that caused or allowed it | Observation → proposed fix |
|---|---|---|---|
| MAJOR-1 (compliance axis one-sided) | `input-gap` | `blog-write` → `editorial-method.md#research-and-evidence` (claim→source map); visible in `blog-audit` §5/§11 | The claim map recorded Zapier's certifications but never the counterpart attestation for n8n Cloud, so a MOFU comparison ended up scoring one side on an axis where both are equal. Fix: when a comparison section names a vendor's attestation, certification, SLA or compliance claim, the map must carry the same class of fact for the other side or state that it does not exist. |
| m-1, m-2 (vendor nouns/units `Zap`, `poll` unglossed at first use, both in answer surfaces) | `skill-gap` | `blog-write` → `editorial-method.md#clarity-tests` + `vietnamese-terminology.md` | The gloss rule reads as applying to "specialist terms"; vendor coinages and vendor-defined units slipped through as if exempt, and both landed in the callout and the billing table — the two places a beginner reads first. Fix: add one line saying vendor product nouns and vendor billing units count as specialist terms for a beginner audience and take a first-use gloss like any other. |
| m-5 (9,000+ apps vs 2,274 nodes presented as the same unit) | `skill-gap` | `blog-write` → `editorial-method.md#research-and-evidence` (evidence hierarchy: confirm scope of a quoted figure) | Two vendor counters were quoted side by side without their units; n8n's number counts nodes including core and trigger nodes. Fix: one line requiring a figure taken from a vendor catalogue to carry the vendor's counting unit when it is compared to another vendor's figure. |
| m-4 (two H2 joints without a consequence sentence) | `execution-miss` | `blog-write` → `editorial-method.md#structure` (H2 joints) | The outline recorded a joint line for every H2 pair, and four of the six joints carried the turn in the prose; two did not. Watch for recurrence on parallel-criteria comparisons rather than changing the rule. |

Repeated MINORs across this article (both logged above): unglossed vendor nouns/units (2 instances), and the two weak joints. `model-variance` is not claimed for any finding.

## Unresolved questions

None. The MAJOR-1 fix is a one-clause addition the writer can source from a primary page already reopened, with a stated alternative (drop the Zapier-side attestation sentence); no owner decision is required to choose between the two beyond normal review.
