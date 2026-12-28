#!/bin/bash
# video.sh <de|en|es>: Rohvideos zap und rewind nach roh/ (NUR=rewind lässt zap weg); Bildschirm 1280x720, vorher aufsetzen.sh
. "$(dirname "$0")/umgebung.sh"; L=$1; sprache_ok "$L"; cd "$W"
auf() { local n=$1 t=$2; shift 2; chroot_ ffmpeg -v error -y -f x11grab -framerate 25 -draw_mouse 0 -video_size 1280x720 -i "$DEMO_DISPLAY" -t "$t" -c:v libx264 -preset ultrafast -crf 12 "/tmp/$n.mp4" </dev/null & "$@"; wait $!; mv "$ROOT/tmp/$n.mp4" "$W/roh/$n.mp4"; }
python3 "$SKRIPTE/kodi.py" 'r:Settings.SetSettingValue|{"setting":"pvrmenu.displaychannelinfo","value":2}' programm sender:4 s:12 || exit 1
[ "${NUR:-zap}" = zap ] && auf "zap-$L" 30 python3 "$SKRIPTE/kodi.py" ablauf:zap
python3 "$SKRIPTE/kodi.py" sender:werbung s:14 "b:RunScript(special://home/addons/pvr.streamcow/resources/lib/teletext/timeline_entry.py,-1)" s:1 back s:3; auf "rewind-$L" 28 python3 "$SKRIPTE/kodi.py" ablauf:rewind
python3 "$SKRIPTE/kodi.py" stop; ls -la "$W"/roh/*-"$L".mp4
