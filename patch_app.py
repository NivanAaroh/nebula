import pathlib

p = pathlib.Path(__file__).resolve().parent / 'app.js'
s = p.read_text(encoding='utf-8')

def rep(old, new, count=1):
    global s
    if new.strip() in s and old not in s:
        return
    assert old in s, f'Missing in app.js: {old[:60]}'
    s = s.replace(old, new, count)

rep(
    "const open_=u=>location.assign(safe(u));",
    "const open_=u=>{const url=safe(u),w=S.newTab&&window.open(url,'_blank');if(w)w.opener=null;else location.assign(url)};"
)
rep(
    "location.assign(mode==='call'?'tel:'+n:mode==='sms'?'sms:'+n+(t?'?body='+t:''):'https://wa.me/'+n.replace('+','')+(t?'?text='+t:''))}",
    "if(mode==='wa')return open_('https://wa.me/'+n.replace('+','')+(t?'?text='+t:''));\n location.assign(mode==='call'?'tel:'+n:'sms:'+n+(t?'?body='+t:''))}"
)
rep("if(OS==='android')return", "if(OS==='android'&&S.launcher)return")
rep("h12:true,", "h12:true,newTab:true,launcher:false,favSplit:[],favGroup:{},")

rep(
    "let wx='Set a city",
    """const favApps=()=>{const a=apps();return S.fav.map(u=>a.find(x=>x.u===u)).filter(Boolean)};
const favGroup=a=>S.favGroup[a.u]||a.c||'Other';
function favGroups(){const g=new Map;for(const a of favApps()){const k=favGroup(a);g.set(k,[...g.get(k)||[],a])}return g}
const tiles=l=>`<div class="tiles">${l.map(x=>`<a href="${esc(safe(x.u))}" data-u="${esc(x.u)}">${logo(x)}${esc(x.n)}</a>`).join('')}</div>`;
function favMain(){const all=[...favGroups()],l=all.filter(([g])=>!S.favSplit.includes(g));
 if(!l.length)return all.length?'<p>Every group has its own card.</p>':'<p>Star an app to pin it here.</p>';
 return l.map(([g,x])=>`<div class="fgroup"><h3>${esc(g)} <button type="button" data-split="${esc(g)}" title="Move to its own card" aria-label="Move ${esc(g)} to its own card">⧉</button></h3>${tiles(x)}</div>`).join('')}
const favCard=g=>`${tiles(favGroups().get(g)||[])}<button type="button" class="merge" data-merge="${esc(g)}">Merge into Favorites</button>`;
function syncFav(){for(const k in W)if(k.startsWith('fav:'))delete W[k];const g=favGroups();for(const n of S.favSplit)if(g.has(n))W['fav:'+n]=n}
const appName=()=>`${S.name.trim()||'N'}'s Nebula`;
function brand(){const n=appName();if(document.title.startsWith(n+' |'))return;
 document.title=n+' | Dashboard';for(const e of document.querySelectorAll('[data-appname]'))e.textContent=n;
 $('.brand').setAttribute('aria-label',n);
 for(const m of['application-name','apple-mobile-web-app-title'])$(`meta[name="${m}"]`).content=n;
 const who=S.name.trim();$('link[rel=manifest]').href=who?'/api/manifest?name='+encodeURIComponent(who):'/site.webmanifest'}
let wx='Set a city"""
)

if 'links:favMain,' not in s:
    i = s.index(" links:()=>{const a=apps(),f=")
    j = s.index("\n", i)
    s = s[:i] + " links:favMain," + s[j:]

rep(
    "function render(){for(const k of['d','m'])S[k]=S[k].filter(w=>W[w.id]);\n for(const k of['d','m'])for(const id in W)if(!S[k].some(w=>w.id===id))S[k].push({id,s:1,on:true});",
    """function render(){syncFav();brand();
 for(const k of['d','m']){S[k]=S[k].filter(w=>W[w.id]||w.id.startsWith('fav:'));
  for(const id in W)if(!S[k].some(w=>w.id===id)){const at=id.startsWith('fav:')?S[k].findIndex(w=>w.id==='links')+1:S[k].length;S[k].splice(at,0,{id,s:1,on:true})}
  for(const w of S[k])w.h??=w.id==='system'}"""
)

if 'favCard(w.id.slice(4))' not in s:
    i = s.index("side();const grid=L()")
    j = s.index("\n", i)
    s = s[:i] + """side();const grid=L().filter(w=>w.on&&W[w.id]).map(w=>{const name=esc(W[w.id]);return `<article class="w s${w.s}${w.h?' row':''}${w.min?' min':''}" data-id="${esc(w.id)}"><h2><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[w.id]||ICO.links}"/></svg>${name}</b><span><button data-or title="${w.h?'Vertical':'Horizontal'} layout" aria-label="Switch to ${w.h?'vertical':'horizontal'} layout">${w.h?'⇅':'⇄'}</button> <button data-min aria-label="Minimise or restore">${w.min?'+':'−'}</button> <button data-mv="-1" aria-label="Move earlier">↑</button> <button data-mv="1" aria-label="Move later">↓</button> <button data-sz aria-label="Resize">⤢</button></span></h2><div class="wb">${body[w.id]?body[w.id]():favCard(w.id.slice(4))}</div></article>`}).join('');""" + s[j:]

rep(
    "else if(d.mv){const l=L(),i=l.indexOf(w),j=i+ +d.mv;if(l[j])[l[i],l[j]]=[l[j],l[i]]}",
    """else if(d.mv){const l=L(),i=l.indexOf(w);let j=i+ +d.mv;while(l[j]&&!(l[j].on&&W[l[j].id]))j+=+d.mv;if(l[j])[l[i],l[j]]=[l[j],l[i]]}
 else if('or'in d)w.h=!w.h;
 else if(d.split)S.favSplit=[...new Set([...S.favSplit,d.split])];
 else if(d.merge)S.favSplit=S.favSplit.filter(x=>x!==d.merge);
 else if(d.fall)S.favSplit=d.fall==='split'?[...favGroups().keys()]:[];"""
)
rep(
    "else if(d.w)L().find",
    "else if(d.fg){const v=t.value.trim();if(v)S.favGroup[d.fg]=v;else delete S.favGroup[d.fg]}\n else if(d.w)L().find"
)
rep(
    "function settings(){",
    """function favEditor(){const cats=[...new Set(apps().map(a=>a.c))];
 return `<div id="favBox"><p>Favorites groups: give apps the same group name to keep them together</p><datalist id="fgl">${cats.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
 ${favApps().map(a=>`<div class="drow"><span>${esc(a.n)}</span><input data-fg="${esc(a.u)}" list="fgl" value="${esc(favGroup(a))}" maxlength="24" aria-label="Group for ${esc(a.n)}"></div>`).join('')||'<p>No favorites yet.</p>'}
 <button type="button" data-fall="split">One card per group</button> <button type="button" data-fall="one">One large card</button></div>`}
function settings(){"""
)
rep(
    "${f('keep','Keep search history','checkbox')}",
    "${f('keep','Keep search history','checkbox')}${f('newTab','Open links and apps in a new tab','checkbox')}${OS==='android'?f('launcher','Open native apps with Nebula Launcher (APK required)','checkbox'):''}"
)
rep(" ${appEditor()}\n", " ${favEditor()}\n ${appEditor()}\n")
rep("dockBox testApp appBox appN'", "dockBox testApp appBox appN favBox'")
rep("...L().map(w=>['Toggle widget: '", "...L().filter(w=>W[w.id]).map(w=>['Toggle widget: '")
rep("${L().map(w=>`<label>", "${L().filter(w=>W[w.id]).map(w=>`<label>")
rep("> ${W[w.id]}</label>`).join('')}", "> ${esc(W[w.id])}</label>`).join('')}")
rep(
    "for(const{c,h,sum}of done){const grow=c.filter(el=>!el.classList.contains('min')),add=(tall-sum)/(grow.length||1);let y=top;\n   c.forEach((el,i)=>{const height=h[i]+(grow.includes(el)?add:0);el.style.top=y+'px';el.style.height=height+'px';y+=height+gap})}",
    "for(const{c,h}of done){let y=top;\n   c.forEach((el,i)=>{el.style.top=y+'px';y+=h[i]+gap})}"
)
rep("cols>1&&el.classList.contains('s4')", "cols>1&&el.matches('.s4,.row')")

p.write_text(s, encoding='utf-8', newline='\n')
