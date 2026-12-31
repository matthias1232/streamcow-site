#!/bin/bash
# umwandeln.sh <de|en|es> <public-Ordner>: Rohvideos zu <Ordner>/video/<Sprache>-{zap,teletext,rewind}.mp4 samt Standbild .webp
# Schnitt in Sekunden: ZAP="Anfang Länge Standbild" TELETEXT=… REWIND=… (Standbild = Zeit im Rohvideo)
. "$(dirname "$0")/umgebung.sh"; set -e; L=$1; sprache_ok "$L"; Z=$(realpath "$2")/video; mkdir -p "$Z"
eins() { local n=$1 ab=$2 lang=$3 bild=$4; cp "$W/roh/$n-$L.mp4" "$ROOT/tmp/ein.mp4"
  chroot_ ffmpeg -v error -y -ss "$ab" -i /tmp/ein.mp4 -t "$lang" -an -map_metadata -1 -c:v libx264 -preset slower -crf 27 -maxrate 2600k -bufsize 5200k -profile:v high -level 4.0 -pix_fmt yuv420p -movflags +faststart /tmp/aus.mp4 </dev/null
  chroot_ ffmpeg -v error -y -ss "$bild" -i /tmp/ein.mp4 -frames:v 1 /tmp/bild.png </dev/null
  cp "$ROOT/tmp/aus.mp4" "$Z/$L-$n.mp4"; python3 -c 'import sys; from PIL import Image; Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=80,method=6)' "$ROOT/tmp/bild.png" "$Z/$L-$n.webp"
  rm -f "$ROOT"/tmp/{ein,aus}.mp4 "$ROOT/tmp/bild.png"; ls -la "$Z/$L-$n".*; }
will() { [ -z "${NUR:-}" ] || [ "$NUR" = "$1" ]; }
if will zap; then eins zap ${ZAP:-1 27.4 24.2}; fi
if will teletext; then eins teletext ${TELETEXT:-1 20.5 7}; fi
if will rewind; then eins rewind ${REWIND:-1 21.52 12.3}; fi
