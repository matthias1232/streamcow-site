"""Demo-Kodi über JSON-RPC bedienen: kodi.py aktion [aktion …]

w:FENSTER  s:SEKUNDEN  b:BUILTIN  r:METHODE|{json}  p:NAME (Foto nach shots/)  xN:AKTION (N-mal)
sender:NUMMER|beste  knopf:NAME (Knopf "Qualität" suchen, dabei fotografieren)  programm (warten, bis alles geladen ist)
leiste:NAME:up+up (Rewind-Leiste öffnen, Tasten, Foto; "werbung" = zurück in den letzten Werbeblock, "ende" = vor bis an sein Ende)  ablauf:zap|rewind|teletext (Tastenfolge für die Videos)  sonst: Input-Aktion wie down, select, osd
"""
import json,os,re,shutil,socket,subprocess,sys,time
from pathlib import Path
W=Path(os.environ["AUFNAHME_DIR"]); HIER=Path(__file__).parent
def rpc(m,p={}):
    s=socket.create_connection(("127.0.0.1",int(os.environ["DEMO_RPC_PORT"])),5); s.settimeout(40); s.sendall(json.dumps({"jsonrpc":"2.0","id":7,"method":m,"params":p}).encode()); d=json.JSONDecoder(); b=""
    while True:
        x=s.recv(65536)
        if not x: raise ConnectionError(m)
        b+=x.decode("utf8","replace")
        while b:
            try:o,n=d.raw_decode(b)
            except ValueError:break
            b=b[n:]
            if o.get("id")==7: return o.get("result",o.get("error"))
A=lambda a:rpc("Input.ExecuteAction",{"action":a})
B=lambda v:rpc("Addons.ExecuteAddon",{"addonid":"script.demo","params":[v]})
LEISTE="RunScript(special://home/addons/pvr.streamcow/resources/lib/teletext/timeline_entry.py,-1)"
def sender():
    r=rpc("PVR.GetChannels",{"channelgroupid":"alltv","properties":["channelnumber","broadcastnow"]})
    return r.get("channels",[]) if isinstance(r,dict) else []
def foto(n):
    if (W/"data/bildschirm").read_text().strip()!="1920x1080": return print("kein Foto (Bildschirm für Videos):",n)
    subprocess.run([HIER/"chroot.sh","ffmpeg","-v","error","-f","x11grab","-draw_mouse","0","-video_size","1920x1080","-i",os.environ["DEMO_DISPLAY"],"-frames:v","1","-y","/tmp/s.png"],check=True,stdin=subprocess.DEVNULL)
    (W/"shots").mkdir(exist_ok=True); shutil.copy(W/"root/tmp/s.png",W/f"shots/{n}.png"); print("Foto",n,flush=True)
def programm():
    for _ in range(60):
        c=sender()
        if len(c)>8 and sum(bool(x.get("broadcastnow")) for x in c)>8: return print("Programm geladen:",len(c),"Sender")
        time.sleep(4)
    sys.exit("Programm kommt nicht an")
def knopf(n):
    from PIL import Image
    for _ in range(16):
        foto(n); p=Image.open(W/f"shots/{n}.png").convert("RGB").getpixel((1690,995))
        if p[2]>150 and p[0]<60: return
        A("right"); time.sleep(.6)
    sys.exit("Knopf nicht gefunden")
def label(i): return rpc("XBMC.GetInfoLabels",{"labels":[f"Control.GetLabel({i})"]}).get(f"Control.GetLabel({i})","")
def offen():
    """Rewind-Leiste öffnen und warten, bis sie fertig gezeichnet ist. Vorher würde ▲ den Sender wechseln."""
    B(LEISTE); x="Window.IsActive(script-timeshift.xml)"
    for _ in range(80):
        if rpc("XBMC.GetInfoBooleans",{"booleans":[x]}).get(x) and label(40): return True
        time.sleep(.1)
    return False
WERBUNG=("Werbung bis","Adverts until","Publicidad hasta"); ENDE=("Ende der Werbung","End of adverts","Fin de la publicidad")
def bis(taste,texte,dazu=0):
    """Taste drücken, bis die Zielangabe einen der Texte zeigt; danach noch `dazu`-mal."""
    for _ in range(24):
        A(taste); time.sleep(.22)
        if any(x in label(32) for x in texte):
            for _ in range(dazu): A(taste); time.sleep(.22)
            return True
    return False
def ziel():
    m=re.search(r"\d+:\d\d:\d\d",label(32)); return m and m[0]
def taste(a):
    """Eine Taste und warten, bis die Leiste sie gezeichnet hat (ohne Grafikkarte dauert das)."""
    if a=="werbung": return bis("left",WERBUNG,1)
    if a=="ende": return bis("right",ENDE)
    for _ in range(20):
        vor=ziel()
        if vor: break
        time.sleep(.05)
    if a=="up":   # Sendungsanfang liegt auf einer vollen Minute; ging die Taste verloren, noch einmal
        for _ in range(3):
            A(a)
            for _ in range(18):
                z=ziel()
                if z and z!=vor and z.endswith(":00"): time.sleep(.1); return True
                time.sleep(.05)
        return False
    A(a)
    for _ in range(28):
        if ziel()!=vor: time.sleep(.1); return True
        time.sleep(.05)
    return False
def mit_werbung():
    """Sender, dessen letzter Werbeblock 3 bis 14 Minuten her ist und der davor in derselben Sendung schon einen hatte."""
    bild={2:"quiz",4:"sport",5:"noir",7:"cook",8:"concert"}; w=json.loads((W/"origin/werbung.json").read_text())
    for _ in range(40):
        now=time.time(); gut=[]
        for x in sender():
            b=x.get("broadcastnow") or {}; n=x["channelnumber"]
            if n not in bild or not b: continue
            an=now-(b["progresspercentage"]*b["runtime"]*.6 if b.get("runtime") else 0)
            z=[e for a,e in w[bild[n]] if an<a and e<now]
            if len(z)>1 and 150<now-z[-1]<840 and b["progresspercentage"]<92: gut.append((len(z),n))
        if gut: return max(gut)[1]
        print("warte auf einen passenden Werbeblock",flush=True); time.sleep(30)
    sys.exit("kein Sender mit passendem Werbeblock")
def leiste(n,tasten):
    """Leiste öffnen, Tasten drücken, fotografieren. Nach 1,5 s ohne Taste springt sie: war das Foto zu spät, noch einmal."""
    for _ in range(5):
        nr=mit_werbung(); A("stop"); time.sleep(3); spiele(nr); time.sleep(16)   # stop: sonst läuft eine Rückschau weiter
        if offen(): time.sleep(1.5); A("back"); time.sleep(1)   # Werbemarken laden, danach sind sie sofort da
        if offen():
            sendung=label(12); gut=all([taste(a) for a in tasten.split("+")]); time.sleep(.3); foto(n)
            # Zeigt das Bild, was es soll? ein ▲: noch dieselbe Sendung, zwei: die davor; nur ◀: nicht in der Werbung
            hoch=tasten.count("up"); gut=gut and (hoch==0 or (label(12)==sendung)==(hoch==1)) and ("werbung" in tasten or not any(x in label(32) for x in WERBUNG))
            if gut and label(32): A("back"); time.sleep(1); return
        print("Leiste: noch einmal",n,flush=True); A("back"); A("stop"); time.sleep(3)
    sys.exit(f"Rewind-Leiste nicht erwischt: {n} (Rechner zu stark belastet?)")
def beste(): return min((abs((x.get("broadcastnow") or {}).get("progresspercentage",0)-65),x["channelnumber"]) for x in sender() if x["channelnumber"] in (2,4,5,6,7,8))[1]   # Sendung gut mittendrin
def spiele(nr): print("Sender",nr,rpc("Player.Open",{"item":{"channelid":next(x["channelid"] for x in sender() if x["channelnumber"]==int(nr))}}))
def ablauf(n):
    if n=="zap":
        time.sleep(7)
        for _ in range(4): A("channelup"); time.sleep(5.2)
        time.sleep(2)
    elif n=="teletext":
        time.sleep(2.5); B("RunScript(pvr.streamcow)"); time.sleep(5.5)
        for seite in ("200","101"):
            for z in seite: A("number"+z); time.sleep(.55)
            time.sleep(3.6)
        A("back"); time.sleep(5)
    else:
        time.sleep(2.5); a=time.time(); offen() or sys.exit("Rewind-Leiste geht nicht auf"); time.sleep(max(.3,1.4-time.time()+a))
        bis("left",WERBUNG,1) or sys.exit("Werbeblock nicht getroffen"); time.sleep(1.1); bis("right",ENDE) or sys.exit("Ende der Werbung nicht getroffen"); time.sleep(1.2)
        taste("up"); time.sleep(1); taste("up"); time.sleep(1.1); A("select"); time.sleep(8)
if __name__=="__main__":
    for a in sys.argv[1:]:
        k,_,v=a.partition(":")
        if k=="w": print(rpc("GUI.ActivateWindow",{"window":v}))
        elif k[0]=="x" and k[1:].isdigit():
            for _ in range(int(k[1:])): A(v); time.sleep(.5)
        elif k=="s": time.sleep(float(v))
        elif k=="p": foto(v)
        elif k=="b": B(v); time.sleep(1.5)
        elif k=="r": m,_,q=v.partition("|"); print(json.dumps(rpc(m,json.loads(q or "{}")),ensure_ascii=False)[:1500])
        elif k=="programm": programm()
        elif k=="knopf": knopf(v)
        elif k=="ablauf": ablauf(v)
        elif k=="sender":
            spiele(beste() if v=="beste" else mit_werbung() if v=="werbung" else v)
        elif k=="leiste": n,_,q=v.partition(":"); leiste(n,q)
        else: A(a); time.sleep(.6)
