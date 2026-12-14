Verdict: PASS (source level; the rendered-page gates are still open, see Limitations)

Round 2 re-audit of the layers touched by revise round 1. Candidate: `src/content/blog/ai/2026-08-04-vi-sao-ai-agent-can-platform-thay-vi-prompt.md` (worktree, `draft: true`). Audit date: 2026-09-27. Round 1 report: `reports/blog-audit.md`.

## Decision summary

- Both round-1 MAJOR findings are resolved in the article, the regenerated image, the alt text and caption, and the manifest.
- No new BLOCKER or MAJOR was introduced.
- Five MINOR items remain. None of them blocks publication.
- PASS applies to source, claims, voice, structure, links and visuals. The rendered-page checks must still run on the `draft: false` publication candidate before merge.

## Round-1 findings: status

| Finding | Status | Evidence |
|---|---|---|
| MAJOR-1: inconsistent decision rule | **Resolved** | Callout L18 now names write/money/irreversible as the trigger, plus "Agent chỉ đọc mà chạy nhiều bước thì ít nhất cần giới hạn và nhật ký", which matches FAQ L198. L136 sets two axes: moving from mức 1 to 2 depends on action risk ("không phải số bước"), and moving from 2 to 3 depends on how many agents or teams share one set of controls. "Mình chia thành ba mức dừng" marks the levels as the author's split, not OpenAI's. `three-levels.webp` (viewed, 1536×864) now has two arrows labelled "rủi ro hành động" and "nhiều agent dùng chung". The text is legible and correctly spelled, with no fabricated elements. The caption (L140) and alt text (L138) state the same two-axis rule. The manifest section and limitations were updated. The refund agent stopping at mức 2 is now consistent. |
| MAJOR-2: unsupported "Thực tế" clause | **Resolved** | Row 1 (L175) now reads "…agent chỉ nhớ khi hệ thống lưu và gửi lại thông tin, nên nó không tự giỏi lên sau mỗi lần dùng". The row makes no human-improvement claim, and the "nên" presents the conclusion as an inference from the sourced statelessness claim (L100, OpenAI conversation-state). |
| MINOR-1 "chưa đủ" | Resolved | L37 "chưa đủ để agent làm việc thật" |
| MINOR-2 length | **Open, worse** | See R2-MINOR-1 |
| MINOR-3 relinks | Mostly resolved | The OpenAI guide went from 5 links to 3, and relinks were removed from the table. See R2-MINOR-4 |
| MINOR-4 Anthropic stretch | Resolved | L178 "Anthropic khuyên bắt đầu bằng cách gọi thẳng model, vì nhiều pattern agent chỉ cần vài dòng code" matches the source context ("start by using LLM APIs directly") |
| MINOR-5 Beta link | Resolved | L132 now links the production-monitoring page for "vẫn ở bản Beta" (page says "This feature is in Beta", reopened 2026-09-27) |
| MINOR-6 callout shape | Resolved | One defining sentence plus four bullets |
| MINOR-7 example in sapo | Resolved | The sapo no longer carries the scene. The example now opens at L63 with the lead-in "Để dễ hình dung, giả sử…" and the hypothetical label. See R2-MINOR-2 for ordering |
| MINOR-8 bridge | Resolved | L92 is two sentences and names the grouping criterion |
| MINOR-9 image slot | Resolved | three-levels now sits after the H2 bridge L136, before `### Mức 1` (slot 2) |
| MINOR-10 vendor-question order | Resolved | L160–165 follow the H3 order: nhớ, quyền, dừng, người, trace, eval. L158 says so |
| MINOR-11 jargon | Resolved | "bản chụp tiến độ", "system prompt (lời dặn nền gửi kèm mọi lượt)", "trong cùng một phần mềm", "Framework (bộ khung viết sẵn)" |
| MINOR-12 "mình" = agent | Resolved | H3 L98 "Nhớ đã làm tới đâu" |
| MINOR-13 digits | Resolved | The only digits left are labels (Mức 1/2/3, size 40, top 10) and list markers |
| MINOR-14 first-hand line | Resolved | L23 is now a generic observation with no first-hand claim |
| MINOR-15 H2 joint | Resolved | L171 "Vài niềm tin dưới đây khiến nhiều người bỏ qua mấy câu hỏi trên." |
| MINOR-16 sibling anchors | Resolved | `goclaw-la-gi` L75 drops the "phân tầng prompt / harness / runtime" promise. `multi-agent-orchestration-la-gi` L37 and L123 now say "có nhắc…" and "được điểm lại…" instead of "viết riêng / viết kỹ". The GoClaw page edit changes no GoClaw claim or disclosure |

## Findings (by severity)

### BLOCKER

None.

### MAJOR

None.

### MINOR

**R2-MINOR-1: length grew instead of shrinking**
- **Location:** whole body.
- **Evidence:** Prose excluding URLs, alt text and captions is 2,894 whitespace tokens (round 1: 2,766); including alt text and captions it is 3,235 (analyzer 3,159). The confirmed target is 2,200–2,600 (plan L15). The round-1 additions (new sapo, lead-in, bridge sentences, glosses) each earn their place, so the growth is explained rather than padding.
- **Rule:** `no-vanity-pass-conditions`. Length is not a pass condition.
- **Action (optional):** Trim about 150–250 tokens from repetition, not sections. Candidates:
  - L45 and L57 partly restate L33–35.
  - L126's list of trace fields.
  - L202, which restates the callout.

**R2-MINOR-2: the refund agent is referenced before it is introduced**
- **Location:** L61 and the hero alt text and caption (L27–29).
- **Evidence:** L61 "Agent hoàn tiền hiếm khi hỏng ở câu chữ" and the hero ("Robot agent của shop giày…", "không hoàn tiền hai lần") both come before the lead-in at L63 that introduces the hypothetical shoe shop. Now that the sapo no longer sets up the scene, this reads out of order.
- **Rule:** `example-needs-lead-in`.
- **Action:** Put the L63 lead-in sentence first in the H2, then L61. Optionally, end the hero caption with "…của một shop giày giả định".

**R2-MINOR-3: an absolute claim in the H2 bridge**
- **Location:** L92.
- **Evidence:** "…nên agent không thể bị khách dụ bỏ qua". The controls are in code or held by people, but code has bugs and people approve mistakes. "không thể" overstates the case.
- **Action:** "…nên khách khó dụ agent bỏ qua được."

**R2-MINOR-4: the same destination is still linked 3×**
- **Location:** OpenAI guide at L37, L114 and L136; Anthropic at L35, L53 and L178.
- **Evidence:** The L35 and L53 Anthropic links sit in adjacent H2s.
- **Rule:** `link-once-per-destination` (lint).
- **Action (optional):** Drop the L53 link and write "Anthropic, trong bài đã nhắc ở trên, khuyên…".

**R2-MINOR-5: the self-deprecating humour is gone**
- **Location:** sapo L21–23.
- **Evidence:** Removing the unverified first-hand line (the right call) left no self-deprecating joke. The humour that remains is dry and aimed at the situation, not at the writer: L23 "chỉ dài hơn chứ không giỏi hơn", L167 "prompt khoác giao diện đẹp" and L204 "đừng hứng lên dựng tiếp cả một platform". The identity file describes the humour as "có chút tự trào".
- **Rule:** owner taste.
- **Action:** None required. If Nguyên has a true line about himself, it can replace L23.

### Checked, not findings

- **Analyzer spaced hyphen ×4:** these are the callout `> - ` markers at L16–19, the known false positive.
- **Terminology "Missing API expansion":** comes from the URL path `/api/docs/`, the same false positive as round 1. The body has no "API" token.
- **Unlinked misconception rows 2–3 (L176–177):** each names its source (OpenAI, OWASP), and the same claims are linked earlier (L114/L120 via the OpenAI guide, L88). That is acceptable under `link-once-per-destination`.
- **H2 bridge L136 is five sentences** (the slot-2 default is 2–3). The extra sentences carry the two-axis rule that fixed MAJOR-1, so the deviation has a stated reason.

## Claim ledger (changed or new claims only)

| Loc | Claim | Source | Status |
|---|---|---|---|
| L120 | OpenAI: two primary human-intervention triggers; guardrails as layered defense (now referenced in words, no link) | OpenAI guide PDF (checked in round 1) | verified |
| L132 | Databricks production monitoring is Beta | https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/production-monitoring ("This feature is in Beta", last updated Sep 15, 2026) | verified |
| L136 | Rate tool risk by read/write, reversibility, permissions, financial impact | OpenAI guide "Tool safeguards" | verified; the three levels are now marked as the author's split |
| L152 | IBM: centralized management; many adopt control planes | IBM Think | verified (unchanged) |
| L175 | Stateless calls, so the agent does not improve on its own through use | OpenAI conversation-state plus author inference ("nên") | verified / labelled inference |
| L178 | Anthropic: start with direct API calls; many patterns need a few lines of code | Anthropic, Building effective agents | verified |
| L21–23 | Sapo generalisations (a good prompt is not hard; longer prompts are not smarter) | author analysis, no first-hand claim | acceptable |

All the other claims are unchanged from the round-1 ledger (verified 2026-09-27).

## Evidence

- **`analyze-article.mjs --base <HEAD>`:**
  - 3,159 words, H2 9, H3 13, 5 images with 0 missing alt, 8 internal and 18 external links.
  - `, và` 0; exclamation 0; em/en dash 0; 4 spaced hyphens (false positive).
  - Callout present; sapo 3 with invitation close; no missing bridges; no image placement issues.
  - Last H2 "Kết luận…"; FAQ before the close; title 55 characters, description 137.
  - Review signal: Anthropic ×3, OpenAI ×3.
- **`terminology.mjs check`:** no false-friend glosses. The API expansion flag is a false positive.
- **`validate-visual-manifest.mjs`:** exit 0. The three-levels record has section "after bridge, before first H3", the two-axis alt text and caption, and limitations that log the rejected second regeneration (broken alpha) and the accepted third run.
- **Image inspection:** `three-levels.webp` viewed (1536×864, 92 KB). Labels: "Mức 1: prompt", "Mức 2: agent có khung chạy", "Mức 3: platform dùng chung", with arrows "rủi ro hành động" and "nhiều agent dùng chung". No alpha artefacts are visible. The other four images are unchanged since round 1 (same mtime and size).
- **Sibling diffs:** reviewed with `git diff -U0` on `goclaw-la-gi.md` and `multi-agent-orchestration-la-gi.md`.

## Learning notes

- There are no BLOCKER or MAJOR findings this round. The round-1 causes (input gaps in the writing packet for the staged-framework criterion and the per-sub-claim source tags) stand as logged in round 1.
- Repeated MINOR: the article grew during a revise round that included a trim. Proposed class `execution-miss`, skill `blog-write` → revise. When a revise round adds glosses or bridges, pair each addition with a cut, and rerun the length count before handing off.

## Limitations

- **Rendered-page gates not run:** the post is `draft: true`, so no route is generated. Outstanding: route/HTTP 200, canonical, OG/Article schema, sitemap/RSS, TOC, table semantics, image rendering, keyboard/landmarks, mobile and dark mode, and `tests/e2e/blog-post-render.spec.ts`, which expects the post to render with 5 captions.
- **Owner image review not verifiable:** I cannot verify that all five images, including the regenerated `three-levels.webp`, were shown to Nguyên in chat (`images-shown-in-chat-before-audit`). This is required before the `draft: false` flip.

## Open questions

None for the article. Before the flip: show the regenerated three-levels image to Nguyên, then run the rendered gates on the `draft: false` candidate.
