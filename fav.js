// Multi-panel Favorites. Loaded before app.js; nothing here touches app.js globals until it is called.
// Data model is unchanged: S.fav (order), S.favGroup (app -> panel), S.panels, S.pcolor.
// New: S.favCfg holds per-panel layout. The panel '' is the default "Favorites" panel.
const FP_DEF={pos:'grid',cols:4,rows:3,gap:10,icon:48,width:0,title:''};
const FP_POS={grid:'In dashboard',left:'Left side',right:'Right side',top:'Top',bottom:'Bottom'};
const fpPage=new Map(),fpSig=new WeakMap();
let fpArr=false,fpDrag=null,fpClickBlock=0,fpSwipe=null,fpWheel=0;
const fpWide=matchMedia('(min-width:1100px)');

// Favorite groups. Names are stripped of markup characters because they become widget titles and ids.
const cleanG=s=>String(s??'').replace(/[<>&"'|]/g,'').trim().slice(0,30);
const favGroup=u=>cleanG(S.favGroup[u]);
function favApps(){const a=apps();return S.fav.map(u=>a.find(x=>x.u===u)).filter(Boolean)}
function favGroups(){S.panels=[...new Set([...S.panels,...Object.values(S.favGroup)].map(cleanG).filter(Boolean))];return S.panels}
const inPanel=g=>favApps().filter(x=>favGroup(x.u)===g);
const fpId=g=>g?'fav:'+g:'links';
const fpName=g=>g||cleanG(S.favCfg['']?.title)||'Favorites';
function fpCfg(g){const c={...FP_DEF,...S.favCfg[g]},n=(v,a,b,d)=>Math.min(b,Math.max(a,Math.round(+v)||d));
 c.cols=n(c.cols,2,6,4);c.rows=n(c.rows,1,6,3);c.gap=n(c.gap,4,28,10);c.icon=n(c.icon,36,64,48);
 c.width=+c.width?n(c.width,200,600,300):0;if(!FP_POS[c.pos])c.pos='grid';return c}
const fpSet=(g,k,v)=>S.favCfg={...S.favCfg,[g]:{...S.favCfg[g],[k]:v}};

// Every named panel is its own widget, so it can be moved, hidden, minimised, resized and stacked.
function syncFav(){
 for(const id in W)if(id.startsWith('fav:')){delete W[id];delete ICO[id]}
 W.links=fpName('');
 const names=favGroups();
 for(const g of names){W[fpId(g)]=g;ICO[fpId(g)]=ICO.links}
 for(const k of['d','m']){let at=S[k].findIndex(w=>w.id==='links');if(at<0)continue;
  for(const g of names){const i=S[k].findIndex(w=>w.id===fpId(g));if(i<0)S[k].splice(++at,0,{id:fpId(g),s:1,on:true});else at=Math.max(at,i)}}}

const favBody=g=>`<div class="fp" data-fp="${esc(g)}"></div>`;
// Where a widget is drawn. Side rails need a wide screen; smaller screens show those panels on top.
function fpZone(id){if(id!=='links'&&!id.startsWith('fav:'))return 'grid';
 if(document.body.dataset.edit)return 'grid';
 const p=fpCfg(id.slice(4)).pos;return (p==='left'||p==='right')&&!fpWide.matches?'top':p}
function fpZoneStyle(zones){const b=document.body,room=Math.max(220,(innerWidth-700)/2);
 for(const side of['left','right']){const list=zones[side]||[],w=list.length?Math.min(room,Math.max(...list.map(x=>fpCfg(x.id.slice(4)).width||300))):0;
  b.style.setProperty('--rail-'+side,w+'px')}}
function fpCardStyle(el){const c=fpCfg(el.dataset.id.slice(4)),z=el.parentElement.id;
 el.style.maxWidth=c.width&&(z==='zTop'||z==='zBottom')?c.width+'px':''}

const fpTile=(a,i)=>`<a class="ft" href="${esc(safe(a.u))}" data-u="${esc(a.u)}" title="${esc(a.n)}" draggable="false">${logo(a)}<span>${esc(a.n)}</span></a>`;
function fpLayout(el){const g=el.dataset.fp,c=fpCfg(g),row=el.closest('.w')?.classList.contains('row');
 let{cols,rows}=c;
 // horizontal orientation: one row that uses the full width, still paged, never scrolled
 if(row){rows=1;cols=Math.max(2,Math.floor((el.clientWidth+c.gap)/(c.icon+32+c.gap))||c.cols)}
 const list=inPanel(g),cap=cols*rows,pages=Math.max(1,Math.ceil(list.length/cap));
 const page=((fpPage.get(g)||0)%pages+pages)%pages;fpPage.set(g,page);
 return{g,c,cols,rows,list,cap,pages,page}}
function fpPaint(el,dir=0){const{g,c,cols,rows,list,cap,pages,page}=fpLayout(el);
 const items=list.slice(page*cap,(page+1)*cap);
 const sig=JSON.stringify([items.map(x=>[x.u,x.n]),cols,rows,c.gap,c.icon,page,pages,fpArr,S.pcolor[g]]);
 if(fpSig.get(el)===sig)return;fpSig.set(el,sig);
 const card=el.closest('.w');card?.style.setProperty('--pc',S.pcolor[g]||'var(--a)');
 el.toggleAttribute('data-pages',pages>1);
 let view=el.querySelector('.fp-view');
 if(!view){el.innerHTML='<div class="fp-view"></div><div class="fp-nav"></div>';view=el.firstChild;el.lastChild.addEventListener('wheel',fpOnWheel,{passive:false})}
 const next=document.createElement('div');next.className='fp-page';
 next.style.cssText=`--cols:${cols};--gap:${c.gap}px;--ic:${c.icon}px;--rows:${pages>1?rows:Math.max(1,Math.ceil(items.length/cols))}`;
 next.innerHTML=items.map(fpTile).join('')||`<p class="fp-empty">${g?'No apps here yet. Drag one in or add it in Settings.':'Star an app to pin it here.'}</p>`;
 const old=view.querySelector('.fp-page:not(.out)');
 view.querySelectorAll('.out').forEach(x=>x.remove());
 if(dir&&old&&!fpCalm()){old.classList.add('out');view.append(next);
  const o={duration:320,easing:'cubic-bezier(.2,.8,.2,1)'};
  old.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-dir*45}%) rotateY(${dir*35}deg) scale(.9)`}],{...o,fill:'forwards'}).onfinish=()=>old.remove();
  next.animate([{opacity:0,transform:`translateX(${dir*45}%) rotateY(${-dir*35}deg) scale(.9)`},{opacity:1,transform:'none'}],o)}
 else view.replaceChildren(next);
 const btn=(a,label,text,extra='')=>`<button type="button" class="fp-btn" data-pg="${a}" aria-label="${label}" ${extra}>${text}</button>`;
 const dots=pages<2?'':pages>8?`<span class="fp-count">${page+1} / ${pages}</span>`:`<span class="fp-dots">${Array.from({length:pages},(_,i)=>`<button type="button" data-pk="${i}" aria-label="Page ${i+1}" ${i===page?'aria-current="page"':''}></button>`).join('')}</span>`;
 el.querySelector('.fp-nav').innerHTML=(pages<2?'':btn(-1,'Previous page','‹')+dots+btn(1,'Next page','›'))
  +`<button type="button" class="fp-btn fp-arr" data-arr aria-pressed="${fpArr}" title="Arrange apps">${fpArr?'Done':'Arrange'}</button>`}
const fpCalm=()=>S.still||matchMedia('(prefers-reduced-motion:reduce)').matches;
function fpMount(){document.querySelectorAll('.fp').forEach(el=>{fpCardStyle(el.closest('.w'));fpPaint(el)})}
function fpTurn(el,step,to){const{g,page,pages}=fpLayout(el);if(pages<2)return;
 const n=to??page+step;if(to===page)return;
 fpPage.set(g,n);fpPaint(el,step||Math.sign(n-page));fb('switch')}

// Move an app to a panel, before another app (or to the end of that panel).
function fpMove(u,g,before){if(u===before)return;
 const order=S.fav.filter(x=>x!==u);
 let at=before?order.indexOf(before):-1;
 if(at<0){const last=inPanel(g).map(x=>x.u).filter(x=>x!==u).pop();at=last?order.indexOf(last)+1:order.length}
 order.splice(at,0,u);S.fav=order;
 const map={...S.favGroup};g?map[u]=g:delete map[u];S.favGroup=map;save()}
// Re-render and slide every tile from its old position to its new one.
function fpApply(change){const old=new Map();document.querySelectorAll('.ft').forEach(a=>old.set(a.dataset.u,a.getBoundingClientRect()));
 change();render();
 if(fpCalm())return;
 document.querySelectorAll('.fp-page:not(.out) .ft').forEach(a=>{const o=old.get(a.dataset.u);if(!o)return;const n=a.getBoundingClientRect(),x=o.left-n.left,y=o.top-n.top;
  if(x||y)a.animate([{translate:`${x}px ${y}px`},{translate:'0 0'}],{duration:260,easing:'ease-out'})})}
function fpArrange(on){fpArr=on;document.body.classList.toggle('fp-on',on);fpMount()}
const fpFocus=u=>[...document.querySelectorAll('.ft')].find(a=>a.dataset.u===u)?.focus({preventScroll:true});

// ---- Drag and drop (mouse, pen, touch) ----
function fpLift(){const d=fpDrag;if(!d||d.on)return;d.on=true;clearTimeout(d.timer);
 if(!fpArr)fpArrange(true);
 const g=d.ghost=d.node.cloneNode(true);g.className='ft fp-ghost';g.removeAttribute('href');
 g.style.cssText=`width:${d.w}px;--ic:${d.ic}`;document.body.append(g);fb();fpTrack()}
function fpTrack(){const d=fpDrag;if(!d?.on)return;const z=S.scale/100;
 d.ghost.style.translate=`${(d.x-d.gx)/z}px ${(d.y-d.gy)/z}px`;
 document.querySelectorAll('.ft[data-u]').forEach(a=>a.classList.toggle('src',a.dataset.u===d.u&&a!==d.ghost));
 const hit=document.elementFromPoint(d.x,d.y);
 const tile=hit?.closest('.fp-page .ft'),panel=hit?.closest('.w')?.querySelector('.fp');
 document.querySelectorAll('.over').forEach(x=>x.classList.remove('over'));
 d.to=null;
 if(panel){panel.closest('.w').classList.add('over');
  if(tile&&tile.dataset.u!==d.u){tile.classList.add('over');
   // dragging forward inside a page lands after the target, otherwise before it
   const from=S.fav.indexOf(d.u),at=S.fav.indexOf(tile.dataset.u),same=favGroup(d.u)===panel.dataset.fp;
   d.to={g:panel.dataset.fp,before:same&&from<at?S.fav.filter(x=>x!==d.u)[at]||null:tile.dataset.u}}
  else if(!tile){const last=[...panel.querySelectorAll('.fp-page:not(.out) .ft')].pop()?.dataset.u,all=inPanel(panel.dataset.fp).map(x=>x.u);
   if(!all.includes(d.u)||last!==d.u)d.to={g:panel.dataset.fp,before:last?all[all.indexOf(last)+1]||null:null}}}
 // hovering a page arrow turns the page
 const arrow=hit?.closest('[data-pg]');
 if(arrow!==d.arrow){d.arrow=arrow;clearInterval(d.flip);
  if(arrow){const el=arrow.closest('.fp'),step=+arrow.dataset.pg;d.flip=setInterval(()=>{fpTurn(el,step);d.arrow=null},650)}}
 if(d.y<90)scrollBy(0,-10);else if(d.y>innerHeight-110)scrollBy(0,10)}
function fpEnd(cancel){const d=fpDrag;if(!d)return;fpDrag=null;clearTimeout(d.timer);clearInterval(d.flip);
 d.node.removeEventListener('touchmove',d.stop);
 if(!d.on)return;fpClickBlock=Date.now();
 d.ghost.remove();document.querySelectorAll('.over,.src').forEach(x=>x.classList.remove('over','src'));
 if(!cancel&&d.to){fpApply(()=>fpMove(d.u,d.to.g,d.to.before));fb('switch')}}
document.addEventListener('pointerdown',e=>{fpSwipe=null;if(e.button||!e.isPrimary||document.body.dataset.edit)return;
 const view=e.target.closest('.fp-view');if(!view)return;
 const a=e.target.closest('.ft');
 if(e.pointerType!=='mouse'&&!fpArr)fpSwipe={x:e.clientX,y:e.clientY,el:view.parentElement};
 if(!a)return;
 const r=a.getBoundingClientRect(),d=fpDrag={node:a,u:a.dataset.u,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,gx:e.clientX-r.left,gy:e.clientY-r.top,w:r.width/(S.scale/100),ic:a.closest('.fp-page').style.getPropertyValue('--ic'),on:false,to:null};
 // bound to the tile itself so it still fires if the page is redrawn mid-drag
 d.stop=ev=>{if(fpDrag===d&&(d.on||fpArr))ev.preventDefault()};a.addEventListener('touchmove',d.stop,{passive:false});
 if(!fpArr)d.timer=setTimeout(()=>{fpSwipe=null;fpLift()},420)});
document.addEventListener('pointermove',e=>{const d=fpDrag;if(!d)return;d.x=e.clientX;d.y=e.clientY;
 if(!d.on){if(Math.hypot(d.x-d.sx,d.y-d.sy)<8)return;
  if(fpArr){fpSwipe=null;fpLift()}else{fpEnd(true);return}}
 d.raf||=requestAnimationFrame(()=>{d.raf=0;if(fpDrag===d)fpTrack()})},{passive:true});
document.addEventListener('pointerup',e=>{if(fpDrag){fpDrag.x=e.clientX;fpDrag.y=e.clientY;if(fpDrag.on)fpTrack()}fpEnd();
 if(!fpSwipe)return;const{x,y,el}=fpSwipe,dx=e.clientX-x,dy=e.clientY-y;fpSwipe=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy)){fpClickBlock=Date.now();fpTurn(el,dx<0?1:-1)}});
document.addEventListener('pointercancel',()=>{fpSwipe=null;fpEnd(true)});
document.addEventListener('contextmenu',e=>{if(e.target.closest('.ft')&&(fpDrag||fpArr))e.preventDefault()});
document.addEventListener('dragstart',e=>{if(e.target.closest?.('.ft'))e.preventDefault()});
// Registered before app.js, so a drop or swipe never also launches the app.
document.addEventListener('click',e=>{const tile=e.target.closest('.ft');
 if(tile&&(fpArr||Date.now()-fpClickBlock<350)){e.preventDefault();e.stopImmediatePropagation()}},true);

// ---- Page controls: buttons, dots, wheel over the controls, keyboard ----
// Only the control strip listens to the wheel, so scrolling over apps scrolls the page as usual.
function fpOnWheel(e){const el=e.currentTarget.parentElement;
 if(!el.hasAttribute('data-pages')||e.ctrlKey)return;e.preventDefault();
 const v=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(Math.abs(v)<4||Date.now()-fpWheel<280)return;fpWheel=Date.now();fpTurn(el,v>0?1:-1)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pg],[data-pk],[data-arr]');if(!b)return;
 if('arr'in b.dataset)return fpArrange(!fpArr);
 const el=b.closest('.fp'),sel=b.dataset.pg?`[data-pg="${b.dataset.pg}"]`:`[data-pk="${b.dataset.pk}"]`;
 b.dataset.pg?fpTurn(el,+b.dataset.pg):fpTurn(el,0,+b.dataset.pk);
 el.querySelector(sel)?.focus({preventScroll:true})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fpDrag)return fpEnd(true);
 if(e.key==='Escape'&&fpArr)return fpArrange(false);
 const el=e.target.closest?.('.fp');if(!el)return;
 const a=e.target.closest('.ft'),step={ArrowLeft:-1,ArrowRight:1,ArrowUp:'up',ArrowDown:'down',PageUp:-1,PageDown:1}[e.key];if(!step)return;
 if(!a){if(typeof step==='number'){e.preventDefault();fpTurn(el,step)}return}
 if(e.key.startsWith('Page')){e.preventDefault();return fpTurn(el,step)}
 if(!fpArr&&!e.altKey)return;e.preventDefault();
 const u=a.dataset.u,{g,cols,cap,list}=fpLayout(el),i=list.findIndex(x=>x.u===u);
 if(e.shiftKey){const all=['',...favGroups()],to=all[(all.indexOf(g)+(step===-1||step==='up'?-1:1)+all.length)%all.length];
  fpApply(()=>fpMove(u,to))}
 else{const j=Math.max(0,Math.min(list.length-1,i+(step==='up'?-cols:step==='down'?cols:step)));if(j===i)return;
  const rest=list.filter(x=>x.u!==u);fpPage.set(g,Math.floor(j/cap));fpApply(()=>fpMove(u,g,rest[j]?.u))}
 fpFocus(u)});
fpWide.addEventListener('change',()=>render());
let fpResize=0;
addEventListener('resize',()=>{clearTimeout(fpResize);fpResize=setTimeout(()=>render(),150)});

// ---- Settings ----
function favEditor(){const names=favGroups(),all=favApps(),every=apps().sort((a,b)=>az(a.n,b.n));
 const panel=(g,i)=>{const c=fpCfg(g),name=fpName(g),id=fpId(g),shown=L().find(w=>w.id===id)?.on!==false;
  const num=(k,t,min,max)=>`<label>${t} <input type="number" data-fk="${k}" data-fn="${g}" min="${min}" max="${max}" value="${c[k]}"></label>`;
  return `<details data-pn="${g}"><summary>${name} (${all.filter(x=>favGroup(x.u)===g).length})</summary>
  <div class="drow">${g?`<input data-prename="${g}" value="${g}" maxlength="30" aria-label="Rename ${g}">`:`<input data-fk="title" data-fn="" value="${name}" maxlength="30" aria-label="Rename default panel">`}<input type="color" data-pcolor="${g}" value="${esc(S.pcolor[g]||S.accent)}" aria-label="Colour for ${name}">${g?`<button type="button" data-pmove="${i}:-1" aria-label="Move ${g} up">↑</button><button type="button" data-pmove="${i}:1" aria-label="Move ${g} down">↓</button><button type="button" data-pdel="${g}" aria-label="Delete ${g}">×</button>`:''}</div>
  <div class="fcfg"><label>Position <select data-fk="pos" data-fn="${g}">${Object.entries(FP_POS).map(([v,t])=>`<option value="${v}" ${c.pos===v?'selected':''}>${t}</option>`).join('')}</select></label>
  ${num('cols','Columns',2,6)}${num('rows','Rows',1,6)}${num('gap','Spacing (px)',4,28)}${num('icon','Icon size (px)',36,64)}${num('width','Width (px, 0 = automatic)',0,600)}</div>
  <p class="hint">${c.cols*c.rows} apps per page. Side positions need a window at least 1100 px wide.</p>
  <label><input type="checkbox" data-w="${id}" ${shown?'checked':''}> Show this panel on this device</label>
  ${all.filter(x=>favGroup(x.u)===g).map(x=>`<div class="drow"><span>${esc(x.n)}</span><button type="button" data-pout="${esc(x.u)}" aria-label="Remove ${esc(x.n)} from ${name}">${g?'Remove':'Unstar'}</button></div>`).join('')}
  <select data-pin="${g}" aria-label="Add an app to ${name}"><option value="">Add an app…</option>${every.filter(a=>!(S.fav.includes(a.u)&&favGroup(a.u)===g)).map(a=>`<option value="${esc(a.u)}">${esc(a.n)}</option>`).join('')}</select></details>`};
 return `<div id="favBox"><p>Favorite panels</p><div class="drow"><input id="pNew" list="pIdeas" maxlength="30" placeholder="New panel name" aria-label="New panel name"><datalist id="pIdeas"><option value="Entertainment"><option value="AI Tools"><option value="Productivity"></datalist><button type="button" data-padd>Create</button></div>
 ${panel('',-1)}${names.map(panel).join('')}</div>`}
function renamePanel(from,to){to=cleanG(to);if(!to||to===from||favGroups().includes(to))return;
 S.panels=S.panels.map(x=>x===from?to:x);for(const u in S.favGroup)if(S.favGroup[u]===from)S.favGroup[u]=to;
 for(const o of[S.pcolor,S.favCfg])if(o[from]!==undefined){o[to]=o[from];delete o[from]}
 fpPage.set(to,fpPage.get(from)||0);fpPage.delete(from);
 for(const st of S.stacks)if(st)st.forEach((id,i)=>{if(id==='fav:'+from)st[i]='fav:'+to});for(const k of['d','m'])for(const w of S[k])if(w.id==='fav:'+from)w.id='fav:'+to}
document.addEventListener('click',e=>{const t=e.target,d=t.dataset;
 if('panels'in d){stab='Apps';settings();return $('#favBox').scrollIntoView()}
 if('padd'in d){const n=cleanG($('#pNew').value);if(!n||favGroups().includes(n))return;S.panels.push(n)}
 else if(d.pmove){const[i,m]=d.pmove.split(':').map(Number),p=S.panels;if(p[i+m]===undefined)return;[p[i],p[i+m]]=[p[i+m],p[i]];
  // keep the dashboard order in step with the settings order
  for(const k of['d','m']){const a=S[k].findIndex(w=>w.id===fpId(p[i])),b=S[k].findIndex(w=>w.id===fpId(p[i+m]));if(a>=0&&b>=0)[S[k][a],S[k][b]]=[S[k][b],S[k][a]]}}
 else if(d.pdel){if(!confirm(`Delete the panel "${d.pdel}"? Its apps move to ${fpName('')}.`))return;S.panels=S.panels.filter(x=>x!==d.pdel);delete S.pcolor[d.pdel];delete S.favCfg[d.pdel];for(const u in S.favGroup)if(S.favGroup[u]===d.pdel)delete S.favGroup[u]}
 else if(d.pout){if(S.favGroup[d.pout])delete S.favGroup[d.pout];else S.fav=S.fav.filter(x=>x!==d.pout)}
 else return;
 redraw()});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(d.prename)renamePanel(d.prename,t.value);else if(d.pcolor!==undefined)S.pcolor[d.pcolor]=t.value;
 else if(d.fk)fpSet(d.fn,d.fk,d.fk==='pos'?t.value:d.fk==='title'?cleanG(t.value):+t.value);
 else if(d.pin!==undefined&&t.value){fpMove(t.value,d.pin)}
 else return;redraw()});