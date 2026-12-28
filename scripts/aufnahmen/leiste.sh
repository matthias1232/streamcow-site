#!/bin/bash
# leiste.sh <de|en|es> [Namen]: nur die Bilder der Rewind-Leiste (r-<Sprache>-open|ads|adend|start|prev), Sender mit Werbeblöcken
. "$(dirname "$0")/umgebung.sh"; L=$1; sprache_ok "$L"; shift; cd "$W"
declare -A T=([open]=left+left+left+left+left+left [ads]=werbung [adend]=werbung+ende [start]=up [prev]=up+up)
[ $# -gt 0 ] || set -- ads adend open start prev   # erst die Werbung, solange der Block nah ist
for n; do python3 "$SKRIPTE/kodi.py" "leiste:r-$L-$n:${T[$n]}" || exit 1; done
