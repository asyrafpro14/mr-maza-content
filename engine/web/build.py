import base64,re
t=open('template.html',encoding='utf-8').read()
F='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anton&family=Sora:wght@300;400;600&display=swap" rel="stylesheet">'
B='https://tradelikemrmaza.com/wp-content/uploads/'
U={'fokus':'2026/11/wtt08.webp','podium':'2026/11/wtt10.webp','kelas':'2025/11/VTMarketing_9Feb23_Seminar-176.jpg',**{f'eb{i}':f'2026/11/bonusgfw01-{i}.webp' for i in range(1,8)}}
t=t.replace('<!--FONTS-->',F)
LOGO='data:image/webp;base64,'+base64.b64encode(open('img/logo.webp','rb').read()).decode()
t=t.replace('{{logo}}',LOGO)
wp=t.replace('<!--FOOT-->','')
pv=t.replace('<!--FOOT-->','<div class="foot"><div class="w"><img src="'+LOGO+'" alt="Trade Like Maza"><span>Maza Empire Sdn. Bhd. 2027</span><span>Bantuan: <a href="https://t.me/mrmazaadmin" target="_blank" rel="noopener">Telegram admin</a></span></div></div>')
for k,u in U.items():
    wp=wp.replace('{{'+k+'}}',B+u)
    pv=pv.replace('{{'+k+'}}','data:image/webp;base64,'+base64.b64encode(open(f'img/{k}.webp','rb').read()).decode())
assert '{{' not in wp+pv and '\u2014' not in wp
open('blueprint-elementor.html','w',encoding='utf-8').write('<!-- Blueprint Top Trader 20-22 Jan 2027. Tampal dalam widget HTML Elementor, betul-betul di atas widget checkout CartFlows. -->\n'+wp)
open('index.html','w',encoding='utf-8').write('<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Blueprint Top Trader, 20 hingga 22 Januari</title><meta name="claude:search" content="Laman pendaftaran webinar Blueprint Top Trader bersama Maza, 20 hingga 22 Januari 2027. Biru dan emas, dengan atur cara tiga malam, rekod Maza, tiga tiket dan 7 e-book VIP."><style>body{margin:0;background:#040F36}</style></head><body>'+pv+'</body></html>')
print(len(wp),len(pv))
