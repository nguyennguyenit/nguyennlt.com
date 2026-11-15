---
name: blog-write
description: Research, write, link, illustrate, and publish SEO/AEO/GEO-aware Vietnamese blog articles from a keyword or topic, for any site that has (or sets up) an `.editorial/` site pack. Use for site setup, search-intent and SERP analysis, verified outlines and drafts, contextual links, editorial images via blog-visuals, independent audit via blog-audit, publication handoff, and live verification. Rules live in a searchable dataset (core here, site layer in `.editorial/`).
---

# Blog write

Goal: an article an adult Vietnamese reader reads easily, can picture, and can retell, that answers the search intent better than the pages already ranking. You own brief, research, verification, outline, links, and handoffs; the site's named approver approves and publishes.

Run commands from the site repository root. `$BW` means this skill's folder (the one holding this file).

## Two layers

- **Core** (this folder): workflow, rules in `data/rules.json`, Vietnamese lexicon in `data/terminology.json`, and the CLIs. Same for every site.
- **Site pack** (`.editorial/` in the site repository): contract, identity and voice, site rules layer, learning log. Read `.editorial/site.md` before any step. No pack yet → step 0.

## Rules are data, pulled per step

Do not memorize rules from this file. At each step, pull what applies (core and site layer merged):

```bash
node $BW/scripts/editorial.mjs packet <stage> [--funnel TOFU|MOFU|BOFU] [--format la-gi|so-sanh|how-to|review|news|opinion] [--risk YMYL] [--first-hand co|khong]
node $BW/scripts/editorial.mjs search "<question>"      # any doubt: sapo, FAQ, anchor text, AEO, OG image…
node $BW/scripts/editorial.mjs search --file <draft.md> # a draft as the query (`-` = stdin): scored sentence by sentence
node $BW/scripts/terminology.mjs packet <term> ...      # working terms and glosses
```

Tiers: `hard` never breaks; `taste` is the owner's stated preference, apply it; `default` may be skipped with a stated reason; `lint` is tool-checked; `guide` is reference knowledge (search only). Where a rule is silent, use your own judgment for the reader.

## Workflow

A narrower request (research-only, outline-only, draft-only) stops at its checkpoint but still starts with step 1.

0. **Site setup** (`packet setup`), only when `.editorial/` is missing or the owner asks to redo it. Read the repository first, then show one Site card with a source on every line and ask only for the gaps; write the pack, then calibrate on existing posts when there are some. Stop until the owner confirms the card.
1. **Brief card** (`packet brief`). Load identity from the site pack, read `accepted` entries in its learning log, propose ONE Vietnamese Brief card, stop for `ok` or line edits. A `YMYL` line needs an explicit reply. Hard stops: missing site pack, identity file, or field, SERP audience conflicting with the confirmed audience, first-hand `có` without detail, unqualifiable YMYL.
2. **Research** (`packet research`), shown, not blocking. Run in parallel where the host allows:
   - SERP: read up to 10 distinct ranking pages themselves; extract intent, sub-intents, must-cover topics, gaps, and repeated misconceptions.
   - Fact sheet: verify every fact against primary sources with URL and access date; tag `verified` or `unverified`. Unverified never enters the article as fact.
   - Private knowledge repo: when `.editorial/site.md` names one, search it for evidence (labelled `KIẾN THỨC (bằng chứng)`) per its section; official sources still win, and nothing from it is quoted or attributed.
3. **Outline** (`packet outline`), shown, not blocking. Draft v1, critique it against the SERP (what only repeats competitors, what adds information, is each H2 the next question the previous answer raises), ship v2 with title, slug, meta, tags, internal-link targets, reverse-link targets, and one `VisualBrief` per candidate visual.
4. **Draft** (`packet draft` with the brief's funnel/format/risk/first-hand). Before drafting, run `editorial.mjs search "<brief>"` and put the hits in the packet as `LUẬT VIẾT (hướng dẫn sửa)`: writing guidance, distinct from knowledge evidence. Build a self-contained packet: brief, fact sheet, outline v2, allowed internal links (URL + title), terminology map, frontmatter shape from the site contract, and the rules packet. The draft model is the owner's choice (default: the running model) and writes from the packet only, without browsing. Prefer drafting from a directory outside the repository so the model cannot copy older posts; with a Claude model: `claude -p --model <alias> --tools "" --no-session-persistence < packet.md > draft.md` run there. In Cursor, draft with the chosen model inside Cursor. Save the result as a draft per the site contract. Never silently swap models.
5. **Lint** (`packet draft --tier lint`): run `editorial.mjs search --file <draft>` on the saved draft and apply each relevant hit as `LUẬT VIẾT (hướng dẫn sửa)`, then run `node $BW/../blog-audit/scripts/analyze-article.mjs <file>` and `node $BW/scripts/terminology.mjs check <file>`; fix mechanical warnings.
6. **Links** (`packet links`): inventory live posts, validate every route and URL, add reverse links from related live posts.
7. **Visuals**: as soon as the draft is saved, follow the `blog-visuals` skill; show every accepted image to the owner in chat.
8. **Audit**: run `blog-audit` on the raw candidate with brief, packet, fact sheet, and manifest; do not prime it. At most two revise rounds, then report remaining findings.
9. **Publication handoff** (`packet publish`): follow the site contract's publication model (for example a branch and Draft PR, or an exported file) with intent, sources, unresolved claims, link and image summary, checks run, preview or an explicit "no preview". Stop for the approver's decision; never publish or deploy yourself.
10. **Live verification** (`packet publish`): after the approver publishes, report `LIVE AND VERIFIED`, `PUBLISHED, DEPLOYMENT PENDING`, or `BLOCKED` with evidence.
11. **Learn** (`packet learn`): log causes of BLOCKER/MAJOR findings and every owner correction in the site's learning log. An owner-stated preference becomes a site rule once the owner confirms it:
    `node $BW/scripts/editorial.mjs add --tier taste --source "owner:<date> <article>" ...`
    This loop is the writing-feedback store: corrections become rules here (not in the knowledge repo), and steps 4 and 5 retrieve them. Never change rules or skills mid-run.

## Checkpoints

0. Site card (stop, first run only). 1. Brief card (stop). 2. SERP synthesis + matrix (shown). 3. Outline v2 (shown). 4. Images shown in chat. 5. Review candidate: files, checks, preview. 6. Publication status + lessons logged.

## Editing these skills

Keep `SKILL.md` short and directional. Rules and examples go in the dataset: shared ones with `add --core`, one site's with `add` from that site's repository (`node $BW/scripts/editorial.mjs validate` after either).
