"""Contact sheet kilang: python3 semak.py <keluar.png> <n ...>  (satu frame setiap beat, 88% ke dalam beat)"""
import sys;from PIL import Image;import kilang;from eng import frame
from multiprocessing import Pool
def f(a):n,t=a;return frame(t,kilang.buat(n)).resize((324,576))
if __name__=='__main__':
    J=[];R=[int(q) for q in sys.argv[2:]]
    for n in R:
        V=kilang.buat(n);h=V['hook'][0];s=V['sisip'];m=sorted({q[0] for q in V['HD'] if q[0]>0}|{s['a'],s['b']})
        ts=[h-.3]+[a+(b-a)*.9 for a,b in zip(m,m[1:]+[V['dur']])];J+=[(n,t) for t in ts[:12]]+[None]*(12-len(ts))
    with Pool(2) as p:I=p.map(f,[j for j in J if j])
    M=Image.new('RGB',(324*12,576*len(R)),(80,80,80));k=0
    for q,j in enumerate(J):
        if j:M.paste(I[k],(q%12*324,q//12*576));k+=1
    M.resize((M.width*5//8,M.height*5//8)).save(sys.argv[1])
