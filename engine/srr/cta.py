import os
import sys, os, re, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *
from PIL import Image, ImageDraw

OUT = os.environ.get("SRR_CTA_OUT", "/tmp/srr/cta")
os.makedirs(OUT, exist_ok=True)
OFF = 70 if THEME == "dark" else 0
GOLD = (214, 160, 40) if THEME != "dark" else (231, 196, 92)


def centered(d, y, text, size, color, fontp=F_XB, stroke=0, sfill=None):
    f = font(fontp, size)
    while d.textlength(text, font=f) > 1000 * S:
        size -= 3
        f = font(fontp, size)
    tw = d.textlength(text, font=f)
    d.text(((W * S - tw) / 2, y * S), text, font=f, fill=color, stroke_width=stroke * S, stroke_fill=sfill)
    return size


def card(stage, cap, key):
    fr = Frame([[1, 1, 1, 1]] * 2)
    fr.grid()
    d = fr.d
    # brand pill
    fb = font(F_XB, 40)
    brand = "TRADE LIKE MAZA"
    tw = d.textlength(brand, font=fb)
    bx = (W * S - tw) / 2
    if THEME != "dark":
        d.rounded_rectangle([bx - 26 * S, 140 * S, bx + tw + 26 * S, 210 * S], 12 * S, fill=BLACK)
        d.text((bx, 145 * S), brand, font=fb, fill="white")
    centered(d, 260 - OFF, "NAK BELAJAR DARIPADA", 62, BLACK)
    # TOP 3 badge
    cx, cy, r = W * S / 2, (520 - OFF) * S, 150 * S
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GOLD, outline=(OUTLINE if THEME != "dark" else ORANGE), width=8 * S)
    f1 = font(F_XB, 60); f2 = font(F_XB, 150)
    t1 = "TOP"; t2 = "3"
    d.text((cx - d.textlength(t1, font=f1) / 2, cy - 130 * S), t1, font=f1, fill=OUTLINE)
    d.text((cx - d.textlength(t2, font=f2) / 2, cy - 85 * S), t2, font=f2, fill=OUTLINE)
    centered(d, 700 - OFF, "WORLD TRADING TOURNAMENT 2026", 56, BLACK)
    centered(d, 770 - OFF, "SARAWAK", 56, ORANGE)
    if stage >= 2:
        y = 880 - OFF
        f = font(F_XB, 58)
        t = "#1 LEADERBOARD MYFUNDFX"
        tw = d.textlength(t, font=f)
        d.rounded_rectangle([(W * S - tw) / 2 - 34 * S, y * S, (W * S + tw) / 2 + 34 * S, (y + 96) * S], 20 * S, fill=BLUE)
        d.text(((W * S - tw) / 2, (y + 12) * S), t, font=f, fill=on(BLUE) if False else "white")
    if stage >= 3:
        y = 1040 - OFF
        f = font(F_XB, 70)
        t = "KLIK LINK DI BIO"
        tw = d.textlength(t, font=f)
        d.rounded_rectangle([(W * S - tw) / 2 - 50 * S, y * S, (W * S + tw) / 2 + 50 * S, (y + 120) * S], 60 * S, fill=RED)
        d.text(((W * S - tw) / 2, (y + 18) * S), t, font=f, fill=on(BLUE) if False else "white")
        centered(d, 1180 - OFF, "REGISTER SEKARANG", 46, BLACK)
    if stage >= 4:
        y = 1270 - OFF
        d.rounded_rectangle([90 * S, y * S, 990 * S, (y + 250) * S], 28 * S, fill=((255, 247, 228) if THEME != "dark" else (24, 24, 26)), outline=GOLD, width=6 * S)
        centered(d, y + 22, "PERCUMA", 54, ORANGE)
        centered(d, y + 100, "7 EBOOK + 7 E-VIDEO", 72, BLACK)
    fr.caption(cap, key, y=1650 if THEME != "dark" else 1482)
    return fr


STAGES = [
    (1, "Nak belajar daripada top tiga pemenang World Trading Tournament dua ribu dua puluh enam di Sarawak,", "BELAJAR DARI TOP 3 WTT", {"TOP", "3"}),
    (2, "dan juga nombor satu leaderboard di platform My Fund F X?", "NOMBOR 1 MYFUNDFX", {"1"}),
    (3, "Klik link dekat bio, register sekarang,", "KLIK LINK DI BIO", {"BIO"}),
    (4, "dan claim tujuh ebook dan tujuh e-video secara percuma.", "CLAIM SECARA PERCUMA", {"PERCUMA"}),
]

if __name__ == "__main__":
    for st, t, cap, key in STAGES:
        card(st, cap, key).save(f"{OUT}/cta{st}.jpg")
    print("ok")
