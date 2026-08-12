# Vietnamese / English terminology for editorial prose

Use this file when drafting or instructing Opus 5. It governs **Vietnamese
article body, title, description, headings, captions, alt text, and list-item
wording**. It does not rewrite English agent instructions, code fences, commands,
or official product strings.

The job is not “translate every English word” and not “leave every English word
unexplained.” Pick one **working term** per concept, then help the reader once if
they may not know it.

Parentheses are the licensed gloss mark. Do not use ngoặc kép, an em dash, or a
spaced hyphen to introduce a term. See [vietnamese-punctuation.md](vietnamese-punctuation.md).

## Three buckets

Assign every specialist concept to exactly one bucket before drafting.

### 1. Keep English as the working term

Use the English word in running Vietnamese when a Vietnamese equivalent would be
generic, misleading, or unused in this domain.

Typical keep-English cases:

- The Vietnamese calque means something else: `model` in AI/ML is not `mô hình`.
- Vietnamese practitioners already say the English word: `prompt`, `token`,
  `API`, `LLM`, `agent`, `runtime`, `pipeline`, `SEO`.
- Product, protocol, or library names: `GoClaw`, `PostgreSQL`, `MCP`.
- Set initialisms: `CI/CD`, `SLO`, `HTTP`.

Do **not** write `model (mô hình)`. That teaches the false friend. If a beginner
needs help, explain the job in a short clause and keep the English word:

> Model, tức hệ thống đã được huấn luyện để sinh văn bản hoặc quyết định, …

### 2. Keep English, gloss Vietnamese once

Use this when the working term stays English, but the intended audience may not
know it. First mention carries a Vietnamese gloss in dấu ngoặc đơn. Later
mentions repeat only the English working term.

> domain knowledge (kiến thức chuyên môn)

Then: `domain knowledge`.

Choose this bucket when the Vietnamese phrase is a useful explanation but is
broader or less precise than the English term in this article. `Kiến thức chuyên
môn` is ordinary professional knowledge; `domain knowledge` in an agent or RAG
article is the specialist knowledge the system must use. Keep English; gloss
once.

### 3. Vietnamese as the working term

Use Vietnamese when a clear, commonly used equivalent exists and is not
misleading. First mention may add the English form in parentheses if readers also
search or hear that English. Later mentions repeat only Vietnamese.

> công cụ tìm kiếm (search engine)

Then: `công cụ tìm kiếm`.

Ordinary Vietnamese words that already do the job stay Vietnamese: `nội dung`,
`trang web`, `từ khóa` when that is the intended meaning.

## Decision questions

Answer in this order for each concept. Audience level comes from the brief.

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

Beginner briefs get more first-use glosses. Practitioner briefs keep more
English working terms without a gloss. Do not gloss `API`, `SEO`, `LLM`, or
`model` for a practitioner audience unless the brief says they are new to the
field.

## First-use format

Licensed:

- Parenthetical gloss: `domain knowledge (kiến thức chuyên môn)`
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

- Keep-English concept: title may use `model`, `prompt`, `domain knowledge`.
- Vietnamese-working concept: title uses the Vietnamese term.
- Meta description may include the gloss once if it helps a scanning reader;
  it must still read as a sentence, not a glossary dump.

## Code, UI, and official names

Never translate strings inside code fences, commands, file paths, API fields,
error messages, or official UI labels. Explain beside them in Vietnamese if the
reader must act on them.

Never invent a Vietnamese name for a product, protocol, model family, or library.

## Writing-packet map

Before instructing Opus 5, list the article’s terms in three groups. Pass that
map in the writing packet.

```text
Keep English (do not translate):
- model
- prompt
- API

Keep English, gloss once:
- domain knowledge (kiến thức chuyên môn)

Vietnamese working term:
- công cụ tìm kiếm (search engine)
```

Opus 5 must not add a fourth unofficial translation for any listed term.

## Examples

| Concept | Wrong | Right |
|---------|-------|-------|
| AI/ML model | `mô hình`; `model (mô hình)` | `model`; beginner: `model, tức hệ thống đã được huấn luyện…` |
| Domain knowledge | `"Domain Knowledge"`; gloss every time | First: `domain knowledge (kiến thức chuyên môn)`. Then: `domain knowledge` |
| Prompt | `lời nhắc` as the working term | `prompt` |
| Search engine | `search engine` throughout a beginner SEO article with no Vietnamese | `công cụ tìm kiếm`, optional `(search engine)` once |
| Product name | `Postgres` translated; quoted `"GoClaw"` | `PostgreSQL`, `GoClaw` |
| Identifier | translating a flag inside a command | keep the command; explain beside it |

## Do not

- Translate a keep-English term into an unused or misleading calque.
- Gloss every English word, including `model`, `API`, and `SEO`, for a
  practitioner audience.
- Repeat the same parenthetical gloss after the first mention.
- Mix English and Vietnamese as interchangeable labels for one concept.
- Use ngoặc kép to mark a first-use term.
- Put a false friend in parentheses beside the English working term.
- Change the working term between title, headings, body, captions, and images.
