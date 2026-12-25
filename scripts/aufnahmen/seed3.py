"""Senderreihenfolge und Programm"""
import api
from texte import L,t,SENDER as S,KOMPAKT,KRIMI,KINDER,KOCHEN,LIGA,ALL,KAP,GLOCKE
from api import call
api.login()
sv=call("GET","/mapping/services?state=all")["services"]; k=S["kino"]
ids=[x["id"] for x in sv if x["title"]==k and not x["channels"]]
if ids: print(call("POST","/mapping/channels",{"title":k,"service_ids":ids}))
ov=call("GET","/mapping/overview"); by={c['title']:c for c in ov['channels']}
order=[S[k] for k in ("weide1","weide2","news","sport","kino","doku","koch","musik","kids")]
for i,n in enumerate(order,1): r=call("PUT",f"/mapping/favorites/{by[n]['id']}",{"number":i})
print(str(call("POST","/epg/sources/1/refresh",{}))[:500]); print(str(call("POST","/epg/mappings/auto",{}))[:300])
ov=call("GET","/mapping/overview")
for c in ov['channels']: print(c['number'],c['title'],c['section'],c['epg'],[(s['title'],s['ref']) for s in c['sources']])
