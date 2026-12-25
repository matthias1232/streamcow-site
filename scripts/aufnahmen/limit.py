"""limit.py <de|en|es>: „Limit erreicht“ nachstellen und fotografieren (r-<Sprache>-limit, r-<Sprache>-limit-frei).

Konto auf einen Stream begrenzen, ein zweites Gerät hält einen Sender offen, im Kodi einen anderen
öffnen. Danach gibt das zweite Gerät den Platz frei, und der Sender muss von selbst starten.
Setzt ein aufgesetztes, laufendes Kodi voraus (aufsetzen.sh). Das alte Limit kommt am Ende zurück.
"""
import os,ssl,subprocess,sys,threading,time,urllib.request
from PIL import Image
import api,kodi
from texte import L,t,SENDER as S
GERAET=t("Küche","Kitchen","Cocina")
SCHWARZ=(.5,0,1,.08)   # hier steht der Hinweis, sonst ist der Schirm schwarz
api.login(); c=api.call
def pruefe(r,was):
    if isinstance(r,dict) and "ERR" in r: sys.exit(f"{was}: {r}")
    return r
# zweites Gerät koppeln
p=pruefe(c("POST","/devices/pair/start",{"name":GERAET,"platform":"Android","client":"Kodi","version":"21","widevine":False}),"Kopplung")
pruefe(c("POST","/devices/pair/approve",{"user_code":p["user_code"],"name":GERAET}),"Bestätigung")
TOKEN=pruefe(c("POST","/devices/pair/poll",{"device_code":p["device_code"]}),"Abholen")["token"]
SLUG=subprocess.run([os.environ["DEMO_PG_BIN"]+"/psql","-h","127.0.0.1","-p",os.environ["DEMO_DB_PORT"],"-U",os.environ["USER"],"sc_demo","-Atc",f"select slug from channel where title='{S['weide2']}' and kind='channel' and enabled limit 1"],capture_output=True,text=True).stdout.strip()
nutzer=next(x for x in pruefe(c("GET","/limits"),"Limits") if x["username"]=="demo"); uid,alt=nutzer["user_id"],nutzer["max_streams"]
halten=threading.Event(); halten.set(); belegt=threading.Event()
def halte():
    while halten.is_set():
        r=urllib.request.Request(f"https://127.0.0.1:8443/api/tv/{SLUG}/index.mpd",headers={"X-SC-Device-Token":TOKEN,"X-SC-Client":"kodi-kueche","X-SC-Widevine":"0"})
        try: urllib.request.urlopen(r,context=ssl._create_unverified_context(),timeout=20).read(); belegt.set()
        except Exception as e: print("zweites Gerät:",e,flush=True)
        for _ in range(8):
            if halten.is_set(): time.sleep(.5)
def schirm(n):
    kodi.foto(n); return Image.open(kodi.W/f"shots/{n}.png").convert("L")
def hell(im,ecke):
    w,h=im.size; return sum(im.crop(tuple(round(a*b) for a,b in zip(ecke,(w,h,w,h)))).histogram()[130:])
def hinweis(im): return hell(im,SCHWARZ)>300 and hell(im,(0,.2,1,1))<200
ok=False
try:
    # Ein Gerät mit eigener Sitzung darf immer umschalten: erst warten, bis keine mehr läuft (30 s ohne Abruf)
    kodi.A("stop"); a=time.time()
    while next(x for x in c("GET","/limits") if x["username"]=="demo")["active_streams"]:
        if time.time()-a>90: sys.exit("alte Wiedergabe endet nicht")
        time.sleep(2)
    pruefe(c("PUT",f"/users/{uid}/limits",{"max_streams":1}),"Limit setzen")
    threading.Thread(target=halte,daemon=True).start()
    if not belegt.wait(25): sys.exit("zweites Gerät bekommt keinen Stream")
    print("belegt:",S["weide2"],flush=True); a=time.time(); kodi.spiele(5)
    while time.time()-a<40:
        if hinweis(schirm(f"r-{L}-limit")): ok=True; break
        time.sleep(.3)
    print(f"Hinweis nach {time.time()-a:.1f} s" if ok else "Hinweis kam nicht",flush=True)
    if ok: time.sleep(1); ok=hinweis(schirm(f"r-{L}-limit"))
    halten.clear(); a=time.time()   # Platz frei: der Server beendet die Sitzung nach 30 s ohne Abruf
    while time.time()-a<90:
        if hell(schirm(f"r-{L}-limit-frei"),(0,.2,1,1))>20000: print(f"startet von selbst nach {time.time()-a:.0f} s"); break
        time.sleep(2)
    else: ok=False; print("Sender startet nicht von selbst")
finally:
    halten.clear(); c("PUT",f"/users/{uid}/limits",{"max_streams":alt}); kodi.A("stop")
sys.exit(0 if ok else "FEHLER: limit")
