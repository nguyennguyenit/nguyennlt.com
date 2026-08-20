# Vietnamese / English terminology for editorial prose

Use this file when drafting or instructing the draft model. It governs **Vietnamese
article body, title, description, headings, captions, alt text, and list-item
wording**. It does not rewrite English agent instructions, code fences, commands,
or official product strings.

The job is not “translate every English word” and not “leave every English word
unexplained.” Pick one **working term** per concept, then help the reader once if
they may not know it.

**Do not grow word lists in this skill.** Decided terms live in
`data/editorial-terminology.json`. Before outlining, drafting, or auditing, look
them up:

```bash
node scripts/terminology.mjs search "model"
node scripts/terminology.mjs search "kiến thức chuyên môn"
node scripts/terminology.mjs packet model prompt "domain knowledge" "search engine"
node scripts/terminology.mjs check src/content/blog/<category>/<file>.md
```

Pass only the lookup result (hits + unmatched) in the writing packet. After
classifying an unmatched term, add it to the lexicon:

```bash
node scripts/terminology.mjs add --id rag --bucket keep-english --working-term RAG --domain AI
```

Parentheses are the licensed gloss mark. Do not use ngoặc kép, an em dash, or a
spaced hyphen to introduce a term. See [vietnamese-punctuation.md](vietnamese-punctuation.md).

## Abbreviations and initialisms

Keep the short form as the working term. On first mention, expand the **English**
meaning once in dấu ngoặc đơn, then repeat only the short form:

> SaaS (Software as a Service)

Then: `SaaS`.

Look up the expansion in `data/editorial-terminology.json` (`expansion` /
`firstUse`). Do not invent a Vietnamese calque of that expansion (`phần mềm như
một dịch vụ` for SaaS) unless the lexicon’s working term is already Vietnamese.

Licensed first-use shapes:

- Short then English: `SaaS (Software as a Service)`
- English then short, when the full name is the usual label: `Internal Developer Platform (IDP)`

Do not put the expansion in the title. Do not repeat it. Product names that are
not abbreviations (`GoClaw`, `PostgreSQL`, `Kubernetes`) stay unexpanded.

## Three buckets

Assign every specialist concept to exactly one bucket. If the lexicon already
has the term, use that bucket. If it does not, answer the decision questions
below, then add the term.

### 1. Keep English as the working term

Use the English word in running Vietnamese when a Vietnamese equivalent would be
generic, misleading, or unused in this domain.

Do **not** put a false friend in parentheses. If a beginner needs help, explain
the job in a short clause and keep the English word:

> Model, tức hệ thống đã được huấn luyện để sinh văn bản hoặc quyết định, …

Look up the current keep-English list with `search` / `packet`. Do not copy a
catalog into this file.

### 2. Keep English, gloss Vietnamese once

Use this when the working term stays English, but the intended audience may not
know it. First mention carries a Vietnamese gloss in dấu ngoặc đơn. Later
mentions repeat only the English working term.

> domain knowledge (kiến thức chuyên môn)

Then: `domain knowledge`.

Choose this bucket when the Vietnamese phrase is a useful explanation but is
broader or less precise than the English term in this article.

### 3. Vietnamese as the working term

Use Vietnamese when a clear, commonly used equivalent exists and is not
misleading. First mention may add the English form in parentheses if readers also
search or hear that English. Later mentions repeat only Vietnamese.

> công cụ tìm kiếm (search engine)

Then: `công cụ tìm kiếm`.

Ordinary Vietnamese words that already do the job stay Vietnamese. Do not add
them to the lexicon.

## Decision questions

Answer in this order for each **unmatched** concept. Audience level comes from
the brief.

1. Do Vietnamese practitioners already use a stable Vietnamese word for **this
   exact** meaning?
2. Would that Vietnamese word also mean something else in this article’s domain?
3. Do Vietnamese practitioners already say the English word here?
4. Will the intended reader recognize the English word without help?

Then:

| Answers | Bucket |
|---------|--------|
| Q2 is yes: the Vietnamese word is a false friend | Keep English. If Q4 is no, explain with a clause, not the false friend in parentheses. |
| Q3 is yes, and Q1 is weak or Q2 is risky | Keep English. Add a first-use gloss if Q4 is no. |
| Q1 is yes and Q2 is no | Vietnamese working term. Optional English in parentheses once if readers also search the English. |
| Otherwise | Keep English and gloss once. |

Beginner briefs and a confirmed non-technical audience get more first-use
Vietnamese glosses and clause explanations. Do not leave an English working
term unexplained because practitioners already say it, if Q4 is no for this
reader. Practitioner briefs (only when the user confirmed that departure)
keep more English working terms without a Vietnamese gloss. Abbreviations still
expand their English meaning once (`SaaS (Software as a Service)`), even for a
practitioner audience.

Q1–Q3 decide the **working term** from the domain. Q4 and the user-confirmed
audience decide whether to **gloss**.

## First-use format

Licensed:

- Parenthetical gloss: `domain knowledge (kiến thức chuyên môn)`
- English expansion of an abbreviation: `SaaS (Software as a Service)`
- Short clause when a parenthesis would teach a false friend, or when the
  explanation needs a verb: `model, tức hệ thống đã được huấn luyện…`
- One italic mention, or backticks for an identifier or command

Unlicensed:

- Ngoặc kép around the term: `"domain knowledge"`, `"model"`
- Em dash or spaced hyphen: `domain knowledge — kiến thức chuyên môn`
- Title-case English in mid-sentence: `Domain Knowledge` (use `domain knowledge`
  unless it is a proper name or the first word of a sentence or list item)
- Stacking both orders in one mention:
  `domain knowledge (kiến thức chuyên môn / Domain Knowledge)`

In running Vietnamese prose, English common nouns are lowercase. Acronyms stay
uppercase (`LLM`, `API`, `SEO`). Product names keep their official form
(`GoClaw`, `PostgreSQL`). A list item still capitalizes its first letter:
`- Domain knowledge (kiến thức chuyên môn)`.

## After first use

- Repeat only the working term.
- Do not re-gloss every occurrence.
- Do not mix forms in one article (`model` then `mô hình` then `model`).
- Do not switch bucket mid-article unless a later section is defining a
  different concept.

## Title, description, and headings

Use the working term readers actually search. Do not stuff both forms into the
title. Put the gloss in the body, usually near the first mention.

- Keep-English concept: title uses the English working term.
- Vietnamese-working concept: title uses the Vietnamese term.
- Meta description may include the gloss once if it helps a scanning reader;
  it must still read as a sentence, not a glossary dump.

## Code, UI, and official names

Never translate strings inside code fences, commands, file paths, API fields,
error messages, or official UI labels. Explain beside them in Vietnamese if the
reader must act on them.

Never invent a Vietnamese name for a product, protocol, model family, or library.

## Writing-packet map

Look up candidate terms, then paste the command output into the packet. Do not
hand-write a parallel glossary.

```bash
node scripts/terminology.mjs packet model prompt "domain knowledge" "search engine"
```

The draft model must not add a fourth unofficial translation for any matched term.
Classify unmatched terms with the decision questions, add them to
`data/editorial-terminology.json`, and re-run `packet`.

## Do not

- Translate a keep-English term into an unused or misleading calque.
- Gloss every English word for a practitioner audience.
- Repeat the same parenthetical gloss or abbreviation expansion after the first mention.
- Mix English and Vietnamese as interchangeable labels for one concept.
- Use ngoặc kép to mark a first-use term.
- Put a false friend in parentheses beside the English working term.
- Change the working term between title, headings, body, captions, and images.
- Copy growing term catalogs into this skill, `SKILL.md`, or the audit method.
