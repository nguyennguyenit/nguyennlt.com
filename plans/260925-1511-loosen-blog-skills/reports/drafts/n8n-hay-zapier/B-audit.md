Verdict: REVISE

Candidate: `plans/260925-1511-loosen-blog-skills/reports/drafts/n8n-hay-zapier/B.md` (read-only audit; file not modified)
Research packet: `/tmp/loosen-phase5/audit/n8n-hay-zapier-B-research.md`
Audit date: 2026-09-25 → 2026-09-26 (Asia/Saigon; session ran across midnight). All vendor sources below reopened during that window.

## Decision summary

The draft is factually sound on the load-bearing comparison. Every one of the ~20 material claims I inventoried was reproduced against a first-party source (Zapier help/pricing/compare pages, n8n pricing/vs/ docs/license), the analyzer's structural signals are clean once the contracted `<!-- IMAGE: … -->` placeholder lines are excluded, the callout/sapo/heading hierarchy match the hard rules, and the running example ("shop nhỏ 20 đơn/ngày, 1 trigger + 3 hành động") travels from sapo to table to close. No fabrication, no invented experience, no audience or voice drift, no wrong-numbers error: one arithmetic recomputation (20 × 30 = 600 đơn; × 3 = 1.800 task) holds.

One MAJOR issue keeps this out of `PASS`: the article's decisive numbers (both vendors' prices, the two integration counts) carry **no access date**, although the owner-confirmed brief line requires prices "ghi kèm ngày truy cập và nguồn chính chủ", and the article's own premise is that these numbers change. Everything else is MINOR polish (source-direction in one FAQ citation, one fact repeated three times, volatile counts inside an H2 heading, term handling in the apps section, sapo road-map sentence, one mixed label inside the licensing correction, one coverage gap).

Remaining MINORs do not mislead a reader and would not by themselves block publication; M1 must be corrected first.

## Brief and applicability

| Recorded line (packet §1, owner replied `ok`) | Draft | Verdict |
|---|---|---|
| Độc giả: non-tech user, beginner (`author-identity.yaml` defaultAudience) | Body writes for a beginner; `API`, `MCP`, `SSO`, `task`, `execution`, `node`, `trigger` glossed at first use | matches |
| Giọng + xưng hô: dễ hiểu, chân thành, mộc mạc, giản dị, hài hước nhẹ / mình–bạn | `mình` 9, `bạn` 37, no `tôi`/`các bạn`/`anh-chị`/`mày`/`Bro`, no company theater, humor dry and self-directed ("khỏi mất một buổi chiều") | matches |
| Tầng phễu: MOFU — đang cân nhắc | Comparison with explicit criteria; last H2 "Chốt lại: chọn theo tiêu chí nào?" gives the two-question criterion; no purchase CTA | matches |
| Rủi ro chủ đề: thường (owner chốt) — giá cả ghi kèm ngày truy cập và nguồn chính chủ | Sources are first-party ✅, **access date absent ❌** | **M1** |
| Ví dụ xuyên suốt: shop online nhỏ, 20 đơn/ngày, 1 trigger + 3 hành động | Present and labeled (`Ví dụ minh họa`, `Lấy lại ví dụ ở đầu bài`), reused in callout→sapo→table→close; not presented as lived experience | matches (one plan deviation: the brief said the scene also travels through the *callout*; it starts in the sapo. Reader impact nil, not graded) |
| Trải nghiệm thật: không | No invented tests, screenshots, or outcomes; the one place a first-hand number would be needed carries the site marker `[CẦN NGUYÊN BỔ SUNG]` (line 80) | matches; see *Human evidence required* |
| Model viết bài: model đang chạy | Not verifiable from the artifact; not a finding | — |

Identity file `src/content/pages/author-identity.yaml` loaded and checked: writer `mình`, reader `bạn`, forbidden pronouns respected, "một ẩn dụ hoặc một cặp đối mỗi bài" respected (one contrast: per-step bill vs per-run bill), close = read-more CTA to 2 live posts (identity requires 1–2), no profile block in the lede, GoClaw/Dewee not mentioned (no disclosure owed). Voice/depth hold through body, headings, and the FAQ, not only the opening.

Applicability, verified independently rather than copied:
- **AEO: HIGH.** Decision comparison with recurring sub-questions; each has exactly one owning section with a direct, qualified answer near its start (cost unit → H2 1, "Zapier dễ hơn" → H2 2, "Con số tuyệt đối ít quan trọng hơn bạn nghĩ" → H2 3, "Chỉ khi có một người chịu trách nhiệm cho cái server đó" → H2 4, free tier → FAQ). No snippet suppression needed, no FAQPage schema required.
- **GEO: MEDIUM** (agree with the packet). Evidence-led decision content a generative system could retrieve; lowered by the fact that both load-bearing number sets are vendor pages that change, which is exactly why M1 matters.
- Not applicable: narrative/opinion framings; there is no commercial goal on this page.

## Clarity: retell chain, concepts without a picture

**Retell (written from the article alone — chain is complete):**
1. Zapier bills one task per successful action step (trigger and polling are free); n8n bills one execution per whole-workflow run, however many steps.
2. So a 4-step workflow costs 3 tasks on Zapier but 1 execution on n8n, and the gap widens with every added step or branch — that is the mechanism behind "n8n rẻ hơn".
3. But n8n is harder to build and to repair: you must read the error/JSON and know where the data sits, while Zapier stays a form.
4. App coverage differs (Zapier 9.000+, n8n 2.274) and the workaround path (API/webhook) is free on n8n but Pro-and-above on Zapier.
5. Self-hosting n8n is free software plus your own ops/security; Zapier is managed, with SSO/audit log/RBAC from Team.
6. Decide on two questions: how many steps and how often, and who fixes it when it breaks.

**Picture test — concepts that have a picture:** `task` vs `execution` (the shop order counted twice; reinforced by the 3-column table); n8n's node canvas ("bàn vẽ node … kéo từng khối ra và nối dây"); Zapier's form-like editor ("chọn ứng dụng, chọn sự kiện khởi động, chọn hành động"); the price of the wrong choice (invoice climbing with steps; workflow dying at 11 giờ đêm); self-hosting as owning "cài đặt, cập nhật, sao chép, giám sát và bảo mật".
**Concepts without a picture:** the "đường vòng" (gọi thẳng API / dùng webhook) is explained only by its price, never by what it looks like; `JSON` is named as something the reader must read, unglossed. Both sit in service of a secondary criterion (apps), and the decision ("check your app on both lists; the free workaround is Zapier's paid tier") survives without them → graded MINOR (m4), not a main-thread failure.

**No drift:** money (why the bill differs) → buildability (can I build it at all) → apps (will it reach my apps) → ownership (who runs it) → leftovers (FAQ) → decision (close). No adjacent pair survives a swap. No H2 exists to repeat the keyword. H3s under H2 1 are held by one criterion (Zapier's unit, n8n's unit, the arithmetic), and each FAQ H3 is a genuine leftover, not a restatement of the callout.

**No dangling thought:** no ambiguous `nó` reaching outside its sentence (5 hits, each bound: "con số … nó", "cái giá của nó", "sửa khi nó lỗi"); every list/invite has an object; the close's invite names two destinations. The one dangling edge is line 80, where the paragraph promises an operator-time figure and delivers the marker instead — that is a recorded owner input, not a missing thought (see *Human evidence required*).

## Structural metrics and before/after delta

`node .agents/skills/blog-audit/scripts/analyze-article.mjs <candidate>` (2026-09-25):

- Words 2,099; paragraphs 31 (longest 106 words); H1 0 (correct: the H1 renders from frontmatter — `src/pages/[category]/[slug].astro` renders `<Content />` inside `blog-layout.astro`, which emits `<h1>` from the title, and no live post carries a body H1); H2 6, H3 6, no skipped level.
- Images 0 in the file (4 contracted `<!-- IMAGE: … -->` placeholders; visuals are out of scope for this audit); links internal 4 / external 6; table rows 5; list items 0.
- Dash punctuation: em 4 — every excerpt is a placeholder line (`<!-- IMAGE: … — … -->`), no em dash in prose. Exclamation 4 — all four are the `!` of `<!--`, none in prose. Semicolons 7 (all joining parallel independent clauses: lines 17, 68, 78, 82, 94, 98 — licensed use, no stacking with `, và` / `, thì` / `. Và`, all 0).
- Terminology: false-friend glosses 0, repeated gloss pairs 0. Voice proxies: writer `mình` 9, reader `bạn` 37, company theater 0, brand CTA 0, unglossed initialisms 0.
- Opening: callout present first; sapo paragraphs 3; sapo invitation close yes. H2→H3 bridges missing: none. Image placement issues: none. Last H2: "Chốt lại: chọn theo tiêu chí nào?". FAQ H2 before the close. Title 63 chars, description 136 (schema limits 120/160).
- Frontmatter matches `src/lib/content-schema.ts` (`title`, `description`, `pubDatetime`, `category: AI`, `tags[]`, `draft`, `featured`, `author`, `lang`; `ogImage` optional and omitted — out of scope).

`node scripts/terminology.mjs check <candidate>`: signature terms present, no missing English expansions (`API (Application Programming Interface)`, `MCP (Model Context Protocol)`, `SSO (Single Sign-On)` all glossed at first use). Note: plain `JSON` is not in `data/editorial-terminology.json` (only `json-schema`), so the analyzer's initialism check cannot see it — see Learning notes.

**Before/after delta:** no prior version of this page exists (new draft, `pubDatetime 2026-09-25`), so §14 regression comparison is N/A; this is a single first-pass audit. Length 2,099 words against the packet's ~1,500-word target is a stated, defensible deviation for a two-vendor comparison that must carry both pricing models plus a worked example.

## Findings ordered by severity

### M1 — MAJOR: decisive numbers carry no access date, against the owner-confirmed brief line

```text
Severity: MAJOR
Location: H3 "Zapier tính theo task: mỗi bước chạy thành công là một lần" and H3 "n8n tính theo execution: cả workflow là một lần chạy" (lines 28-30, 34-36), the price table (lines 44-46), H2 "Kết nối ứng dụng: hơn 9.000 so với 2.274 …" (line 64), FAQ "Cả hai có bản miễn phí không?" (line 98)
Evidence: The brief card's confirmed risk line reads "giá cả vẫn được ghi kèm ngày truy cập và nguồn chính chủ". `grep -n -E "2025|2026|truy cập"` over the draft returns only `pubDatetime: 2026-09-25` — no access date anywhere in the body. Sources themselves are first-party and all 200 today: zapier.com/pricing (page `last_updated_at: 2026-09-25`), help.zapier.com/…/8496196837261 (updated 2026-08-21), n8n.io/pricing (FAQ), n8n.io/vs/zapier, docs.n8n.io/choose-how-to-use-n8n, docs.n8n.io/n8n-community-license.
Impact: Trust and freshness. This article's whole argument is a price mechanism, and its own text says "Bảng giá đổi theo thời gian và theo gói". Without a stated access date the reader cannot tell whether 19,99 USD / 49 USD / ~20 euro / 2.274 integration were read last week or last year, and a GEO/AEO system quoting the passage loses the date qualifier. It is also a recorded owner decision left unimplemented.
Action: Add one dated sentence where the numbers are introduced, e.g. "Các con số về giá và số tích hợp trong bài mình lấy từ trang chính chủ của hai bên, truy cập ngày <ngày bạn mở lại hai trang giá>." One line covers every price and count in the article.
```

### m1 — MINOR: one FAQ citation is used in the wrong direction

```text
Severity: MINOR
Location: FAQ H3 "Chuyển từ Zapier sang n8n mất gì?" (line 90)
Evidence: The sentence "Chính Zapier cũng thừa nhận trong bài so sánh của họ rằng workflow bên n8n có dùng code hoặc gọi API riêng sẽ cần dựng lại nhiều" paraphrases zapier.com/compare/zapier-vs-n8n accurately, but that page's FAQ is "How hard is it to switch from n8n to Zapier?" — it speaks of rebuilding *n8n* workflows when moving *into* Zapier, i.e. the opposite direction to the question asked. Nothing on that page supports the Zapier→n8n direction, and docs.n8n.io/llms.txt (1,389 entries) contains no Zapier-import path, so the general claim "Không có nút chuyển đổi một chiều" is also carried without a cited source.
Impact: Source fidelity, and a mild logic jolt: the reader who is still on Zapier is told about rebuilding n8n workflows they do not own yet. The decision takeaway ("chọn như thể bạn sẽ ở lại vài năm") survives.
Action: Keep the claim, drop the misapplied citation: state the rebuild cost as the author's own statement (no converter is documented on either side as of 2026-09-25), or reword to cite Zapier's page for what it actually says — the same manual rebuild applies to n8n workflows moving the other way.
```

### m2 — MINOR: the Free-plan fact is restated three times, and one absolute understates it

```text
Severity: MINOR
Location: line 28 ("Gói Free … 100 task mỗi tháng và chỉ ghép được hai bước, nên ai cần ba bốn bước trở lên đều phải lên gói trả phí"), line 56 ("Cái khó duy nhất là bạn phải nhớ bản Free chỉ cho hai bước, nên muốn nối ba bốn bước trở lên là đã ở gói trả phí"), line 98 ("chỉ 100 task mỗi tháng và hai bước")
Evidence: The same two limits are stated near-verbatim three times in a 2,099-word article; zapier.com/pricing shows the Free plan also caps tasks at 100/month and excludes premium apps, so "Cái khó duy nhất" is an absolute that is not true as written.
Impact: Mild repetition reads as padding; the absolute slightly misrepresents the Free tier in the section that argues Zapier is the easier start.
Action: Keep the fact where it is load-bearing (the Zapier-cost H3), turn the line-56 clause into the consequence instead of the fact ("nên ngay khi cần ba bốn bước là bạn đã ở gói trả phí"), and scope the absolute (e.g. "khó nhất là …").
```

### m3 — MINOR: volatile exact counts inside an H2 heading

```text
Severity: MINOR
Location: H2 "Kết nối ứng dụng: hơn 9.000 so với 2.274 có phải điều quyết định?" (line 62)
Evidence: n8n.io/integrations shows "2274 integrations" today and n8n.io/vs/zapier still says "1000+"; Zapier's pricing page shows "9,000+ apps" while its own directory reports 10185. Both figures move continuously, and this one is inside a permanent heading (and the URL anchor).
Impact: Freshness/maintenance: the heading ages visibly faster than the body, and the body already qualifies both numbers with "hôm nay" and "đừng so con số" — the heading cannot.
Action: Move the counts out of the heading (e.g. "Kết nối ứng dụng: con số nào mới là điều quyết định?") and keep the dated figures in the first sentence of the section.
```

### m4 — MINOR: term handling in the apps section for a beginner audience

```text
Severity: MINOR
Location: line 58 ("bạn phải đọc được JSON"), lines 62-66 ("2.274 integration" vs "tích hợp sẵn/chính thức", and the API/webhook "đường vòng")
Evidence: `JSON` is not in `data/editorial-terminology.json` (only `json-schema`) and arrives unglossed at the exact point the article tells a non-tech reader what makes n8n hard. The concept "một ứng dụng nối với ứng dụng khác" carries three labels — "kết nối ứng dụng" (heading), "integration" (English, glossed nowhere), "tích hợp" (Vietnamese, 3×) — and the API/webhook workaround is priced but never pictured. `terminology.mjs check` reports no missing expansions, so the analyzer cannot reach this.
Impact: A beginner cannot picture the one barrier the section uses to separate the two tools, and the mixed labels for one concept make the apps section the least settled vocabulary in the article. The decision itself still lands (tra tên app của bạn trên cả hai).
Action: Gloss once — "JSON (dữ liệu dạng chữ có cấu trúc mà node hiện ra khi lỗi)" and "webhook (app này tự gọi sang app kia khi có việc mới)" — and pick one working label for the connection concept ("tích hợp") while keeping "integration" only where the vendor's own page title is meant.
```

### m5 — MINOR: sapo paragraph 3 previews the four headings

```text
Severity: MINOR
Location: sapo paragraph 3 (line 19): "Mình sẽ đi qua bốn thứ quyết định: cách hai bên tính tiền, bạn có tự dựng được không, chuyện kết nối ứng dụng và ai vận hành khi mọi thứ chạy thật."
Evidence: `blog-write/references/editorial-method.md#opening` gives the sapo three jobs and puts "a preview of the heading list" out of bounds; the four items map 1:1 to the four H2s that follow, in order.
Impact: Reads as a compact table of contents inside the sapo. Mild: the same sentence does real work as the contract to continue ("Bài này không xếp hạng ai nhất"), so the reader is not lost.
Action: Trim to what the piece settles rather than the running order — e.g. "Bài này không xếp hạng ai nhất, mình tách ra bốn thứ quyết định để cuối bài bạn tự trả lời được câu n8n hay Zapier hợp với mình."
```

### m6 — MINOR: mixed label inside the open-source correction

```text
Severity: MINOR
Location: line 76: "n8n không phải phần mềm mã nguồn mở theo định nghĩa của tổ chức Open Source Initiative. n8n dùng giấy phép Sustainable Use License, tức mã nguồn mở cho người đọc nhưng có ràng buộc thương mại…"
Evidence: docs.n8n.io/n8n-community-license says n8n is source-available under the Sustainable Use License and explicitly "we do not call ourselves open source"; the draft's gloss "mã nguồn mở cho người đọc" reuses "mã nguồn mở" one sentence after denying it, and the lexicon has no entry for source-available / fair-code (`terminology.mjs search "mã nguồn"` → no hits).
Impact: A beginner reading two adjacent sentences can conclude n8n is "open source but restricted", which weakens the correction the article is proudest of. Concept is not fully confused (the commercial restriction is stated).
Action: Reword the gloss to the standard contrast — "mã nguồn công khai để đọc, nhưng có ràng buộc thương mại" (source-available) — keeping "Sustainable Use License" as the named license.
```

### m7 — MINOR: where the data actually sits is missing, though the callout raises it

```text
Severity: MINOR
Location: callout ("bạn muốn dữ liệu nằm trên server của mình") and H2 "Tự host: khi nào bạn thật sự muốn tự vận hành?" (lines 74-80)
Evidence: The packet verified both facts and neither reached the draft: n8n Cloud hosts data in the EU (Frankfurt, Germany) — n8n.io/pricing FAQ "Is n8n secure? Where is my data stored?" — while Zapier hosts in AWS US, which n8n.io/vs/zapier states and zapier.com/compare/zapier-vs-n8n implies. "Data location" is one of the recurring questions in the sampled Vietnamese SERP.
Impact: Coverage, not correctness: the self-host section answers "you want your data on your own server" without ever saying where the cloud options put it, so a reader whose concern is exactly that gets no named answer. Nothing here is misleading, so this stays optional polish.
Action: Add one sentence to the self-host section with the primary sources — cloud plans both keep your data in the vendor's data centre (n8n Cloud in the EU, Zapier in the US); self-host is the only way to choose your own.
```

## Claim audit ledger

Reopened 2026-09-25. `verified` = reproduced against the source named; `corrected` = rewording needed; `needs human evidence` = only the owner can supply it.

| # | Claim in the draft | Source reopened | Status |
|---|---|---|---|
| 1 | Zapier bills a `task` per successful action step; triggers and polling never count; steps inside an error-handler path do count | help.zapier.com/hc/en-us/articles/8496196837261 (page updated 2026-08-21) | verified |
| 2 | One Zapier MCP tool call = 2 tasks | same page (product rate table) + zapier.com/pricing (rates) | verified |
| 3 | Zapier Free = 100 tasks/month, two-step Zaps only; Pro from $19.99/mo billed annually ($29.99 monthly) at 750 tasks; 2,000-task tier $49/mo annual | zapier.com/pricing (`last_updated_at: 2026-09-25`) | verified |
| 4 | Zapier connections via webhooks start at Pro | zapier.com/pricing, Integrations feature row | verified |
| 5 | Zapier states 9,000+ apps on its pricing page | zapier.com/pricing prose + plan cards | verified |
| 6 | Zapier self-describes SOC 2 Type II, with SSO / audit log / role-based access from the Team plan | zapier.com/compare/zapier-vs-n8n (published 2026-09-16); pricing table (SAML SSO, Audit log = Team) | verified |
| 7 | n8n: "An execution is a single run of your entire workflow. It doesn't matter how many steps…" | n8n.io/pricing FAQ | verified |
| 8 | n8n Cloud starts at €20/month for 2.5k executions with unlimited users and workflows | n8n.io/vs/zapier | verified |
| 9 | n8n Cloud trial = 14 days with Pro features and 1,000 executions; on expiry the workspace is deleted; 90 days to download workflows; no free cloud plan | docs.n8n.io/deploy/use-n8n-cloud/start-your-free-trial.md | verified |
| 10 | Self-hosted Community edition is free; SSO, environments, and Git version control need a paid plan; self-hosting has no execution cap | docs.n8n.io/choose-how-to-use-n8n.md; n8n.io/pricing FAQ (Business is self-hosted only) | verified |
| 11 | n8n is not OSI open source: Sustainable Use License (fair-code), and you may not offer it to others as a service | docs.n8n.io/n8n-community-license | verified (wording of the gloss: see m6) |
| 12 | n8n's directory shows 2,274 integrations incl. community-built nodes, while n8n's own comparison page still says 1,000+ | n8n.io/integrations/ ("2274 integrations"); n8n.io/vs/zapier ("1000+ integrations") | verified |
| 13 | n8n's Webhook node is core on all plans | n8n.io/vs/zapier, Webhooks row | verified |
| 14 | Neither vendor ships an official Zalo OA integration; n8n has no Zalo node page; neither MISA nor KiotViet is an n8n integration | n8n.io/integrations/zalo/ 404, …/misa/ 404, …/kiotviet/ 404; docs.n8n.io/llms.txt grep → no Zalo; zapier.com/apps/zalo[-oa|-integration]/integrations 404; zapier.com/api/v4/apps/search → no match | verified |
| 15 | Vietnamese users can still connect Zalo via API calls or a community node | npm registry: `@rtawebteam/n8n-nodes-zalo` (latest 1.0.3, last published 2023-06-19) | verified (article wisely does not claim recency) |
| 16 | n8n has an AI Agent node, an MCP Server Trigger, and local models via Ollama; Zapier's AI steps are billed by model tier | n8n.io/vs/zapier (AI automation row); docs.n8n.io MCP trigger page; help.zapier.com AI-by-Zapier rates | verified |
| 17 | Shop arithmetic: 20 orders/day × 30 = 600 orders; 3 tasks each = 1,800 tasks; 1 execution each = 600 executions; 1,800 fits Zapier's 2,000-task tier at $49/mo annual, 600 fits n8n's Starter 2,500 at ~€20 | recomputed; zapier.com/pricing tier table; n8n.io/vs/zapier | verified (analysis, labeled as such in the article) |
| 18 | "Mấy bài so sánh tiếng Việt hay hứa rẻ hơn mười lần… chỉ đúng khi so bản tự host với một gói Zapier đắt" | no vendor claims 10×; consistent with the article's own table (~2.5× cloud-to-cloud) and the SERP sample in the packet | verified as author analysis, correctly scoped |
| 19 | Zapier acknowledges that n8n workflows using code or HTTP "might require more manual rebuilding" | zapier.com/compare/zapier-vs-n8n FAQ | verified as written, **misapplied in direction** in the migration FAQ → corrected (m1) |
| 20 | Time needed to operate a self-hosted instance | no measurement exists; body carries `[CẦN NGUYÊN BỔ SUNG]` | needs human evidence |
| 21 | (Absent) n8n Cloud data in Frankfurt/EU; Zapier data in the US | n8n.io/pricing FAQ; n8n.io/vs/zapier | absent from the draft → coverage note (m7) |

No claim was removed and no unsupported claim was strengthened. Nothing in the draft asserts first-hand experience, a test, a benchmark, or a screenshot.

## AEO/GEO and discovery audit

- **AEO (HIGH).** Every material reader question owns exactly one section, with a direct qualified answer at the section start, followed by the nuance: cost unit (`task` vs `execution`), ease of building, app coverage, who operates it, free tier. Extracted passages keep subject, scope, conditions and version because each sits beside its vendor page; the FAQ answers leftovers (migration, AI, free tier) rather than restating the callout. Steps/tables reflect the natural shape (one 5-row comparison table; no lists pretending to be explanations). No `nosnippet` / `data-nosnippet` / `max-snippet` is relevant to a Markdown draft, and no FAQPage schema is required by the repo contract.
- **GEO (MEDIUM).** Discovery: the live site is indexable and AI-crawler-positive — `https://nguyennlt.com/robots.txt` allows `*` and explicitly allows `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Google-Extended`; `sitemap-index.xml`, `sitemap-0.xml`, `rss.xml`, and `llms.txt` all return 200 (note: `/sitemap.xml` itself 404s, but robots declares the index, so this is consistent, not a defect). Retrieval: topic focus and entity naming are consistent (n8n, Zapier, Zapier MCP, execution, task, Sustainable Use License), all important information is text, and the four internal links land on live posts. Citation fidelity: passages are claim-sized with the primary source beside each number and price — the one gap in that pipeline is the missing access date (M1), which is precisely the qualifier a citing system would otherwise lose. Measurement: nothing in the article promises ranking, snippets, citations, or traffic, and I make no such promise here.
- **E-E-A-T / Trust.** Who: byline `nguyennlt` (Nguyên), personal blog, `author` matches the schema default. How: the article's evidence is vendor documentation and vendor pricing pages, and the packet records the research date; the draft does not claim any test. Why: to help a beginner choose without reading ten comparison posts, stated in the sapo. Experience: none claimed, correctly — the identity file records no n8n/Zapier history and `first-hand: không` was confirmed. No disclosure is owed (GoClaw/Dewee irrelevant here). No fabricated credential, no imported identity.

## Validation evidence

Run against `/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills` (read-only: nothing in the repo was written; the draft was not modified):

```bash
node .agents/skills/blog-audit/scripts/analyze-article.mjs plans/260925-1511-loosen-blog-skills/reports/drafts/n8n-hay-zapier/B.md
node scripts/terminology.mjs check  plans/260925-1511-loosen-blog-skills/reports/drafts/n8n-hay-zapier/B.md
```

Results are transcribed in *Structural metrics* above: the only review signals were em dash ×4 and exclamation ×4, and every analyzer excerpt proves they come from the four contracted `<!-- IMAGE: … -->` placeholder lines, not from prose (out of scope per this audit's contract). Terminology: no missing English expansions, no false-friend glosses.

Additional verification performed:

- External links, live status, all `200`: help.zapier.com/…/8496196837261, zapier.com/pricing, n8n.io/pricing/, n8n.io/integrations/, docs.n8n.io/choose-how-to-use-n8n, docs.n8n.io/n8n-community-license.
- Internal links resolved to live posts (`draft: false`): `src/content/blog/ai/2026-08-26-security-cho-ai-agent.md`, `…/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md`, `…/2026-08-04-vi-sao-ai-agent-can-platform-thay-vi-prompt.md`, `…/2026-08-19-agent-loop-la-gi.md` — routes match `src/content.config.ts` (`stripDatePrefix`) and `src/pages/[category]/[slug].astro` (`!data.draft`). Anchor text is descriptive and non-repeating, and each target matches the sentence that carries it (the security post does cover prompt injection, tool permission, sandbox).
- Arithmetic recomputed (Claim 17). Frontmatter validated against `src/lib/content-schema.ts`. Title 63 ≤ 120, description 136 ≤ 160.
- Excluded by contract, not assessed: visuals/images and any manifest (none exists; the `<!-- IMAGE: … -->` placeholders are intentional and the analyzer signals they cause are ignored), Draft PR / rendered page / repo-wide validation (§13), `draft: true`, owed reverse links on other posts, route collision with a live post.

## Human evidence required

1. **Operator time for a self-hosted n8n instance** (line 80). The paragraph is the only place the article needs a measurement it cannot source, and it currently reads "mình chưa đo được … [CẦN NGUYÊN BỔ SUNG]". Either Nguyên supplies a real figure (his own or a cited one) or the sentence is deleted before publication — a reader must not meet the marker. This is a resolution request, not a graded finding: the marker is the site's contract-prescribed placeholder and its presence is honest, not fabricated.

## Learning notes

| Finding | Class | Skill / section | Note |
|---|---|---|---|
| M1 — no access date on volatile vendor numbers | `execution-miss` | `blog-write/references/editorial-method.md` (Brief card) | The brief line and the packet's own note ("All prices carry the access date") both existed; the draft dropped it. Watch for recurrence: a confirmed risk line that adds a sourcing requirement should be re-checked in the draft's final lint pass. |
| m1 — citation used in the wrong direction | `execution-miss` | `blog-write/references/editorial-method.md#research-and-evidence` (evidence hierarchy) | A source was paraphrased faithfully but attached to the reverse claim; a "does this source speak about this direction?" step would catch it. |
| m2 — same fact restated three times | `execution-miss` | `editorial-method.md#originality` | "Remove duplicated claims" exists; the near-verbatim second pass was not caught by the analyzer. |
| m3 — volatile counts inside an H2 heading | `skill-gap` | `editorial-method.md#structure` | The skill says nothing about expiry-prone numbers in permanent headings; the same risk applies to any price/count in a title or anchor. Touches freshness/Trust, so it promotes on first occurrence. |
| m4 — `JSON` and the webhook workaround unreachable by tooling | `tool-bug` | `data/editorial-terminology.json` + `blog-audit/scripts/analyze-article.mjs` (`analyzeVoiceProxies`) | The unglossed-initialism check only inspects `keep-english` lexicon terms whose `workingTerm` matches `^[A-Z]{2,6}$`; plain `JSON` is absent from the lexicon (only `json-schema` exists), so the analyzer reports `unglossed initialisms=0` while a beginner-facing `JSON` sits unglossed. Add the term (or a general all-caps token check) with a behavior test. |
| m5 — sapo previews the four H2s | `model-variance` | `editorial-method.md#opening` | One-off; the sentence also carries the contract, so it is borderline by design. |
| m6 — "mã nguồn mở cho người đọc" for source-available | `skill-gap` | `data/editorial-terminology.json` + `blog-write/references/vietnamese-terminology.md` | The lexicon has no fair-code / source-available entry, so the correction of a common Vietnamese-SERP error leans on an improvised label. Worth one glossary line: source-available → `mã nguồn công khai`, never `mã nguồn mở`. |
| m7 — data-location facts verified in the packet but absent from the draft | `model-variance` | `editorial-method.md#intent-model` | Coverage judgement rather than a rule break; note only. |

## Unresolved questions

1. Whether the owner wants the access-date line (M1) as a single dated sentence near the first price or repeated beside each number — either satisfies the brief line; I recommend the single dated sentence plus the existing "mở trang giá trước khi trả tiền" instruction.
2. Whether the dataset figures may stay in the H2 heading (m3) for scanability; my recommendation is to remove them from the heading but keep them dated in the section's first sentence.
