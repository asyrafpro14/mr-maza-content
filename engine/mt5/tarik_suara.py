"""Cantum bahagian suara yang disimpan oleh connector (_save_result_to_file) jadi satu ogg, dan cetak masa setiap perkataan.
  python3 tarik_suara.py <saiz> <md5> d0,d1,d2,...   -> /tmp/mt5/all.ogg, /tmp/mt5/durasi.json"""
import sys,json,glob,re,hashlib,os
n,md5,D=int(sys.argv[1]),sys.argv[2],[float(x) for x in sys.argv[3].split(',')]
p={};w=None
for f in sorted(glob.glob('/tmp/claude-tool-results/*/*.txt'),key=os.path.getmtime):
    try:j=json.load(open(f))
    except Exception:continue
    if j.get('transcripts') and j['transcripts'][0].get('words'):w=j['transcripts'][0]
    for k in('stdout','stderr'):
        m=re.match(r'Q(\d\d)\|(.*)\|$',j.get(k) or '',re.S)
        if m:p[(int(m[1]),k=='stderr')]=m[2]
s=''.join(p[k] for k in sorted(p));b=bytes.fromhex(''.join(f'{ord(c)-0x10000:05x}' for c in s)[:n*2])
ok=hashlib.md5(b).hexdigest()==md5;print('MD5 sepadan' if ok else 'MD5 TAK SEPADAN: ada bahagian tertinggal',sorted({k for k,_ in p}))
os.makedirs('/tmp/mt5',exist_ok=True)
if ok:open('/tmp/mt5/all.ogg','wb').write(b);json.dump(D,open('/tmp/mt5/durasi.json','w'))
if w:
    o=0
    for i,x in enumerate(D):print(f'\n[{i}] {x:.1f}s',' '.join(f"{a['text']}:{a['start']-o:.2f}" for a in w['words'] if o-.05<=a['start']<o+x-.05));o+=x
