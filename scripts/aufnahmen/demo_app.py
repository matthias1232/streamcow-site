"""StreamCow mit einer erfundenen Videotext-Quelle samt Untertitelseite (nur für die Bildschirmfotos)."""
import os, time, textwrap
from streamcow.main import app  # noqa: F401
from streamcow.teletext import sources as S, mapping as M, subs as U, bridge as B
from texte import L, t
R, G, Y, BL, MA, C, W = (chr(i) for i in range(1, 8)); DH, BG, BLK = "\x0d", "\x1d", "\x1c"
def raw(s):
    out = bytearray()
    for ch in s[:40]: out += bytes([ord(ch) & 127]) if ord(ch) < 32 or ord(ch) > 0xE000 else S.text_to_raw(ch, 1)
    return bytes(out + b" " * 40)[:40]
bar = lambda c, tx, fg=W: c + BG + fg + tx.ljust(37)
COW = ["..##......................##..", "...##....................##...", "...####################....#..", "..########################.....", ".##..##..############..##..##..",
       "......####..######..####......", "......####..######..####......", "......##################......", ".......################.......", "......##..............##......", "......##..##......##..##......", ".......################......."]
def cow(col):
    rows = []
    for r in range(0, 12, 3):
        cells = ""
        for c in range(0, 30, 2):
            b = 0
            for i in range(6):
                line = COW[r + i // 2]; x = c + i % 2
                if x < len(line) and line[x] == "#": b |= 1 << i
            cells += chr(0xE000 + 0x20 + (b & 31) + ((b & 32) << 1))
        rows.append(chr(0x10 + col) + cells)
    return rows
def art(col, lines):
    a = cow(col); return [a[i] + lines[i] if i < len(lines) else a[i] for i in range(4)]
FOOT = [R + t("Nachrichten", "News", "Noticias") + G + t(" Sport", "  Sport", "  Deportes") + Y + t(" TV-Programm", "  TV guide", "  Guia TV") + C + t(" Wetter", "  Weather", "  Tiempo")]
def item(title, page, c=W): return c + title.ljust(34, ".")[:34] + Y + str(page)
def story(head, sub, paras, colour=C):
    o = [bar(BL, t(" StallText   ", " StallText   ", " EstabloText   ") + head, Y), "", Y + sub[:39], ""]
    for p in paras: o += [W + l for l in textwrap.wrap(p, 38)] + [""]
    return o
now = lambda: time.strftime("%H:%M")
def body(n):
    if n == 100:
        return art(3, [Y + "", W + t("  StallText", "  StallText", "  EstabloText"), C + t("  Kuh auf Draht", "  Cow on air", "  Vaca en antena"), W + ""]) + ["", bar(BL, t(" HEUTE WICHTIG", " TOP STORIES", " LO MAS IMPORTANTE"), Y),
            item(t("Heupreis erreicht Rekordhoch ", "Hay price hits record high ", "El heno bate otro record "), 101), item(t("Rosa wird erste Kuh im All ", "Daisy to be first cow in space ", "Rosa, primera vaca espacial "), 102), item(t("Glockengipfel in Bern vertagt ", "Cowbell summit postponed ", "Aplazada la cumbre del cencerro "), 103), "",
            bar(R, t(" SPORT", " SPORT", " DEPORTES"), W), item(t("Bullenliga: Almrausch siegt 3:1 ", "Bull League: Alpine win 3-1 ", "Liga Bovina: Pradera gana 3-1 "), 200), item(t("Skispringen vom Stalldach ", "Barn roof ski jumping ", "Saltos desde el tejado "), 201), "",
            bar(G, t(" SERVICE", " SERVICE", " SERVICIOS"), BL), item(t("TV-Programm heute ", "TV guide today ", "Hoy en la tele "), 300), item(t("Wetter auf der Alm ", "Weather in the alps ", "El tiempo en la sierra "), 400), item(t("Untertitel ", "Subtitles ", "Subtitulos "), 777), "", *FOOT]
    if n == 101: return story(t("NACHRICHTEN", "NEWS", "NOTICIAS"), t("Heupreis erreicht Rekordhoch", "Hay price hits record high", "El heno bate otro record"), [t("Ein Ballen kostet erstmals mehr als eine Kinokarte. Händler melden leere Heuböden von Tirol bis zur Nordsee.", "A bale costs more than a cinema ticket for the first time. Traders report empty haylofts from the alps to the coast.", "Una bala cuesta por primera vez mas que una entrada de cine. Los pajares se vacian de la sierra a la costa."), t("Die Weidekommission rät zur Ruhe: Das Gras wachse nach. Der Verband der Wiederkäuer fordert dennoch einen Deckel.", "The pasture commission urges calm: grass grows back. The ruminants' union still calls for a cap.", "La comision de pastos pide calma: la hierba vuelve a crecer. El gremio de rumiantes exige un tope."), t("Mehr dazu in StallNews 24 um 20.00 Uhr.", "More in Barn News 24 at 8 pm.", "Mas en Establo Noticias 24 a las 20.00.")]) + [item(t("Reaktionen ", "Reactions ", "Reacciones "), 102)] + [""] + FOOT
    if n == 102: return story(t("WISSEN", "SCIENCE", "CIENCIA"), t("Rosa wird erste Kuh im All", "Daisy to be first cow in space", "Rosa, primera vaca espacial"), [t("Der Start Richtung Milchstraße ist für Frühjahr geplant.", "Lift-off for the Milky Way is planned for spring.", "El despegue hacia la Via Lactea se espera en primavera.")]) + FOOT
    if n == 200:
        T = t([("FC Almrausch", "SV Heuboden", "3:1"), ("Union Tränke", "Real Milchrad", "0:0"), ("SC Weidezaun", "1. FC Galopp", "2:2"), ("Vorwärts Trog", "Hufe Hamburg", "1:4")],
              [("Alpine United", "Hayloft City", "3-1"), ("Trough Town", "Real Milkdrid", "0-0"), ("Fence Rovers", "Gallop FC", "2-2"), ("Forward Barn", "Hooves United", "1-4")],
              [("Atl. Pradera", "Dep. Pajar", "3-1"), ("CD Abrevadero", "Real Lechero", "0-0"), ("UD Cercado", "Galope CF", "2-2"), ("Racing Pienso", "Pezunas Unidas", "1-4")])
        return [bar(R, t(" StallText   BULLENLIGA", " StallText   BULL LEAGUE", " EstabloText   LIGA BOVINA"), W), "", Y + t("17. Spieltag", "Matchday 17", "Jornada 17"), ""] + [W + a.ljust(15) + "- " + b.ljust(15) + G + s for a, b, s in T] + ["", C + t("Tabelle           Sp  Tore  Pkt", "Table             Pl  Goals  Pts", "Tabla             PJ  Goles  Pts")] + [W + f"{i}. {a:<15}{17}  {g:<6}{p}" for i, (a, g, p) in enumerate(((T[0][0], "41:12", 42), (T[3][1], "38:19", 36), (T[1][0], "27:20", 31), (T[2][1], "25:24", 26)), 1)] + ["", *FOOT]
    if n in (103, 201, 300, 400): return story(t("SERVICE", "SERVICE", "SERVICIOS"), t("Seite folgt nach dem Melken", "Back after milking", "Volvemos tras el ordeno"), []) + FOOT
    return None
KNOWN = [100, 101, 102, 103, 200, 201, 300, 400]
def fetch(n):
    b = body(n)
    if b is None: return None
    p = S.Page(n, 0, 1, "", S.text_to_raw(t(" StallText  %s", " StallText  %s", " EstabloText  %s") % time.strftime("%d.%m. %H:%M:%S"), 32), [raw(x) for x in b][:23], source="demo")
    p.links = [x for x in KNOWN if x != n]; return p.normalised()
SRC = S.Source("demo", "StallText", fetch, (), ttl=20.0); S.SOURCES.append(SRC); S._BY_KEY["demo"] = SRC
M.resolve = lambda slug, titles: None if slug.startswith("p247") else SRC
M.candidates = lambda slug, titles: [] if slug.startswith("p247") else [M.Candidate("srf", "demo", "name", SRC)]
LINES = t([("Und wer hat das Heu zuletzt gesehen?", "FFFF00"), ("Fragen Sie den Hofhund. Ich sage nichts.", "FFFFFF"), ("[Ferne Kuhglocken]", "00FFFF"), ("Dann reden wir eben auf der Weide weiter.", "FFFF00"), ("Muh.", "FFFFFF")],
          [("So who saw the hay last?", "FFFF00"), ("Ask the farm dog. I'm saying nothing.", "FFFFFF"), ("[Distant cowbells]", "00FFFF"), ("Then we'll talk out on the meadow.", "FFFF00"), ("Moo.", "FFFFFF")],
          [("¿Y quién vio el heno por última vez?", "FFFF00"), ("Pregunte al perro. Yo no digo nada.", "FFFFFF"), ("[Cencerros a lo lejos]", "00FFFF"), ("Entonces hablaremos en el prado.", "FFFF00"), ("Muu.", "FFFFFF")])
class Track(U.Track):
    def spans(self, a, b):
        out = []; i = int(a // 5)
        while i * 5 < b:
            x, c = LINES[i % len(LINES)]; cue = U.Cue(i * 5.0, (((x, c),),))
            lo, hi = max(a, i * 5.0), min(b, i * 5.0 + 4.6)
            if hi > lo: out.append((lo, hi, cue))
            i += 1
        return out
TR = Track("demo", 777); TR.started = TR.polled = time.time()
U.known_station = lambda slug: "" if slug.startswith("p247") else "demo"
U.station_for = lambda slug, name="": U.known_station(slug); U.page_for = lambda s: 777 if s == "demo" else 0
U.touch = lambda s: TR if s == "demo" else None; U.track_of = U.touch
from streamcow.streaming import api as SA
def _is_dash(c, a):  # die Hülle StreamingAdapter kennt kind_of nicht
    inner = next((v for v in vars(a).values() if callable(getattr(v, "kind_of", None))), None)
    return bool(inner) and inner.kind_of(c.external_slug) == "dash"
SA._custom_is_dash = _is_dash
U.last_station = U.known_station
from streamcow.streaming import custom_routes as CR
CR.pool_rewind_pick = lambda *a, **k: None  # Rückschau eigener DASH-Playlists sonst als HLS angeboten
# Schwache Hotel-Verbindung nachstellen (nur wenn data/hotel liegt): Verbindungstest gebremst.
import asyncio, random
class Hotel:
    def __init__(s, a): s.a = a
    async def __call__(s, sc, rc, sd):
        if sc["type"] != "http" or "/speedtest/" not in sc["path"] or not os.path.exists(os.path.join(os.environ["AUFNAHME_DIR"], "data/hotel")): return await s.a(sc, rc, sd)
        await asyncio.sleep(random.uniform(.05, .42))
        async def slow(m):
            b = m.get("body", b"")
            if m["type"] != "http.response.body" or len(b) < 20000: return await sd(m)
            for i in range(0, len(b), 22000):
                await sd({"type": "http.response.body", "body": b[i:i+22000], "more_body": i + 22000 < len(b) or m.get("more_body", False)}); await asyncio.sleep(.05)
        await s.a(sc, rc, slow)
app.add_middleware(Hotel)
