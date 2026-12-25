import json,os,urllib.request,ssl,http.cookiejar
C=ssl._create_unverified_context(); J=http.cookiejar.CookieJar()
O=urllib.request.build_opener(urllib.request.HTTPSHandler(context=C),urllib.request.HTTPCookieProcessor(J)); T=None
def call(m,p,b=None):
    r=urllib.request.Request("https://127.0.0.1:8443/api"+p,None if b is None else json.dumps(b).encode(),{"Content-Type":"application/json",**({"Authorization":"Bearer "+T} if T else {})},method=m)
    try:
        d=O.open(r,timeout=120).read(); return json.loads(d) if d else None
    except urllib.error.HTTPError as e: return {"ERR":e.code,"b":e.read()[:600].decode()}
def login():
    global T; d=call("POST","/auth/login",{"username":"demo","password":os.environ["DEMO_PASSWORD"]}); T=d.get("access_token"); return d
