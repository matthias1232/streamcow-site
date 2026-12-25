"""Bewegte Clips (KI): clips.py <name>; BILD_API, BILD_API_KEY"""
import json,sys,os,urllib.request,base64,time
key=os.environ["BILD_API_KEY"]; B=os.environ["BILD_API"].rstrip("/")
ST=" Warm cinematic 3D animated feature film style, brown-and-white spotted dairy cow character with big expressive eyes, pink snout and small horns, rich detail, golden light. One continuous shot, no cuts, no text, no letters, no logos."
P={"concert":"A cow rock guitarist on a huge concert stage at night headbangs and shreds a red electric guitar, sparks and flames shoot up behind, sweeping coloured spotlights, silhouettes of a cheering crowd, slow orbiting camera.",
"sport":"A cow goalkeeper in a green jersey leaps in a spectacular slow motion dive across the football goal and catches the ball with both arms, grass and dew spraying, stadium floodlights, camera tracking the dive.",
"space":"A cow astronaut in a green vintage space suit without helmet floats weightlessly in a spaceship cockpit at a large window, Earth rotating outside, a glowing comet streaks by, small tools and a cow bell drifting, camera gently drifting.",
"cook":"A cow chef with white hat and apron in a rustic farmhouse kitchen tosses colourful vegetables high from a frying pan, a big flambe flame flares up, the cow grins and catches everything, dynamic camera push-in.",
"noir":"A cow detective with brown trench coat and fedora runs through a rainy cobblestone alley at night toward the camera, lanterns, splashing puddles, steam, a vintage car with bright headlights behind, camera moving backwards."}
k=sys.argv[1]
r=urllib.request.Request(B+"/v1/videos/generations",json.dumps({"model":"video-gen-combo","prompt":P[k]+ST,"duration":6,"aspect_ratio":"16:9","resolution":"720p"}).encode(),{"Content-Type":"application/json","Authorization":"Bearer "+key})
try: j=json.load(urllib.request.urlopen(r,timeout=580))
except urllib.error.HTTPError as e: sys.exit(f"{k} HTTP {e.code} {e.read()[:300]}")
f=(j.get("data") or [j])[0]; b=f.get("b64_json") or f.get("b64")
if b: d=base64.b64decode(b)
else:
    u=f.get("url") or f.get("video_url"); mine=u.startswith((B,"/"))
    if mine: u=B+"/"+u.split("/",3)[3].replace("api/v1/media","v1/media") if u.startswith("http") else B+u
    d=urllib.request.urlopen(urllib.request.Request(u,headers={"Authorization":"Bearer "+key} if mine else {})).read()
open(os.path.join(os.environ["AUFNAHME_DIR"],"motive",f"clip-{k}.mp4"),"wb").write(d); print(k,len(d),j.get("model"))
