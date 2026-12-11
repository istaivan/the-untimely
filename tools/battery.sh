#!/usr/bin/env bash
# ============================================================================
# BATTERY — every check, one command, streaming (X/Y) status (Riders' shape).
#
#   bash tools/battery.sh _out/battery-v050   (The Untimely)
#   (normally inside one outer gentle envelope:)
#   python "D:/dps phaser projects/tools/gentle.py" run --preset test --release --cap-gb 14 -- bash tools/battery.sh _out/battery-v050
#   (2026-11-29: a COLD UE5 module needs more than the test preset's 6 GB Job-Object cap — UBT died with C3859
#    'Failed to create virtual memory for PCH'. Either raise --cap-gb as above, or build UE5 first on its own:
#    gentle.py run --preset ubt --release -- cmd /c tools\ubt_build.cmd ; then the battery's ue5 step is 'up to date'.)
#
#   -> <out-dir>/<name>.log, <out-dir>/.rc/<name>, <out-dir>/SUMMARY, <out-dir>/GENTLE.log
#
# Lane 1 (light, bounded parallel 1..4 from gentle headroom): syntax, kernel parity (7 languages vs
# their JS twins), the headless sim (13 Keepings on the autopilot, three seeds, + the idle control),
# the content audit (incl. the decency gate), the line-count tandem, the polyasset gameplay verdict, the
# six PDF goodies. One parent writer harvests the .rc files, so (X/Y) stays strictly monotonic.
# Lane 2 (heavy, serialized max=1): the UE5 native build (UnrealBuildTool L3) and the browser smoke
# (self-check, every card, a new chronicle on the autopilot through Keeping 1), each preceded by a red
# PRE-NOTE and gentle's easy button (RAM release) midstride.
# Lines: "<name> exit=<rc> :: <summary> (X/Y)" in blue to stdout and SUMMARY;
# GENTLE-* lines go to stdout and GENTLE.log, never SUMMARY.
# ============================================================================
export PATH="/usr/bin:/mingw64/bin:$PATH"
cd "$(dirname "$0")/.." || exit 2
OUT="${1:-_out/battery-v$(tr -d '.' < VERSION)}"
mkdir -p "$OUT" "$OUT/.rc"
: > "$OUT/SUMMARY"
GENTLE="${UNTIMELY_GENTLE:-D:/dps phaser projects/tools/gentle.py}"
LANE1_ITEMS=(syntax parity sim audit linecount polyasset_gameplay goodies)
LANE2_ITEMS=(ue5 smoke)
if [ "${2:-}" = "--only" ]; then
  shift 2
  LANE1_ITEMS=(); LANE2_ITEMS=()
  for name in "$@"; do
    case "$name" in
      syntax|parity|sim|audit|linecount|polyasset_gameplay|goodies) LANE1_ITEMS+=("$name") ;;
      ue5|smoke) LANE2_ITEMS+=("$name") ;;
      *) echo "unknown battery check: $name"; exit 2 ;;
    esac
  done
  [ "$#" -gt 0 ] || exit 2
fi
TOTAL=$(( ${#LANE1_ITEMS[@]} + ${#LANE2_ITEMS[@]} ))
DONE=0

blue() { printf '%s\n' "$1" >> "$OUT/SUMMARY"; printf '\033[1;34m%s\033[0m\n' "$1"; }
red()  { printf '%s\n' "$1" >> "$OUT/SUMMARY"; printf '\033[1;31m%s\033[0m\n' "$1"; }
glog() { [ -n "$1" ] || return 0; printf '%s\n' "$1" >> "$OUT/GENTLE.log"; printf '%s\n' "$1"; }

run_check() {  # run_check <name>: log to <out>/<name>.log, exit code to <out>/.rc/<name>
  local n="$1" rc=0
  case "$n" in
    syntax)
      ( fails=0; count=0
        for f in live/src/*.js live/MusicManager.js tools/*.mjs desktop/*.cjs; do
          count=$((count + 1)); node --check "$f" >/dev/null 2>&1 || { echo "SYNTAX FAIL $f"; fails=$((fails + 1)); }
        done
        echo "$count files, $fails failing"; [ $fails -eq 0 ] ) > "$OUT/$n.log" 2>&1; rc=$? ;;
    parity) node tools/parity.mjs > "$OUT/$n.log" 2>&1; rc=$? ;;
    sim) node tools/simrun.mjs 3 > "$OUT/$n.log" 2>&1; rc=$? ;;
    goodies) node tools/check_goodies.mjs > "$OUT/$n.log" 2>&1; rc=$? ;;
    audit) node tools/audit.mjs > "$OUT/$n.log" 2>&1; rc=$? ;;
    linecount) python tools/linecount.py --check > "$OUT/$n.log" 2>&1; rc=$? ;;
    polyasset_gameplay)
      ( cd "D:/DPS Polyasset UE5 Tool" && PYTHONUTF8=1 PYTHONPATH="D:/DPS Polyasset UE5 Tool" \
          python -m polyasset gameplay --path "D:/DPS Phaser Projects/EARLY transmedia jam 12-08-2026" ) > "$OUT/$n.log" 2>&1; rc=$? ;;
    ue5) if [ -n "${UNTIMELY_VERIFY_NATIVE_GRAPH:-}" ]; then
        python tools/ue5_receipt.py --verify-existing _out/ubt/gentle.log "$UNTIMELY_VERIFY_NATIVE_GRAPH" > "$OUT/$n.log" 2>&1; rc=$?
      else
        ( MSYS_NO_PATHCONV=1 cmd.exe /c "tools\ubt_build.cmd" > "$OUT/ue5-ubt.log" 2>&1 && python tools/ue5_receipt.py "$OUT/ue5-ubt.log" ) > "$OUT/$n.log" 2>&1; rc=$?
      fi ;;
    smoke) node tools/smoke.mjs > "$OUT/$n.log" 2>&1; rc=$? ;;
  esac
  printf '%s\n' "$rc" > "$OUT/.rc/$n"
}
summary_of() {
  grep -v -E '^\s*$|ExperimentalWarning|MODULE_TYPELESS|Reparsing|eliminate this warning|trace-warnings' "$OUT/$1.log" | tail -1 | cut -c1-150
}
harvest() {
  local n="$1" rc
  rc=$(cat "$OUT/.rc/$n" 2>/dev/null || echo 9)
  DONE=$((DONE + 1))
  blue "$n exit=$rc :: $(summary_of "$n") ($DONE/$TOTAL)"
}

blue "BATTERY v$(cat VERSION) $(date '+%Y-%m-%d %H:%M:%S') · $TOTAL checks · $OUT"
[ -z "${UNTIMELY_RERUN_PLAN:-}" ] || blue "$UNTIMELY_RERUN_PLAN"
# ---- lane 1: bounded parallel, one writer ----------------------------------
# headroom prints a GENTLE-HEADROOM line, then the bare worker count on its own line
WORKERS=$(python "$GENTLE" headroom --per-gb 1.0 --floor-gb 3 --most 4 2>/dev/null | grep -E '^[0-9]+$' | tail -1)
[ -z "$WORKERS" ] && WORKERS=2
[ "$WORKERS" -lt 1 ] && WORKERS=1
[ "$WORKERS" -gt 4 ] && WORKERS=4
glog "GENTLE-HEADROOM lane 1 workers=$WORKERS"
for n in "${LANE1_ITEMS[@]}"; do printf 'pending\n' > "$OUT/.rc/$n"; done
pending=("${LANE1_ITEMS[@]}"); running=()
while [ ${#pending[@]} -gt 0 ] || [ ${#running[@]} -gt 0 ]; do
  while [ ${#running[@]} -lt "$WORKERS" ] && [ ${#pending[@]} -gt 0 ]; do
    n="${pending[0]}"; pending=("${pending[@]:1}")
    run_check "$n" &
    running+=("$n")
  done
  still=()
  for n in "${running[@]}"; do
    if grep -qE '^-?[0-9]+$' "$OUT/.rc/$n" 2>/dev/null; then harvest "$n"; else still+=("$n"); fi
  done
  running=("${still[@]}")
  [ ${#running[@]} -gt 0 ] && sleep 0.5
done
wait
# ---- midstride easy button, then lane 2, serialized ------------------------
glog "$(python "$GENTLE" release 2>&1 | grep -E '^GENTLE' | head -3)"
for n in "${LANE2_ITEMS[@]}"; do
  case "$n" in
    ue5) why="UnrealBuildTool, the UE5 native twin, -NoUBA -MaxParallelActions=2 (incremental: seconds; cold: minutes)" ;;
    smoke) why="self-check, every card, a new chronicle through Keeping 1 on the autopilot, three viewports, in muted headless Chrome, ~1-2 min" ;;
  esac
  red "[PRE-NOTE: TIME-INTENSIVE] $n starting next ($why) ... (upcoming $((DONE + 1))/$TOTAL)"
  run_check "$n"
  harvest "$n"
done
OK_CNT=$(grep -cE '^[^[:space:]]+ exit=0 ::' "$OUT/SUMMARY" || true)
NOT_CNT=$(grep -cE '^[^[:space:]]+ exit=-?[1-9][0-9]* ::' "$OUT/SUMMARY" || true)
blue "BATTERY DONE $OK_CNT ok / $NOT_CNT not"
[ "$NOT_CNT" -eq 0 ]
