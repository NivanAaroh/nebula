#!/usr/bin/env python3
"""Usage: python patch_nebula.py app.js
All-or-nothing: writes only if every anchor matches exactly once. Keeps app.js.bak."""
import sys, pathlib

HELPERS = r'''// Favorite groups. Assumption: names are stripped of markup characters because they become widget titles and ids.
const cleanG=s=>String(s??'').replace(/[<>&"'|]/g,'').trim().slice(0,30);
const favGroup=u=>cleanG(S.favGroup[u]);
function favApps(){const a=apps();return S.fav.map(u=>a.find(x=>x.u===u)).filter(Boolean)}
const favGroups=()=>[...new Set(favApps().map(x=>favGroup(x.u)).filter(Boolean))];
const tiles=l=>`<div class="tiles">${l.map(x=>`<a href="${esc(safe(x.u))}" data-u="${esc(x.u)}">${logo(x)}${esc(x.n)}</a>`).join('')}</div>`;
function favMain(){const all=favApps();if(!all.length)return '<div class="tiles">Star an app to pin it here.</div>';
 const loose=all.filter(x=>!favGroup(x.u));
 return (loose.length?tiles(loose):'')+favGroups().filter(g=>!S.favSplit.includes(g)).map(g=>`<div class="fgroup"><h3>${g}<button type="button" data-split="${g}" title="Show as its own card" aria-label="Split ${g} into its own card">⇱</button></h3>${tiles(all.filter(x=>favGroup(x.u)===g))}</div>`).join('')}
const favCard=g=>`<button type="button" class="merge" data-merge="${g}">Merge into Favorites</button>${tiles(favApps().filter(x=>favGroup(x.u)===g))}`;
function syncFav(){for(const id in W)if(id.startsWith('fav:')){delete W[id];delete ICO[id]}
 for(const g of favGroups())if(S.favSplit.includes(g)){W['fav:'+g]=g;ICO['fav:'+g]=ICO.links}}
function favEditor(){const l=favApps();return `<div id="favBox"><p>Favorite groups (type the same name to group apps)</p>${l.map(x=>`<div class="drow"><span>${esc(x.n)}</span><input data-fg="${esc(x.u)}" value="${esc(favGroup(x.u))}" placeholder="Group" aria-label="Group for ${esc(x.n)}"></div>`).join('')||'<p>Star an app first.</p>'}</div>`}
'''

EDITS = [
 # New tab. Falls back to same tab without a user gesture, so ?q= links are not popup-blocked.
 (r"""const open_=u=>location.assign(safe(u));""",
  r"""const open_=u=>S.newTab&&navigator.userActivation?.isActive!==false?void window.open(safe(u),'_blank','noopener'):location.assign(safe(u));"""),
 (r"""location.assign(mode==='call'?'tel:'+n:mode==='sms'?'sms:'+n+(t?'?body='+t:''):'https://wa.me/'+n.replace('+','')+(t?'?text='+t:''))}""",
  r"""if(mode==='wa')return open_('https://wa.me/'+n.replace('+','')+(t?'?text='+t:''));
 location.assign(mode==='call'?'tel:'+n:'sms:'+n+(t?'?body='+t:''))}"""),
 (r"""navtop:false,key:'k',""", r"""navtop:false,key:'k',newTab:true,launcher:false,favSplit:[],favGroup:{},"""),
 (r"""if(OS==='android')return location.assign(intent(new URLSearchParams({u:url,""",
  r"""if(OS==='android'&&S.launcher)return location.assign(intent(new URLSearchParams({u:url,"""),
 (r"""function render(){for(const k""", HELPERS + r"""function render(){syncFav();for(const k"""),
 (r""" const r=document.documentElement,st=r.style;""",
  r""" for(const k of['d','m'])for(const w of S[k])w.h??=false;
 const r=document.documentElement,st=r.style;"""),
 (r"""class="w s${w.s}${w.min?' min':''}" """, r"""class="w s${w.s}${w.min?' min':''}${w.h?' row':''}" """),
 (r"""<button data-sz aria-label="Resize">⤢</button></span></h2>${body[w.id]()}</article>""",
  r"""<button data-sz aria-label="Resize">⤢</button> <button data-or aria-label="Switch orientation" aria-pressed="${!!w.h}">⇆</button></span></h2><div class="wb">${body[w.id]?body[w.id]():favCard(w.id.slice(4))}</div></article>"""),
 (r""" links:()=>{const a=apps(),f=l=>l.map(u=>a.find(x=>x.u===u)).filter(Boolean);return `<div class="tiles">${f(S.fav).map(x=>`<a href="${esc(safe(x.u))}" data-u="${esc(x.u)}">${logo(x)}${esc(x.n)}</a>`).join('')||'Star an app to pin it here.'}</div>`},""",
  r""" links:()=>favMain(),"""),
 (r""" else if('min'in d)w.min=!w.min;""",
  r""" else if('min'in d)w.min=!w.min;
 else if('or'in d)w.h=!w.h;
 else if(d.split)S.favSplit=[...new Set([...S.favSplit,d.split])];
 else if(d.merge)S.favSplit=S.favSplit.filter(x=>x!==d.merge);"""),
 (r""" else if(d.k==='city'){""",
  r""" else if(d.fg){S.favGroup={...S.favGroup,[d.fg]:cleanG(t.value)}}
 else if(d.k==='city'){"""),
 (r"""${f('still','Reduce motion','checkbox')}""",
  r"""${f('newTab','Open links in a new tab','checkbox')}${OS==='android'?f('launcher','Open apps with Nebula Launcher','checkbox'):''}${f('still','Reduce motion','checkbox')}"""),
 (r""" ${appEditor()}""", r""" ${favEditor()}
 ${appEditor()}"""),
 (r"""testApp appBox appN'""", r"""testApp appBox appN favBox'"""),
 # Natural column heights: no stretching.
 (r"""  for(const{c,h,sum}of done){const grow=c.filter(el=>!el.classList.contains('min')),add=(tall-sum)/(grow.length||1);let y=top;
   c.forEach((el,i)=>{const height=h[i]+(grow.includes(el)?add:0);el.style.top=y+'px';el.style.height=height+'px';y+=height+gap})}""",
  r"""  for(const{c,h}of done){let y=top;c.forEach((el,i)=>{el.style.top=y+'px';y+=h[i]+gap})}"""),
 (r"""el.classList.contains('s4')""", r"""el.matches('.s4, .row')"""),
]

path = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "app.js")
raw = path.read_bytes().decode("utf-8")
src = raw.replace("\r\n", "\n")
if "function syncFav" in src:
    sys.exit("Already patched. Nothing changed.")
bad = [old[:60] for old, _ in EDITS if src.count(old) != 1]
if bad:
    sys.exit("Nothing changed. Anchors not matched exactly once:\n" + "\n".join(bad))
for old, new in EDITS:
    src = src.replace(old, new)
if "\r\n" in raw:
    src = src.replace("\n", "\r\n")
path.with_name(path.name + ".bak").write_bytes(raw.encode("utf-8"))
path.write_bytes(src.encode("utf-8"))
print("Patched", path)