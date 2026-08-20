---
date: 2026-07-11
session: ai-agent-authoring-architecture
status: approved
---

# Journal: 2026-07-11 — AI Agent Authoring Architecture

## Context

The site already has a static-first Astro 6 pipeline, typed content validation, Git history, CI, and preview deployments. The goal was to reduce research and drafting effort without surrendering factual accuracy, personal voice, or publication control.

## What Happened

- Compared the existing Astro + Markdown/MDX workflow with EmDash and direct autonomous publishing.
- Approved a repository-native workflow controlled from the Codex app on macOS and executed in Codex Cloud.
- Split authoring and review into separate Codex tasks: the writer researches and drafts; the reviewer fact-checks, edits, and prepares visuals.
- Codex starts the article with `draft: true`, then changes it to `draft: false` only when the GitHub Draft PR becomes a publication candidate. Cloudflare renders that branch preview; merge publishes to production.
- Kept final factual, voice, visual, and SEO review with Nguyễn NLT, who alone approves and merges.

## Reflection

The underlying need is safer authoring throughput, not a CMS or self-hosted agent platform. Reusing the current stack and existing ChatGPT Pro Codex entitlement keeps the first iteration small, auditable, and reversible. A five-post pilot should measure workflow friction before adding operational complexity.

## Decisions Made

| Decision | Rationale | Impact |
|---|---|---|
| Retain Astro 6 + Markdown/MDX | Existing static pipeline already supports validation, previews, history, and rollback | No CMS migration or new runtime surface |
| Use Codex app + Codex Cloud | macOS app provides control; Cloud provides isolated hosted execution | No local or self-hosted agent runtime required |
| Separate writer and reviewer tasks | Independent contexts reduce self-review bias | Research, drafting, fact-checking, editing, and visuals have explicit handoffs |
| Limit Codex to branches and GitHub Draft PRs | Least privilege protects factual quality, brand voice, and production | No autonomous merge, deploy, or publishing permission |
| Keep Cloudflare as deployment platform | Existing previews and production hosting already fit the Git workflow | Draft PR preview before human-approved production deploy |
| Nguyễn NLT reviews and merges | Editorial accountability remains human | Every published post has explicit owner approval |
| Use existing ChatGPT Pro entitlement | Codex usage is already available for the pilot | Avoid API automation and new usage billing initially |
| Exclude VPS, GoClaw, Claude Code, and EmDash initially | Their orchestration, operations, or CMS benefits are not yet proven necessary | Reconsider only from pilot evidence |

## Next Steps

- Plan Codex Cloud environment setup, editorial context, scoped commands, Draft PR metadata, and validation gates.
- Run a five-post pilot and measure draft time, corrections, CI failures, and approval time.
- Reassess CMS, self-hosted orchestration, or deeper automation only from pilot evidence.

## Unresolved Questions

- Should citations be public or retained only in PR metadata?
- Which concrete rules define Nguyễn NLT's editorial voice and prohibited content?
