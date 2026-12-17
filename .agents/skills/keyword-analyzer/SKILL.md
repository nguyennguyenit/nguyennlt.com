---
name: keyword-analyzer
description: Cluster a clean SEO keyword list (CSV/Excel, optional volume) into a Pillar-Cluster hierarchy, Parent Pillar → Child Pillar → Cluster I-VII with Primary/Secondary/LSI roles, using site bucket rules and a containment tree (rule-based, seconds for 10k keywords, tuned for Vietnamese). Writes an Excel plan; with `--map` it adds clusters to the site's keyword map. Use when the user wants keywords grouped, clustered, organized into topics or a content plan (keyword clustering, pillar cluster, topic cluster, phân nhóm từ khoá, gom nhóm keyword, phân cấp từ khoá), including right after keyword-cleaner. Not for raw lists with junk or duplicates (keyword-cleaner first).
---

# Keyword analyzer

Goal: a Pillar-Cluster tree the owner can turn into a content plan, one article per Primary keyword. The script does the clustering (Node >= 22, no packages); never cluster by hand or with AI.

Run commands from the site repository root (or the folder holding the user's file when there is no site). `<KA>` means this skill's folder and `<BW>` the sibling `blog-write` folder; replace them with real paths when running a command.

## Workflow

1. **Input.** A cleaned `.csv`/`.xlsx` (keyword column plus optional volume; columns are detected, override with `--keyword-col`/`--volume-col`). Junk, URLs, or many duplicates left → run `keyword-cleaner` first. Keywords from several industries → ask to split the dataset and run each batch.
2. **Parent Pillar** (stop). Propose ONE head term: the shortest, most general keyword among the top 5-10 by volume. Wait for `ok` or a correction; one Parent Pillar per dataset.
3. **Bucket rules** (stop, first run per site only). Site buckets live in `.editorial/keyword-rules.json`, never in the skill. Missing → read the top keywords by volume, group repeated signal words (product types, audiences, problems, brands) into buckets, show them, and write the file after the owner confirms. Schema, core buckets, priority, and `wordBoundary`: `references/clustering_algorithm.md` section [2].
4. **Run.**
   ```bash
   node <KA>/scripts/analyze.mjs --input "<cleaned.xlsx>" --output "<out.xlsx>" --head-term "<parent pillar>" [--map] [--rules-file <rules.json>] [--quiet]
   ```
   The script finds `.editorial/keyword-rules.json` upward from the current folder. Add `--map` when the site has a keyword map: it writes `headTerm` and, per keyword, `childPillar`, `level`, `role`, `eligible` (a Primary row, or a cluster root without children). A non-zero exit is a failure; report it.
5. **Report.** Total input and count per cluster level (stdout JSON `total_input`, `level_counts`), Child Pillar count and names (`buckets` with `n_keywords` > 0), Parent Pillar with volume (sheet "Summary"), output path (`output_path`, a plain file path). A Child Pillar with more than 50 Cluster I roots (`n_cluster_i`), or a "Tổng quan" bucket above 30% of keywords, needs an owner look: suggest a manual merge or a new site bucket.
6. **Hand off.** The Excel is the content plan: one article per Primary keyword. With a keyword map, continue with `search-intent-analyzer --map`; pipeline order and map rules: `node <BW>/scripts/editorial.mjs show setup-keyword-map-pipeline`.

## Principles

- Hierarchy is semantic containment, not volume: a Cluster I may outrank its Child Pillar in volume.
- Each keyword is Primary in exactly one cluster.
- Never invent depth the data does not have.

## Output

One `.xlsx` with sheet "Keyword Clustering" (`STT | Keyword | Volume | Keyword Type | Keyword Classification`, indented by level, `#N/A` for missing volume) and sheet "Summary". Column rules, colors, the algorithm, edge cases, and a worked example: `references/clustering_algorithm.md`.

## Editing this skill

Keep this file short and directional. Industry buckets go in the site's `.editorial/keyword-rules.json`; shared buckets in `data/core-buckets.json`; algorithm notes in `references/`.
