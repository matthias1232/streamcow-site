#!/bin/bash
# limit.sh <de|en|es>: Hinweis „Limit erreicht“ fotografieren (r-<Sprache>-limit); vorher aufsetzen.sh, 1920x1080
. "$(dirname "$0")/umgebung.sh"; L=$1; sprache_ok "$L"; export DEMO_LANG=$L; exec python3 "$SKRIPTE/limit.py" "$L"
