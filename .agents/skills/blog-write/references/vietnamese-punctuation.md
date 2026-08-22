# Vietnamese punctuation for editorial prose

Use this file when drafting or instructing the draft model. It governs **Vietnamese article
body, title, description, headings, captions, alt text, and list-item wording**.
It does not rewrite English agent instructions, code, or URLs. Markdown `- `
is the list marker; the words after it follow the gạch đầu dòng rules below.

Vietnamese punctuation marks grammatical boundaries and reading rhythm. It is not
an English-blog emphasis device. The English em dash (`—`, U+2014) is **not** one
of the standard Vietnamese marks. Treat it as an AI/English tic unless it appears
inside an untranslated English quotation.

## Standard marks to prefer

Vietnamese school and grammar references commonly inventory these marks:

| Mark | Vietnamese name | Default job in this site's prose |
|------|-----------------|----------------------------------|
| `.` | dấu chấm | End a declarative sentence. Prefer a new sentence over a dash-pause. Do not start the next sentence with `Và`. |
| `,` | dấu phẩy | Separate clauses, appositives, and items of the same function. Do not stack it with `thì` or `và`. |
| `;` | dấu chấm phẩy | Separate parallel independent clauses or complex list items that already contain commas. Do not capitalize the next word unless it is a proper name. |
| `:` | dấu hai chấm | Signal that what follows explains, enumerates, or quotes what precedes. |
| `–` | dấu gạch ngang | Linked names/ranges, a rare enclosed aside, or start-of-line dialogue. Article lists use Markdown `- `, not this mark. |
| `()` | dấu ngoặc đơn | Secondary gloss, source note, expansion of an uncommon term. First-use English/Vietnamese glosses follow [vietnamese-terminology.md](vietnamese-terminology.md). |
| `“ ”` / `" "` | dấu ngoặc kép | Verbatim speech or source wording, a work title, or a rare distanced term. |
| `?` | dấu hỏi | End a genuine question. Capitalize the next sentence. |
| `!` | dấu cảm | End an exclamation or command. Rare in this site's editorial voice. |
| `…` | dấu lửng | Unfinished enumeration or omitted quoted matter. Exactly three dots. |
| `[]` | dấu móc vuông | Editorial interpolation in a quotation, not a casual aside. |

Do not invent a twelfth mark by importing the English em dash. Dấu gạch chéo
(`/`) and dấu chấm tròn (`•`) are **not** in that school inventory; use them only
as the extra-mark rules below allow.

## One connector: pause mark or thì / và, not both

`thì` and `và` already mark the joint. Dấu phẩy and dấu chấm already mark a
pause. Do not write both at the same joint. Pick **one** side: the mark, or the
word.

| Defect | Keep the mark | Keep the word |
|--------|---------------|---------------|
| `, thì` | `Khi đã có RAG, bạn chưa có memory.` | `Khi đã có RAG thì bạn chưa có memory.` |
| `, và` | `RAG lục tài liệu, memory nhớ khách.` | `RAG lục tài liệu và memory nhớ khách.` |
| `. Và` | `RAG lục tài liệu. Memory nhớ khách.` | `RAG lục tài liệu và memory nhớ khách.` |

The same pick-one rule applies after `?` or `!` (`? Và`, `! Và`). Do not start
an original sentence with `Và`.

Do not “fix” `, thì` by swapping in `, và`, or `. Và` by swapping in `, và`.
That still stacks a mark with a conjunction. Drop one side.

Licensed list form is `A, B và C`: commas between items of the same function,
**no** comma immediately before `và`. Two items take `A và B`, not `A, và B`.
The English serial comma (`A, B, và C`) is a defect. `Khi X thì Y` without a
comma is the default topic-comment joint.

Avoid:

> Khi đã gắn RAG, thì bạn vẫn chưa có memory.
> RAG lục tài liệu, và memory nhớ khách.
> RAG lục tài liệu. Và memory nhớ khách.

Prefer:

> Khi đã gắn RAG thì bạn vẫn chưa có memory.
> RAG lục tài liệu và memory nhớ khách.
> RAG lục tài liệu. Memory nhớ khách.

Keep:

> Kiểm tra SEO, AEO và GEO.
> Nếu tài liệu đủ tươi thì lục vài đoạn là đủ.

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
- Start-of-line dialogue in narrative. For article lists, use Markdown `- `
  and the gạch đầu dòng rules below, not a typographic `–` or `—`.

Do not use dấu gạch ngang to splice two full clauses that should be separate
sentences.

## Dấu gạch nối (`-`) is not a dash

The hyphen is a word-internal mark, written **without** spaces:

- Syllables of a transcribed loanword: `Ê-đi-xơn`, `Pa-ri`.
- Compact dates when `tháng` / `năm` are omitted: `20-11-2017`
  (Quyết định 1989/QĐ-BGDĐT).

Do not space a hyphen to fake an em dash (`word - word`). Do not hyphenate
ordinary Vietnamese names (`Triệu Thị Trinh`, not `Triệu-Thị-Trinh`).

## Dấu gạch đầu dòng

In Vietnamese grammar, dấu gạch ngang at the start of a line marks listed items
or dialogue (*Ngữ pháp tiếng Việt*; chương trình Ngữ văn). On this site the
visible bullet is a Markdown unordered list. Write it as hyphen plus one space:

```markdown
- Mục song song
```

Do not start a list item with `–`, `—`, `*`, `+`, or `•`. Do not omit the space
(`-Mục`). Keep one marker style in the whole article: `- ` for unordered lists,
`1. ` for genuine sequences. A heading may introduce a list; a lead-in sentence
takes dấu hai chấm when the list enumerates or explains that sentence.

After the marker, **always capitalize the first letter** (Nghị định 30/2020:
viết hoa chữ cái đầu khi xuống dòng). `- xin chào` is wrong; `- Xin chào` is
right. The same rule applies to numbered items: `1. Xin chào`.

Pick **one** item type per list and keep every item parallel:

1. **Cụm từ hoặc vế cùng chức năng** (default). Capitalize the first letter. Do
   not end items with `.` or `;`.
2. **Câu hoàn chỉnh.** Capitalize the first letter. End every item with dấu chấm.

Do not mix fragments and sentences in one list. Do not copy administrative
style (semicolon after each item, period on the last) unless quoting an official
document. Use a numbered list only when order, rank, or steps matter.

A bold label plus explanation uses dấu hai chấm, not an em dash:

```markdown
- **Không phải** [goclaw.org]: runtime agent cá nhân khác; docs và lệnh không thay thế cho nhau.
```

Avoid:

```markdown
- xin chào
- **Runtime** — pipeline chung, hàng đợi theo session
* CORS để trống
• Gateway token để trống sẽ cấp quyền admin.
– Gateway token để trống sẽ cấp quyền admin.
```

Prefer:

```markdown
- Xin chào

Vài giới hạn mặc định, theo tài liệu:

- Hành động khi phát hiện prompt injection là cảnh báo, không chặn
- Gateway token để trống cấp quyền admin ở môi trường local
- CORS để trống cho phép mọi origin
```

Leave a blank line before the list. Do not insert blank lines between short
items. Nested lists keep `- ` and a consistent indent. One-item lists and lists
that replace an explanation are not lists; rewrite as prose or a table.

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

## Dấu chấm phẩy (`;`)

Use it between parallel independent clauses, especially when they are symmetric
or the second clause completes the first, and between complex list items that
already contain commas (*Ngữ pháp tiếng Việt* §6). The pause is longer than a
comma and shorter than a period.

No space before the mark; one space after. Do **not** capitalize the next word
unless it is a proper name. Do not use `;` to end a sentence, to replace a
period, or as the default end-mark on this site's Markdown lists.

Avoid:

> Team tự host gateway; Team vẫn phải lo identity.

Prefer a period, or keep the semicolon and the lowercase continuation:

> Team tự host gateway; team vẫn phải lo identity.

A semicolon inside one list item is fine when it separates two parallel clauses.
Do not sprinkle semicolons as an English-academic tic when a comma or a new
sentence is clearer.

## Dấu hỏi (`?`)

End a genuine interrogative sentence. Capitalize the next sentence. No space
before the mark.

Use `?` on a real reader question, including an FAQ heading that is actually a
question. Do not mark a statement as a question. A clause that only *looks* like
a question but is a premise does not take `?`: `Văn học nghệ thuật là gì, xưa nay
người ta định nghĩa nhiều rồi.`

Do not stack `??`, mix `?!`, or pad the article with rhetorical hooks such as
repeated `Bạn đã bao giờ…?`. One direct question that the section then answers
is enough. `(?)` after a sourced claim is a doubt mark, not a substitute for
checking the source.

## Dấu cảm (`!`)

End an exclamation or a command. This site's default voice is explanatory, so
`!` is rare in original prose. Do not use it for hype, urgency, or fake
enthusiasm in titles, meta descriptions, headings, or body.

Keep a quoted exclamation that belongs to the source. Do not stack `!!` or `!!!`.
`(!)` or `(!?)` after a quotation marks editorial irony or doubt; do not sprinkle
them as decoration.

Avoid:

> Đây là paved road tốt nhất!

Prefer:

> Đây là paved road mặc định, không phải cái lồng.

## Dấu lửng (`…`)

Write exactly three dots: `…` or `...`. Not two, not four, not `……`. No space
before the mark.

Licensed jobs (*Ngữ pháp tiếng Việt* §4; Ngữ văn 7):

1. **Unfinished enumeration:** `Hà Nội, Hải Phòng, Đà Nẵng,...`
2. **Omitted matter in a quotation:** `(...)` or `[...]` to show the citer cut
   words. Prefer `[...]` when the omission is an editorial interpolation.
3. **Quoted hesitation or a cut-off utterance** that belongs to the source, not
   to the article's narrator.

Do not use `…` as a dramatic pause, a softer period, a fake em dash, or a
trailing-off blog cadence (`Và đó là lý do…`). Do not start an original sentence
with `…`. If the thought is complete, use dấu chấm.

Avoid:

> Golden path phải là đường lát sẵn…
> Bạn đã sẵn sàng chưa???

Prefer:

> Golden path phải là đường lát sẵn, không phải cái lồng.
> Team đã pin đúng repo chưa?

## Dấu gạch chéo (`/`)

Dấu gạch chéo, also called dấu gạch xiên, is **not** one of the 11 school
punctuation marks. In Vietnamese it marks substitution, combination, or a
compact boundary.

Licensed jobs:

1. **Lựa chọn (hoặc):** two short alternatives, no spaces: `nam/nữ`, `đúng/sai`.
2. **Kết hợp (và/hoặc):** elements that may stand alone or together, no spaces:
   `cha/mẹ`, `và/hoặc`.
3. **Ngày/tháng/năm** (Quyết định 1989/QĐ-BGDĐT Điều 10): `25/12/2026`. Pick
   **one** compact date style per article (`25/12/2026` or `25-12-2026`). If the
   same sentence already uses a dash for a range, keep the slash inside each
   date: `15/10/2017 – 20/11/2017`.
4. **Phân số:** `3/4`.
5. **Ranh giới dòng thơ** when verses are copied on one line, with a space on
   both sides: `Quê hương anh nước mặn đồng chua / Làng tôi nghèo đất cày lên sỏi đá.`
6. **Đường dẫn công nghệ:** URL, folder path, MIME type, code. Do not rewrite
   those. Set initialisms such as `CI/CD` stay as written.

No space before or after `/` except in the verse-line case. Do not use `\` in
prose. Do not use `/` as a sentence pause, a fake list, or a long topic stack
(`SEO/AEO/GEO/schema`). Two or three short alternatives are enough; more items
belong in a list or a sentence with `hoặc` / `và`.

Avoid:

> Kiểm tra SEO / AEO / GEO.
> Runtime/state/policy/identity/secret.

Prefer:

> Kiểm tra nam/nữ trên form; ngày 25/12/2026; giấy phép và/hoặc điều khoản.
> Kiểm tra SEO, AEO và GEO.

Keep:

> Snapshot ngày 11/08/2026; tỉ lệ 3/4; pipeline CI/CD.

## Dấu chấm tròn (`•`)

`•` is a decorative bullet, not a Vietnamese punctuation mark. School grammar
lists items with dấu gạch ngang at the start of the line. On this site that job
belongs to Markdown `- `, which the template already renders as a list marker.

Do not type `•`, `●`, `◦`, or `▪` in article Markdown. Do not paste a bullet
list copied from Google Docs or Notion. Do not use `•` as an inline separator
(`Runtime • State • Policy`); use a comma, a list, or a table.

Avoid:

```markdown
• Mục một
• Mục hai
Runtime • State • Policy
```

Prefer:

```markdown
- Mục một
- Mục hai
```

> Runtime, state và policy.

## Density and voice

- Zero em dashes in original Vietnamese prose is the default.
- One legitimate en-dash range or linked name in a section is normal.
- Repeated dash-pauses in a paragraph, heading, title, or meta description are a
  voice defect even if each mark could be defended in isolation.
- Do not “fix” an em dash by swapping in an en dash and leaving the English
  rhythm. Change the sentence.
- Quoted verbatim claims should be scarce and sourced. Repeated short quoted
  labels (`"platform"`, `"open source"`, `"tốt nhất"`) are a voice defect.
- Unordered lists use `- ` only, never `•`. Capitalize the first letter of every
  item (`- Xin chào`, not `- xin chào`). Items in one list share grammar and
  end-marks. A bold label in a list takes dấu hai chấm, not `—`.
- Dấu gạch chéo `/` marks short alternatives (`nam/nữ`), combination
  (`cha/mẹ`, `và/hoặc`), compact dates, fractions, joined verse lines, and
  technical paths. Do not space it in ordinary prose or use it as a long topic
  stack.
- Dấu chấm phẩy is for parallel clauses or complex comma-bearing items, not a
  period substitute and not this site's default list end-mark.
- Dấu hỏi marks a real question. Dấu cảm is rare. Dấu lửng is three dots for
  unfinished enumeration or omitted quoted matter, not a trailing-off pause.
- Do not stack dấu phẩy with `thì` or `và`, or dấu chấm with `Và`. Pick the
  mark or the word, not both. `A, B và C` and `Khi X thì Y` are the licensed
  forms.

## Source basis checked 2026-08-12

- *Ngữ pháp tiếng Việt*, Trung tâm KHXH&NV Quốc gia, Nxb Khoa học Xã hội, 2002,
  dấu chấm / hỏi / cảm / lửng / phẩy / chấm phẩy / hai chấm / ngang / ngoặc đơn /
  ngoặc kép:
  https://ngonngu.net/cv_daucau_khxh_02/91
  https://ngonngu.net/cv_daucau_khxh_03/92
  https://ngonngu.net/cv_daucau_khxh_04/93
- Từ điển tiếng Việt (Viện Ngôn ngữ học) and Đại từ điển tiếng Việt (Nguyễn Như Ý),
  as summarized in Tạp chí Giáo dục TP.HCM:
  https://giaoduc.edu.vn/phan-biet-dau-gach-ngang-va-gach-noi/
- Quyết định 1989/QĐ-BGDĐT (2018), compact dates with dấu gạch nối or dấu gạch
  xiên (`20-11-2017` or `20/11/2017`), one style per article.
- Chương trình Ngữ văn, Thông tư 32/2018/TT-BGDĐT: dấu gạch ngang is taught as
  dialogue, aside, list, linked names, and number ranges; dấu ngoặc kép as
  direct quotation, special/ironic wording, and work titles.
- Nghị định 30/2020/NĐ-CP, Phụ lục II: viết hoa chữ cái đầu câu hoàn chỉnh sau
  dấu chấm / hỏi / than và khi xuống dòng; gạch đầu dòng `-` in official
  recipient lists uses `;` on each line and `.` on the last. That administrative
  end-mark pattern is not the default for this site's articles.
