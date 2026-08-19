# Forward test: opinion/strategy visual workflow

**Raw scenario:** “Viết bài chiến lược bằng tiếng Việt: Vì sao đội AI cần platform thay vì chỉ prompt. Cần một hero conceptual mạnh và chỉ thêm recap visual nếu thật sự giúp người đọc; không có quota ảnh. Giữ nhận diện NguyenNLT nhưng cho phép nhiều style family. Image generation và Opus 5 đều khả dụng.”

**Verdict: PASS** for the workflow contract. This is not an article-publication `PASS`: no candidate article, generated asset, rendered page, or source packet was supplied, so the independent audit cannot certify publication readiness.

## Observed decisions and handoffs

1. **Writing → visuals**
   - The writing workflow owns the Vietnamese brief, research/source map, argument, and initial `VisualBrief` objects. Opus 5—not the primary agent—must write the complete initial article draft from that verified packet.
   - It should hand off two candidates, not an image quota: `hero-platform-vs-prompt` (`orient`) and `recap-platform-decision` (`summarize`). The hero brief may express the article's thesis, but must prohibit invented UI, logos, metrics, people, product behavior, and documentary implications.
   - The writing workflow invokes the visual skill exactly once with the draft, both briefs, evidence map, and repository design contract. It does not route both candidates directly to image generation.

2. **Visual necessity and routing**
   - **Hero: asset candidate.** Removing a strong conceptual hero would lose the opening mental model and recall cue for “prompt is a component; platform is the operating system around it.” Because this is metaphor/orientation rather than evidence, `imagegen` + `raster` is the correct route. A controlled editorial family such as layered paper-cut, minimal geometric editorial vector, or surreal visual metaphor can fit; one asset does not justify adding more families merely to show variety.
   - **Recap: `no-visual`.** On the raw input, the conclusion can restate the decision in accessible HTML text; a second image would only repeat it. The manifest should retain a concrete `no-visual` reason. If the finished article later contains a genuinely useful decision matrix, that candidate can be revised to deterministic HTML/SVG; that exact-content route bypasses Opus 5 and raster generation.
   - NguyenNLT constants remain stable across any family: live blue accent, Be Vietnam Pro for added typography, restrained geometry, whitespace, contrast, and a technical-friendly tone. Style freedom does not create category identities or override accuracy.

3. **Opus-only raster boundary**
   - The visual skill first writes a constraint packet: purpose, reader takeaway, metaphor/action, family, composition, focal point, palette/material, brand constants, no-generated-text policy, factual boundaries, `16:9` crop/safe area, exclusions, and the declaration that the raster is not evidence.
   - Claude CLI with Opus 5 alone normalizes that packet into the final production prompt and returns only that prompt. The visual skill inspects it, then delegates execution to image generation. No other model or primary-agent-authored final prompt is a valid fallback.

4. **Inspection, crop, accessibility, and provenance**
   - The hero may become `ogImage` only after inspection at article width, about 390 px, and homepage/social crops at 320/768/1280 confirms the focal subject and safe area survive. The manifest must record normalized focal point and safe-area coordinates. If crop, contrast, or legibility fails, set `homepage.suitable: false`, leave `ogImage` unset, and retain the site fallback.
   - Generated text, UI, logos, numbers, connectors, or evidence-like details are rejection/revision triggers. The argument remains in article text; contextual alt and, when interpretation needs it, a caption connect the metaphor to the thesis.
   - The private asset record must include repository-relative path, image-generation tool/model, `promptReviewedBy: Claude Opus 5`, accessibility, inspections, homepage fields, and limitations. For `imagegen`, `groundTruth.status` must be `not-applicable`, never `verified`; the visual is illustration, not proof. Only the validator's sanitized summary may enter public review metadata—never the full prompt, private references, or local absolute paths.

5. **Visuals → independent audit**
   - The handoff contains the raw candidate, accepted brief, research packet, claim/source map, both original visual briefs, full private manifest, actual hero asset, source material, and limitations. The visual skill validates the manifest but does not claim audit `PASS`.
   - The audit reruns the manifest validator and independently reproduces provenance, generated-evidence, crop, mobile, light/dark, alt/caption, asset-path, rendered-placement, and justified-`no-visual` checks. It also audits article claims, logic, authorship, Trust, and any unsupported implication that Nguyên NLT has first-hand platform outcomes or special authority.

## Stop conditions

- Opus 5 or Claude CLI unavailable while drafting: stop article drafting; no substitute model.
- Opus 5 unavailable for this AI-raster branch: record the hero as `blocked` unless an accurate deterministic route truly satisfies the same reader need; do not self-author the final raster prompt.
- Image generation fails or the hero cannot pass factual, accessibility, responsive, brand, provenance, or crop inspection: revise that layer or keep a truthful `blocked` decision. A blocked decision fails readiness validation and forces audit `BLOCK`.
- A justified recap `no-visual` is complete, not blocked, and does not prevent readiness.
- Audit `REVISE`: rerun only affected writing/visual layers and re-audit. Audit `BLOCK`: stop preview readiness. Audit `PASS`: only then may the publication workflow proceed to repository/render checks and human review; it still must not merge, publish, or deploy without Nguyên NLT's explicit workflow step.

## Evidence basis

- `nguyennlt-seo-blog/SKILL.md`: writing ownership, Opus 5 draft boundary, single visual-skill handoff, independent audit, and human merge control.
- `nguyennlt-editorial-visuals/SKILL.md` and `references/editorial-visual-system.md`: no-quota decision rule, route matrix, brand/style flexibility, Opus-only final raster prompt, manifest, crop, accessibility, provenance, and truthful blocking.
- `nguyennlt-editorial-audit/SKILL.md` and `references/audit-method.md`: independent reproduction, verdict meanings, generated-raster evidence boundary, crop checks, and publication stop rules.
- `validate-visual-manifest.mjs`: enforces route/format compatibility, repository-relative asset paths, Opus 5 provenance for `imagegen`, rejection of verified ground truth for generated raster, inspection passes, and homepage focal/safe-area fields.

## Unresolved questions

None for workflow routing. Actual hero composition, alt/caption wording, model identifier, crop coordinates, source ledger, and publication verdict remain intentionally unresolved until real draft and asset artifacts exist.
