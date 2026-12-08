Verdict: REVISE

Candidate: `src/content/blog/ai/2026-08-04-vi-sao-ai-agent-can-platform-thay-vi-prompt.md` (worktree branch `post/vi-sao-ai-agent-can-platform-thay-vi-prompt`, uncommitted, `draft: true`). Prior version: `git show HEAD:<same path>` (live 4,752-word article). Audit date: 2026-09-27. Independent auditor, read-only pass.

## Decision summary

- The rewrite does what the confirmed brief asked. It reads as a plain, example-led TOFU explainer for a non-tech beginner. It keeps one hypothetical shoe-shop refund agent from the sapo to the close and says once that the example is invented (L21). It uses mình/bạn throughout, has one metaphor pair with a scope sentence (L39), and makes no GoClaw or Dewee mention, so no disclosure is triggered. It covers the must-answer sub-intents from the SERP report: a definition of platform that says you need not buy one (L15–16, L33), a "hỏi gì khi dùng nền tảng có sẵn" block, and a misconception table.
- I reopened every external source on 2026-09-27. 21 of 23 attributed claims hold as written. Two are unsupported or stretched (see MAJOR-2 and MINOR-4).
- **Two MAJOR findings block PASS.** Both have small fixes, so the verdict is REVISE, not BLOCK:
  1. **MAJOR-1:** the article's decision rule ("when do I need how much platform?") is stated four incompatible ways across the callout, the "Có cần dựng" H2, the Mức 3 H3, and the three-levels image and caption.
  2. **MAJOR-2:** misconception row 1 states "việc cải thiện do con người làm" as *Thực tế* under a source link that does not support it.
- There are no BLOCKER findings. Trust, identity, disclosure, sourcing and visual provenance are sound.
- Rendered-page checks were not possible because the candidate is `draft: true` and draft posts get no static route. See Limitations.

## Findings (by severity)

### BLOCKER

None.

### MAJOR

**MAJOR-1: The decision rule for how much platform is needed contradicts itself**
- **Severity:** MAJOR. Rules `claim-passages-accurate`, `definitions-stable` ("every conclusion follows from the stated evidence") and `limits-and-alternatives`.
- **Location:** callout L18, H2 "Có cần dựng…" L136, H3 Mức 3 L148, image `three-levels.webp` (arrow label) and its caption L152.
- **Evidence:**
  - L18: the callout says you need a platform "Khi agent tự chạy **nhiều bước**, ghi dữ liệu, chuyển tiền hoặc làm việc khó hoàn tác" (step count is a trigger).
  - L136: the body says "Hãy quyết theo rủi ro của hành động, **không theo số bước**" (step count is explicitly *not* the criterion).
  - L148: Mức 3 is triggered by "Khi **số agent tăng**" (scale, per IBM), not by action risk.
  - The image draws one arrow labelled "rủi ro hành động tăng" running up to Mức 3. The L152 caption says "Chỉ leo lên bậc cao hơn khi hành động của agent rủi ro hơn."
  - The refund agent moves money, the highest-risk action named in the article, yet it "dừng ở mức 2". By the image and caption's own rule it should sit at the top.
  - L136 also says "Từ đó có 3 mức dừng" right after the OpenAI tool-risk sentence. That reads as if OpenAI's low/medium/high tool rating produces these three levels. It does not: the levels are the author's framework (Mức 3 comes from IBM and is about scale).
- **Impact:** This section is where the reader decides. A reader with one money-moving agent is told by the caption to climb to a shared multi-agent platform, which is exactly the over-building the article warns against (L154, L204). A reader with a multi-step read-only agent gets "cần platform" from the callout and "không theo số bước" from the body. Neither can retell the rule. An AI extractor quoting the callout bullet or the caption would carry a rule the body contradicts.
- **Action (smallest correction):**
  - Make the rule two-axis and say so once at L136: action risk moves you from Mức 1 to Mức 2, and the number of agents or teams sharing the same controls moves you from Mức 2 to Mức 3.
  - Replace "Từ đó có 3 mức dừng" with wording that marks the levels as the article's own split, for example "Mình chia thành 3 mức dừng…".
  - Callout L18: drop "tự chạy nhiều bước" as a standalone trigger, or qualify it to match FAQ L198. For example: "Khi agent ghi dữ liệu, chuyển tiền hoặc làm việc khó hoàn tác; agent chạy nhiều bước thì ít nhất cần giới hạn và nhật ký".
  - Caption L152: "Từ mức 1 lên mức 2 khi hành động rủi ro hơn; lên mức 3 khi nhiều agent cần dùng chung một bộ kiểm soát. Agent hoàn tiền của shop giày dừng ở mức 2."
  - Regenerate or edit `three-levels.webp` so the arrow label is not "rủi ro hành động tăng" across all three steps. Either use two labels (steps 1→2 "rủi ro hành động", steps 2→3 "số agent dùng chung") or remove the arrow label. Update the alt text and the manifest `groundTruth` to match.
  - Rerun only the affected layers: the three-levels visual and this H2.

**MAJOR-2: An unsupported "Thực tế" claim sits under a source link**
- **Severity:** MAJOR. Rules `never-fill-sourcing-gaps`, `claim-passages-accurate`, `source-hierarchy-and-claim-types`.
- **Location:** misconception table, row 1 (L175).
- **Evidence:**
  - The cell reads "Mỗi lần gọi model là [độc lập](conversation-state); agent chỉ nhớ khi hệ thống lưu và gửi lại thông tin, **còn việc cải thiện do con người làm**".
  - The OpenAI conversation-state page supports only "each text generation request is independent and stateless" (reopened 2026-09-27). Nothing in it, or anywhere in the fact sheet, supports the third clause.
  - The third clause is also too absolute. Memory features and automated eval or fine-tune pipelines improve behaviour without a person making each change. The writing packet L175 already carried the clause with an S13 tag the source does not back, so the draft inherited the gap.
- **Impact:** The column header "Thực tế" plus a primary-source link signals a verified fact. A reader, or an AI answer quoting this row, would attribute an unsupported generalisation to OpenAI.
- **Action:** Cut ", còn việc cải thiện do con người làm". If the row needs a close, use wording the source supports, such as "…agent chỉ nhớ khi hệ thống lưu và gửi lại thông tin, nên nó không tự giỏi lên sau mỗi lần dùng." Or label it clearly as the author's analysis without the link.

### MINOR

1. **Cut cause "chưa đủ" (L37).** "…nên prompt vẫn bắt buộc, chỉ là chưa đủ." The rule `clarity-no-dangling-thought` names exactly this pattern. The reader can infer the missing object from the title and L33, so the impact is low. Fix: "…chỉ là chưa đủ để agent làm việc thật."
2. **Length is over the confirmed target.** The target is 2,200–2,600 words (plan L15). Prose without URLs, alt text and captions is 2,766 whitespace tokens; with alt text and captions it is 3,081 (analyzer reports 3,005). This is not a pass condition (`no-vanity-pass-conditions`). The over-run comes mostly from content repeated in the misconception table (rows 2–4 restate L88, L120 and L53) and from repeated source links. Fixing MAJOR-2 and item 3 trims some. Optional: shorten each table row to the correction alone and drop the relinks.
3. **The same destination is linked many times** (`link-once-per-destination`, lint). The OpenAI practical guide is linked 5× (L37, L114, L120, L136, L176), Anthropic 3× (L35, L53, L178), and OWASP LLM07, Microsoft and conversation-state 2× each. The L114/L120/L136 relinks sit in adjacent sections making claims from the same guide. Fix: keep the first link in each H2 at most; in the table, keep links only where the row makes a claim the body did not.
4. **Anthropic quote stretched (L178).** "Anthropic lưu ý nhiều pattern làm được bằng vài dòng code". In the source this sentence is about calling LLM APIs directly instead of using a framework ("many patterns can be implemented in a few lines of code"), and the patterns are agentic workflow patterns. Placed under "Platform là tập năng lực", it implies that platform capabilities (state, approval, trace, eval) take a few lines, which contradicts Mức 2 (L144). Fix: "Anthropic khuyên bắt đầu bằng gọi thẳng API, vì nhiều pattern agent chỉ cần vài dòng code".
5. **Beta qualifier sourced from an unlinked page (L132).** "…dù phần theo dõi vẫn ở bản Beta". The linked core-concepts page does not say Beta; the production-monitoring page does ("This feature is in Beta", last updated Sep 15, 2026). Fix: attach the link https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/production-monitoring to "bản Beta", or drop the qualifier together with the monitoring detail.
6. **Callout shape.** The callout has two defining sentences plus four bullets. The format is either 2–4 sentences, or one sentence plus at most four bullets (`opening-callout-and-h1`, `callout-qa-form`). Reader impact is nil. Fix: merge into one sentence, for example "Prompt dặn model phải làm gì trong một lượt, còn platform là các năng lực quanh model giúp AI Agent làm việc thật: …".
7. **Running example opens in the sapo** (owner taste `sapo-no-example-drift`). Sapo paragraphs 1–2 are the shoe-shop scene. The packet placed it there deliberately and the scene is labelled hypothetical, but the owner rule says to start the running example in the first mechanism section. Fix if Nguyên wants the taste applied: shorten the sapo to the "good prompt, demo fine, real work breaks" contrast in 2–3 sentences, and move "Giả sử một shop giày…" to the lead of H2 "Agent hoàn tiền hỏng ở đâu".
8. **H2 bridge is one sentence** (L92; `h2-h3-bridge`, `visuals-licensed-slots` slot 2 expects a 2–3 sentence bridge). "Sáu mục dưới đây đi theo đúng 6 dòng của bảng trên." only announces progress. Fix: add one sentence naming the grouping criterion, for example "Mỗi mục là một thứ nằm ngoài model, chạy bằng code hoặc bằng người, nên agent không thể bị dụ bỏ qua."
9. **Three-levels image sits inside H3 Mức 3** (L150). It is licensed (slot 3), but it summarises all three levels and the manifest `section` says the H2. Fix: move it to after the H2 bridge L136, before `### Mức 1` (slot 2). This also fits the MAJOR-1 regeneration.
10. **Vendor questions don't follow the order of the six things** (L160–165). The list goes quyền, duyệt, lỗi/trùng, trace, trần, eval, while the H3 order is nhớ, quyền, dừng, người, ghi lại, kiểm thử. L158 says "có lo đủ 6 thứ ở trên", so a reader trying to map them has to reshuffle. Fix: reorder to the H3 order.
11. **Jargon without a gloss for a beginner:** "state" inside the checkpoint gloss (L102, "bản chụp state"), "system prompt" (L88, L177), "codebase" (L144), "framework" (L190). Fix: "bản chụp tiến độ", "system prompt (lời dặn nền gửi kèm mọi lượt)", "trong một codebase" → "trong cùng một phần mềm", "framework (bộ khung viết sẵn)".
12. **"mình" in H3 L98 means the agent.** "Nhớ mình đang làm tới đâu" uses mình for the agent, while mình is the writer everywhere else (`name-the-referent`). Fix: "Nhớ đang làm tới đâu" or "Agent nhớ mình đã làm tới đâu".
13. **Mixed digits and words for small counts:** "3 phần" (L37), "6 dòng" (L92), "2 lý do" (L120), "3 mức" (L136), "6 thứ" (L158, L190) sit beside "Sáu thứ" and "Sáu mục". Fix: pick one form for counts under ten.
14. **Self-deprecating line is a light first-hand claim** (L23: "Mình cũng từng tin… Bản dài nhất của mình chủ yếu chỉ dài hơn chứ không giỏi hơn."). The packet allows ordinary-habit humour, and the line makes no claim about agents. But the identity file says "Hiện trường mình chỉ khi là thật", and nothing records that Nguyên confirmed it. Action: Nguyên confirms it is true of him, or cut the second sentence. See Open questions.
15. **H2 swap test.** "Nếu dùng một nền tảng agent có sẵn…" and "Những hiểu lầm hay gặp" could swap order without changing the argument (`h2-chain-and-joints`). Both answer distinct SERP sub-intents, so the reader impact is small. Optional fix: open the misconception H2 with the joint the packet planned ("some beliefs keep people from asking these questions").
16. **Sibling reverse-link promises weakened by the rewrite** (`revision-content-diff`).
    - `multi-agent-orchestration-la-gi` L37 and L123 say "Mình đã viết riêng / viết kỹ" about orchestration for a single agent. The new article covers it in one JetBrains sentence (L116).
    - `goclaw-la-gi` L75 promises "Cách phân tầng prompt / harness / runtime". The new article gives it one paragraph (L41).
    - The links resolve, but the anchor text overpromises. Fix: soften those sibling sentences ("mình có nhắc trong bài…"), in the same PR.

### Checked, not findings

- **Analyzer "Repeated dash-as-pause punctuation" (4 spaced hyphens):** all four are the callout list markers `> - ` at L16–19. This is the false positive already logged in `.editorial/learnings.jsonl`. There are no em or en dashes.
- **Analyzer exclamation = 0; image `![` not counted this run.** Manual check: no `!` in the prose.
- **Sapo count = 3, invitation close = yes.** Confirmed manually: L21, L23 and L25; the callout lines are not counted.
- **Terminology "Missing English expansions: API":** false positive. The body has no "API" token; the match comes from the URL path `developers.openai.com/api/docs/…`. Worth logging as a terminology.mjs tool bug.
- **six-failures image placed after the table (L84), not right after the opening paragraph of an H3-less H2:** it sits directly under the table it illustrates. That helps the reader; I did not grade it.
- **ogImage crop:** the hero is 1536×864 (16:9) with focal point and safe area 0.04–0.96 recorded in the manifest. A 1.91:1 crop trims about 3.5% top and bottom, inside the safe area.
- **Manifest privacy:** the full manifest is under `plans/visuals/`, outside `public/`, and the repo `nguyennguyenit/nguyennlt.com` is PRIVATE (`gh repo view`).

## Claim ledger (claim → source → status)

All sources reopened 2026-09-27. HTTP 200 for all except openai.com (403 to curl; verified against the official PDF mirror `cdn.openai.com/…/a-practical-guide-to-building-agents.pdf`, extracted with pdftotext).

| # | Loc | Claim | Source | Status |
|---|---|---|---|---|
| 1 | L35 | Workflow = model and tool follow predefined code paths; agent = model directs its own process and tool use | Anthropic, Building effective agents ("predefined code paths", "dynamically direct their own processes") | verified |
| 2 | L37 | Agent has 3 core components: model, tool, instructions | OpenAI guide ("three core components: Model, Tools, Instructions") | verified; "phần lớn lời hướng dẫn nằm trong prompt" is author inference, fine |
| 3 | L41 | Cloudflare's own layering: harness = what the agent does each turn; runtime = durable over time and failures | Cloudflare Harnesses ("what does this agent do on each turn?"; "how does it stay durable?") | verified; "qua thời gian và lỗi" is a fair gloss of "durable"; scoped as Cloudflare's own |
| 4 | L53 | Find the simplest solution; add complexity only when needed; may mean no agent | Anthropic ("simplest solution possible… not building agentic systems at all") | verified |
| 5 | L55 | Use the lowest complexity that reliably meets requirements; if prompt engineering solves it, no agent needed | Microsoft Learn ("lowest level of complexity that reliably meets your requirements"; "If prompt engineering can solve the problem, you don't need an agent") | verified |
| 6 | L88, L177 | Critical controls (privilege separation, authorization bounds) must not be delegated to the LLM, via system prompt or otherwise | OWASP LLM07:2025 | verified |
| 7 | L100, L175 | Each text generation request is independent and stateless | OpenAI conversation-state ("each text generation request is independent and stateless") | verified |
| 8 | L102 | Checkpoint lets a run resume from the last successful step or pause for a human | LangGraph checkpointers ("restart your graph from the last successful step"; human-in-the-loop) | verified |
| 9 | L104 | Stripe idempotency key: retry after network error does not run the operation twice | Stripe API docs | verified |
| 10 | L108 | Put authorization in downstream systems instead of letting the LLM decide | OWASP LLM06:2025 ("Complete mediation… Implement authorization in downstream systems") | verified |
| 11 | L114 | Exit conditions: tool call, structured output, error, max turns | OpenAI guide | verified |
| 12 | L114 | Set iteration limits to avoid endless tool calls | Microsoft Learn ("To guard against infinite tool-call loops, set iteration limits") | verified |
| 13 | L116 | Orchestration also applies to a single agent: tracking done steps and when to stop | JetBrains ("It applies to single-agent systems, too… when to stop") | verified; vendor explainer, used as illustration |
| 14 | L120 | Two primary human-intervention triggers; examples: cancel orders, authorize large refunds, payments | OpenAI guide | verified |
| 15 | L120 | Guardrails as layered defense | OpenAI guide ("Think of guardrails as a layered defense mechanism") | verified |
| 16 | L132 | Same scorer in offline eval and live monitoring | Databricks core-concepts ("The same scorer works in offline evaluation and in live production monitoring") | verified |
| 17 | L132 | Monitoring still Beta | Databricks production-monitoring page (not linked) | verified, wrong page linked → MINOR-5 |
| 18 | L136 | Rate each tool's risk: read-only vs write, reversibility, permissions, financial impact | OpenAI guide ("Tool safeguards") | verified |
| 19 | L136 | "Từ đó có 3 mức dừng" (implies derived from OpenAI) | none; author framework | corrected needed → MAJOR-1 |
| 20 | L148 | As agent count grows, orgs increasingly need centralized management; many adopt a control plane connecting orchestration, governance, monitoring | IBM Think ("increasingly need centralized ways"; "many are adopting agent control planes… connects orchestration, governance and monitoring") | verified |
| 21 | L175 | "việc cải thiện do con người làm" | none (conversation-state does not support it) | removed/needs rewrite → MAJOR-2 |
| 22 | L178 | Many patterns can be done in a few lines of code | Anthropic (context: using LLM APIs directly vs frameworks) | stretched → MINOR-4 |
| 23 | L194 | OpenAI: maximize a single agent first | OpenAI guide ("maximize a single agent's capabilities first") | verified |
| 24 | L21–23 | Hypothetical shoe shop, labelled as invented | n/a | fine as hypothetical |
| 25 | L23 | Writer once believed longer prompts fix things | none (personal) | needs human evidence → MINOR-14 |

The fact-sheet corrections were all applied in the candidate: LangGraph now links `/checkpointers`, Databricks cites core-concepts with no stale date, IBM wording is softened, and the JetBrains wording is scoped. The dropped sources (AWS, Google Cloud) were removed along with their claims, as the plan intended.

## Evidence (analyzer, terminology, validator, render)

**`analyze-article.mjs <candidate> --base <HEAD version>`**

| Metric | Result |
|---|---|
| Words | 3005 (base 4752, −36.8%) |
| Paragraphs | 52, longest 94 words |
| Headings | H1 0, H2 9, H3 13 |
| Images | 5, 0 missing alt |
| Links | 8 internal, 21 external |
| Dashes | em 0, en 0, spaced hyphen 4 (false positive, callout markers) |
| Punctuation | quote spans 4, short labels 0; `, và` 0 (base 17); exclamation 0 |
| Voice | mình 6, bạn 8; unglossed initialisms 0 (base 3) |
| Opening | callout present; sapo 3, invitation close yes |
| Structure | bridges none missing; image placement issues none |
| Close and FAQ | last H2 "Kết luận: …"; FAQ H2 "Câu hỏi thường gặp" before the close |
| Metadata | title 55 chars, description 137 chars |

Review signals: same destination linked ≥3 (MINOR-3); "repeated dash-as-pause" (false positive).

- **Manual body count:** 2,766 prose tokens excluding URLs, alt text and captions; 3,081 including alt text and captions.
- **`terminology.mjs check`:** no false-friend glosses. "Missing API expansion" is a false positive (URL path). The glosses present match the lexicon: harness, idempotency, prompt engineering, guardrail, control plane, LLM.
- **`validate-visual-manifest.mjs`:** exit 0. There are 5 decisions, all `asset`, route imagegen (Codex gpt-5.5), factual and accessibility `pass`, and the hero `homepageSuitable: true`. The raw manifest carries groundTruth evidence, focal point and safe area, and limitations (resized from 1672×941 and flattened on #FAFAFA).
- **Visual inspection (each file viewed):** all 5 are 1536×864 WebP, 74–114 KB.
  - The Vietnamese label text is correctly spelled in all five.
  - None has fabricated metrics, logos, UI or version strings.
  - The alt text and captions match what each image shows, and each caption stands as a claim without the image.
  - The only factual problem is the three-levels arrow label (MAJOR-1).
  - The refund-flow diagram shows no "owner declines" branch. That is acceptable for an illustration because the text does not claim one.
- **Internal links:** the 6 targets exist with `draft: false`: ai-agent-khac-chatbot-o-diem-nao, harness-engineering-la-gi, memory-trong-ai-agent-context-window, security-cho-ai-agent, agent-loop-la-gi, multi-agent-orchestration-la-gi. The last two CTA links answer questions the close raises. 8 siblings link back (anchor accuracy: MINOR-16).
- **External links:** all 12 unique destinations resolve. openai.com returns 403 to curl because of bot protection; its content was verified through the official PDF.
- **Frontmatter:**
  - It uses only known fields. pubDatetime is unchanged, `modDatetime: 2026-09-26T21:00:00Z` is not in the future, `draft: true`, the author is `nguyennlt`, and the title is unchanged.
  - modDatetime is justified by a substantive rewrite. Reset it to the actual publish time when flipping `draft`.
- **Render:** not run (see Limitations).

## Learning notes (BLOCKER/MAJOR causes, repeated MINOR, rule id that allowed it)

- **MAJOR-1:** class `input-gap`, skill `blog-write` → outline/writing packet.
  - Packet L146 set "decide by risk of the action, not the number of steps", while packet L157 defined Mức 3 by agent count. The callout spec allowed "khi agent tự chạy nhiều bước".
  - The visual brief then encoded one "rủi ro hành động tăng" axis across all three levels.
  - Rules that should have caught it upstream: `definitions-stable`, `claim-passages-accurate`. The `blog-visuals` groundTruth check (`visuals-brief-per-candidate-with-evidence`) passed the arrow because each level had a source, but no source backs the axis.
  - Proposed lesson: when an outline presents a staged framework, name the criterion for each transition explicitly and check that the callout, captions and visuals use the same criterion.
- **MAJOR-2:** class `input-gap`, skill `blog-write` → writing packet evidence map.
  - Packet L175 attached S13 (conversation-state) to a three-part claim that S13 supports only in part. The draft model faithfully copied it.
  - Rule `never-fill-sourcing-gaps` / `claim-inventory-and-ledger` should apply at packet time: one source tag per sub-claim.
- **Repeated MINOR:** repeated relinks of the same source (MINOR-3), also flagged on n8n-la-gi. Rule `link-once-per-destination` is lint only. Consider a packet instruction to link each source once per H2.
- **Tool bugs:**
  - `terminology.mjs` matches lexicon terms inside URL paths ("API" from `/api/docs/`). Class `tool-bug`, skill `blog-write`.
  - The existing `analyze-article.mjs` callout-marker false positive recurred. It is already logged, so I did not add a new entry.

## Limitations

- **No rendered-page verification.** The candidate is `draft: true`, so no static route is generated. Not checked: route, HTTP status, canonical, OG/Article schema, sitemap/RSS, TOC, table semantics, image rendering, keyboard/landmarks, and light/dark or mobile layout (`rendered-page-verification`, `rendered-accessibility`, `structured-data-matches-visible`, `live-url-fetchable-and-indexable`). These must run on the `draft: false` publication candidate before PASS can stand.
- `tests/e2e/blog-post-render.spec.ts` was modified in the worktree to expect 5 captions and the new hero. It will not pass while the post is `draft: true`. I did not run it (project-wide validation is out of scope for this audit).
- The Google Vietnam SERP was not reachable in research (Brave proxy only); I relied on `reports/serp.md` and did not rerun it.
- openai.com HTML returned 403 to curl. The OpenAI guide claims were checked against the official PDF on cdn.openai.com (last-modified 11 Apr 2025), which the HTML page mirrors per the fact sheet.
- I could not verify that the five images were shown to Nguyên in chat (`images-shown-in-chat-before-audit`). That is a precondition for flipping `draft`, not something this file audit can observe.

## Open questions

1. Nguyên: is the sapo line "Mình cũng từng tin prompt chưa ổn thì cứ viết dài thêm. Bản dài nhất của mình chủ yếu chỉ dài hơn chứ không giỏi hơn." true of you? If not, cut the second sentence (MINOR-14).
2. Nguyên: apply owner taste `sapo-no-example-drift` here (move the shoe-shop scene out of the sapo), or keep the packet's choice? (MINOR-7)
3. Main: confirm the five production images (after the MAJOR-1 fix to `three-levels.webp`) were shown to Nguyên in chat before the `draft: false` flip.
