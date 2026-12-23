"""Forced alignment ringan (HMM huruf, numpy) untuk suara Maza.
Guna: python3 align.py <vo.wav 16k mono>  -> tl.json. seed_words.json = masa perkataan sebenar (ElevenLabs) untuk 4 skrip pertama."""
import json, os, re, sys, wave
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); HOLD = "--uji" in sys.argv
S = [l.split() for l in open(H + "/scripts.txt") if l.strip()]
SEED = json.load(open(H + "/seed_words.json"))
SEG = [(0, 57.9), (61.9, 124.7), (127.3, 187.1), (191.7, 251), (255.4, 310.6), (314.9, 369.2), (373.1, 428.5), (432.3, 490.6), (494.4, 553.2), (556.7, 615.6), (618.4, 678.3), (681, 739), (741.7, 802.4), (804.5, 859.4), (861.5, 920.3), (923.9, 980.3), (984, 1093.1), (1094.1, 1146.6), (1147.4, 1193.6)]
IDS = [[i] for i in range(16)] + [[16, 17], [18], [19]]
w = wave.open(sys.argv[1]); x = np.frombuffer(w.readframes(10**9), np.int16) / 32768.
x = np.append(x[0], x[1:] - .97 * x[:-1])
hop, win = 160, 400; n = (len(x) - win) // hop
mel = lambda f: 2595 * np.log10(1 + f / 700); pts = 700 * (10 ** (np.linspace(mel(60), mel(7800), 28) / 2595) - 1); fb = np.zeros((26, 257)); fr = np.linspace(0, 8000, 257)
for i in range(26):
    a, b, c = pts[i:i + 3]; fb[i] = np.clip(np.minimum((fr - a) / (b - a), (c - fr) / (c - b)), 0, None)
dct = np.cos(np.pi / 26 * (np.arange(26) + .5)[None] * np.arange(13)[:, None]); M = []
for s in range(0, n, 4000):
    idx = np.arange(s, min(n, s + 4000))[:, None] * hop + np.arange(win)
    P = abs(np.fft.rfft(x[idx] * np.hamming(win), 512)) ** 2; M.append(np.log(P @ fb.T + 1e-8) @ dct.T)
M = np.concatenate(M)
def dl(a): p = np.pad(a, ((2, 2), (0, 0)), "edge"); return (2 * (p[4:] - p[:-4]) + p[3:-1] - p[1:-3]) / 10
F = np.concatenate([M, dl(M), dl(dl(M))], 1); F = (F - F.mean(0)) / F.std(0)
SP = {"RSS": "areses", "SRR": "esarar", "SL": "esel", "S": "es", "R": "ar"}
def ph(t):
    c = re.sub(r"\W", "", t); c = SP.get(c, c.lower())
    return [dict(ng="N", ny="Y", sy="S", kh="k", ck="k").get(p, p) for p in re.findall(r"ng|ny|sy|kh|ck|[a-z]", c)]
PH = sorted({p for s in S for t in s for p in ph(t)}); ix = {p: 1 + 2 * i for i, p in enumerate(PH)}; NS = 1 + 2 * len(PH)
def chain(i):
    st, wd, opt = [0], [-1], [0]
    k = 0
    for j in i:
        for t in S[j]:
            for p in ph(t): st += [ix[p], ix[p] + 1]; wd += [k, k]
            st.append(0); wd.append(-1); k += 1
    return np.array(st), np.array(wd)
def train(lab):  # lab: tatasusunan keadaan setiap frame (-1 abai)
    mu = np.zeros((NS, 39)); va = np.ones((NS, 39)); gm, gv = F[lab >= 0].mean(0), F[lab >= 0].var(0)
    for s in range(NS):
        f = F[lab == s]; m = len(f); a = 12
        mu[s] = (f.sum(0) + a * gm) / (m + a); va[s] = np.maximum(((f - mu[s]) ** 2).sum(0) + a * gv, 1e-3) / (m + a)
    return mu, np.maximum(va, .05)
def vit(i, seg, mu, va):
    st, wd = chain(i); a, b = int(seg[0] * 100), min(n, int(seg[1] * 100)); f = F[a:b]
    E = -.5 * (((f[:, None] - mu[None]) ** 2 / va[None]).sum(2) + np.log(va).sum(1)[None])
    E = E[:, st]; T, K = E.shape; d = np.full(K, -1e9); d[0] = E[0, 0]; d[1] = E[0, 1]; B = np.zeros((T, K), np.int8)
    sil = st == 0; first = np.zeros(K, bool); first[2:] = sil[1:-1]; pen = np.where(sil, 0, -1.)
    for t in range(1, T):
        o1 = np.full(K, -1e9); o1[1:] = d[:-1]; o2 = np.full(K, -1e9); o2[2:] = d[:-2]; o2[~first] = -1e9; o2 -= 3
        c = np.stack([d, o1, o2]); q = c.argmax(0); d = c[q, np.arange(K)] + E[t]; B[t] = q
    k = K - 1 if d[K - 1] >= d[K - 2] else K - 2; path = np.zeros(T, int)
    for t in range(T - 1, -1, -1): path[t] = k; k -= int(B[t, k])
    return a, st[path], wd[path], d.max() / T
lab = np.full(n, -1); q = 0; g = 0
for j in range(4):
    for t in S[j]:
        _, t0, t1 = SEED[q]; q += 1
        if q >= len(SEED): break
        if HOLD and j == 3: continue
        p = [s for z in ph(t) for s in (ix[z], ix[z] + 1)]; a, b = int(t0 * 100), max(int(t0 * 100) + 1, int(t1 * 100))
        lab[a:b] = np.array(p)[np.minimum((np.arange(b - a) * len(p)) // (b - a), len(p) - 1)]
en = 10 * np.log10(np.array([(x[i * hop:i * hop + win] ** 2).mean() for i in range(n)]) + 1e-10); lab[(en < -58)] = 0
base = lab.copy()
for it in range(9):
    mu, va = train(lab); new = np.full(n, -1); R = []; sc = []
    for i, seg in zip(IDS, SEG):
        a, s, wd, c = vit(i, seg, mu, va); new[a:a + len(s)] = s; R.append((i, a, wd)); sc.append(c)
    print(it, round(float(np.mean(sc)), 2)); lab = new
out = [None] * 20
for i, a, wd in R:
    k = 0
    for j in i:
        ws = []
        for t in S[j]:
            z = np.where(wd == k)[0]; k += 1; ws.append([t, round((a + z[0]) / 100, 2), round((a + z[-1] + 1) / 100, 2)])
        out[j] = dict(start=ws[0][1], end=ws[-1][2], words=ws)
json.dump(out, open(H + "/tl.json", "w"), ensure_ascii=False)
print([round(c, 1) for c in sc])
