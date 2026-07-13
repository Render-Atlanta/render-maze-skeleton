#!/usr/bin/env bash
# Harness init: install dependencies, then assert the baseline this workshop expects.
#
# render-maze's expected baseline is the OPPOSITE of Beat Lab's. There, the active
# feature's acceptance test fails on purpose and the expected baseline is RED. Here the
# two level-progression tests ship as `test.fixme`, which Playwright reports as SKIPPED,
# not failed — so a healthy starter is GREEN, with work still to do.
#
# That makes green ambiguous, and ambiguity is what a lifecycle step exists to kill. A
# green gate here could mean any of three very different things:
#
#   green, 2 skipped   -> the expected starting line: flip the level tests and implement
#   green, 0 skipped   -> the level tests are flipped and passing — you're done
#                         (or you're on workshop-solution)
#   green, 0 skipped
#     AND no level tests in the file
#                      -> the gate is green because it is not testing the feature.
#                         This is the worst outcome and the easiest to miss. Stop.
#
#   red (any)          -> the starter is supposed to be green. Red means your
#                         environment or the repo is broken, NOT that you have work
#                         to do. Fix it before you start the loop.
#
# Note: deliberately NOT `set -e`. We have to inspect the gate's exit code rather than
# die on it. That means every step that SHOULD be fatal has to say so explicitly.
set -uo pipefail

# The two acceptance tests for the active feature. Keep in step with feature_list.json.
LEVEL_TESTS=(
  "clearing the board advances to the next level"
  "each level ramps blocker speed"
)
EXPECTED_SKIPS=2

if ! npm install; then
  echo
  echo "❌ 'npm install' failed — stopping before the gate."
  echo "   Check your Node version (20+) and your network, then re-run."
  exit 1
fi

# Playwright's browser binaries are NOT installed by `npm install`. Downloading them
# mid-workshop on conference wifi is the single most common way setup fails, so do it
# up front and fail loudly. Safe to re-run: it is a no-op once the browser is cached.
# Scoped to chromium because playwright.config.js defines exactly one project.
echo
echo "Preflight: ensuring the Playwright chromium browser is installed…"
if ! npx playwright install chromium; then
  echo
  echo "❌ Could not install the Playwright browser — stopping before the gate."
  echo "   Re-run once you have a working connection; the gate cannot run without it."
  exit 1
fi

# Guard against the silent failure: a gate that is green because the acceptance tests
# for the active feature are not in the file at all. A test that never runs is not
# evidence, and neither is a suite that no longer contains it.
missing=0
for t in "${LEVEL_TESTS[@]}"; do
  if ! grep -qF "$t" tests/gameplay.spec.js; then
    echo "   • missing acceptance test: \"$t\""
    missing=1
  fi
done
if [ "$missing" -eq 1 ]; then
  cat <<'EOF'

❌ The acceptance tests for the active feature are missing from tests/gameplay.spec.js.

   Whatever the gate says next is meaningless: it cannot be testing a feature whose
   tests are not there. Restore them from workshop-starter before you do anything else.
EOF
  exit 1
fi

echo
echo "Asserting baseline gate (npm run check)…"
echo
output="$(npm run check 2>&1)"
status=$?
printf '%s\n' "$output"
echo

if [ "$status" -ne 0 ]; then
  cat <<'EOF'
❌ The baseline gate is RED.

   On this branch that is NOT the expected starting line. workshop-starter ships green:
   movement, power mode, the win and the blockers all pass, and the two level-progression
   tests are skipped (test.fixme), not failing.

   So a red gate here means your environment or the repo is broken — not that you have
   work to do. Read the failures above and fix them. Do not start the loop from a
   baseline you cannot trust.
EOF
  exit 1
fi

# Green. Now work out WHICH green this is.
skipped="$(printf '%s\n' "$output" | grep -oE '[0-9]+ skipped' | grep -oE '[0-9]+' | tail -1)"
skipped="${skipped:-0}"

if [ "$skipped" -eq "$EXPECTED_SKIPS" ]; then
  cat <<EOF
✅ Baseline GREEN with $skipped skipped — this is the expected starting line.

   Nothing is broken, and the active feature is not done. The $EXPECTED_SKIPS skipped tests are
   the level-progression acceptance tests: they are the spec.

   Next: read AGENTS.md → feature_list.json → verification.md → the two skipped tests
   in tests/gameplay.spec.js. Then flip a 'test.fixme(' to 'test(' — watch it go red —
   and implement until 'npm run check' is green again with 0 skipped.
EOF
  exit 0
fi

if [ "$skipped" -eq 0 ]; then
  cat <<'EOF'
✅ Baseline GREEN with 0 skipped — the level tests are flipped ON and passing.

   That is the done signal for the active feature (and the normal state of the
   workshop-solution branch). If you did not expect this, check which branch you are on:

     git rev-parse --abbrev-ref HEAD

   If you just finished the feature: record the evidence in PROGRESS.md.
EOF
  exit 0
fi

cat <<EOF
❌ Baseline GREEN, but with $skipped skipped tests — expected $EXPECTED_SKIPS or 0.

   Something has been skipped that the workshop did not plan for, which means the gate is
   passing over behavior nobody is checking. Find out what:

     npx playwright test --list

   Resolve that before you start the loop.
EOF
exit 1
