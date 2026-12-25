"""Kleiner HTTP-Proxy nur für die Demo (127.0.0.1)."""
import socket,select,threading,sys
from urllib.parse import urlsplit
def pipe(a,b):
    while True:
        r,_,_=select.select([a,b],[],[],60)
        if not r: return
        for s in r:
            d=s.recv(65536)
            if not d: return
            (b if s is a else a).sendall(d)
def h(c):
    try:
        d=b""
        while b"\r\n\r\n" not in d: 
            x=c.recv(65536)
            if not x: return
            d+=x
        l,rest=d.split(b"\r\n",1); m,u,v=l.decode().split()
        if m=="CONNECT": ho,p=u.rsplit(":",1); s=socket.create_connection((ho,int(p)),10); c.sendall(b"HTTP/1.1 200 OK\r\n\r\n")
        else: q=urlsplit(u); s=socket.create_connection((q.hostname,q.port or 80),10); s.sendall(f"{m} {q.path or '/'}{'?'+q.query if q.query else ''} {v}\r\n".encode()+rest)
        pipe(c,s)
    except Exception: pass
    finally: c.close()
S=socket.create_server(("127.0.0.1",int(sys.argv[1])))
while True: threading.Thread(target=h,args=(S.accept()[0],),daemon=True).start()
