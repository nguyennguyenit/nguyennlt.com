# Writing packet

## Assignment

Write a completely new Vietnamese Markdown article that replaces an existing one on the same URL. Do not lightly edit the old version; it is not included on purpose.

Return only the article Markdown: valid YAML frontmatter followed by the complete body. No preamble, commentary, code fence around the whole article, or notes.

Draft model: Claude Opus (`claude -p --model opus`), writing only from this packet, without browsing.

## Confirmed brief

- Title (keep exactly): `Vì sao AI Agent cần một platform, không chỉ một prompt?`
- Reader: a non-technical Vietnamese beginner. They have chatted with ChatGPT or tried a simple AI assistant, may run a small online business or work in marketing, and do not know how software systems are built. Do not assume they know code, APIs, databases, or deployment.
- Reader job: understand why a good prompt still fails once an AI Agent does real work, name what is missing around the prompt, decide whether their case needs only a prompt, a fixed workflow, or an agent with a platform, and know what to ask before adopting an agent product.
- Voice: spoken Vietnamese, `mình` (writer) and `bạn` (reader) throughout. Never `tôi`, `anh/chị`, `các bạn`. Manner: dễ hiểu, chân thành, mộc mạc, giản dị, with dry self-deprecating humor (joke at the writer, never at the reader). No emoji, no exclamation marks, no hype, no ALL CAPS, no cliffhanger.
- Funnel: TOFU. Educational. No sales pitch, no newsletter pitch.
- Running example: ONE hypothetical refund agent for a small online shoe shop ("shop giày online nhỏ"). Say clearly once, early, that it is an imagined example (minh họa). Reuse the same scene through callout-adjacent sapo, body, and close.
- First-hand experience: none. Never imply the writer built, deployed, operated, observed, measured, or tested any agent. Never write sentences like "khi mình nhìn agent chạy production", "mình từng thấy", "team mình". The writer may admit ordinary personal habits only as humor that makes no factual claim about agents (for example that he, too, once believed a longer prompt fixes everything).
- Target body length: 2,200–2,600 Vietnamese words.
- AEO/GEO: HIGH. Put direct, extractable answers at the start of each section, in natural prose.

## One metaphor, then a scope sentence

Use exactly one metaphor pair: the prompt is like the job description handed to a new shop assistant; the platform is the shop's procedures around that assistant (the order book, who may open the cash drawer, the manager's signature for big refunds, receipts, and training before changing the rules). Follow it with one scope sentence saying the image is for understanding the relationship, not a technical spec. Do not introduce any other metaphor.

## Frontmatter

Use exactly this shape and keep `draft: true`:

```yaml
---
title: 'Vì sao AI Agent cần một platform, không chỉ một prompt?'
description: '<plain Vietnamese factual summary, 120–155 characters, names prompt and platform>'
pubDatetime: 2026-08-04T04:44:08Z
modDatetime: 2026-09-26T21:00:00Z
category: AI
tags: [ai-agent, agent-platform, llm, orchestration, ai-engineering]
ogImage: /images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/hero-prompt-vs-platform.webp
draft: true
featured: false
author: nguyennlt
lang: vi
---
```

## Opening contract

After frontmatter the body opens with exactly:

1. One callout starting `> **Trả lời nhanh:**`. Format: one defining sentence (what a prompt is vs what a platform is), then at most four one-line question → answer bullets inside the callout, each as `> - **Question?** Answer.` Cover: is a platform something you must buy (no, not necessarily); when is a prompt enough; when is a platform needed; where to start. No humor in the callout.
2. Two or three short sapo paragraphs. Introduce the hypothetical shoe-shop refund agent: the prompt is well written, the demo is fine, then real work breaks in ways the wording cannot fix. Light self-deprecating humor allowed here. The last sapo paragraph ends with an invitation in the writer's voice, e.g. "cùng mình tìm hiểu" wording. Do not list the outline, greet, or introduce the author.
3. The line `<!-- VISUAL_SLOT: hero-prompt-vs-platform -->`
4. Then the first H2.

Only one callout in the whole article.

## Outline v2 and H2 joints

Each H2 opens with a direct answer in its first 1–2 sentences, then explanation. An H2 that has H3s opens with a 2–3 sentence bridge naming the grouping before the first H3.

### H2: Prompt, agent và platform khác nhau thế nào?

- Answer first: a prompt tells the model what to do in one turn; an agent is a program where the model decides the next step and calls tools to finish a task; a platform is the set of shared capabilities around the model that let the agent work for real. It is not necessarily a product you buy.
- The "ai quyết định bước tiếp theo?" test: if your code decides, it is a workflow; if the model decides, it is an agent (Anthropic definition, source S1).
- OpenAI: an agent has three core parts, model, tools, instructions; the prompt holds most of the instructions (S2). So the prompt is still required, just not sufficient.
- The one metaphor + scope sentence goes here.
- One sentence only on harness vs runtime, attributed as Cloudflare's own layering, not a universal standard (S4): harness decides what the agent does on each turn; runtime keeps it alive and durable. Then link the harness post (internal link L3) for depth.
- Link L1 (AI Agent vs chatbot) in the sentence that raises the reader's next question if they are unsure what an agent is.
- Joint: if a prompt is still required, when is it enough on its own?

### H2: Khi nào chỉ cần prompt là đủ?

- Answer first: when the task finishes in one turn, only reads data it is given, changes nothing outside, and a person checks the output before use. Give 3–4 everyday examples (tóm tắt tài liệu, phân loại phản hồi khách, viết nháp email, gợi ý tiêu đề).
- Anthropic: start with the simplest solution and add complexity only when needed, which may mean not building an agent at all; agentic systems trade latency and cost for better task performance (S1). Do NOT say "on hard tasks".
- Microsoft: use the lowest level of complexity that reliably meets the requirement: direct model call, then single agent with tools, then multi-agent; "if prompt engineering can solve the problem, you don't need an agent" (S3).
- The middle rung many people skip: a fixed workflow (đường đi biết trước, rules in code, model called at a few points) is easier to check than an agent.
- `<!-- VISUAL_SLOT: prompt-workflow-agent -->` after the section's opening answer paragraph and before the examples.
- Joint: now put the refund agent to real work; what breaks?

### H2: Agent hoàn tiền hỏng ở đâu khi làm việc thật?

- Answer first: it rarely breaks in the wording; it breaks in memory of progress, permissions, loops, judgement on big amounts, traceability, and regressions after edits.
- Show the real chain of steps in plain words: xác minh người yêu cầu, tìm đơn, đọc chính sách đổi trả, kiểm tra đơn đã hoàn chưa, tính tiền, xin duyệt nếu vượt mức, gọi cổng thanh toán, ghi lại, báo khách, xử lý khi một bước lỗi.
- A Markdown table with two columns, header `| Chuyện hỏng trong ca hoàn tiền | Thứ còn thiếu quanh prompt |`, six rows:
  1. Hệ thống khởi động lại giữa chừng, agent quên đã hoàn và hoàn thêm lần nữa → Chỗ ghi nhớ tiến độ và khóa chống trùng
  2. Agent dùng chung một tài khoản có quyền rộng, gọi được việc nó không nên làm → Quyền hạn đặt ngoài model
  3. Agent đi vòng giữa tra chính sách và hỏi lại khách, tốn tiền mãi → Giới hạn số bước, thời gian, chi phí
  4. Khách nài nỉ, agent tự hoàn một khoản lớn → Điểm dừng chờ người duyệt
  5. Khách khiếu nại, shop chỉ thấy câu trả lời cuối → Nhật ký từng bước (trace)
  6. Sửa prompt cho ca hoàn trễ hạn, vô tình làm hỏng ca đơn đã hoàn một phần → Bộ tình huống kiểm thử (eval)
- Key sentence: writing "đừng hoàn tiền hai lần" in the prompt does not create a lock against double refunds.
- OWASP: critical controls such as privilege separation and authorization checks must not be delegated to the LLM through the system prompt or otherwise; they need to happen in a deterministic, auditable way (S12a).
- `<!-- VISUAL_SLOT: six-failures -->` right after the table.
- Joint: what does each missing piece actually do?

### H2: Sáu thứ platform lo mà prompt không lo được

- Bridge (2–3 sentences): the six follow the six rows of the table, in the same order; each is described by what it does for the shoe shop, not by technology. Keep each H3 short (roughly 120–200 words).
- `<!-- VISUAL_SLOT: refund-with-platform -->` after the bridge, before the first H3.

#### H3: Nhớ mình đang làm tới đâu

- The model itself does not remember between requests: OpenAI says each text generation request is independent and stateless; the app has to resend or store the context (S13). So progress (đã xác minh đơn, đang chờ duyệt) must be written somewhere outside the model and survive restarts.
- Checkpoint idea: save a snapshot after each step so the run can resume from the last good step and can pause to wait for a person (LangGraph checkpointers, S6), described as one example, not a required library.
- Idempotency: gloss once as `idempotency (chạy lại không tạo thêm một hành động)`. Payment APIs like Stripe let the caller send an idempotency key so a retry after a network error does not charge or update twice (S11). Do not claim this is how every payment gateway works.
- Link L4 (Memory) in the sentence about memory vs context.

#### H3: Chỉ được làm đúng việc được giao

- Permissions are enforced at the tool and the backend, not in the prompt. OWASP: implement authorization in downstream systems rather than relying on the LLM to decide if an action is allowed (S12b).
- AWS lists permission boundaries for agent actions and tool access, audit trails, and circuit breakers for abnormal behavior patterns as part of the agent layer (S5). Use "hành vi bất thường", not "vượt ngưỡng".
- Refund example: the refund tool runs under its own limited account, only for the order being handled, and every call is recorded.
- Link L6 (Security) here.

#### H3: Biết lúc nào phải dừng

- An agent runs in a loop until an exit condition: OpenAI names tool calls, a structured output, errors, or reaching a maximum number of turns (S2).
- Microsoft: set iteration limits to guard against infinite tool-call loops (S3). Anthropic: include stopping conditions such as a maximum number of iterations (S1).
- List the limits in plain words: số bước tối đa, ngân sách chi phí, số lần gọi mỗi tool, thời gian chạy, số lần thử lại trước khi chuyển cho người. These live in code; a line "đừng thử quá nhiều lần" in the prompt enforces nothing.
- Link L2 (Agent Loop) here.

#### H3: Hỏi người trước khi làm việc lớn

- OpenAI: two main triggers for human intervention, exceeding failure thresholds and high-risk actions; examples include canceling user orders, authorizing large refunds, or making payments (S2).
- OpenAI: treat guardrails as a layered defense combined with authentication, authorization, strict access control and standard software security (S2). Gloss once `guardrail (hàng rào an toàn)`.
- Rule of thumb for the shop: under the policy threshold the agent handles it; above it the run pauses, keeps its progress, and waits. That pause only works because of the checkpoint in the first H3.
- A guardrail must be able to block; if it works only when the model cooperates, it is not a guardrail.

#### H3: Ghi lại để tra được vì sao

- A trace records each step: which model and prompt version, what information was pulled in, each tool call with inputs and results, retries, approvals, cost and time, and the final state.
- Why it matters: a wrong refund amount can come from the model miscalculating, the tool returning an old order, or the process skipping the partial-refund check; each needs a different fix and none can be told apart from the final answer alone.
- Google lists what a production-grade runtime needs, including security and control, and reliability and observability through step-by-step execution traces, plus simulations and evaluations before and after deployment (S8). Present these as runtime requirements in Google's framing.

#### H3: Kiểm thử trước khi sửa lời dặn

- Tuning a prompt by a few manual tries is fast at first and blind later.
- An eval set: real cases including ones that broke before; checks for each step, not only the final answer; fixed checks for rules; human or model judgement where meaning matters; compare versions.
- A run can reach the right amount through wrong steps (right amount but skipped the duplicate check); scoring only the output rewards a dangerous behavior.
- Databricks/MLflow as one example: the same scorer works in offline evaluation and in live production monitoring, so quality is comparable between development and production (S9). Production monitoring there is still Beta; either say so or do not mention monitoring specifics.
- Joint: does all this mean building a large system from day one?

### H2: Có cần dựng một hệ thống lớn ngay từ đầu không?

- Answer first: no. Decide by the risk of the action, not the number of steps. OpenAI suggests rating each tool's risk by read-only vs write access, reversibility, required permissions, and financial impact (S2).
- Bridge then three H3s as three stopping points:

#### H3: Mức 1: một tính năng dùng prompt

One turn, read-only, human checks output. Enough: keep prompt versions and a small test set.

#### H3: Mức 2: một agent có khung chạy tối thiểu

The refund agent. Needs: a place to save progress per run, a small list of allowed tools with limits, step and cost limits, a step log, an approval queue for writes and money, and a few eval cases for important flows. Say this usually fits a small team and can live in one codebase.

#### H3: Mức 3: một platform dùng chung cho nhiều agent

Many agents or teams repeat the same needs. IBM describes that as organizations deploy more agents they increasingly need centralized ways to manage them, and many adopt an agent control plane that connects orchestration, governance and monitoring (S10). Do not attribute registry, secrets, quota or rollback to IBM. Gloss once `control plane (lớp điều khiển nền tảng)`.

- `<!-- VISUAL_SLOT: three-levels -->` at the end of the H2 after the three H3s.
- Principle: standardize what repeats; do not abstract what does not exist yet.
- Joint: many readers will not build; they will try a ready-made agent product. What to ask?

### H2: Nếu dùng một nền tảng agent có sẵn, nên hỏi những gì?

- Answer first: ask whether the product covers the six things, in plain words; do not choose by feature lists or brand.
- 6 numbered questions a non-tech buyer can ask a vendor or read in docs: giới hạn quyền từng tool; có bước duyệt cho hành động tiền bạc/khó hoàn tác không; tiếp tục được sau lỗi mà không làm trùng không; có xem lại từng bước agent đã làm không; có đặt trần chi phí và số bước không; có cách chạy thử bộ tình huống trước khi đổi lời dặn không.
- Say a product that cannot answer these is at best a prompt with a nice interface. Neutral tone, no brand names, no pitch.
- Joint: some beliefs keep people from asking these questions.

### H2: Những hiểu lầm hay gặp

- Answer first in one sentence, then a table with header `| Bạn có thể đọc thấy | Thực tế |`, four rows, each "Thực tế" cell with its source link:
  1. "AI Agent tự học liên tục, càng dùng càng giỏi" → Mỗi lần gọi model là độc lập; agent chỉ "nhớ" khi hệ thống lưu và gửi lại thông tin; cải thiện là việc con người làm quanh model (S13).
  2. "Agent tự quyết, không cần con người" → OpenAI khuyên có người can thiệp với hành động rủi ro cao như duyệt khoản hoàn lớn (S2).
  3. "Prompt càng chặt, agent càng an toàn" → OWASP: kiểm soát quyền không được giao cho LLM qua system prompt (S12a).
  4. "Platform là một phần mềm chọn từ danh sách top 10" → Platform là tập năng lực; Anthropic lưu ý nhiều pattern làm được bằng vài dòng code và framework có thể thêm lớp trừu tượng (S1).
- Do not name or link competitor pages.

### H2: Câu hỏi thường gặp

- Bridge sentence.
- H3s (short answers, 50–100 words each):
  - `Prompt engineering còn quan trọng không khi đã có platform?` Yes; platform cannot fix a vague instruction. Gloss once `prompt engineering (kỹ thuật tối ưu câu lệnh gửi vào model)`.
  - `Dùng một framework agent là đã có platform chưa?` Not necessarily; compare the six capabilities, not labels.
  - `Có nên bắt đầu bằng nhiều agent không?` Usually no; OpenAI recommends maximizing a single agent first (S2). Link L7 (multi-agent).
  - `Agent chỉ đọc dữ liệu có cần platform không?` Less; risk of the action decides; still needs limits and a log if it runs many steps.

### H2: Kết luận: bắt đầu từ bước rủi ro nhất

- Close the TOFU job: one exercise the reader can do in an hour: write down the real steps of the agent (or planned agent), mark every step that writes data, moves money, or can be interrupted, and for each ask "nếu bước này sai, mình biết bằng cách nào?". The first step without an answer is where to add one piece (a lock, an approval, a log), then stop.
- One sentence tying back to the shoe shop.
- End with a CTA inviting the reader to read 1–2 live posts: L3 (Harness Engineering) and L2 (Agent Loop), woven into sentences that say what each answers next. No link to the category page. No brand CTA.

## Evidence map (verified 2026-09-27; use links beside the claims, anchors are Vietnamese words in the sentence, no "Theo X." sentence just to host a link)

- S1 Anthropic, Building effective agents: https://www.anthropic.com/engineering/building-effective-agents
  - "Workflows are systems where LLMs and tools are orchestrated through predefined code paths." "Agents … are systems where LLMs dynamically direct their own processes and tool usage."
  - "finding the simplest solution possible, and only increasing complexity when needed. This might mean not building agentic systems at all."
  - "Agentic systems often trade latency and cost for better task performance."
  - "it's also common to include stopping conditions (such as a maximum number of iterations) to maintain control."
  - Many patterns "can be implemented in a few lines of code"; frameworks "often create extra layers of abstraction".
- S2 OpenAI, A practical guide to building agents: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/
  - Three core components: model, tools, instructions.
  - Run loop until exit condition: tool calls, structured output, errors, or a maximum number of turns.
  - "maximize a single agent's capabilities first."
  - Guardrails as layered defense, coupled with authentication and authorization, strict access controls, standard software security.
  - Human intervention triggers: exceeding failure thresholds; high-risk actions, e.g. canceling user orders, authorizing large refunds, making payments.
  - Rate tool risk by read-only vs write access, reversibility, required account permissions, financial impact.
- S3 Microsoft, AI agent orchestration patterns: https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns
  - Ladder: direct model call → single agent with tools → multi-agent orchestration. "Use the lowest level of complexity that reliably meets your requirements." "If prompt engineering can solve the problem, you don't need an agent."
  - "To guard against infinite tool-call loops, set iteration limits."
- S4 Cloudflare Agents, Harnesses: https://developers.cloudflare.com/agents/harnesses/
  - Harness: model calls, prompt construction, tool selection, memory strategy. Runtime: state, sessions, routing, scheduling, durable execution, observability. Cloudflare's own layering.
- S5 AWS Prescriptive Guidance, agents layer: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/agents-layer.html
  - Permission boundaries for agent actions and tool access, audit trails, circuit breakers for abnormal behavior patterns.
- S6 LangGraph checkpointers: https://docs.langchain.com/oss/javascript/langgraph/checkpointers
  - Snapshot of state at each step; restart from the last successful step; human-in-the-loop requires resuming after a person updates state.
- S8 Google Cloud, core concepts of AI agents: https://cloud.google.com/resources/core-concepts-ai-agents
  - Production-grade runtime requires security and control (identity of users and agents, policies, tool registries), reliability and observability (step-by-step execution traces), simulations and evaluations before and after deploying.
- S9 Databricks MLflow core concepts: https://docs.databricks.com/aws/en/mlflow3/genai/concepts/core-concepts
  - "The same scorer works in offline evaluation and in live production monitoring." Production monitoring is Beta.
- S10 IBM, AI agent management: https://www.ibm.com/think/topics/ai-agent-management
  - Organizations "increasingly need centralized ways to manage" agents; "many are adopting agent control planes" that connect orchestration, governance and monitoring.
- S11 Stripe, idempotent requests: https://docs.stripe.com/api/idempotent_requests
  - Idempotency key lets you safely repeat a request after a connection error without performing the operation twice.
- S12a OWASP LLM07:2025: https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/
  - "Critical controls such as privilege separation, authorization bounds checks, and similar must not be delegated to the LLM, either through the system prompt or otherwise."
- S12b OWASP LLM06:2025: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
  - "Implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not."
- S13 OpenAI, Conversation state: https://developers.openai.com/api/docs/guides/conversation-state
  - "each text generation request is independent and stateless".

Do not add any fact, number, statistic, product, law, or quote that is not in this map. No cost multipliers, no market statistics, no Vietnamese legal references.

## Allowed internal links (live; link each once at the point listed)

- L1 `/ai/ai-agent-khac-chatbot-o-diem-nao` — AI Agent khác Chatbot ở điểm nào?
- L2 `/ai/agent-loop-la-gi` — Agent Loop là gì?
- L3 `/ai/harness-engineering-la-gi` — Harness Engineering là gì?
- L4 `/ai/memory-trong-ai-agent-context-window` — Memory trong AI Agent
- L5 `/ai/rag-co-du-cho-ai-agent` — RAG có đủ cho AI Agent không? (optional, only if it fits the memory H3 naturally)
- L6 `/ai/security-cho-ai-agent` — Security cho AI Agent
- L7 `/ai/multi-agent-orchestration-la-gi` — Multi-Agent Orchestration là gì?

Weave each link into the sentence that raises the reader's next question; never park it in parentheses. L2 and L3 may appear a second time only in the closing CTA.

## Terminology contract

- Keep in English as working terms: AI Agent, agent, model, prompt, tool, workflow, platform, runtime, state, checkpoint, trace, eval, token, framework.
- Gloss once on first use, then bare: `harness (lớp điều khiển hành vi agent)`, `idempotency (chạy lại không tạo thêm một hành động)`, `guardrail (hàng rào an toàn)`, `human-in-the-loop (có người duyệt trong vòng lặp)` if used, `observability (khả năng quan sát hệ thống)` if used, `memory (bộ nhớ)`, `control plane (lớp điều khiển nền tảng)`, `prompt engineering (kỹ thuật tối ưu câu lệnh gửi vào model)`.
- Expand once if used: `LLM (Large Language Model)`, `API (Application Programming Interface)`. Avoid other abbreviations (no MCP, RAG, SaaS, SDK) unless unavoidable; if used, expand once.
- Never write: đặc vụ, đại lý, mô hình (for model), lời nhắc, dàn nhạc, nhạc trưởng, mã thông báo.
- Prefer plain Vietnamese over English jargon when a plain phrase exists (nhật ký từng bước, chỗ ghi nhớ tiến độ, giới hạn). Every English term above appears only where the reader needs it.

## Vietnamese style and punctuation

- Short paragraphs (2–4 sentences), finished thoughts, smooth transitions. Prefer 12–22 word sentences.
- No em dash or en dash as prose punctuation; no spaced hyphen as a dash. Use commas, periods, colons.
- Avoid ", và" and ", thì" stacking; drop the comma or split the sentence.
- Semicolons rarely. No ellipsis rhythm, no decorative quotes, no exclamation marks.
- Unordered lists use `-`; numbered use `1.`. List items start with a capital letter.
- No absolute claims ("an toàn tuyệt đối", "chặn hoàn toàn").

## Visual slots

Keep the five HTML comments exactly where specified:
`hero-prompt-vs-platform`, `prompt-workflow-agent`, `six-failures`, `refund-with-platform`, `three-levels`.
Do not write image Markdown, alt text, captions, or prompts.

## Final self-check before returning

- Only article Markdown returned; `draft: true`; exact title.
- One callout, Q&A form; sapo 2–3 paragraphs ending with an invitation; hero slot before the first H2.
- No first-hand claims; example stated as hypothetical.
- mình/bạn throughout; humor only outside the callout.
- Exactly one metaphor pair plus a scope sentence.
- Every material fact has its source link beside it; no facts outside the evidence map.
- FAQ before the last H2; last H2 starts with `Kết luận`.
- Five visual-slot comments present.
- 2,200–2,600 words.

## Editorial rules packet (core + site, stage draft)

## Editorial rules: draft (funnel=TOFU, format=la-gi, firstHand=khong)
Layers: core + site

### Hard: never break
- `answer-owns-section` [MAJOR]: Map each material reader question to exactly one owning section, give the direct answer or decision rule near that section's start, then the evidence, nuance, examples, and exceptions, and do not manufacture questions to repeat keywords or pad the page; make a useful answer understandable in isolation where practical, without turning the article into disconnected snippet bait.
- `audience-voice-funnel-drift` [MAJOR]: Audience, voice, and funnel must be the recorded ones; drift that teaches a different person, changes the stage the page serves, or switches to a second persona is MAJOR, and register problems — cold corporate tone, jargon-only passages for a non-tech audience, a hard pitch on a TOFU page, employee theater, invented experience, client-volume claims, inspirational filler, an upgraded role, an omitted disclosure — are findings at the severity of their reader impact.
- `clarity-no-dangling-thought` [MAJOR]: Make every passage state what, how, and why it matters at the confirmed audience depth — an ambiguous `nó`, a cut cause such as `chưa đủ` without saying enough at what, or an invitation with no object fails; this applies to the callout, sapo, H2/H3 prose, bridges, tables, lists, FAQ, close, captions, and alt text.
  - Tránh: nó
  - Tránh: chưa đủ
- `clarity-retell-and-picture` [MAJOR]: Retell test: the reader must retell the main causal chain in 3–5 steps — write those steps as evidence and, when they cannot be written from the article alone, name the paragraph where the chain breaks. Picture test: every hard concept gets one concrete scene or comparison, with the literal meaning before any analogy, no analogy replacing the truth, no childish voice or cartoon substitute for the mechanism, and every concept without a picture named.
- `definitions-stable` [MAJOR]: Pick one working term per concept, define important entities and specialist terms on first use, and keep definitions stable throughout the article: after first use repeat only the working term, do not re-gloss every occurrence, do not mix forms (`model` then `mô hình` then `model`), do not switch bucket mid-article unless a later section defines a different concept, and check that every conclusion follows from the stated evidence.
- `last-h2-closes-funnel-job` [MAJOR]: The last H2 closes the funnel job (TOFU what to take away, MOFU which criterion, BOFU what to decide) and closes the article's job inside that H2; a FAQ section, when used, comes before that close, a FAQ H2 left in that slot is MAJOR because the close is missing, and a next action buried in a prior H2 counts the same.
- `draft-model-writes-from-packet-only` [MAJOR]: The draft model writes from the packet only and does not browse for facts; if the named draft model is unavailable on this host, stop, say what the host can run, and ask — never silently swap models.
- `review-criteria-and-eeat` [BLOCKER]: Map Experience (only genuine supplied material; mark the gap otherwise), Expertise (concepts, methods, caveats, current sources at the promised depth), Authoritativeness (accurate byline, primary citations, no unsupported authority claims), and Trust (sourcing, dates, limitations, uncertainty, conflicts, disclosures) — Trust controls. An article that recommends or ranks products states its criteria, trade-offs, and evidence method; a 'best' or 'tested' claim needs genuine first-hand evidence, and a desk-researched comparison that implies testing is a BLOCKER.
- `faq-section` [MAJOR]: Use a FAQ section (heading from the site contract; `## Câu hỏi thường gặp` when it names none) by default on a "là gì" / terminology / TOFU explainer when genuine leftover questions remain, with H3s as the questions, the H2 bridge, and the section before the close. Add no FAQ quota and no FAQ schema, do not require a FAQ on every genre, and check that the framework, checklist, FAQ, and close agree with the body — the FAQ answers leftover genuine questions rather than repeating keywords or restating the lead-answer callout.
- `claim-passages-accurate` [MAJOR]: Write claim-sized passages that carry the subject, scope, conditions, date, version, and qualifiers a reader needs for the statement to stay accurate when read on its own — and the same meaning wherever the number reappears (title, callout, table, FAQ) — and keep sourced fact, analysis, opinion, and estimate visibly distinct, disclosing what the article does not establish; verify author identity, first-hand evidence, limitations, and uncertainty stay clear so extraction cannot materially misrepresent the author.
- `retrieval-fit-and-text-exposure` [MAJOR]: Cover the actual search intent and its material subquestions with clear topic focus, consistent entities, natural terminology, useful internal links, and current dates and versions without artificial freshness, and expose the important information as text rather than only inside images or script-rendered widgets, with precise claim-sized passages and authoritative sources beside consequential claims.
- `identity-authority-and-product-conflation` [BLOCKER]: Verify byline, author/About information, and source suitability without overstating credentials or consensus, and audit recorded roles against the current site identity file; missing a required disclosure, upgrading a recorded role, importing another site's biography, using insider insight while sounding unaffiliated, attributing one recorded product's features or security claims to another, or inventing capabilities the file forbids is a finding. State who is responsible, how the evidence was produced when it matters, and why the page exists for the reader.
- `identity-exact-and-responsible-byline` [BLOCKER]: Represent identity, roles, relationships, and disclosures exactly as recorded — never upgrade, omit, invent, or paste a profile block, and never invent an employer, boss, or company the file does not record. The byline is the responsible human from the identity file, never an AI model, and a brand invite in the sapo is valid only when the file records that brand as the speaker.
- `opening-callout-and-h1` [BLOCKER]: Use exactly one H1. After frontmatter the body opens with exactly two things — the callout, then the sapo — and nothing else: the first body element is the lead-answer callout (label from the site contract; `> **Trả lời nhanh:**` when it names none) with 2–4 sentences giving a straight answer to the primary intent, or one defining sentence plus at most 4 one-line question → answer bullets when the SERP shows ≥3 must-answer sub-intents — no humor, no greeting, no heading, because a heading would enter the table of contents, and never a second callout later.
- `reader-first-non-commodity` [MAJOR]: Aim for non-commodity content — analysis, criteria, examples, or experience beyond what a summary of the top results or a generic model answer would say; a page that only rewrites its sources fails even when every claim is sourced. Protect reader usefulness, correctness, originality, and voice before optimizing for extraction and drop an answer block where it damages comprehension or voice: treat AEO and GEO as applicability decisions, never as a recipe, because the human success condition outranks an extraction-friendly format.
- `sources-near-consequential-claims` [MAJOR]: Attach primary or authoritative sources next to the consequential claims they support, and send external links to primary sources, official documentation, or original research; never link to a competitor merely because it ranked.
- `h2-chain-and-joints` [MAJOR]: Make the first H2 the first real section question, make each H2 answer a distinct reader question, and make each later one the next question the previous answer raises; record each H2 joint as one line (previous answer → this question), two H2s that could swap order without changing the argument fail whatever the outline said, and a glossary H2 dropped between two questions is the same failure.
- `title-meta-name-topic` [BLOCKER]: Title and meta description name the topic plainly in Vietnamese, and the rendered `<title>`, the visible H1, and `og:title` state the same promise; a punchline-only title that hides the topic, an exaggerated or shocking title, or one promising more than the body delivers is MAJOR. The article must deliver that promise and the confirmed reader outcome (know, decide, execute, troubleshoot, navigate, transact): every major section serves it or a necessary secondary intent, non-goals stay unexpanded, and the page is still useful to a reader who arrived directly.
- `limits-and-alternatives` [MAJOR]: Check that meaningful alternatives, exceptions, limitations, and trade-offs are present and visible where they affect a decision, and that the article does not advocate minimal scope while silently making every layer mandatory.
- `never-invent-experience-or-data` [BLOCKER]: Never invent or manufacture experience, quotes, tests, screenshots, outcomes, data, benchmarks, entities, or the author's opinions — including implying the draft model supplied first-hand experience, or adding unsupported material to influence an engine; inventing experience is a Trust failure.
- `never-promise-answers-that-do-not-exist` [BLOCKER]: Never promise an answer that does not exist yet (an unconfirmed release date, price, feature, or policy): say it is unconfirmed and give only what is known; a claim that answers a question with no confirmed answer is a Trust finding.
- `no-ai-visibility-promises-or-artifacts` [MAJOR]: Never promise a featured snippet, an AI citation, ranking, traffic, or a stable effect across engines, and never promise such outcomes in an audit output: AEO and GEO are working labels, not conformance standards, so state them as hypotheses to measure, not outcomes to expect. Do not create `llms.txt`, an "AI schema", `FAQPage` schema, an AI text file, content chunking, or any other machine-readable artifact solely because it is marketed as required for AI visibility, and never add FAQ, schema, citations, statistics, or repeated entities only to imitate an engine.
- `ymyl-claims-qualified-with-sources` [MAJOR]: Mark the topic YMYL when a wrong answer could materially affect the reader's money, health, safety, or legal position; once the owner confirms a qualifiable topic, continue with primary or authoritative sources beside every consequential claim, keep the recorded manner, show visible conditions and limits, quiet the humor, and never promise outcomes — qualify high-impact claims instead of stating them flatly.

### Owner taste: apply by default
- `callout-no-unexplained-concepts` [MINOR]: Trả lời nhanh answers in words the reader already has; do not introduce a structure or count the reader has not met yet (for example 'trong một kết nối có 3 vai') and do not let it run long.
  - Tránh: trong một kết nối có 3 vai
- `callout-qa-form` [MINOR]: When the SERP shows three or more must-answer sub-intents (for a tool: what it is, is it free, is it open source, do I need code), write Trả lời nhanh as one defining sentence plus at most four one-line question → answer bullets inside the callout, instead of cramming them into 2–4 sentences or pushing them into the sapo.
  - Nên: > **Trả lời nhanh:** n8n là nền tảng tự động hóa workflow…
> - **Có miễn phí không?** Bản tự host miễn phí; Cloud chỉ có dùng thử 14 ngày.
  - Tránh: Đặt danh sách 'Nếu bạn chỉ có một phút…' trong sapo, sau callout.
- `name-the-referent` [MINOR]: Name exactly which role, part, or option you mean; do not leave the reader to guess 'vai nào', 'bên nào', 'cái đó'.
- `close-heading-ket-luan` [MINOR]: Name the last H2 'Kết luận' or 'Tạm kết' (a short suffix after a colon is fine).
- `no-access-date-prose` [MINOR]: Do not write access-date notes or 'lưu ý minh bạch' paragraphs in the prose. When a price, version, or count needs a date, put the date once where the number lives: a table caption, the section heading, or the sentence stating the number.
  - Nên: ## n8n có miễn phí không? Bảng giá tính đến 26/09/2026
  - Tránh: _Lưu ý minh bạch: số liệu … được mình đối chiếu … vào ngày 26/09/2026._
  - Tránh: (đọc ngày 25/09/2026)
- `cta-only-related` [MINOR]: Point the reader to another post only when it answers the question this article leaves; never close with a link to an unrelated post.
- `example-needs-lead-in` [MINOR]: Introduce an illustration with a sentence that ties it to the point just made (for example 'Theo ví dụ trên, giả sử…'); never drop a 'Minh họa…' scene abruptly, and use one only when it clarifies something the text cannot.
  - Nên: Theo ví dụ trên, giả sử…
  - Tránh: Minh họa một buổi sáng của một shop quần áo online (đặt ngay, không câu dẫn)
- `sapo-no-example-drift` [MINOR]: Keep the sapo on why the reader needs this now and what the article settles. Do not open with a long scene, a personal musing, or a worked example; start any running example in the first mechanism section, with a lead-in sentence.
  - Tránh: Lần đầu mình nghe tên n8n, câu hỏi đầu tiên không phải… (rồi kéo dài sang ví dụ)
- `keep-common-english` [MINOR]: Keep English words Vietnamese readers already use as-is (local, internet, webhook, workflow); do not force a Vietnamese rendering. Check new terms with `node $BW/scripts/terminology.mjs search`.
- `digits-for-numbers` [MINOR]: Write counts as digits in running prose ('3 vai', '4 câu hỏi'), not spelled out.
- `no-stock-transitions` [MINOR]: Do not bridge sections with stock recap lines that only announce progress; let the next section's first sentence carry the transition.
  - Tránh: Mục tiêu của chuẩn đã rõ. Ba vai đã rõ.

### Defaults: deviate only with a stated reason
- `no-padding-no-ai-chunking` [MINOR]: Do not pad to a word count or chop the article into small chunks for AI systems: Google states there is no required writing style, ideal page length, or content chunking for its AI features, and no need to capture every long-tail variant — the main long-term lever it names is unique, non-commodity, people-first content.
- `close-no-buried-action-or-bare-cta` [MINOR]: Do not bury the next action inside an earlier section and do not end on a brand CTA without a confirmed commercial goal; without one, BOFU still means helping the reader decide, not a lead-gen CTA.
- `draft-away-from-old-posts`: Let the draft model write from the packet in a working directory outside the repository, so it cannot copy the shape of older posts; give it only the brief, research, fact sheet, allowed internal links (URL + title), and the rules packet.
- `first-hand-default-khong` [MINOR]: Default first-hand experience to `không`: write from sources and analysis. The missing-evidence marker is a private drafting aid — keep it in the draft and in notes, and in the article cut or rewrite the sentence that would need first-hand material, so no marker, placeholder, or "chưa có trải nghiệm" note ever reaches the reader.
- `misconception-table`: When research finds verified misconceptions repeated across the top pages, consider one table 'Bạn có thể đọc thấy → Thực tế' with a source per row; it adds information without naming competitors.
- `remove-ai-cliches-and-keyword-stuffing` [MINOR]: Remove AI clichés, repetitive summaries, inflated adjectives, fake certainty, and keyword stuffing.
- `sapo-default-and-jobs` [MINOR]: Default the sapo to 2–3 paragraphs after the callout and before the first H2, carrying why the reader needs this now and what the article settles (hợp đồng đi tiếp), plus giá của sự nhầm when it earns its place. Keep it orientation, not a table of contents or a second summary of the callout, and keep out restated answers, audience announcements, and heading-list previews.
- `sapo-picture-beat-optional` [MINOR]: A hình dung beat in the sapo is optional — one short paragraph at most, only when the concept cannot be pictured otherwise (a contrast, a visible failure, or a question you actually asked reading the docs) — never a metaphor by default, never a long scene, personal musing, or worked example, and never a door that adds nothing beyond the callout; label a hypothetical beat (`ví dụ`, `minh họa`) with a visualize sentence so it reads as illustration, not lived experience.
- `sapo-trust-italic-optional-no-disclaimer` [MINOR]: Trust italic under the sapo is optional and stays one line; never turn it into an access-date note or a "lưu ý minh bạch" paragraph (put a needed date once where the number lives — a table caption, the section heading, or the sentence stating the number), and with no first-hand material do not add a public-docs disclaimer.
- `h2-h3-bridge` [MINOR]: By default an H2 with H3s opens with a 2–3 sentence bridge naming the grouping criterion, then the first H3, and each H3 belongs to that group rather than restating the parent; keep the bridge to orienting the group — it does not answer the first H3 or reuse the sapo invitation — and skip it with a stated reason when the heading already makes the grouping obvious. Open an H2 without H3s with a direct answer, and treat a jump from the H2 to the first H3 with no prose, or a heading that names a step then stops, as a finding when it blocks the section's job.
- `title-and-meta-defaults` [MINOR]: Keep the title descriptive and specific to this page, neither exaggerated nor shocking, with no boilerplate, no keyword repetition, and no promise the body does not keep; humor is allowed only if a scanning reader still knows the promise. Make the meta description a unique, factual summary of this article, not a keyword list. Treat a title of at most 120 characters and a description of at most 160 as project caps, not Google limits, and never present them as Google guidance.
- `voice-and-depth` [MINOR]: Write for an adult-beginner Vietnamese reader who reads easily, can picture the article, and can retell it, in the recorded manner: spoken Vietnamese, explain like a friend, humor welcome when it makes the point stick, with no slogans and no hype. Write at the confirmed audience depth — beginner glosses specialist terms on first use and prefers a concrete situation, practitioner keeps working terms and glosses only the unfamiliar, decision-maker gets criteria and trade-offs before mechanism — and abbreviations still expand their English meaning once.

### Lint: tools check these; fix before audit
- `link-once-per-destination` [MINOR]: Link each destination at its first useful mention, and again only where a distant section makes a new claim that the same page supports; do not relink the same URL in every paragraph (pricing, repo, license pages are the usual repeats). Google neither penalizes many editorial links nor rewards them, so this is for the reader: dense repeated links read as noise and hide the links that matter.
- `fix-mechanical-lint-before-audit`: Fix the mechanical lint warnings before audit — punctuation, list markers, glossary form, heading order, paragraph length — using the analyzer and terminology tools; treat Vietnamese punctuation marks as lint rules, not taste.
- `language-scope` [MINOR]: Apply the punctuation and terminology rules to Vietnamese article body, title, description, headings, captions, alt text, and list-item wording; do not rewrite English agent instructions, code fences, commands, file paths, or official product strings.
- `punctuation-density` [MAJOR]: Treat mark density as part of the voice: one legitimate range or linked name in a section is normal, but repeated dash-pauses or repeated short quoted labels are a defect even when each mark is defensible alone.
- `punctuation-vietnamese-basics` [MINOR]: Never write an em dash (—) in Vietnamese prose: rewrite instead — a new sentence when Y is a new claim, dấu hai chấm when Y explains or enumerates X, dấu phẩy for a light appositive, dấu ngoặc đơn for a gloss, dấu chấm phẩy for two parallel clauses. Pick one side of a joint: never `, thì`, `, và`, or `. Và`. Write a series as `A, B và C` with no comma before `và`, and `Khi X thì Y` with no comma between clauses. Start every list item with Markdown `- ` and capitalize its first letter, never typographic or mixed markers, and a bold label takes dấu hai chấm, not a dash.
  - Tránh: X — Y
- `term-lookup-lexicon` [MINOR]: Never grow term lists inside a skill. Look up decided terms with `node $BW/scripts/terminology.mjs search <term>` (or `packet`, or `check <article.md>`); the decided terms live in `the terminology lexicon`. Pass only the lookup result (hits plus unmatched) into the writing packet, and never hand-write a parallel glossary.
- `terminology-working-terms` [MINOR]: Assign every specialist concept to one of three buckets, using the lexicon's recorded bucket when it has the term: (1) English as the working term when a Vietnamese equivalent would be generic, misleading, or unused here — never a false friend in parentheses; explain the job in a short clause; (2) English plus a one-time Vietnamese gloss in dấu ngoặc đơn on first mention when the audience may not know it, then only English; (3) Vietnamese when a clear, common equivalent exists. Never invent a Vietnamese calque of an expansion or translate a keep-English term into an unused or misleading one.

## Terminology map (core lexicon + site terms)

Keep English (do not translate):
- agent. Do not write đặc vụ, đại lý. Beginner: agent, tức chương trình tự gọi tool và lặp bước để hoàn thành một việc
- prompt. Do not write lời nhắc.
- runtime.
- workflow.
- tool.
- state.
- checkpoint.
- tracing.
- eval. Beginner: eval, tức đo chất lượng agent theo phiên bản và tập tình huống
- orchestration. Do not write dàn nhạc. Beginner: orchestration, tức lớp điều khiển bước, tool, retry và điểm dừng
- API. First use: API (Application Programming Interface). Then only API.
- LLM. First use: LLM (Large Language Model). Then only LLM. Do not write mô hình ngôn ngữ lớn. Beginner: LLM, tức model ngôn ngữ lớn

Keep English, gloss once:
- platform-as-a-product (đối xử platform như một sản phẩm cho developer nội bộ). Then only platform-as-a-product.
- harness (lớp điều khiển hành vi agent). Then only harness.
- idempotency (chạy lại không tạo thêm một hành động). Then only idempotency.
- guardrail (hàng rào an toàn). Then only guardrail.
- human-in-the-loop (có người duyệt trong vòng lặp). Then only human-in-the-loop.
- observability (khả năng quan sát hệ thống). Then only observability.
- memory (bộ nhớ). Then only memory.

Vietnamese working term:
- (none)

Unmatched (classify with `node $BW/scripts/editorial.mjs search terminology bucket`, then add to the lexicon):
- (none)
