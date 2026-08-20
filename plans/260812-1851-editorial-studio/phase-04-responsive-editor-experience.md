---
phase: 4
title: 'Responsive Editor Experience'
status: pending
priority: P1
effort: '7-9 days'
dependencies: [1, 3]
---

# Phase 4: Responsive Editor Experience

## Overview

Build the complete desktop and mobile authoring experience: article library, structured metadata, Markdown editing, instant/exact preview, media insertion and resilient local recovery.

## Requirements

- Functional: full create/edit/save/preview workflow at 320px through desktop.
- Functional: structured fields mirror `blogSchema` and show field-level errors.
- Functional: upload an image, convert it to WebP, enter alt/caption and insert valid Markdown.
- Non-functional: keyboard accessible, 44px touch targets, no horizontal overflow and reduced-motion support.

## Architecture

Preact owns UI state; CodeMirror 6 owns Markdown editing. A client adapter serializes Studio API contracts and stores only unsaved recovery content locally—never tokens. Instant preview sanitizes rendered Markdown and reuses extracted prose tokens/classes. Exact preview opens the validated branch deployment. Desktop uses library + editor + preview panes; mobile uses route/tab views with a persistent but non-obscuring action bar.

## Related code files

- Create: `apps/studio/src/app.tsx`
- Create: `apps/studio/src/api-client.ts`
- Create: `apps/studio/src/state/editor-store.ts`
- Create: `apps/studio/src/components/article-library.tsx`
- Create: `apps/studio/src/components/article-editor.tsx`
- Create: `apps/studio/src/components/frontmatter-form.tsx`
- Create: `apps/studio/src/components/markdown-editor.tsx`
- Create: `apps/studio/src/components/article-preview.tsx`
- Create: `apps/studio/src/components/media-dialog.tsx`
- Create: `apps/studio/src/components/action-bar.tsx`
- Create: `apps/studio/src/components/status-banner.tsx`
- Create: `tests/e2e/studio-editor.spec.ts`
- Create: `tests/e2e/studio-responsive.spec.ts`
- Modify: `src/components/layout/prose.astro` or extract a shared prose-style contract
- Modify: `apps/studio/src/styles.css`

## Implementation steps

1. Build article library with search, draft/published filters, update timestamps and clear sync state.
2. Render schema-driven metadata controls for title, description count, category, tags, dates, image, featured, author, language and draft state.
3. Integrate CodeMirror with Markdown shortcuts, undo/redo, image insertion and accessible labels/toolbar.
4. Implement sanitized instant preview and share the production prose design contract without copying an unmaintainable class list. Detect MDX constructs, label the instant preview limitation and require exact branch preview rather than executing MDX in-browser.
5. Add browser-side image resize/Canvas WebP conversion, preview, alt/caption validation and staged upload.
6. Add explicit **Lưu bản nháp**, **Kiểm tra & xem bản chính xác**, **Gửi duyệt**, **Xuất bản/Cập nhật bài viết** actions with distinct risk hierarchy.
7. Implement local crash recovery keyed by article/draft SHA; warn before discarding or switching with unsaved changes.
8. Desktop layout: resizable editor/preview with usable article library. Mobile layout: full-screen library/editor/preview tabs, safe-area action bar and no side-by-side requirement.
9. Handle loading, offline, validation, conflict, expired session, failed preview and successful deployment states accessibly.

## Success criteria

- [ ] Full workflow is usable at 320px, 390px, 768px and 1280px.
- [ ] All standalone controls provide at least 44px target and visible focus.
- [ ] Editor remains usable with touch selection and virtual keyboard open.
- [ ] No horizontal page overflow; code/table preview scrolls within its content region.
- [ ] Instant preview renders headings, lists, links, code, tables, blockquotes and images safely.
- [ ] Exact preview clearly states the validated commit SHA.
- [ ] Unsaved work survives reload and is never mistaken for server-saved draft.
- [ ] Light/dark and reduced-motion contracts follow existing site tokens.

## Risk assessment

Mobile editing fails if desktop panes are merely compressed. Design and test mobile as a separate navigation composition using the same components/state. Browser image conversion varies, so retain byte-level server validation.

## Security considerations

Sanitize all preview HTML, disallow raw script/event attributes and avoid rendering untrusted content outside the preview sandbox. Local recovery must not contain credentials and needs a clear delete action.

## Validation

```bash
pnpm studio:build
pnpm test:e2e -- studio-editor studio-responsive
pnpm lint
pnpm check
```
