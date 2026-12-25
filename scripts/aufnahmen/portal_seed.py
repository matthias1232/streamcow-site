"""Zuschauer für das Portal: Paket, Konto, zwei Geräte, eigene Aufnahmen. Alles erfunden. Setzt aufsetzen.sh voraus."""
import json,os,ssl,subprocess,sys,urllib.request
import api
from texte import L,t,SENDER as S,KINDER,KOCHEN,LIGA
NAME=t("resi","daisy","rosita"); c=api.call; api.login()
def pruefe(r,was):
    if isinstance(r,dict) and "ERR" in r: sys.exit(f"{was}: {r}")
    return r
def sql(q): return subprocess.run([os.environ["DEMO_PG_BIN"]+"/psql","-h","127.0.0.1","-p",os.environ["DEMO_DB_PORT"],"-U",os.environ["USER"],"sc_demo","-Atc",q],capture_output=True,text=True).stdout.strip()
if sql(f"select 1 from user_account where username='{NAME}'"): sys.exit(print("Zuschauer gibt es schon:",NAME))
paket=pruefe(c("POST","/packages",{"name":t("Familie","Family","Familia"),"portal_login":True,"max_devices":5,"max_stream_access":2,"max_streams":3,"live_tv":True,"epg":True,"catchup":True,"recordings":True,"p247":True,"downloads":True,"all_channels":True}),"Paket")
konto=pruefe(c("POST","/accounts",{"username":NAME,"password":os.environ["DEMO_PASSWORD"],"role":"user","package_id":paket["id"]}),"Konto")
uid=konto.get("id") or konto.get("user_id")
for n,p in ((t("Wohnzimmer","Living room","Salón"),"Android TV"),(t("Küche","Kitchen","Cocina"),"Linux")):
    q=pruefe(c("POST","/devices/pair/start",{"name":n,"platform":p,"client":"Kodi","version":"21","widevine":False}),"Kopplung")
    pruefe(c("POST","/devices/pair/approve",{"user_code":q["user_code"],"name":n,"user_id":uid}),"Bestätigung")
    TOKEN=pruefe(c("POST","/devices/pair/poll",{"device_code":q["device_code"]}),"Abholen")["token"]
CH={x['title']:x['id'] for x in c("GET","/mapping/overview")["channels"]}
for ch,ti,lo,hi in ((S["kids"],KINDER,"-2 days","-1 day"),(S["koch"],KOCHEN,"-3 days","-2 day"),(S["sport"],LIGA,"10 minutes","2 days")):
    e=sql(f"select id from epg_programme where channel_id={CH[ch]} and title='{ti}' and start>now()+interval '{lo}' and start<now()+interval '{hi}' order by start desc limit 1")
    r=urllib.request.Request("https://127.0.0.1:8443/api/client/v1/dvr",json.dumps({"channel":CH[ch],"event":int(e)}).encode(),{"Content-Type":"application/json","X-SC-Device-Token":TOKEN,"X-SC-Client":"kodi","X-SC-Widevine":"0"})
    print(ch,urllib.request.urlopen(r,context=ssl._create_unverified_context()).status)
sql("update dvr_entry set state='completed', files_start=start, files_stop=stop, filesize=(extract(epoch from stop-start)*310000)::bigint, duration=extract(epoch from stop-start)::int where start<now()")
print("Zuschauer:",NAME,"Paket:",paket["name"])
