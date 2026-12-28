"""Erfundene IPTV-Quelle: endlose HLS-Kanäle mit durchlaufenden Zeitstempeln, 7 Tagen Rückschau und Schnittmarken."""
import base64,json,os,time,datetime as dt
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
DIR=Path(os.environ["AUFNAHME_DIR"])/"origin"; SEG=DIR/"seg"; D=6; OFF=set()
def shift(b,add):
    b=bytearray(b)
    def ts(i):
        v=((b[i]>>1&7)<<30)|(b[i+1]<<22)|((b[i+2]>>1)<<15)|(b[i+3]<<7)|(b[i+4]>>1); v=(v+add)%(1<<33)
        b[i]=(b[i]&0xF1)|((v>>30&7)<<1); b[i+1]=v>>22&255; b[i+2]=(v>>14&0xFE)|1; b[i+3]=v>>7&255; b[i+4]=(v<<1&0xFE)|1
    for p in range(0,len(b),188):
        q=p+4; af=b[p+3]>>4&3
        if af&2:
            if b[q] and b[q+1]&0x10:
                v=(b[q+2]<<25)|(b[q+3]<<17)|(b[q+4]<<9)|(b[q+5]<<1)|(b[q+6]>>7); v=(v+add)%(1<<33)
                b[q+2]=v>>25&255;b[q+3]=v>>17&255;b[q+4]=v>>9&255;b[q+5]=v>>1&255;b[q+6]=(v&1)<<7|(b[q+6]&0x7F)
            q+=1+b[q]
        if b[p+1]&0x40 and af&1 and b[q:q+3]==b"\0\0\1" and (0xC0<=b[q+3]<=0xEF):
            f=b[q+7]>>6
            if f&2: ts(q+9)
            if f==3: ts(q+14)
    return bytes(b)
DD=8; N=6; DAYS={"a":7,"b":7,"c":7}
def mp4(b,t):
    import struct
    b=bytearray(b); o=0; out=b""
    def walk(o,e):
        while o<e:
            n=struct.unpack(">I",b[o:o+4])[0]; ty=bytes(b[o+4:o+8])
            if ty in(b"moof",b"traf"): walk(o+8,o+n)
            elif ty==b"tfdt": assert b[o+8]==1; b[o+12:o+20]=struct.pack(">Q",t)
            o+=n
    walk(0,len(b))
    while o<len(b):
        n=struct.unpack(">I",b[o:o+4])[0]
        if b[o+4:o+8]!=b"sidx": out+=bytes(b[o:o+n])
        o+=n
    return out
def splice(nr,s):
    """SCTE-35 splice_insert: Der Sender geht für s Sekunden in die Werbung (Prüfsumme leer)."""
    b=f"{nr:032b}"+"0"+"1"*7+"1111"+"1"*4+"1"+"1"*6+f"{s*90000:033b}"+f"{1:016b}"+"0"*16   # out_of_network, ganzes Programm, sofort, mit Dauer
    b=int(b,2).to_bytes(len(b)//8,"big"); k=bytes(7)+(0xFFF000|len(b)).to_bytes(3,"big")+b"\x05"+b+bytes(2)+bytes(4)
    return base64.b64encode(b"\xfc"+(0x3000|len(k)).to_bytes(2,"big")+k).decode()
def marken(img):
    """Werbeblöcke, die schon begonnen haben, wie echte Sender sie ins Manifest schreiben."""
    try: w=json.loads((DIR/"werbung.json").read_text()).get(img,[])
    except OSError: return ""
    now=time.time(); w=[(a,e-a) for a,e in w if now-7*86400<a<=now]
    return '<EventStream schemeIdUri="urn:scte:scte35:2014:xml+bin" timescale="1">'+"".join(f'<Event presentationTime="{a}" duration="{d}" id="{a//60}"><Signal xmlns="http://www.scte.org/schemas/35/2016"><Binary>{splice(a//60,d)}</Binary></Signal></Event>' for a,d in w)+"</EventStream>" if w else ""
def mpd(src,img):
    e=int(time.time())//DD; n=DAYS.get(src,7)*86400//DD; a=e-n
    iso=dt.datetime.fromtimestamp(e*DD,dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    def st(ts): return f'<SegmentTemplate timescale="{ts}" initialization="$RepresentationID$/init.mp4" media="$RepresentationID$/$Time$.m4s"><SegmentTimeline><S t="{(e-30)*DD*ts}" d="{DD*ts}" r="29"/></SegmentTimeline></SegmentTemplate>'
    return f'''<?xml version="1.0" encoding="utf-8"?><MPD xmlns="urn:mpeg:dash:schema:mpd:2011" profiles="urn:mpeg:dash:profile:isoff-live:2011" type="dynamic" availabilityStartTime="1970-01-01T00:00:00Z" publishTime="{iso}" minimumUpdatePeriod="PT8S" timeShiftBufferDepth="PT{n*DD}S" minBufferTime="PT4S" maxSegmentDuration="PT8S"><Period id="1" start="PT0S">{marken(img)}<AdaptationSet id="1" contentType="video" mimeType="video/mp4" segmentAlignment="true" startWithSAP="1" frameRate="25" maxWidth="1280" maxHeight="720" par="16:9">{st(90000)}<Representation id="0" codecs="avc1.64001f" bandwidth="2600000" width="1280" height="720"/></AdaptationSet><AdaptationSet id="2" contentType="audio" lang="de" mimeType="audio/mp4" segmentAlignment="true" startWithSAP="1">{st(48000)}<Representation id="1" codecs="mp4a.40.2" bandwidth="128000" audioSamplingRate="48000"><AudioChannelConfiguration schemeIdUri="urn:mpeg:dash:23003:3:audio_channel_configuration:2011" value="2"/></Representation></AdaptationSet></Period></MPD>'''.encode()
class H(BaseHTTPRequestHandler):
    protocol_version="HTTP/1.1"
    def log_message(self,*a): pass
    def out(self,body,ct,code=200):
        self.send_response(code); self.send_header("Content-Type",ct); self.send_header("Content-Length",str(len(body))); self.end_headers()
        if self.command!="HEAD": self.wfile.write(body)
    do_HEAD=lambda s:s.do_GET()
    def do_GET(self):
        u=urlsplit(self.path); q=parse_qs(u.query); p=u.path.strip("/").split("/")
        if p[0]=="ctl": (OFF.add if p[1]=="off" else OFF.discard)(p[2]); return self.out(b"ok","text/plain")
        if p[0]=="files": f=DIR/p[1]; return self.out(f.read_bytes(),"image/png" if p[1].endswith("png") else "application/xml" if p[1].endswith("xml") else "audio/x-mpegurl")
        if p[0]=="plex":
            import re
            m=re.search(r"pic-[a-z]+\.png",self.path)
            return self.out((DIR/m[0]).read_bytes(),"image/png") if m else self.out(b"","text/plain",404)
        if len(p)<3: return self.out(b"","text/plain",404)
        src,k=p[0],p[1]
        if src in OFF or f"{src}.{k}" in OFF: return self.out(b"offline","text/plain",503)
        if p[2]=="index.m3u8":
            now=int(time.time())//D
            if "utc" in q: a=int(q["utc"][0])//D; n=range(a,min(now,a+600))
            else: n=range(now-10,now)
            L=["#EXTM3U","#EXT-X-VERSION:3",f"#EXT-X-TARGETDURATION:{D}",f"#EXT-X-MEDIA-SEQUENCE:{n[0]}"]
            if "utc" in q and n[-1]<now-1: L.insert(3,"#EXT-X-PLAYLIST-TYPE:VOD")
            for i in n: L+=["#EXT-X-PROGRAM-DATE-TIME:"+dt.datetime.fromtimestamp(i*D,dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),f"#EXTINF:{D}.000,",f"{i}.ts"]
            if "utc" in q and n[-1]<now-1: L.append("#EXT-X-ENDLIST")
            return self.out(("\n".join(L)+"\n").encode(),"application/vnd.apple.mpegurl")
        if p[2]=="index.mpd": return self.out(mpd(src,k),"application/dash+xml")
        if len(p)==4:
            if p[3]=="init.mp4": return self.out((SEG/k/"d"/f"i{p[2]}.mp4").read_bytes(),"video/mp4")
            x=int(p[3].split(".")[0]); i=x//((90000,48000)[int(p[2])]*DD)
            return self.out(mp4((SEG/k/"d"/f"c{p[2]}-{i%N+1:02d}.m4s").read_bytes(),x),"video/mp4")
        i=int(p[2].split(".")[0]); f=SEG/k/f"{i%10:02d}.ts"
        self.out(shift(f.read_bytes(),(i*D*90000)%(1<<33)),"video/mp2t")
ThreadingHTTPServer(("127.0.0.1",18001),H).serve_forever()
