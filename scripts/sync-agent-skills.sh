#!/usr/bin/env bash
# Canonical project skills are transactionally mirrored by the Node implementation.
# Default scope is repository-only. User-level installation requires --home.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
exec node "${SCRIPT_DIR}/sync-agent-skills.mjs" "$@"
