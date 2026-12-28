"""zuschnitt.py <de|en|es> <public-Ordner>: Fotos zuschneiden, als WebP nach <Ordner>/img/s-<Sprache>-*.webp.

Bilder der Web-Oberfläche (g-<Sprache>-*) gibt es nur auf Deutsch und Englisch.
"""
import os,sys
from pathlib import Path
from PIL import Image
L,ziel=sys.argv[1],Path(sys.argv[2])/"img"; S=Path(os.environ.get("AUFNAHME_DIR",Path.home()/".cache/sc-demo"))/"shots"
ziel.mkdir(parents=True,exist_ok=True)
SIDE=.177; LEISTE=(0,.6,1,1); ECKE=(998/1920,0,1,388/1080)   # Anteile links/oben/rechts/unten
ZEILEN=(40/1920,760/1080,820/1920,1006/1080)   # linker Teil der Rewind-Leiste, für den Sprachvergleich
def hinweis(im):
    """„Limit erreicht“: nur die Textzeile rechts oben samt schwarzem Rand, sonst wäre sie am Handy unlesbar."""
    x0,y0,x1,y1=im.convert("L").point(lambda v:255*(v>90)).getbbox(); return im.crop((max(0,x0-18),max(0,y0-30),min(im.width,x1+18),y1+30))
J={k:(f"k-{L}-{k}",None) for k in "pair channels guide past show pastplay teletext subs settings recordings timers 247".split()}
J|={"r-open":(f"r-{L}-open",LEISTE),"r-ads":(f"r-{L}-ads",LEISTE),"r-adend":(f"r-{L}-adend",LEISTE),"r-start":(f"r-{L}-start",LEISTE),"r-prev":(f"r-{L}-prev",LEISTE),"r-btn":(f"r-{L}-btn",None),
    "r-result":(f"r-{L}-result",None),"r-taken":(f"r-{L}-taken",None),"r-corner":(f"r-{L}-btn",ECKE),"r-lang":(f"r-{L}-start",ZEILEN),"limit":(f"r-{L}-limit",hinweis)}
if L!="es":
    G={"add":("add",(.6,.005,1,.475)),"providers":("providers",(SIDE,.058,1,.62)),"plexlist":("plexlist",(SIDE,.058,1,.78)),"devices":("devices",(SIDE,.058,.80,.60)),
       "pool":("pool",(SIDE,.058,1,.97)),"prio":("prio",(SIDE,.058,1,.97)),"autorec":("autorec",(SIDE,.058,1,.62)),"proxy":("proxy",(.24,.2,.76,.76)),"dns":("dns",(SIDE,.058,1,.97)),"now":("now",None),"webguide":("guide",None)}
    J|={k:(f"g-{L}-{a}",c) for k,(a,c) in G.items()}
    # Portal für Zuschauer: w-d-* Desktop, w-m-* Handy
    J|={f"w-{k}":(f"w-{L}-d-{k}",c) for k,c in {"player":None,"back":None,"panel":None,"guide":None,"devices":(0,0,1,.66),"downloads":(0,0,1,.665)}.items()}
    J|={f"m-{k}":(f"w-{L}-m-{k}",None) for k in ("login","rail","player","guide")}
nur=set(sys.argv[3:]); fehlt=[]
for n,(f,c) in J.items():
    if nur and n not in nur: continue
    q=S/f"{f}.png"
    if not q.exists(): fehlt.append(q.name); continue
    im=Image.open(q).convert("RGB"); w,h=im.size
    if callable(c): im=c(im)
    elif c: im=im.crop(tuple(round(a*b) for a,b in zip(c,(w,h,w,h))))
    w,h=im.size; b=min(w,1600)
    im.resize((b,round(h*b/w)),Image.LANCZOS).save(ziel/f"s-{L}-{n}.webp",quality=82,method=6)
    im.resize((720,round(h*720/w)),Image.LANCZOS).save(ziel/f"s-{L}-{n}-720.webp",quality=80,method=6); print(n,(b,round(h*b/w)))
if fehlt: sys.exit("fehlt: "+", ".join(fehlt))
