# Writing packet: Agent Loop là gì?

## Assignment

Write the complete publication-format Vietnamese Markdown draft for NguyenNLT.
Return only the article, beginning with valid YAML frontmatter. Do not add a
preface, explanation, research notes, or code fences around the whole article.

- Article path: `src/content/blog/ai/2026-08-19-agent-loop-la-gi-vong-doi-ai-agent.md`
- Audience: Vietnamese developers, technical product builders, and technically
  curious readers who know what an LLM is but have not implemented a production
  agent loop.
- Primary intent: learn how an agent loop actually runs from goal intake to a
  terminal state.
- Secondary intent: understand the minimum controls needed to implement and
  debug one safely.
- Funnel: awareness to early consideration.
- Target depth: 2,400–3,200 Vietnamese words, but usefulness outranks length.
- Topic risk: non-YMYL technical education. Safety still matters because tools
  can cause real side effects.
- Differentiator: explain one complete production run, not only the familiar
  Plan–Act–Observe diagram. Separate model decisions from harness/runtime
  execution. Include stop, retry, checkpoint, approval, and trace design.
- Known first-hand evidence: none supplied for this article. Do not claim that
  Nguyên NLT built, shipped, tested, or observed a system unless the repository
  evidence below directly supports a neutral reference. Do not fabricate a
  personal anecdote. No `[CẦN NGUYÊN NLT BỔ SUNG]` marker is needed unless you
  decide to make a claim that truly requires first-hand evidence; prefer a
  neutral evidence-based explanation instead.

## Required frontmatter

```yaml
---
title: 'Agent Loop là gì? Giải phẫu vòng đời của một AI Agent chạy thật'
description: 'Hiểu Agent Loop từ lúc nhận mục tiêu, gọi model và tool đến khi dừng, phục hồi lỗi và ghi trace trong một AI Agent chạy thật.'
pubDatetime: 2026-08-19T07:38:10.000Z
category: AI
tags: [ai-agent, agent-loop, react, tool-calling, ai-engineering]
draft: true
featured: false
author: nguyennlt
lang: vi
---
```

Do not add unsupported frontmatter fields. Keep `draft: true`.

## Editorial style

- Write natural, direct Vietnamese in the existing NguyenNLT voice: technical,
  practical, friendly, low-hype.
- Lead with a concise definition and practical payoff.
- Define specialist terms on first use. Use English technical names in
  parentheses when useful, not for decoration.
- Use concise paragraphs, descriptive headings, concrete mechanics, and one
  coherent example.
- Do not mimic the sequence or wording of competitor pages.
- Avoid generic motivation, keyword stuffing, fake certainty, and repetitive
  summaries.
- Keep important claims in text, not only in a visual.
- Do not reveal or invent private chain-of-thought. Explain observable control
  flow, model outputs, tool calls, state, and trace events instead.
- Paraphrase sources. Place links close to the claims they support.

## AEO/GEO decision

- AEO applicability: HIGH. This is a definition/explanation query. Each material
  question must have one owning section and a direct, qualified answer near the
  beginning of that section.
- GEO applicability: HIGH. This is evidence-led technical content that a
  generative system may retrieve and cite. Use consistent entities, precise
  claim-sized passages, visible qualifiers, and primary/authoritative links.
- Human outcome after discovery: reader can sketch or review a bounded agent
  loop, identify which layer owns each action, and recognize unsafe termination
  or recovery behavior.
- Do not claim ranking, featured snippets, AI citations, or compliance with a
  universal AEO/GEO standard. Do not add FAQ solely for extraction.

## Approved outline

### Opening (no heading)

Answer “Agent Loop là gì?” in 2–3 sentences. Establish that the model proposes
the next action while harness/runtime code validates, executes, records, and
decides whether the run may continue. Contrast a one-shot LLM call with a
multi-step run.

### H2: Agent Loop là gì?

Give a compact formal definition. Define `run`, `turn/step`, `trajectory`,
`tool call`, `observation`, and `terminal state` only as needed. Explain the
relationship to ReAct without saying every modern loop literally exposes
reasoning traces.

### H2: Một vòng đời Agent chạy thật gồm những pha nào?

Give the direct six-phase answer, then explain each phase as H3:

1. Nhận goal và tạo run state.
2. Lắp context cho lượt hiện tại.
3. Gọi model để chọn next action.
4. Validate và thực thi tool/handoff/approval.
5. Chuẩn hóa observation, cập nhật state và checkpoint.
6. Kiểm tra terminal conditions, budgets, policy, then repeat or stop.

Make clear that “Plan → Act → Observe” is a useful abstraction, while the
production lifecycle adds state assembly, validation, budgets, and termination.

Place the lifecycle diagram after the six-phase summary. Article Markdown will
eventually reference:

```markdown
![Sáu pha của một Agent Loop từ mục tiêu đến trạng thái kết thúc](/images/blog/agent-loop-la-gi-vong-doi-ai-agent/agent-loop-lifecycle.svg)

_Model chỉ đề xuất bước tiếp theo; harness/runtime kiểm soát tool, state, policy và điều kiện dừng của toàn bộ run._
```

### H2: Theo dõi một run qua ví dụ xử lý đơn hoàn tiền

Use a hypothetical, clearly labelled example. The goal is “kiểm tra một yêu cầu
hoàn tiền và chuẩn bị hành động phù hợp,” not an assertion about a real company.
Show a compact trajectory table with columns such as step, model decision,
harness action/observation, run state. Include a read tool, a policy lookup, an
approval interrupt before a write/financial action, and a final terminal state.
Do not invent external performance or outcome data.

### H2: Agent Loop tối thiểu trông như thế nào trong code?

Provide vendor-neutral pseudocode, approximately 20–35 lines. It should include:
initial state, context assembly, model call, final-output path, tool-call
validation, risk/approval branch, execution, normalized observation, checkpoint,
budgets, and a bounded terminal error. Explain what the model owns and what the
harness owns. Do not imply the sample is production-ready.

### H2: Agent dừng khi nào?

Answer with explicit terminal categories: successful final output/goal reached,
approval/user input required (paused rather than completed), policy/guardrail,
max turns/token/time/cost budget, external cancel, unrecoverable tool/model
error, handoff if treated as a change of active agent rather than run end. Make
the distinction between successful, paused, cancelled, and failed states.

### H2: Retry, recovery và checkpoint nằm ở đâu trong loop?

Explain transient vs business/semantic failures, bounded retry/backoff,
idempotency for side effects, context compaction/observation shaping, checkpoint
before/after risky actions, and resumption. Do not prescribe exact retry counts
without use-case evidence.

### H2: Những lỗi thường gặp khi Agent Loop chạy thật

Cover: infinite/repetitive loops, context pollution or overflow, invalid tool
arguments, duplicate side effects, false completion, weak observations,
premature stop, runaway cost/latency, and unsafe autonomous writes. Map each
failure to an owning control rather than merely listing problems.

### H2: Muốn debug Agent Loop, cần ghi lại điều gì?

Explain trajectory/trace at the level of observable system data: run/step ID,
model and prompt/instruction version, tool names and validated arguments with
secret/PII redaction, observations/errors, state transitions, approval events,
latency/token/cost, terminal reason. Mention that logging hidden chain-of-thought
is neither required nor an appropriate design dependency; structured decisions
and external actions are the useful audit surface.

### H2: Khi nào không nên dùng Agent Loop?

Use explicit criteria. Prefer one model call or a deterministic workflow when
the path is known, rules are exact, side effects must be fully predictable, or
the cost/latency of iteration has no compensating value. Link the distinction to
Anthropic and the existing internal platform article.

### H2: Checklist thiết kế một Agent Loop có giới hạn

Give a short implementation/review checklist that is genuinely useful. End with
a next action: draw the state machine and terminal conditions before selecting a
framework. Do not add a generic conclusion that repeats the article.

## Verified claim-to-source map

Use these primary or authoritative sources for factual claims. Do not cite a
competitor merely because it ranked.

1. OpenAI practical guide:
   https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/
   - A run is commonly implemented as a loop until an exit condition.
   - Common conditions include output, tool calls, errors, or maximum turns.
   - A single agent can execute workflows by adding tools incrementally.

2. OpenAI Agents SDK JavaScript, Running Agents:
   https://openai.github.io/openai-agents-js/guides/running-agents/
   - Runner calls the current model, inspects final output/handoff/tool calls,
     appends tool results, and repeats.
   - `maxTurns` is a safety limit and the current documented default is 10.
     Avoid quoting the default unless the qualifier “in the current JS SDK docs”
     is useful; the article should focus on the general need for a bound.
   - Handoff may switch active agent while preserving accumulated history.

3. ReAct paper:
   https://arxiv.org/abs/2210.03629
   Google Research explanation:
   https://research.google/blog/react-synergizing-reasoning-and-acting-in-language-models/
   - ReAct interleaves reasoning traces and task-specific actions.
   - Actions obtain observations from external environments; those observations
     inform later reasoning and action-plan adjustments.
   - Do not overgeneralize ReAct into a requirement to expose hidden reasoning.

4. Anthropic, Building Effective Agents:
   https://www.anthropic.com/engineering/building-effective-agents
   - Workflows follow predefined code paths; agents dynamically direct their
     processes and tool use.
   - The augmented LLM combines retrieval, tools, and memory.
   - Simple, composable patterns are often preferable to premature complexity.
   - The article has a notice that tooling has evolved since Dec 2024; use its
     architectural distinction, not volatile product guidance.

5. Strands Agents SDK, Agent Loop:
   https://strandsagents.com/latest/documentation/docs/user-guide/concepts/agents/agent-loop/
   If this canonical URL redirects or is unavailable, use the accessible docs
   page discovered during research:
   https://d3ehv1nix5p99z.cloudfront.net/pr-cms-2751/docs/user-guide/concepts/agents/agent-loop/
   - Tool use causes execution, tool-result append, and another model call.
   - Terminal reasons include end turn, cancellation, limits, content filter,
     and guardrail intervention.
   - Lifecycle events around model/tool execution support observability.
   - Cancellation is checked at defined checkpoints.

6. Hugging Face Agents Course:
   https://huggingface.co/learn/agents-course/en/unit1/agent-steps-and-structure
   - A useful teaching abstraction is Thought → Action → Observation, repeated
     until the objective is fulfilled.
   - Use as an educational corroboration, not the main production source.

## SERP intent research

Research date: 2026-08-19. Queries: “Agent Loop là gì AI Agent vòng lặp lập kế
hoạch hành động quan sát”, “AI agent loop lifecycle plan act observe tools
memory”, and source-specific variants. Locale perspective: Vietnamese user.
Vietnamese exact-match coverage was sparse, so the sample uses the strongest
relevant English organic pages surfaced by query variants. Search ordering is
personalized and unstable; this is an intent sample, not a universal ranking.

| # | Page | Intent/format | Strength | Gap/opportunity |
|---|---|---|---|---|
| 1 | Rahul Kashyap, “plan, act, observe, recover” | Lesson | Names recovery and doom loops | Limited complete run/state machine detail |
| 2 | Building Agentic AI, “Perceive, Decide, Act, Observe” | Beginner explainer | Clear separation of model and executor | Narrow production controls |
| 3 | Jigar Joshi, “Anatomy of an AI Agent” | Architecture explainer | Connects loop, memory, tools, guardrails | Loop is one part of a broader anatomy |
| 4 | Spawnlabs, “How AI agents work” | Intro guide | Accessible Plan–Act–Observe story | Light on checkpoints and terminal taxonomy |
| 5 | Hugging Face Agents Course | Educational course | Concrete Thought–Action–Observation example | Teaching abstraction, not production lifecycle |
| 6 | Taskade, “The Agent Loop” | Product-led explainer | Adds perceive/reason/remember | Product-specific framing |
| 7 | ZeroEntropy, “Agent Loop” | Technical concept page | Concise harness framing and failure focus | Still mostly canonical skeleton |
| 8 | Lycoris, “What Is an AI Agent?” | General explainer | Connects memory layers and orchestration | Loop is not treated end-to-end |
| 9 | GetWidget, architecture patterns | Long-form architecture guide | Budgets, truncation, topology | Very broad and contains unverifiable personal/benchmark claims |
| 10 | Makers’ Den, “How AI Agents Work” | General guide | Covers memory and optional reflection | Broad automation overview, limited runtime precision |

Do not link these competitor pages in the public article unless one becomes the
proper source for a unique claim; primary sources above are sufficient.

## Internal links

Allowed and verified repository routes:

- `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt` — use once where the article
  moves from loop mechanics to the surrounding runtime/platform responsibilities.
- `/ai` — optional next-step link only if it helps; do not force it.

Do not link sample fixture posts or nonexistent routes.

## VisualBrief

```json
{
  "id": "agent-loop-lifecycle",
  "articlePath": "src/content/blog/ai/2026-08-19-agent-loop-la-gi-vong-doi-ai-agent.md",
  "articleSlug": "agent-loop-la-gi-vong-doi-ai-agent",
  "section": "Một vòng đời Agent chạy thật gồm những pha nào?",
  "readerNeed": "See the exact control flow and ownership boundaries across one bounded run",
  "role": "explain",
  "groundTruth": [
    "A run starts from a goal and initialized state",
    "Context is assembled before each model call",
    "The model returns a final output, handoff, or tool-call request",
    "Harness/runtime validates and executes tool calls rather than the model executing tools directly",
    "Tool results are normalized into observations and appended to run state",
    "Budgets, policy, cancellation, errors, and goal completion determine repeat, pause, failure, or success"
  ],
  "evidence": [
    "https://openai.github.io/openai-agents-js/guides/running-agents/",
    "https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/",
    "https://arxiv.org/abs/2210.03629"
  ],
  "prohibited": [
    "hidden chain-of-thought text",
    "invented metrics or benchmarks",
    "vendor logos or product UI",
    "implying the model directly executes external tools"
  ],
  "placement": "after the six-phase summary",
  "preference": {
    "format": "diagram",
    "styleFamily": "clean-technical-vector"
  }
}
```

## E-E-A-T evidence map and Who/How/Why

- Experience: no personal operational claims supplied. Use a clearly
  hypothetical refund trajectory, not a claimed case study.
- Expertise: demonstrate through precise control-flow reasoning, state/terminal
  taxonomy, pseudocode, failure ownership, and current authoritative sources.
- Authoritativeness: byline is `nguyennlt`; do not add biography or credentials
  not represented by the live schema/content. Use primary sources visibly.
- Trustworthiness: qualify abstractions, distinguish model output from system
  execution, surface limitations, avoid fabricated numbers, and keep risky
  side-effect controls explicit.
- Who: Nguyên NLT is the repository-verified author identity via `author:
  nguyennlt`; do not spell the brand/author differently.
- How: article is an evidence-based technical synthesis using current official
  docs and the ReAct paper. Do not add a process disclosure unless it benefits
  the reader and is supported by actual workflow.
- Why: help readers understand and review a real agent runtime, not promote a
  framework or manipulate search engines.

## Final constraints

- Keep all material technical claims within the verified source map.
- Do not invent statistics, benchmarks, quotes, versions, product behavior, or
  personal experience.
- Do not turn “agent loop” into a universal fixed taxonomy; label the six phases
  as a practical production decomposition.
- Do not describe hidden chain-of-thought as required observability data.
- Do not imply every error should retry, every loop needs long-term memory, or a
  handoff always terminates the run.
- Return only the complete Markdown article with `draft: true`.
