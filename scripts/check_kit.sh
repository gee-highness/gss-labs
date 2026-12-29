#!/usr/bin/env bash
# The kit is shared by two repositories. Compares this copy with the other one: scripts/check_kit.sh /path/to/other/ui
# (Genome Lab: apps/desktop/ui, Geography Lab: geography-lab/ui)
set -euo pipefail
cd "$(dirname "$0")/.."; HERE=ui; [ -d apps/desktop/ui ] && HERE=apps/desktop/ui
OTHER=${1:?give the path of the other ui folder}; for f in report.js kit.css kit.js fonts/atkinson.woff2 fonts/bricolage.woff2 fonts/OFL.txt; do cmp "$HERE/$f" "$OTHER/$f"; done; # the update and sign-off screens have one source, shared/ui
for f in teach.js play.js cards.js mission.js everyday.js home.js people.js activity.js family.js course.js who.js touch.js updates.js fix.js checked.js; do cmp "shared/ui/$f" "$HERE/$f"; cmp "shared/ui/$f" "$OTHER/$f"; done
# Geography has no projector or teacher screen
for f in display.js teacher.js; do cmp "shared/ui/$f" "$HERE/$f"; [ ! -f "$OTHER/$f" ] || cmp "shared/ui/$f" "$OTHER/$f"; done
cmp shared/ui/explorers-engine.js "$HERE/explorers/engine.js"; cmp shared/ui/explorers-engine.js "$OTHER/explorers/engine.js"
for f in shared/ui/ways/*.js; do cmp "$f" "$HERE/ways/${f##*/}"; cmp "$f" "$OTHER/ways/${f##*/}"; done
echo "kit copies match"
