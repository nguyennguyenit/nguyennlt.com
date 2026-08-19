# Constraint packets for 3 replacement rasters

Return exactly 3 production-ready image-generation prompts, labeled:

PROMPT_HERO
PROMPT_SCORECARD
PROMPT_CHECKLIST

No preamble, no analysis, no markdown fences. Each prompt is a complete Nano Banana / Gemini narrative paragraph plus ALL-CAPS constraints. Preserve every factual boundary. Remove vague decoration. Do not invent scores, version numbers, dashboards, logos, people, or UI.

Shared brand: accent #2563EB, paper #FAFAFA, ink #111111, muted #6B6B70, AI wash #DBEAFE / #EFF6FF. Tone: clear, technical, practical, friendly. Not sci-fi hologram, not corporate gloss. Match the existing article visual language: editorial infographic / hand-drawn sketchnote on textured paper, ribbon banner, restrained doodle stars/gears, generous whitespace, 16:9, 1200×675, safe area 8% inset, focal subject survives 320/768/1280 crops. Vietnamese labels use a clean sans (Be Vietnam Pro look), correct diacritics, large enough to read at 390px width. This raster is illustration, not documentary evidence.

---

## Packet 1 — HERO (ogImage / opening)

Purpose and owning section: Opening of "GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering". Role: orient.
Reader takeaway: GoClaw is an execution gateway inside a larger platform; it is not the control plane and not the whole Internal Developer Platform.
Subject and verified relationship/action: Two stacked layers. UPPER band = Platform control plane owned by the platform team (IAM, secrets, CI/CD, policy, SLO, eval) — dashed/neutral, does NOT contain GoClaw. LOWER band = Execution plane, blue wash, containing a single blue GoClaw gateway block. Left inputs: chat channels, API, webhook. Right outputs: model/LLM provider, tool/MCP, data/PostgreSQL. A gap between the two bands must be obvious.
Medium/style family: Editorial infographic sketchnote, matching sibling article diagrams.
Composition: 16:9 landscape. Title banner at top. Control plane as a separate upper tray. Execution plane as the large lower stage. GoClaw block is the focal point, slightly below center. Safe area 8%.
Lighting, palette, material, texture: Soft paper, shallow doodle shadows, live blue accent only on the execution/GoClaw region.
NguyenNLT brand constants: as shared above.
Text policy: Allowed labels only: title "GoClaw nằm ở execution plane"; "Lớp 2 · Platform control plane"; "Platform team sở hữu"; chips IAM, Secrets, CI/CD, Policy, SLO, Eval; "Lớp 3 · Execution plane"; "GoClaw"; "Kênh chat"; "API"; "Webhook"; "Model / LLM provider"; "Tool / MCP"; "Data / PostgreSQL". No other sentences. No English slogan. No version numbers.
Ground-truth constraints: GoClaw MUST NOT sit inside a box titled control plane. Do not draw Kubernetes, fake dashboards, vendor logos, pie charts, or a full four-layer architecture (that exists in another figure).
Aspect: 16:9. Homepage/social crop. Focal point on the GoClaw block.
Exclusions: holograms, neon cyberpunk, photoreal people, screenshots, metrics, "open source" badge, OpenClaw, goclaw.org.
Evidence status: This raster is not evidence.

---

## Packet 2 — SCORECARD

Purpose: Section "Platform scorecard: GoClaw đã giải quyết sẵn những gì?". Role: summarize.
Reader takeaway: Five capability groups exist; each has an operational limit; this is not a numeric score.
Subject: Five equal cards around or below a small GoClaw hub. Cards: (1) Self-service — dashboard/API to create agents; limit: not an IDP. (2) Runtime — shared pipeline, session queue, lane scheduler; limit: opinionated model. (3) Provider & state — LLM, tool, MCP, memory, PostgreSQL on Standard; limit: policy still yours. (4) Isolation & security — tenant, RBAC, five configurable control layers; limit: defaults are not hardened. (5) Trace & telemetry — LLM/tool spans, dashboard, OTLP with otel build tag; limit: not an SLO program.
Medium: Same sketchnote infographic family.
Composition: 16:9. Title banner. Five equal-weight panels. No meters, gauges, or pie charts. No ranking by size or fill.
Text policy: Title "Năm năng lực — không phải bảng điểm". Card titles as above. One short limit line per card starting with "Giới hạn:". No percentages, scores, stars, or progress rings.
Ground-truth: Do not invent a sixth capability. Do not show runtime as weak or self-service as 75%. Do not show a fake product UI.
Exclusions: pie charts, numeric scores, leaderboards, checkmarks implying audit pass.
Evidence status: This raster is not evidence.

---

## Packet 3 — CHECKLIST

Purpose: Section "Checklist đánh giá GoClaw trong một ngày". Role: summarize.
Reader takeaway: A one-day architecture evaluation, isolated, fake data, not a production deploy. Ten steps ending in ownership gap.
Subject: Ten numbered stations in order:
1 Giấy phép — đọc LICENSE trước.
2 Repo + nhánh — nextlevelbuilder/goclaw; evaluate on the stable branch.
3 Môi trường cô lập — Go and PostgreSQL per current README.
4 Agent tối giản — one model, one read-only tool.
5 Ranh giới tenant — two tenants, cross request, wrong user id.
6 Tool ghi dữ liệu — approval, limits, sandbox.
7 Trace + OTLP — enough to diagnose a failed run.
8 Lỗi + restart — interrupt mid-run; watch session and queue.
9 Backup + rollback — time and manual steps.
10 Ownership gap — who owns each row, with what tool.
Medium: Same sketchnote infographic family. Step 10 may have a slightly stronger blue outline as the decision beat.
Text policy: Title "Đánh giá GoClaw trong một ngày". Subtitle "Môi trường cô lập, dữ liệu giả — không phải production." Numbers 1–10 and the short labels above. NO software version such as v1.2.3 or v3.14.0. NO git SHA.
Ground-truth: Exactly these ten steps, this order. Do not add install Docker as a step. Do not show a pass/fail score.
Exclusions: version tags, CVE IDs, fake terminal screenshots, people, logos.
Evidence status: This raster is not evidence.
