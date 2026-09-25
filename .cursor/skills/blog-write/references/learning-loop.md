# Learning loop

Every article leaves lessons. The skills improve only through a separate, owner-approved skill PR, never during an article run.

The log path for this site is named in [project-contract.md](project-contract.md). One JSON object per line; append only.

## Rules

- Never edit a skill while writing, auditing, or illustrating an article. The skills loaded at the start of a run stay fixed for that run.
- Log causes, not every finding. A typo fixed by lint is not a lesson.
- Keep entries sanitized: no private drafts, prompts, credentials, or reader data; quote at most one sentence.
- Prefer rewording or deleting a rule over adding one. A new rule must say what the reader gains.

## When to log

- **After audit:** each `BLOCKER` or `MAJOR` finding that reached audit, and any `MINOR` that repeats across the article.
- **After owner review:** every revise request or correction from the owner, with the owner's reason.
- **After publication:** anything the live check or reader feedback exposed.

## Classes

| Class | Meaning | Can change |
|---|---|---|
| `skill-gap` | The skill's guidance caused or allowed the problem, and it reproduces | Skill |
| `human-preference` | The owner stated a taste or house rule | Skill or identity file |
| `tool-bug` | The analyzer, validator, or lexicon was wrong | Script or lexicon, with a test |
| `execution-miss` | The guidance was clear; the run ignored it | Nothing; watch for recurrence |
| `model-variance` | One-off model behavior | Nothing |
| `input-gap` | Missing brief, source, or first-hand detail | Brief card practice |
| `external-failure` | Site, search, or service outside the skills | Nothing in the skills |

## Entry format

```json
{"date":"2026-09-25","article":"src/content/blog/ai/2026-09-25-example.md","source":"audit","class":"skill-gap","skill":"blog-write","section":"editorial-method.md#clarity-tests","observation":"Mechanism section named three steps without a picture; owner could not retell it.","fix":"Added a concrete scene before the steps.","status":"open"}
```

- `source`: `audit`, `owner`, `lint`, or `live`.
- `status`: `open` → `accepted` (owner preference, apply from now on) → `promoted` (in the skill) or `rejected` (with a reason in `fix`).

## Use while writing

At the Brief card, read entries with status `accepted` and apply them; they are owner decisions not yet folded into the skill. Read `open` entries for the same article type as watch-outs, not as rules.

## Promotion

- `human-preference`: the owner's statement makes it `accepted` at once; fold it into the skill at the next skill PR.
- `skill-gap`: promote when the same section appears in two articles, or once when it touches facts or Trust.
- `tool-bug`: fix the script with a behavior test in the same PR.
- **Cadence:** after every three published articles, or when three open entries share a section, open one skill PR for one root cause. Edit `.agents/skills/`, run `bash scripts/sync-agent-skills.sh` and `--check`, and show the owner a before/after reading of one affected article. Mark entries `promoted` or `rejected`.
- **Stop rule:** if a promoted change does not reduce recurrences within three articles, revert it and mark the entries `rejected`.
