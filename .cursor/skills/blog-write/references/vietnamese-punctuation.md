# Vietnamese punctuation for editorial prose

This file owns punctuation. It governs the Vietnamese article body, title, description, headings, captions, alt text, and list-item wording; it does not rewrite English agent instructions, code, or URLs. [editorial-method.md](editorial-method.md) and `SKILL.md` link here instead of restating the rules.

## Writer basics

- No em dash (`—`). If a dash feels necessary, rewrite the sentence: two sentences, dấu hai chấm, dấu phẩy, dấu ngoặc đơn, or dấu chấm phẩy.
- Ngoặc kép is a pair, for verbatim or sourced wording, a work title, or a rare distanced term. Never for emphasis, product names, keywords, or first-use terms.
- Lists use Markdown `- ` and capitalize the first letter: `- Xin chào`.
- Pick the pause mark or the conjunction, not both: never `, thì`, `, và`, or `. Và`.
- Keep `!` and `…` rare; they mark a real exclamation and unfinished or omitted matter, not a trailing-off blog cadence.

## Replacement table

`thì` and `và` already mark the joint; dấu phẩy and dấu chấm already mark the pause. Pick one side.

| Defect | Keep the mark | Keep the word |
|--------|---------------|---------------|
| `, thì` | `Khi đã có RAG, bạn chưa có memory.` | `Khi đã có RAG thì bạn chưa có memory.` |
| `, và` | `RAG lục tài liệu, memory nhớ khách.` | `RAG lục tài liệu và memory nhớ khách.` |
| `. Và` | `RAG lục tài liệu. Memory nhớ khách.` | `RAG lục tài liệu và memory nhớ khách.` |

The same pick-one rule applies after `?` or `!`. Never fix `, thì` by swapping in `, và`, and never start an original sentence with `Và`.

Licensed list form is `A, B và C`: commas between items of the same function, no comma before `và`. `Khi X thì Y` takes no comma between the clauses.

Avoid:

> Khi đã gắn RAG, thì bạn vẫn chưa có memory.
> RAG lục tài liệu, và memory nhớ khách.
> RAG lục tài liệu. Và memory nhớ khách.

Prefer:

> Khi đã gắn RAG thì bạn vẫn chưa có memory.
> RAG lục tài liệu và memory nhớ khách.
> RAG lục tài liệu. Memory nhớ khách.

Keep `Kiểm tra SEO, AEO và GEO.` and `Nếu tài liệu đủ tươi thì lục vài đoạn là đủ.`

When a dash feels tempting (`X — Y`), rewrite in this order: a new sentence when Y is a new claim or consequence; dấu hai chấm when Y explains or enumerates X; dấu phẩy for a light appositive; dấu ngoặc đơn for a gloss or expansion; dấu chấm phẩy for two parallel clauses. Never keep a single dash as a dramatic pause, fake colon, or comma substitute, and never swap in an en dash to rescue the English rhythm.

## Licensed uses

Dấu gạch ngang (`–`, U+2013), spaced on both sides:

- Linked names or paired terms: `Hà Nội – Đà Nẵng`, `văn hóa – giáo dục`.
- Number or time ranges: `1945 – 1975`, `18 – 25°C`.
- A rare enclosed aside bound to the preceding phrase (`Chồng chị – anh Nguyễn Văn Dậu – đã học nghề làm ruộng`), at most once in a short stretch.

Dấu gạch nối (`-`) is word-internal and unspaced: loanword syllables (`Ê-đi-xơn`, `Pa-ri`) and compact dates (`20-11-2017`). Never space it to fake a dash or hyphenate an ordinary Vietnamese name.

Dấu gạch chéo (`/`), no surrounding space except in verse lines: short alternatives (`nam/nữ`), combination (`cha/mẹ`, `và/hoặc`), compact dates (`25/12/2026`), fractions (`3/4`), joined verse lines (`… chua / Làng tôi nghèo …`), and technical paths or set initialisms (`CI/CD`). Never use it as a pause or a long topic stack (`SEO/AEO/GEO/schema`).

Dấu chấm phẩy (`;`) joins parallel independent clauses, or complex list items that already contain commas; no capital after it unless the next word is a proper name.

Dấu hỏi (`?`) ends a real question, including a FAQ heading that is one; a clause that only looks like a question does not take it. Dấu cảm (`!`) ends an exclamation or command and is rare in explanatory prose, never hype in a title, meta, or heading. Dấu lửng (`…`) is exactly three dots, for an unfinished enumeration (`Hà Nội, Hải Phòng, Đà Nẵng,...`) or omitted quoted matter (`[...]`, when the citer cut words), never a trailing-off pause.

Dấu ngoặc kép keeps nested quotes on dấu nháy đơn (`‘ ’`), one style per article, no space between mark and text. A period or comma goes inside the pair when it belongs to the quoted wording and outside when it belongs to the host sentence.

Other marks do their ordinary job: `.` ends a sentence, `,` separates same-function items, `:` introduces what follows, `()` carries a gloss or expansion (see [vietnamese-terminology.md](vietnamese-terminology.md)), `[]` marks an editorial interpolation in a quotation, and `•` is never typed. A bold label in a list item takes dấu hai chấm, not a dash. Density is part of the voice: one legitimate range or linked name in a section is normal, repeated dash-pauses or repeated short quoted labels are a defect even when each mark is defensible alone.

## Lint and fix

The analyzer is the enforcement; this file is the reason. After drafting:

```bash
node .agents/skills/blog-audit/scripts/analyze-article.mjs <file>
```

Fix the mechanical warnings (dash punctuation, list markers, capitalization, stacked connector marks) before audit. Punctuation alone is never a BLOCK; an isolated leftover is MINOR, and a repeated pattern that makes the prose sound translated is MAJOR.

Source basis, checked 2026-08-12: *Ngữ pháp tiếng Việt* (Nxb Khoa học Xã hội, 2002), dấu câu chapters, https://ngonngu.net/cv_daucau_khxh_02/91; Quyết định 1989/QĐ-BGDĐT (compact dates); Nghị định 30/2020/NĐ-CP, Phụ lục II (initial capital after a full stop or a line break).
