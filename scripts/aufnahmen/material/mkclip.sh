#!/bin/bash
# Bewegte Fassung einzelner Kanäle: motive/clip-<Name>.mp4 in Schleife als DASH-Segmente
. "$(dirname "$0")/../umgebung.sh"; cd "$W"; R=$ROOT/tmp/mk
for k in sport noir space cook concert; do mkdir -p $R/$k/e; rm -f $R/$k/e/*; cp motive/clip-$k.mp4 $R/$k/clip.mp4
chroot_ ffmpeg -v error -y -i /tmp/mk/$k/clip.mp4 -map 0:v:0 -frames:v 144 -r 24 -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p /tmp/mk/$k/one.mp4 </dev/null
chroot_ ffmpeg -v error -y -stream_loop 7 -i /tmp/mk/$k/one.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo -map 0:v -map 1:a -t 48 -r 24 -c:v libx264 -preset medium -crf 20 -maxrate 5M -bufsize 8M -g 48 -keyint_min 48 -sc_threshold 0 -bf 0 -pix_fmt yuv420p -tag:v avc1 -video_track_timescale 90000 -c:a aac -b:a 128k -f dash -seg_duration 8 -use_template 1 -use_timeline 0 -init_seg_name 'i$RepresentationID$.mp4' -media_seg_name 'c$RepresentationID$-$Number%02d$.m4s' /tmp/mk/$k/e/x.mpd </dev/null
mkdir -p seg_old/$k; [ -e seg_old/$k/d ] || cp -r origin/seg/$k/d seg_old/$k/; cp $R/$k/e/* origin/seg/$k/d/; ls $R/$k/e | wc -l; grep -o 'timescale="[0-9]*"' $R/$k/e/x.mpd | sort -u | tr '\n' ' '
done
