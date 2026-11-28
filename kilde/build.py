import re, base64, io
from PIL import Image, ImageDraw
src='src/'
css=open(src+'style.css').read()
light,dark=[],[]
def vdecl(m):
    light.append((m.group(1),m.group(2).strip())); dark.append((m.group(1),m.group(3).strip())); return f"{m.group(1)}:{m.group(2).strip()}"
css=re.sub(r'(--[\w-]+):light-dark\(([^,()]+),([^()]+)\)',vdecl,css)
k=[0]
def other(m):
    k[0]+=1; n=f"--ld{k[0]}"; light.append((n,m.group(1).strip())); dark.append((n,m.group(2).strip())); return f"var({n})"
css=re.sub(r'light-dark\(([^,()]+),([^()]+)\)',other,css)
assert 'light-dark' not in css
L=";".join(f"{a}:{b}" for a,b in light); D=";".join(f"{a}:{b}" for a,b in dark)
css += f"\n:root{{{L}}}\n@media (prefers-color-scheme:dark){{:root:not([data-theme=light]){{{D}}}}}\n:root[data-theme=dark]{{{D}}}\n"
# ikon
im=Image.new('RGB',(180,180),'#dff1ff'); d=ImageDraw.Draw(im)
d.ellipse((-40,110,140,260),fill='#7cc97a'); d.ellipse((60,120,240,260),fill='#5bb56a')
import math
pts=[]
for i in range(10):
    r=62 if i%2==0 else 27; a=-math.pi/2+i*math.pi/5; pts.append((90+r*math.cos(a),82+r*math.sin(a)))
d.polygon(pts,fill='#ffc21a',outline='#e0a100')
b=io.BytesIO(); im.save(b,'PNG'); icon='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
im.save('dist/icon-180.png')
js="\n".join(open(src+f).read() for f in ['en.js','en2.js','no.js','math.js','math2.js','app.js'])
html=f'''<!DOCTYPE html>
<html lang="nb"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Stjernestien</title>
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Stjernestien"><meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#dff1ff">
<link rel="apple-touch-icon" href="{icon}"><link rel="icon" href="{icon}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>{css}</style></head>
<body><div id="app"></div>
<script>
{js.replace("</script","<\\/script")}
</script></body></html>'''
open('dist/index.html','w').write(html); print(len(html))
# ---- GitHub Pages / PWA ----
import os, json, hashlib
os.makedirs('pages', exist_ok=True)
for sz in (180,192,512):
    big=Image.new('RGB',(sz,sz),'#dff1ff'); dd=ImageDraw.Draw(big); f=sz/180
    dd.ellipse((-40*f,110*f,140*f,260*f),fill='#7cc97a'); dd.ellipse((60*f,120*f,240*f,260*f),fill='#5bb56a')
    pts=[(90*f+(62 if i%2==0 else 27)*f*math.cos(-math.pi/2+i*math.pi/5),82*f+(62 if i%2==0 else 27)*f*math.sin(-math.pi/2+i*math.pi/5)) for i in range(10)]
    dd.polygon(pts,fill='#ffc21a',outline='#e0a100'); big.save(f'pages/icon-{sz}.png')
ver=hashlib.sha1(html.encode()).hexdigest()[:10]
ph=html.replace(f'<link rel="apple-touch-icon" href="{icon}"><link rel="icon" href="{icon}">','<link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png"><link rel="manifest" href="manifest.webmanifest">')
ph=ph.replace('</body></html>','<script>if("serviceWorker" in navigator&&location.protocol==="https:"){try{navigator.serviceWorker.register("sw.js")}catch(e){}}</script></body></html>')
open('pages/index.html','w').write(ph)
json.dump({"name":"Stjernestien","short_name":"Stjernestien","start_url":"./","scope":"./","display":"standalone","background_color":"#dff1ff","theme_color":"#dff1ff","lang":"nb","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"}]},open('pages/manifest.webmanifest','w'),ensure_ascii=False,indent=1)
open('pages/sw.js','w').write('''const C="stjerne-%s";const CORE=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html")));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&(r.url.startsWith(self.location.origin)||r.url.includes("fonts.g"))){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});
'''%ver)
open('pages/README.md','w').write("# Stjernestien\n\nDaglig øving i matte, norsk og engelsk. Fremgang lagres lokalt på enheten.\n")

