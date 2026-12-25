"""Sender übernehmen und Plex-Sender 24/7 anlegen"""
import asyncio,api
from texte import L,t,SENDER as S,KOMPAKT,KRIMI,KINDER,KOCHEN,LIGA,ALL,KAP,GLOCKE
from api import call
api.login()
for i in (1,2): print(call("POST",f"/custom/networks/{i}/import",{"hide_non_tv":False}))
from sqlalchemy import select
from streamcow.core.db import SessionFactory
from streamcow.core.crypto import encrypt
from streamcow.models.channel import Channel
from streamcow.models.media import PlexAccount,PlaylistItem,PlexUser
from streamcow.plex import schedule
P=[(t("Muhvie Night","Moovie Night","Noche de Muuvies"),"Resi",[(GLOCKE,1948,110,"noir"),(KAP,1962,128,"sea"),(ALL,2019,112,"space"),(t("Muh Impossible","Moossion Impossible","Muusión imposible"),1996,118,"sport"),(t("Zurück in den Stall","Back to the Barn","Regreso al establo"),1985,116,"barn")]),
   (t("Alle Folgen Almklinik","Alpine Clinic Marathon","Maratón Clínica Alpina"),"Berta",[(t("Almklinik","Alpine Clinic","Clínica Alpina"),2021,44,"alps",1,i) for i in range(1,9)]),
   (t("Kälber-TV","Calf TV","Tele Ternero"),"Resi",[(KINDER,2020,24,"kids",1,i) for i in range(1,7)])]
SUM={"noir":t("Eine Detektivin, eine Gasse, zu viel Regen.","A detective, an alley, too much rain.","Una detective, un callejón, demasiada lluvia."),"sea":t("Abenteuerfilm auf hoher See.","Adventure on the high seas.","Aventura en alta mar."),
 "space":t("Die erste Rinderbesatzung startet Richtung Milchstraße.","The first bovine crew heads for the Milky Way.","La primera tripulación bovina rumbo a la Vía Láctea."),"sport":t("Ein Torwart, eine unmögliche Mission.","One goalkeeper, one impossible mission.","Una portera, una misión imposible."),
 "barn":t("Mit 88 Meilen pro Stunde durchs Scheunentor.","Through the barn door at 88 miles per hour.","A toda velocidad por la puerta del granero."),"alps":t("Notdienst auf 2.000 Metern.","Emergency shift at 2,000 metres.","Urgencias a 2.000 metros."),"kids":t("Drei Kälber und ein Regentag.","Three calves and a rainy day.","Tres terneros y un día de lluvia.")}
async def main():
    async with SessionFactory() as s:
        a=PlexAccount(username="resi",token_enc=encrypt("demo"),server_token_enc=encrypt("demo"),server_identifier="demo",server_name=t("Stallkino","Barn Cinema","Cine del Establo"),base_url="http://127.0.0.1:18001/plex",token_valid=True); s.add(a); await s.flush()
        for n,(ti,u,items) in enumerate(P):
            c=Channel(channel_number=100+n,slug=f"p247-{n+1}",title=f"24x7 {ti}",playlist_title=ti,source_type="plex",kind="channel",plex_account_id=a.id,plex_user_key="owner" if u=="Resi" else "u2",plex_user_name=u,plex_rating_key=str(500+n),enabled=True,catchup=True,logo_url="http://127.0.0.1:18001/files/logo-p%d.png"%(n+1)); s.add(c); await s.flush()
            for i,x in enumerate(items):
                s.add(PlaylistItem(channel_id=c.id,position=i,title=t(f"Folge {x[5]}",f"Episode {x[5]}",f"Episodio {x[5]}") if len(x)>4 else x[0],series_title=x[0] if len(x)>4 else "",season=x[4] if len(x)>4 else None,episode=x[5] if len(x)>4 else None,year=x[1],duration_sec=x[2]*60,summary=SUM.get(x[3],""),guid=f"demo-{n}-{i}",media_key=f"/library/parts/{x[3]}/{i}/file.mkv",plex_base_url=a.base_url,thumb_key=f"/files/pic-{x[3]}.png",art_key=f"/files/pic-{x[3]}.png"))
            await s.flush(); c.item_count=len(items); c.total_duration_sec=sum(x[2]*60 for x in items)
            print(await schedule.regenerate(s,c))
        await s.commit()
asyncio.run(main())
