#!/bin/bash
# video.sh <de|en|es>: Rohvideos zap, teletext und rewind nach roh/ (NUR=teletext: nur dieses); Bildschirm 1280x720, vorher aufsetzen.sh
. "$(dirname "$0")/umgebung.sh"; L=$1; sprache_ok "$L"; cd "$W"
auf() { local n=$1 t=$2; shift 2; chroot_ ffmpeg -v error -y -f x11grab -framerate 25 -draw_mouse 0 -video_size 1280x720 -i "$DEMO_DISPLAY" -t "$t" -c:v libx264 -preset ultrafast -crf 12 "/tmp/$n.mp4" </dev/null & "$@"; wait $!; mv "$ROOT/tmp/$n.mp4" "$W/roh/$n.mp4"; }
python3 "$SKRIPTE/kodi.py" 'r:Settings.SetSettingValue|{"setting":"pvrmenu.displaychannelinfo","value":2}' programm sender:4 s:12 || exit 1
will() { [ -z "${NUR:-}" ] || [ "$NUR" = "$1" ]; }
will zap && auf "zap-$L" 30 python3 "$SKRIPTE/kodi.py" ablauf:zap
# Videotext einmal vorab öffnen: danach liegen die Seiten bereit
will teletext && { python3 "$SKRIPTE/kodi.py" sender:3 s:14 'b:RunScript(pvr.streamcow)' s:8 number2 number0 number0 s:4 number1 number0 number1 s:4 back s:2; auf "teletext-$L" 25 python3 "$SKRIPTE/kodi.py" ablauf:teletext; }
will rewind && { python3 "$SKRIPTE/kodi.py" sender:werbung s:14 "b:RunScript(special://home/addons/pvr.streamcow/resources/lib/teletext/timeline_entry.py,-1)" s:1 back s:3; auf "rewind-$L" 28 python3 "$SKRIPTE/kodi.py" ablauf:rewind; }
python3 "$SKRIPTE/kodi.py" stop; ls -la "$W"/roh/*-"$L".mp4
