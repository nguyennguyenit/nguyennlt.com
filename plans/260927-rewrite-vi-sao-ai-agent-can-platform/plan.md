# Rewrite: Vì sao AI Agent cần một platform, không chỉ một prompt?

Status: awaiting approver (Draft PR #50)

## Outcome

Replace the live 4,752-word engineer-register article with a plain, example-led explainer for a non-tech beginner, keep the URL, regenerate visuals through `blog-visuals`, audit independently, and open a Draft PR.

## Confirmed brief (owner `ok`, 2026-09-27)

- Slug kept: `vi-sao-ai-agent-can-platform-thay-vi-prompt`. Title kept.
- Audience: non-tech user, beginner. Voice: mình/bạn, dễ hiểu, chân thành, mộc mạc, giản dị, hài hước tự trào.
- Funnel TOFU, format la-gi/explainer, not YMYL, first-hand `không`.
- Running example: hypothetical refund agent of a small online shoe shop.
- Target length 2,200–2,600 words. `modDatetime` updated (substantive rewrite).
- Draft model: Claude Opus via `claude -p --model opus --tools ""`, run outside the repo.
- AEO HIGH (definitional and "khi nào" questions), GEO HIGH (evidence-led decision content).

## Research inputs

- SERP: `reports/serp.md` (Brave proxy, Google VN unreachable).
- Fact sheet: `reports/facts.md` (12 claims, all reopened 2026-09-27) plus OpenAI conversation-state (verified 2026-09-27).

## Decisions from research

- Answer "platform là gì" early and state it need not be a purchase (SERP treats platform as a product).
- Add a "nếu dùng nền tảng có sẵn, hỏi gì" section for the commercial sub-intent without a listicle.
- Misconception table M1–M4 with primary sources; M5 (multi-agent) goes to FAQ.
- Do not link goclaw.sh; drop the GoClaw example (avoid disclosure-triggering recommendation).
- Drop cost multipliers and Vietnamese data-law references (not verified).

## Phases

1. Outline v2 and writing packet.
2. Draft via Claude CLI; lint; terminology.
3. Links (outbound, reverse links already exist from 7 siblings; recheck anchors).
4. Visuals via `blog-visuals`.
5. `blog-audit`, at most two revise rounds.
6. Gates and Draft PR.
