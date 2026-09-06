# nguyennlt.com

Astro 6 + Tailwind v4 rebuild of `nguyennlt.com`. Static-first NameThatUI design system with a light default, complete persisted dark mode, and Cloudflare Pages deployment.

The browser UI uses a blue accent, self-hosted Be Vietnam Pro, mono metadata, a 1240px shell, a 720px search-led homepage hero, responsive card grids, and a 680px article measure. See [docs/design-guidelines.md](docs/design-guidelines.md) for the maintained visual and accessibility contracts.

## Stack

- Astro 6 (static output)
- TypeScript strict
- Tailwind v4 (Vite plugin, CSS-first tokens via `@theme`)
- Vitest + happy-dom (unit; scope: `src/lib/**/*.ts`)
- Playwright (e2e; component + integration behaviour)
- ESLint + Prettier (`prettier-plugin-astro`)

## Scripts

```bash
pnpm dev          # astro dev server
pnpm build        # astro build → dist/
pnpm preview      # serve dist/
pnpm check        # astro check (TS)
pnpm test         # vitest run
pnpm test:watch   # vitest watch
pnpm test:e2e     # playwright test (auto build+preview)
pnpm lint         # eslint .ts,.astro
pnpm skills:sync              # transactionally update .claude/.cursor repo mirrors
pnpm skills:check             # fail if repository mirrors drifted
pnpm skills:sync:home -- --home-authorization <absolute-json> --home-authorization-hash <sha256>
pnpm skills:check:home -- --home-authorization <absolute-json> --home-authorization-hash <sha256>
pnpm skills:eval              # replay the frozen deterministic corpus; accepts -- --case <id>
pnpm skills:eval:deterministic # replay the full frozen corpus used by CI
pnpm skills:check:freeze      # verify historical 14-path + operational 13-path attestations
pnpm skills:check:freeze -- --baseline-root <absolute-path> --candidate-root <absolute-path>
pnpm skills:host:probe        # read-only host capability check; add -- --provision once
pnpm skills:runtime:qualify -- --request <absolute-json> <immutable-runtime-identity-flags>
pnpm skills:runtime:qualify:claude-subscription-trusted-host-v2 -- --attempt-id <uuid>
pnpm skills:runtime:attest-source # offline import-only source receipt from clean committed bytes
pnpm test:skills              # controller, promotion, sync, analyzer, and visual tests
```

## Requirements

- Node >= 22.12.0 (see `.nvmrc`)
- pnpm >= 10

## Shadow skill learning

The skill-learning controller is deterministic and fail-closed. It can capture sanitized events,
verify isolated execution evidence, issue an approval challenge, import trusted approval evidence,
and record lifecycle receipts. It cannot edit skills, sync mirrors, create owner approval, commit,
merge, publish, or call a model provider.

Complete model outputs and the blind mapping belong in the permissioned operating-system user-data
store outside every repository/worktree. Owner approval belongs in a separate host-owned evidence
root. CI runs only deterministic replay, controller tests, promotion/sync recovery tests, and
repository mirror checks; it never generates model output, creates approval, or installs home skills.
The freeze gate preserves the original 14-path snapshot as historical evidence and separately checks
the owner-approved 13 behavior-bearing paths in the current checkout. The excluded Phase 1 plan file
is mutable state, not an untracked normalization rule. Supplying both worktree roots also re-attests
their exact commit, tree, content, and clean state; it grants no candidate or promotion authority.

The host probe reports unavailable isolation as `blocked`. Provisioning creates only empty private
roots with mode `0700`; it does not create A/B output, mapping, approval, tickets, or promotion state.
Host-dependent `evaluate`, ticket issuance, and lifecycle-import operations stay unavailable until a
trusted runtime/artifact/approval adapter satisfies that probe; the CLI does not synthesize one.
The runtime qualifier hashes an exact model-facing request and rejects malformed, ambiguous,
unknown, or non-empty callable catalogs. Even an empty catalog returns an incomplete non-success
receipt until the remaining runtime attestations exist; it never grants Agent-runtime eligibility.
The offline inference-broker module removes only the locked fresh-request catalog profile, binds the
exact pre/post buffers, and fully validates bounded JSON/SSE output before delivery. It has no
network or credential transport and remains incomplete evidence, never production qualification.
Its fake sink reports a post-consumption hash; a mismatch prevents a successful receipt but cannot
prove production zero-delivery or a sole trusted output channel.
The macOS source attester imports the host entrypoint twice in fresh Seatbelt-confined processes,
denies network and writes, and binds the exact loaded file bytes to the Git commit/tree, package and
lockfile bytes, Node executable, and trace policy. It requires a clean committed checkout. The
receipt remains import-only and execution-unbound, and dependency-install integrity is explicitly
unverified; the host combiner accepts only a receipt observed in the same controller process.
The preferred runner is `pnpm skills:runtime:run` (the CLI's `--direct` mode).
It uses installed Claude Code directly through Claude.ai Pro/Max OAuth, with the CLI default
model for the initial probe. It removes injected provider credentials/proxies and checks account
mode before inference. No CONNECT proxy, executable copy or consumed qualification marker is
involved. Tools, hooks, cloud/local MCP and session persistence are disabled; time/output limits
remain. Code, skill packet, prompt and executable hashes are bound before/after the run.
The receipt records the actual model and output hash without printing raw output.
To persist an output in the already-provisioned private store, use
`node scripts/skill-learning-claude-subscription-qualification.mjs --direct-store <artifact-id> --retain-until <UTC-ISO-deadline>`.
The host fixes the destination, excludes all current Git worktrees and approval/controller roots,
and validates the request before inference. The sink writes immutable bytes and verifies a fresh
read-back. The terminal receipt binds the output and storage hashes without embedding the body.
Retention is a deletion floor only; no automatic deletion or approval authority is granted.
The smoke artifact does not replace paired evaluation or production retention/approval evidence. Host callers
can pass `skillSource: { repositoryRoot, expectedPacketSha256 }` to
`runDirectClaude` or `runDirectClaudeWithArtifact` to bind a separate arm's exact skill packet.
That mode requires an explicit model ID, rejects path aliases/hash drift before inference,
rechecks the packet after execution, and records a sanitized file/hash inventory. Storage also
excludes the selected skill root. The CLI smoke modes retain the controller skill source by default.
This prepares arm inputs; the frozen controller receipt still requires OS-enforced isolation
and cannot yet accept this direct-host evidence. Host callers can also supply a transient output sink; private storage
and independent approval evidence remain separate requirements. This host-trust boundary does
not claim OS isolation or automatic A/B/promotion/publication eligibility. Source inspection still
uses the existing read-only dependency tracer; Claude itself runs normally outside that tracer.

The older proxy/snapshot qualification paths remain for historical evidence and explicit use;
they are not prerequisites for trying the preferred runner. Their consumed markers stay consumed.
The trusted-host subscription qualifier is a separately authorized live operation through the
official Anthropic-signed Claude Code adapter outside Seatbelt. It binds and revalidates the exact
executable hash and signature, controller source, loaded skill/reference bytes, and CLI argument
vector. Its one-shot marker is consumed before CLI or authentication observation, and every live v2
attempt requires separate explicit owner authorization.

This adapter trusts the signed CLI not to bypass its one-use proxy: it does not claim kernel-enforced
direct-network denial or host-filesystem isolation, and its TLS request remains opaque. The process
is fresh and one-turn with empty tool, MCP, agent, and customization surfaces and no session
persistence. Its constructed environment explicitly sets `ENABLE_CLAUDEAI_MCP_SERVERS=false`
to disable Claude.ai cloud connector discovery, in addition to the strict empty MCP configuration
([official MCP documentation](https://code.claude.com/docs/en/mcp)). Authentication remains
Claude.ai Pro/Max subscription OAuth; no provider API key is injected. This setting does not
prove live network behavior or resolve the historical target denial.
Output-firewall and external private-store gates remain mandatory. Even a successful
adapter qualification is provider-adapter-only; it neither opens Phase 3 nor grants A/B, promotion,
or publication authority, and production-artifact/private-store plus trusted user-role approval
gates must still pass independently.
Blocked trusted-host terminal receipts also include `transport.targetDiagnostics`: a bounded label
for the first rejected CONNECT target (API port/hostname spelling or `other-target-redacted`).
Exact documented platform, account, sign-in, connector and download service hosts also receive
fixed labels, while remaining denied by the original API-only proxy. See the [official network requirements](https://code.claude.com/docs/en/network-config).
The label never retains an unknown target, header, payload, or credential. It is a local observation
made before proxy authentication, not authenticated endpoint evidence. It does not relax the exact
allowlist, restore a consumed attempt, or qualify the runtime. Historical receipts are unchanged.
The separate `startClaudeSubscriptionConnectProxy` entrypoint implements the owner-approved
subscription transport policy: exact `api.anthropic.com:443`, `claude.ai:443` and
`platform.claude.com:443`, one reserved connection per authority and at most three total.
Reservations precede dialing, survive upstream failure, and are never replenished. Once a policy
failure occurs, further CONNECT requests are denied. Tunnel lifetime is capped at 120 seconds;
the byte budget remains aggregate. Its schema-2 receipt records exact targets and per-host counts
without payloads or credentials, and remains runtime-ineligible. Legacy qualification commands
still use the original API-only policy and consumed attempt markers. The explicit
`node scripts/skill-learning-claude-subscription-qualification.mjs --subscription-network-host --attempt-id <uuid>`
mode binds this transport into the signed host lifecycle. It accepts no runtime, timeout or budget
overrides and uses the fixed `claude-subscription-network-host-attempt-v1.consumed.json` marker.
Its schema-4 terminal receipt binds the network policy and actual component hash; success requires
an accepted API tunnel and no failed/pending reservations. Source, skill, OAuth attestation, output
firewall and cleanup gates remain required. Partial marker failures preserve terminal evidence;
consumption is never reset. This is a separately authorized live operation with a fixed 120-second
model-process ceiling, not an automatic retry or API-key fallback. Failed-process diagnostics
for this mode optionally retain only a bounded JSONL result subtype and API-status category;
malformed/ambiguous output is unrecognized, and arbitrary messages are never retained. These
labels describe CLI-reported fields, not authenticated provider evidence. Validated transport
receipts also project the fixed approved-host reservation/connection counts. The transport export itself
neither launches Claude nor changes subscription authentication.
The SDK parser also exposes `deliverClaudeSdkOutput` for an explicitly supplied host-owned sink.
It delivers final text only after complete stream validation and sanitizes sink failures. The
`persistClaudeSdkArtifact` bridge uses a provisioned external private store and verifies reopened
bytes before returning a hash-bound delivery receipt. The host must supply its full forbidden-root
inventory. This is local byte-delivery evidence, not proof of model execution or writer isolation;
receipts remain runtime-ineligible. The live qualifier does not invoke this bridge yet. Trusted
execution/root binding, production integration, and authenticated owner ingress remain required.
A separately authorized diagnostic invocation is available as
`node scripts/skill-learning-claude-subscription-qualification.mjs --diagnose-trusted-host --attempt-id <uuid>`.
It uses a distinct `claude-subscription-diagnostic-attempt-v1.consumed.json` marker and the same
signed-host source/snapshot/skill/cleanup checks. The model process timeout is fixed at 120 seconds.
The result is diagnostic-only and never adapter/runtime-eligible, including successful connections.
It cannot retry consumed qualification or diagnostic markers; partial marker failures stay exhausted.
This command still accesses the live CLI/subscription and requires separate owner authorization.
The promotion CLI likewise refuses caller-selected ticket files until a trusted controller-ticket
resolver is available; the low-level transaction module remains covered by deterministic recovery
tests but is not an authorization boundary by itself.

Repository mirror sync and promotion share one Git-common mutation lock. User-level installation is
a second transaction and additionally requires a private `0600` authorization file outside the repo
and agent home directories. Its hash binds the exact three canonical skill trees, promotion ticket,
promotion receipt, owner approval, and user-role event. A trusted host resolver must then reopen and
cross-check those contracts; because that adapter is unavailable on this host, CLI `--home` and
`--check-home` remain blocked even when the file is structurally valid.

## Structure

See `plans/260713-1938-namethatui-site-redesign/plan.md` for the redesign plan and `plans/20260422-phase1-astro-rebuild-implementation/plan.md` for the broader rebuild roadmap.

## Content readiness

The three current blog entries are demo fixtures used to verify rendering and tests. Replace them with reviewed editorial content before the separate launch plan is completed; do not represent them as production articles.
