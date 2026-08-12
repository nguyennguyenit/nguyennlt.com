# Vietnamese punctuation for editorial prose

Use this file when drafting or instructing Opus 5. It governs **Vietnamese article
body, title, description, headings, captions, and alt text**. It does not rewrite
English agent instructions, code, URLs, or Markdown list markers.

Vietnamese punctuation marks grammatical boundaries and reading rhythm. It is not
an English-blog emphasis device. The English em dash (`—`, U+2014) is **not** one
of the standard Vietnamese marks. Treat it as an AI/English tic unless it appears
inside an untranslated English quotation.

## Standard marks to prefer

Vietnamese school and grammar references commonly inventory these marks:

| Mark | Vietnamese name | Default job in this site's prose |
|------|-----------------|----------------------------------|
| `.` | dấu chấm | End a declarative sentence. Prefer a new sentence over a dash-pause. |
| `,` | dấu phẩy | Separate clauses, appositives, and items of the same function. |
| `;` | dấu chấm phẩy | Separate parallel independent clauses or complex list items. |
| `:` | dấu hai chấm | Signal that what follows explains, enumerates, or quotes what precedes. |
| `–` | dấu gạch ngang | Linked names/ranges, a rare enclosed aside, or start-of-line dialogue. |
| `()` | dấu ngoặc đơn | Secondary gloss, source note, expansion of an uncommon term. |
| `“ ”` / `" "` | dấu ngoặc kép | Verbatim speech or source wording, a work title, or a rare distanced term. |
| `?` `!` `…` `[]` | hỏi, cảm, lửng, móc vuông | Questions, exclamations, omission, editorial interpolation. |

Do not invent a twelfth mark by importing the English em dash.

## Decision rule when a dash feels tempting

If the draft wants `X — Y` or `X – Y` as a pause, rewrite in this order:

1. **Two sentences** with dấu chấm when Y is a new claim, caveat, or consequence.
2. **Dấu hai chấm** when Y explains, defines, or enumerates X.
3. **Dấu phẩy** when Y is a light appositive or a clause of the same rank.
4. **Dấu ngoặc đơn** when Y is a gloss, abbreviation expansion, or lesser aside.
5. **Dấu chấm phẩy** when two independent clauses are parallel and a period would
   over-separate them.
6. **A pair of dấu gạch ngang** (`X – chú thích – Y`) only when the aside is
   tightly bound to a preceding noun or phrase, the sentence remains readable
   without it, and commas or parentheses would be weaker. Use this at most once
   in a short stretch of prose.

Never keep a single dash as a dramatic colon, comma, or period substitute.

## Legitimate dấu gạch ngang (`–`, U+2013)

Keep spaces on both sides. Typical licensed uses:

- Linked names or paired terms: `Hà Nội – Đà Nẵng`, `văn hóa – giáo dục`.
- Number or time ranges: `1945 – 1975`, `18 – 25°C`.
- An enclosed aside bound to the preceding phrase:
  `Chồng chị – anh Nguyễn Văn Dậu – đã học nghề làm ruộng mười bảy năm.`
- Start-of-line dialogue in narrative. For article lists, prefer Markdown `- `
  rather than a typographic dash.

Do not use dấu gạch ngang to splice two full clauses that should be separate
sentences.

## Dấu gạch nối (`-`) is not a dash

The hyphen is a word-internal mark, written **without** spaces:

- Syllables of a transcribed loanword: `Ê-đi-xơn`, `Pa-ri`.
- Compact dates when `tháng` / `năm` are omitted: `20-11-2017`
  (Quyết định 1989/QĐ-BGDĐT).
- Markdown list markers at the start of a line: `- item`.

Do not space a hyphen to fake an em dash (`word - word`). Do not hyphenate
ordinary Vietnamese names (`Triệu Thị Trinh`, not `Triệu-Thị-Trinh`).

## Rewrite examples

Avoid:

> GoClaw là một building block mạnh — một paved road cho việc chạy agent.

Prefer a colon when the second part explains the first:

> GoClaw là một building block mạnh: một paved road cho việc chạy agent.

Avoid:

> Golden path phải là đường lát sẵn, không phải cái lồng — developer vẫn thoát ra được.

Prefer a period when the second part is a new claim:

> Golden path phải là đường lát sẵn, không phải cái lồng. Developer vẫn thoát ra được khi có nhu cầu chính đáng.

Avoid:

> MCP (Model Context Protocol — chuẩn mở để agent kết nối công cụ)

Prefer parentheses or a colon for a gloss:

> MCP (Model Context Protocol, chuẩn mở để agent kết nối công cụ)

Keep:

> Tuyến Hà Nội – Hải Phòng; giai đoạn 2024 – 2026; ngày 20-11-2017.

## Legitimate dấu ngoặc kép (`“ ”` or `" "`)

Use a matching pair. No space between the mark and the quoted text. Straight `" "` is
fine in Markdown source; curly `“ ”` is also fine. Do not mix the two styles in one
article, and do not fake quotes with two apostrophes (`''`).

Licensed jobs, matching *Ngữ pháp tiếng Việt* and the school inventory:

1. **Direct speech or a complete verbatim sentence.** Put dấu hai chấm before the
   quote: `Tài liệu ghi: "GoClaw is a multi-tenant AI agent platform."`
2. **A sourced excerpt, slogan, or exact product/self-description** that must stay
   word-for-word. Attribute it. Do not quote a paraphrase.
3. **A work title** (book, article, play, newspaper, journal) in running prose when
   the sentence would otherwise swallow the title. No colon before a title.
4. **A rare distanced or ironic term** (dấu nháy nháy): the wording is someone
   else's, and the article does not adopt it. One such mark in a section is enough.

For a quote nested inside a quote, keep the outer pair as ngoặc kép and switch the
inner pair to dấu nháy đơn (`‘ ’` or `'`).

Place a period or comma **inside** the pair when it belongs to the quoted wording;
place it **outside** when it belongs to the host sentence.

## Do not use ngoặc kép as emphasis

Ngoặc kép is not bold, italic, or a highlighter. Do not wrap ordinary analysis,
product names, feature names, first-use specialist terms, or keywords. Define a
term in running prose or a parenthetical gloss. Use Markdown italics once if the
word is being mentioned as a word. Use backticks for identifiers, commands, field
names, and code-like UI strings.

Avoid:

> Đây là giá trị "paved road" nhất. Hãy kiểm tra nhãn "platform".

Prefer:

> Đây là giá trị paved road rõ nhất. Hãy kiểm tra nhãn platform, không dựa vào tên
> marketing.

Keep:

> Dự án tự mô tả là "Multi-Tenant AI Agent Platform".
> Một sản phẩm tự gọi mình là "platform" không đồng nghĩa với Internal Developer
> Platform của team bạn.

Unpaired quotes, quotes around a paraphrase, and a paragraph stuffed with short
quoted labels are voice defects. Do not “fix” missing quotes by wrapping extra
English loanwords.

## Density and voice

- Zero em dashes in original Vietnamese prose is the default.
- One legitimate en-dash range or linked name in a section is normal.
- Repeated dash-pauses in a paragraph, heading, title, or meta description are a
  voice defect even if each mark could be defended in isolation.
- Do not “fix” an em dash by swapping in an en dash and leaving the English
  rhythm. Change the sentence.
- Quoted verbatim claims should be scarce and sourced. Repeated short quoted
  labels (`"platform"`, `"open source"`, `"tốt nhất"`) are a voice defect.

## Source basis checked 2026-08-12

- *Ngữ pháp tiếng Việt*, Trung tâm KHXH&NV Quốc gia, Nxb Khoa học Xã hội, 2002,
  dấu hai chấm / dấu ngang / dấu ngoặc đơn / dấu ngoặc kép:
  https://ngonngu.net/cv_daucau_khxh_04/93
- Từ điển tiếng Việt (Viện Ngôn ngữ học) and Đại từ điển tiếng Việt (Nguyễn Như Ý),
  as summarized in Tạp chí Giáo dục TP.HCM:
  https://giaoduc.edu.vn/phan-biet-dau-gach-ngang-va-gach-noi/
- Quyết định 1989/QĐ-BGDĐT (2018), compact dates and transcription hyphens.
- Chương trình Ngữ văn, Thông tư 32/2018/TT-BGDĐT: dấu gạch ngang is taught as
  dialogue, aside, list, linked names, and number ranges; dấu ngoặc kép as
  direct quotation, special/ironic wording, and work titles.
