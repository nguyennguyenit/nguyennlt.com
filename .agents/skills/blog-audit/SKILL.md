---
name: blog-audit
description: Audit blog articles, drafts, live pages, and pull-request revisions for brief alignment, factual support, clarity, logic, editorial quality, structure, SEO, AEO, GEO, E-E-A-T, media, accessibility, and publication readiness. Use when reviewing before publication, comparing a rewrite, checking a generated draft independently, or deciding PASS, REVISE, or BLOCK with evidence.
---

# Blog audit

Canonical copy: `.agents/skills/blog-audit/` (Codex). Editing this skill still requires syncing **all three** skills (`blog-write`, `blog-audit`, `blog-visuals`) across `.agents/skills/`, `.claude/skills/`, and `.cursor/skills/`:

```bash
bash scripts/sync-agent-skills.sh
```

Return an independent publication decision supported by locations, sources, evidence commands, rendered behavior, and validation results. Audit before rewriting; do not make the artifact pass by silently fixing it during the first pass.

Read [references/audit-method.md](references/audit-method.md) completely before auditing, and reopen every time-sensitive source used to support a finding. Each rule lives in one place:

- Severity model and per-section checks: `references/audit-method.md#2-severity-model`.
- Clarity tests, opening, structure, running example, linking, images: `blog-write/references/editorial-method.md` anchors `#clarity-tests`, `#opening`, `#structure`, `#running-example`, `#linking`, `#images`.
- Punctuation and list markers: `blog-write/references/vietnamese-punctuation.md#lint-and-fix`.
- Terminology: `data/editorial-terminology.json` through `node scripts/terminology.mjs`.
- Visual style, route, prompt, manifest shape and validator: `blog-visuals/`.

## Operating rules

- Treat the brief, source artifacts, repository contracts, and rendered page as evidence. Treat a PR description, earlier approval, and author self-assessment as claims to verify.
- Load the site identity file named in `blog-write/references/project-contract.md`. Missing file or missing required fields: stop and ask the user to declare them; never import another site's identity and never assume `mình`–`bạn`.
- Ask only for a missing business decision that materially changes the verdict. Infer recoverable context from the repository or live page first.
- Do not use a numeric quality score. One material Trust failure outweighs many strengths.
- Do not promise ranking, featured snippets, AI citations, traffic, or a stable AEO/GEO effect.
- Do not require a fixed word count, heading count, source count, FAQ quota, FAQPage schema, special AI schema, or `llms.txt` unless a verified project contract does. Image density and other defaults are judged by reader effect (§12).
- Separate observation, inference, recommendation, and user decision. Preserve explicit user decisions; present the trade-off and options before recommending a reversal. Keep the first pass read-only unless the user explicitly asks for fixes.

## Workflow

### 1. Establish the audit contract

Collect or infer: the candidate article, draft, or live URL and its owning source file; the brief card as recorded (confirmed audience, voice + xưng hô, funnel stage, running-example decision, first-hand decision, draft model, primary intent, promised outcome, non-goals); the research packet and claim-to-source map, private `VisualAssetManifest`, visual briefs, and assets when they exist; the prior/live version when reviewing a revision; repository content schema, style rules, route, and validation commands; topic risk, required human evidence, and AEO/GEO applicability with a reason.

Verify the authoring workflow's AEO/GEO decisions instead of copying them; classify each as `HIGH`, `MEDIUM`, `LOW`, or `NOT_APPLICABLE` yourself when the packet has none.

### 2. Produce deterministic evidence

```bash
node .agents/skills/blog-audit/scripts/analyze-article.mjs <candidate> [--base <prior-version>] [--json]
node scripts/terminology.mjs check <candidate>
node .agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs <manifest.json>   # only when a manifest exists
```

Analyzer, terminology, and validator output is **evidence, not a verdict**: report what it found and apply the severity model to the reader impact. Explain material deltas such as lost heading hierarchy, removed sources, missing alt text, a missing or misplaced `Trả lời nhanh`, a missing representative image, or terminology counts that moved.

When visuals exist, a `blocked` decision intentionally fails readiness validation and requires `BLOCK` until its named inputs are supplied; never relabel it to pass. Images generated or placed without a `blog-visuals` call, or without a completed manifest, are at least `REVISE`. Do not trust a manifest's self-reported inspection status: reproduce provenance, crop, mobile, light/dark, equivalent-text, and generated-evidence checks against the asset and the rendered page. Style, route, and prompt policing belongs to `blog-visuals`; this audit checks need, manifest validity, provenance, rendering, caption, alt, and accessibility (§12).

For a live page, inspect rendered HTML and resolve the owning source file; verify that the live page corresponds to the claimed version.

### 3. Audit in risk order

Follow the complete checks in `references/audit-method.md`:

1. brief card, audience, voice, funnel, reader outcome (§3); factual correctness and source fidelity (§4);
2. clarity and logic: the four clarity tests plus the logic checks (§5); editorial quality, originality, terminology, punctuation leftovers (§6); structure and scanability (§7);
3. SEO baseline, AEO, GEO, E-E-A-T, Trust (§8–§11); links, media, accessibility, metadata, schema, crawler controls (§12);
4. repository validation and rendered behavior (§13); before/after regression for revisions (§14).

Correctness and Trust findings take precedence over polish. Reopen cited pages; a plausible URL is not verification.

### 4. Clarity pass

Run the four clarity tests owned by `blog-write/references/editorial-method.md#clarity-tests` and record the result as evidence:

- **Retell:** write the 3–5 step causal chain the reader should be able to retell. If it cannot be written from the article alone, the failure names the paragraph where the chain breaks.
- **Picture:** list each hard concept with the concrete scene or comparison that carries it. Name every concept that has no picture, and any analogy that arrives before the literal meaning.
- **No drift:** for each neighbouring H2 pair, ask whether the second answers the question the first raised. If swapping them still reads, the joint is broken.
- **No dangling thought:** ambiguous `nó`, cut cause, invites with no object, and passages that never say what, how, or why it matters at the confirmed depth.

### 5. Record findings

For every actionable finding, record:

```text
Severity: BLOCKER | MAJOR | MINOR
Location: exact heading, paragraph, claim, file, or rendered element
Evidence: observed fact and supporting source or command
Impact: reader, trust, discovery, accessibility, or publication consequence
Action: smallest concrete correction
```

Keep strengths brief and evidence-based. Do not bury findings below a long summary of what the article already does well.

### 6. Return one verdict

- `PASS`: no unresolved blocker or major finding; remaining minor issues are explicitly accepted or non-material.
- `REVISE`: no unresolvable blocker, but at least one material issue must be corrected before publication.
- `BLOCK`: factual, Trust, safety, legal, authorship, source, or technical evidence prevents responsible publication.

The absence of an observed featured snippet or AI citation is never by itself a failure. A crawler or preview control that contradicts an explicitly selected discovery goal can be a material technical finding.

### 7. Fix and re-audit only when requested

The write → lint/fix → audit → revise loop runs at most **two** revise rounds; after that, report the remaining findings to the owner instead of looping again. When the user asks for fixes, preserve the finding ledger, apply the smallest cause-aligned revisions, rerun affected checks, and report which findings were resolved. Do not silently change user-approved scope, voice, claims, or trade-offs.

## Required output

```markdown
Verdict: PASS | REVISE | BLOCK

## Decision summary
## Brief and applicability
## Clarity: retell chain, concepts without a picture
## Structural metrics and before/after delta
## Findings ordered by severity
## Claim audit ledger
## AEO/GEO and discovery audit
## Validation evidence
## Human evidence required
## Learning notes
## Unresolved questions
```

Omit empty narrative, but explicitly write `None` for unresolved blockers, human-evidence requests, or questions so the handoff cannot imply they were checked when they were not.

Under `Learning notes`, list each `BLOCKER`/`MAJOR` finding (and any repeated `MINOR`) with a proposed class and the skill section that caused or allowed it, using the classes in [blog-write/references/learning-loop.md](../blog-write/references/learning-loop.md#classes). The audit stays read-only: the writing workflow appends these to the log.
