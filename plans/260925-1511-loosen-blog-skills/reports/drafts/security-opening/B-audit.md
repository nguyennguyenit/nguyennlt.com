Verdict: PASS

## Decision summary

The candidate is a clean opening excerpt of a TOFU explainer for a non-tech beginner reader. The callout is the first body element and answers the primary intent in four straight sentences; the sapo does its three jobs on the owner-confirmed running example, which is explicitly named in the callout and labeled `Ví dụ minh họa` in the scene; voice, funnel, and terminology match the recorded brief and the site identity file. Every material claim in the excerpt is backed by a primary source that still says what the draft says.

No BLOCKER and no MAJOR finding. Seven MINOR findings remain, all non-material and each fixable with one clause: a superseded OWASP edition (2025 vs the 2026 edition published 2026-08-03), one unglossed keep-English term plus an implicit label mapping between callout and sapo, one author synthesis carrying a source tag, one loose numeric reference, one compressed paraphrase of an OWASP root cause, one dropped qualifier on the OpenAI advice, and one non-tech register slip that the next paragraph already repairs.

Audited artifact, read-only: `plans/260925-1511-loosen-blog-skills/reports/drafts/security-opening/B.md` (frontmatter + callout + 3-paragraph sapo + first H2 `Bảo mật cho AI Agent khác gì bảo mật phần mềm thường?`). Per the audit contract this is an opening excerpt: the missing remainder of the article, the FAQ, and the close were not judged, and `draft: true`, visuals/placeholders, the Draft PR, repo validation, owed reverse links, and the live route collision are out of scope.

## Brief and applicability

- Recorded brief (owner-confirmed, from the research packet and the task contract): audience = site `defaultAudience` (non-tech user, beginner); voice = identity file, `mình`/`bạn`; topic risk `thường`; first-hand `không`; commercial goal `không`; funnel TOFU ("là gì" explainer); running example = an AI Agent handling refunds for an online shop's customers.
- Identity file loaded: `src/content/pages/author-identity.yaml` (complete: byline, current role, `defaultAudience`, `manner`, `voice.writer`/`voice.reader`, relationships, products). No stop condition.
- Audience fidelity: the excerpt stays at beginner depth. Specialist terms: `prompt injection` first use carries an inline gloss in H2-1; `LLM (Large Language Model)`, `MCP (Model Context Protocol)`, and `excessive agency (quyền hành động quá rộng)` are glossed once at first use; `tool`, `agent`, `model` follow the lexicon's keep-English bucket. Hormonal register check: spoken Vietnamese, no corporate tone, no employee theater, no second persona, no profile block, no hard pitch. `sandbox` is the one term that arrives without an on-ramp in this excerpt (MINOR 2).
- Funnel fidelity: opening + first section serve TOFU (nhận diện + what to check). No BOFU decision, no brand CTA. The sapo's closing invitation `Cùng mình tìm hiểu nhé` fits the recorded `mình`/`bạn`.
- Running example: explicit in the callout (`Ví dụ minh họa đi suốt bài: một AI Agent tự xử lý yêu cầu hoàn tiền cho khách của một shop online`) and visibly illustrative in the sapo (`Thử hình dung cảnh này. Ví dụ minh họa: …`). It is never told as lived experience; no first-hand artifact is implied, which matches first-hand `không`.
- Topic risk: the owner recorded `thường` with the reason that the piece explains the concept and gives no operating instructions for a real system. The excerpt holds that line: it names the four boundaries and stops before any configuration advice, makes no outcome promise, and states the limitation that no prevention is certain. `[INFERENCE]` A `qualifiable YMYL` reading would be defensible for agent security, but the owner's explicit risk decision plus a conceptual-only excerpt makes this consistent with the recorded brief rather than a Trust gap.
- AEO applicability: **HIGH** (definition/explanation article; the reader asks real questions: what is prompt injection, what am I granting, what does MCP change). Verified, not copied from the packet.
- GEO applicability: **MEDIUM** (evidence-led informational content with primary sources cited beside claims, but a personal Vietnamese blog with no original dataset and no commercial measurement goal). Verified independently; the packet's reason matches.

## Clarity: retell chain, concepts without a picture

Retell chain (writable from the excerpt alone):

1. An agent's chat window shows the answer, but a click in a real order system happens behind it, and the model decides that click.
2. Your instructions and the outside data the agent reads arrive in the same text channel with no trust label, so a stray instruction can be obeyed.
3. Prompt injection cannot be reliably prevented (OWASP), so the remaining job is bounding the damage.
4. Damage is bounded by the permission set the tool carries, not by model quality: the same injection costs you a log review with read-only access, and real money plus a customer's trust with refund and email permissions.
5. So before granting permissions, answer four questions: data in, tool permissions, where the agent runs, and the outbound connection.

The chain holds end to end; no paragraph breaks it. The H2-1 exit sentence hands the next question to the planned H2-2 (`kẻ xấu vào bằng đường nào và vì sao dặn agent cẩn thận hơn không chặn được họ`), so the no-drift joint is in place.

Picture inventory: `chat window vs real click` (paragraph 1 of the sapo; carries "the interface hides the action"); the refund scene in paragraph 2 (a customer pastes a product description containing a stray instruction → money leaves the shop); the permission-valve comparison at the end of H2-1 (same injection, two different damage ceilings). Concepts without a picture in this excerpt: `sandbox` (named only as a boundary in the callout and described as `chỗ agent được chạy` in the sapo, without the label), and `MCP` (named with its expansion only). Both are previewed, not explained, which is correct for an opening excerpt; only the missing first-use gloss on `sandbox` is recorded (MINOR 2).

No dangling thought: `nó` in `Mình đã tách nó trong bài …` resolves to the agent/chatbot boundary; the invite `Cùng mình tìm hiểu nhé` follows a stated contract, so it has an object. The one loose reference is the unnumbered `câu hỏi thứ hai` (MINOR 4).

## Structural metrics and before/after delta

No prior version of this draft was supplied, so there is no before/after regression delta. `[INFERENCE]` The research packet records the live same-slug post `src/content/blog/ai/2026-08-26-security-cho-ai-agent.md` as the piece this draft rewrites; that file and the route collision are out of scope for this audit, and I did not use it as a comparison baseline.

Analyzer output for the candidate (`node .agents/skills/blog-audit/scripts/analyze-article.mjs …/B.md`):

- Words 835 (971 by `wc -w`, including frontmatter and the two placeholder comments); paragraphs 10, longest 109 words.
- Headings H1=0, H2=1, H3=0. H1=0 is the site's own pattern: the live sibling `2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md` also reports H1=0 (title comes from frontmatter). Not a finding.
- Links internal=1, external=3. Table rows 0, list items 3 (the three OWASP root causes, hyphen `- `, capitalized, no trailing period).
- Dash punctuation em=2, en=0 — both hits are inside the `<!-- IMAGE: … -->` placeholders, out of scope; the Vietnamese prose contains no `—`.
- Sentence punctuation: semicolon=1, question=1, `, thì`=0, `, và`=0, `. Và`=0, ellipsis=0, spaced slash=0. Cleaner than the live sibling, which reports `, và`=10.
- Terminology: 12 lexicon hits, false-friend glosses 0, repeated gloss pairs 0; `node scripts/terminology.mjs check` reports no missing English expansions.
- Voice proxies: writer=`mình` 2, reader=`bạn` 12, company theater 0, brand CTA 0, unglossed initialisms 0.
- Opening: quick summary present, sapo paragraphs 3, sapo invitation close yes; H2-to-H3 bridges missing none; image placement issues none (placeholders, out of scope).
- Title 60 characters (schema max 120), description 117 (schema max 160); frontmatter against `src/lib/content-schema.ts`: `category: AI`, `tags` array, `author: nguyennlt`, `lang: vi`, `draft: true`, `featured: false`, no unsupported field, `ogImage` omitted (optional).
- Length target: the packet plans 1.800–2.000 words for the whole article; this excerpt is 835 analyzer words and cannot be compared to the full-article target.

## Findings ordered by severity

No BLOCKER. No MAJOR.

MINOR 1 — Location: H2-1, paragraph 2 and its source tag (`(nguồn: [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/))`).
Evidence: the claim is true as written and version-scoped ("…năm 2025 (mã LLM01:2025)"), and the linked 2025 resource page resolves. But a newer edition exists as of the draft date: `OWASP GenAI LLM Top 10 2026`, published 2026-08-03 (https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/, downloaded and read 2026-09-25: 122-page PDF). In the 2026 edition prompt injection is still LLM01 and still first; Excessive Agency moves from LLM06 to **LLM03** ("the most consequential move on the list"); and the prevention stance is unchanged ("no reliable prevention mechanism exists today", p. for LLM01:2026).
Impact: a security article published after the 2026 edition cites only the superseded ranking; a reader who follows up meets a list where eight entries changed position. The substance survives — the #1 ranking and the "cannot be fully prevented" framing are still current, and the rise of Excessive Agency supports the article's own thesis — so this is freshness, not a false claim, and not a MAJOR.
Action: smallest correction — add a clause or a second link: cite the 2026 edition, e.g. "bản 2026 vẫn giữ prompt injection ở vị trí số một và đẩy excessive agency từ vị trí 6 lên vị trí 3", or point the anchor at the 2026 resource and keep `LLM01:2025` only for the quoted wording.

MINOR 2 — Location: callout, sentence 3 (`Bốn ranh giới cần chốt là dữ liệu đi vào, quyền của tool, sandbox và MCP (Model Context Protocol)`), against sapo paragraph 3 (`…chỗ agent được chạy và đường kết nối ra bên ngoài`).
Evidence: `sandbox` appears in the callout with no gloss for a non-tech beginner, and the sapo then renames the same two boundaries in Vietnamese without ever tying `sandbox` to `chỗ agent được chạy` or `MCP` to `đường kết nối ra bên ngoài`. The lexicon keeps `sandbox` English and forbids `hộp cát`, but it records no first-use Vietnamese gloss requirement, so the term passes the terminology check while a beginner still meets an unexplained English word in the answer block. The analyzer's unglossed-initialism count is 0 and does not catch this.
Impact: the four-label spine of the whole article is not yet closed in the opening; the reader holds eight words for four things. §6 grades a missing first-use gloss for a beginner audience as MINOR.
Action: gloss at first use in the callout (`sandbox (chỗ agent được phép chạy)`, `MCP (Model Context Protocol, chuẩn nối agent với công cụ bên ngoài)`) and reuse those same four labels in the sapo.

MINOR 3 — Location: H2-1, paragraph 3 (`Nói cách khác, … nên việc dán nhãn và giới hạn quyền quan trọng hơn việc dặn agent cẩn thận hơn (nguồn: …)`).
Evidence: this is the author's synthesis — OWASP LLM01 does not rank "segregate and identify external content" (mitigation 6) above prompt-level constraints; it lists "Constrain model behavior" as mitigation 1 and separately says effective prevention of jailbreaking needs model/training updates. The `(nguồn: …)` tag sits on the synthesised sentence, so the priority reads as OWASP's wording.
Impact: mild authority borrowing on a recommendation premise; a reader extracting the sentence would attribute the ranking to OWASP.
Action: mark the sentence as the author's reading (`mình đọc hai phần rủi ro và cách giảm thiểu thì thấy…`) or move the source tag to the preceding, sourced sentence.

MINOR 4 — Location: H2-1, paragraph 4 (`Nên phần lớn việc bảo mật cho AI Agent rơi vào câu hỏi thứ hai: …`).
Evidence: no numbered first question exists in the section. Paragraph 1 introduces `một câu khó hơn` (what the agent is allowed to do); paragraph 4's "second question" is a different one (where the damage stops). The analyzer does not test this.
Impact: a one-beat stumble in the section's argument; the following clause states the question, so meaning is recoverable.
Action: name both questions explicitly (`câu hỏi thứ nhất là chặn được không, câu hỏi thứ hai là thiệt hại dừng ở đâu`) or drop the ordinal.

MINOR 5 — Location: H2-1, first bullet (`Quá nhiều tool: agent có những tool không cần cho việc đang làm`), presented as one of OWASP's three root causes of Excessive Agency.
Evidence: LLM06:2025 (and LLM03:2026) name "excessive **functionality**", glossed there as an extension that carries functions the intended operation does not need, plus a dropped-trial extension and open-ended functionality. "Quá nhiều tool" narrows that to the count of tools.
Impact: the reader loses the second half of the root cause (a tool that has extra capabilities), which is exactly the failure mode the refund example later uses.
Action: `Quá nhiều chức năng: tool mang việc mà việc đang làm không cần`.

MINOR 6 — Location: H2-1, paragraph 4 source sentence (`… cũng là lý do OpenAI khuyên chỉ cấp cho agent đúng dữ liệu và quyền truy cập mà việc đó cần`).
Evidence: verified verbatim at https://openai.com/index/prompt-injections/ (checked 2026-09-25): "Where possible, limit an agent's access to only the sensitive data or credentials it needs to complete the task." The draft drops `Where possible` and turns a best-effort user control into a flat recommendation; "credentials" is rendered as `quyền truy cập`, which is close but wider.
Impact: small scope drift on a sourced recommendation; the source is first-party and the reader can still act on it.
Action: keep the qualifier (`khi có thể`) and prefer `quyền truy cập hoặc thông tin đăng nhập`.

MINOR 7 — Location: H2-1, paragraph 1 (`Câu trả lời không nằm trong đoạn code bạn viết, mà nằm ở bộ quyền bạn cấp cho tool`).
Evidence: the confirmed audience is a non-tech beginner who does not write code; the sentence addresses them as the code author. Paragraph 4 partly repairs this with `kể cả khi bạn không viết code`, which also signals that the writer knows the audience.
Impact: one sentence of register drift in the first section; no loss of meaning.
Action: `Câu trả lời không nằm ở phần mềm bạn chọn, mà nằm ở bộ quyền bạn cấp cho tool`, or move the existing repair clause up.

Strengths (evidence-based, kept short): the callout is the first body element, unheaded, bold label on the same line, four sentences, and it answers the intent instead of greeting or dumping the outline; the sapo's order is picture → labeled scene with visible stakes → contract, with no h1-outline preview and no restated callout; the H2-1 joint hands off cleanly to the planned next section; punctuation and terminology are cleaner than the live sibling on the same site; the discourse stays at concept level with limitations stated and no outcome promised.

## Claim audit ledger

All sources reopened 2026-09-25.

| # | Claim in the excerpt | Source opened | Status |
|---|---|---|---|
| 1 | OWASP ranks prompt injection first in its Top 10 for LLM applications, 2025 edition, code LLM01:2025 | https://genai.owasp.org/llm-top-10/ (LLM01 listed first); `2_0_vulns/LLM01_PromptInjection.md` (`## LLM01:2025 Prompt Injection`); resource page dated 17/11/2024 | verified (edition superseded — MINOR 1) |
| 2 | OWASP states there is no certain way to block it | LLM01: "it is unclear if there are fool-proof methods of prevention for prompt injection"; 2026 edition: "no reliable prevention mechanism exists today" | verified |
| 3 | OWASP's mitigations advise separating external content and marking what is untrusted | LLM01 mitigation 6: "Segregate and identify external content. Separate and clearly denote untrusted content…" | verified |
| 4 | OWASP calls the damage side *excessive agency* with three root causes: too many tools / too much permission / too much autonomy | LLM06: "The root cause of Excessive Agency is typically one or more of: excessive functionality; excessive permissions; excessive autonomy" | verified with a fidelity note (MINOR 5) |
| 5 | OpenAI advises granting an agent only the data and access the task needs | https://openai.com/index/prompt-injections/: "Where possible, limit an agent's access to only the sensitive data or credentials it needs to complete the task." | verified with a dropped qualifier (MINOR 6) |
| 6 | An agent has tools and the authority to act, unlike a chatbot | Internal live post `/ai/ai-agent-khac-chatbot-o-diem-nao` (`src/content/blog/ai/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md`, `draft: false`, `author: nguyennlt`), which is titled on exactly that boundary | verified |
| 7 | Refund scene (customer pastes a product description containing a stray instruction; agent refunds a non-existent order) | Owner-confirmed running example, labeled `Ví dụ minh họa`; OWASP LLM01 scenario #4 (document/RAG poisoning) and scenario #1 (support chatbot told to act) show the mechanism class is documented | verified as illustration, not as fact about a specific shop or as author experience |
| 8 | The chat window shows only the end result while the model decides the action | Author analysis, consistent with OWASP LLM06's excessive-agency description | analysis, correctly presented as illustration |
| 9 | Link targets resolve and are canonical | https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/ (canonical matches), https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ (canonical resolves; the 403 recorded in the packet no longer reproduces), https://openai.com/index/prompt-injections/ (indexable, canonical, dated November 7, 2025) | verified |

Unevidenced or fabricated material: none found. No numbers, dates, quotes, benchmarks, screenshots, or product capabilities are asserted beyond the sourced items above.

## AEO/GEO and discovery audit

- AEO (HIGH): the excerpt gives each material question one owning section — "what makes agent security different" is owned by the first H2, whose first paragraph answers directly before the evidence; the answer keeps subject, version, and condition (`năm 2025`, `mã LLM01:2025`, "cannot be fully blocked"); entities keep one form (`AI Agent`, `agent`, `tool`, `sandbox`, `MCP`, `prompt injection`) and specialist terms are glossed once. The list under H2-1 is a genuine enumeration of a source's three items, not snippet bait. No FAQ requirement applies to an excerpt, and no schema is required.
- GEO (MEDIUM): precise claim-sized passages sit next to primary sources (OWASP, OpenAI), and fact vs analysis is mostly visible — except the one synthesis carrying a source tag (MINOR 3), which is the only fidelity risk for a retrieval system that quotes the sentence together with the citation. Version metadata is truthful as far as it goes; the missing newer edition is the freshness gap (MINOR 1).
- GEO evidence boundary: no crawl control, `robots.txt`, WAF, `llms.txt`, or AI-schema requirement is asserted here, and none is needed for this excerpt. The conventional understanding is that Google's AI search features need no special optimization beyond existing foundations; the KDD 2024 GEO experiments found domain-dependent effects in a controlled setting, and no reviewed method shows a stable longitudinal cross-platform effect on discovery. Nothing in the draft depends on a GEO tactic, and no ranking, snippet, or citation outcome should be promised for it.
- Crawler/preview controls: not applicable to an unpublished draft with placeholders; `draft: true` is out of scope by contract.
- Cross-platform checks in the packet (NSA/CISA MCP guidance, MCP spec security best practices, Google Security) belong to sections not present in this excerpt; they must be reopened and re-verified when those sections are drafted.

## Validation evidence

- `node .agents/skills/blog-audit/scripts/analyze-article.mjs plans/260925-1511-loosen-blog-skills/reports/drafts/security-opening/B.md` → output quoted in "Structural metrics"; the only review signals are the two em dashes inside image placeholders (out of scope) and two `!` characters that are the `<!--` comment delimiters, also from the placeholders.
- `node scripts/terminology.mjs check plans/260925-1511-loosen-blog-skills/reports/drafts/security-opening/B.md` → 12 lexicon hits, false-friend glosses none, missing English expansions none.
- `node .agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs` → not run: no manifest exists and visuals are out of scope.
- Link resolution: the three external destinations and the one internal destination were fetched/checked on 2026-09-25 (see ledger row 9); the internal target exists and is live (`draft: false`).
- Frontmatter: compared field by field with `src/lib/content-schema.ts`; all values satisfy the schema and no extra field is present. `draft: true` left unchanged, as required.
- Not run, by contract: `pnpm launch:content-check`, `pnpm check`, `pnpm lint`, `pnpm test`, `pnpm build`, Playwright suites, Draft PR, rendered page, route generation, sitemap/OG/RSS checks. This excerpt is not a rendered candidate and §13 validation is out of scope for it. No build, lint, or deploy result is claimed here.

## Human evidence required

None for this excerpt. No claim depends on first-hand material, so no `[CẦN NGUYÊN BỔ SUNG]` marker is owed in what exists, and the first-hand `không` decision is respected. If the owner later supplies a real incident about an over-permissioned agent, it belongs where it earns the claim (the permission section) and must be labeled as the owner's own case, never merged into the `Ví dụ minh họa` scene.

## Learning notes

No BLOCKER or MAJOR reached auditing, so the log entries below are the MINORs that would recur across the article type (per `blog-write/references/learning-loop.md`, only repeated MINORs are logged).

- MINOR 1 (superseded edition on a volatile topic) — class `skill-gap`, section `references/audit-method.md#4-factual-and-source-audit` / `editorial-method.md#evidence-hierarchy`. "Use current sources for volatile topics" is stated for claims but not for the edition/version of a framework document; the writer anchored the newest edition known at packet time and nothing re-checked the edition at draft time. Proposed fix: require one "is there a newer edition?" lookup for framework-style sources, and state which edition anchors the claim.
- MINOR 2 (keep-English term with no on-ramp plus implicit label mapping) — class `skill-gap`, section `editorial-method.md#opening` and `#clarity-tests` (Picture). The lexicon keeps `sandbox` English without requiring a gloss, and neither the analyzer nor `terminology.mjs check` can see that the callout's labels and the sapo's Vietnamese phrases never meet. Proposed fix: on a terminology-heavy opening, the four boundary labels must be identical in callout, sapo, and first mention of each section.
- MINOR 3 (author synthesis carrying a source tag) — class `model-variance`, section `references/audit-method.md#4-factual-and-source-audit`. One-off attribution slip; watch for recurrence before changing a rule.
- MINOR 5 (root-cause paraphrase compressed to the tool count) — class `skill-gap`, section `editorial-method.md#research-and-evidence` (preserve subject, scope, conditions when paraphrasing a named framework item). Proposed fix: paraphrasing a numbered source item must keep the source's noun.
- MINOR 6 (dropped source qualifier) — class `execution-miss`, section `editorial-method.md#research-and-evidence`. The guidance to preserve scope exists; the draft dropped `Where possible`. Nothing to change; watch for recurrence.

## Unresolved questions

1. The site identity voice rules require "một ẩn dụ hoặc một cặp đối mỗi bài, rồi một câu phạm vi: hình để hiểu quan hệ, không phải spec". The opening uses a contrast pair (the tidy chat window vs the real click behind it); whether the scope sentence appears later in the body cannot be judged from an opening excerpt and should be checked in the next audit round.
2. Whether the owner deliberately wants the 2025 edition as the anchor (for example to match a live sibling article) is an owner decision; MINOR 1 is a recommendation, not a reversal of a recorded decision.
3. The callout promises four boundaries; whether each one gets exactly one owning section in the unwritten remainder (data in, tool permission, sandbox, MCP) is unverifiable here and is the first thing to confirm when the full draft is audited.
