---
name: keyword-cleaner
description: Clean and normalize an SEO keyword list (CSV/Excel, optional volume) before clustering, tuned for Vietnamese. Normalizes Unicode, removes junk, off-topic and outdated-year keywords, merges exact, fuzzy, and accent variants, and writes an auditable 5-sheet Excel; with `--map` it creates the site's keyword map. Use when the user uploads a keyword export and asks to clean, normalize, dedup, filter junk, or preprocess it (keyword cleaner, làm sạch từ khoá, chuẩn hoá từ khoá, lọc từ khoá rác, dedup từ khoá). Not for clustering clean lists (keyword-analyzer).
---

# Keyword cleaner

Goal: a keyword list the next step can trust, where every removal and merge can be traced back. The script does all processing (Node >= 22, no packages); never reimplement it. When unsure whether a keyword is junk, keep it.

Run commands from the site repository root (or the folder holding the user's file when there is no site). `<KC>` means this skill's folder and `<BW>` the sibling `blog-write` folder; replace them with real paths when running a command.

## Workflow

1. **Input.** One `.csv`/`.tsv`/`.xlsx` file. Encoding (utf-8, cp1258, latin1), delimiter, and the keyword/volume columns are detected; pass `--keyword-col`/`--volume-col` only when detection picks the wrong column. A legacy `.xls` must be re-saved as `.xlsx`. No file yet → ask once.
2. **Run.**
   ```bash
   node <KC>/scripts/clean.mjs --input "<file>" --output "<out.xlsx>" [--language vi|en|mixed] [--map [--replace]]
   ```
   Add `--map` whenever the site has `.editorial/` (the cleaner is the only command that creates keyword-map entries; `--replace` marks entries missing from this run as `removed`). Every flag and default: `node <KC>/scripts/clean.mjs --help`.
3. **Report** from the stdout JSON: total input, after clean, exact and fuzzy duplicates, junk by reason, `needs_review` count, output path, and `map` counts when `--map` ran. A non-zero exit (message on stderr) is a failure; report it, never "done".
4. **Review prompts.** Needs_review rows exist → tell the user the skill was not sure enough to merge them and invite them to open the sheet. Multi-topic dataset → off-topic filtering may cut good keywords; offer `--no-off-topic` or `--topic-seeds "a,b"`. Tuning (thresholds, auto-tune on large lists, stopwords, numeric keywords): `references/cleaning_rules.md`; Vietnamese specifics: `references/vietnamese.md`.

## Output

One `.xlsx`:

| Sheet | Contents |
|---|---|
| Cleaned | `keyword` (normalized), `original`, `volume`; volume desc, then alphabetical |
| Removed | `keyword`, `normalized`, `reason` (`empty`, `too_short`, `too_long`, `numeric_only`, `url`, `email`, `stopwords_only`, `junk_chars`, `off_topic`, `outdated_year`, `duplicate`) |
| Variants | `canonical`, `variant`, `original`, `volume`, `status` (`kept_canonical`, `merged`, `variant_kept`) |
| Needs_review | near-duplicate pairs between the review threshold (92) and the merge threshold (97 `vi`, 95 `en`/`mixed`); both stay in Cleaned |
| Report | before/after counts, duplicates, junk by reason, largest variant groups |

Fewer than 10 keywords skips fuzzy dedup. The `vi` merge threshold is stricter because `hô`/`hóp`/`chó` look alike once accents are stripped.

## Keyword map

`--map` looks for `.editorial/` from the current folder up to the git root and never creates it. Pipeline order and map invariants (stable ids, aliases, the merge guard) are rules:

```bash
node <BW>/scripts/editorial.mjs show setup-keyword-map-pipeline setup-keyword-map-ids-stable
```

## Example

Input `Nha khoa Ví Dụ`, `nha khoa vi du`, `nha-khoa-vi-du`, `https://nhakhoavidu.com`, `123` → Cleaned: `nha khoa ví dụ` and `nha khoa vi du` (Variants: `variant_kept` of the accented form). Removed: the URL (`url`), `123` (`numeric_only`), `nha-khoa-vi-du` (`duplicate`, listed in Variants as `merged`).

## Editing this skill

Keep this file short and directional. Rule explanations and tuning advice go in `references/`; stopwords in `scripts/stopwords.mjs`; shared keyword-map rules in the blog-write dataset (`add --core`).
