# guna (dalam folder kerja render): python3 mkpre.py N
# Tulis vN.js dalam folder semasa = baris 1 config + pre_gf.js (tanpa baris 1) + baki config.
# Wajib untuk config yang bermula dengan //@pre (v29 ke atas), sebelum assemble.py N.
import sys,os
B=os.path.dirname(os.path.abspath(__file__));n=sys.argv[1]
c=open(f'{B}/v{n}.js').read().split('\n');p=open(f'{B}/pre_gf.js').read().split('\n')
assert c[0].startswith('//@pre'),'config tiada //@pre'
open(f'v{n}.js','w').write('\n'.join([c[0]]+p[1:]+c[1:]));print('ok v'+n)
