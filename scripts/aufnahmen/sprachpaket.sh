#!/bin/bash
# Kodi-Sprachpakete für die Aufnahmen einspielen (en_gb bringt Kodi selbst mit).
. "$(dirname "$0")/umgebung.sh"; set -e; URL=https://mirrors.kodi.tv/addons/omega
[ -f "$ROOT/usr/share/kodi/addons/resource.language.en_gb/addon.xml" ] && echo "en_gb: vorhanden (Kodi)"
for l in de_de es_es; do n=resource.language.$l; Z=$KODI_HOME/addons/$n
  if [ ! -f "$Z/addon.xml" ]; then
    v=$(curl -fsSL "$URL/$n/" | grep -oE "$n-[0-9.]+\.zip" | sort -uV | tail -1); T=$(mktemp -d); curl -fsSL -o "$T/p.zip" "$URL/$n/$v"
    python3 -I -c 'import sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); assert all(x.startswith(sys.argv[3]+"/") and ".." not in x for x in z.namelist()); z.extractall(sys.argv[2])' "$T/p.zip" "$T/x" "$n"
    cp -r "$T/x/$n" "$Z"; rm -r "$T"
  fi
  echo "$l: $(grep -oE '^ *version="[^"]+"' "$Z/addon.xml" | head -1 | tr -d ' ')"
done
