# guna (dalam engine/cerita): python3 asm.py 39   -> bina v39/v.html dan v39/render.js dari v39.js + cerita.js
import sys,os,re
B=os.path.dirname(os.path.abspath(__file__));S=os.path.join(B,'..','shared')
n=sys.argv[1];d=os.path.join(B,f'v{n}');os.makedirs(d,exist_ok=True)
css=open(f'{S}/base.css').read()
fonts='\n'.join(l for l in css.split('\n') if l.startswith('@font-face') or l.startswith('.A{'))
h=('<!doctype html>\n<html><head><meta charset="utf-8"><style>\n'+fonts+
   '\n*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#05080F}#w{position:absolute;inset:0;overflow:hidden}\n'
   '</style></head><body><div id="w"></div><script>\n'+open(f'{B}/v{n}.js').read()+'\n'+open(f'{B}/cerita.js').read()+'\n</script></body></html>')
open(f'{d}/v.html','w').write(h)
open(f'{d}/render.js','w').write(open(f'{S}/render.template.js').read().replace('__PAGE__','v.html'))
print('ok',d)
