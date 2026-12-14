# Revise pass 1 (same writer, same packet rules)

You wrote the Vietnamese article below from a writing packet. Revise it and return only the full revised article Markdown (frontmatter + body). No commentary, no code fence.

## Required changes

1. Length. The body is 3,656 whitespace-separated tokens (each Vietnamese syllable counts as one token). Bring the body to 2,400–2,650 tokens, not counting URLs or HTML comments. Cut repetition and wordiness, not sections:
   - Keep every H2 and H3, in the same order, with the same headings.
   - Keep all five `<!-- VISUAL_SLOT: ... -->` comments exactly where they are.
   - Keep the callout, the six-row failure table, the four-row misconception table, the six vendor questions, and the closing CTA with its two internal links.
   - Shorten the 10-step numbered list in "Agent hoàn tiền hỏng ở đâu" to at most 7 steps by merging.
   - Each FAQ answer at most about 60 tokens. Each Mức H3 at most about 60 tokens.
   - Do not add any new fact, source, or link. Do not remove the source link beside any factual claim you keep.
2. In "Biết lúc nào phải dừng", delete the Anthropic stop-condition clause and its link; keep OpenAI and Microsoft.
3. In the FAQ answer about multiple agents, remove the OpenAI link and refer back in words (the OpenAI guide mentioned above). Keep the internal multi-agent link.
4. Remove the comma before "và" wherever "và" joins two clauses or closes a list; rewrite or split the sentence instead. Known spots: sapo paragraph 2 ("viết dài thêm là xong, và bản dài nhất"), the H2 "Prompt, agent và platform" first paragraph, the metaphor paragraph ("biên lai, và buổi hướng dẫn"), the Microsoft paragraph, and the shoe-shop refund-tool paragraph.
5. Sapo: exactly three paragraphs between the callout and the hero slot. The third paragraph is one or two sentences and ends with the invitation, worded as "hãy cùng mình tìm hiểu ..." ending with a period.
6. No quotation marks around single words or short status labels (for example the word nhớ in the misconception table, or the progress labels đã xác minh đơn, đang chờ duyệt). Keep quotation marks only for things a person literally says or writes (the customer's message, the sentence written into a prompt, the question the reader asks).
7. Keep everything else from the original rules: mình/bạn voice, dry self-deprecating humor outside the callout, one metaphor pair with its scope sentence, no first-hand claims, no dashes as punctuation, no exclamation marks, `draft: true`, frontmatter unchanged.

## Article to revise

