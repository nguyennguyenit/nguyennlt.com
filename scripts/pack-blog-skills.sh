#!/usr/bin/env bash
# Build blog-skills.zip: the portable blog skills (core only, no site pack) plus the AI setup README.
# Usage: bash scripts/pack-blog-skills.sh [output.zip]   (default: <repo root>/blog-skills.zip, gitignored)
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
src="${root}/.agents/skills"
zip_path="${1:-${root}/blog-skills.zip}"
mkdir -p "$(dirname "${zip_path}")"
zip_path="$(cd "$(dirname "${zip_path}")" && pwd)/$(basename "${zip_path}")"
work="$(mktemp -d)"
trap 'rm -rf "${work}"' EXIT
stage="${work}/blog-skills"

node "${src}/blog-write/scripts/editorial.mjs" validate >/dev/null
node "${src}/blog-write/scripts/terminology.mjs" validate >/dev/null

rm -f "${zip_path}"
mkdir -p "${stage}/skills"
for skill in blog-write blog-audit blog-visuals; do
  rsync -a --exclude '.DS_Store' --exclude '*.test.mjs' "${src}/${skill}/" "${stage}/skills/${skill}/"
done
cp "${root}/packaging/blog-skills/README.md" "${stage}/README.md"

# The package must carry nothing of nguyennlt.com: identity, brand, product names, paths, or article provenance.
leak_pattern='nguyennlt|Nguyễn Lê Thái|CẦN NGUYÊN|/Users/plateau|dewee|goclaw|#2563EB|#4C8DFF|#111111|#FAFAFA|#6B6B70|Be Vietnam Pro|src/content/|authors\.ts|n8n-la-gi|mcp-la-gi'
if grep -rniE "${leak_pattern}" "${stage}"; then
  echo "site-specific content leaked into the package (matches above)" >&2
  exit 1
fi

(cd "${work}" && zip -qr "${zip_path}" "blog-skills")
echo "built ${zip_path}"
