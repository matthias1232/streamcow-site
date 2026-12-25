"""Drei erfundene Playlists als Quellen"""
import api
from texte import t
from api import call
api.login(); F="http://127.0.0.1:18001/files/"
names=t(("Glasfaser TV","Alm-IPTV","Reserve"),("Fiber TV","Alpine IPTV","Backup"),("Fibra TV","IPTV Alpina","Reserva"))
for i,(n,f) in enumerate(zip(names,"abc")):
    print(str(call("POST","/custom/playlists",{"name":n,"url":F+f+".m3u","kind":"m3u","auto_assign":True,"probe":True}))[:400])
ov=call("GET","/mapping/overview"); print(str(ov)[:2500])
print(str(call("GET","/epg-sources"))[:600])
