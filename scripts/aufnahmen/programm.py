"""Playlists, XMLTV und Logos der erfundenen Sender. Aufruf: programm.py de|en|es"""
import json,os,time,datetime as dt
from html import escape
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
from texte import L,t,SENDER as S,KOMPAKT,KRIMI,KINDER,KOCHEN,LIGA,ALL,KAP,GLOCKE
W=Path(os.environ["AUFNAHME_DIR"]); O=W/"origin"; B="http://127.0.0.1:18001"
# key,Name,Kürzel,Farbe,Bild,Gruppe,Programm[(Titel,Untertitel,Minuten,Text)]
CH=[
("weide1",S["weide1"],"1","#2f7d3b","alps",t("Vollprogramm","General","General"),[
 (t("Almwetter","Alpine Weather","El tiempo en la sierra"),"",15,t("Wo die Sonne auf frisches Gras trifft.","Where sunshine meets fresh grass.","Donde el sol se encuentra con la hierba fresca.")),
 (t("Morgenmuh","Morning Moo","Buenos muudías"),t("Der frühe Wiederkäuer","The early grazer","A quien madruga, hierba fresca"),75,t("Gespräche, Musik und warme Milch.","Talk, music and warm milk.","Charlas, música y leche tibia.")),
 (t("Hoch oben","High Up There","En lo más alto"),t("Ein Jahr auf der Alm","A year in the alps","Un año en la montaña"),50,t("Naturfilm über das Leben zwischen Gipfel und Gatter.","Nature film about life between peak and paddock.","Documental sobre la vida entre la cumbre y el cercado.")),
 (KRIMI,t("Folge 214","Episode 214","Episodio 214"),90,t("Kommissarin Rosa ermittelt im Heumilch-Milieu.","Inspector Rosa investigates the hay-milk underworld.","La inspectora Rosa investiga los bajos fondos del heno."))]),
("weide2",S["weide2"],"2","#1d6a8c","quiz",t("Vollprogramm","General","General"),[
 (t("Wer wird Milchionär?","Who Wants to Be a Milkionaire?","El gran cántaro"),t("Mit Publikumsglocke","Ask the herd","Con el cencerro del público"),60,t("Zwei Kandidatinnen, fünfzehn Fragen, ein Fass Rahm.","Two contestants, fifteen questions, one barrel of cream.","Dos concursantes, quince preguntas, un barril de nata.")),
 (t("Dalli Kalbi","The Calf Is Right","Adivina, ternero"),"",45,t("Schnelles Raten mit prominenten Paarhufern.","Fast guessing with celebrity hooves.","Adivinanzas rápidas con pezuñas famosas.")),
 (t("Rind im Rampenlicht","Cattle Got Talent","Vacas con talento"),t("Halbfinale","Semi-final","Semifinal"),105,t("Zehn Talente, drei strenge Jurorinnen.","Ten talents, three strict judges.","Diez talentos, tres juezas severas."))]),
("news",S["news"],"24","#b3261e","news",t("Nachrichten","News","Noticias"),[
 (KOMPAKT,"",15,t("Die Lage im Stall in 15 Minuten.","The barn in fifteen minutes.","El establo en quince minutos.")),
 (t("Rundblick","World Herd Report","El mundo del rebaño"),t("Mit Berta Braun","With Daisy Brown","Con Berta Parda"),45,t("Nachrichten, Hintergründe und Futterpreise.","News, background and feed prices.","Noticias, análisis y precios del pienso.")),
 (t("Der Ochsentalk","The Bull Pen","La tertulia del buey"),"",60,t("Streitgespräch am runden Trog.","Debate around the trough.","Debate en torno al comedero."))]),
("sport",S["sport"],"S","#e07b00","sport",t("Sport","Sports","Deportes"),[
 (LIGA,t("FC Almrausch – SV Heuboden","Alpine United v Hayloft City","Atlético Pradera – Deportivo Pajar"),120,t("Das Spitzenspiel unter Flutlicht.","The big match under floodlights.","El gran partido, bajo los focos.")),
 (t("Hufe & Tore","Hooves & Goals","Pezuñas y goles"),"",30,t("Alle Treffer des Spieltags.","Every goal of the day.","Todos los goles de la jornada.")),
 (t("Skispringen vom Stalldach","Barn Roof Ski Jumping","Saltos desde el tejado"),"",90,t("Weltcup mit weicher Landung.","World Cup with a soft landing.","Copa del Mundo con aterrizaje blando."))]),
("kino",S["kino"],"K","#5b3a8c","noir",t("Film","Movies","Cine"),[
 (GLOCKE,"1948",110,t("Eine Detektivin, eine Gasse, zu viel Regen.","A detective, an alley, too much rain.","Una detective, un callejón, demasiada lluvia.")),
 (t("Die Weide der Verdammten","Pasture of the Damned","El prado maldito"),"1976",97,t("Nachts bewegt sich etwas im Klee.","Something moves in the clover at night.","De noche, algo se mueve entre los tréboles.")),
 (KAP,"1962",128,t("Abenteuerfilm auf hoher See.","Adventure on the high seas.","Aventura en alta mar."))]),
("koch",S["koch"],"H","#c2410c","cook",t("Lifestyle","Lifestyle","Estilo de vida"),[
 (KOCHEN,t("Schnelle Gräserpfanne","Quick grass stir-fry","Salteado rápido de hierbas"),30,t("Fünf Zutaten, eine Pfanne.","Five ingredients, one pan.","Cinco ingredientes, una sartén.")),
 (t("Die große Heuprobe","The Great Hay Tasting","La gran cata de heno"),"",60,t("Zwölf Sorten, ein klarer Sieger.","Twelve varieties, one clear winner.","Doce variedades, un claro ganador.")),
 (t("Stall oder Loft?","Barn or Loft?","¿Establo o loft?"),"",45,t("Umbau mit begrenztem Budget.","A makeover on a budget.","Una reforma con poco presupuesto."))]),
("musik",S["musik"],"R","#be185d","concert",t("Musik","Music","Música"),[
 (t("Live auf der Wiese","Live from the Meadow","En vivo desde el prado"),"The Rolling Cows",85,t("Konzertmitschnitt mit Kuhglocke.","Concert recording. More cowbell.","Concierto grabado, con más cencerro.")),
 (t("Glockenspiel","Cowbell Charts","Lista de cencerros"),"",60,t("Die Hits der Woche.","Hits of the week.","Los éxitos de la semana."))]),
("kids",S["kids"],"KK","#0e9f6e","kids",t("Kinder","Kids","Infantil"),[
 (KINDER,t("Gummistiefel für alle","Boots for everyone","Botas para todos"),25,t("Drei Kälber und ein Regentag.","Three calves and a rainy day.","Tres terneros y un día de lluvia.")),
 (t("Frag die Kuh","Ask the Cow","Pregúntale a la vaca"),"",20,t("Warum ist Milch weiß?","Why is milk white?","¿Por qué la leche es blanca?")),
 (t("Mika Mondkalb","Mika Mooncalf","Mika, la ternera lunar"),"",25,t("Abenteuer im Weltall.","Adventures in space.","Aventuras en el espacio."))]),
("doku",S["doku"],"CC","#1e3a8a","space",t("Doku","Documentary","Documental"),[
 (ALL,t("Der weite Weg zur Milchstraße","The long way to the Milky Way","El largo camino a la Vía Láctea"),55,t("Wie die erste Rinderbesatzung startete.","How the first bovine crew took off.","Así despegó la primera tripulación bovina.")),
 (t("Ozeane","Oceans","Océanos"),t("Im Sturm","In the storm","En la tormenta"),50,t("Mit Kapitänin Hilde ums Kap.","Around the cape with Captain Hilda.","Rodeando el cabo con la capitana Hilda."))]),
]
def logo(k,s,c):
    im=Image.new("RGBA",(512,512),(0,0,0,0)); d=ImageDraw.Draw(im); d.rounded_rectangle((16,16,496,496),110,fill=c)
    f=ImageFont.truetype(str(W/"root/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"),{1:330,2:230}[len(s)])
    d.text((256,262),s,font=f,fill="white",anchor="mm"); im.save(O/f"logo-{k}.png")
for k,n,s,c,*_ in CH: logo(k,s,c)
for k in {c[4] for c in CH}: 
    im=Image.open(W/f"motive/{k}.png").convert("RGB"); im.resize((960,640)).crop((0,50,960,590)).save(O/f"pic-{k}.png")
def m3u(src,skip=(),suffix="",days=7):
    o=[f'#EXTM3U url-tvg="{B}/files/epg.xml" ']
    for k,n,s,c,img,g,_ in CH:
        if k in skip: continue
        nm={"a":n,"b":t("DE: ","","")+n,"c":n.replace(" HD","")+" SD"}[src]; o+=[f'#EXTINF:-1 tvg-id="{k}.demo" tvg-logo="{B}/files/logo-{k}.png" group-title="{g}",{nm}',f"{B}/{src}/{img}/index.mpd"]
    (O/f"{src}.m3u").write_text("\n".join(o)+"\n")
m3u("a"); m3u("b",("doku",)); m3u("c",("weide2","musik","koch"),"",2)
now=int(time.time()); s0=(now//86400-8)*86400; x=['<?xml version="1.0" encoding="UTF-8"?><tv>']
f=lambda v:dt.datetime.fromtimestamp(v,dt.timezone.utc).strftime("%Y%m%d%H%M%S +0000")
for k,n,s,c,*_ in CH: x.append(f'<channel id="{k}.demo"><display-name>{escape(n)}</display-name><icon src="{B}/files/logo-{k}.png"/></channel>')
# Werbeblöcke (Unix-Zeit) je Bild; quelle.py sendet sie als Schnittmarken. Nachrichten und Kinder bleiben werbefrei.
WERBUNG={}
def werbung(img,v,m):
    a=17
    while a+7<m-5: d=300+60*((v//60+a)%3); WERBUNG.setdefault(img,[]).append([v+a*60,v+a*60+d]); a+=25
for j,(k,n,s,c,img,g,pr) in enumerate(CH):
    v=s0+j*300; i=j
    while v<now+4*86400:
        T,U,m,D=pr[i%len(pr)]; i+=1
        if k not in ("news","kids"): werbung(img,v,m)
        x.append(f'<programme channel="{k}.demo" start="{f(v)}" stop="{f(v+m*60)}"><title>{escape(T)}</title>'+(f"<sub-title>{escape(U)}</sub-title>" if U else "")+f'<desc>{escape(D)}</desc><category>{escape(g)}</category><icon src="{B}/files/pic-{img}.png"/></programme>'); v+=m*60
(O/"werbung.json").write_text(json.dumps(WERBUNG))
(O/"epg.xml").write_text("\n".join(x+["</tv>"]))
for i,(s,c) in enumerate((("M","#a16207"),("A","#0f766e"),("KT","#be185d")),1): logo(f"p{i}",s,c)
im=Image.open(W/"motive/barn.png").convert("RGB"); im.resize((960,640)).crop((0,50,960,590)).save(O/"pic-barn.png")
