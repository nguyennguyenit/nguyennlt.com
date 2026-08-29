# Qualified bare-auth blocked checkpoint

## Decision

Phase 2 remains blocked and Phase 3 remains NO-GO. The host has a working Claude subscription login, but it is not an admissible credential for the exact `--bare` runtime already qualified by this plan.

## Evidence

- Claude Code version: `2.1.241`.
- Qualified runtime binary SHA-256: `1495eb7c42d3b4451f5f1cd38b6d498d22a4a38c802bc2be5c1cf1795e64820d`.
- Relevant local help excerpt SHA-256: `7d6d7405cc3ec306df48a3694adc156218f2a38c9d33b3292b92c15f14900fd5`.
- `claude auth status --json` confirmed a `claude.ai` Pro subscription. An earlier raw status response exposed account identifiers to the controller, but no identifier value was copied into tracked artifacts; the tracked readiness receipt retains only bounded auth metadata. No credential value was exposed or retained.
- Prior offline qualification remains immutable at SHA-256 `d1e739a5538a0784ebdca29e1879b94fbc2c1d24489d7a947ef9d8b792274d5e`; the later readiness receipt binds that exact historical evidence rather than rewriting it.
- Name-only environment scan: no `ANTHROPIC_API_KEY` and no selected Bedrock, Vertex, or Foundry provider path.
- The qualified runner passes `--settings {}`, so no explicit `apiKeyHelper` is configured for it.
- TDD: focused host-sandbox tests failed on the missing bare-auth contract, immutable historical-report boundary, and readiness binding before the implementation was corrected.
- Official references: [Authentication](https://code.claude.com/docs/en/authentication) and [Sandboxing](https://code.claude.com/docs/en/sandboxing).

## Blockers

- `PRODUCTION_TRANSPORT_UNQUALIFIED`
- `QUALIFIED_BARE_PROVIDER_AUTH_UNAVAILABLE`
- `AUTHENTICATED_MODEL_IDENTITY_UNATTESTED`
- `TRUSTED_USER_ROLE_APPROVAL_INGRESS_UNAVAILABLE`

## Authority

No setup token, login/logout, credential mutation, direct Keychain inspection, live inference, production proxy, A/B artifact, owner approval, promotion, mirror sync, home installation, publication, commit, or push was attempted or granted. Generic continuation does not satisfy the later nonce-bound owner approval contract.
