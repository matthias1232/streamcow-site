"""Proxys und SmartDNS für die Bilder der Web-Oberfläche"""
import api; from texte import t
api.login(); c=api.call
ids=[]
for n,co,p in ((t("Proxy Frankfurt","Proxy Frankfurt","Proxy Fráncfort"),"DE",3128),(t("Proxy Wien","Proxy Vienna","Proxy Viena"),"AT",3129)):
    r=c("POST","/proxies",{"name":n,"country":co,"url":f"http://127.0.0.1:{p}","kind":"http","category":"vpn","enabled":True}); print(str(r)[:300]); ids.append(r.get("id"))
print(c("PUT","/egress/networks/1",{"override":True,"login":ids[0],"manifest":ids[0],"media":"direct","license":ids[1]}))
print(c("PUT","/dns",{"mode":"doh","server":"https://smartdns.example.org/dns-query"})); print(c("GET","/dns"))
print(c("PUT","/dns/networks/3",{"dns_mode":"smartdns","dns_server":""}))
