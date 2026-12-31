import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import batch
from batch import *

GRAY = HARAM_GRAY


def impulse(c, i0, closes, start):
    o = start
    for k, cl in enumerate(closes):
        c[i0 + k] = [o, o + 0.3, cl - 0.5, cl]
        o = cl


# ---------- A: RSS + engulf ----------
DA = gen_candles([(0, 40), (6, 60), (8, 55), (11, 68), (13, 63), (16, 72.5), (17, 72), (21, 51), (23, 54), (27, 69), (28, 69), (35, 48), (39, 42)], 40, seed=52, vol=0.7)
set_low(DA, 8, 55); floor_lows(DA, 9, 12, lambda i: 55.4); set_low(DA, 13, 63); floor_lows(DA, 14, 15, lambda i: 63.4)
cap_highs(DA, 0, 15, 68); set_high(DA, 11, 68)
DA[16] = [68.5, 73.0, 68.2, 72.6]
DA[17] = [72.8, 73.0, 67.5, 67.9]
impulse(DA, 18, [64.0, 60.0, 56.0, 51.5], 67.9)
cap_highs(DA, 22, 26, 66); cap_highs(DA, 29, 39, 69.5)
CFG_A = dict(data=DA, R=(68, 8), S1=(63, 12), S2=(55, 6), punca=(16, 31, 67.4, 73.1), haram=(13, 31, 55, 63),
             mom=(17, 21), rbreak=16, engulf=17, sell=28, hooksell=(23, 58), hooksl=(26, 66))

# ---------- B: trendline + RSS ----------
TL2 = lambda i: 42 + 0.55 * i
DB = gen_candles([(0, 42), (5, 45.5), (8, 55), (11, 48.6), (13, 60), (15, 57.5), (16, 59), (17, 64), (22, 46), (24, 50), (28, 62), (29, 62), (35, 47), (39, 40)], 40, seed=61, vol=0.7)
floor_lows(DB, 0, 16, TL2); set_low(DB, 5, TL2(5)); set_low(DB, 11, 48.6)
floor_lows(DB, 12, 16, lambda i: 57.3); set_low(DB, 15, 57)
cap_highs(DB, 0, 16, 60.5); set_high(DB, 13, 60.5)
DB[17] = [59.0, 64.3, 58.7, 64.0]
DB[18] = [64.1, 64.6, 58.2, 58.5]
impulse(DB, 19, [55.0, 51.5, 48.0, 45.5], 58.5)
cap_highs(DB, 23, 26, 57.5); cap_highs(DB, 30, 39, 63)
CFG_B = dict(data=DB, R=(60.5, 9), S1=(57, 12), S2=(48.6, 8), punca=(17, 32, 58.0, 64.7), haram=(11, 32, 48.6, 57),
             mom=(18, 22), rbreak=17, engulf=18, sell=29, tl=TL2, hooksellq=19)

# ---------- C: double top + RSS ----------
DC = gen_candles([(0, 40), (6, 58), (8, 55), (12, 70), (16, 62), (19, 68), (20, 71), (25, 53.5), (27, 57), (30, 69), (31, 69), (36, 50), (39, 43)], 40, seed=71, vol=0.7)
set_low(DC, 8, 55); floor_lows(DC, 9, 15, lambda i: 55.3); set_low(DC, 16, 62); floor_lows(DC, 17, 19, lambda i: 62.3)
cap_highs(DC, 0, 19, 70); set_high(DC, 12, 70)
DC[20] = [67.5, 71.6, 67.2, 71.2]
DC[21] = [71.3, 71.6, 66.6, 66.9]
impulse(DC, 22, [63.0, 59.5, 56.5, 53.5], 66.9)
cap_highs(DC, 26, 28, 65); cap_highs(DC, 32, 39, 69.5)
CFG_C = dict(data=DC, R=(70, 10), S1=(62, 14), S2=(55, 6), punca=(20, 34, 66.5, 71.7), haram=(16, 34, 55, 62),
             mom=(21, 25), rbreak=20, engulf=21, sell=30, tops=(12, 20), neck=True, eng_off=(7, -1.0), rb_dx=5, hooksell=(27, 60))


def make_draw(cfg, title):
    D = cfg["data"]; DMr = mirror(D)

    def draw(s):
        buy = s.get("buy")
        data = DMr if buy else D
        pk = (lambda p: 110 - p) if buy else (lambda p: p)
        f = base_frame(data, s["n"], title)
        if s.get("haram"):
            i0, i1, lo, hi = cfg["haram"]
            y0, y1 = sorted([f.y(pk(lo)), f.y(pk(hi))])
            f.d.rectangle([f.x(i0), y0, f.x(i1), y1], fill=(120, 120, 120, 45), outline=GRAY + (200,), width=3 * S)
        if s.get("punca"):
            i0, i1, lo, hi = cfg["punca"]
            f.zone(i0, i1, pk(lo), pk(hi), "buy" if buy else "sell", "PUNCA BREAKOUT")
        f.candles()
        if s.get("tl") and cfg.get("tl"):
            tl = cfg["tl"]
            f.tline(0, pk(tl(0)), 26, pk(tl(26)))
        if s.get("R"):
            p, i0 = cfg["R"]
            f.hline(pk(p), i0, 36, "S" if buy else ("TOP 1" if cfg.get("neck") else "R"))
        if s.get("S1"):
            p, i0 = cfg["S1"]
            lab = "NECK" if cfg.get("neck") else "S1"
            f.hline(pk(p), i0, 36, ("R1" if not cfg.get("neck") else "NECK") if buy else lab, color=ORANGE if cfg.get("neck") else BLACK)
        if s.get("S2"):
            p, i0 = cfg["S2"]
            f.hline(pk(p), i0, 36, "R2" if buy else "S2")
        if s.get("tops") and cfg.get("tops"):
            for k, i in enumerate(cfg["tops"]):
                hi = max(D[j][1] for j in range(i - 1, i + 2))
                lab = ("BOTTOM " if buy else "TOP ") + str(k + 1)
                f.tag(i, pk(hi + 1.2) if not buy else pk(hi + 1.2), lab, BLACK, below=bool(buy))
        if s.get("rb"):
            i = cfg["rbreak"]
            f.tag(i + cfg.get("rb_dx", -4), pk(D[i][1] + 1.5), "S PECAH" if buy else "R PECAH", BLUE if buy else RED, below=bool(buy))
        if s.get("mom"):
            i0, i1 = cfg["mom"]
            hi = max(D[j][1] for j in range(i0, i1 + 1)); lo = min(D[j][2] for j in range(i0, i1 + 1))
            y0, y1 = sorted([f.y(pk(hi + 0.4)), f.y(pk(lo - 0.4))])
            f.d.rectangle([f.x(i0) - 20 * S, y0, f.x(i1) + 20 * S, y1], outline=ORANGE, width=5 * S)
            f.tag((i0 + i1) / 2, pk(lo - 0.6), "MOMENTUM 1 WARNA", ORANGE, below=not buy)
        if s.get("body"):
            i = cfg["mom"][1]
            o, h, l, c = D[i]
            y0, y1 = sorted([f.y(pk(o + 0.3)), f.y(pk(c - 0.3))])
            f.d.rectangle([f.x(i) - 24 * S, y0, f.x(i) + 24 * S, y1], outline=BLACK, width=5 * S)
        if s.get("engulf"):
            i = cfg["engulf"]
            dx, dy = cfg.get("eng_off", (2.5, 1.6))
            f.tag(i + dx, pk(D[i][1] + dy), "ENGULF FRESH", BLACK, below=bool(buy))
        if s.get("haramlab"):
            i0, i1, lo, hi = cfg["haram"]
            f.tag((i0 + i1) / 2 + 2, pk((lo + hi) / 2 + 1.5), "HARAM ENTRY ZONE", GRAY)
        if s.get("sell"):
            i = cfg["sell"]
            hi = D[i][1]
            f.arrow(i, pk(hi + 2.5), up=bool(buy), color=BLUE if buy else RED)
        if s.get("hook"):
            if cfg.get("hooksellq") is not None:
                i = cfg["hooksellq"]
                f.tag(i, D[i][1] + 2, "SELL?", RED)
            else:
                i, p = cfg["hooksell"]
                f.tag(i, p, "SELL", RED, below=True)
                if cfg.get("hooksl"):
                    i2, p2 = cfg["hooksl"]
                    f.tag(i2, p2, "KENA SL", BLACK)
                else:
                    cross(f, i, p - 1.5, 46)
        if s.get("banner"):
            banner(f, s["banner"], s.get("bcol", BLACK))
        f.header(*title)
        f.caption(s["cap"], s["key"], y=1650 if THEME != "dark" else 1490)
        return f
    return draw


ALL = dict(R=1, S1=1, S2=1, rb=1)
BA2 = [
    dict(t="Korang sell kat support yang dah pecah, terus kena SL?", cap="SELL KAT SUPPORT PECAH?", key={"PECAH?"}, n=27, frm=21, hook=1, S1=1, S2=1),
    dict(t="Sebab tu haram entry zone.", cap="ITU HARAM ENTRY ZONE", key={"HARAM"}, n=27, hook=1, S1=1, S2=1, haram=1, haramlab=1),
    dict(t="Ini struktur RSS yang maza guna untuk sell.", cap="STRUKTUR RSS", key={"RSS"}, n=13, banner="RSS = R PECAH > S PECAH > S PECAH", bcol=RED),
    dict(t="Pertama, harga pecah resistance dulu, buat high baru.", cap="1. RESISTANCE PECAH", key={"PECAH"}, n=17, frm=13, R=1, rb=1),
    dict(t="Lepas tu keluar candle momentum, satu warna, pecah support pertama,", cap="MOMENTUM PECAH S1", key={"MOMENTUM"}, n=20, frm=17, R=1, rb=1, S1=1, S2=1, mom=1),
    dict(t="dan pecah support kedua.", cap="PECAH S2", key={"S2"}, n=22, frm=20, R=1, rb=1, S1=1, S2=1, mom=1),
    dict(t="Close dengan body, bukan shadow.", cap="CLOSE DENGAN BODY", key={"BODY"}, n=22, R=1, rb=1, S1=1, S2=1, mom=1, body=1),
    dict(t="Sekarang RSS dah lengkap.", cap="RSS LENGKAP", key={"LENGKAP"}, n=22, R=1, rb=1, S1=1, S2=1, mom=1, banner="RSS LENGKAP", bcol=RED),
    dict(t="Kawasan support yang pecah tu, ramai orang tunggu sell kat situ.", cap="RAMAI TUNGGU SELL KAT SINI", key={"SINI"}, n=22, R=1, S1=1, S2=1, haram=1),
    dict(t="Maza panggil haram entry zone.", cap="HARAM ENTRY ZONE", key={"HARAM"}, n=22, R=1, S1=1, S2=1, haram=1, haramlab=1),
    dict(t="Jangan masuk.", cap="JANGAN MASUK", key={"JANGAN"}, n=22, R=1, S1=1, S2=1, haram=1, haramlab=1, banner="JANGAN MASUK", bcol=GRAY),
    dict(t="Maza tengok balik kat atas.", cap="TENGOK KAT ATAS", key={"ATAS"}, n=22, R=1, S1=1, S2=1, haram=1, haramlab=1),
    dict(t="Cari punca breakout, candle yang mula-mula tolak harga jatuh.", cap="CARI PUNCA BREAKOUT", key={"PUNCA"}, n=22, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1),
    dict(t="Kat situ mesti ada engulf yang fresh.", cap="MESTI ADA ENGULF FRESH", key={"FRESH"}, n=22, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1),
    dict(t="Engulf tu la zone sell maza.", cap="ITU ZONE SELL MAZA", key={"SELL"}, n=22, R=1, S1=1, S2=1, haram=1, punca=1, engulf=1),
    dict(t="Bila harga pullback naik sampai engulf tu, baru maza sell.", cap="PULLBACK KE ENGULF, BARU SELL", key={"SELL"}, n=40, frm=22, R=1, S1=1, S2=1, haram=1, punca=1, engulf=1, sell=1),
    dict(t="Buy pun sama, terbalikkan.", cap="BUY? TERBALIKKAN", key={"BUY?"}, n=40, frm=12, buy=1, R=1, S1=1, S2=1, haram=1, punca=1, rb=1, banner="SRR = S PECAH > R PECAH > R PECAH", bcol=BLUE),
    dict(t="SRR: support pecah, dua resistance pecah, buy kat engulf punca breakout bawah.", cap="SRR: BUY KAT PUNCA BAWAH", key={"SRR:", "PUNCA"}, n=40, buy=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1, rb=1),
    dict(t="Engulf bukan kat mana-mana.", cap="BUKAN KAT MANA-MANA", key={"BUKAN"}, n=40, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1),
    dict(t="Engulf kat punca breakout.", cap="ENGULF KAT PUNCA BREAKOUT", key={"PUNCA"}, n=40, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1, banner="ENGULF = PUNCA BREAKOUT", bcol=RED),
    dict(t="Save video ni, cari satu RSS kat chart gold korang minggu ni.", cap="SAVE & CARI 1 RSS", key={"SAVE"}, n=40, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1, banner="SAVE VIDEO NI", bcol=ORANGE),
]

BB2 = [
    dict(t="Trendline pecah, korang terus sell?", cap="TRENDLINE PECAH, TERUS SELL?", key={"SELL?"}, n=21, frm=15, tl=1, hook=1),
    dict(t="Tunggu dulu.", cap="TUNGGU DULU", key={"TUNGGU"}, n=21, tl=1, hook=1, banner="TUNGGU DULU", bcol=RED),
    dict(t="Trendline pecah tu baru separuh cerita.", cap="BARU SEPARUH CERITA", key={"SEPARUH"}, n=21, tl=1),
    dict(t="Harga naik ikut trendline, dan sebelum dia pusing, dia pecah resistance dulu, buat high baru.", cap="RESISTANCE PECAH DULU", key={"PECAH"}, n=18, frm=4, tl=1, R=1, rb=1),
    dict(t="Lepas tu candle momentum satu warna turun, pecah trendline, pecah support pertama, dan pecah support kedua.", cap="MOMENTUM PECAH S1 & S2", key={"MOMENTUM"}, n=23, frm=18, tl=1, R=1, rb=1, S1=1, S2=1, mom=1),
    dict(t="Sekarang baru RSS lengkap.", cap="BARU RSS LENGKAP", key={"RSS"}, n=23, tl=1, R=1, rb=1, S1=1, S2=1, mom=1, banner="RSS = R PECAH > S PECAH > S PECAH", bcol=RED),
    dict(t="Ramai trader tunggu retest trendline untuk sell.", cap="RAMAI TUNGGU RETEST", key={"RETEST"}, n=23, tl=1, R=1, S1=1, S2=1, haram=1),
    dict(t="Kawasan tu maza panggil haram entry zone.", cap="HARAM ENTRY ZONE", key={"HARAM"}, n=23, tl=1, R=1, S1=1, S2=1, haram=1, haramlab=1),
    dict(t="Maza tak sell kat situ.", cap="MAZA TAK SELL KAT SITU", key={"TAK"}, n=23, tl=1, R=1, S1=1, S2=1, haram=1, haramlab=1, banner="JANGAN MASUK", bcol=GRAY),
    dict(t="Maza naik atas, cari punca breakout, candle engulf yang mulakan kejatuhan tu.", cap="CARI PUNCA BREAKOUT", key={"PUNCA"}, n=23, tl=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1),
    dict(t="Bila harga pullback sampai zone tu, baru maza sell.", cap="SAMPAI ZONE, BARU SELL", key={"SELL"}, n=40, frm=23, tl=1, R=1, S1=1, S2=1, haram=1, punca=1, engulf=1, sell=1),
    dict(t="Buy terbalik.", cap="BUY TERBALIK", key={"BUY"}, n=40, buy=1, tl=1, R=1, S1=1, S2=1, haram=1, punca=1, rb=1, banner="SRR = S PECAH > R PECAH > R PECAH", bcol=BLUE),
    dict(t="Trendline turun, support pecah dulu, lepas tu dua resistance pecah, buy kat punca breakout.", cap="SRR: BUY KAT PUNCA", key={"SRR:", "PUNCA"}, n=40, buy=1, tl=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1, rb=1),
    dict(t="Trendline bagi amaran, RSS bagi pengesahan, punca breakout bagi entry.", cap="AMARAN, SAH, ENTRY", key={"ENTRY"}, n=40, tl=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1, banner="TRENDLINE > RSS > PUNCA BREAKOUT"),
    dict(t="Save dan share kat kawan yang selalu sell awal.", cap="SAVE & SHARE", key={"SAVE", "SHARE"}, n=40, tl=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1, banner="SAVE VIDEO NI", bcol=ORANGE),
]

BC2 = [
    dict(t="Double top dah terbentuk, korang sell kat neckline, tapi harga naik balik?", cap="SELL KAT NECKLINE?", key={"NECKLINE?"}, n=30, frm=24, tops=1, S1=1, hook=1),
    dict(t="Ni sebabnya.", cap="NI SEBABNYA", key={"SEBABNYA"}, n=30, tops=1, S1=1, hook=1, banner="NI SEBABNYA", bcol=RED),
    dict(t="Maza tak trade pattern terus.", cap="TAK TRADE PATTERN TERUS", key={"TERUS"}, n=20, tops=1),
    dict(t="Maza tunggu pattern tu bentuk RSS.", cap="TUNGGU PATTERN BENTUK RSS", key={"RSS"}, n=20, tops=1, banner="PATTERN + RSS"),
    dict(t="Pertama, top kedua pecah sikit atas top pertama.", cap="1. TOP 2 PECAH TOP 1", key={"PECAH"}, n=21, frm=17, tops=1, R=1),
    dict(t="Itu resistance pecah.", cap="RESISTANCE PECAH", key={"PECAH"}, n=21, tops=1, R=1, rb=1),
    dict(t="Kedua, candle momentum satu warna turun pecah neckline.", cap="2. MOMENTUM PECAH NECKLINE", key={"NECKLINE"}, n=24, frm=21, tops=1, R=1, rb=1, S1=1, mom=1),
    dict(t="Ketiga, dia pecah satu lagi support bawah neckline.", cap="3. PECAH SUPPORT KEDUA", key={"KEDUA"}, n=26, frm=24, tops=1, R=1, rb=1, S1=1, S2=1, mom=1),
    dict(t="Sekarang RSS lengkap.", cap="RSS LENGKAP", key={"LENGKAP"}, n=26, tops=1, R=1, rb=1, S1=1, S2=1, mom=1, banner="RSS = R PECAH > S PECAH > S PECAH", bcol=RED),
    dict(t="Neckline yang pecah tu, semua orang tunggu retest untuk sell.", cap="SEMUA TUNGGU RETEST NECKLINE", key={"NECKLINE"}, n=26, tops=1, R=1, S1=1, S2=1, haram=1),
    dict(t="Itu haram entry zone.", cap="HARAM ENTRY ZONE", key={"HARAM"}, n=26, tops=1, R=1, S1=1, S2=1, haram=1, haramlab=1, banner="JANGAN MASUK", bcol=GRAY),
    dict(t="Zone sell maza ada kat atas, kat punca breakout, engulf fresh kat top kedua.", cap="ZONE SELL KAT TOP KEDUA", key={"SELL"}, n=26, tops=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1),
    dict(t="Bila harga pullback sampai situ, baru maza sell.", cap="PULLBACK SAMPAI, BARU SELL", key={"SELL"}, n=40, frm=26, tops=1, R=1, S1=1, S2=1, haram=1, punca=1, engulf=1, sell=1),
    dict(t="Untuk buy, double bottom dengan SRR.", cap="BUY: DOUBLE BOTTOM + SRR", key={"SRR"}, n=40, frm=12, buy=1, tops=1, R=1, S1=1, S2=1, haram=1, punca=1, banner="DOUBLE BOTTOM + SRR", bcol=BLUE),
    dict(t="Logik sama, cuma terbalik.", cap="LOGIK SAMA, TERBALIK", key={"TERBALIK"}, n=40, buy=1, tops=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1),
    dict(t="Pattern bagi bentuk, RSS bagi pengesahan.", cap="BENTUK + PENGESAHAN", key={"PENGESAHAN"}, n=40, tops=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1, banner="PATTERN = BENTUK  |  RSS = SAH"),
    dict(t="Save video ni, cari satu double top kat chart gold korang malam ni.", cap="SAVE & CARI 1 DOUBLE TOP", key={"SAVE"}, n=40, tops=1, R=1, S1=1, S2=1, haram=1, haramlab=1, punca=1, engulf=1, sell=1, banner="SAVE VIDEO NI", bcol=ORANGE),
]

drawA2 = make_draw(CFG_A, ("Sell Kat Support Pecah?", "Itu HARAM ENTRY ZONE"))
drawB2 = make_draw(CFG_B, ("TRENDLINE Pecah", "Terus Sell? Tunggu Dulu"))
drawC2 = make_draw(CFG_C, ("DOUBLE TOP Dah Ada", "Tapi Kenapa Naik Balik?"))

if __name__ == "__main__":
    if sys.argv[1] == "preview":
        import os
        os.makedirs("/tmp/srr/prev", exist_ok=True)
        from PIL import Image
        rows = []
        for name, beats, dr in [("A", BA2, drawA2), ("B", BB2, drawB2), ("C", BC2, drawC2)]:
            pick = [0, 4, len(beats) // 2 + 1, len(beats) - 6, len(beats) - 1]
            ims = [dr(dict(beats[k])).img.resize((216, 384)) for k in pick]
            rows.append(ims)
        sh = Image.new("RGB", (216 * 5, 384 * 3), "white")
        for r, ims in enumerate(rows):
            for c, im in enumerate(ims):
                sh.paste(im, (c * 216, r * 384))
        sh.save("/tmp/srr/prev/sheet2.jpg")
        print("ok")
    else:
        batch.VO = sys.argv[1]
        sil = silences(batch.VO)
        total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", batch.VO], capture_output=True, text=True).stdout)
        longs = [(a, b) for a, b in sil if b - a > 2.0]
        print("long pauses", longs)
        (a1, b1), (a2, b2) = longs[:2]
        segs = [(0.0, a1 + 0.25), (b1 - 0.2, a2 + 0.25), (b2 - 0.2, total)]
        for (name, beats, dr), (s0, s1) in zip([("Maza_SRR_RSS_Engulfing", BA2, drawA2), ("Maza_SRR_RSS_Trendline", BB2, drawB2), ("Maza_SRR_RSS_Double_Top", BC2, drawC2)], segs):
            build(name, beats, dr, s0, s1, sil)
