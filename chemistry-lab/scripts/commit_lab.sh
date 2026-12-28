#!/usr/bin/env bash
# One commit per lab, with TODO.md in the same commit. Stops if that lab's answers fail.
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/test_answers.mjs
for id in "$@"; do
  f=$(ls ui/labs/*-"$id".js)
  node -e "import('./scripts/load.mjs').then(m=>{const l=m.CL.labs.find(x=>x.id==='$id');console.log('- [x] $id: '+l.title+' ('+l.q.length+' exam questions)')})" >> TODO.md
  git add "$f" "tests/$id.mjs" TODO.md
  git commit -qm "Chemistry Lab: $id lab

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_014TduLYQvpZ5rXfmJ6NqJzz"
done
git pull -q --rebase origin ccr-074e014b-2ni3bi && git push -q origin HEAD:ccr-074e014b-2ni3bi 2>&1 | grep -v "^remote:" || true
