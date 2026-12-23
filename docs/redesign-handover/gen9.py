import json,re,os,sys
LOGIC=re.search(r"LOGIC='''(.*?)'''",open('gen7.py').read(),re.S).group(1)
def ic(n,s=22):
    t=open(f'/tmp/ph/package/assets/regular/{n}.svg').read()
    return t.replace('<svg ',f'<svg class="ic" width="{s}" height="{s}" fill="currentColor" aria-hidden="true" ')
def lock():
    t=open('/home/user/bidaya/public/brand/svg/bidaya-lockup-3-header.svg').read()
    t=t.replace('fill="#241B2E"','fill="currentColor"').replace('fill="#B9B1BF"','fill="currentColor" opacity=".4"').replace('fill="#6A5F78"','fill="currentColor" opacity=".75"')
    t=re.sub(r'<svg [^>]*>','',t).replace('</svg>','')
    return f'<svg class="lk lg" viewBox="0 0 1659 392" aria-hidden="true">{t}</svg><svg class="lk ph" viewBox="0 0 1110 392" aria-hidden="true">{re.sub(r"<rect.*$","",t)}</svg>'
LOCK=lock()
FR=[('calculator','Finance, accounting and tax'),('users-three','Operations, HR, Recruitment'),('megaphone','Public Relations'),('kanban','Campaign &amp; Project management')]
OT=[('chalkboard-teacher','AI workshops &amp; trainings'),('browsers','Websites &amp; platform builds'),('calendar-dots','Programs, events, and campaigns')]
NAV=''.join(f'<a href="#">{x}</a>' for x in ['About','Consulting for','Focusing on','Resources'])
H1='Setup, Operations, Finance, and Tech under one roof'
AUD='For business owners, family offices, or founders looking for executive management.'
H2='Human-led, AI-powered Executive Management.'
DES='We build the structure and operational backbone of your business, so your team focuses on growth.'
RET='Bidaya is hired part time on a monthly retainer:'
def pills(L): return '<ul class="stack">'+''.join(f'<li style="--n:{i}">{ic(a)}<span>{b}</span></li>' for i,(a,b) in enumerate(L))+'</ul>'
AR='<p class="means"><span class="ar" lang="ar" dir="rtl">بداية</span><span class="mono">means beginning.</span></p>'
BASE='''
.p{font:400 1.0625rem/1.6 var(--body),sans-serif;-webkit-font-smoothing:antialiased;min-height:100%;--spring:cubic-bezier(.22,1,.36,1)}
.p *{box-sizing:border-box}.p :where(h1,h2,h3,p,ul){margin:0;padding:0}.p ul{list-style:none}.p a{color:inherit;text-decoration:none}
.p h1,.p h2,.p h3{font-family:var(--disp),sans-serif;font-weight:var(--dw);letter-spacing:-.03em;text-wrap:balance}
.mono{font:400 .8125rem/1.4 var(--mono),monospace}
.lk{height:40px;width:auto;display:block}.lk.ph{display:none}
.btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 28px;border-radius:999px;font:600 1.0625rem/1 var(--body),sans-serif;transition:transform .12s ease-in}
.btn:hover{transform:translateY(-2px);transition:transform .4s var(--spring)}.btn:active{transform:scale(.97)}
.p a:focus-visible,.p label:focus-within{outline:2px solid currentColor;outline-offset:3px}
.means{display:flex;align-items:baseline;gap:10px}.ar{font:500 1.5rem/1.4 var(--arab),sans-serif}
.stack li{display:flex;align-items:center;gap:14px;border:1.5px solid var(--bd);border-radius:999px;padding:18px 26px;margin-top:-1.5px;transition:background .15s ease-in,color .15s ease-in;animation:settle .5s var(--spring) backwards;animation-delay:calc(var(--n)*70ms + 250ms)}
.stack li:hover{background:var(--hv);color:var(--hvt);border-color:var(--hv);transition:background .3s var(--spring),color .3s var(--spring)}
.ic{flex:none}
@keyframes settle{from{opacity:0;transform:translateY(14px)}}
.spec{font:400 .8125rem/1.5 var(--body),sans-serif;padding:20px 0;opacity:.75}
@media(max-width:760px){.lk.lg{display:none}.lk.ph{display:block;height:34px}.btn{height:48px}}
@media(prefers-reduced-motion:reduce){.p *{animation:none!important;transition:none!important}}
'''
# ---------- A. Wine: dark hero, light body ----------
A_CSS='''
.A{--body:'Red Hat Text';--disp:'Red Hat Display';--dw:800;--mono:'Space Mono';--arab:'Noto Kufi Arabic';--dk:#290B0D;--sf:#421519;--lt:#F9ECE1;--bl:#EBD3C6;--mu:#6B4A45;--ac:#6CD9D8;background:var(--lt);color:var(--dk)}
.A .w{max-width:1200px;margin:0 auto;padding:0 40px}
.A .top{background:var(--dk);color:var(--lt);border-radius:0 0 28px 28px;position:relative;overflow:hidden}
.A .bar .w{display:flex;align-items:center;gap:36px;height:72px}.A nav{margin-inline-start:auto;display:flex;gap:32px;font-size:.9375rem;color:#D6B6AB}.A nav a:hover{color:var(--lt)}
.A .q{height:44px;padding:0 22px;border:1.5px solid rgba(249,236,225,.4);font-size:.9375rem}
.A .hero{padding:120px 0 96px;position:relative}
.A .bgm{position:absolute;inset-inline-end:-20%;top:4%;width:50%;pointer-events:none}.A .bgm circle{fill:none;stroke:rgba(249,236,225,.34);stroke-width:2.2;stroke-dasharray:1;animation:draw 2.2s var(--spring) backwards}.A .bgm circle+circle{animation-delay:.5s}
@keyframes draw{from{stroke-dashoffset:1}}
.A .hero .mono{color:#D6B6AB}.A h1{font-size:4rem;line-height:1.02;max-width:820px;margin-top:24px}
.A .hero .btn{background:var(--ac);color:var(--dk);margin-top:40px}.A .hero .means{margin-top:64px}
.A .about{display:grid;grid-template-columns:5fr 7fr;gap:64px;padding-block:112px 96px}.A .aud{color:var(--mu);max-width:30ch}
.A h2{font-size:3.25rem;line-height:1.04}.A .des{margin-top:24px;font-size:1.1875rem;max-width:44ch;color:var(--mu)}
.A .svc{background:var(--bl);border-radius:28px;padding:72px;--bd:rgba(41,11,13,.3);--hv:var(--dk);--hvt:var(--lt)}
.A .cols{display:grid;grid-template-columns:1fr 1fr;gap:64px;margin-top:32px}.A h3{font-size:2rem;line-height:1.1}.A .ret{color:var(--mu);min-height:1.6em;margin:6px 0 28px!important}
.A .end{background:var(--dk);color:var(--lt);border-radius:28px 28px 0 0;margin-top:96px}.A .end .w{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:88px;padding-bottom:88px}
.A .end h2{font-size:4rem}.A .end .btn{background:var(--ac);color:var(--dk)}.A .end+.x{background:var(--dk);color:#D6B6AB;padding:12px 0 20px}
@media(max-width:760px){.A .w{padding:0 20px}.A nav{display:none}.A .bar .w{justify-content:space-between;height:60px}.A .q{height:40px}.A .hero{padding:64px 0 56px}.A h1{font-size:2.5rem}.A .bgm{width:110%;inset-inline-end:-50%;top:4%}
.A .about{grid-template-columns:1fr;gap:20px;padding-block:64px}.A h2{font-size:2rem}.A .svc{padding:40px 20px;border-radius:20px}.A .cols{grid-template-columns:1fr;gap:40px}.A h3{font-size:1.5rem}.A .ret{min-height:0}
.A .end .w{flex-direction:column;align-items:flex-start;padding-top:56px;padding-bottom:56px}.A .end h2{font-size:2.5rem}}
'''
def A():
    return f'''<div class="p A"><div class="top"><header class="bar"><div class="w"><a href="#" aria-label="Bidaya">{LOCK}</a><nav aria-label="Pages">{NAV}</nav><a class="btn q" href="#">Enquire</a></div></header>
<section class="hero"><svg class="bgm" viewBox="240 235 520 555" aria-hidden="true"><circle cx="500" cy="530" r="240" pathLength="1"/><circle cx="500" cy="455" r="200" pathLength="1"/></svg>
<div class="w"><p class="mono">From day one.</p><h1>{H1}</h1><a class="btn" href="#">Enquire</a>{AR}</div></section></div>
<section class="w about"><p class="aud">{AUD}</p><div><h2>{H2}</h2><p class="des">{DES}</p></div></section>
<div class="w"><section class="svc"><p class="mono">For all</p><div class="cols"><div><h3>Fractional services</h3><p class="ret">{RET}</p>{pills(FR)}</div><div><h3>One-Time services</h3><p class="ret"></p>{pills(OT)}</div></div></section></div>
<section class="end"><div class="w"><h2>From day one.</h2><a class="btn" href="#">Enquire</a></div></section>
<div class="x"><p class="w spec"><b>1. Wine.</b> Dark wine opening, light shell body. The logo draws itself once behind the headline.</p></div></div>'''
# ---------- B. Espresso: side rail + index rows ----------
B_CSS='''
.B{--body:'IBM Plex Sans';--disp:'Bricolage Grotesque';--dw:700;--mono:'IBM Plex Mono';--arab:'IBM Plex Sans Arabic';--dk:#1E1410;--lt:#F1E6D3;--pa:#FAF3E6;--mu:#6A5648;--ac:#B93F28;background:var(--lt);color:var(--dk);display:grid;grid-template-columns:288px 1fr}
.B .rail{background:var(--dk);color:var(--pa)}.B .ri{padding:32px 32px 36px;display:flex;flex-direction:column;position:sticky;top:0;height:min(100vh,860px)}
.B .rail nav{display:flex;flex-direction:column;gap:4px;margin-top:72px;font-size:1.0625rem}.B .rail nav a{padding:10px 0;border-bottom:1px solid rgba(250,243,230,.14);color:#D9C8B4}.B .rail nav a:hover{color:var(--pa)}
.B .rail .btn{background:var(--ac);color:var(--pa);margin-top:auto}.B .rail .means{margin-top:28px;color:#D9C8B4}
.B main{padding:88px 72px 0;max-width:1100px}
.B main>.mono{color:var(--mu)}.B h1{font-size:4rem;line-height:1.02;margin-top:20px;max-width:15ch}
.B .state{background:var(--dk);color:var(--pa);border-radius:28px;padding:56px;margin-top:72px;display:grid;grid-template-columns:4fr 7fr;gap:48px}.B .aud{color:#D9C8B4;font-size:1rem}
.B h2{font-size:2.5rem;line-height:1.06}.B .des{margin-top:18px;color:#D9C8B4;max-width:42ch}
.B .idx{margin-top:96px}.B .ih{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:20px}
.B .flt{display:flex;gap:6px;background:rgba(30,20,16,.08);padding:5px;border-radius:999px}.B .flt input{position:absolute;opacity:0;pointer-events:none}
.B .flt label{padding:9px 18px;border-radius:999px;font:600 .9375rem/1 var(--body),sans-serif;cursor:pointer;min-height:36px;display:flex;align-items:center;transition:background .3s var(--spring),color .3s var(--spring)}
.B .flt label:has(input:checked){background:var(--dk);color:var(--pa)}
.B .grp{border-top:1.5px solid var(--dk);padding-top:28px;margin-top:8px;display:grid;grid-template-columns:4fr 7fr;gap:48px;padding-bottom:56px}
.B h3{font-size:1.75rem;line-height:1.1}.B .ret{color:var(--mu);margin-top:8px!important;max-width:26ch}
.B .rows li{display:flex;align-items:center;gap:18px;padding:22px 20px;border-bottom:1px solid rgba(30,20,16,.18);font-size:1.3125rem;font-family:var(--disp),sans-serif;font-weight:600;letter-spacing:-.01em;transition:background .15s ease-in,color .15s ease-in,padding .15s ease-in,border-radius .15s}
.B .rows li .mono{margin-inline-start:auto;color:var(--mu);font-weight:400;letter-spacing:0}
.B .rows li:hover{background:var(--dk);color:var(--pa);padding-inline-start:32px;border-color:transparent;border-radius:14px;transition:background .35s var(--spring),color .35s var(--spring),padding .4s var(--spring)}.B .rows li:hover .mono{color:#D9C8B4}
.B .idx:has(#bfr:checked) .g-ot,.B .idx:has(#bot:checked) .g-fr{display:none}
.B .end{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:72px 0 80px;border-top:1.5px solid var(--dk)}.B .end h2{font-size:4rem}.B .end .btn{background:var(--ac);color:var(--pa)}
.B .tb{display:none}
@media(max-width:760px){.B{display:block}.B .ri{position:static;height:auto;flex-direction:row;align-items:center;justify-content:space-between;padding:12px 20px}.B .rail nav,.B .rail .means{display:none}.B .rail .btn{margin:0;height:40px;padding:0 20px;font-size:.9375rem}
.B main{padding:56px 20px 0}.B h1{font-size:2.5rem}.B .state{grid-template-columns:1fr;gap:16px;padding:32px 24px;border-radius:20px;margin-top:48px}.B h2{font-size:1.75rem}
.B .idx{margin-top:64px}.B .ih{flex-direction:column;align-items:flex-start}.B .grp{grid-template-columns:1fr;gap:20px;padding-bottom:40px}.B .rows li{font-size:1.0625rem;padding:18px 8px;gap:12px}.B .rows li .mono{display:none}
.B .end{flex-direction:column;align-items:flex-start;padding:56px 0}.B .end h2{font-size:2.5rem}.B .ph-means{display:flex!important;margin-top:32px;color:var(--mu)}}
.B .ph-means{display:none}
'''
def rows(L,tag): return '<ul class="rows">'+''.join(f'<li>{ic(a,26)}<span>{b}</span><span class="mono">{tag}</span></li>' for a,b in L)+'</ul>'
def B():
    return f'''<div class="p B"><aside class="rail"><div class="ri"><a href="#" aria-label="Bidaya">{LOCK}</a><nav aria-label="Pages">{NAV}</nav><a class="btn" href="#">Enquire</a>{AR}</div></aside>
<main><p class="mono">From day one.</p><h1>{H1}</h1><p class="means ph-means"><span class="ar" lang="ar" dir="rtl">بداية</span><span class="mono">means beginning.</span></p>
<section class="state"><p class="aud">{AUD}</p><div><h2>{H2}</h2><p class="des">{DES}</p></div></section>
<section class="idx"><div class="ih"><p class="mono">For all</p><div class="flt" role="radiogroup" aria-label="Services shown"><label><input type="radio" name="bf" id="ball" checked>All</label><label><input type="radio" name="bf" id="bfr">Fractional</label><label><input type="radio" name="bf" id="bot">One-Time</label></div></div>
<div class="grp g-fr"><div><h3>Fractional services</h3><p class="ret">{RET}</p></div>{rows(FR,'Fractional')}</div>
<div class="grp g-ot"><div><h3>One-Time services</h3></div>{rows(OT,'One-Time')}</div></section>
<section class="end"><h2>From day one.</h2><a class="btn" href="#">Enquire</a></section>
<p class="spec"><b>2. Espresso.</b> Dark side rail, light sand page. Services as one list you can filter; each row fills when touched.</p></main></div>'''
# ---------- C. Petrol: dark frame, light panels ----------
C_CSS='''
.C{--body:'Albert Sans';--disp:'Gabarito';--dw:700;--mono:'Space Mono';--arab:'Noto Kufi Arabic';--dk:#0B2B2F;--sf:#12393E;--lt:#EEE8DC;--mu:#4E6062;--md:#CFE0DB;--ac:#F5A25D;background:var(--dk);color:var(--lt);padding:0 20px 20px}
.C .bar{display:flex;align-items:center;gap:36px;height:76px;padding:0 20px}.C nav{margin-inline-start:auto;display:flex;gap:32px;font-size:.9375rem;color:var(--md)}.C nav a:hover{color:var(--lt)}
.C .q{height:44px;padding:0 22px;border:1.5px solid rgba(238,232,220,.4);font-size:.9375rem}
.C .pan{border-radius:28px;padding:56px}
.C .hero{background:var(--lt);color:var(--dk);padding:96px 72px 56px;min-height:500px;display:flex;flex-direction:column}
.C .hero .mono{color:var(--mu)}.C h1{font-size:4rem;line-height:1.02;margin-top:20px;max-width:21ch}
.C .hero .ft{margin-top:auto;padding-top:72px;display:flex;align-items:center;justify-content:space-between}.C .hero .btn{background:var(--dk);color:var(--lt)}.C .hero .means .mono{color:var(--mu)}
.C .row{display:flex;gap:20px;margin-top:20px}
.C .aud{background:var(--ac);color:var(--dk);flex:4;font:600 1.5rem/1.3 var(--disp),sans-serif;letter-spacing:-.01em;display:flex;align-items:flex-end;min-height:300px}
.C .state{background:var(--sf);flex:8;border:1px solid rgba(238,232,220,.12)}.C h2{font-size:3rem;line-height:1.04}.C .des{margin-top:20px;color:var(--md);max-width:44ch;font-size:1.125rem}
.C .acc .pan{flex:1;min-width:0;transition:flex-grow .25s ease-in}.C .acc .pan:first-child{flex-grow:1.5}.C .acc:hover .pan{flex-grow:1}.C .acc .pan:hover{flex-grow:1.9;transition:flex-grow .5s var(--spring)}
.C .fr{background:var(--lt);color:var(--dk);--bd:rgba(11,43,47,.3);--hv:var(--dk);--hvt:var(--lt)}.C .ot{background:var(--sf);border:1px solid rgba(238,232,220,.12);--bd:rgba(238,232,220,.3);--hv:var(--lt);--hvt:var(--dk)}
.C h3{font-size:2rem;line-height:1.1;margin-top:20px;white-space:nowrap}.C .ret{margin:6px 0 28px!important;min-height:1.6em}.C .fr .ret,.C .fr .mono{color:var(--mu)}.C .ot .mono{color:var(--md)}
.C .stack li span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.C .end{background:var(--lt);color:var(--dk);margin-top:20px;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:72px}.C .end h2{font-size:4rem}.C .end .btn{background:var(--dk);color:var(--lt)}
.C .spec{padding:20px 20px 0;color:var(--md)}
@media(max-width:760px){.C{padding:0 10px 10px}.C .bar{height:60px;padding:0 10px;justify-content:space-between}.C nav{display:none}.C .q{height:40px}.C .pan{padding:32px 22px;border-radius:20px}
.C .hero{padding:48px 22px 28px;min-height:0}.C h1{font-size:2.5rem}.C .hero .ft{padding-top:40px;flex-direction:column;align-items:flex-start;gap:28px}
.C .row{flex-direction:column;gap:10px;margin-top:10px}.C .aud{min-height:0;font-size:1.25rem}.C h2{font-size:1.875rem}.C h3{font-size:1.5rem}.C .ret{min-height:0}
.C .stack li span{white-space:normal}.C .end{flex-direction:column;align-items:flex-start;padding:40px 22px;margin-top:10px}.C .end h2{font-size:2.5rem}}
'''
def C():
    return f'''<div class="p C"><header class="bar"><a href="#" aria-label="Bidaya">{LOCK}</a><nav aria-label="Pages">{NAV}</nav><a class="btn q" href="#">Enquire</a></header>
<section class="pan hero"><p class="mono">From day one.</p><h1>{H1}</h1><div class="ft"><a class="btn" href="#">Enquire</a>{AR}</div></section>
<div class="row"><p class="pan aud">{AUD}</p><section class="pan state"><h2>{H2}</h2><p class="des">{DES}</p></section></div>
<div class="row acc"><section class="pan fr"><p class="mono">For all</p><h3>Fractional services</h3><p class="ret">{RET}</p>{pills(FR)}</section><section class="pan ot"><p class="mono">For all</p><h3>One-Time services</h3><p class="ret"></p>{pills(OT)}</section></div>
<section class="pan end"><h2>From day one.</h2><a class="btn" href="#">Enquire</a></section>
<p class="spec"><b>3. Petrol.</b> Dark petrol frame holding light panels. The two service panels widen toward the one you reach for.</p></div>'''
D={'wine':('1. Wine',A,A_CSS,'Red+Hat+Display:wght@800&family=Red+Hat+Text:wght@400;600&family=Space+Mono&family=Noto+Kufi+Arabic:wght@500'),
   'espresso':('2. Espresso',B,B_CSS,'Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Mono&family=IBM+Plex+Sans+Arabic:wght@500'),
   'petrol':('3. Petrol',C,C_CSS,'Gabarito:wght@600;700&family=Albert+Sans:wght@400;600&family=Space+Mono&family=Noto+Kufi+Arabic:wght@500')}
out='/home/user/dc/project/';os.makedirs('/tmp/audit',exist_ok=True)
HT=json.load(open('/tmp/audit/h9.json')) if os.path.exists('/tmp/audit/h9.json') else {}
cv=json.load(open(out+'canvas.json'))
cv['pages']=[p for p in cv['pages'] if not p['id'].startswith(('r5-','r7-'))]
for k in list(cv['boards']):
    if k.startswith(('R5','R7')): del cv['boards'][k]
cv['order']=[o for o in cv['order'] if not o.startswith(('R5','R7'))]
for n,(k,(name,fn,css,fam)) in enumerate(D.items()):
    url='https://fonts.googleapis.com/css2?family='+fam+'&display=swap'
    open(f'/tmp/audit/n-{k}.html','w').write(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bidaya</title><link rel="stylesheet" href="{url}"><style>body{{margin:0}}{BASE}{css}</style></head><body>{fn()}</body></html>')
    pid='r7-'+k;cv['pages'].insert(n,dict(id=pid,name=name))
    for suf,w,x,lab in [('',1440,0,'laptop'),('Phone',390,1520,'phone')]:
        h=HT.get(f'{k}-{w}',2400)+(160 if w==390 else 10);f=f'R7{k.title()}{suf}.dc.html'
        open(out+f,'w').write(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>{name}, {lab}</title><script src="./support.js"></script></head>
<body><x-dc><helmet><link rel="stylesheet" href="{url.replace('&','&amp;')}"><style>{BASE}{css}</style></helmet>
{fn()}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>{LOGIC}
</script></body></html>''')
        cv['boards'][f]=dict(x=x,y=0,w=w,h=h,title=f'{name}, {lab}',expand='fill',is_interactive=True,page=pid);cv['order'].append(f)
cv['launch']=dict(view='canvas',page='r7-wine')
json.dump(cv,open(out+'canvas.json','w'),ensure_ascii=False,indent=1);print('ok')
