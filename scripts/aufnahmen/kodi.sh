#!/bin/bash
# Demo-Kodi (neu) starten und warten, bis es antwortet
. "$(dirname "$0")/umgebung.sh"; beende kodi.bin; sleep 1
printf '<advancedsettings version="1.0"><loglevel>1</loglevel><splash>false</splash><jsonrpc><tcpport>%s</tcpport></jsonrpc></advancedsettings>\n' "$DEMO_RPC_PORT" >"$KODI_HOME/userdata/advancedsettings.xml"
python3 - "$KODI_HOME/userdata/guisettings.xml" "$DEMO_WEB_PORT" "$DEMO_ES_PORT" "${DEMO_LANG:-}" <<'P'
import re,sys
f,web,es,lang=sys.argv[1:]; s=open(f,encoding="utf8").read()
def setze(k,v):
    global s
    neu=f'<setting id="{k}">{v}</setting>'; s,n=re.subn(rf'<setting id="{re.escape(k)}"[^>]*?(/>|>[^<]*</setting>)',lambda m:neu,s)
    if not n: s=s.replace("</settings>",f"    {neu}\n</settings>")
setze("services.webserverport",web); setze("services.esport",es)
setze("pvrrecord.timernotifications","false")   # sonst liegen Hinweise über den Bildern
if lang:
    pack,land={"de":("de_de","Deutschland"),"en":("en_gb","USA (12h)"),"es":("es_es","España (24 horas)")}[lang]
    setze("locale.language","resource.language."+pack); setze("locale.country",land)
open(f,"w",encoding="utf8").write(s)
P
dienst kodi "$SKRIPTE/chroot.sh" KODI_HOME=/usr/share/kodi KODI_BIN_HOME=/usr/lib/x86_64-linux-gnu/kodi /usr/lib/x86_64-linux-gnu/kodi/kodi.bin --standalone --windowing=x11
for i in $(seq 60); do sleep 2; python3 "$SKRIPTE/kodi.py" 'r:JSONRPC.Ping' 2>/dev/null | grep -q pong && exit 0; done; echo "Kodi antwortet nicht auf Port $DEMO_RPC_PORT, siehe $W/kodi.log" >&2; exit 1
