---
name: search-intent-analyzer
description: Classify the search intent of one keyword or a CSV/Excel list, 6 primary intents (Local, Transactional, Comparison, Commercial, Navigational, Informational) × TOFU/MOFU/BOFU, with sub-intent, content type, SERP features, pain points, content gap, and a suggested H1. Rule-based Vietnamese/English patterns, no network; writes Excel plus a Markdown brief, and with `--map` adds intent to the site's keyword map. Use for search intent, keyword intent, customer journey, or content-type questions (phân tích intent, ý định tìm kiếm, mục đích tìm kiếm, TOFU MOFU BOFU), even when the user never says "intent".
---

# Search intent analyzer

Goal: a fast first read of what each keyword's searcher wants, for planning and mapping. Classification is fixed patterns with no network, so the result is a hypothesis: when an article is written, the live SERP read in `blog-write` (Brief card and research) decides the intent, and a conflict is reported, not silently resolved either way.

Run commands from the site repository root (or the folder holding the user's file when there is no site). `<SI>` means this skill's folder and `<BW>` the sibling `blog-write` folder; replace them with real paths when running a command.

## Workflow

1. **Input.** One keyword, or a `.csv`/`.xlsx` file (column `keyword`, `từ khoá`, `query`…, else the first column; `volume` optional). A legacy `.xls` must be re-saved as `.xlsx`. Nothing given → ask once.
2. **Run** (Node >= 22, no packages):
   ```bash
   node <SI>/scripts/analyze-intent.mjs --input "<keyword or file>" --output-dir <dir> [--slug <slug>] [--date YYYY-MM-DD] [--map] [--quiet]
   ```
   `--date` sets the file-name date and the year used in H1s (default today). `--map` writes intent into `.editorial/keyword-map.json` for keywords already in the map and lists the ones it is missing; no map → error, run `keyword-cleaner --map` first.
3. **Report** briefly: keyword count, dominant intents, both output paths. List every `Low` confidence keyword (no pattern matched; guessed from length) and every ambiguous one (for example "java") with its two readings, for manual review. Output with only headers, or a non-zero exit, is a failure; report it, never "done".
4. **Hand off.** A file of more than 10 keywords → suggest `keyword-analyzer` for Pillar-Cluster grouping. With a keyword map: `node <BW>/scripts/keyword-map.mjs next` picks the next article; pipeline order: `node <BW>/scripts/editorial.mjs show setup-keyword-map-pipeline`.

## Output

`search_intent_<slug>_<YYYYMMDD>.xlsx` (sheets `Intent_Analysis`, `Summary`, `Recommendations`) and a `.md` with summary, intent distribution, journey map, detail for up to 50 keywords, and an action plan.

Priority when several intents match: Local → Transactional → Comparison → Commercial → Navigational → Informational ("giá niềng răng quận 1" → Local-pricing; "review iphone 15 có nên mua" → Transactional/Purchase). Journey stage defaults from the primary intent. Patterns, confidence levels, and journey exceptions: `references/intent_patterns.md`; content type, SERP, and H1 mapping: `references/content_mapping.md`.

## Editing this skill

Keep this file short and directional. Signal words go in `scripts/patterns.mjs` (the single source of patterns), explanations in `references/`, never here.
