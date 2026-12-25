"""Fertige und geplante Aufnahmen, eine Serienregel"""
import json,os,subprocess,sys,urllib.request,ssl,api
from texte import L,t,SENDER as S,KOMPAKT,KRIMI,KINDER,KOCHEN,LIGA,ALL,KAP,GLOCKE
api.login(); c=api.call
def sql(q): return subprocess.run([os.environ["DEMO_PG_BIN"]+"/psql","-h","127.0.0.1","-p",os.environ["DEMO_DB_PORT"],"-U",os.environ["USER"],"sc_demo","-Atc",q],capture_output=True,text=True).stdout.strip()
T=[l.split("=",1)[1].strip() for l in open(os.environ["AUFNAHME_DIR"]+"/root/home/k/.kodi/userdata/addon_data/pvr.streamcow/pairing.conf") if l.startswith("token")][0]
CH={x['title']:x['id'] for x in c("GET","/mapping/overview")["channels"]}
for ch,ti,lo,hi in ((S["news"],KOMPAKT,"-1 day","-1 hour"),(S["kids"],KINDER,"-2 days","-1 day"),(S["koch"],KOCHEN,"-3 days","-2 day"),(S["sport"],LIGA,"10 minutes","2 days"),(S["doku"],ALL,"1 hour","2 days"),(S["kino"],KAP,"1 hour","2 days")):
    e=sql(f"select id from epg_programme where channel_id={CH[ch]} and title='{ti}' and start>now()+interval '{lo}' and start<now()+interval '{hi}' order by start limit 1")
    if not e: sys.exit(f"keine Sendung {ti!r} auf {ch!r}")
    r=urllib.request.Request("https://127.0.0.1:8443/api/client/v1/dvr",json.dumps({"channel":CH[ch],"event":int(e)}).encode(),{"Content-Type":"application/json","X-SC-Device-Token":T,"X-SC-Client":"kodi","X-SC-Widevine":"0"})
    print(ch,urllib.request.urlopen(r,context=ssl._create_unverified_context()).status)
print(sql("update dvr_entry set state='completed', files_start=start, files_stop=stop, filesize=(extract(epoch from stop-start)*310000)::bigint, duration=extract(epoch from stop-start)::int where start<now()"))
r=c("POST","/dvr-autorecs",{"name":KRIMI,"title":KRIMI,"enabled":True}); print(str(r)[:300])
