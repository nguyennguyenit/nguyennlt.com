# Research packet — `n8n-hay-zapier` (OLD skill arm)

Skill root: `/Users/plateau/Project/nguyennlt.com` (clean `main` @ `15522fd`, = `origin/main`).
Skill followed: `.agents/skills/blog-write/SKILL.md` + `references/` from **that** root only.
Research date: **2026-09-25**. Locale: **vi-VN** (searches from a Vietnamese-user perspective).
Repo scripts run with cwd = `/Users/plateau/Project/nguyennlt.com`.

---

## 1. Checkpoint 1 — Brief card (skill step 1)

Site identity file: `src/content/pages/author-identity.yaml` — exists, all required fields present (writer `mình`, reader `bạn`, manner recorded, `defaultAudience` recorded, relationships recorded). No stop required.

Handoff shown here in the shape `editorial-method.md :: Handoff (one stop)` prescribes, with the owner's pre-answers filled in:

> Đề xuất độc giả: non-tech user / beginner (`defaultAudience` trong identity file). Lý do từ nội dung: so sánh hai công cụ tự động hóa cho người chưa từng dựng automation; câu hỏi mở đầu là "chọn cái nào", không phải "cấu hình ra sao".
> Đề xuất giọng: dễ hiểu, chân thành, mộc mạc, giản dị, hài hước (manner trong identity file). Không lệch default.
> Xưng hô: `mình` / `bạn` (voice trong identity file).
> Đề xuất mục đích bài: MOFU — giữa phễu, đang cân nhắc. Lý do: "n8n hay Zapier" là so sánh, có tiêu chí và trade-off. BOFU ở đây là giúp bạn quyết, không phải bài bán; mục tiêu thương mại = không.
> Trải nghiệm thật: không.
> Model viết bài: model đang chạy (primary agent tự viết từ packet), không gọi CLI/model ngoài.
> Bạn chốt giúp: giữ (owner đã trả lời `ok` cho đúng các mục trên).

Brief fields recorded:

| Field | Value |
|---|---|
| Seed keyword | `n8n hay Zapier` |
| Supporting queries | `n8n vs Zapier`, `n8n hay Zapier nên chọn cái nào`, `n8n có miễn phí không`, `zapier tính tiền theo task là gì`, `n8n có khó dùng không`, `zapier có self-host được không` |
| Language / category / route | `vi` / `AI` / `/ai/n8n-hay-zapier` |
| Desired depth | MOFU comparison, beginner depth, ~2.000 chữ |
| First-hand evidence available | none (owner: không) → sources + analysis; missing-evidence marker used where a lived-cost claim would be needed |
| Topic risk | thường, not YMYL. But pricing, plan limits and AI billing are freshness-sensitive → reopened on the vendors' own pages on 2026-09-25 |
| AEO applicability | `HIGH` — comparison/decision content with direct answers and explicit criteria |
| GEO applicability | `HIGH` — evidence-led decision content, claim-sized passages, primary sources beside consequential claims |
| Intended human outcome | reader can answer the three decision criteria and open the right pricing page for their own numbers |

**Running-example decision (brief said "skill decides").** The OLD skill only proposes a running example when the piece is a terminology-heavy "là gì" of a system, architecture or mechanism. A two-product MOFU comparison is not that piece: its spine is decision criteria, and the criteria (billing unit, operating effort, catalogue coverage, AI billing, data ownership) do not share one scene. So no through-line was created, and none was smuggled in. For transparency, the proposal that would have gone into the handoff if the piece had been a mechanism explainer: *một shop online muốn tự động xác nhận đơn mới qua Zalo và ghi vào Google Sheet* — **proposal recorded, not used**.

---

## 2. SERP research (skill step 2)

Queries run 2026-09-25 (vi-VN): `n8n hay Zapier nên dùng cái nào`, `n8n vs Zapier comparison 2026`, `"n8n" "Zapier" so sánh tự động hóa tiếng Việt`, `"n8n hay Zapier"`.

Access limitations, stated so the sample is honest: **vietnix.vn/n8n-vs-zapier/** returned a redirect loop/empty body (307) on every attempt; **datacamp.com/blog/n8n-vs-zapier** and **cybernews.com/ai-tools/n8n-vs-zapier** returned 403 (Cloudflare interstitial); **hatchworks.com** returned a Cloudflare block page. Snippets only for those, so they are excluded from the inspected matrix and replaced by the next accessible organic pages (founding.dev, digidop, 1988media.vn, mecode.pro). Not an objective universal ranking.

### 10-page matrix (inspected pages)

| # | Page | Intent/format | Coverage and evidence | Useful strength | Gap/opportunity |
|---|---|---|---|---|---|
| 1 | [zapier.com/blog/n8n-vs-zapier](https://zapier.com/blog/n8n-vs-zapier/) | Vendor comparison page | Vendor's own framing: managed cloud vs self-hosted, 9.000+ apps vs ~2.000, SOC 2 Type II/SOC 3/GDPR/CCPA, ease of use, AI | Primary for Zapier's own claims; states plainly that Zapier has no self-host route | Written by an interested party; no worked cost scenario; no Vietnamese context |
| 2 | [n8n.io/vs/zapier](https://n8n.io/vs/zapier/) | Vendor comparison page | n8n's own feature-by-feature table: execution vs task pricing, unlimited users on all plans, 1.000+ pre-built integrations, custom nodes | Primary for n8n's positioning; exposes the execution-vs-task claim | Same interest problem; "1000+" conflicts with n8n's live integrations count |
| 3 | [digidop.com/blog/n8n-vs-make-vs-zapier](https://www.digidop.com/blog/n8n-vs-make-vs-zapier) | Three-way comparison, agency blog | Deep-dives per platform, pricing models, integration battle, learning curve, AI hierarchy, use-case picks | Structured criteria; names the AI positioning shift | Three tools at once dilutes each; no verification of vendor numbers; no VN payment/currency angle |
| 4 | [founding.dev/blog/n8n-vs-zapier](https://founding.dev/blog/n8n-vs-zapier) | Long comparison | What each is, pricing breakdown, first-workflow ease, connectors, advanced logic, reliability, FAQ | Full coverage of the criteria set; readable | Numbers not dated; no worked arithmetic a reader can copy |
| 5 | [viblo.asia — Make, Zapier hay n8n](https://viblo.asia/p/make-zapier-hay-n8n-ban-nen-dat-cuoc-vao-cong-cu-tu-dong-hoa-nao-XRJ8ReQdVGq) | VN developer-blog comparison | Three tools, "when to use which", pricing commentary, security/compliance | Vietnamese; frames the choice as use-case-first | Developer register; thin on beginner criteria; no primary citations |
| 6 | [gafaba.com — AI Automation: Zapier, Make và n8n](https://gafaba.com/ai-automation-so-sanh-zapier-make-va-n8n/) | VN marketing-blog comparison | Definitions, three tools, criteria table (UI, integrations, customisation, error handling, target user), price section, recommendation | Vietnamese marketing-reader framing; has a criteria list | Dated subsections; secondary claims; heavy internal-link furniture |
| 7 | [autoflowvn.net/blog/n8n-vs-zapier](https://autoflowvn.net/blog/n8n-vs-zapier) | VN SME comparison (agency) | "Cost you're paying Zapier", cost analysis with price tables, scenario for a Shopee shop at 1.000 orders/day, VN tool support, when to pick each, decision matrix | Closest to a Vietnamese SME's decision; tries a real scenario | Pricing tables undated; decision matrix buried at the end; leans n8n |
| 8 | [sheet.com.vn — Zapier vs Make vs n8n](https://sheet.com.vn/blog/zapier-vs-make-vs-n8n-so-sanh-automation-2026) | VN agency comparison | Three tools, pros/cons each, summary table, "what to pick for VN SMEs", FAQ | Vietnamese; explicit "choose X if" blocks | Title year drifts (2027); no primary sources; FAQ shape for SEO |
| 9 | [1988media.vn — 5 lý do bỏ Zapier](https://1988media.vn/n8n-vs-zapier-2026-ly-do-bo-zapier/) | VN sales-flavoured comparison | "Pain of VN SMEs", two-platform explainer, five reasons to leave Zapier, a client case study, comparison table, FAQ, hard CTA | Vietnamese; names the cost pain sharply | Advocacy, not neutral; unattributed case study; CTA-first close |
| 10 | [mecode.pro — So sánh N8N với Zapier và Make](https://mecode.pro/so-sanh-n8n-voi-zapier-va-make-automation-tool-nao-se-chien-thang) | VN comparison | Overview, detailed comparison, a dedicated "self-host problem" section, tool choice, conclusion | One of the few VN pages that owns the self-host cost | Short on numbers; developer register |
| 11 | [hocn8n.ai — Low-code và No-code: n8n vs Zapier vs Make](https://hocn8n.ai/courses/n8n-course/01-gioi-thieu-tu-duy-tu-dong-hoa/02-n8n-la-gi-so-sanh-voi-zapier-make?lesson=so-sanh-n8n-va-make-zappier) | VN course lesson | No-code vs low-code framing, quick table, three "characters" (Zapier = simplicity, Make = balance, n8n = freedom), why they teach n8n | Good beginner framing of the difficulty axis | Course funnel; the choice is pre-decided for the reader |

### Synthesis

- **Primary intent:** compare two automation tools to decide which one to start with. **Secondary intent:** understand why quotes differ so much between the two vendors.
- **Dominant format:** long comparison with a criteria table and a "choose X if" block. Nearly every VN page ends with a recommendation, and several push one tool.
- **Reader job-to-be-done:** pick one tool, pay the right plan, and not discover a wall (step limit, missing app, server work) after committing.
- **Recurring entities/criteria:** pricing model (task vs execution), integrations/app count, ease of use, self-hosting/data control, AI features, security/compliance.
- **Freshness risk:** every number on both sides moves within months; the Zalo/MISA/Vietnamese-tool angle is also version-sensitive.
- **Gaps this site can fill:** (1) a worked cost scenario a reader can recompute with their own run count, using both vendors' own price tables; (2) honest labelling of vendor claims as vendor claims; (3) the real cost of "free" self-hosting, sourced to n8n's own docs; (4) correcting the widely repeated "n8n is open source" claim against n8n's own LICENSE.md; (5) a beginner decision order instead of a verdict.
- **AEO/GEO material questions mapped to owning sections:** *Cách tính tiền khác nhau thế nào?* → H2 "Tiền được đếm thế nào ở mỗi bên?"; *Không biết code thì sao?* → H2 tương ứng; *App tôi dùng có được hỗ trợ?* → H2 "App bạn cần có nằm trong danh mục kết nối không?"; *AI tính phí ra sao?* → H2 "Phần AI thì bên nào làm được gì?"; *Dữ liệu của tôi ở đâu?* → H2 "Ai giữ dữ liệu và ai phải cập nhật?"

### SERP vs confirmed audience

Most of the SERP is written for **slightly technical readers** (developer/builder register: Integromat lineage, node canvas, API nodes) or for **SME owners with an agency in the loop**. The confirmed audience is a **non-tech beginner**. The mismatch is real, so this article deliberately keeps the criteria that matter to a beginner (billing unit, whether you must run a server, whether your apps exist, what AI costs, who holds the data) and drops the mechanism-level material (node internals, LangChain chains, error-handling config). No side-picking was needed from the owner: the confirmed depth is the beginner depth.

---

## 3. Outline + joints map (skill step 3)

Proposed metadata: title `n8n hay Zapier: người mới nên chọn công cụ tự động hóa nào?` (59 chars); slug `n8n-hay-zapier`; description (143 chars); category `AI`; tags `automation, n8n, zapier, workflow, no-code`; `draft: true`; `pubDatetime: 2026-09-25T00:00:00.000Z`.

Opener: `> **Trả lời nhanh:**` (4 sentences, straight answer, no humor) → 3 sapo paragraphs (door = **belief flip**: the wrong picture is that this is a choice about a monthly sticker price) → representative image → first H2. No `##` heading for the lead.

| # | H2 | Joint line (previous answer → this question) |
|---|---|---|
| 1 | `## Vì sao n8n và Zapier không cùng một kiểu sản phẩm?` | Opening → "before comparing prices, what actually differs?" (managed service vs software) |
| 2 | `## Tiền được đếm thế nào ở mỗi bên?` | One is a service, one is software → "so how do I compare what each one charges?" |
| 3 | `## Không biết code thì dựng được tới đâu?` | The cheaper option can still be the wrong one if it is too hard → "can I actually build this myself?" |
| 4 | `## App bạn cần có nằm trong danh mục kết nối không?` | Difficulty is not the only wall → "what if the app I need is not supported?" |
| 5 | `## Phần AI thì bên nào làm được gì?` | Coverage answers the classic case → "and the AI steps I keep hearing about?" |
| 6 | `## Ai giữ dữ liệu và ai phải cập nhật?` | AI steps touch real data and real credentials → "whose data is where, and whom do I call when it breaks?" |
| 7 | `## Chốt: chọn theo tiêu chí nào?` | Last H2 closes the MOFU job: **which criterion to use**, in a fixed order |

- **H2 → H3 bridges:** none needed; no H2 has H3 children, so the bridge is skipped per the skill.
- **Last-H2 close:** MOFU close — a decision order (self-hosting appetite → run volume → catalogue coverage), not a sales CTA, not a restatement of the callout. Ends with the site's own read-more move (identity `voice.rules`) via one internal link.
- **FAQ:** **skipped on purpose.** `Câu hỏi thường gặp` belongs on a "là gì"/terminology/TOFU explainer when leftover questions remain; this is a MOFU comparison whose leftover questions ("is n8n free?", "can I self-host Zapier?") are already answered inside H2 2 and H2 6. Adding an FAQ would repeat the body.
- **Category/funnel/commercial:** AI, MOFU, no commercial goal → no CTA, no affiliate link, no pricing push.
- **Running example:** none (see checkpoint 1).

### VisualBrief objects (initial, for `blog-visuals`; images not generated per phase scope)

Word count of the delivered draft body: **2.141 chữ** → `min = round(2141/600) = 4`, `target = max(4, round(2141/550)) = 4`. Four placeholders are used; none sits inside `Trả lời nhanh`; exactly one sits in the sapo slot.

| ID | Section / placement | Reader need | Role | Ground truth | Prohibited fabrication | Planned alt / caption |
|---|---|---|---|---|---|---|
| `n8n-hay-zapier-overview` | after sapo, before H2 1 | See the whole decision before details | `summarize` | The article's criteria set: who operates it, how billing counts, whether the needed app exists, AI cost, data ownership | No architecture diagram, no vendor logos implying partnership | ALT: bản đồ tiêu chí của bài. CAPTION: một câu nối bốn tiêu chí với câu hỏi chọn công cụ |
| `n8n-hay-zapier-billing-models` | after H2 2 lead-in | See why the two bills diverge on the same job | `compare` | Worked example only: 4 action steps × 1.000 runs = ~4.000 tasks (Zapier) vs 1.000 executions (n8n); both from vendors' own pricing pages | No invented invoice screenshots, no currency conversion claims | ALT: hai cách đếm trên cùng một workflow. CAPTION: cùng một việc, hai con số |
| `n8n-hay-zapier-ai-boundary` | after H2 5 lead-in | Separate "workflow with an AI step" from "agent chooses its own steps" | `explain` | Boundary explained in the site's own live post `/ai/ai-agent-khac-chatbot-o-diem-nao` | No fabricated model outputs, no benchmark numbers | ALT: hai kiểu chạy khác nhau. CAPTION: thêm model vào chuỗi cố định vẫn là workflow |
| `n8n-hay-zapier-ownership-split` | after H2 6 lead-in | See what you own vs what the vendor owns | `compare` | n8n docs deployment/maintenance table (you provide and manage infrastructure, maintenance is your responsibility) + n8n Cloud data in Frankfurt + Zapier has no self-host route | No SLA or compliance claims beyond what each vendor states about itself | ALT: cột việc của bạn và việc của nhà cung cấp. CAPTION: bản miễn phí đổi tiền lấy công |

Style handoff (would be confirmed by `blog-visuals` before generating): three catalog variants `whiteboard-doodle`, `colorful-learning-poster`, `conceptual-metaphor-sketch`; recommendation for this article = **`colorful-learning-poster`** (comparison-heavy, two-column contrasts, beginner audience). Cards/quantities would use `compare` and `two-band` layouts. `[NOT EXECUTED: phase scope forbids calling blog-visuals or generating images]`

---

## 4. Claim → source map

Every material claim, with the source reopened on 2026-09-25.

| # | Claim in the draft | Source (primary unless noted) | Status |
|---|---|---|---|
| 1 | Zapier free plan: 100 tasks/month, two-step Zaps only | [zapier.com/pricing](https://zapier.com/pricing) | verified |
| 2 | Zapier Pro: 750 tasks at $19.99/month billed annually, $29.99 monthly | zapier.com/pricing (task-tier table) | verified |
| 3 | Zapier 5.000-task tier: $89/month annual, $133.50 monthly | zapier.com/pricing (task-tier table) | verified |
| 4 | A task = a successfully completed step; triggers, polling and built-in tools do not count | zapier.com/pricing ("Task usage mechanics") | verified |
| 5 | Zapier MCP tool call = 2 tasks; AI steps priced by model tier; Code step runtime billed per 30s block beyond plan allowance | zapier.com/pricing + [zapier.com/pricing/rates](https://zapier.com/pricing/rates) | verified |
| 6 | Zapier: 9.000+ apps; managed cloud with no self-host route | zapier.com/pricing + zapier.com/blog/n8n-vs-zapier (vendor claim, labelled as Zapier's own wording in the draft) | verified as vendor claim |
| 7 | Zapier states SOC 2 Type II, SOC 3, GDPR, CCPA on every plan; SSO and audit log from Team | zapier.com/blog/n8n-vs-zapier + zapier.com/pricing feature table | verified as vendor claim |
| 8 | n8n Cloud Starter €20/month annual for 2.500 executions; Pro €50/month for 10.000; Business €667/month, self-hosted only, 40.000 executions; monthly billing costs more (page shows "Save 17%") | [n8n.io/pricing](https://n8n.io/pricing/) | verified |
| 9 | An execution = one run of the whole workflow regardless of step count | n8n.io/pricing (FAQ "What are executions…") | verified |
| 10 | n8n lists 2.274 integrations | [n8n.io/integrations](https://n8n.io/integrations/) (live counter, read 2026-09-25) | verified |
| 11 | n8n self-hosted Community edition is free; needs npm/Docker/server; hosting and maintenance are the operator's responsibility; no technical expertise → n8n Cloud | [docs.n8n.io/choose-how-to-use-n8n](https://docs.n8n.io/choose-how-to-use-n8n) | verified |
| 12 | n8n Cloud stores data in Frankfurt, Germany | n8n.io/pricing (FAQ) | verified |
| 13 | n8n Cloud AI Assistant credits: 2.300/month Starter, 5.700–13.700 Pro; self-hosted uses your own key (BYOK) | n8n.io/pricing (FAQ) | verified |
| 14 | n8n ships AI node categories: AI Agent, Language Models, Vector Stores, MCP, Rerankers, etc. | n8n.io/integrations category list | verified |
| 15 | n8n source is under the Sustainable Use License, `.ee` files need an Enterprise License, not a standard open-source licence | [github.com/n8n-io/n8n/blob/master/LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) | verified |
| 16 | Self-hosting hands you the security job list: SSL, security policies, SSO, security audits, blocking nodes | [docs.n8n.io/hosting/securing/overview](https://docs.n8n.io/hosting/securing/overview/) | verified |
| 17 | A fixed chain of steps with a model inside it is still a workflow; only self-chosen steps make it an agent | site's own live post [`/ai/ai-agent-khac-chatbot-o-diem-nao`](https://nguyennlt.com/ai/ai-agent-khac-chatbot-o-diem-nao) | verified (internal, non-draft) |
| 18 | Worked example arithmetic: 4 action steps × 1.000 runs = 4.000 Zapier tasks → 5.000-tier; same job = 1.000 n8n executions → Starter | recomputed in the research step from sources 3, 4, 8, 9 | verified; labelled `minh họa` in the draft, with the free-built-in-steps caveat |

Conflicts found and how they were handled:

- n8n's own comparison page says "1000+ integrations"; n8n's live integrations page says 2.274; Zapier's blog says n8n has "~2,000". The draft uses n8n's live catalogue count (2.274) and Zapier's own 9.000+ claim, both read today, and does not repeat the "1000+" figure.
- Secondary sources (tech-insider, intuz, etc.) reuse "80–90% cheaper" and "400 vs 7,000 integrations". Neither is in the draft: the first is a derived claim that depends entirely on workflow shape, the second is stale. The draft carries the worked example instead.
- The commonly repeated "n8n là mã nguồn mở / open source" is corrected against LICENSE.md (claim 15).

---

## 5. Links

Internal (both validated as live, non-draft posts; route shape `/ai/<slug>`, matching `src/lib/slug.ts` and `astro.config.mjs`):

| Anchor in draft | Destination | Why it advances the reader |
|---|---|---|
| `AI Agent khác chatbot ở điểm nào` | `/ai/ai-agent-khac-chatbot-o-diem-nao` | Answers the workflow-vs-agent boundary the AI section raises |
| `Security cho AI Agent` | `/ai/security-cho-ai-agent` | Next question after someone starts handing real credentials to an automation tool — placed in the last H2, which owns the next internal link, and it satisfies the identity `voice.rules` read-more close |

External: zapier.com/pricing, zapier.com/pricing/rates, zapier.com/blog/n8n-vs-zapier, n8n.io/pricing, n8n.io/integrations, docs.n8n.io/choose-how-to-use-n8n, docs.n8n.io/hosting/securing/overview, github.com/n8n-io/n8n/blob/master/LICENSE.md — all returned HTTP 200 on 2026-09-25.

**Owed reverse links** (phase scope forbids writing inside either repo root, so they are recorded, not applied): `/ai/ai-agent-khac-chatbot-o-diem-nao` should link back to `/ai/n8n-hay-zapier` where it contrasts workflow with an agent, and `/ai/security-cho-ai-agent` should link back where it discusses who holds credentials. Without those, the new page is an inbound orphan.

**Site gap reported:** this site has no live post about automation tools or no-code builders, so the only genuinely relevant internal destinations are the two AI-cluster posts above. No unrelated post was forced into a reverse link.

---

## 6. E-E-A-T evidence map

- **Experience:** none supplied (owner: không). No lived scene, test, screenshot or client outcome was invented. The one place where a first-hand number would change the advice — how many evenings per month self-hosting actually costs — carries the project-contract marker instead: `[CẦN NGUYÊN BỔ SUNG]` in H2 "Tiền được đếm thế nào ở mỗi bên?".
- **Expertise:** both vendors' own pricing pages, n8n's deployment/security documentation, n8n's LICENSE.md, and Zapier's own comparison page (labelled as their claim). The reasoning is limited to what the documents support; the one inference (start with the easier tool, move when branching grows) is labelled `Đây là phân tích của mình, không phải số liệu đo được.`
- **Authoritativeness:** byline is the site's normal `nguyennlt`; no credentials invented, no role upgraded, no relationship with either vendor (identity file records no Zapier/n8n relationship, so no disclosure is owed and none was implied).
- **Trustworthiness:** currencies stated (USD vs EUR) and readers told not to compare the two numbers without converting; prices dated; vendor claims attributed to the vendor; the "open source" belief corrected; the limits of free tiers named; no affiliate link. **Who/How/Why:** the site author writes the comparison, the evidence is the vendors' current price and docs pages plus one internal article, and the page exists to help a beginner spend money once instead of twice.

---

## 7. Terminology decisions

Looked up with `node scripts/terminology.mjs packet …` (cwd = OLD root). Result: `workflow`, `API`, `SaaS`, `webhook`, `LLM`, `AI Agent`, `MCP` are keep-English (with the glossary's first-use shapes); `tự host (self-hosted)` is the Vietnamese working term. Unmatched terms, classified with `references/vietnamese-terminology.md` decision questions:

| Term | Q1 (VN word exists?) | Q2 (false friend?) | Q3 (practitioners say EN?) | Q4 (beginner knows?) | Bucket decided | In the draft |
|---|---|---|---|---|---|---|
| `automation` | yes, "tự động hóa" | no | partly | yes (as "tự động hóa") | Vietnamese working term `tự động hóa` | used, no gloss |
| `trigger` | weak | no | yes | no | keep English + first-use clause | "(trigger)" with a clause at first use |
| `no-code` | no stable VN word | no | yes | partly | keep English + clause | "no-code (không cần viết code)" |
| `node` | no | no | yes (n8n community says `node`) | no | keep English + clause | "các node trong một khung vẽ" |
| `task` (Zapier) | no (dịch ra dễ sai) | — | — | no | keep English + clause, vendor-defined unit | defined in the table row |
| `execution` (n8n) | no | — | — | no | keep English + clause, vendor-defined unit | defined in the table row |

**Owed lexicon work** (cannot be applied in this phase; script writes into the repo): `terminology.mjs add` for `automation` (vietnamese-working, `tự động hóa`), `trigger`, `no-code`, `node`, plus the two vendor billing units if the project wants them tracked.

Applied score syntax in the draft: `tự host (self-hosted)` once then `tự host`; `API (Application Programming Interface)` at true first mention then `API`; `HTTP (Hypertext Transfer Protocol)`; `MCP (Model Context Protocol)`; `SSO (Single Sign-On)`. No ngoặc kép around terms; the single quoted span left in the article is a distanced-retelling mark around `"rẻ nhất"`.

---

## 8. Checks run after the fixes

```
node scripts/terminology.mjs check /tmp/loosen-phase5/n8n-hay-zapier/old/draft.md
```
→ no missing English expansions, no false-friend glosses, no repeated glossary pairs; all keep-English hits carry their licensed first-use shape.

```
node .agents/skills/blog-audit/scripts/analyze-article.mjs /tmp/loosen-phase5/n8n-hay-zapier/old/draft.md
```
```
- Words: 2141
- Paragraphs: 31 (longest: 111 words)
- Headings: H1=0, H2=7, H3=0
- Images: 0 (missing alt: 0; density min 4, target 4)   [4 placeholders in source]
- Links: internal=2, external=20
- Table rows: 6; list items: 3
- Dash punctuation: em=4, en=0, spaced hyphen-as-dash=0
- Quote punctuation: spans=1, short labels=1, unpaired=false, mixed styles=false
- List punctuation: hyphen=3, typographic markers=0, lowercase start=0, bullet chars=0
- Sentence punctuation: semicolon=3, question=10, exclamation=4, ellipsis=0, , thì=0, , và=0, . Và=0
- Terminology: false-friend glosses=0, repeated gloss pairs=0
- Voice proxies: writer=mình (12), reader=bạn (52), company theater=0, brand CTA=0, unglossed initialisms=0
- Opening quick summary: present; sapo paragraphs=4; sapo invitation close=missing
- Last H2: Chốt: chọn theo tiêu chí nào?   |   FAQ H2: none
- Title characters: 59   |   Description characters: 143
```

Warnings fixed in this pass: 12 × `, và` stacks, 1 × `. Và`, HTTP and SSO first-use expansions, an API gloss that sat after its first use, a 130-word paragraph split, a quoted translation that implied a verbatim quote, and one `cùng … tìm hiểu` span that the analyzer read as a foreign-brand invite.

Remaining review signals are **artifacts of the mandated image placeholders**, not prose defects:

- `em dash (—) detected 4` → the four `—` separators inside `<!-- IMAGE: … -->`, the exact placeholder format this phase requires. Zero em dashes in title, description, headings, sapo, body, captions or alt text.
- `Repeated exclamation marks detected (4)` → the `!` characters in `<!--`. Zero `!` in prose.
- `Sapo is not 2 or 3 paragraphs before the first H2 (4)` and `sapo invitation close=missing` → the analyzer splits blocks on blank lines, so the representative-image placeholder after the sapo counts as a fourth sapo paragraph and becomes the "last sapo" block. The real sapo is 3 paragraphs and its last line is the site-voice invite `Cùng mình tìm hiểu nhé.`
- `Images: 0` → no image files exist because this phase forbids generating or placing them; the four placeholders mark the exact slots and are recorded as `VisualBrief`s above.
