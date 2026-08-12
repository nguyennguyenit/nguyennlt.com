#!/usr/bin/env bash
# Sync project skills across Claude Code, Codex, and Cursor.
# Canonical: .agents/skills/          (Codex project skills)
# Mirrors:   .claude/skills/          (Claude Code)
#            .cursor/skills/          (Cursor)
# Skills: blog-write, blog-audit, blog-visuals
# Also copies each skill into ~/.claude ~/.codex ~/.cursor when those dirs exist,
# without deleting sibling user skills.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CANON="${ROOT}/.agents/skills"
REPO_MIRRORS=(
  "${ROOT}/.claude/skills"
  "${ROOT}/.cursor/skills"
)
REQUIRED_SKILLS=(
  blog-write
  blog-audit
  blog-visuals
)

usage() {
  cat <<'EOF'
Usage: scripts/sync-agent-skills.sh [--check]

  (default)  Copy .agents/skills/ to .claude/skills and .cursor/skills,
             then into ~/.claude/skills, ~/.codex/skills, ~/.cursor/skills
             when those home directories already exist.
  --check    Exit 1 if a repo mirror differs from canonical. Does not write.
EOF
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

if [[ ! -d "$CANON" ]]; then
  echo "error: canonical skills directory missing: $CANON" >&2
  exit 1
fi

require_all_skills() {
  local root="$1"
  local missing=0
  local name
  for name in "${REQUIRED_SKILLS[@]}"; do
    if [[ ! -f "${root}/${name}/SKILL.md" ]]; then
      echo "missing required skill: ${root}/${name}/SKILL.md" >&2
      missing=1
    fi
  done
  return "$missing"
}

sync_tree() {
  local src="$1"
  local dest="$2"
  mkdir -p "$dest"
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete --exclude '.DS_Store' "${src}/" "${dest}/"
  else
    rm -rf "${dest:?}"
    mkdir -p "$dest"
    cp -a "${src}/." "${dest}/"
  fi
}

check_tree() {
  local src="$1"
  local dest="$2"
  if [[ ! -d "$dest" ]]; then
    echo "out of sync: missing $dest"
    return 1
  fi
  if command -v diff >/dev/null 2>&1; then
    if ! diff -rq -x '.DS_Store' "$src" "$dest" >/dev/null; then
      echo "out of sync: $dest differs from $src"
      diff -rq -x '.DS_Store' "$src" "$dest" || true
      return 1
    fi
  fi
  return 0
}

if [[ "${1:-}" == "--check" ]]; then
  failed=0
  if ! require_all_skills "$CANON"; then
    failed=1
  fi
  for dest in "${REPO_MIRRORS[@]}"; do
    if ! require_all_skills "$dest"; then
      failed=1
    fi
    if ! check_tree "$CANON" "$dest"; then
      failed=1
    fi
  done
  if [[ "$failed" -ne 0 ]]; then
    echo "Run: bash scripts/sync-agent-skills.sh" >&2
    exit 1
  fi
  echo "All 3 skills match across .agents, .claude, and .cursor"
  exit 0
fi

if [[ -n "${1:-}" ]]; then
  usage >&2
  exit 1
fi

if ! require_all_skills "$CANON"; then
  echo "error: canonical tree must contain all 3 skills before sync" >&2
  exit 1
fi

for dest in "${REPO_MIRRORS[@]}"; do
  sync_tree "$CANON" "$dest"
  echo "synced ${dest#"$ROOT/"}"
done

sync_home_skill() {
  local home_skills="$1"
  mkdir -p "$home_skills"
  for skill in "$CANON"/*/; do
    [[ -d "$skill" ]] || continue
    local name
    name="$(basename "$skill")"
    sync_tree "$skill" "${home_skills}/${name}"
    echo "synced ${home_skills}/${name}"
  done
  # Drop previous names so user-level copies do not keep stale folders.
  local stale
  for stale in nguyennlt-seo-blog nguyennlt-editorial-audit nguyennlt-editorial-visuals; do
    if [[ -d "${home_skills}/${stale}" ]]; then
      rm -rf "${home_skills:?}/${stale}"
      echo "removed stale ${home_skills}/${stale}"
    fi
  done
}

if [[ -d "${HOME}/.claude" ]]; then
  sync_home_skill "${HOME}/.claude/skills"
fi
if [[ -d "${HOME}/.codex" ]]; then
  sync_home_skill "${HOME}/.codex/skills"
fi
if [[ -d "${HOME}/.cursor" ]]; then
  sync_home_skill "${HOME}/.cursor/skills"
fi

echo "done. Canonical remains .agents/skills/ (Codex)"
