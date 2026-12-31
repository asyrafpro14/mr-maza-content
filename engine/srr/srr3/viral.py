"""Enjin SRR/RSS v3 "hidup" (23 Dis 2026): candle berlari ikut suara, kamera zoom ke tempat yang disebut,
label skrin tajam, sari kata ikut perkataan sebenar (tl.json), SFX ringan, end card CTA. Struktur ikut ../README.md.
Guna: python3 viral.py sheet 1 2 ... | python3 viral.py render 1 2 ...   (SRR_VO=<mp3>)"""
import json, os, random, re, subprocess, sys, wave
import numpy as np, cv2
H_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(H_)); sys.path.insert(0, H_)
import render as R
from render import Image, ImageDraw, font, F_XB, F_BOLD, F_SEMI, on
cv2.setNumThreads(1)
W, H, S, FPS = 1080, 1920, 2, 30
RED, BLUE, GOLD, INK, GREY = R.RED, R.BLUE, R.ORANGE, R.BLACK, R.HARAM_GRAY
Y0, Y1 = 560, 1452
VO = os.environ.get("SRR_VO", os.path.join(H_, "../../../skrip/2026-12-23-srr3.mp3")); OUT = os.environ.get("SRR_OUT", "/tmp/srr/out")
os.makedirs(OUT, exist_ok=True)


# ---------------- data candle ----------------
def walk(pts, rnd, vol):
    out = []; prev = pts[0][1]
    for (a, pa), (b, pb) in zip(pts, pts[1:]):
        for i in range(a, b):
            c = pa + (pb - pa) * (i + 1 - a) / (b - a) + (rnd.uniform(-1, 1) * vol if i + 1 < b else 0)
            out.append([prev, max(prev, c) + abs(rnd.gauss(0, .45 * vol)), min(prev, c) - abs(rnd.gauss(0, .45 * vol)), c]); prev = c
    return out


def clampc(c, lo=None, hi=None):
    for k in range(4):
        if lo is not None: c[k] = max(c[k], lo)
        if hi is not None: c[k] = min(c[k], hi)
    c[1] = max(c); c[2] = min(c)


def gen(kind, seed):
    """Struktur RSS (sell). SRR = cermin."""
    r = random.Random(seed); j = lambda a: r.uniform(-a, a); L = None; tops = None
    if kind == "flag":
        s2, s1, rr = 52, 57, 62; i2, ir, i1, rb = 10, 13, 15, 18
        pts = [(0, 88), (6, 48), (8, 56.6), (10, s2), (13, rr), (15, s1), (rb, 63.5)]
        L = [((4, 46), (rb + 5, 65)), ((6, 55), (rb + 5, 72))]
    elif kind == "wedge":
        s2, s1, rr = 54, 61, 65; i2, ir, i1, rb = 9, 11, 14, 17
        pts = [(0, 37), (3, 53), (5, 48.6), (7, 61), (9, s2), (11, rr), (14, s1), (rb, 66)]
        L = [((3, 45.6), (rb + 5, 72.2)), ((3, 57.8), (rb + 5, 74.9))]
    elif kind == "tline":
        s2, s1, rr = 50, 58, 64; i2, ir, i1, rb = 9, 12, 15, 18
        pts = [(0, 36), (3, 42), (6, 56), (9, s2), (12, rr), (15, s1), (rb, 63.4)]
        L = [((1, s2 - 8 * 8 / 6), (rb + 7, s2 + (rb - 2) * 8 / 6))]
    elif kind == "dtop":
        s2, s1, rr = 53, 60, 68; i2, ir, i1, rb = 7, 12, 16, 20
        pts = [(0, 36), (5, 57), (7, s2), (12, rr), (16, s1), (rb, 67)]; tops = (12, 20)
    else:
        s2, s1, rr = 53 + j(1.5), 61 + j(1), 67 + j(1.2); a = r.choice([0, 1, 2]); i2, ir, i1, rb = 7 + a, 11 + a, 13 + a, 16 + a
        pts = [(0, 36 + j(3)), (i2 - r.choice([2, 3]), 59 + j(1.5)), (i2, s2), (ir, rr), (i1, s1), (rb, rr - .8)]
    d = walk(pts, r, .9)
    # index candle ayunan = titik - 1
    i2 -= 1; ir -= 1; i1 -= 1
    for i in range(i2, rb): clampc(d[i], lo=s2)
    for i in range(i1, rb): clampc(d[i], lo=s1)
    for i in range(0 if kind != "flag" else 8, rb): clampc(d[i], hi=rr)
    d[i2][2] = s2; d[i1][2] = s1; d[ir][1] = rr
    if tops: tops = (ir, rb)
    o = d[rb - 1][3]; top = rr + 4.2; d.append([o, top + .5, o - .4, top])           # R pecah
    d.append([top, top + .3, o - 1.6, o - 1.2]); eng = rb + 1; p = o - 1.2                  # engulf fresh
    nI = r.choice([4, 5]) if kind != "wedge" else 5; tgt = min(s2, 48 if kind == "flag" else s2) - 3.5; w = [r.uniform(.8, 1.25) for _ in range(nI)]
    if seed == 121: nI, w = 3, [.55, 2.3, .6]  # satu candle merah besar
    m1 = m2 = None
    for k in range(nI):                                                                      # momentum satu warna
        c = p - (o - 1.2 - tgt) * w[k] / sum(w); d.append([p, p + .25, c - .5, c]); p = c
        if m1 is None and c < s1 - .3: m1 = len(d) - 1
        if m2 is None and c < s2 - .3: m2 = len(d) - 1
    m2e = len(d) - 1; zl, zh = o - 1.6, top + .5
    if kind == "nopull" or seed == 20:
        q = [(0, p), (2, p + 2.5), (4, p + .5), (6, p + 3), (17, p - 24)]; t = walk(q, r, .7)
        d += t; pb = m2e + 6; end = len(d) - 1
    else:
        peak = zl + (zh - zl) * .5; q = [(0, p), (2, p + 1.5), (3, p - .8), (6, p + (peak - p) * .5), (7, p + (peak - p) * .42), (10, peak)]
        t = walk(q, r, .5)
        for c in t: clampc(c, hi=peak)
        d += t; pb = len(d) - 1; q = [(0, peak), (3, s1 - 1), (4, s1 + 1), (9, tgt - 8)]; t = walk(q, r, .6)
        for c in t: clampc(c, hi=peak + .3)
        d += t; end = len(d) - 1
    chk = dict(rbreak=d[rb][3] > rr, mono=all(d[i][3] < d[i][0] for i in range(eng, m2e + 1)), m1=d[m1][3] < s1, m2=d[m2][3] < s2,
               eng=d[eng][3] < d[rb][0] and d[eng][0] >= d[rb][3], pb=(kind == "nopull" or seed == 20) or zl < d[pb][1] <= zh)
    assert all(chk.values()), (kind, seed, chk)
    return dict(d=d, R=(rr, ir), S1=(s1, i1), S2=(s2, i2), rb=rb, eng=eng, m1=m1, m2=m2e, m2x=m2, pb=pb, end=end, zone=(zl, zh), L=L, tops=tops, kind=kind)


def hookdata(kind):
    r = random.Random(7); g = dict(R=None, S1=None, S2=None, L=None, tops=None, kind="hook")
    if kind == "shadow":
        d = walk([(0, 64), (4, 51.5), (8, 60), (12, 51), (15, 57), (17, 52.4)], r, .8)
        for c in d: clampc(c, lo=50)
        d.append([52.4, 52.8, 44.5, 51.6]); d += walk([(0, 51.6), (3, 57), (5, 55), (10, 68)], r, .7); g.update(S1=(50, 3), k=17)
    elif kind == "chop":
        d = walk([(0, 50), (4, 60), (6, 57), (9, 67), (11, 61), (13, 66)], r, .7); p = 66
        for dv in [-4.5, 2.2, -4.6, 2, -4.4, 2.1, -5, 2.4, -4.6, 1.2]: d.append([p, max(p, p + dv) + .8, min(p, p + dv) - .8, p + dv]); p += dv
        g.update(S1=(60.6, 10), S2=(56.6, 5), k=len(d) - 1); d += walk([(0, p), (4, p + 7), (6, p + 5), (11, 68)], r, .7)
        for i in range(5, 14): clampc(d[i], lo=56.6)
        for i in range(10, 14): clampc(d[i], lo=60.6)
    elif kind == "fakerss":
        d = walk([(0, 42), (5, 58), (7, 54), (11, 68), (13, 61), (16, 65), (20, 50.5)], r, .7); g.update(R=(68.6, 10), S1=(60.6, 12), S2=(53.6, 6), k=19)
        for i in range(6, 13): clampc(d[i], lo=53.6)
        for i in range(12, 16): clampc(d[i], lo=60.6)
        for c in d: clampc(c, hi=68.6)
        d += walk([(0, 50.5), (3, 56), (5, 54), (11, 70)], r, .7)
    elif kind == "onelevel":
        d = walk([(0, 40), (5, 58), (7, 53), (11, 67), (13, 61), (15, 68.5), (19, 54.6)], r, .6); g.update(S1=(60.6, 12), S2=(52.6, 6), k=18)
        for i in range(6, 19): clampc(d[i], lo=53)
        for i in range(12, 15): clampc(d[i], lo=60.6)
        d += walk([(0, 54.6), (2, 53.6), (5, 60), (7, 58), (12, 71)], r, .6)
        for i in range(19, 23): clampc(d[i], lo=52.8)
    elif kind == "lowtop":
        d = walk([(0, 44), (6, 58), (8, 55), (12, 68), (15, 60), (19, 65)], r, .7); g.update(R=(68.6, 11), tops=(11, 18), k=18)
        for c in d: clampc(c, hi=68.6)
        d[18][1] = 65.6; d += walk([(0, 65), (2, 62.4), (5, 67), (7, 65.6), (14, 82)], r, .7)
    g.update(d=d, end=len(d) - 1, rb=g["k"], m2=g["k"], pb=len(d) - 1, eng=g["k"], m1=g["k"], zone=(0, 0)); return g


mir = lambda p: 110 - p


class Sc:  # satu papan chart
    def __init__(s, g, buy):
        s.g, s.buy = g, buy; f = mir if buy else (lambda p: p); s.f = f
        s.d = [[f(o), f(l) if buy else h, f(h) if buy else l, f(c)] for o, h, l, c in g["d"]]
        lo, hi = min(c[2] for c in s.d), max(c[1] for c in s.d); sp = hi - lo; s.lo, s.hi = lo - sp * .06, hi + sp * .06
        s.step = 1000 / len(s.d)

    def x(s, i): return 40 + (i + .5) * s.step
    def y(s, p): return 640 + (s.hi - p) / (s.hi - s.lo) * 740


def bgbase():
    return np.full((H, W, 3), (14, 14, 15), np.uint8)  # rata: tiada jalur bila kamera zoom


BG = bgbase(); BG2 = cv2.resize(BG, (W * S, H * S), interpolation=cv2.INTER_LINEAR)
for _g in range(54, W, 54): BG2[:, _g * S:_g * S + 2] = np.maximum(BG2[:, _g * S:_g * S + 2], R.GRID[0])
for _g in range(54, H, 54): BG2[_g * S:_g * S + 2] = np.maximum(BG2[_g * S:_g * S + 2], R.GRID[0])


def chart(sc, n, show):
    """lapisan chart 2x tanpa label. n = pecahan candle."""
    g = sc.g; im = Image.fromarray(BG2[(Y0 - 120) * S:(Y1 + 120) * S]); d = ImageDraw.Draw(im, "RGBA"); oy = (Y0 - 120)
    X = lambda i: sc.x(i) * S; Y = lambda p: (sc.y(p) - oy) * S; st = sc.step * S; f = sc.f
    def box(i0, i1, a, b, fill, line):
        y0, y1 = sorted([Y(f(a)), Y(f(b))]); d.rectangle([X(i0) - st / 2, y0, X(i1) + st / 2, y1], fill=fill, outline=line, width=6)
    if "haram" in show and n > g["m2"] + .9: box(g["S1"][1], min(g["pb"] + 3, g["end"]), g["S2"][0], g["S1"][0], (150, 150, 155, 62), (190, 190, 195, 255))
    if "punca" in show: box(g["rb"], g["pb"] + 2, *g["zone"], (BLUE if sc.buy else RED) + (60,), (BLUE if sc.buy else RED) + (255,))
    if "L" in show and g["L"]:
        for (a, pa), (b, pb) in g["L"]: d.line([X(a), Y(f(pa)), X(b), Y(f(pb))], fill=(245, 245, 245, 255), width=9)
    for k in ("R", "S1", "S2"):
        if k in show and g[k]:
            p, i0 = g[k]; y = Y(f(p)); x = X(i0)
            while x < W * S: d.line([x, y, x + 18, y], fill=INK, width=5); x += 30
    bw = st * .66
    full = int(n); fr = n - full
    for i in range(min(full + (1 if fr > .02 else 0), len(sc.d))):
        o, h, l, c = sc.d[i]
        if i == full: c2 = o + (c - o) * fr; h = max(o, c2) + (h - max(o, c)) * fr; l = min(o, c2) - (min(o, c) - l) * fr; col = BLUE if c >= o else RED; c = c2
        else: col = BLUE if c >= o else RED
        x = X(i); d.line([x, Y(h), x, Y(l)], fill=col, width=7); a, b = sorted([Y(o), Y(c)]); d.rectangle([x - bw / 2, a, x + bw / 2, max(b, a + 5)], fill=col)
    if "mom" in show and int(n + .5) - 1 >= g["eng"]:
        k = min(int(n + .5) - 1, g["m2"]); hi = max(g["d"][i][1] for i in range(g["eng"], k + 1)) + .5; lo = min(g["d"][i][2] for i in range(g["eng"], k + 1)) - .5
        y0, y1 = sorted([Y(f(hi)), Y(f(lo))]); d.rounded_rectangle([X(g["eng"]) - st * .75, y0, X(k) + st * .75, y1], 14, outline=GOLD, width=8)
    if "body" in show:
        for k in {g["m1"], g["m2x"]}:
            o, h, l, c = g["d"][k]; y0, y1 = sorted([Y(f(o + .3)), Y(f(c - .3))]); d.rectangle([X(k) - st * .62, y0, X(k) + st * .62, y1], outline=(255, 255, 255), width=8)
    if "engbox" in show or "eng" in show:
        a, b = g["rb"], g["eng"]; hi = max(g["d"][a][1], g["d"][b][1]) + .4; lo = min(g["d"][a][2], g["d"][b][2]) - .4; y0, y1 = sorted([Y(f(hi)), Y(f(lo))])
        d.rounded_rectangle([X(a) - st * .7, y0, X(b) + st * .7, y1], 12, outline=GOLD, width=8)
    return np.asarray(im)


# ---------------- teks ----------------
_SP = {}


def sprite(text, col, size=34, pad=(16, 7), stroke=False):
    k = (text, col, size, stroke)
    if k in _SP: return _SP[k]
    f = font(F_XB, size); ls = text.split("|"); m = ImageDraw.Draw(Image.new("L", (8, 8)))
    tw = max(m.textlength(t, font=f) for t in ls); lh = size * 1.24 * S
    w, h = int(tw + 2 * pad[0] * S), int(lh * len(ls) + 2 * pad[1] * S); im = Image.new("RGBA", (w, h), col[:3] + (0,)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, h - 1], 12 * S, fill=col + (255,))
    for i, t in enumerate(ls): d.text((w / 2, pad[1] * S + lh * (i + .5)), t, font=f, fill=on(col), anchor="mm")
    a = np.asarray(im.resize((w // S, h // S), Image.LANCZOS)).copy(); _SP[k] = a; return a


def blit(fr, a, x, y, sc=1.0, al=1.0):
    if sc != 1: a = cv2.resize(a, None, fx=sc, fy=sc, interpolation=cv2.INTER_LINEAR)
    h, w = a.shape[:2]; x, y = int(round(x - w / 2)), int(round(y - h / 2)); x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x + w, W), min(y + h, H)
    if x1 <= x0 or y1 <= y0: return
    s = a[y0 - y:y1 - y, x0 - x:x1 - x]; m = (s[..., 3:].astype(np.uint16) * int(al * 256)) >> 8; b = fr[y0:y1, x0:x1]
    b[:] = ((s[..., :3].astype(np.uint16) * m + b.astype(np.uint16) * (255 - m)) // 255).astype(np.uint8)


KEY = {"HARAM": RED, "SL": RED, "CUT": RED, "FLOATING": RED, "LEBUR": RED, "KENA": RED, "SELL": RED, "MERAH": RED, "BUY": BLUE, "BIRU": BLUE}
KEYG = set("ENTRY ZONE PECAH PUNCA BREAKOUT ENGULF FRESH SAVE RSS SRR BODY SHADOW R S DUA NECKLINE SATU WARNA TUNGGU".split())


def capstrip(ws):
    """jalur sari kata (y 1462..1592)"""
    size = 78; m = ImageDraw.Draw(Image.new("L", (8, 8))); t = [re.sub(r"[.,!]", "", w).upper() for w in ws]
    while True:
        f = font(F_XB, size); sp = m.textlength(" ", font=f); L = [m.textlength(z, font=f) for z in t]; tot = sum(L) + sp * (len(t) - 1)
        if tot <= 990 * S: break
        size -= 4
    im = Image.fromarray(cv2.resize(BG[1462:1592], None, fx=S, fy=S)); d = ImageDraw.Draw(im); x = (W * S - tot) / 2
    for z, l in zip(t, L):
        k = z.strip("?"); col = KEY.get(k, GOLD if k in KEYG else (255, 255, 255)); d.text((x, 65 * S), z, font=f, fill=col, anchor="lm", stroke_width=5 * S, stroke_fill=(8, 8, 9)); x += l + sp
    return np.asarray(im.resize((W, 130), Image.LANCZOS))


def static(title):
    im = Image.fromarray(BG).resize((W * S, H * S)); d = ImageDraw.Draw(im, "RGBA"); y = 176
    for t, c in zip(title, ((245, 245, 247), GOLD)):
        z = 82
        while d.textlength(t.upper(), font=font(F_XB, z)) > 960 * S: z -= 2
        d.text((W * S / 2, (y + 50) * S), t.upper(), font=font(F_XB, z), fill=c, anchor="mm"); y += 104
    R.footer(d); d.text((W * S / 2, 1768 * S), "Pendidikan sahaja. Bukan nasihat kewangan.", font=font(F_SEMI, 25), fill=(130, 130, 134), anchor="mm")
    return np.asarray(im.resize((W, H), Image.LANCZOS)).copy()


# ---------------- naskhah gerak ----------------
def lab(sc, k):
    b = sc.buy; dt = sc.g["kind"] == "dtop"
    return {"R": ("BOTTOM 1" if b else "TOP 1") if sc.g["tops"] else ("S" if b else "R"), "S1": "NECKLINE" if dt else ("R1" if b else "S1"), "S2": "R2" if b else "S2",
            "rb": "S PECAH" if b else "R PECAH", "s1": "R PECAH" if b else "S PECAH", "s2": "R PECAH" if b else "S PECAH"}[k]


MAC = {"@rb": "n=rb R rb c=rb", "@mom": "n=m2/1.5 mom c=mom", "@s1": "S1 s1", "@s2": "S2 s2", "@body": "body", "@full": "-mom -body c=mid B:=", "@haram": "-mom -body -rb -s1 -s2 -T S1 S2 B:- haram c=haram",
       "@punca": "B:- punca c=punca", "@eng": "eng", "@pb": "n=pb/1.2 c=all", "@w": "wait", "@go": "n=end/1.3 c=all",
       "@flip": "F R S1 S2 L tops n:=rb-1 n=rb/.7 rb c=all B:~", "@fm": "n=m2/.9 -rb haram", "@fp": "n=pb/1.0 punca eng wait", "@save": "M R S1 S2 L tops haram punca eng wait n:=end c=all B:SAVE_VIDEO_NI,g $"}


class Mv:
    def __init__(s, cfg, words, t0):
        s.c = cfg; base = gen(cfg["kind"], cfg["seed"]); s.sc = {"M": Sc(base, cfg["buy"]), "F": Sc(base, not cfg["buy"])}
        if cfg.get("hook"): s.sc["H"] = Sc(hookdata(cfg["hook"]), False)
        s.ev = []; ws = [w for w, _, _ in words]; q = 0; s.sfx = []
        low = [re.sub(r"[^a-z0-9 -]", "", w.lower()) for w in ws]
        for ph, tok in cfg["ev"]:
            if ph == "": k = 0; t = 0.
            else:
                p = [re.sub(r"[^a-z0-9 -]", "", w.lower()) for w in ph.split()]; k = next((i for i in range(q, len(low)) if low[i:i + len(p)] == p), None)
                assert k is not None, (cfg["id"], ph, ws[q:q + 12]); t = words[k][1] - t0 - .06; q = k
            for a in tok.split():
                for b in MAC.get(a, a).split(): s.ev.append((max(t, 0), b))

    def anchor(s, g, a):
        m = re.fullmatch(r"([a-z]\w*?|\d+)([+-]\d+)?", a); b = m[1]; return (int(b) if b.isdigit() else g[{"m2": "m2"}.get(b, b)]) + int(m[2] or 0)

    def run(s, dur):
        """jana keadaan setiap frame"""
        cur = "M"; show = {}; tags = []; n0 = n1 = 5.; nt = 0; nd = 1; foc = "all"; ban = None; bant = 0; k = 0; ev = s.ev; out = []; cut = -9
        for fi in range(int(dur * FPS)):
            t = fi / FPS
            while k < len(ev) and ev[k][0] <= t + 1e-6:
                e = ev[k][1]; k += 1; g = s.sc[cur].g
                if e in "MFH":
                    if e != cur: s.sfx.append((t, "whoosh"))
                    cur = e; show = {}; tags = []; ban = None; foc = "all"; cut = t
                elif e == "-T": tags = []
                elif e == "-*": show = {}; tags = []; ban = None
                elif e[0] == "-": show.pop(e[1:], None)
                elif e.startswith("n:="): n0 = n1 = s.anchor(g, e[3:]) + 1.; nd = 1; nt = t
                elif e.startswith("n="):
                    a, _, b = e[2:].partition("/"); now = n0 + (n1 - n0) * min(1, (t - nt) / nd); n0 = now; n1 = s.anchor(g, a) + 1.; nt = t
                    nd = float(b) if b else max(.3, abs(n1 - n0) * (.09 if n1 > n0 else .035))
                    if n1 < n0 - 3: s.sfx.append((t, "whoosh"))
                elif e.startswith("c="): foc = e[2:]
                elif e.startswith("B:"):
                    v = e[2:]; b = s.sc[cur].buy
                    if v == "-": ban = None
                    else:
                        if v == "=": v = "SRR_=_S_PECAH_>_R_PECAH_>_R_PECAH,b" if b else "RSS_=_R_PECAH_>_S_PECAH_>_S_PECAH,r"
                        if v == "~": v = "BUY?_TERBALIKKAN_JE,b" if b else "SELL?_TERBALIKKAN_JE,r"
                        a, _, c = v.rpartition(",") if v[-2:-1] == "," else (v, "", "w"); ban = (a.replace("_", " "), dict(r=RED, b=BLUE, g=GOLD, w=INK, k=GREY)[c or "w"]); bant = t; s.sfx.append((t, "tick"))
                elif e.startswith("T:"):
                    m = re.fullmatch(r"T:(.+)@([\w+-]+)([\^v]),?(\w)?", e); tags.append((m[1].replace("_", " "), s.anchor(g, m[2]), m[3], dict(r=RED, b=BLUE, g=GOLD, w=INK, k=GREY)[m[4] or "w"], t)); s.sfx.append((t, "tick"))
                elif e == "!": s.sfx.append((t, "hit"))
                elif e == "$": s.sfx.append((t, "ding"))
                else:
                    if e not in show: show[e] = t
                    if e in ("rb", "s1", "s2", "haram", "punca", "eng", "wait"): s.sfx.append((t, "hit" if e == "haram" else "tick"))
            u = min(1, (t - nt) / nd); n = n0 + (n1 - n0) * u
            out.append((cur, round(n * 4) / 4, dict(show), tuple(tags), foc, ban, bant, cut))
        assert k == len(ev), (s.c["id"], ev[k:]); return out


def focus(sc, foc, n):
    g = sc.g; E = len(sc.d) - 1; rg = {"all": (0, E), "rb": (g["rb"] - 11, g["rb"] + 5), "mom": (g["rb"] - 7, g["m2"] + 8), "mid": (g["rb"] - 11, g["m2"] + 9), "haram": (g["rb"] - 6, g["pb"] + 3),
                              "punca": (g["rb"] - 11, g["rb"] + 9), "end": (g["m2"] - 6, E), "k": (g["rb"] - 9, g["rb"] + 7)}[foc]
    a, b = max(0, rg[0]), min(E, rg[1]); d = sc.d[a:b + 1]; x0, x1 = sc.x(a), sc.x(b); y0, y1 = sc.y(max(c[1] for c in d)), sc.y(min(c[2] for c in d))
    z = max(1., min(1.5, 960 / (x1 - x0 + 60), 700 / (y1 - y0 + 60))); return (x0 + x1) / 2, (y0 + y1) / 2, z


def place(sc, st, t, tf):
    """senarai label skrin: (sprite, x, y, umur)"""
    cur, n, show, tags, foc, ban, bant, cut = st; g = sc.g; f = sc.f; b = sc.buy; L = []; up = -1 if not b else 1
    for k in ("R", "S1", "S2"):
        if k in show and g[k]:
            _, y = tf(0, sc.y(f(g[k][0]))); a = sprite(lab(sc, k), INK, 28, (10, 4)); L.append([a, W - 14 - a.shape[1] / 2, y, show[k], 0, 1])
    def tag(txt, i, p, dirn, col, t0, dx=0, size=34):
        x, y = tf(sc.x(i), sc.y(p)); a = sprite(txt, col, size); L.append([a, x + dx, y + dirn * (a.shape[0] / 2 + 14), t0, dirn, 0])
    H1 = lambda i: f(g["d"][i][1]); L1 = lambda i: f(g["d"][i][2])
    if "tops" in show and g["tops"] and g["kind"] != "hook":
        for k, i in enumerate(g["tops"]):
            if n > i + .5 and not (k == 1 and ("rb" in show or "eng" in show)): tag(("BOTTOM " if b else "TOP ") + str(k + 1), i, H1(i), up, INK, show["tops"], size=28)
    if "rb" in show and n > g["rb"] + .7: tag(lab(sc, "rb"), g["rb"], H1(g["rb"]), up, BLUE if not b else RED, show["rb"])
    for k, mk, lv in (("s1", "m1", "S1"), ("s2", "m2x", "S2")):
        if k in show and n > g[mk] + .9:
            x, y = tf(sc.x(g["m2"]), sc.y(f(g[lv][0]))); a = sprite(lab(sc, k), RED if not b else BLUE, 30, (12, 5)); L.append([a, x + 34 + a.shape[1] / 2, y - up * 30, show[k], -up, 0])
    if "mom" in show and n > g["eng"] + 1.5: tag("SATU WARNA", (g["eng"] + g["m2"]) / 2, L1(g["m2"]) if n > g["m2"] else f(min(c[2] for c in g["d"][g["eng"]:max(g["eng"] + 1, int(n + .5))])), -up, GOLD, show["mom"])
    if "body" in show and n > g["m2"]: pass
    if "haram" in show and n > g["m2"]:
        late = n > g["m2"] + 3 and g["kind"] != "nopull"; i = (g["m1"] + g["m2"] + 7.5) / 2 if late or g["kind"] == "nopull" else (g["m2"] + g["pb"]) / 2 - 1.2
        x, y = tf(sc.x(i), sc.y(f(g["S1"][0] * .62 + g["S2"][0] * .38))); L.append([sprite("HARAM|ENTRY ZONE", GREY, 22 if late else 28, (8, 3)), x, y, show["haram"], up, 2])
    if "punca" in show: tag("PUNCA BREAKOUT", (g["rb"] + g["pb"]) / 2 + 2.5, f(g["zone"][1]), up, BLUE if b else RED, show["punca"])
    if "eng" in show:
        x, y = tf(sc.x(g["rb"]) - sc.step * .9, sc.y(f(sum(g["zone"]) / 2 + 1))); a = sprite("ENGULF|FRESH", GOLD, 30, (12, 5)); L.append([a, x - 12 - a.shape[1] / 2, y + up * 22, show["eng"], up, 0])
    if "wait" in show and n > g["pb"]:
        if g["kind"] == "nopull": tag("DIA TAK SAMPAI", g["pb"], f(g["d"][g["pb"]][1]), up, INK, show["wait"], dx=20)
        else:  # WAJIB dalam kotak punca, jangan sekali-kali dalam haram entry zone (Firdaus 23 Dis)
            x, y = tf((sc.x(g["eng"]) + sc.x(g["pb"])) / 2 - 4, sc.y(f(sum(g["zone"]) / 2))); L.append([sprite("TUNGGU SINI", INK, 26, (9, 4)), x, y, show["wait"], 0, 2])
    for txt, i, dd, col, t0 in tags:
        c = sc.d[min(i, len(sc.d) - 1)]
        if n > i + .3: tag(txt, i, c[1] if dd == "^" else c[2], -1 if dd == "^" else 1, col, t0, size=38)
    done = []
    for a, x, y, t0, dr, fix in L:
        h, w = a.shape[:2]; x = min(max(x, w / 2 + 12), W - w / 2 - 12)
        if fix and not (Y0 + 10 < y < Y1 - 10): continue
        if fix == 2: done.append((x, y, w, h)); yield a, x, y, t - t0; continue
        y = min(max(y, Y0 + h / 2 + 4), Y1 - h / 2 - 4); dr = dr or 1
        for turn in range(2):
            y2 = y
            for _ in range(60):
                if not any(abs(x - X) < (w + ww) / 2 + 5 and abs(y2 - Yy) < (h + hh) / 2 + 4 for X, Yy, ww, hh in done): break
                y2 += dr * 6
            if Y0 + h / 2 <= y2 <= Y1 - h / 2: break
            dr = -dr
        done.append((x, y2, w, h)); yield a, x, y2, t - t0


FE = np.ones(Y1 - Y0, np.uint16) * 256
for _i in range(26): FE[_i] = FE[-1 - _i] = _i * 10
FE = FE[:, None, None]


def frames(cfg, words, t0, dur, only=None):
    mv = Mv(cfg, words, t0); sts = mv.run(dur); base = static(cfg["title"]); caps = chunks(words, t0); cs = {}; cam = None; key = None; img = None; ci = -1
    for fi, st in enumerate(sts):
        t = fi / FPS; cur, n, show, tags, foc, ban, bant, cut = st; sc = mv.sc[cur]; tgt = np.array(focus(sc, foc, n))
        if cam is None or abs(t - cut) < 1e-6: cam = tgt.copy()
        cam += (tgt - cam) * .11
        if only is not None and fi not in only: continue
        z = cam[2] * (1 + .012 * np.sin(t * .9)); cx = min(max(cam[0], 540 / z), W - 540 / z); hh = (Y1 - Y0) / 2; cy = min(max(cam[1], Y0 - 110 + hh / z), Y1 + 110 - hh / z)
        kk = (cur, n, tuple(sorted(show)))
        if kk != key: img = chart(sc, n, show); key = kk
        a = z / S; M = np.array([[a, 0, 540 - cx * z], [0, a, hh - (cy - (Y0 - 120)) * z]], np.float32)
        win = cv2.warpAffine(img, M, (W, Y1 - Y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        fr = base.copy(); b = fr[Y0:Y1]; b[:] = ((win.astype(np.uint16) * (FE * 255 // 256) + b.astype(np.uint16) * (255 - FE * 255 // 256)) // 255).astype(np.uint8)
        tf = lambda x, y: (540 + (x - cx) * z, Y0 + hh + (y - cy) * z)
        for sp, x, y, age in place(sc, st, t, tf): blit(fr, sp, x, y, pop(age), min(1, .3 + age * 6))
        if ban: blit(fr, sprite(ban[0], ban[1], 40 if len(ban[0]) < 30 else 34, (22, 9)), 540, 510, pop(t - bant), min(1, .3 + (t - bant) * 6))
        while ci + 1 < len(caps) and caps[ci + 1][0] <= t: ci += 1
        if ci < 0: ci = 0
        c = caps[ci]
        if ci not in cs: cs[ci] = capstrip(c[2])
        s = cs[ci]; ag = t - c[0]
        if 0 <= ag < .1:
            q = .9 + ag; s = cv2.warpAffine(s, np.array([[q, 0, 540 * (1 - q)], [0, q, 65 * (1 - q)]], np.float32), (W, 130), borderMode=cv2.BORDER_REPLICATE)
        fr[1462:1592] = s; yield fi, fr
    frames.sfx = mv.sfx


pop = lambda a: 1. if a > .22 else (.6 + a * 3.4 if a < .13 else 1.042 - (a - .13) * .46)


def chunks(words, t0):
    """pecah ikut tanda baca, kemudian seimbangkan supaya tiada sepatah tergantung"""
    ph = [[]]
    for i, z in enumerate(words):
        ph[-1].append(z); w = z[0]; nx = words[i + 1][0] if i + 1 < len(words) else ""; rep_ = w.strip(",").lower() in ("biru", "merah") and nx.strip(",.").lower() == w.strip(",").lower()
        if w[-1] in ".,?!" and not (w[-1] == "," and rep_): ph.append([])
    ph = [p for p in ph if p]; out = []; ln = lambda q: sum(len(z[0]) + 1 for z in q) - 1; k = 0
    while k < len(ph):  # frasa sepatah dua digabung dengan jiran jika muat
        if k + 1 < len(ph) and ph[k][-1][0][-1] == "," and ln(ph[k]) + ln(ph[k + 1]) < 20 and len(ph[k]) == 1: ph[k + 1] = ph[k] + ph[k + 1]; k += 1; continue
        q = ph[k]; m = 1
        while True:
            best = None
            tot = ln(q); cut = [0]; tgt = tot / m; c = 0
            for i, z in enumerate(q[:-1]):
                c += len(z[0]) + 1
                if len(cut) < m and c >= tgt * len(cut) - (len(q[i + 1][0]) + 1) / 2: cut.append(i + 1)
            best = [q[a:b] for a, b in zip(cut, cut[1:] + [len(q)])]
            if max(map(ln, best)) <= 21 or m >= len(q): break
            m += 1
        out += [b for b in best if b]; k += 1
    return [(max(0, c[0][1] - t0 - .05), 0, [z[0] for z in c]) for c in out]


# ---------------- audio ----------------
SR = 44100


def load(p, a=None, b=None):
    c = ["ffmpeg", "-v", "error"] + (["-ss", str(a), "-to", str(b)] if a is not None else []) + ["-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(c, capture_output=True, check=True).stdout, np.float32).copy()


def tight(words, y, a0):
    """jeda antara perkataan > 0.34 s dipendekkan ke 0.24 s supaya rentak laju"""
    keep = []; nw = []; sh = 0.; last = a0
    for i, (w, a, b) in enumerate(words):
        if i:
            g = a - words[i - 1][2]
            if g > .34: m0 = words[i - 1][2] + .14; m1 = a - .10; keep.append((last, m0)); sh += m1 - m0; last = m1
        nw.append((w, a - sh, b - sh))
    keep.append((last, words[-1][2] + .3)); fd = int(.006 * SR); seg = []
    for p, q in keep:
        s = y[int((p - a0) * SR):int((q - a0) * SR)].copy(); k = min(fd, len(s) // 2); s[:k] *= np.linspace(0, 1, k); s[-k:] *= np.linspace(1, 0, k); seg.append(s)
    return nw, np.concatenate(seg)


def fx(kind):
    r = np.random.default_rng(3); tt = lambda d: np.arange(int(d * SR)) / SR
    if kind == "tick": t = tt(.07); return .10 * np.sin(2 * np.pi * (900 + 500 * np.exp(-t * 60)) * t) * np.exp(-t * 55)
    if kind == "ding": t = tt(.6); return .09 * (np.sin(2 * np.pi * 1318 * t) + .5 * np.sin(2 * np.pi * 1976 * t)) * np.exp(-t * 8)
    if kind == "hit": t = tt(.35); return .34 * np.sin(2 * np.pi * (52 * t + 60 * (1 - np.exp(-t * 18)) / 18)) * np.exp(-t * 11)
    t = tt(.32); x = r.normal(size=len(t)); x = np.convolve(x, np.ones(9) / 9, "same"); return .20 * x * np.sin(np.pi * t / .32) ** 2


def prep(i):
    from naskhah import V
    tl = json.load(open(H_ + "/tl.json"))[i - 1]; cfg = dict(V[i], id=i); w = tl["words"]; a0 = max(0, w[0][1] - .12)
    nw, y = tight(w, load(VO, a0, w[-1][2] + .5), a0); return cfg, nw, a0, y, len(y) / SR + .15


def render(i):
    cfg, w, t0, y, dur = prep(i); tmp = f"{OUT}/{i}.wav"; vid = f"{OUT}/{i}_v.mp4"; cta = [cv2.cvtColor(cv2.imread(f"/tmp/srr/cta/cta{k}.jpg"), cv2.COLOR_BGR2RGB) for k in (1, 2, 3, 4)]
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920", "-r", "30", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                          "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-threads", "1", vid], stdin=subprocess.PIPE)
    n = 0
    for _, fr in frames(cfg, w, t0, dur): p.stdin.write(fr.tobytes()); n += 1
    ca = load(os.path.join(H_, "../assets/cta_maza.mp3")); cl = len(ca) / SR + .4; ts = [4.9, 8.55, 11.2, 99]
    for k in range(int(cl * FPS)): p.stdin.write(cta[next(q for q, z in enumerate(ts) if k / FPS < z)].tobytes())
    p.stdin.close(); assert p.wait() == 0
    mix = np.zeros(int((n / FPS + cl) * SR) + 10, np.float32); mix[:len(y)] += y; o = int(n / FPS * SR); mix[o:o + len(ca)] += ca * (np.sqrt((y ** 2).mean()) / np.sqrt((ca ** 2).mean()))
    last = {}
    for t, k in frames.sfx:
        if t - last.get(k, -9) < .15: continue
        last[k] = t; e = fx(k); a = int(t * SR); e = e[:len(mix) - a]; mix[a:a + len(e)] += e
    v = (np.clip(mix, -1.5, 1.5) * 20000).astype(np.int16)
    with wave.open(tmp, "wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes(v.tobytes())
    out = f"{OUT}/{cfg['slug']}.mp4"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", vid, "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ac", "2", "-shortest", "-movflags", "+faststart", out], check=True)
    os.remove(vid); os.remove(tmp); print(i, cfg["slug"], f"{n / FPS:.1f}+{cl:.1f}s", os.path.getsize(out) // 1024, "KB", flush=True)


def sheet(i, cols=9, rows=2):
    cfg, w, t0, y, dur = prep(i); N = int(dur * FPS); sel = [int(x) for x in np.linspace(12, N - 12, cols * rows)]
    if os.environ.get("DETIK"):  # semak khas masa label TUNGGU SINI
        st = Mv(cfg, w, t0).run(dur); on_ = [k for k, z in enumerate(st) if "wait" in z[2] and z[1] > 0 and (k == 0 or "wait" not in st[k - 1][2] or z[0] != st[k - 1][0])]; sel = sorted({min(N - 3, k + int(q * FPS)) for k in on_[:3] for q in (.4, .8, 1.3)}); cols, rows = len(sel), 1
    g = [cv2.resize(fr[150:1610], (400, 541), interpolation=cv2.INTER_AREA) for _, fr in frames(cfg, w, t0, dur, set(sel))]
    im = np.concatenate([np.concatenate(g[r * cols:(r + 1) * cols], 1) for r in range(rows)], 0); cv2.imwrite(f"{OUT}/sheet{i}.jpg", im[..., ::-1]); print(i, round(dur, 1), "s", flush=True)


if __name__ == "__main__":
    for i in map(int, sys.argv[2:]): (render if sys.argv[1] == "render" else sheet)(i)
