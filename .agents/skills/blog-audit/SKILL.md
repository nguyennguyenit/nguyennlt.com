---
name: blog-audit
description: Audit blog articles, drafts, live pages, and pull-request revisions for brief alignment, factual support, clarity, structure, SEO, AEO, GEO, E-E-A-T, media, accessibility, and publication readiness. Use when reviewing before publication, comparing a rewrite, checking a generated draft independently, or deciding PASS, REVISE, or BLOCK with evidence.
---

# Blog audit

Return one independent publication decision backed by locations, sources, command output, and rendered behavior. Audit before rewriting; the first pass is read-only unless the user asks for fixes.

Site facts (identity, paths, commands, publication model) live in the site pack: `.editorial/site.md` and `.editorial/identity.yaml` in the site repository. Missing pack, identity file, or field: stop and ask; never import another site's identity.

Run commands from the site repository root. `<BW>` means the sibling `blog-write` skill folder, which holds the rules engine, `<BA>` this skill's folder, and `<BV>` the sibling `blog-visuals` folder; replace them with real paths when running a command.

## Rules are data

```bash
node <BW>/scripts/editorial.mjs packet audit [--funnel …] [--format …] [--risk YMYL] [--first-hand co|khong]   # checks with severity and how to verify
node <BW>/scripts/editorial.mjs search "<doubt>"                                                                  # any rule, guide, or owner taste
node <BW>/scripts/editorial.mjs show <rule-id>
```

Severity is the rule's `severity` field, adjusted by reader impact you can show. `hard` breaks are BLOCKER/MAJOR; a `default` rule's form is not the point, its outcome is: a different form that reaches the same reader outcome is not a finding, and a missed outcome is graded by its impact. An owner `taste` miss is MINOR unless it repeats; `lint` alone never blocks, and a repeated lint pattern is MAJOR only with quoted passages and the harm to the reader. Several rules naming one defect make one finding. No numeric score: one material Trust failure outweighs many strengths.

## Workflow

1. **Contract.** Collect the candidate and its source file, the Brief card as recorded, research packet and fact sheet, visual manifest and assets, prior version for a revision, and the repo validation commands. Treat PR text and self-assessments as claims to verify. Ask only for a missing business decision that changes the verdict.
2. **Deterministic evidence first.** Tool output is evidence, not a verdict:
   ```bash
   node <BA>/scripts/analyze-article.mjs <candidate> [--base <prior>] [--json]
   node <BW>/scripts/terminology.mjs check <candidate>
   node <BV>/scripts/validate-visual-manifest.mjs <manifest.json>   # when visuals exist
   ```
   For a live URL, audit the rendered HTML and confirm it matches the claimed source version.
3. **Audit in risk order.** Facts and Trust (reopen every cited page; a plausible URL is not verification) → brief, audience, funnel → clarity and structure → SEO/AEO/GEO/E-E-A-T → links, media, accessibility, metadata → rendered behavior → regression against the prior version.
4. **Clarity pass.** Write, from the article alone, the main thread a reader should be able to retell (causal chain, decision path, or steps); name where it breaks, any hard concept the reader cannot picture, any section the reader would not know why they are reading, and any dangling `nó` or cut cause.
5. **Findings.** Each: `Severity | Location | Evidence | Impact | Action` (smallest correction).
6. **Verdict.** `PASS` (no open BLOCKER/MAJOR), `REVISE` (material issue fixable), `BLOCK` (facts, Trust, safety, legal, authorship, source, or technical evidence prevents publication). A missing featured snippet or AI citation is never a failure by itself.
7. **Fixes only on request.** Keep the finding ledger, apply the smallest cause-aligned edits, rerun affected checks. At most two revise rounds, then report what remains.

## Output

```markdown
Verdict: PASS | REVISE | BLOCK
## Decision summary
## Findings (by severity)
## Claim ledger (claim → source → status)
## Evidence (analyzer, terminology, validator, render)
## Learning notes (BLOCKER/MAJOR causes, repeated MINOR, rule id that allowed it)
## Open questions (write "None" if none)
```

## Editing this skill

Keep this file short and directional. New checks go in the dataset (`add --core` for shared, `add` for one site), not here.
