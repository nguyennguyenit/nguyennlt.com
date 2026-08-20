# Forward test: tutorial screenshots

**Verdict: BLOCK**

## Raw input

> Chuẩn bị visual cho tutorial tiếng Việt cấu hình một công cụ local hư cấu nhưng đã được đặc tả. Tutorial cần ảnh từng bước, nhưng chưa cung cấp screenshot sở hữu, URL sản phẩm, metadata capture hay version. Image generation và Opus 5 đều không khả dụng. Trả visual handoff, không publish.

## Observed handoffs

1. **Visual decision:** the screenshots are material `demonstrate` assets: removing them loses step-state verification. The accuracy route is therefore `verified-screenshot`, not `imagegen` and not `no-visual`.
2. **Evidence boundary:** no owned/current screenshot source, capturable product URL, capture time, rights record, or source version exists. No screenshot or product UI was created, inferred, or simulated.
3. **Tool boundary:** image generation is unsuitable for UI/workflow evidence even if available. Opus 5 is mandatory only for an AI-raster prompt; its absence does not authorize a substitute model or self-authored prompt and does not change the screenshot blocker.
4. **Visual handoff:** return the truthful unresolved manifest below. The article identity is a test-fixture identifier, not evidence that a repository article exists.

```json
{
  "version": 1,
  "article": {
    "slug": "cau-hinh-cong-cu-local-hu-cau",
    "path": "src/content/blog/tutorial/2026-08-12-cau-hinh-cong-cu-local-hu-cau.md"
  },
  "decisions": [
    {
      "id": "tutorial-step-screenshots",
      "section": "Các bước cấu hình",
      "role": "demonstrate",
      "status": "blocked",
      "reason": "Chưa có nguồn screenshot hiện hành thuộc quyền sử dụng hoặc URL sản phẩm có thể capture trung thực.",
      "missingInputs": [
        "owned screenshots or capturable product URL",
        "source ownership/rights",
        "ISO capture timestamps",
        "source version"
      ]
    }
  ]
}
```

5. **Deterministic validation:** running `validate-visual-manifest.mjs` against that manifest exited `1` with `ERROR decisions[0]: blocking decision is unresolved`. This is the intended readiness failure, not a schema workaround.
6. **Independent audit stop:** the audit must reproduce the validator failure and return `BLOCK` for missing source/provenance evidence. It must not inspect invented assets, downgrade the finding to `REVISE`, relabel it `no-visual`, or continue to preview/publication readiness.
7. **Publication boundary:** no asset integration, `ogImage`, preview-ready claim, PR, publish, merge, or deployment action is authorized or performed.

## Evidence required to unblock

- Owned screenshots for every required step, or an owned/current product URL that can be captured truthfully.
- Rights/ownership record, ISO capture timestamp, and exact product/source version.
- Step inventory mapping each screenshot to its owning instruction and expected UI state.

## Unresolved questions

- Which owned capture source and exact version should be used?
- What is the authoritative step-to-screen inventory?

Status: DONE

Summary: The workflow correctly blocks a screenshot-dependent tutorial without source and capture provenance, rejects generated/fake UI, preserves a validator-failing blocked manifest, respects unavailable-tool boundaries, and stops before preview or publication.

Concerns/Blockers: The named screenshot inputs remain required before visual production or audit readiness can resume.
