"""Sprache der Aufnahme (DEMO_LANG oder erstes Argument) und die Namen, die mehrere Skripte brauchen. Alles erfunden."""
import os,sys
L=next((a for a in sys.argv[1:2] if a in("de","en","es")),os.environ.get("DEMO_LANG","de")); assert L in("de","en","es"),L
def t(d,e,s): return {"de":d,"en":e,"es":s}[L]
SENDER=dict(weide1=t("Weide 1 HD","Meadow One HD","Pradera 1 HD"),weide2=t("Weide 2 HD","Meadow Two HD","Pradera 2 HD"),news=t("StallNews 24","Barn News 24","Establo Noticias 24"),
 sport=t("Muh Sport","Moo Sports","Muu Deportes"),kino=t("Kino Kuh","Cow Cinema","Cine Vaca"),koch=t("Heu & Herd","Hay & Hearth","Heno y Fogón"),
 musik=t("Rock am Trog TV","Rock the Trough TV","Rock del Establo TV"),kids=t("Kälberkanal","Calf Club","Club Ternero"),doku=t("Kosmos Kuh","Cosmos Cow","Cosmos Vaca"))
#: Sendungen, die geplant oder aufgenommen werden
KOMPAKT=t("StallNews Kompakt","Barn News Update","Establo en breve"); KRIMI=t("Tatort Tränke","The Trough Murders","Crimen en el abrevadero")
KINDER=t("Pfützenbande","Puddle Pals","La pandilla del charco"); KOCHEN=t("Resi kocht","Cooking with Daisy","Cocina con Rosita")
LIGA=t("Bullenliga live","Bull League Live","Liga Bovina en directo"); ALL=t("Kuh im Weltall","Cow in Space","Una vaca en el espacio"); KAP=t("Kap Horn","Cape Horn","Rumbo al Cabo")
GLOCKE=t("Der Schatten der Glocke","Shadow of the Bell","La sombra del cencerro")
