"""Rakam semula suara dengan skrip SAMA tapi rentak lain? Padankan masa perkataan lama -> baru supaya chart, kapsyen dan SFX ikut sendiri.
padan(lama, baru): teks 'kata:saat kata:saat ...' (keluaran tarik_suara.py) -> [(baru,lama),...] untuk V['tmap']"""
import re,difflib
G={'haa':'ha','safe':'save','engkau':'kau','kecil':'kecik','lah':'la','zone':'zon'}
def w(s):
    r=[]
    for x in s.split():
        a,b=x.rsplit(':',1);a=re.sub(r'\W','',a.lower());r.append((G.get(a,a),float(b)))
    return r
def padan(lama,baru):
    a,b=w(lama),w(baru);out=[]
    for i,j,n in difflib.SequenceMatcher(None,[q[0] for q in a],[q[0] for q in b],autojunk=False).get_matching_blocks():
        for k in range(n):out.append((b[j+k][1],a[i+k][1]))
    r=[]
    for p in sorted(out):
        if not r or (p[0]>r[-1][0] and p[1]>r[-1][1]):r.append(p)
    return r
def ke_lama(M,t):
    for (a,b),(c,d) in zip(M,M[1:]):
        if t<c:return b+(d-b)*max(0,t-a)/(c-a)
    return M[-1][1]+t-M[-1][0]
def ke_baru(M,t):return ke_lama([(b,a) for a,b in M],t)
