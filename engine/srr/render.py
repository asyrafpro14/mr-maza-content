import random, math
from PIL import Image, ImageDraw, ImageFont

S = 2  # supersample
W, H = 1080, 1920
BLUE = (41, 98, 255)
RED = (242, 54, 69)
ORANGE = (232, 121, 43)
BLACK = (20, 20, 24)
GRID = (232, 234, 238)
import os as _os
THEME = _os.environ.get("SRR_THEME", "dark")  # "dark" = konsep baru TikTok (20 Dis 2026), "light" = versi lama
OUTLINE = (12, 14, 20)
HARAM_GRAY = (90, 90, 90)
TL_COL = (20, 40, 120)
BG = (255, 255, 255)
HANDLE = "@asyrafmazaofficial"
FOOT_TEXT = "JOIN WEBINAR HUJUNG BULAN INI"
if THEME == "dark":
    # 23 Dis 2026 (Asyraf): background biru tua buat candle biru tenggelam. Hitam neutral, JANGAN letak tint biru.
    BLUE = (64, 156, 255)
    RED = (255, 72, 88)
    ORANGE = (231, 206, 124)   # emas brand #E7CE7C
    BLACK = (236, 239, 246)    # "ink" utama (teks/garisan) jadi terang
    GRID = (28, 28, 30)
    HARAM_GRAY = (158, 158, 162)
    TL_COL = (245, 245, 245)
    BG = (12, 12, 13)
F_BOLD = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"
F_XB = "/usr/share/fonts/truetype/google-fonts/Poppins-ExtraBold.ttf"
F_SEMI = "/usr/share/fonts/truetype/google-fonts/Poppins-SemiBold.ttf"


def on(col):
    """warna teks yang kontras untuk isi pill"""
    r, g, b = col[:3]
    return OUTLINE if (0.299 * r + 0.587 * g + 0.114 * b) > 150 else (255, 255, 255)


_BGCACHE = {}


def background():
    if THEME != "dark":
        return Image.new("RGB", (W * S, H * S), "white")
    if "bg" not in _BGCACHE:
        import numpy as np
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        t = yy / H
        base = np.stack([9 + 3 * t, 9 + 3 * t, 10 + 3 * t], -1)
        # cahaya kelabu neutral lembut di tengah chart + vignette (bukan biru)
        g = np.exp(-(((xx - W / 2) / 620) ** 2 + ((yy - 1020) / 560) ** 2))
        base += g[..., None] * np.array([13, 13, 14])
        v = np.clip(1 - 0.35 * (((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H / 2) / (H * 0.7)) ** 2), 0.6, 1)
        base *= v[..., None]
        im = Image.fromarray(np.clip(base, 0, 255).astype("uint8")).resize((W * S, H * S), Image.BILINEAR)
        _BGCACHE["bg"] = im
    return _BGCACHE["bg"].copy()


def footer(d):
    """overlay bawah: handle TikTok lembut + ajakan webinar"""
    f = font(F_SEMI, 34)
    tw = d.textlength(HANDLE, font=f)
    d.text(((W * S - tw) / 2, 1606 * S), HANDLE, font=f, fill=(112, 112, 116) if THEME == "dark" else (0, 0, 0, 80))
    f2 = font(F_XB, 36)
    tw = d.textlength(FOOT_TEXT, font=f2)
    x0, y0 = (W * S - tw) / 2 - 34 * S, 1664 * S
    d.rounded_rectangle([x0, y0, x0 + tw + 68 * S, y0 + 70 * S], 35 * S, fill=ORANGE + (34,), outline=ORANGE + (200,), width=3 * S)
    d.text(((W * S - tw) / 2, y0 + 9 * S), FOOT_TEXT, font=f2, fill=ORANGE)


def font(path, size):
    try:
        return ImageFont.truetype(path, size * S)
    except OSError:
        return ImageFont.truetype(F_BOLD, size * S)


def gen_candles(waypoints, n, seed=1, vol=1.0):
    """waypoints: list of (index, price); returns list of (o,h,l,c)."""
    rnd = random.Random(seed)
    targets = []
    for i in range(n):
        for (a, pa), (b, pb) in zip(waypoints, waypoints[1:]):
            if a <= i <= b:
                t = (i - a) / max(1, b - a)
                targets.append(pa + (pb - pa) * t)
                break
    out = []
    prev = targets[0]
    for i, tg in enumerate(targets):
        o = prev
        c = tg + rnd.uniform(-1.2, 1.2) * vol
        hi = max(o, c) + abs(rnd.gauss(0, 0.9 * vol))
        lo = min(o, c) - abs(rnd.gauss(0, 0.9 * vol))
        out.append([o, hi, lo, c])
        prev = c
    return out


class Frame:
    def __init__(self, candles, top=560, bottom=1560, left=40, right=1040, pad=0.08):
        self.c = candles
        self.img = background()
        self.d = ImageDraw.Draw(self.img, "RGBA")
        lo = min(x[2] for x in candles)
        hi = max(x[1] for x in candles)
        span = hi - lo
        self.lo, self.hi = lo - span * pad, hi + span * pad
        self.top, self.bottom, self.left, self.right = top, bottom, left, right
        self.step = (right - left) / len(candles)

    def y(self, p):
        return (self.top + (self.hi - p) / (self.hi - self.lo) * (self.bottom - self.top)) * S

    def x(self, i):
        return (self.left + (i + 0.5) * self.step) * S

    def grid(self):
        g = 54
        for gx in range(0, W, g):
            self.d.line([(gx * S, 0), (gx * S, H * S)], fill=GRID, width=S)
        for gy in range(0, H, g):
            self.d.line([(0, gy * S), (W * S, gy * S)], fill=GRID, width=S)

    def candles(self):
        bw = self.step * 0.62 * S
        for i, (o, h, l, c) in enumerate(self.c):
            col = BLUE if c >= o else RED
            x = self.x(i)
            self.d.line([(x, self.y(h)), (x, self.y(l))], fill=col, width=int(3.4 * S))
            y1, y2 = sorted([self.y(o), self.y(c)])
            if y2 - y1 < 2 * S:
                y2 = y1 + 2 * S
            self.d.rectangle([x - bw / 2, y1, x + bw / 2, y2], fill=col)

    def zone(self, i0, i1, p0, p1, kind="sell", label=None):
        col = (240, 140, 170) if kind == "sell" else (110, 150, 255)
        x0, x1 = self.x(i0) - self.step * S / 2, self.x(i1) + self.step * S / 2
        y0, y1 = sorted([self.y(p0), self.y(p1)])
        self.d.rectangle([x0, y0, x1, y1], fill=col + (70,), outline=col + (220,), width=3 * S)
        if label:
            self.later = getattr(self, "later", []) + [(label, col, (x0 + x1) / 2, (y0 + y1) / 2)]

    def _labels(self):
        for label, col, cx, cy in getattr(self, "later", []):
            f = font(F_XB, 36)
            tw = self.d.textlength(label, font=f)
            self.d.rounded_rectangle([cx - tw / 2 - 14 * S, cy - 26 * S, cx + tw / 2 + 14 * S, cy + 26 * S], 10 * S, fill=(BG + (235,)), outline=col + (255,), width=2 * S)
            self.d.text((cx - tw / 2, cy - 26 * S), label, font=f, fill=BLACK)

    def hline(self, p, i0, i1, label=None, color=BLACK, dash=True):
        y = self.y(p)
        x0, x1 = self.x(i0), self.x(i1)
        if label:
            lw = self.d.textlength(label, font=font(F_BOLD, 30)) + 40 * S
            x1 = min(x1, W * S - lw)
        if dash:
            seg = 16 * S
            xx = x0
            while xx < x1:
                self.d.line([(xx, y), (min(xx + seg * 0.6, x1), y)], fill=color, width=3 * S)
                xx += seg
        else:
            self.d.line([(x0, y), (x1, y)], fill=color, width=3 * S)
        if label:
            f = font(F_BOLD, 30)
            tw = self.d.textlength(label, font=f)
            self.d.rounded_rectangle([x1 + 6 * S, y - 22 * S, x1 + 6 * S + tw + 20 * S, y + 22 * S], 8 * S, fill=color)
            self.d.text((x1 + 16 * S, y - 22 * S), label, font=f, fill=on(color))

    def tline(self, i0, p0, i1, p1, color=None, label=None):
        color = color or TL_COL
        self.d.line([(self.x(i0), self.y(p0)), (self.x(i1), self.y(p1))], fill=color, width=5 * S)
        if label:
            f = font(F_BOLD, 30)
            self.d.text((self.x(i1) - 60 * S, self.y(p1) - 52 * S), label, font=f, fill=color)

    def tag(self, i, p, text, color=BLACK, below=False):
        f = font(F_BOLD, 30)
        tw = self.d.textlength(text, font=f)
        x = self.x(i) - tw / 2 - 12 * S
        y = self.y(p) + (14 * S if below else -62 * S)
        self.d.rounded_rectangle([x, y, x + tw + 24 * S, y + 48 * S], 10 * S, fill=color)
        self.d.text((x + 12 * S, y + 2 * S), text, font=f, fill=on(color))

    def arrow(self, i, p, up=True, color=BLUE):
        x, y = self.x(i), self.y(p)
        s = 26 * S
        if up:
            pts = [(x, y - s), (x - s, y + s * 0.4), (x + s, y + s * 0.4)]
        else:
            pts = [(x, y + s), (x - s, y - s * 0.4), (x + s, y - s * 0.4)]
        self.d.polygon(pts, fill=color)

    def header(self, line1, line2):
        # brand
        y = 250
        if THEME == "dark":
            y = 190
            for txt, col in [(line1, BLACK), (line2, ORANGE)]:
                size = 84
                f = font(F_XB, size)
                while self.d.textlength(txt, font=f) > 980 * S:
                    size -= 4
                    f = font(F_XB, size)
                tw = self.d.textlength(txt, font=f)
                self.d.text(((W * S - tw) / 2, y * S), txt, font=f, fill=col, stroke_width=3 * S, stroke_fill=OUTLINE)
                y += size + 22
            return
        fb = font(F_XB, 40)
        brand = "TRADE LIKE MAZA"
        tw = self.d.textlength(brand, font=fb)
        bx = (W * S - tw) / 2
        self.d.rounded_rectangle([bx - 26 * S, 140 * S, bx + tw + 26 * S, 210 * S], 12 * S, fill=BLACK)
        self.d.text((bx, 145 * S), brand, font=fb, fill="white")
        y = 250
        for txt, col, size in [(line1, BLACK, 84), (line2, ORANGE, 84)]:
            f = font(F_XB, size)
            while self.d.textlength(txt, font=f) > 980 * S:
                size -= 4
                f = font(F_XB, size)
            tw = self.d.textlength(txt, font=f)
            self.d.text(((W * S - tw) / 2, y * S), txt, font=f, fill=col)
            y += size + 22

    def caption(self, words, key, y=1640):
        size = 70
        f = font(F_XB, size)
        parts = words.split()
        total = sum(self.d.textlength(w + " ", font=f) for w in parts)
        while total > 1000 * S:
            size -= 4
            f = font(F_XB, size)
            total = sum(self.d.textlength(w + " ", font=f) for w in parts)
        x = (W * S - total) / 2
        for w in parts:
            col = ORANGE if w.strip(".,?!").upper() in key else "white"
            self.d.text((x, y * S), w, font=f, fill=col, stroke_width=6 * S, stroke_fill=OUTLINE)
            x += self.d.textlength(w + " ", font=f)

    def save(self, path):
        self._labels()
        if THEME == "dark":
            footer(self.d)
        self.img.resize((W, H), Image.LANCZOS).save(path, quality=92)
