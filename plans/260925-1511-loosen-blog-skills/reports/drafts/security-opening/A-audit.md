Verdict: REVISE

Candidate: `plans/260925-1511-loosen-blog-skills/reports/drafts/security-opening/A.md` (read-only; 1,056 words incl. frontmatter / 948 body words; opening excerpt = frontmatter + callout + sapo + first H2 only)
Research packet: `/tmp/loosen-phase5/audit/security-opening-A-research.md` · Audit date: 2026-09-25 · cwd: repo root of this worktree
Scope honoured: image placeholders, manifest absence, `ogImage`, `draft: true`, Draft-PR/rendered-page/repo validation (§13), owed reverse links, and the live route collision are **not** findings. The missing rest of the article (FAQ, close, H2 2–7) is **not** a finding; only what exists was audited.

## Decision summary

Strong opening excerpt. The callout answers the primary intent in three straight sentences, the sapo carries the owner-required running example (shop agent xử lý hoàn tiền) explicitly as `minh họa` with a picture, a price, and a contract, and H2 1 answers its title question in the first sentence with primary sources (OWASP, Meta, Willison) beside the claims they support. Voice matches the identity file exactly (mình/bạn, spoken Vietnamese, no company theater, no pitch, no invented first-hand material); the missing first-hand figure is honestly marked with `[CẦN NGUYÊN BỔ SUNG]`. No fabrication, no YMYL-style over-promise, no lint leftovers in the prose (the only em dash and the only `!` are inside the mandated `<!-- IMAGE: … -->` comment).

One MAJOR: the sentence that merges Meta's Rule of Two and Willison's lethal trifecta makes Willison's named framework say something he does not say (his trifecta does not include "changing state"; he credits Meta with adding it). Six MINOR items follow, one of which is a reader-visible missing-evidence placeholder that the argument does not require. No BLOCKER. Facts, voice, structure, sourcing and the opening hard rules otherwise hold; the excerpt is one focused revision away from PASS.

## Brief and applicability

Brief card as recorded (packet §1, owner answered `ok`) is the accepted baseline; the candidate matches it:

| Field | Recorded | Candidate |
|---|---|---|
| Độc giả | non-tech user, beginner (`defaultAudience` in `src/content/pages/author-identity.yaml`) | Prose is beginner-readable; no SDK/stack knowledge assumed |
| Giọng + xưng hô | dễ hiểu, chân thành, mộc mạc, giản dị, hài hước tự trào / mình–bạn | mình 4 / bạn 9; no tôi, các bạn, anh/chị; no profile lede |
| Tầng phễu | TOFU — "là gì" | Definition + mechanism + four boundaries; no comparison, no pick, no CTA to a product |
| Rủi ro chủ đề | `thường` (owner) | Owner's answer accepted; the draft **also** applies qualifiable-YMYL safeguards (primary source beside every consequential claim, no promised outcome, visible limits) |
| Ví dụ xuyên suốt | one agent xử lý hoàn tiền cho shop online (owner-confirmed) | Present in the sapo as "Hình dung một cảnh minh họa: shop online của bạn…", reused in H2 1 ("Quay lại shop online ở trên") |
| Trải nghiệm thật | không | `[CẦN NGUYÊN BỔ SUNG]` used once; sapo labelled `minh họa`; no author employer invented (the shop belongs to "bạn", not to the author) |
| Commercial goal | không | No pitch, no brand CTA inside the excerpt |

Applicability, classified independently (agrees with the packet):
- **AEO: HIGH** — definition/explainer answering "là gì"; answer-first sections and structured boundaries are the natural format; genuine leftover questions are planned upstream of the close.
- **GEO: HIGH** — evidence-led informational content with primary sources next to consequential claims; entity set (agent, tool, prompt injection, MCP, OWASP) is stable and claim-sized passages are quotable.
- **Topic risk: `thường` per the owner.** No YMYL blocker exists; `editorial-method.md#topic-risk` merely lists agent security as an example of *qualifiable* YMYL, and the draft behaves as that case requires.

## Clarity: retell chain, concepts without a picture

**Retell (reconstructed from the excerpt alone; the chain closes inside the excerpt):**
1. An agent turns text into real actions (it reads a customer message, calls the refund tool, answers), so text itself is an attack surface.
2. Outside text enters through the same door as a real request; the agent cannot separate data from instruction, and it is not tricked by cracking a password but by being trusted.
3. The loss lands at the tool call, before a human can intervene; therefore the goal is not to block malicious text but to bound the damage if it passes.
4. Blocking is not solved (OWASP: no fool-proof prevention; Meta: max two of three properties; Willison: avoid the full combination), so damage bounding is the accepted practice.
5. Damage bounding = four boundaries: outside content, tool permission, where the agent runs, MCP connections; all four before granting real permissions.

Readable and retellable without leaving the excerpt. The one abstraction the reader must accept on faith in this slice is "mô hình vốn chạy theo xác suất" (why no patch exists) — it is stated, not pictured; low impact because it supports a limit, not a mechanism the reader must operate.

**Picture:** every hard concept in scope has a scene or a plain-Vietnamese grouping.
- agent = text → action: the refund agent scene (invoice, tool call, 30 seconds) — sapo §1, H2 1 ¶2.
- prompt injection: hidden line in an invoice image / a form comment / a second message claiming the shop approved a full-cart refund; "Agent không bị phá mật khẩu, nó chỉ tin thứ nó đọc" — sapo §2. Picture present; the **label** is never tied to it (see MINOR-4).
- Excessive Agency: "làm được quá nhiều thứ, giữ quyền quá rộng và tự quyết quá nhiều" — plain Vietnamese triad, no analogy needed.
- MCP identity/token: named in the callout and bullet, no picture in this slice — planned for H2 5 (out of scope).
- No childish metaphor, no analogy that replaces the truth; no concept is carried by an analogy alone.

**No drift:** only one H2 exists, so no adjacent H2 pair can be tested inside the excerpt. The joint H2 1 → H2 2 ("agent security = damage limiting" → "how does outside content become an instruction?") is coherent per the packet's joints map and cannot be swapped with anything that follows it in the outline.

**No dangling thought:** one local failure — the link sentence in the last line (MINOR-6). The callout, sapo, H2 1 answer and bullets all state what, how, and why at beginner depth.

## Structural metrics and before/after delta

`node .agents/skills/blog-audit/scripts/analyze-article.mjs plans/…/security-opening/A.md` (2026-09-25):

- Words 948 · paragraphs 10 (longest 118) · H2 = 1, H3 = 0, body H1 = 0 (frontmatter title is the H1; house convention — no sibling live post carries a body H1)
- Lists: 4 items, all `- ` hyphen, all capitalised, bold label + dấu hai chấm; table rows 0
- Links: internal 1, external 3 · images 0 (1 placeholder comment, out of scope)
- Dash: em = 1 · Sentence: semicolon 2, question 1, exclamation 1 · `, thì` 0, `, và` 0, `. Và` 0
- Quotes: spans 2 (both illustrative dialogue inside the labelled `minh họa`), unpaired false, mixed styles false
- Terminology: false-friend glosses 0, repeated gloss pairs 0, unglossed initialisms 0 · Voice: writer=mình 4, reader=bạn 9, company theater 0, brand CTA 0
- Opening: callout present, sapo paragraphs 3, sapo invitation close yes · H2→H3 bridges missing: none
- Title 72/120 chars · description 126/160 chars · `pubDatetime` 2026-09-25 (current ISO timestamp) · one H1, no skipped levels

Both analyzer review signals are artefacts of the placeholder comment and are out of scope: the single em dash and the single `!` both live on line 20 (`<!-- IMAGE: … — … -->`, the `!` being the comment opener `<!--`); no em dash or exclamation exists in the prose. The "là gì explainer with no FAQ" signal is expected for an opening-only artefact.

**Before/after delta: not applicable.** No prior in-scope version was supplied, and this is not a revision task (§14 N/A). Length vs the packet's 1,600–1,900-word target for the full piece is not judged: this artefact is the opening only.

## Findings ordered by severity

### MAJOR-1 — Willison's named framework is made to include Meta's third property
- **Severity:** MAJOR
- **Location:** line 30, last sentence of the Meta paragraph: "Simon Willison gọi ba thứ đó là lethal trifecta…" (the "ba thứ đó" = untrustworthy input, private data, **"đổi trạng thái hoặc gửi dữ liệu ra ngoài"**).
- **Evidence (sources reopened 2026-09-25):**
  - <https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/> defines the trifecta as **access to private data**, **exposure to untrusted content**, **ability to externally communicate** — exfiltration only.
  - <https://simonwillison.net/2025/Nov/2/new-prompt-injection-papers/> states it explicitly: "The one problem with the lethal trifecta is that it only covers the risk of data exfiltration… The Agents Rule of Two neatly solves this, **through the addition of 'changing state'** as a property to consider."
  - <https://ai.meta.com/blog/practical-ai-agent-security/> is where [C] = "change state or communicate externally" comes from.
- **Impact:** a named, widely cited source is given credit for a definition it does not use. The article's authority in this slice rests on these three frameworks, and a reader (or an answer engine extracting the passage, GEO HIGH) would repeat "the lethal trifecta includes state change" — a definitional error that propagates, even though the practical advice ("avoid the full combination") is correct for both framings.
- **Action (smallest correction):** keep the two framings distinct, e.g. "Simon Willison gọi ba thứ đọc đầu vào không đáng tin, chạm dữ liệu riêng và gửi dữ liệu ra ngoài là lethal trifecta; Meta bổ sung khả năng đổi trạng thái khi công bố Agents Rule of Two."

### MINOR-1 — Reader-visible missing-evidence placeholder that the argument does not require
- **Severity:** MINOR (paired with an owner decision; see Human evidence required)
- **Location:** line 26, H2 1 ¶2: "…nên chỗ đáng lẽ là con số thiệt hại mình để trống: [CẦN NGUYÊN BỔ SUNG]."
- **Evidence:** the project contract mandates the marker `[CẦN NGUYÊN BỔ SUNG]` wherever a claim would need first-hand material, and the brief card records first-hand `không` — so keeping the marker is contract-correct, not a defect of honesty. But the sentence *creates* the need: the claim it sits in ("thiệt hại xảy ra ở lần gọi tool trước khi người kịp can thiệp") is carried by the labelled `minh họa` scene and needs no measured number.
- **Impact:** the reader meets an editorial placeholder in the first section of a security explainer; it reads as unfinished and invites a figure the argument does not use.
- **Action:** either supply the owner's real figure, or cut the sentence and let the illustration carry the point (preferred, since first-hand = không).

### MINOR-2 — "phải có người duyệt" narrows Meta's stated requirement
- **Severity:** MINOR
- **Location:** line 30, Meta sentence.
- **Evidence:** Meta's post (reopened 2026-09-25) says an agent needing all three "should not be permitted to operate autonomously and at a minimum requires supervision — **via human-in-the-loop approval or another reliable means of validation**", and allows the all-three configuration if the session is restarted ("without starting a new session (i.e., with a fresh context window)"). The draft keeps the session qualifier ("một phiên") but drops the alternative validation path.
- **Impact:** a MOFU-grade reader may conclude human approval is the only compliant option; a real recommendation is presented slightly narrower than its source.
- **Action:** "…thì không được để agent tự chạy: phải có người duyệt hoặc một cách xác nhận đáng tin khác."

### MINOR-3 — OWASP citation points at the project landing page, not the page that owns the claims, and omits the list version
- **Severity:** MINOR
- **Location:** line 28 — "OWASP xếp prompt injection là rủi ro số một…" and "…chưa rõ có cách phòng ngừa trọn vẹn nào…" both cite `[OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)`.
- **Evidence:** the cited URL resolves (redirect to <https://owasp.org/projects/top-10-for-large-language-model-applications>, opened 2026-09-25) but is an overview page: it contains neither the #1 ranking nor the prevention statement. Both claims are verified true at the owner page: `LLM01:2025 Prompt Injection` — "Given the stochastic influence at the heart of the way models work, it is unclear if there are fool-proof methods of prevention for prompt injection" (raw source in the OWASP project repo, opened 2026-09-25), and the project page itself points onward to <https://genai.owasp.org/llm-top-10/>. No year/version appears in the prose.
- **Impact:** the reader must hunt for the page that supports the claim, and an extracted answer carries a volatile ranking claim with no version scope (§9 "date and version"). Low reader cost, but this is a security piece whose Trust rests on sources beside claims.
- **Action:** link the 2025 entry (LLM01 page / genai.owasp.org/llm-top-10/) and write "OWASP Top 10 for LLM Applications 2025".

### MINOR-4 — The description's key terms do not match the body's labels for two of the four boundaries
- **Severity:** MINOR
- **Location:** line 3 (description: "…prompt injection, tool permission, sandbox và MCP") vs lines 37–38 (bold labels "**Quyền của tool:**", "**Chỗ agent chạy:**") and line 32 (the label `prompt injection` used with no gloss).
- **Evidence:** `node scripts/terminology.mjs check` is clean and `node scripts/terminology.mjs search` shows the site's lexicon keeps `tool permission` (keep-english-gloss-once, gloss `quyền dùng tool`) and `sandbox` (keep-english, "do not use hộp cát"); sibling live posts use the English working terms in body prose. The excerpt's body never uses `tool permission` or `sandbox` — it paraphrases to "quyền của tool" and "chỗ agent chạy" — while the description promises those exact words. `prompt injection` is described once as "kỹ thuật nhét lệnh vào nội dung agent đọc" (callout) but the label itself is then used cold in H2 1 for a non-tech beginner.
- **Impact:** the scanning reader (and the entity extraction an answer engine performs) meets two names for one concept in the same artefact; the beginner never gets the label tied to the mechanism.
- **Action:** label the first-use boundaries with both forms once — "**tool permission (quyền dùng tool)**", "**sandbox (chỗ agent chạy)**" — and gloss `prompt injection` on first use ("prompt injection, tức việc nhét lệnh vào nội dung agent đọc"); after that, one form only.

### MINOR-5 — Absolute claims about the four boundaries that the sources do not support
- **Severity:** MINOR
- **Location:** line 41, last paragraph: "Bốn ranh giới này độc lập: khóa ba mà hở một thì đường vào vẫn còn nguyên."
- **Evidence:** the four boundaries are *distinct*, not independent: the MCP spec's security guidance treats local MCP servers as needing sandboxing and least-privilege scopes, so sandbox, tool permission and MCP are one layered surface (packet §5, MCP Security Best Practices; the packet's own §5 maps "local MCP server → run in sandbox with least privilege"). OWASP LLM06 and Meta both frame layering as risk reduction ("complete mediation", "defense in depth"), and this article's own thesis is damage limiting, not guaranteed blocking.
- **Impact:** a beginner may read the four checks as orthogonal ("closing MCP has nothing to do with tool permission") and as a guarantee ("any one gap reopens the whole path"), slightly overstated for an audience that will use these as their checklist.
- **Action:** replace with what is true and consistent with the thesis — e.g. "Bốn ranh giới này khác nhau nhưng chồng lên nhau ở vài chỗ; khóa cả bốn vì mỗi cái chặn một kiểu lọt khác nhau."

### MINOR-6 — Ambiguous relative clause in the internal-link sentence
- **Severity:** MINOR
- **Location:** line 41: "Ai muốn hiểu vì sao agent cần quyền hành động trước khi cần bảo mật, bài [AI Agent khác Chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao) là chỗ bắt đầu."
- **Evidence:** the clause asserts an ordering ("quyền hành động trước khi cần bảo mật") that the excerpt never explains, and reads as "permissions matter more than security" — the opposite of the section's point. Destination validated: `src/content/blog/ai/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md` exists, `draft: false`, slug matches the file name → `/ai/ai-agent-khac-chatbot-o-diem-nao`.
- **Impact:** the reader cannot tell what the linked post answers, so the one contextual internal link under-performs; small local clarity cost at the end of the excerpt's only section.
- **Action:** state the destination's question plainly, e.g. "Nếu bạn còn đang ở bước 'agent khác chatbot ở đâu', bài [AI Agent khác Chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao) là chỗ bắt đầu."

### Strengths (brief, evidence-based)
- Callout hard rule satisfied exactly: first body element after frontmatter, bold label on the same line, 3 sentences, straight answer to "security cho AI agent là gì", no humor substitution, no heading (so no TOC entry), no second summary later.
- Sapo does all three jobs and stays a picture: `minh họa` label before the scene, explicit price ("Giá của sự nhầm không nằm ở câu trả lời sai, mà ở tool hoàn tiền đã chạy xong trước khi bạn kịp mở điện thoại."), explicit contract ("Đọc hết bài, bạn giữ được bốn câu hỏi…"), then the placeholder image in the representative slot.
- Primary sources sit beside consequential claims, and I reproduced each one: OWASP LLM01 (#1 + no fool-proof prevention), OWASP LLM06 (excessive functionality / permissions / autonomy — the draft's Vietnamese triad is an exact match), Meta (Rule of Two [A][B][C] + supervision), Willison (trifecta + "only way to stay safe is to avoid the combination").
- Voice/trust: no invented experience, the `minh họa` is never sold as lived, no company/boss invented for the author, no pitch, no hype, punctuation free of `, thì` / `, và` / `. Và`; the only `—` and `!` in the file are inside the mandated image comment.

## Claim audit ledger

| # | Claim as used | Status | Evidence / note |
|---|---|---|---|
| 1 | Agent biến câu chữ thành hành động thật, nên văn bản bên ngoài là bề mặt tấn công (callout, sapo) | verified (author analysis over sourced facts) | Matches LLM01's indirect-injection framing and Meta's Email-Bot framing |
| 2 | OWASP xếp prompt injection là rủi ro số một cho ứng dụng dùng LLM | verified | `LLM01:2025` is item 1 of the 2025 list (owner page opened 2026-09-25) |
| 3 | "Chưa rõ có cách phòng ngừa trọn vẹn nào, vì mô hình vốn chạy theo xác suất" | verified | LLM01:2025: "Given the stochastic influence at the heart of the way models work, it is unclear if there are fool-proof methods of prevention" |
| 4 | Meta Agents Rule of Two: a session should not satisfy all three ([A] untrusted input, [B] private data, [C] state change or external communication); if forced, human approval | verified, **narrowed** | Meta (2026-09-25): matches, except "at a minimum requires supervision — via human-in-the-loop approval **or another reliable means of validation**" (MINOR-2) |
| 5 | Simon Willison calls those three the "lethal trifecta"; only safe path for self-assembled tools is avoiding the full combination | **corrected** (second half verified verbatim; the three-item attribution is not) | Willison 2025-06-16 (trifecta = private data + untrusted content + external communication) and 2025-11-02 ("addition of 'changing state'" credited to Meta) — MAJOR-1 |
| 6 | OWASP Excessive Agency, root causes = excessive functionality, permissions, autonomy | verified | LLM06:2025: "excessive functionality; excessive permissions; excessive autonomy" |
| 7 | OWASP "rủi ro số một" + no-fool-proof prevention cited to the project landing page, no list version | corrected | Link resolves but does not contain either claim; version omitted (MINOR-3) |
| 8 | Four boundaries (outside content / tool permission / runtime+secrets / MCP identity) | author framework, internally consistent | Reinforced later by MCP spec material reserved for H2 5 (out of excerpt); "độc lập" wording flagged in MINOR-5 |
| 9 | Running example: shop agent reads messages, calls the refund tool, replies in 30 seconds | labelled illustration | `minh họa` in the sapo; never presented as the author's case; consistent with first-hand `không` |
| 10 | "Mình chưa dựng agent hoàn tiền thật…" + `[CẦN NGUYÊN BỔ SUNG]` | honest disclosure; needs human evidence | Contract-sanctioned marker; the underlying figure is optional (MINOR-1) |
| 11 | Internal link `/ai/ai-agent-khac-chatbot-o-diem-nao` | verified live | File exists in `src/content/blog/ai/`, `draft: false`, slug = filename minus date prefix |

No `needs human evidence` item other than #10. No claim is filled with plausible generated detail.

## AEO/GEO and discovery audit

Classification (mine, agreeing with the packet's): **AEO HIGH**, **GEO HIGH** — definition/explainer with genuine leftover questions; evidence-led informational content with primary sources a generative system can retrieve and cite.

- **Answer ownership (AEO):** H2 1 owns "how is agent security different from normal software security" and answers in its first sentence; the four-boundary answers are each owned by the bullet that carries them. No section exists only to restate the keyword. Extraction keeps subject and scope ("cho ứng dụng dùng LLM") — the missing piece is the list version (MINOR-3).
- **Entities/natural structure (AEO/GEO):** `agent`, `tool`, `LLM`, `MCP`, `prompt injection` are stable; the two label mismatches in MINOR-4 are the only entity ambiguity I found in the artefact.
- **Citation fidelity (GEO):** sources sit beside the claims they support and are primary (OWASP project source, Meta, Willison) — good. The one fidelity risk that would survive extraction is MAJOR-1; an assistant quoting the passage would misstate Willison's framework. No statistic appears that is not in its source; no borrowed-competitor material; no unsourced vendor claim.
- **Discovery/indexing:** not audited — canonical, robots, crawler controls, sitemap and rendered page belong to §13 and to publication, which are out of scope here. No `llms.txt`/AI-schema is required, and none is missing.
- **Measurement promises:** none made (good — the excerpt promises four questions, not visibility).

## Validation evidence

```bash
# cwd = /Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills
node .agents/skills/blog-audit/scripts/analyze-article.mjs \
  plans/260925-1511-loosen-blog-skills/reports/drafts/security-opening/A.md      # metrics above
node scripts/terminology.mjs check \
  plans/260925-1511-loosen-blog-skills/reports/drafts/security-opening/A.md      # clean: no false-friend gloss, no missing expansion
node scripts/terminology.mjs search "sandbox" / "tool permission" / "security"   # keep-english(gloss-once) buckets; no lexicon entry for "bảo mật"
diff /tmp/loosen-phase5/security-opening/new/draft.md plans/…/security-opening/A.md   # identical (1056 words incl. frontmatter)
grep -n '!' / '—' <candidate>                                                    # single line 20 (the IMAGE comment only)
grep -n '^title:' src/content/blog/ai/*.md ; grep -l '^# ' …                     # house convention: no body H1; English keyword in titles
ls src/content/blog/ai/ | grep ai-agent-khac-chatbot ; grep -n '^draft:' <target> # link destination live (draft: false)
```

Sources reopened 2026-09-25 (full reads, not snippets): OWASP `LLM01:2025` and `LLM06:2025` raw sources in the OWASP project repo; <https://owasp.org/www-project-top-10-for-large-language-model-applications/> (resolves, overview only); <https://ai.meta.com/blog/practical-ai-agent-security/>; <https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/>; <https://simonwillison.net/2025/Nov/2/new-prompt-injection-papers/>.

Not run, by contract: build/type/lint/test gates, rendered-page checks, visual-manifest validation (no manifest exists for this artefact) — §13 out of scope.

## Human evidence required

One item: the first-hand damage figure behind `[CẦN NGUYÊN BỔ SUNG]` on line 26 — **or** the owner's decision to drop the sentence and let the labelled illustration carry the point (recommended, since the brief records first-hand `không`). No other claim in the excerpt needs evidence the site does not already have.

## Learning notes

- `MAJOR-1` (Willison scope misattribution) — class `execution-miss`: `references/audit-method.md#4-factual-and-source-audit` (confirm a source has not strengthened or distorted the original) and `blog-write/references/editorial-method.md#research-and-evidence` were clear; the packet's own claim map separates the two frameworks, and the draft still merged them into one "ba thứ đó" sentence. Recurrence in a second article would promote it to `skill-gap` with an explicit rule: never let one sentence carry two sources' framings.
- `MINOR-1` (reader-visible placeholder the argument does not need) — class `input-gap`: `blog-write/references/editorial-method.md#first-hand-experience`. With first-hand `không`, the drafter constructed a first-hand need instead of writing around it; a sharper rule is "the marker marks an unavoidable gap, it does not create one".
- `MINOR-4` (description terms vs body labels) — class `execution-miss`: `blog-write/references/vietnamese-terminology.md` ("do not change the working term between title, headings, body"; keep-english terms stay English). Watch for recurrence; `tool permission` and `sandbox` are both in `data/editorial-terminology.json`, so this is not a lexicon gap.
- `MINOR-2`/`MINOR-3` (source nuance narrowed; landing page cited for claims it does not contain) — class `execution-miss`: `#4-factual-and-source-audit`. Not repeated enough in this artefact to change the skill.
- `MINOR-5`, `MINOR-6` — single occurrences, `/model-variance`; nothing to change.

## Unresolved questions

None raised by this audit beyond the single owner decision listed under Human evidence required (supply the figure or cut the sentence). Whether the excerpt's four boundary labels should follow the description's English working terms or the description should follow the body's Vietnamese phrasing is a style choice for the owner; this audit recommends the first-use double form (MINOR-4's action) so both surfaces agree.
