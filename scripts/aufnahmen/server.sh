#!/bin/bash
# StreamCow-Server der Demo (neu) starten
. "$(dirname "$0")/umgebung.sh"; dienst_aus server; sleep 2; cd "$W/srv/backend"
dienst server "$VPY" -m uvicorn --app-dir "$SKRIPTE" demo_app:app --host 127.0.0.1 --port 8443 --ssl-keyfile "$W/data/k.pem" --ssl-certfile "$W/data/c.pem"
for i in $(seq 60); do curl -sk -m3 -o /dev/null https://127.0.0.1:8443/ && exit 0; sleep 2; done; echo "Server kommt nicht hoch, siehe $W/server.log" >&2; exit 1
