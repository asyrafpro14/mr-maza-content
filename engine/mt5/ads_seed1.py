"""Versi iklan seeding: naskhah_ads1.py melalui kilang.py, header akhir bukan 'link di bio' (sambung ke klip CTA)."""
import os
os.environ["NASKHAH"]="naskhah_ads1";os.environ["HUJUNG"]="JOM BELAJAR LIVE DENGAN MAZA"
from kilang import *
import json as _j
def _kuat(f):
    # hentaman visual pada kata kunci supaya gambar pun tak drop lepas hook
    def g():
        V=f();W=[(b[0],b[1]) for b in V['CAP']]
        for k in('Satu engulfing','Solid engulfing','Satu! ','Dua! ','Tiga! ','Kat situ'):
            q=next((t for t,s in W if s.lower().replace('?','').replace('!','').startswith(k.strip().rstrip('!').lower()) and t>V['hook'][0]-.3),None)
            if q is not None and not V['sisip']['a']-.3<=q<V['sisip']['b']:V['hits'].append((round(q,2),1 if k=='x' else 2))
        q=next((t for t,s in W if t>=V['sisip']['b']),0);V['hits'].append((round(q,2),2));V['hits']=sorted(set(V['hits']));return V
    return g
ALL=[_kuat(f) for f in ALL]
