#!/bin/bash
# plugin.sh <pvr.streamcow-…-linux-x86_64.zip>: Plugin ins Demo-Kodi einspielen; alte Fassung liegt danach in plugin-alt/
. "$(dirname "$0")/umgebung.sh"; set -e; Z=$(realpath "$1"); T=$(mktemp -d "$W/plugin.XXXX")
python3 -I - "$Z" "$T" <<'P'
import sys,zipfile,re
z=zipfile.ZipFile(sys.argv[1]); n=z.namelist()
assert all(x.startswith("pvr.streamcow/") and ".." not in x for x in n),"ZIP enthält nicht (nur) pvr.streamcow/"
lib=re.search(r'library_linux="([^"]+)"',z.read("pvr.streamcow/addon.xml").decode())
so=[x for x in n if re.search(r"\.so(\.[\d.]+)?$",x)]; assert so and lib,"kein Linux-Paket"
b=z.open(next(x for x in so if x.endswith(lib[1]))).read(20); assert b[:4]==b"\x7fELF" and b[18]==0x3E,"Bibliothek ist nicht x86_64"
z.extractall(sys.argv[2])
P
beende kodi.bin; A=$KODI_HOME/addons/pvr.streamcow
[ -d "$A" ] && { rm -rf "$W/plugin-alt"; mv "$A" "$W/plugin-alt"; }
mv "$T/pvr.streamcow" "$A"; rmdir "$T"; chmod -R u+rwX "$A"
fehlt=$(chroot_ ldd "$(ls "$A"/*.so* | head -1 | sed "s#^$ROOT##")" | grep 'not found' || true); [ -z "$fehlt" ] || { echo "Bibliotheken fehlen: $fehlt" >&2; exit 1; }
rm -rf "$KODI_HOME/addons/skin.estuary"   # vom Plugin ergänzte Skin-Kopie: legt die neue Fassung selbst an
echo "Plugin $(grep -oE '^ *version="[^"]+"' "$A/addon.xml" | head -1 | tr -d ' '), Sprachen: $(ls "$A/resources/language" | sed 's/resource.language.//' | tr '\n' ' ')"
