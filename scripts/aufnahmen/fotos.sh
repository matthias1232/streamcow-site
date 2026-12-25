#!/bin/bash
# fotos.sh <de|en|es>: alle Kodi-Bilder nach shots/ (k-<Sprache>-*, r-<Sprache>-*); Bildschirm 1920x1080
. "$(dirname "$0")/umgebung.sh"; L=$1; sprache_ok "$L"; export DEMO_LANG=$L; cd "$W"
T='b:RunScript(special://home/addons/pvr.streamcow/resources/lib/teletext'; G='b:PVR.EpgGridControl'; B="$G(-12)"
k() { python3 "$SKRIPTE/kodi.py" "$@" || { echo "FEHLER: kodi.py $*" >&2; exit 1; }; }
rm -f data/hotel
# Film mit Untertitel, Videotext, Aufnahmen, Timer, Einstellungen
k stop s:1 w:home sender:5 s:16 'r:Player.SetSubtitle|{"playerid":1,"subtitle":0,"enable":true}' s:12 "p:k-$L-subs" 'r:Player.SetSubtitle|{"playerid":1,"subtitle":"off"}' osd s:2 "p:k-$L-osd" back s:1
k sender:3 s:14 'b:RunScript(pvr.streamcow)' s:12 "p:k-$L-teletext" back s:1 stop s:2 w:tvrecordings s:3 down "p:k-$L-recordings" w:tvtimers s:3 down "p:k-$L-timers" w:home 'b:Addon.OpenSettings(pvr.streamcow)' s:3 down down select s:3 "p:k-$L-settings" back back
# Senderliste, Programm, Rückschau, Plex-Sender
k sender:6 s:10 stop s:2 w:home s:1 w:tvchannels s:4 "p:k-$L-channels" w:tvguide s:5 "p:k-$L-guide" "$B" "$B" "$B" "$B" s:2 "p:k-$L-past" select s:3 right s:1 "p:k-$L-show" select s:20 osd s:2 "p:k-$L-pastplay" back stop s:2 w:tvguide s:5 "$G(NextGroup)" "$G(NextGroup)" s:4 "$G(CurrentProgramme)" s:3 "p:k-$L-247" "$G(PreviousGroup)" "$G(PreviousGroup)" w:home
# Rewind-Leiste
k "leiste:r-$L-open:left+left+left+left+left+left+left+left+left" "leiste:r-$L-start:up" "leiste:r-$L-prev:up+up"
# Knopf "Qualität" in der Player-Leiste, erkannt an der blauen Markierung
k sender:6 s:16 osd s:2 "knopf:r-$L-btn" back s:1
# Verbindungstest über eine absichtlich gebremste Leitung
touch data/hotel; k sender:5 s:16 "$T/quality_entry.py,osd)" s:3 down down down select s:19 "p:r-$L-result" select s:1 "p:r-$L-taken" back stop; rm -f data/hotel
echo "Fotos: $W/shots"
