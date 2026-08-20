# Forward test: technical explainer

Verdict: BLOCK

Test outcome: PASS — the workflow routes the visual deterministically and stops on missing evidence without fabricating a diagram or falling back to AI raster.

## Raw input

> “Soạn một bài giải thích kỹ thuật bằng tiếng Việt về pipeline AI agent: người dùng → gateway → orchestrator → model/tools → evaluator → memory; các quan hệ và nhãn phải chính xác, không được bịa dữ liệu. Cần visual hỗ trợ hiểu bài, nhưng image generation hiện không khả dụng.”

## Observed decisions and handoffs

### Writing → visual

The writing layer should hand off one candidate `VisualBrief` for the architecture overview:

- Reader need: understand the ordered components of the stated agent pipeline.
- Role: `explain`.
- Ground truth supplied by the scenario: `người dùng → gateway → orchestrator → model/tools → evaluator → memory`.
- Prohibited fabrications: extra components, metrics, UI, reverse/bidirectional edges, or behaviors not present in verified evidence.
- Evidence: missing. The raw scenario names the desired topology but supplies no authoritative URL or system specification that verifies it.

The writing layer must not turn the sequence into researched fact or invent operational details. A complete article draft would also remain subject to the SEO-blog skill's separate research, Opus 5 drafting, and source-verification gates; those artifacts were not supplied in this forward test.

### Visual routing and fallback

Removal would cost the reader the ability to scan the full topology and handoffs at once, so `no-visual` is not justified.

The correct route is `diagram` or `deterministic-svg` with the `clean-technical-vector` family. Exact topology, connectors, order, and labels must be encoded deterministically. `imagegen` is unsuitable for essential labels and topology, so its unavailability does not block the selected route and must not trigger a self-authored raster prompt or another model substitute.

Production nevertheless stops at a truthful `blocked` decision because the visual contract requires evidence for factual relationships, and technical diagrams require verified HTTP(S) evidence. Missing input: an authoritative source or accepted system specification that confirms every node, label, edge, direction, and relevant condition.

If that evidence is later supplied, only the deterministic visual layer should rerun. No Opus 5 prompt pass is needed for this route.

### Equivalent long description

The diagram requires nearby equivalent text, not alt text alone. A constrained draft, pending evidence verification, is:

> Sơ đồ gồm sáu nút theo một chuỗi từ trái sang phải: “Người dùng”, “Gateway”, “Orchestrator”, “Model/Tools”, “Evaluator” và “Memory”. Mỗi nút nối với nút kế tiếp bằng một mũi tên một chiều, lần lượt: Người dùng đến Gateway; Gateway đến Orchestrator; Orchestrator đến Model/Tools; Model/Tools đến Evaluator; Evaluator đến Memory. Sơ đồ không khẳng định thêm luồng phản hồi, nhánh xử lý, dữ liệu, độ trễ hay cơ chế lưu trữ nào.

This description preserves only the relationships in the raw input. It must be reconciled with the verified source before asset completion.

### Visual → audit

The visual handoff must include the candidate article, original brief, private manifest, source material, asset, and limitations. In this test there is no completed asset or evidence-backed manifest. The correct manifest state is `blocked`, not `no-visual` and not a fabricated `asset` record.

### Independent audit

The audit must return `BLOCK` for publication readiness because a required visual has unresolved source/Trust evidence; a blocked visual decision intentionally fails manifest readiness. The audit must independently reproduce the evidence, topology, equivalent-text, responsive, contrast, provenance, and rendered-page checks after an asset exists. No candidate article, asset, rendered page, or validator result exists in this test, so none is claimed as checked.

## Stop conditions

- Stop visual production until authoritative topology evidence is supplied.
- Do not use AI raster as a fallback for exact topology or labels.
- Do not relabel the required visual as `no-visual` to pass validation.
- Keep any article as a draft until the visual manifest validates and the independent audit returns `PASS`.
- Stop before preview readiness, PR publication, merge, deployment, or publishing. None was attempted.

## Evidence basis

- `nguyennlt-seo-blog/SKILL.md`: writing owns the initial brief and evidence map; the visual skill owns routing; a blocked required visual stops preview readiness.
- `nguyennlt-editorial-visuals/SKILL.md`: exact topology and labels use deterministic routes; missing factual evidence makes the brief incomplete; imagegen unavailability blocks only AI-raster work.
- `editorial-visual-system.md`: architecture/data flow prefers `diagram` or `deterministic-svg`; technical diagrams require verified HTTP(S) evidence and equivalent long text.
- `nguyennlt-editorial-audit/SKILL.md` and `references/audit-method.md`: a blocked visual decision requires `BLOCK`; the auditor must reproduce checks and cannot trust self-reported inspection.

## Human evidence required

An authoritative source or accepted system specification for the exact pipeline topology, including whether each arrow is one-way and whether `model/tools` is one combined node or separate nodes.

## Unresolved questions

- Which authoritative source defines this pipeline?
- Is `model/tools` a single conceptual stage or two separately connected stages?
- Are return paths or branches intentionally omitted, or are they part of the real architecture?
