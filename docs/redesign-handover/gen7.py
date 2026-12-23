import json,re,sys,os
def svg(n,c='i'):
    s=open(f'/tmp/ph/package/assets/regular/{n}.svg').read()
    inner=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
    inner=re.sub(r'<(\w+)([^>]*?)\s*/>',r'<\1\2></\1>',inner)
    return f'<svg class="{c}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">{inner}</svg>'
MARK='<svg class="mk" viewBox="240 235 520 555" fill="none" stroke="currentColor" stroke-width="22" aria-hidden="true"><circle cx="500" cy="530" r="240"></circle><circle cx="500" cy="455" r="200"></circle></svg>'
FONTS='https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@700;800&amp;family=Red+Hat+Text:wght@400;500;600&amp;family=Space+Mono:wght@400;700&amp;family=Gabarito:wght@600;700&amp;family=Albert+Sans:wght@400;500;600&amp;family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;family=IBM+Plex+Sans+Arabic:wght@500;600&amp;family=Noto+Kufi+Arabic:wght@500;600&amp;display=swap'
H1='Setup, Operations, Finance, and Tech under one roof'
FOR='For business owners, family offices, or founders looking for executive management.'
H2='Human-led, AI-powered Executive Management.'
DESC='We build the structure and operational backbone of your business, so your team focuses on growth.'
FR=('Fractional services','Bidaya is hired part time on a monthly retainer:',[('Finance, accounting and tax','calculator'),('Operations, HR, Recruitment','users-three'),('Public Relations','megaphone'),('Campaign & Project management','kanban')])
OT=('One-Time services','',[('AI workshops & trainings','chalkboard-teacher'),('Websites & platform builds','browsers'),('Programs, events, and campaigns','calendar-dots')])
NAV=[('About','about'),('Consulting for','services'),('Focusing on','services'),('Resources','close')]
def esc(t): return t.replace('&','&amp;')
T={
 'wine':dict(name='1. Wine',bg='#290B0D',sf='#421519',t1='#F9ECE1',t2='#D6B6AB',ac='#6CD9D8',disp="'Red Hat Display',sans-serif",dw=800,body="'Red Hat Text',sans-serif",mono="'Space Mono',monospace",ar="'Noto Kufi Arabic',sans-serif",sig='mark',
   fonts='Red Hat Display, Red Hat Text, Space Mono',sign='The logo draws itself once behind the headline, then stays.'),
 'indigo':dict(name='2. Indigo',bg='#200536',sf='#32144C',t1='#ECE3F8',t2='#C0AED7',ac='#FC6B33',disp="'Gabarito',sans-serif",dw=700,body="'Albert Sans',sans-serif",mono="'Space Mono',monospace",ar="'Noto Kufi Arabic',sans-serif",sig='dot',
   fonts='Gabarito, Albert Sans, Space Mono',sign='The full stop of the headline is a glowing dot that opens into Enquire when you reach for it.'),
 'pine':dict(name='3. Pine',bg='#062111',sf='#11331F',t1='#E0F3D0',t2='#ADC7A0',ac='#C7AFF5',disp="'Bricolage Grotesque',sans-serif",dw=700,body="'IBM Plex Sans',sans-serif",mono="'IBM Plex Mono',monospace",ar="'IBM Plex Sans Arabic',sans-serif",sig='type',
   fonts='Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono',sign='The headline types itself in once.'),
}
def vars_(k,mode):
    t=T[k]
    if mode=='dark': bg,sf,t1,t2=t['bg'],t['sf'],t['t1'],t['t2']
    else: bg,sf,t1,t2=t['t1'],'color-mix(in oklch,'+t['t1']+' 86%,'+t['bg']+')',t['bg'],'color-mix(in oklch,'+t['bg']+' 78%,'+t['t1']+')'
    return f"--bg:{bg};--sf:{sf};--t1:{t1};--t2:{t2};--ac:{t['ac']};--onac:{t['bg']};--bd:color-mix(in oklch,{t1} 14%,transparent);--bd2:color-mix(in oklch,{t1} 38%,transparent);--disp:{t['disp']};--dw:{t['dw']};--body:{t['body']};--mono:{t['mono']};--ar:{t['ar']}"
CSS='''body{margin:0}
.p{background:var(--bg);color:var(--t1);font-family:var(--body);font-size:1.0625rem;line-height:1.6;position:relative;overflow:clip;-webkit-font-smoothing:antialiased;--spring:cubic-bezier(.22,1,.36,1);--in:.4s;--out:.2s}
.p *{box-sizing:border-box}.p :where(h1,h2,h3,p,ul){margin:0;padding:0}.p ul{list-style:none}.p a{color:inherit}
.p :focus-visible{outline:2px solid var(--ac);outline-offset:3px;border-radius:8px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.w{max-width:1200px;margin-inline:auto;padding-inline:40px}
.i{width:1.5rem;height:1.5rem;flex:none;display:block}
.bar{position:sticky;top:0;z-index:10;background:color-mix(in oklch,var(--bg) 88%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--bd)}
.bar .w{display:flex;align-items:center;gap:24px;min-height:72px}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none;font-family:var(--disp);font-weight:var(--dw);font-size:1.375rem;letter-spacing:-.02em}.mk{height:36px;width:auto;display:block}.lk{height:40px;width:auto;display:block}svg.lk.only-ph{display:none}
.bar nav{display:flex;gap:4px;margin-inline-start:auto}.bar nav a{text-decoration:none;font-size:.9375rem;color:var(--t2);padding:10px 14px;border-radius:999px;transition:color var(--out),background var(--out)}.bar nav a:hover{color:var(--t1);background:var(--bd)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:0 28px;border-radius:999px;background:var(--ac);color:var(--onac)!important;font-weight:600;font-size:1.0625rem;text-decoration:none;transition:transform var(--in) var(--spring)}.btn:hover{transform:translateY(-1px)}.btn:active{transform:scale(.97);transition-duration:var(--out)}
.btn.q{min-height:44px;padding:0 20px;font-size:.9375rem;background:none;color:var(--t1)!important;border:1px solid var(--bd2)}.btn.q:hover{background:var(--bd)}
.lab{font-family:var(--mono);font-size:.875rem;color:var(--t2)}
.hero{position:relative;padding-block:120px 96px;min-height:640px}
.hero .w{position:relative;z-index:1}
.hero h1{font-family:var(--disp);font-weight:var(--dw);font-size:4rem;line-height:1.02;letter-spacing:-.03em;max-width:820px;margin-top:24px;text-wrap:balance}
.hero .acts{margin-top:40px;display:flex;align-items:center;gap:24px}
.means{display:flex;align-items:baseline;gap:10px;margin-top:64px!important;font-size:.875rem;color:var(--t2);font-family:var(--mono)}.means .ar{font-family:var(--ar);font-weight:600;font-size:1.25rem;color:var(--t1)}
.about{padding-block:96px;border-top:1px solid var(--bd)}.about .w{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.about .for{grid-column:1/5;color:var(--t2);max-width:30ch}.about .main{grid-column:6/13}
.about h2,.grp h3,.close h2{font-family:var(--disp);font-weight:var(--dw);letter-spacing:-.03em;line-height:1.05}
.about h2{font-size:3.5rem;max-width:14ch}.about .desc{margin-top:24px!important;max-width:34rem;font-size:1.1875rem;color:var(--t2)}
.svc{padding-block:96px;background:var(--sf);border-radius:28px 28px 0 0}
.svc .cols{display:grid;grid-template-columns:1fr 1fr;gap:64px;margin-top:40px}
.grp h3{font-size:2.25rem}.grp .gl{color:var(--t2);margin-top:8px!important;min-height:1.7rem}
.stack{margin-top:24px!important}
.stack li{display:flex;align-items:center;gap:16px;min-height:76px;padding:0 28px;border:1.5px solid var(--bd2);border-radius:999px;margin-top:-1.5px;font-weight:500;font-size:1.0625rem;transition:background var(--out),color var(--out),border-color var(--out),padding var(--in) var(--spring)}
.stack li:hover{background:var(--t1);color:var(--bg);border-color:var(--t1);padding-inline-start:36px;position:relative}
.stack li{animation:settle .5s var(--spring) backwards;animation-delay:calc(var(--n)*70ms + 250ms)}
@keyframes settle{from{opacity:0;transform:translateY(14px)}}
.close{padding-block:96px;background:var(--sf);border-top:1px solid var(--bd)}.close .w{display:flex;align-items:center;justify-content:space-between;gap:40px}.close h2{font-size:3.5rem}
.spec{padding-block:40px;border-top:1px solid var(--bd);font-size:.875rem;color:var(--t2)}.spec .w{display:grid;grid-template-columns:auto 1fr;gap:16px 40px;align-items:center}.sw{display:flex;gap:8px}.sw i{width:44px;height:44px;border-radius:12px;border:1px solid var(--bd2);display:block}.spec b{color:var(--t1);font-weight:600}
/* signature 1: the drawn mark */
.bgm{position:absolute;inset-inline-end:-12%;top:-14%;width:50%;height:auto;z-index:0;color:color-mix(in oklch,var(--t1) 26%,transparent);pointer-events:none}.bgm circle{stroke-dasharray:1;animation:draw 2.6s cubic-bezier(.6,0,.2,1) .2s backwards}.bgm circle+circle{animation-delay:.9s}@keyframes draw{from{stroke-dashoffset:1}}
/* signature 2: the dot */
.nw{white-space:nowrap}.dot{display:inline-flex;align-items:center;justify-content:center;vertical-align:baseline;margin-inline-start:.06em;height:.2em;width:.2em;border-radius:999px;background:var(--ac);color:var(--onac)!important;text-decoration:none;overflow:hidden;transition:width var(--out) ease-in,height var(--out) ease-in,transform var(--out) ease-in}
.dot span{font:600 1.0625rem/1 var(--body);letter-spacing:0;opacity:0;transition:opacity .1s}
.dot:hover,.dot:focus-visible{width:148px;height:56px;transform:translateY(10px);transition:width var(--in) var(--spring),height var(--in) var(--spring),transform var(--in) var(--spring)}.dot:hover span,.dot:focus-visible span{opacity:1;transition:opacity .2s .12s}
.hint{font-family:var(--mono);font-size:.875rem;color:var(--t2)}.only-ph{display:none}
/* signature 3: typed */
.ty .wd{display:inline-block;white-space:nowrap}.ty .ch{animation:tin .01s linear backwards;animation-delay:calc(.25s + var(--i)*38ms)}@keyframes tin{from{opacity:0}}
.caret{display:inline-block;width:.06em;height:.82em;background:var(--ac);margin-inline-start:.06em;vertical-align:-.06em;animation:tin .01s linear .25s backwards,blink 1s steps(2) 2.3s 3 forwards}@keyframes blink{50%{opacity:0}100%{opacity:0}}
.m-light .btn,.m-light .stack li:hover{box-shadow:0 8px 24px -12px color-mix(in oklch,var(--t1) 40%,transparent)}
@media(max-width:860px){.w{padding-inline:20px}.bar nav{display:none}.bar .btn{margin-inline-start:auto}.bar .w{min-height:64px}
.hero{padding-block:64px;min-height:0}.hero h1{font-size:2.75rem}.means{margin-top:40px!important}.bgm{width:120%;inset-inline-end:-40%;top:-6%}
.dot:hover,.dot:focus-visible{width:.2em;height:.2em;transform:none}.dot span{display:none}.only-ph{display:inline-flex}.only-lg{display:none}svg.lk.only-ph{display:block;height:34px}
.about,.svc,.close{padding-block:64px}.about .w{display:block}.about .main{margin-top:24px}.about h2,.close h2{font-size:2.25rem}.about .desc{font-size:1.0625rem}
.svc .cols{grid-template-columns:1fr;gap:40px}.grp h3{font-size:1.75rem}.stack li{min-height:68px;padding:0 22px;font-size:1rem}
.close .w{flex-direction:column;align-items:flex-start;gap:24px}.spec .w{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.p *{animation:none!important;transition:opacity .15s!important}}'''
def typed(t):
    out=[];i=0
    for w in t.split(' '):
        out.append('<span class="wd">'+''.join(f'<span class="ch" style="--i:{i+k}">{c}</span>' for k,c in enumerate(w))+'</span>');i+=len(w)+1
    return '<span class="ty" aria-hidden="true">'+' '.join(out)+'<span class="caret"></span></span><span class="sr">'+t+'</span>'
def pills(g):
    t,line,items=g
    li=''.join(f'<li style="--n:{k}">{svg(i)}<span>{esc(x)}</span></li>' for k,(x,i) in enumerate(items))
    return f'<div class="grp"><h3>{t}</h3><p class="gl">{line or "&nbsp;"}</p><ul class="stack">{li}</ul></div>'
def body(k):
    t=T[k];sig=t['sig']
    bgm='<svg class="bgm" viewBox="240 235 520 555" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="500" cy="530" r="240" pathLength="1"></circle><circle cx="500" cy="455" r="200" pathLength="1"></circle></svg>' if sig=='mark' else ''
    if sig=='dot':
        ws=H1.split(' ');h1=' '.join(ws[:-1])+f' <span class="nw">{ws[-1]}<a class="dot" href="#close" aria-label="Enquire"><span>Enquire</span></a></span>'
        acts='<div class="acts"><a class="btn only-ph" href="#close">Enquire</a></div>'
    else:
        h1=typed(H1) if sig=='type' else H1
        acts='<div class="acts"><a class="btn" href="#close">Enquire</a></div>'
    nav=''.join(f'<a href="#{h}">{x}</a>' for x,h in NAV)
    sw=''.join(f'<i style="background:{t[c]}"></i>' for c in ['bg','sf','t2','t1','ac'])
    return f'''<header class="bar"><div class="w"><a class="brand" href="#top" aria-label="Bidaya">{LOCK}</a><nav aria-label="Pages">{nav}</nav><a class="btn q" href="#close">Enquire</a></div></header>
<main><section class="hero">{bgm}<div class="w"><p class="lab">From day one.</p><h1>{h1}</h1>{acts}<p class="means"><span class="ar" lang="ar" dir="rtl">بداية</span>means beginning.</p></div></section>
<section class="about" id="about"><div class="w"><p class="for">{FOR}</p><div class="main"><h2>{H2}</h2><p class="desc">{DESC}</p></div></div></section>
<section class="svc" id="services"><div class="w"><p class="lab">For all</p><div class="cols">{pills(FR)}{pills(OT)}</div></div></section>
<section class="close" id="close"><div class="w"><h2>From day one.</h2><a class="btn" href="#top">Enquire</a></div></section></main>
<footer class="spec"><div class="w"><div class="sw">{sw}</div><p><b>{t['name']}.</b> {t['fonts']}. {t['sign']}</p></div></footer>'''
LOGIC='''
class Component extends DCLogic { renderVals(){return {};} }'''
def _lock():
    import re as _r
    t=open('/home/user/bidaya/public/brand/svg/bidaya-lockup-3-header.svg').read()
    t=t.replace('fill="#241B2E"','fill="currentColor"').replace('fill="#B9B1BF"','fill="currentColor" opacity=".4"').replace('fill="#6A5F78"','fill="currentColor" opacity=".75"')
    t=_r.sub(r'<svg [^>]*>','',t).replace('</svg>','')
    full=f'<svg class="lk only-lg" viewBox="0 0 1659 392" aria-hidden="true">{t}</svg>'
    ph=_r.sub(r'<rect.*$','',t)
    return full+f'<svg class="lk only-ph" viewBox="0 0 1110 392" aria-hidden="true">{ph}</svg>'
LOCK=_lock()

def page(title,k,mode,w,h):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="{FONTS}">
<style>
{CSS}
</style>
</helmet>
<div class="p m-{mode}" id="top" style="{vars_(k,mode)}">{body(k)}</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>{LOGIC}
</script>
</body>
</html>
'''
def plain(k,mode):
    return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bidaya</title><link rel="stylesheet" href="{FONTS.replace("&amp;","&")}"><style>{CSS}</style></head><body><div class="p m-{mode}" id="top" style="{vars_(k,mode)}">{body(k)}</div></body></html>'
out='/home/user/dc/project/'
cv=json.load(open(out+'canvas.json'))
HL=int(sys.argv[1]) if len(sys.argv)>1 else 2300
HP=int(sys.argv[2]) if len(sys.argv)>2 else 2700
os.makedirs('/tmp/audit',exist_ok=True)
for n,(k,fn) in enumerate([('wine','R5Wine'),('indigo','R5Indigo'),('pine','R5Pine')]):
    pid='r5-'+k;name=T[k]['name']
    if not any(p['id']==pid for p in cv['pages']): cv['pages'].insert(n,dict(id=pid,name=name))
    for suf,mode,w,x,h,lab in [('','dark',1440,0,HL,'laptop'),('Phone','dark',390,1520,HP,'phone'),('Alt','light',1440,1990,HL,'laptop, light mode')]:
        h=h+60 if (k=='indigo' and w==1440) else h
        file=f'{fn}{suf}.dc.html'
        open(out+file,'w').write(page(f'{name}, {lab}',k,mode,w,h))
        cv['boards'][file]=dict(x=x,y=0,w=w,h=h,title=f'{name}, {lab}',expand='fill',is_interactive=True,page=pid)
        if file not in cv['order']: cv['order'].append(file)
    for mode in ['dark','light']: open(f'/tmp/audit/{k}-{mode}.html','w').write(plain(k,mode))
cv['launch']=dict(view='canvas',page='r5-wine')
json.dump(cv,open(out+'canvas.json','w'),ensure_ascii=False,indent=1)
print('ok')
