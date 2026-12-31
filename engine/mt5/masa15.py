"""Pecah transkrip suara panjang jadi masa setiap video (connector potong pada 600 perkataan, jadi transkrip boleh beberapa bahagian).
  python3 masa15.py d0,d1,... <mula_saat>:<hasil_status.json> ...  -> masa15.json"""
import sys,json
D=[float(x) for x in sys.argv[1].split(',')];W=[]
for a in sys.argv[2:]:
    s,f=a.split(':',1);t=json.load(open(f))['transcripts'][0];s=float(s)
    W=[q for q in W if q[1]<s-.05]+[(x['text'].strip(),x['start']+s) for x in t['words'] if x['text'].strip()]
    print('mula',s,'perkataan',len(t['words']),'dipotong',t.get('words_truncated'))
o=0;R=[]
for d in D:R.append(dict(w=[[a,round(q-o,2)] for a,q in W if o-.05<=q<o+d-.05],dur=d));o+=d
json.dump(R,open('masa15.json','w'),ensure_ascii=False);print([len(r['w']) for r in R])
