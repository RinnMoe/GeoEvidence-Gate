#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
base="$PWD"
node --test gate.test.mjs
[ -x runtime/node_modules/.bin/knolo ] || { echo "Run cd runtime && npm ci --ignore-scripts --no-audit --no-fund first"; exit 1; }
export PATH="$base/runtime/node_modules/.bin:$PATH"
home=$(mktemp -d)
trap 'rm -rf "$home"' EXIT
env -i PATH="$PATH" HOME="$home" knolo verify evidence/export/skills.v5
for f in evidence/receipts/*.json; do
  case "$f" in *.verify.json|*.cite.json) continue;; esac
  env -i PATH="$PATH" HOME="$home" knolo receipt verify "$f" --pack evidence/export/skills.v5
  env -i PATH="$PATH" HOME="$home" knolo receipt cite "$f" --pack evidence/export/skills.v5
done
