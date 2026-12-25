"""Standbilder der Sender und Szenen (KI): motive.py [name …]; BILD_API, BILD_API_KEY"""
import json,os,sys,base64,io,urllib.request,concurrent.futures as cf
from PIL import Image
S="Stylized cinematic 3D animated-film look, soft volumetric light, rich detail, warm palette of deep espresso brown, cream and meadow green with amber glow. No text, no letters, no logos, no watermark."
C="a charming brown-and-cream spotted dairy cow character with small horns, pink muzzle and big friendly eyes"
T="Television still, widescreen framing: "
J={
"patch":f"Inside a cosy barn at night, {C} as a cheerful telephone-switchboard operator with a headset, standing before a huge wooden patch panel with many glowing sockets, plugging dozens of colourful glowing cables of all kinds coming from every direction, many sockets still free, the cables light up small screens with abstract landscapes. Landscape. ",
"cook":T+f"{C} as a TV chef with a white chef hat in a bright rustic studio kitchen, tossing vegetables in a pan, steam. ",
"space":T+f"{C} as an astronaut floating inside a spaceship cockpit, view of a glowing planet through the window. ",
"kids":T+"three cute small calves in colourful raincoats jumping in puddles on a sunny farm, playful children's show. ",
"concert":T+f"{C} as a rock singer with an electric guitar on a big concert stage, spotlights, haze, cheering crowd silhouettes. ",
"quiz":T+f"{C} as a quiz show host in a glittering jacket on a colourful round studio stage with glowing lights and two contestants. ",
"sea":T+f"{C} as a sea captain at the wheel of an old sailing ship in stormy waves, dramatic clouds, adventure film. ",
"hero":f"Wide night scene: {C} stands on a dark grassy hill in the RIGHT third of the frame, three-quarter view, gazing up at a huge floating arc of dozens of glowing television screens in the starry sky, screens showing abstract colourful landscapes and glowing shapes, light spilling onto meadow and flowers. The LEFT half is calm dark night sky and dark hills, almost empty, for headline copy. ",
"news":T+f"{C} as a serious news anchor in a navy blazer behind a sleek studio desk, abstract glowing world map behind. ",
"noir":T+f"{C} as a film noir detective with trench coat and fedora under a street lamp in a rainy cobblestone alley at night, dramatic shadows. ",
"alps":T+"nature documentary, alpine meadow at golden sunrise, snowy peaks, small herd of brown-and-cream cows, mist in the valley, epic aerial view. ",
"sport":T+f"{C} as a football goalkeeper diving to catch a ball in a floodlit packed stadium, dynamic action, grass flying. ",
"plex":f"Tiny private television station control room at night, {C} as programme director wearing headphones sits at a mixing desk, one hoof on a big glowing amber button, shelves full of film reels and unlabelled tape cassettes, a wall of small monitors showing abstract landscapes. Landscape. ",
"barn":"Interior of a cosy wooden barn at night, a small elegant mini server box with cow-spot pattern and green status light sits on a hay bale, glowing light streams from many directions flow into it and leave as one single bright green ribbon. Landscape. ",
"living":f"Cosy living room at night, {C} lounging on a big sofa with a blanket and a bowl of popcorn, holding a remote control, large TV showing an abstract mountain landscape, a laptop and a phone on the coffee table showing the same landscape. Landscape. "}
def run(k):
    try:
        r=urllib.request.Request(os.environ['BILD_API'].rstrip('/')+'/v1/images/generations',json.dumps(dict(model='image-gen-combo',prompt=J[k]+S,size='1536x1024',n=1)).encode(),{'Content-Type':'application/json','Authorization':'Bearer '+os.environ['BILD_API_KEY']})
        d=json.load(urllib.request.urlopen(r,timeout=280))
        x=d['data'][0]; b=base64.b64decode(x.get('b64_json') or x.get('b64'))
        im=Image.open(io.BytesIO(b)).convert('RGB'); im.save(os.path.join(os.environ['AUFNAHME_DIR'],'motive',k+'.png')); return k,im.size
    except urllib.error.HTTPError as e: return k,e.code,e.read()[:300]
    except Exception as e: return k,repr(e)[:300]
with cf.ThreadPoolExecutor(4) as p:
    for r in p.map(run,sys.argv[1:] or J): print(r,flush=True)
