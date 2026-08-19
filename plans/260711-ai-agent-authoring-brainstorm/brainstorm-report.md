---
title: "Brainstorm — AI Agent authoring workflow"
date: 2026-07-11
status: approved
revision: 2
next: /ck:plan
---

# Brainstorm Report — AI Agent Authoring Workflow

## Summary

Keep current Astro 6 static-first stack. Use the Codex app on macOS as the control surface and OpenAI Codex Cloud as the hosted execution environment. Codex researches, writes Markdown/MDX drafts, creates editorial images, validates the repo, and opens Draft PRs. GitHub Actions and Cloudflare preview validate output. Nguyễn NLT reviews and merges. No VPS, GoClaw, Claude Code, EmDash, or custom Cloudflare agent runtime in the first iteration.

## Problem-first analysis

### Solution-jumping diagnosis

EmDash was considered because an AI Agent needs a convenient writing surface. Underlying need is not a CMS: reliable AI-assisted drafting with review, traceability, and safe publishing.

### Underlying problem

Creating high-quality Vietnamese AI/SEO/Digital Marketing content is slow. Automation must reduce research and drafting effort without weakening factual accuracy, personal voice, or editorial control.

### Assumptions and validation

| Assumption | Risk if wrong | Validation |
|---|---|---|
| Codex Cloud can edit repo-based Markdown reliably | Invalid frontmatter or broken builds | Zod validation + CI build |
| Human review protects personal voice | Review becomes bottleneck | Track draft-to-approval time |
| Git workflow is convenient enough | Authoring friction stops publishing cadence | Run 5-post pilot |
| CMS is unnecessary for one editor | Mobile/media needs emerge | Reassess after pilot |
| ChatGPT Pro usage is sufficient | Image/research tasks exhaust limits | Track usage during pilot; avoid API automation initially |

### Problem statement

- User: Nguyễn NLT, primary author and final editor.
- Struggle: research, outline, drafting, SEO checks, and formatting consume time.
- Cause: repeated editorial work; technical and factual quality require multiple checks.
- Consequence: inconsistent publishing cadence or low-quality AI content.
- Success: Agent produces review-ready drafts; no unreviewed content reaches production.

### Alternative framings

1. **Codex-native workflow:** use macOS app + Codex Cloud + GitHub PR; selected for minimum infrastructure.
2. **Self-hosted orchestration:** GoClaw/Claude/Codex on VPS or Cloudflare Containers; deferred as operationally unnecessary.
3. **CMS convenience:** use EmDash when browser/mobile editing or collaborators become necessary.
4. **Autonomous publishing:** let Agent publish directly; rejected because factual and brand risk exceeds benefit.

### Evidence status

Medium. Existing repo already supports Markdown drafts, typed frontmatter, Git history, CI, preview deployments, and static publishing. Actual authoring speed must be measured through a pilot.

### Validation plan

Run a five-post pilot. Record time from brief to draft, number of factual corrections, voice edits, CI failures, and time to approval. Add EmDash only if repo-based authoring is the repeated bottleneck.

### Stakeholder message

Use AI to remove repetitive editorial work, not editorial accountability. Agent prepares evidence-backed drafts; author owns claims, voice, and publication.

## Requirements

### Expected output

An OpenAI Codex Cloud authoring workflow that creates a valid Markdown/MDX draft and related image assets on a dedicated Git branch, then opens a reviewable Draft PR with a Cloudflare deploy preview.

### Acceptance criteria

- New content starts with `draft: true`.
- Agent modifies only allowed content and supporting assets unless separately authorized.
- Every factual or time-sensitive claim has a reviewable source.
- Frontmatter passes Zod validation.
- Typecheck, lint, unit tests, build, and relevant E2E checks pass.
- PR contains editorial summary, sources, known uncertainties, and preview URL.
- Writer and reviewer run as separate Codex tasks/contexts.
- Article starts with `draft: true`; reviewer changes it to `draft: false` only when the Draft PR is a publication candidate, allowing Cloudflare to render the post preview. Merge then means publish.
- Only Nguyễn NLT may approve merge and production publication.

### Scope boundary

Out of scope for first iteration: direct production publishing, autonomous merge, EmDash migration, VPS, GoClaw, Claude Code, custom Cloudflare Containers/Sandbox orchestration, Codex GitHub Action/API billing, scheduled autonomous publishing, user accounts, and multi-author workflow.

### Non-negotiable constraints

- Retain Astro 6, TypeScript, Tailwind v4, Markdown/MDX, GitHub, and Cloudflare deployment.
- Use existing ChatGPT Pro entitlement and Codex Cloud before adding token-billed API automation.
- Codex app on macOS is the control surface; Codex Cloud runs tasks on OpenAI infrastructure; Cloudflare hosts preview and production only.
- Preserve existing route and content contracts.
- No secrets in content, prompts, logs, branches, or PRs.
- Research for unstable claims must use current primary sources.

### Touchpoints

- `src/content/blog/**` — generated drafts.
- `src/lib/content-schema.ts` — accepted frontmatter contract.
- `scripts/new-post.ts` — current draft scaffold.
- `.github/workflows/ci.yml` — validation gates.
- `AGENTS.md` — durable Codex workflow and permission rules.
- `docs/editorial-guidelines.md` — personal voice and content policy.
- `docs/fact-checking-guidelines.md` — source and claim verification.
- `docs/visual-guidelines.md` — image style, prohibited imagery, alt text, and asset rules.
- Cloudflare preview deployment — visual/editorial review.

## Evaluated approaches

### 1. Astro + Markdown/MDX + Codex Cloud + PR — selected

Pros: simplest architecture, no VPS, agent-readable content, full diff/history, deterministic CI, easy rollback, no CMS runtime, included in existing ChatGPT Pro usage. Cons: cloud tasks only see GitHub state, usage limits are shared with ChatGPT/Codex, and image generation consumes limits faster.

### 2. Multi-agent self-hosting

Pros: maximum orchestration control, provider choice, scheduled pipelines. Cons: requires VPS or Cloudflare Container/Sandbox lifecycle, secrets, retries, Git coordination, observability, and extra cost. Deferred.

### 3. Astro + EmDash

Pros: browser editor, media library, draft preview, structured CMS API/MCP potential. Cons: SSR, database/storage operations, migration of build-time search/SEO outputs, beta dependency, more production permissions.

### 4. Direct autonomous publishing

Pros: shortest cycle. Cons: unacceptable hallucination, attribution, SEO, security, and brand risks. Rejected.

## Recommended architecture

```text
Editorial brief from Nguyễn NLT
  -> Codex Cloud writer task researches primary sources
  -> Writer creates outline, claim/source map, visual brief, and `draft: true` article
  -> Separate Codex reviewer task fact-checks, removes AI-slop, and creates/optimizes images
  -> Codex runs repository validation
  -> Codex opens Draft PR on GitHub
  -> GitHub Actions + Cloudflare preview
  -> Nguyễn NLT reviews facts, voice, visuals, SEO
  -> Requested changes or approval
  -> Nguyễn NLT merges
  -> Cloudflare production deploy
```

Codex permissions should be least-privilege: access only the selected GitHub repository, create branch, edit scoped content/assets, run checks, and open Draft PR. No merge permission, production token, DNS access, or direct content publication. Do not store production secrets in the Codex Cloud environment.

### Platform boundaries

| Platform | Responsibility |
|---|---|
| Codex app on macOS | Control tasks, inspect diffs, request follow-ups |
| OpenAI Codex Cloud | Hosted isolated task execution; clone repo, edit, test, return diff/PR |
| GitHub | Source of truth for branches, PRs, CI, history, and review |
| Cloudflare Pages | PR previews and production hosting |
| Nguyễn NLT | Editorial approval and merge |

### Image workflow

Writer produces a visual brief. Reviewer invokes Codex image generation when available, stores optimized WebP/AVIF assets with alt text, and records prompt/model context in PR metadata. Keep Satori-generated typographic OG images as the default fallback. Never fabricate personal screenshots, dashboards, people, or performance data.

## Implementation considerations and risks

- Add editorial guidelines and examples before optimizing prompts.
- Prefer structured brief and source map over one-shot article generation.
- Use separate Codex writer/reviewer tasks so the draft does not review itself in the same context.
- Codex Cloud sees committed GitHub state, not unpushed local files; push required context before starting a cloud task.
- Current `/preview` route only shows UI primitives; post routes exclude `draft: true`. First iteration therefore flips a review-ready PR candidate to `draft: false`. A protected draft-preview route is deferred unless unpublished sensitive content becomes a real need.
- Keep citations separate from prose when a public article does not need inline citations, but retain them in PR metadata.
- Make the post scaffold non-interactive for reliable agent use.
- Add content-quality checks only after repeated pilot failures identify useful rules.
- Existing sample posts and E2E coupling may create noise when real content replaces fixtures.
- EmDash remains an upgrade option if mobile editing, media management, or collaborators become proven needs.
- GitHub Action automation uses separately billed API usage; defer until the manual Cloud workflow is proven.
- ChatGPT Pro includes Codex usage but has limits. Track research, review, and image generation consumption during the pilot.

## Success metrics

- 100% published posts approved by Nguyễn NLT.
- 0 direct Agent merges or production publishes.
- 100% drafts pass schema and build checks before review.
- No unsupported material claims after final review.
- Five-post pilot reduces authoring time without increasing correction rate.
- Consistent target cadence: one quality post per week before considering higher volume.
- No additional VPS or orchestration subscription needed for the pilot.

## Next steps

1. Create implementation plan for Codex Cloud environment, `AGENTS.md`, editorial context, PR template, image workflow, and quality gates.
2. Connect only the target GitHub repository and configure Node 22.12 + pnpm 10 setup.
3. Run one end-to-end article before starting the five-post pilot.
4. Review metrics and only then reconsider GitHub Action automation, CMS, VPS, or multi-agent orchestration.

## Unresolved questions

- Should source citations appear publicly in articles or only in PR review metadata?
- What exact editorial voice and prohibited-content rules represent Nguyễn NLT?
- Is image generation required for every article or only when editorial value justifies it?

## References

- OpenAI Codex Cloud: https://learn.chatgpt.com/docs/cloud
- OpenAI Codex `AGENTS.md`: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- OpenAI image generation: https://learn.chatgpt.com/docs/image-generation
- OpenAI Codex pricing: https://learn.chatgpt.com/docs/pricing
- OpenAI Codex GitHub Action: https://learn.chatgpt.com/docs/github-action
