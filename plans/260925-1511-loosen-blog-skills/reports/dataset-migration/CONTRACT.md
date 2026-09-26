# Fragment contract: skill markdown → editorial rules dataset

Repo: /Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills
Goal: the three blog skills (`blog-write`, `blog-audit`, `blog-visuals`) are being slimmed. Their long reference markdown becomes a searchable dataset (`data/editorial-rules.json`) queried by `node scripts/editorial.mjs packet <stage>` / `search <query>`. SKILL.md files will keep only the workflow order and tool calls.

## Output
Write ONE file `/tmp/editorial-fragments/<your-name>.json`:
```json
{ "version": 1, "updated": "2026-09-26", "rules": [ ...entries ], "dropped": ["short note per source passage you deliberately did not migrate, with why"], "workflowNotes": ["procedural steps/order that belong in SKILL.md, not the dataset"] }
```
Validate the `rules` array before finishing:
```bash
node -e 'import("/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills/scripts/lib/editorial-rules.mjs").then(m=>{const d=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));const e=m.validateRules({version:1,rules:d.rules});console.log(e.length?e.join("\n"):"OK "+d.rules.length)})' /tmp/editorial-fragments/<your-name>.json
```

## Entry schema
```json
{
  "id": "kebab-case-unique",
  "stages": ["brief|research|outline|draft|links|visuals|audit|publish|learn"],
  "tier": "hard|taste|default|lint|guide",
  "severity": "BLOCKER|MAJOR|MINOR|null",
  "tags": ["kebab-case"],
  "when": { "funnel": ["TOFU|MOFU|BOFU"], "format": ["la-gi|so-sanh|how-to|review|news|opinion"], "risk": ["YMYL"], "firstHand": ["co|khong"], "route": ["imagegen|deterministic-svg|deterministic-html|diagram|verified-chart|verified-screenshot"] },
  "rule": "One imperative instruction in English, <= 600 chars, self-contained.",
  "why": "optional: reader/trust consequence",
  "check": "optional: how an auditor verifies it",
  "good": ["optional Vietnamese example copied verbatim from source"],
  "bad": ["optional Vietnamese counter-example copied verbatim from source"],
  "source": "skill:<skill>/<file>#<heading-anchor>"
}
```
Omit `when`, `why`, `check`, `good`, `bad` when empty. `severity` = what audit assigns when broken; `guide` entries must have `severity: null`; `hard` needs BLOCKER or MAJOR.

## Tier meaning (from the owner's decisions)
- `hard`: facts verified, no fabrication, Trust/YMYL, exact identity/disclosures, `Trả lời nhanh` first and never a heading, one H1, plain title/meta, last H2 closes the funnel job, `draft: true` until PASS, owner merges, images shown in chat. Break = BLOCKER/MAJOR.
- `default`: structure defaults (sapo, H2→H3 bridge, FAQ, image density, running example). A stated reason passes; reader confusion MINOR/MAJOR.
- `lint`: punctuation, list markers, terminology glosses; analyzer/terminology tool checks them. Never BLOCK.
- `taste`: owner stated preference (you will rarely have these; only if the source attributes it to the owner).
- `guide`: reference knowledge an agent looks up on demand (style variant specs, layout options, Google facts, severity definitions).

## Tag vocabulary (reuse; add new ones only if none fits)
opening, callout, sapo, structure, headings, joints, faq, close, running-example, first-hand, identity, voice, audience, funnel, ymyl, trust, sources, freshness, research, serp, outline, originality, clarity, links, internal-links, external-links, images, visual-need, visual-route, visual-style, layout, placement, alt-text, caption, manifest, og-image, accessibility, seo, title-meta, aeo, geo, eeat, schema, publish, pr, monitoring, punctuation, list-markers, terminology, audit, severity, verdict, lint, learning, draft-model, brief, examples, prompt, provenance

## Extraction rules
- Atomic: one rule per entry. Split compound paragraphs. No duplicates within your fragment; merge near-duplicates.
- Faithful: do not invent rules or examples. Tighten wording, keep meaning. Keep numbers/thresholds exactly.
- Drop what a strong model already does without being told (generic writing advice, restated SEO basics) ONLY when the source adds nothing specific; record each drop in `dropped`.
- Do NOT migrate site facts (paths, brand name, frontmatter shape, commands for this repo) — those stay in project-contract.md. Do NOT migrate pure workflow sequencing; put it in `workflowNotes`.
- Do not edit any repo file. Read-only except your output file.
