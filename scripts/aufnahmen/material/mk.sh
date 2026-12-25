#!/bin/bash
# Je Bild 60 s Kamerafahrt, 6-s-Segmente, 720p25, Ton leise. Ausgabe seg/<name>/NN.ts
. "$(dirname "$0")/../umgebung.sh"; I=$W/motive; F="$SKRIPTE/chroot.sh ffmpeg"; R=$ROOT/tmp/mk; cd "$W/origin"; mkdir -p $R
n=0; for k in news alps sport noir cook space kids concert quiz sea; do n=$((n+1))
 cp $I/$k.png $R/; mkdir -p seg/$k $R/$k
 nohup $F -v error -y -loop 1 -framerate 25 -i /tmp/mk/$k.png -f lavfi -i "sine=frequency=$((180+n*20)):sample_rate=48000,volume=0.02" -t 60 \
 -vf "scale=2880:-2,crop=2880:1620,zoompan=z='1.12+0.07*sin(2*PI*on/1500)':x='(iw-iw/zoom)*(0.5+0.45*sin(2*PI*on/1500+$n))':y='(ih-ih/zoom)*(0.5+0.4*cos(2*PI*on/1500+$n))':d=1:s=1280x720:fps=25,format=yuv420p" \
 -c:v libx264 -preset veryfast -crf 21 -maxrate 5M -bufsize 8M -g 50 -keyint_min 50 -sc_threshold 0 -bf 0 -c:a aac -b:a 128k -ac 2 \
 -f segment -segment_time 6 -segment_format mpegts -reset_timestamps 1 /tmp/mk/$k/%02d.ts </dev/null && cp $R/$k/*.ts seg/$k/ && ls seg/$k | wc -l
done
