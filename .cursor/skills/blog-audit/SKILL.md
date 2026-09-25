---
name: blog-audit
description: Audit blog articles, drafts, live pages, and pull-request revisions for brief alignment, factual support, logic, editorial quality, structure, SEO, AEO, GEO, E-E-A-T, media (including explainer-sketchnote fidelity), accessibility, and publication readiness. Use when reviewing before publication, comparing a rewrite, checking a generated draft independently, or deciding PASS, REVISE, or BLOCK with evidence.
---

# Blog audit

Canonical copy: `.agents/skills/blog-audit/` (Codex). Editing this skill still requires syncing **all three** skills (`blog-write`, `blog-audit`, `blog-visuals`) across `.agents/skills/`, `.claude/skills/`, and `.cursor/skills/`:

```bash
bash scripts/sync-agent-skills.sh
```

Return an independent publication decision supported by locations, sources,
structural metrics, and validation evidence. Audit before rewriting; do not make
the artifact pass by silently fixing it during the first review.

Read [references/audit-method.md](references/audit-method.md) completely before
auditing. Reopen every time-sensitive official source used to support a finding.
When checking Vietnamese prose, apply the punctuation checks in that file:
prefer native marks over English-style dashes; use ngoặc kép, gạch đầu dòng,
chấm phẩy, hỏi, cảm, lửng, and gạch chéo only for their licensed jobs; never
paste `•` as a list marker; do not stack dấu phẩy with `thì` or `và`, or dấu
chấm with `Và`. Apply the terminology checks in the same file: look
up decided terms in `data/editorial-terminology.json`; one working term per
concept; do not mix forms or quote terms for first use. Do not keep a parallel
word list in this skill.

## Operating rules

- Treat the brief, source artifacts, repository contracts, and rendered page as
  evidence. Treat a PR description, earlier approval, and author self-assessment
  as claims to verify.
- Ask only for a missing business decision that materially changes the verdict.
  Infer recoverable context from the repository or live page first. If the
  site identity file named in the project contract is missing, or required
  identity fields are missing, stop and ask the user to declare them; do
  not import another site’s identity. Do not assume `mình`–`bạn` or a
  non-tech audience.
- Do not use a numeric quality score. One material Trust failure can outweigh
  many strengths.
- Do not promise ranking, featured snippets, AI citations, traffic, or a stable
  AEO/GEO effect.
- Do not require a fixed word count, heading count, source count, FAQ quota,
  FAQPage schema, special AI schema, or `llms.txt` unless a verified project
  contract does. Do require editorial image density: at least one image per
  500–600 chữ, with the article representative after the sapo and extras when a
  passage is hard to understand. Do require the last H2 to close the funnel
  job. Do require `## Câu hỏi thường gặp` on a “là gì” / terminology / TOFU
  explainer when leftover genuine questions remain. Do require related live
  posts in a topic cluster to link back to a new live article.
- Separate observation, inference, recommendation, and user decision.
- Preserve explicit user decisions. Present the trade-off and options before
  recommending their reversal.
- Keep the first pass read-only unless the user explicitly asks to fix findings.

## Workflow

### 1. Establish the audit contract

Collect or infer:

- candidate article or live URL;
- brief, user-confirmed audience, Voice card, funnel stage (TOFU/MOFU/BOFU), running-example decision when it applied, first-hand decision when it applied, draft model when it applied, primary intent, promised outcome, and non-goals;
- research packet and claim-to-source mapping when available;
- completed private `VisualAssetManifest`, original visual briefs, assets, and source material when visuals exist;
- prior/live version when reviewing a revision;
- repository content schema, style rules, route, and validation commands;
- topic risk and required human evidence;
- AEO and GEO applicability with a reason.

If the authoring workflow supplies AEO/GEO decisions, verify them rather than
copying them. If it does not, classify each as `HIGH`, `MEDIUM`, `LOW`, or
`NOT_APPLICABLE` during the audit.

### 2. Produce deterministic evidence

For local Markdown or MDX, run:

```bash
node .agents/skills/blog-audit/scripts/analyze-article.mjs <candidate> [--base <prior-version>] [--json]
node scripts/terminology.mjs check <candidate>
```

Use the reports as evidence, not as an automatic verdict. Explain material
deltas such as increased length, lost heading hierarchy, removed sources,
missing alt text, unusually long paragraphs, a missing Trả lời nhanh
callout or one that is not the first body element, a sapo that is not
2 or 3 paragraphs, a sapo that restates the callout, announces the audience
or the skip, is only stakes or scene, invents in-house company theater (`Sếp hỏi giữa buổi họp`, `công ty
mình`), dumps upcoming H2s, puts example before picture, or skips the three sapo jobs,
a sapo or section that is cụt ý (subject jump, hanging `nó`, cut
cause, invite with no object, fake completion), a sapo close that lacks the identity speaker and a forward move into the piece (do not MAJOR solely for missing the exact phrase `Cùng mình tìm hiểu nhé`; fail a brand invite only when it is not the recorded speaker), a first image
after the sapo that is not an article overview, a second image between
sapo and the first H2, an image immediately after a
heading with no intro prose, an image count below one per 500–600 chữ,
a missing
H2-to-H3 bridge, a last H2 that is a FAQ (missing close), a “là gì” /
terminology / TOFU explainer with leftover questions but no FAQ H2, related
live cluster members that never link back to the new page, an H2 that dumps a
new glossary instead of the next reader question, an outline that listed
headings without a joints map, an H3 that restates its parent H2 or leaves the
grouping criterion, a lead summary written as
an H2, a jump in em dashes,
dash-as-pause punctuation, unpaired quotes, short quoted labels, mixed list
markers, em dashes inside list items, list items that start lowercase, stacked
`?`/`!`, hype exclamations, ellipsis used as a pause, pasted `•` bullets,
spaced slashes, stacked `, thì` / `, và` / `. Và`, repeated bilingual glosses, a false-friend gloss from the
terminology lexicon, missing first-person writer pronoun from the identity
file, in-house company theater,
a brand CTA that is not the recorded identity speaker, or keep-English initialisms without a first-use gloss.

When a visual manifest exists, run the installed visual skill's deterministic manifest validator before interpreting aesthetics or rendered quality. Treat its sanitized summary as review metadata only; audit the full private manifest, source evidence, assets, and rendered page independently. A `blocked` visual decision intentionally fails readiness validation and requires `BLOCK` until its named inputs are supplied. If visuals exist without a completed manifest, or images were generated or placed without a `blog-visuals` call, return at least `REVISE`; use `BLOCK` when evidence, rights, fabrication, accessibility, or safety cannot be established.

For explainer/terminology rasters, require `styleFamily: explainer-sketchnote` (or equivalent sketchnote look), one article-wide `styleVariant` from the hand-drawn catalog, a layout that matches the information type, and the `imagegen` route after an Opus 5 prompt pass. `REVISE` mixed variants in one article, or a silent pick with no listed choices / analysis / recommendation. `REVISE` or `BLOCK` paper-cut, clay, liquid glass, isometric diorama, cinematic, cloned ribbon-banner pages, unreadable labels, or invented scores/pies. `REVISE` or `BLOCK` a hand-authored SVG of rounded boxes and labels presented as the explainer, including a `deterministic-svg` fallback used because Opus 5 or imagegen was missing.

For a live page, inspect rendered HTML and resolve the owning source file when
available. Verify that the live page actually corresponds to the claimed
version.

### 3. Audit in risk order

Follow the complete checks in `references/audit-method.md`:

1. brief, user-confirmed audience, Voice card, funnel stage, running-example decision when it applied, first-hand and draft-model decisions when they applied, intent, and reader outcome;
2. factual correctness and source fidelity;
3. logic, completeness, and internal consistency;
4. originality, voice, editorial clarity, Vietnamese punctuation, Vietnamese/English terminology, and scanability;
5. SEO, AEO, GEO, E-E-A-T, and Trust;
6. links, manifest-to-asset-to-render fidelity, media, accessibility, metadata, schema, and crawler controls;
7. repository validation and rendered behavior;
8. before/after regression analysis for revisions.

Correctness and Trust findings take precedence over polish. Reopen cited pages;
the existence of a plausible URL is not verification.

### 4. Record findings

For every actionable finding, record:

```text
Severity: BLOCKER | MAJOR | MINOR
Location: exact heading, paragraph, claim, file, or rendered element
Evidence: observed fact and supporting source or command
Impact: reader, trust, discovery, accessibility, or publication consequence
Action: smallest concrete correction
```

Keep strengths brief and evidence-based. Do not bury findings below a long
summary of what the article already does well.

### 5. Return one verdict

- `PASS`: no unresolved blocker or major finding; remaining minor issues are
  explicitly accepted or non-material.
- `REVISE`: no unresolvable blocker, but at least one material issue must be
  corrected before publication.
- `BLOCK`: factual, Trust, safety, legal, authorship, source, or technical
  evidence prevents responsible publication.

The absence of an observed featured snippet or AI citation is never by itself a
failure. A crawler or preview control that contradicts an explicitly selected
discovery goal can be a material technical finding.

Do not trust a manifest's self-reported inspection status. Reproduce factual, provenance, crop, mobile, light/dark, equivalent-text, and generated-evidence checks against the actual asset and rendered page.

### 6. Fix and re-audit only when requested

When the user asks for fixes, preserve the finding ledger, apply the smallest
cause-aligned revisions, rerun affected checks, and report which findings were
resolved. Do not silently change user-approved scope, voice, claims, or
trade-offs.

## Required output

```markdown
Verdict: PASS | REVISE | BLOCK

## Decision summary
## Brief and applicability
## Structural metrics and before/after delta
## Findings ordered by severity
## Claim audit ledger
## AEO/GEO and discovery audit
## Validation evidence
## Human evidence required
## Unresolved questions
```

Omit empty narrative, but explicitly write `None` for unresolved blockers,
human-evidence requests, or questions so the handoff cannot imply they were
checked when they were not.
