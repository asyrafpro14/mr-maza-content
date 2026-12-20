import os
import sys, os, re, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *

VO = os.environ.get("SRR_VO", "/tmp/srr/vo.mp3")
OUTDIR = os.environ.get("SRR_OUT", "/tmp/srr/final")
os.makedirs(OUTDIR, exist_ok=True)


def silences(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "silencedetect=noise=-35dB:d=0.18", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", r)]
    en = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", r)]
    return list(zip(st, en))


def times_for(beats, seg0, seg1, sil):
    mids = [(a + b) / 2 for a, b in sil if a > seg0 + 0.2 and b < seg1 - 0.2]
    total = sum(len(b["t"]) for b in beats)
    out, cum, prev = [0.0], 0, 0.0
    for b in beats[:-1]:
        cum += len(b["t"])
        exp = (seg1 - seg0) * cum / total
        cands = [m - seg0 for m in mids if m - seg0 > prev + 0.4]
        t = min(cands, key=lambda m: abs(m - exp)) if cands else exp
        out.append(t)
        prev = t
    return out


def mirror(c):
    return [[110 - o, 110 - l, 110 - h, 110 - cl] for o, h, l, cl in c]


def banner(f, text, color=BLACK, y=476):
    fo = font(F_XB, 46)
    tw = f.d.textlength(text, font=fo)
    x = (W * S - tw) / 2
    f.d.rounded_rectangle([x - 28 * S, y * S, x + tw + 28 * S, (y + 74) * S], 18 * S, fill=color)
    f.d.text((x, (y + 6) * S), text, font=fo, fill=on(color))


def cross(f, i, p, size=60):
    x, y = f.x(i), f.y(p)
    s = size * S
    f.d.line([(x - s, y - s), (x + s, y + s)], fill=RED, width=14 * S)
    f.d.line([(x - s, y + s), (x + s, y - s)], fill=RED, width=14 * S)


def base_frame(data, n, title):
    f = Frame(data[:max(n, 1)], top=640, bottom=1560) if THEME != "dark" else Frame(data[:max(n, 1)], top=600, bottom=1440)
    lo = min(x[2] for x in data); hi = max(x[1] for x in data); sp = hi - lo
    f.lo, f.hi = lo - sp * 0.1, hi + sp * 0.1
    f.c = data[:n]
    f.step = (f.right - f.left) / len(data)
    f.grid()
    return f


def set_low(c, i, p):
    c[i][2] = p
    c[i][0] = max(c[i][0], p + 0.4); c[i][3] = max(c[i][3], p + 0.4)
    c[i][1] = max(c[i][1], c[i][0], c[i][3])


def set_high(c, i, p):
    c[i][1] = p
    c[i][0] = min(c[i][0], p - 0.4); c[i][3] = min(c[i][3], p - 0.4)
    c[i][2] = min(c[i][2], c[i][0], c[i][3])


def floor_lows(c, i0, i1, fn):
    for i in range(i0, i1 + 1):
        lv = fn(i)
        if c[i][2] < lv:
            set_low(c, i, lv)


def cap_highs(c, i0, i1, lv):
    for i in range(i0, i1 + 1):
        if c[i][1] > lv:
            set_high(c, i, lv)


# ---------------- VIDEO A: RSS + ENGULF ----------------
A = gen_candles([(0, 40), (4, 59), (6, 56), (9, 66), (11, 62), (14, 72), (17, 61), (19, 58), (21, 52), (25, 60), (26, 60), (32, 45), (39, 38)], 40, seed=21, vol=0.8)
A[25] = [57.5, 60.6, 57.2, 60.3]
A[26] = [60.5, 61.0, 55.4, 55.8]
A[20] = [57.0, 57.4, 51.8, 52.3]
floor_lows(A, 7, 10, lambda i: 56.3); floor_lows(A, 12, 16, lambda i: 62.3)
set_low(A, 6, 56); set_low(A, 11, 62); cap_highs(A, 0, 39, 72); set_high(A, 14, 72)
AM = mirror(A)
TA = ("ENGULF Je Tak Cukup", "Kena Ada RSS Dulu")


def drawA(s):
    data = AM if s.get("buy") else A
    f = base_frame(data, s["n"], TA)
    buy = s.get("buy")
    pk = (lambda p: 110 - p) if buy else (lambda p: p)
    if s.get("zone"):
        f.zone(19, 31, pk(56.8), pk(61.6), "buy" if buy else "sell")
    if s.get("hook"):
        f.zone(23, 28, pk(55), pk(62), "sell")
    f.candles()
    if s.get("R"):
        f.hline(pk(72.5), 10, 36, "S" if buy else "R")
    if s.get("S1"):
        f.hline(pk(62), 9, 34, "R1" if buy else "S1")
    if s.get("S2"):
        f.hline(pk(56), 4, 34, "R2" if buy else "S2")
    if s.get("NS"):
        f.hline(pk(52), 18, 36, "NR" if buy else "NS", color=ORANGE)
    if s.get("p1"):
        f.tag(17, pk(56) if not buy else pk(68), "PECAH", RED if not buy else BLUE, below=not buy)
    if s.get("p2"):
        f.tag(20, pk(49) if not buy else pk(55), "PECAH", RED if not buy else BLUE, below=not buy)
    if s.get("body"):
        f.d.rectangle([f.x(20) - 22 * S, f.y(57.8), f.x(20) + 22 * S, f.y(51.4)], outline=ORANGE, width=5 * S)
        f.tag(20, 50.5, "BODY CLOSE", ORANGE, below=True)
    if s.get("engulf"):
        f.tag(26, pk(63) if not buy else pk(52.5), "ENGULF" + (" SOLID" if s.get("solid") else ""), BLACK, below=bool(buy))
    if s.get("wait"):
        f.tag(23, pk(48), "TUNGGU", BLACK, below=not buy)
    if s.get("hook"):
        f.tag(26, 63, "ENGULF")
        cross(f, 26, 58, 70)
    if s.get("banner"):
        banner(f, s["banner"], s.get("bcol", BLACK))
    f.header(*TA)
    f.caption(s["cap"], s["key"], y=1650)
    return f


BA = [
    dict(t="Engulf je tak cukup.", cap="ENGULF JE TAK CUKUP", key={"CUKUP"}, n=28, hook=1, view=(18, 30)),
    dict(t="Engulf yang maza masuk, mesti datang lepas satu struktur ni.", cap="MESTI ADA STRUKTUR", key={"STRUKTUR"}, n=27),
    dict(t="Struktur tu nama dia RSS untuk sell, SRR untuk buy.", cap="RSS SELL, SRR BUY", key={"RSS", "SRR"}, n=27, banner="RSS = SELL  |  SRR = BUY"),
    dict(t="RSS: harga buat resistance,", cap="HARGA BUAT RESISTANCE", key={"RESISTANCE"}, n=15, frm=6, R=1),
    dict(t="lepas tu pecah support pertama,", cap="PECAH SUPPORT PERTAMA", key={"PECAH"}, n=19, frm=15, R=1, S1=1, p1=1),
    dict(t="dan pecah support kedua.", cap="PECAH SUPPORT KEDUA", key={"PECAH"}, n=22, frm=19, R=1, S1=1, S2=1, p1=1, p2=1, NS=1),
    dict(t="Minimum dua level kena pecah.", cap="MINIMUM 2 LEVEL", key={"2"}, n=22, R=1, S1=1, S2=1, NS=1, banner="MINIMUM 2 LEVEL PECAH", bcol=RED),
    dict(t="Candle yang pecahkan level tu mesti close dengan body.", cap="MESTI CLOSE DENGAN BODY", key={"BODY"}, n=22, R=1, S1=1, S2=1, NS=1, body=1),
    dict(t="Kalau shadow je yang tembus, maza tak kira.", cap="SHADOW JE? TAK KIRA", key={"SHADOW"}, n=22, R=1, S1=1, S2=1, NS=1, body=1, banner="SHADOW SAHAJA = TAK SAH", bcol=RED),
    dict(t="Bila RSS dah lengkap, maza tak kejar.", cap="RSS LENGKAP, JANGAN KEJAR", key={"JANGAN", "KEJAR"}, n=22, R=1, S1=1, S2=1, NS=1, banner="RSS LENGKAP"),
    dict(t="Maza tunggu harga pullback naik balik.", cap="TUNGGU PULLBACK", key={"PULLBACK"}, n=26, frm=22, R=1, S1=1, S2=1, NS=1, wait=1),
    dict(t="Masa pullback tu, baru maza cari engulf.", cap="BARU CARI ENGULF", key={"ENGULF"}, n=26, R=1, S1=1, S2=1, NS=1, zone=1),
    dict(t="Engulf solid, satu candle merah telan penuh candle biru sebelum dia, itu paling padu.", cap="ENGULF SOLID PALING PADU", key={"SOLID"}, n=27, frm=26, R=1, S1=1, S2=1, NS=1, zone=1, engulf=1, solid=1),
    dict(t="RSS bagi arah, engulf bagi masa.", cap="RSS ARAH, ENGULF MASA", key={"ARAH,", "MASA"}, n=40, frm=27, R=1, S1=1, S2=1, NS=1, zone=1, engulf=1, banner="RSS = ARAH  |  ENGULF = MASA"),
    dict(t="Untuk buy, terbalikkan. SRR, tunggu pullback, cari engulf biru.", cap="BUY: SRR + ENGULF BIRU", key={"SRR", "BIRU"}, n=40, frm=14, buy=1, R=1, S1=1, S2=1, NS=1, zone=1, engulf=1, banner="SRR = BUY", bcol=BLUE),
    dict(t="Struktur dulu, engulf kemudian.", cap="STRUKTUR DULU, ENGULF KEMUDIAN", key={"STRUKTUR"}, n=40, R=1, S1=1, S2=1, NS=1, zone=1, engulf=1),
    dict(t="Save video ni, buka chart gold korang, cari satu RSS minggu ni.", cap="SAVE & CARI 1 RSS", key={"SAVE"}, n=40, R=1, S1=1, S2=1, NS=1, zone=1, engulf=1, banner="SAVE VIDEO NI", bcol=ORANGE),
]

# ---------------- VIDEO B: RSS + TRENDLINE ----------------
B = gen_candles([(0, 34), (6, 40), (9, 52), (12, 44), (15, 56), (18, 48), (21, 62), (24, 51), (25, 54), (29, 42), (33, 51), (34, 51), (39, 34)], 40, seed=33, vol=0.8)
B[24] = [55.5, 56.0, 50.6, 51.0]
B[33] = [48.5, 51.8, 48.2, 51.5]
B[34] = [51.6, 52.2, 46.8, 47.1]
TLB = lambda i: 36 + 0.6667 * i
floor_lows(B, 0, 23, TLB)
for _i in (6, 12, 18): set_low(B, _i, TLB(_i))
floor_lows(B, 19, 23, lambda i: max(TLB(i), 48.3)); floor_lows(B, 13, 17, lambda i: max(TLB(i), 44.3))
B[24] = [55.5, 56.0, 50.6, 50.9]
cap_highs(B, 0, 39, 62); set_high(B, 21, 62)
BM = mirror(B)
TB = ("TRENDLINE Pecah", "Terus Sell? Tunggu Dulu")


def drawB(s):
    buy = s.get("buy")
    data = BM if buy else B
    f = base_frame(data, s["n"], TB)
    pk = (lambda p: 110 - p) if buy else (lambda p: p)
    if s.get("zone"):
        f.zone(28, 36, pk(47.5), pk(52.8), "buy" if buy else "sell", "RETEST")
    f.candles()
    if s.get("tl"):
        f.tline(1, pk(TLB(1)), 27, pk(TLB(27)), color=(20, 40, 120))
    if s.get("touch"):
        for i, p in [(6, TLB(6) - 1), (12, TLB(12) - 1), (18, TLB(18) - 1)]:
            f.tag(i, pk(p) if not buy else pk(p), "HORMAT", BLUE, below=True)
    if s.get("body"):
        f.d.rectangle([f.x(24) - 22 * S, f.y(56.4), f.x(24) + 22 * S, f.y(50.2)], outline=ORANGE, width=5 * S)
        f.tag(24, 49.5, "BODY CLOSE", ORANGE, below=True)
    if s.get("S1"):
        f.hline(pk(48), 17, 36, "R1" if buy else "S1")
    if s.get("S2"):
        f.hline(pk(44), 11, 36, "R2" if buy else "S2")
    if s.get("sellq"):
        f.tag(24, 58, "SELL?", RED)
    if s.get("sell"):
        f.arrow(34, 54.5, up=False, color=RED)
        f.tag(34, 55.5, "SELL", RED)
    if s.get("banner"):
        banner(f, s["banner"], s.get("bcol", BLACK))
    f.header(*TB)
    f.caption(s["cap"], s["key"], y=1650)
    return f


BB = [
    dict(t="Trendline pecah, korang terus sell?", cap="TRENDLINE PECAH, TERUS SELL?", key={"SELL?"}, n=25, frm=20, tl=1, sellq=1),
    dict(t="Tunggu dulu.", cap="TUNGGU DULU", key={"TUNGGU"}, n=25, tl=1, sellq=1, banner="TUNGGU DULU", bcol=RED),
    dict(t="Pecah satu garisan belum tentu harga pusing.", cap="BELUM TENTU PUSING", key={"BELUM"}, n=25, tl=1),
    dict(t="Harga naik ikut trendline.", cap="HARGA NAIK IKUT TRENDLINE", key={"TRENDLINE"}, n=22, frm=4, tl=1),
    dict(t="Selagi garisan tu dihormati, maza tak cari sell.", cap="DIHORMATI = TAK SELL", key={"DIHORMATI"}, n=22, tl=1, touch=1),
    dict(t="Bila candle close dengan body bawah trendline, itu baru tanda pertama.", cap="BODY CLOSE = TANDA PERTAMA", key={"PERTAMA"}, n=25, frm=22, tl=1, body=1),
    dict(t="Belum cukup.", cap="BELUM CUKUP", key={"CUKUP"}, n=25, tl=1, body=1, banner="BELUM CUKUP", bcol=RED),
    dict(t="Maza tunggu RSS terbentuk.", cap="TUNGGU RSS", key={"RSS"}, n=25, tl=1),
    dict(t="Support pertama pecah,", cap="SUPPORT 1 PECAH", key={"PECAH"}, n=28, frm=25, tl=1, S1=1),
    dict(t="kemudian support kedua pecah.", cap="SUPPORT 2 PECAH", key={"PECAH"}, n=30, frm=28, tl=1, S1=1, S2=1),
    dict(t="Dua level.", cap="DUA LEVEL", key={"DUA"}, n=30, tl=1, S1=1, S2=1, banner="2 LEVEL PECAH"),
    dict(t="Sekarang trendline pecah, RSS pun lengkap.", cap="TRENDLINE + RSS", key={"RSS"}, n=30, tl=1, S1=1, S2=1, body=1),
    dict(t="Dua bukti, satu arah.", cap="DUA BUKTI, SATU ARAH", key={"BUKTI,"}, n=30, tl=1, S1=1, S2=1, body=1, banner="2 BUKTI = SELL", bcol=RED),
    dict(t="Lepas tu harga biasanya naik retest kawasan trendline yang dah pecah.", cap="TUNGGU RETEST", key={"RETEST"}, n=34, frm=30, tl=1, S1=1, S2=1, zone=1),
    dict(t="Situ maza tunggu candle tolak turun, baru sell.", cap="TOLAK TURUN, BARU SELL", key={"SELL"}, n=40, frm=34, tl=1, S1=1, S2=1, zone=1, sell=1),
    dict(t="Buy pun sama. Trendline turun pecah ke atas, tunggu SRR, tunggu retest.", cap="BUY: SRR + RETEST", key={"SRR", "RETEST"}, n=40, frm=16, buy=1, tl=1, S1=1, S2=1, zone=1, banner="SRR = BUY", bcol=BLUE),
    dict(t="Trendline bagi amaran, RSS bagi pengesahan.", cap="AMARAN + PENGESAHAN", key={"PENGESAHAN"}, n=40, tl=1, S1=1, S2=1, zone=1, sell=1, banner="TRENDLINE = AMARAN  |  RSS = SAH"),
    dict(t="Save, dan share kat kawan yang selalu sell awal sangat.", cap="SAVE & SHARE", key={"SAVE", "SHARE"}, n=40, tl=1, S1=1, S2=1, zone=1, sell=1, banner="SAVE VIDEO NI", bcol=ORANGE),
]

# ---------------- VIDEO C: DOUBLE TOP + RSS ----------------
C = gen_candles([(0, 38), (6, 58), (8, 54), (12, 70), (16, 60), (20, 70), (23, 57), (24, 59), (27, 50), (31, 59), (32, 59), (39, 40)], 40, seed=44, vol=0.8)
C[23] = [61.0, 61.4, 56.6, 57.0]
C[31] = [56.5, 59.6, 56.2, 59.3]
C[32] = [59.4, 60.0, 55.2, 55.5]
floor_lows(C, 9, 15, lambda i: 54.3); floor_lows(C, 17, 22, lambda i: 60.3)
set_low(C, 8, 54); set_low(C, 16, 60); cap_highs(C, 0, 39, 70); set_high(C, 12, 70); set_high(C, 20, 69.8)
CM = mirror(C)
TC = ("DOUBLE TOP Dah Ada", "Tapi Kenapa Naik Lagi?")


def drawC(s):
    buy = s.get("buy")
    data = CM if buy else C
    f = base_frame(data, s["n"], TC)
    pk = (lambda p: 110 - p) if buy else (lambda p: p)
    if s.get("zone"):
        f.zone(26, 34, pk(57.5), pk(61.5), "buy" if buy else "sell", "NECKLINE")
    f.candles()
    if s.get("big"):
        f.hline(pk(72.2), 0, 36, "S DAILY" if buy else "R DAILY", dash=False)
    if s.get("tops"):
        lab = "BOTTOM" if buy else "TOP"
        f.tag(12, pk(73.5) if not buy else pk(73.5), lab + " 1", BLACK, below=bool(buy))
        f.tag(20, pk(73.5) if not buy else pk(73.5), lab + " 2", BLACK, below=bool(buy))
    if s.get("S1"):
        f.hline(pk(60), 13, 35, "NECK = R1" if buy else "NECK = S1", color=ORANGE)
    if s.get("S2"):
        f.hline(pk(54), 7, 35, "R2" if buy else "S2")
    if s.get("body"):
        f.d.rectangle([f.x(23) - 22 * S, f.y(61.6), f.x(23) + 22 * S, f.y(56.2)], outline=ORANGE, width=5 * S)
    if s.get("sellq"):
        f.tag(20, 66, "SELL?", RED, below=True)
    if s.get("sell"):
        f.arrow(32, 63, up=False, color=RED)
    if s.get("banner"):
        banner(f, s["banner"], s.get("bcol", BLACK))
    f.header(*TC)
    f.caption(s["cap"], s["key"], y=1650)
    return f


BC = [
    dict(t="Double top dah terbentuk, korang sell, tapi harga naik lagi?", cap="DOUBLE TOP, TERUS SELL?", key={"SELL?"}, n=21, frm=14, tops=1, sellq=1),
    dict(t="Korang terlepas satu benda.", cap="TERLEPAS SATU BENDA", key={"TERLEPAS"}, n=21, tops=1, banner="ADA YANG TERTINGGAL", bcol=RED),
    dict(t="Chart pattern macam double top atau head and shoulders, maza tak trade terus.", cap="PATTERN JE? TAK CUKUP", key={"PATTERN"}, n=21, tops=1),
    dict(t="Maza tunggu pattern tu bentuk RSS.", cap="TUNGGU PATTERN BENTUK RSS", key={"RSS"}, n=21, tops=1, banner="PATTERN + RSS"),
    dict(t="Pertama, pattern mesti ada kat level besar.", cap="1. LEVEL BESAR", key={"BESAR"}, n=21, tops=1),
    dict(t="Resistance daily atau weekly.", cap="RESISTANCE DAILY / WEEKLY", key={"DAILY"}, n=21, tops=1, big=1),
    dict(t="Kedua, neckline pecah.", cap="2. NECKLINE PECAH", key={"NECKLINE"}, n=24, frm=21, tops=1, big=1, S1=1),
    dict(t="Itu support pertama pecah, candle close dengan body.", cap="SUPPORT 1, CLOSE BODY", key={"BODY"}, n=24, tops=1, big=1, S1=1, body=1),
    dict(t="Ketiga, harga pecah satu lagi support bawah neckline.", cap="3. SUPPORT 2 PECAH", key={"PECAH"}, n=28, frm=24, tops=1, big=1, S1=1, S2=1),
    dict(t="Sekarang RSS lengkap: resistance, pecah support, pecah support.", cap="RSS LENGKAP", key={"RSS"}, n=28, tops=1, big=1, S1=1, S2=1, banner="R  >  PECAH S1  >  PECAH S2"),
    dict(t="Bila RSS dah sah, baru pattern tu jadi setup reversal.", cap="BARU JADI REVERSAL", key={"REVERSAL"}, n=28, tops=1, big=1, S1=1, S2=1, banner="SETUP REVERSAL SAH", bcol=RED),
    dict(t="Maza tunggu harga pullback ke neckline yang dah pecah.", cap="TUNGGU PULLBACK KE NECKLINE", key={"NECKLINE"}, n=40, frm=28, tops=1, big=1, S1=1, S2=1, zone=1, sell=1),
    dict(t="Untuk buy, double bottom dengan SRR.", cap="BUY: DOUBLE BOTTOM + SRR", key={"SRR"}, n=40, frm=10, buy=1, tops=1, big=1, S1=1, S2=1, zone=1, banner="DOUBLE BOTTOM + SRR", bcol=BLUE),
    dict(t="Logik sama, cuma terbalik.", cap="LOGIK SAMA, TERBALIK", key={"TERBALIK"}, n=40, buy=1, tops=1, big=1, S1=1, S2=1, zone=1),
    dict(t="Pattern bagi bentuk, RSS bagi pengesahan.", cap="BENTUK + PENGESAHAN", key={"PENGESAHAN"}, n=40, tops=1, big=1, S1=1, S2=1, zone=1, sell=1, banner="PATTERN = BENTUK  |  RSS = SAH"),
    dict(t="Save video ni, cari satu double top kat chart gold korang malam ni.", cap="SAVE & CARI 1 DOUBLE TOP", key={"SAVE"}, n=40, tops=1, big=1, S1=1, S2=1, zone=1, sell=1, banner="SAVE VIDEO NI", bcol=ORANGE),
]


def hook_view(fr, data, s):
    """zoom for hook beat: redraw with subset."""
    return fr


def build(name, beats, draw, seg0, seg1, sil):
    work = f"/tmp/srr/work/{name}"
    os.makedirs(work, exist_ok=True)
    seg_audio = f"{work}/vo.m4a"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{seg0:.3f}", "-to", f"{seg1:.3f}", "-i", VO,
                    "-af", "afade=t=in:d=0.02", "-c:a", "aac", "-b:a", "192k", seg_audio], check=True)
    dur = seg1 - seg0
    ts = times_for(beats, seg0, seg1, sil)
    entries = []
    k = 0
    for bi, b in enumerate(beats):
        st = ts[bi]
        en = ts[bi + 1] if bi + 1 < len(beats) else dur
        frm = b.get("frm")
        steps = []
        if frm is not None and b["n"] > frm:
            cnt = b["n"] - frm
            span = min(en - st, max(0.6, cnt * 0.09))
            for j in range(cnt + 1):
                steps.append((st + span * j / cnt, frm + j))
        else:
            steps.append((st, b["n"]))
        for (t0, n) in steps:
            s = dict(b); s["n"] = n
            p = f"{work}/f{k:04d}.jpg"
            draw(s).save(p)
            entries.append((t0, p)); k += 1
    lines = []
    for i, (t0, p) in enumerate(entries):
        t1 = entries[i + 1][0] if i + 1 < len(entries) else dur + 0.6
        lines.append(f"file '{p}'\nduration {max(0.034, t1 - t0):.3f}\n")
    lines.append(f"file '{entries[-1][1]}'\n")
    open(f"{work}/list.txt", "w").write("".join(lines))
    out = f"{OUTDIR}/{name}.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{work}/list.txt", "-i", seg_audio,
                    "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                    "-c:a", "aac", "-b:a", "192k", "-af", "apad=pad_dur=0.6", "-shortest", "-movflags", "+faststart", out], check=True)
    print(name, f"{dur:.1f}s", k, "frames", [round(t, 1) for t in ts])


if __name__ == "__main__":
    sil = silences(VO)
    total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", VO], capture_output=True, text=True).stdout)
    longs = [(a, b) for a, b in sil if b - a > 2.0]
    (a1, b1), (a2, b2) = longs[:2]
    segs = [(0.0, a1 + 0.25), (b1 - 0.2, a2 + 0.25), (b2 - 0.2, total)]
    which = sys.argv[1:] or ["A", "B", "C"]
    jobs = {"A": ("Maza_SRR_RSS_Engulfing", BA, drawA, segs[0]),
            "B": ("Maza_SRR_RSS_Trendline", BB, drawB, segs[1]),
            "C": ("Maza_SRR_RSS_Double_Top", BC, drawC, segs[2])}
    for w in which:
        name, beats, draw, (s0, s1) = jobs[w]
        build(name, beats, draw, s0, s1, sil)
