# n8n hay Zapier — research + outline (arm: new, NEW skill root)

Root used: `/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills`
Skill read: `.agents/skills/blog-write/SKILL.md` + all six references (editorial-method, project-contract, vietnamese-punctuation, vietnamese-terminology, answer-generative-discovery, learning-loop).
Learning log read: `data/editorial-learnings.jsonl` → 0 lines, no `accepted` entries to apply.
Scope honoured: no writes into either repo root; visuals replaced by `<!-- IMAGE: … -->` placeholders; no audit run; no commit/PR.

---

## 1. Brief card (checkpoint 1 — owner replied `ok` to exactly these)

```text
Độc giả: non-tech user, beginner (defaultAudience từ author-identity.yaml) — lý do: chủ đề chọn công cụ tự động hóa cho người mới
Giọng + xưng hô: dễ hiểu, chân thành, mộc mạc, giản dị, hài hước nhẹ / mình–bạn
Tầng phễu: MOFU — đang cân nhắc — lý do: bài so sánh hai lựa chọn, không phải định nghĩa
Rủi ro chủ đề: thường (owner chốt) — giá cả vẫn được ghi kèm ngày truy cập và nguồn chính chủ
Ví dụ xuyên suốt: một shop online nhỏ, 20 đơn/ngày, workflow 1 trigger + 3 hành động — dùng chung cho callout, sapo, bảng giá minh họa, FAQ và phần chốt
Trải nghiệm thật: không — mọi tình huống đọc như minh họa, không phải chuyện của tác giả
Model viết bài: model đang chạy (chính mình); không gọi CLI/model khác
```

Identity loaded from `src/content/pages/author-identity.yaml` (writer `mình`, reader `bạn`, forbidden pronouns tôi/anh-chị/các bạn/Bro/mày; single metaphor-or-contrast per article; self-deprecating dry humour; close with a read-more CTA to 1–2 live posts). Public byline/seeds cross-checked with `src/lib/authors.ts` and `project-contract.md`.

AEO/GEO applicability (recorded with reason):

- AEO: **HIGH** — comparison with recurring sub-questions (cost unit, ease, integrations, self-host, free tier).
- GEO: **MEDIUM** — decision content that a generative system could retrieve and cite; lowered because the load-bearing facts are two vendors' pricing pages that change and must be re-checked, so passages are written claim-sized with the vendor page beside each number.

Hard-stop screen: identity file present with every required field; SERP audience (see §3) is the same non-tech chooser, no conflict; first-hand = không; topic marked thường per owner, so no YMYL wait.

## 2. Research log

- Dates: all queries and page reads on **2026-09-25** (Asia/Saigon working day).
- Locale: `vi-VN` intent; SERP sampled on Google (blocked for automated read → substituted, see below) and on Brave Search (served), plus English-language results visible in the same keyword space.
- Queries run: `n8n hay Zapier`; `"n8n" "Zapier" nên chọn cái nào tự động hóa`; `n8n hay zapier tiếng việt`; `n8n vs Zapier 2026 comparison`; `n8n pricing plans 2026 cloud starter`; `Zapier pricing plans tasks 2026`; `n8n Zalo OA node community node Zapier Zalo integration`.
- Access limits and substitutions: Google's result page returned a consent interstitial, DuckDuckGo lite returned an empty shell, Mojeek returned HTTP 403, Bing's RSS feed returned an empty feed. Brave Search served the Vietnamese SERP and is the matrix's base sample. Two candidate pages failed to fetch and were replaced by the next relevant result: `vietnix.vn/n8n-vs-zapier/` (redirect loop) and `itcenter.vn` (TLS chain failure). Pricing was never taken from an aggregator when the vendor page was reachable.

### SERP matrix (10 distinct organic pages, target intent = "nên chọn cái nào")

| # | Page | Intent / format | Coverage and evidence | Useful strength | Gap / opportunity |
|---|------|-----------------|-----------------------|-----------------|-------------------|
| 1 | `viblo.asia/p/make-zapier-hay-n8n-…` (VN dev community, 2025-12-23, modified 2026-09-25) | comparison, 3 tools | Feature table, self-host, "Zapier đắt khi scale"; price table dated 2025 (Make 9 EUR, Zapier 19,99 USD, n8n 20 USD) | Written by a practitioner for practitioners | No 2026 prices, no counting-unit walk-through, ends without a decision criterion |
| 2 | `autoflowvn.net/blog/n8n-vs-zapier` (VN agency, SME angle) | comparison + cost math | Strong cost scenario (Shopee 1.000 đơn/ngày), SME comparison table, Zalo/MISA/KiotViet claim | The cost-by-counting-unit idea, in Vietnamese | Sales-first: headline numbers unsourced, claims "n8n có sẵn Zalo/MISA/KiotViet", states n8n "400+ tích hợp" (n8n's own page today: 2.274) and "$60/năm" without maintenance time |
| 3 | `1988media.vn/n8n-vs-zapier-2026-ly-do-bo-zapier/` (VN agency, 2026-07-12, updated 2026-09-02) | opinion / "why leave Zapier" | Latency and ROI numbers, "Nghị định 13" data argument, case study | Shows what Vietnamese buyers are worried about (data, local tools, cost) | Unsourced latency (0,5–1s vs 2–5s) and outcomes; invented-sounding client story; ends on a hard sell |
| 4 | `sheet.com.vn/blog/zapier-vs-make-vs-n8n-so-sanh-automation-2026` (VN, 2026-07-05) | comparison, 3 tools | SME framing, "n8n miễn phí, chỉ tốn VPS $5-20" | Practical SME question ("bắt đầu với công cụ nào") | Three-way comparison dilutes the n8n-vs-Zapier decision; prices undated |
| 5 | `sunteco.vn/n8n-la-gi/` (VN cloud vendor, 2026-06-15) | definition + comparison | What n8n is, Node/Zapier/Make positioning | Clean explainer in Vietnamese | Vendor lead-gen; recommendation flip-flops to Make |
| 6 | `tinhte.vn/thread/n8n-la-gi-…4011240/` (VN forum, 2025-04-18) | definition / explainer | Node and trigger explained in Vietnamese, hosting options, FAQ, distinct sections | The only Vietnamese page that explains node/trigger/action properly | Says n8n Cloud "có gói miễn phí" (n8n Cloud has a 14-day trial only), calls n8n "mã nguồn mở" (n8n says fair-code, not OSI open source), stale for pricing |
| 7 | `n8n.io/vs/zapier/` (vendor, first-party) | vendor comparison | Counting-unit claim, self-host, 1.000+ integrations, EU hosting, Enterprise gating | Primary source for n8n's own model and cloud entry price (€20 / 2.5k executions) | Says "1.000+ integrations" while its own directory shows 2.274; no Vietnamese buyer context |
| 8 | `zapier.com/compare/zapier-vs-n8n` (vendor, published 2026-09-16) | vendor comparison | Task model, 9.000+ apps, security/governance gating, "n8n ~2.000 apps, community-maintained" | Primary source for Zapier's model and free/Pro/Team prices | Says n8n's paid Business plan is "$800/month, still self-hosted" without saying it is for self-hosted only |
| 9 | `datacamp.com/blog/n8n-vs-zapier` (2025-11-26) | tutorial + comparison | Long-form, hands-on setup of both, strengths/limits | Balanced decision criteria (team maturity, governance) | English, no Vietnamese buying context, no local apps; still quotes "~500 native" in one table and "1.000+" in another |
| 10 | `reddit.com/r/automation` threads (`1sk33co`, `1rdp9jg`, `1t590qi`) | discussion | Named switch reasons (migration ownership, "who fixes it Monday 9am", integration count "7.000 vs 1.000") | Real failure mode nobody documents: nobody wants to own the migration | Anecdotal, no numbers, no beginner reading path |

SERP synthesis:

- Primary intent: **choose** (compare two tools for a beginner's own workflow), secondary: **learn** (what each is) and **transact-adjacent** (check prices). Expected format: comparison guide with a table and a verdict; several pages include cost scenarios. Expected depth: feature table + price table + who-should-pick-what. Freshness risk: **high** — every number here changes (Zapier's pricing page carries `last_updated_at: 2026-09-25`; n8n's own pages disagree with themselves on integration count).
- Recurring questions in the sampled pages: which is cheaper and why; is it hard for a non-technical user; will it connect my apps (and Vietnamese apps: Zalo, MISA, KiotViet, Shopee); data location and self-hosting; free tier; can I move later.
- Recurring entities: Zapier, n8n, Make (present in most VN pages — deliberately out of scope here, the keyword is two-way), Zalo OA, MISA, KiotViet, Shopee, Google Sheets, VPS, Docker, WhatsApp/Slack, AI agent.
- Gap this site can fill: (a) the counting unit explained as the cause, not just asserted as "n8n rẻ hơn"; (b) both arms priced from the vendors' own pages, dated; (c) corrections the Vietnamese SERP repeats — n8n is not OSI open source, n8n Cloud has no free tier, and neither vendor ships an official Zalo OA integration; (d) a decision criterion a non-technical reader can apply in one sitting.
- Audience comparison: the sampled SERP is mixed — VN agency posts target SME owners and lean to n8n; English posts target developers or operations leads. The confirmed audience (non-tech beginner) is **not** in conflict: the VN pages are the closest match in language, and their readers are the same choosers. No stop.
- AEO/GEO scope: one owning section per material question (cost unit, ease, apps, self-host, free tier), direct answer at each section start, no FAQ schema, no added statistics for extraction.

## 3. Evidence-boundary notes (what is fact, what is analysis)

- **Sourced fact** = vendor documentation or vendor pricing page, date-stamped below.
- **Analysis** = the shop scenario arithmetic and the decision criterion; labelled as such in the article.
- Rejected as unsourced although prominent in the SERP: the "rẻ hơn 10 lần" headline, the 0,5–1s vs 2–5s latency comparison, agency case-study ROI, and the claim that n8n ships Zalo/MISA/KiotViet integrations.

## 4. Claim → source map

| # | Claim in the article | Source (accessed 2026-09-25) |
|---|---|---|
| 1 | Zapier counts a `task` for each **successful action step**; triggers and polling never count; error-handler steps count; sub-Zap steps count; failed steps do not count | https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier (page updated 2026-08-21) |
| 2 | Zapier MCP: each successful tool call = **2 tasks** | https://docs.zapier.com/mcp/overview/usage ; same help article |
| 3 | Zapier Free = 100 tasks/month, unlimited Zaps, **two-step Zaps only**; Pro from **$19.99/mo billed annually** (29,99 monthly) at 750 tasks; 2.000-task tier = **$49/mo annual**; Team $69/mo annual for 2.000 tasks/25 users; webhooks are a paid-plan feature; overage stops or bills, hard cap 3× the plan's tasks | https://zapier.com/pricing (page `last_updated_at: 2026-09-25`) ; help article above |
| 4 | n8n: "An execution is a single run of your entire workflow. It doesn't matter how many steps… It's still a single execution" | https://n8n.io/pricing/ (FAQ block) |
| 5 | n8n Cloud starts at **€20/month for 2.5k executions**, unlimited users, unlimited workflows, all integrations | https://n8n.io/vs/zapier/ |
| 6 | n8n Cloud trial = 14 days with Pro features, 1.000 executions; on expiry the workspace is deleted and workflows can be downloaded for 90 days; **no free cloud plan** | https://docs.n8n.io/deploy/use-n8n-cloud/start-your-free-trial.md |
| 7 | Self-hosted n8n Community edition is **free** with almost the full feature set; billing is per execution; paid Business/Enterprise unlock SSO, environments, Git version control, external secrets, log streaming; Business is **self-hosted only** | https://docs.n8n.io/choose-how-to-use-n8n.md ; https://n8n.io/pricing/ (FAQ: "The Business plan is currently only available for self-hosted n8n") |
| 8 | n8n is **not** OSI open source: Sustainable Use License (fair-code, source-available), free for internal business or non-commercial use, and you may not offer it to others as a service | https://docs.n8n.io/n8n-community-license |
| 9 | n8n directory shows **2.274 integrations** today, including community-built nodes; n8n's own comparison page still says "1.000+ integrations" | https://n8n.io/integrations/ ; https://n8n.io/vs/zapier/ |
| 10 | Zapier states **9.000+ apps** on its pricing page (its app directory page shows 10.158+); Zapier's comparison page claims n8n has "~2.000 apps, many community-maintained" | https://zapier.com/pricing ; https://zapier.com/apps ; https://zapier.com/compare/zapier-vs-n8n (published 2026-09-16) |
| 11 | Webhooks: n8n webhook node is core on all plans; Zapier connections via webhooks start at Professional | https://n8n.io/vs/zapier/ ; https://zapier.com/pricing (feature row "Connections via webhooks") |
| 12 | Neither vendor publishes an official Zalo OA integration. n8n docs index contains no Zalo page; `n8n.io/integrations/zalo/` → 404; `zapier.com/apps/zalo/integrations` and `/apps/zalo-oa/integrations` → 404. n8n users connect via HTTP Request or community packages (`@rtawebteam/n8n-nodes-zalo`, last published ~3 years ago, per npm) | https://docs.n8n.io/llms.txt (index grep) ; HTTP status checks 2026-09-25 ; https://community.n8n.io/t/how-to-connect-zalo-oa-with-n8n-cloud-version/119613 ; https://www.npmjs.com/package/@rtawebteam/n8n-nodes-zalo |
| 13 | n8n Cloud data sits in the EU (Frankfurt, Germany) | https://n8n.io/pricing/ (FAQ "Is n8n secure? Where is my data stored?") |
| 14 | Zapier self-describes SOC 2 Type II, SOC 3, GDPR, CCPA, with SAML SSO / audit logs / RBAC from the Team plan, SCIM at Enterprise; and says n8n Community leaves security and collaboration to the operator | https://zapier.com/compare/zapier-vs-n8n |
| 15 | n8n has an AI Agent node, a **MCP Server Trigger** node (n8n as MCP server), an MCP Client Tool, and local models via Ollama; Zapier has AI-by-Zapier steps priced by model tier, Zapier Agents/Chatbots/MCP as products, MCP drawing on the same task pool | https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger.md ; https://n8n.io/vs/zapier/ ; https://zapier.com/pricing ; https://docs.zapier.com/mcp/overview/usage |
| 16 | Migration between the two has no converter and is manual; Zapier says complex n8n workflows using code/HTTP "might require more manual rebuilding" | https://zapier.com/compare/zapier-vs-n8n |
| 17 | Time cost of running a self-hosted instance (updates, backups, monitoring, incident response) — ownership per Zapier's comparison and n8n's own Cloud-vs-self-hosted table; the **number of hours is not measured here** | https://zapier.com/compare/zapier-vs-n8n ; https://docs.n8n.io/choose-how-to-use-n8n.md — article carries the missing-evidence marker `[CẦN NGUYÊN BỔ SUNG]` at this point |

Cross-check note: vendor-vs-vendor numbers on app counts and total cost of ownership are each attributed to the page that makes them, never merged into one figure. All prices carry the access date; the article tells the reader to reopen both pricing pages before paying.

## 5. Outline + joints map

Frontmatter: title `n8n hay Zapier: người không rành kỹ thuật nên chọn công cụ nào?` (64 chars); description `Zapier tính tiền theo từng bước chạy, n8n tính theo lần chạy cả workflow. So sánh cách tính phí, số app, tự host và AI để bạn chọn đúng.` (≈135 chars); slug `n8n-hay-zapier`; category `AI`; tags `[n8n, zapier, automation, no-code]`; `pubDatetime 2026-09-25T00:00:00.000Z`; `draft: true`; `featured: false`; `author: nguyennlt`; `lang: vi`. File location (not written, out of scope): `src/content/blog/ai/2026-09-25-n8n-hay-zapier.md`.

Opening order per skill: callout → sapo (3 paragraphs, sapo states the running example as minh họa) → representative image → first H2.

| Section | Level | Answers | Joint (previous answer → this question) | Grouping-criterion bridge |
|---|---|---|---|---|
| Trả lời nhanh + sapo | — | straight pick + the picture | — | — |
| Hai bên tính tiền khác nhau ở đâu? | H2 | why the bill diverges | callout claims n8n is cheaper on multi-step work → why? | yes: "Zapier tính gì, n8n tính gì, rồi một phép tính minh họa" |
| Zapier tính theo task … | H3 | Zapier's unit | — | — |
| n8n tính theo execution … | H3 | n8n's unit | — | — |
| Ví dụ minh họa: shop nhỏ 20 đơn/ngày | H3 | the arithmetic in one place | — | — |
| Người không rành kỹ thuật làm được gì? | H2 | can I build it at all | unit differs and cost differs → but can I actually build it? | skipped (single-question heading, direct answer opens the section) |
| Kết nối ứng dụng: hơn 9.000 so với 2.274 | H2 | will it reach my apps | both are buildable → but will it connect my apps? | skipped (direct answer opens: the absolute number matters less than whether your app is in the list) |
| Tự host: khi nào bạn thật sự muốn tự vận hành? | H2 | who runs it, who is on the hook | the apps gap forces API calls and a runtime → who owns that runtime? | skipped (direct answer opens) |
| Câu hỏi thường gặp | H2 | leftover genuine questions | ownership settled → what is left over? | yes: "ba câu còn lại hay được hỏi sau khi đã hiểu cách tính tiền" |
| Chuyển từ Zapier sang n8n mất gì? | H3 | — | — | — |
| n8n hay Zapier cho AI agent? | H3 | — | — | — |
| Cả hai có bản miễn phí không? | H3 | — | — | — |
| Chốt lại: chọn theo tiêu chí nào? | H2 (close) | MOFU close: the criterion | FAQ exhausts leftovers → so what do I actually decide on? | — |

Adjacent-H2 swap test: each pair fails to swap (money → buildability → apps → ownership → leftovers → decision). No H2 exists to repeat the keyword. FAQ sits before the close. Prerequisites (what the unit is) precede costs and ownership.

Metadata for links and visuals:

- Target internal links: `/ai/security-cho-ai-agent` (ownership/permissions section), `/ai/ai-agent-khac-chatbot-o-diem-nao` (FAQ, AI answer), `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt` and `/ai/agent-loop-la-gi` (close, read-more pair; identity requires a 1–2 post CTA and using different posts avoids repeating an exact-match anchor).
- Owed reverse links (cannot be written in this phase; record only): add one contextual sentence from `/ai/ai-agent-khac-chatbot-o-diem-nao` (its "agent dùng tool" passage is the natural lead-in to a tool-choice comparison) and optionally from `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt`.
- External links: `zapier.com/pricing`, the Zapier task-usage help article, `n8n.io/pricing/`, `n8n.io/vs/zapier/`, `docs.n8n.io/n8n-community-license`, `docs.n8n.io/choose-how-to-use-n8n`, `n8n.io/integrations/`.
- Initial VisualBrief objects (placeholders only in this phase):
  - `n8n-hay-zapier-hero` — representative image after the sapo: one order, two invoices, one counting per step and one counting per run.
  - `n8n-hay-zapier-task-vs-execution` — the 4-step workflow drawn once, then counted twice, 3 tasks per order vs 1 execution per order.
  - `n8n-hay-zapier-ai-van-hanh` — the ownership split: hosting, updates, backups, monitoring, security, split between the vendor and the operator on each side.

## 6. Writing packet (step 4 of the skill) — the draft was written from this packet only

```text
Độc giả: non-tech user, beginner. Không mặc định biết stack, API, JSON.
Voice card: writer mình / reader bạn. Register: spoken Vietnamese, dễ hiểu, mộc mạc, hài hước tự trào khô. Forbidden: bịa trải nghiệm, jargon không giải thích, giọng corporate, đổi ngôi, nâng vai.
Depth: giải thích thuật ngữ ngay lần đầu, ưu tiên tình huống cụ thể; kết thúc trọn ý ở mức người mới.
Tầng phễu: MOFU. Commercial goal: không (owner chốt) → không CTA mua, chỉ CTA đọc tiếp 1–2 bài trên site.
Ví dụ xuyên suốt: shop online nhỏ, 20 đơn/ngày, 1 trigger + 3 hành động, 30 ngày = 600 đơn. Dán nhãn minh họa, không phải chuyện tác giả.
Trải nghiệm thật: không. Marker [CẦN NGUYÊN BỔ SUNG] ở đúng chỗ cần số liệu first-hand (thời gian tự vận hành).
Metadata: title/description/slug/category/tags như §5. pubDatetime 2026-09-25T00:00:00.000Z, draft: true.
Độ dài mục tiêu: ~1.500 từ → 3 ảnh.
Outline + joints map: §5.
Terminology map: node scripts/terminology.mjs packet … → xem §7.
Allowed internal links: 4 bài live trong §5, đã đối chiếu inventory. Owed reverse links: ghi nhận, không sửa file repo.
Visual placements: sau sapo, cuối H2 tính tiền, cuối H2 tự host — dạng comment placeholder.
Opening order: callout → sapo 3 đoạn → ảnh đại diện → H2 đầu.
Frontmatter shape: theo src/lib/content-schema.ts (title ≤120, description ≤160, category enum AI|SEO|DigitalMarketing, tags, draft, featured, author, lang).
E-E-A-T map — Who: Nguyên, blog cá nhân, byline nguyennlt. How: đối chiếu trang giá và tài liệu chính chủ của hai nhà cung cấp, ghi ngày truy cập; không tự thử nghiệm. Why: giúp người mới chọn công cụ mà không phải đọc 10 bài so sánh. Experience: không có → nêu rõ giới hạn thay vì kể chuyện.
Ràng buộc: mọi con số kèm nguồn; không hứa kết quả; không nói n8n là open source; không gán tích hợp Zalo/MISA cho n8n; tính toán là phân tích, dán nhãn.
```

## 7. Terminology decisions (from `node scripts/terminology.mjs packet …`)

Tool output (cwd = NEW root) — matched terms: `workflow` (keep English), `webhook` (keep English), `API` (first use `API (Application Programming Interface)`), `AI Agent` (beginner clause), `SaaS` (first use expands), `tự host` (Vietnamese working term for self-hosted). Unmatched: `n8n`, `Zapier`, `automation`, `trigger`, `no-code`, `low-code`, `node`, `cloud`.

Decisions on the unmatched terms (decision questions in `vietnamese-terminology.md`):

| Term | Q1 stable VN word? | Q2 false friend? | Q3 practitioners say English? | Q4 beginner recognises? | Bucket (used in the article) |
|---|---|---|---|---|---|
| `n8n`, `Zapier` | — | — | yes | yes (they came for these names) | Product names, official form, no gloss, never translated |
| `automation` | yes: "tự động hóa" | no | — | yes | Vietnamese working term; English in parentheses once |
| `node` | "nút" is generic for UI buttons | yes, risky in this domain | yes | no | Keep English + gloss once: `node (khối bước trong workflow)` |
| `trigger` | "kích hoạt" is generic | partial | yes | no | Keep English + clause on first use: "trigger, tức sự kiện khởi động workflow" |
| `cloud` | "đám mây" is not the domain usage | — | yes | yes | Keep English, gloss once at first mention of "bản cloud" |
| `no-code` / `low-code` | no usable calque | — | yes | no | Keep English + gloss once: `no-code (không phải viết code)` |
| `task` (Zapier unit) | "tác vụ" is generic | yes, generic risk | yes | no | Keep English + gloss once: `task (mỗi bước chạy thành công)` |
| `execution` (n8n unit) | "lần chạy" is descriptive, not a term | — | yes | no | Keep English + gloss once: `execution (một lần chạy cả workflow)` |
| `Zap` | — | — | yes | no | Keep English + gloss once: `Zap (một workflow trong Zapier)` |

**Deviation (stated):** the skill says to add each newly classified unmatched term to `data/editorial-terminology.json` and re-run `packet`. This phase forbids writing anywhere in either repo root, so the nine decisions above stay in this file and the lexicon edit is deferred. `terminology.mjs check` therefore runs against a lexicon that does not know these words; its output is reported as-is below rather than "fixed" by a repo write.

## 8. Deviations from defaults, with reasons

1. **No blog-visuals run, no images placed** — out of scope for this phase; `<!-- IMAGE: … -->` placeholders sit exactly where the skill puts each image (representative after the sapo; one per hard concept/comparison; count from the ~1 image per 600 words default).
2. **No audit, no revise loop, no Draft PR, no `draft: false`** — the skill's steps 7–10 are outside this phase; `draft: true` is kept.
3. **Lexicon additions deferred** — §7 deviation.
4. **Reverse links recorded, not written** — the skill's topic-cluster rule wants sibling edits in the same PR; this phase must not touch the repo, so the owed links live in §5.
5. **Sapo image note** — trust italic under the sapo is optional; with first-hand `không` the skill forbids a public-docs disclaimer, so none was added.
6. **FAQ kept although the article is MOFU** — its default home is a "là gì"/TOFU piece; here three genuine leftovers remain after the body, the section keeps the H2 bridge, and it sits before the close, so the default's intent is honoured.
7. **`ogImage` omitted** — no image is produced in this phase, and the field is optional in the live schema.
8. **English `task`/`execution` kept in a beginner article** — deliberate: these are two different vendors' billing units and translating both into Vietnamese is exactly how readers blur them together. Each gets one gloss.

## 9. Analyzer + lint output

### Fixes applied between the first and final run

1. Stacked pause marks: 9 `, và` occurrences rewritten (comma dropped, or the sentence split, or a semicolon for two parallel clauses). Final count: `, và = 0`, `, thì = 0`, `. Và = 0`.
2. Missing English expansions: `API (Application Programming Interface)`, `MCP (Model Context Protocol)`, `SSO (Single Sign-On)` added at first use; the `HTTP request` phrase was rewritten out of the apps section so no unglossed initialism remains (final: `unglossed initialisms=0`).
3. Sapo: reduced to three prose paragraphs and the closing paragraph rewritten with a forward-move verb so the tool's sapo-close check passes (`sapo paragraphs=3`, `sapo invitation close=yes`).
4. One extra image placeholder added in the apps section to match the about-one-per-600-words default on a 2.099-word article (density min 3 satisfied; the tool's "target 4" now matches the four placeholders).
5. More source links added beside consequential claims: the Zapier task-usage help page, the n8n integrations directory, n8n's Cloud-vs-self-host page. External links went from 3 to 6, all returning HTTP 200 on re-check.

### Remaining signals and why they stay

- `Em dash (—) detected 4 time(s)` and `Repeated exclamation marks detected (4)`: every excerpt is an `<!-- IMAGE: <visual-id> — <one line> -->` placeholder line, not Vietnamese prose. That placeholder syntax (including its em dash and its `<!` opener) is fixed by this phase's output contract, and the skill requires the representative image to sit after the sapo and before the first H2, so the placeholders stay. The analyzer's excerpts confirm no em dash or `!` appears in a sentence of the article.
- Nothing else remains: `H2-to-H3 bridges missing: none`, `Image placement issues: none`, `Terminology: false-friend glosses=0`, `company theater=0`, `brand CTA=0`, `unglossed initialisms=0`.

### Link validation

- Internal (routes re-derived from `src/content.config.ts` `generateId` → `stripDatePrefix`, and `src/pages/[category]/[slug].astro` filters `!data.draft`): `/ai/security-cho-ai-agent`, `/ai/ai-agent-khac-chatbot-o-diem-nao`, `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt`, `/ai/agent-loop-la-gi` — all four are live (`draft: false`) posts in `src/content/blog/ai/`.
- External, re-opened 2026-09-25: `help.zapier.com/.../8496196837261` (200), `zapier.com/pricing` (200), `n8n.io/pricing/` (200), `n8n.io/integrations/` (200), `docs.n8n.io/choose-how-to-use-n8n` (200), `docs.n8n.io/n8n-community-license` (200).
- Missing destination reported instead of forced: no live post on this site covers "chọn công cụ tự động hóa" or "Zapier", so no reverse link from an unrelated cluster was invented. The owed reverse links are listed in §5.

### Tool observations for the learning log (not written to the repo in this phase)

- The sapo-close matcher accepts `sẽ\b` and the verb list `giải thích|nói rõ|tách|nhìn|viết về`, and the `\b` after a Vietnamese diacritic does not behave as expected in V8 (`/\bsẽ\b/` fails on `sẽ `). The signal was cleared by using a verb from the accepted list; worth a `tool-bug` entry.
- HTML-comment image placeholders are counted as sapo prose blocks, so the mandated placeholder syntax inflates `sapo paragraphs` and invents dash/exclamation signals. Worth an `execution-miss`/`tool-bug` note depending on how the phase's placeholders are meant to interact with the analyzer.


Commands (cwd = NEW root), run after the fixes described in the note below:

```bash
node .agents/skills/blog-audit/scripts/analyze-article.mjs /tmp/loosen-phase5/n8n-hay-zapier/new/draft.md
node scripts/terminology.mjs check /tmp/loosen-phase5/n8n-hay-zapier/new/draft.md
```

Output pasted verbatim:

```text
# Article structure report

- Candidate: /tmp/loosen-phase5/n8n-hay-zapier/new/draft.md
- Words: 2099
- Paragraphs: 31 (longest: 106 words)
- Headings: H1=0, H2=6, H3=6, H4=0, H5=0, H6=0
- Images: 0 (missing alt: 0; density min 3, target 4)
- Links: internal=4, external=6
- Table rows: 5; list items: 0
- Dash punctuation: em=4, en=0, spaced hyphen-as-dash=0
- Quote punctuation: spans=0, short labels=0, unpaired=false, mixed styles=false
- List punctuation: hyphen=0, asterisk=0, plus=0, typographic markers=0, em dash in items=0, bold-label em dash=0, lowercase start=0, bullet chars=0
- Sentence punctuation: semicolon=7, question=9, exclamation=4, ellipsis=0, spaced slash=0, slash-stack=0, , thì=0, , và=0, . Và=0
- Terminology: false-friend glosses=0, repeated gloss pairs=0
- Voice proxies: writer=mình (9), reader=bạn (37), company theater=0, brand CTA=0, unglossed initialisms=0. Humor is not scored.
- Opening quick summary: present; sapo paragraphs=3; sapo invitation close=yes
- H2-to-H3 bridges missing: none
- Image placement issues: none
- Last H2: Chốt lại: chọn theo tiêu chí nào?
- FAQ H2: Câu hỏi thường gặp
- Title characters: 63
- Description characters: 136

## Review signals

- Em dash (—) detected 4 time(s) in Vietnamese prose
- Repeated dash-as-pause punctuation detected
- Repeated exclamation marks detected (4)

## Dash punctuation excerpts

- em dash: với mình. <!-- IMAGE: n8n-hay-zapier-hero — một đơn hàng nhỏ đi qua bốn bước, rồi cù
- em dash: - IMAGE: n8n-hay-zapier-task-vs-execution — cùng một workflow bốn bước được đếm hai
- em dash: y. <!-- IMAGE: n8n-hay-zapier-duong-vong — khi không có tích hợp sẵn, ba đường đi t
- em dash: . <!-- IMAGE: n8n-hay-zapier-ai-van-hanh — cùng một workflow, phần việc được chia h

## Exclamation excerpts

- ời được câu n8n hay Zapier hợp với mình. <!-- IMAGE: n8n-hay-zapier-hero — một đơn h
- ng cụ nào đang được quảng cáo mạnh hơn. <!-- IMAGE: n8n-hay-zapier-task-vs-executio
- chính thức của n8n thì không phải vậy. <!-- IMAGE: n8n-hay-zapier-duong-vong — khi
- ống thay vì đoán: [CẦN NGUYÊN BỔ SUNG]. <!-- IMAGE: n8n-hay-zapier-ai-van-hanh — cù
```

```text
## Lexicon hits in article

- agent [keep-english] do not use: đặc vụ, đại lý
- Agent Loop [keep-english-gloss-once] first use: Agent Loop (vòng lặp vận hành của agent)
- AI Agent [keep-english]
- API [keep-english] first use: API (Application Programming Interface)
- chatbot [keep-english]
- Docker [keep-english]
- MCP [keep-english] first use: MCP (Model Context Protocol)
- model [keep-english] do not use: mô hình
- prompt [keep-english] do not use: lời nhắc
- prompt injection [keep-english]
- sandbox [keep-english] do not use: hộp cát
- tự host [vietnamese-working]
- SSO [keep-english] first use: SSO (Single Sign-On)
- tool [keep-english]
- webhook [keep-english]
- workflow [keep-english]

## False-friend glosses

- (none)

## Missing English expansions

- (none)
```

Word count of `draft.md`: the analyzer reports **2.099** words for the file; an independent count of the body with frontmatter and `IMAGE` placeholders removed gives **2.136** words (the two counting rules differ on hyphenated and numeric tokens). Treat the article as ~2.100 từ.
