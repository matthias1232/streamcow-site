#!/bin/bash
. "$(dirname "$0")/../umgebung.sh"; cd "$W/origin"; R=$ROOT/tmp/mk; FF="$SKRIPTE/chroot.sh ffmpeg"
for k in ${@:-news alps sport noir cook space kids concert quiz sea}; do mkdir -p $R/$k/d seg/$k/d; cp seg/$k/*.ts $R/$k/ ; ls $R/$k/*.ts | sed 's#.*/#file /tmp/mk/'$k'/#' > $R/$k/l.txt
 $FF -v error -y -f concat -safe 0 -i /tmp/mk/$k/l.txt -f lavfi -i anullsrc=r=48000:cl=stereo -map 0:v -map 1:a -t 56 -c:v copy -tag:v avc1 -c:a aac -b:a 128k -f dash -seg_duration 8 -use_template 1 -use_timeline 0 -init_seg_name 'i$RepresentationID$.mp4' -media_seg_name 'c$RepresentationID$-$Number%02d$.m4s' /tmp/mk/$k/d/x.mpd </dev/null 2>&1 | grep -v resolve
 cp $R/$k/d/* seg/$k/d/; ls seg/$k/d | wc -l; done
