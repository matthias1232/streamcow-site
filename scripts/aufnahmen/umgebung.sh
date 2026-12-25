# Gemeinsame Einstellungen, von allen Skripten eingelesen. Eigene Ports und eigenes Display:
# neben der Aufnahme dürfen andere Kodis laufen.
SKRIPTE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
export AUFNAHME_DIR=${AUFNAHME_DIR:-$HOME/.cache/sc-demo}
export DEMO_RPC_PORT=${DEMO_RPC_PORT:-9119} DEMO_WEB_PORT=${DEMO_WEB_PORT:-8119} DEMO_ES_PORT=${DEMO_ES_PORT:-9817}
export DEMO_DISPLAY=${DEMO_DISPLAY:-:87} DEMO_DB_PORT=${DEMO_DB_PORT:-55439}
W=$AUFNAHME_DIR; ROOT=$W/root; KODI_HOME=$ROOT/home/k/.kodi
[ -f "$W/env" ] || { echo "Es fehlt $W/env (Vorlage: $SKRIPTE/env.beispiel)" >&2; exit 1; }
. "$W/env"
export PYTHONDONTWRITEBYTECODE=1 PYTHONPATH=$SKRIPTE${PYTHONPATH:+:$PYTHONPATH}

# Prozesse NUR über das eigene chroot finden, nie über den Namen (sonst trifft es fremde Kodis).
eigene() {
  local p
  for p in $(pgrep -u "$(id -u)" . ); do
    [ "$(readlink "/proc/$p/root" 2>/dev/null)" = "$ROOT" ] && [ "$(cat "/proc/$p/comm" 2>/dev/null)" = "$1" ] && echo "$p"
  done
  return 0
}
beende() {
  local p i; p=$(eigene "$1"); [ -z "$p" ] && return 0
  kill $p 2>/dev/null; for i in $(seq 20); do [ -z "$(eigene "$1")" ] && return 0; sleep .5; done
  kill -9 $(eigene "$1") 2>/dev/null; return 0
}
# Hintergrunddienst mit PID-Datei
dienst() { local n=$1; shift; setsid nohup "$@" >"$W/$n.log" 2>&1 </dev/null & echo $! >"$W/data/$n.pid"; }
dienst_aus() { local f=$W/data/$1.pid; [ -f "$f" ] && kill "$(cat "$f")" 2>/dev/null; rm -f "$f"; return 0; }
sprache_ok() { case $1 in de|en|es) ;; *) echo "Sprache: de, en oder es" >&2; exit 1 ;; esac; }
sql() { "$DEMO_PG_BIN/psql" -h 127.0.0.1 -p "$DEMO_DB_PORT" -U "$USER" "${DB:-sc_demo}" "$@"; }
chroot_() { "$SKRIPTE/chroot.sh" "$@"; }
