// Storage card for phones and tablets. Every figure comes from a browser API; nothing is guessed.
(()=>{if(OS==='desktop')return;
W.storage='Storage';ICO.storage='M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.1M8 16.5h.1';
const size=b=>b<1024?b+' B':b<1048576?(b/1024).toFixed(1)+' KB':b<1073741824?(b/1048576).toFixed(1)+' MB':(b/1073741824).toFixed(1)+' GB';
const bytes=t=>new Blob([t]).size;
let html='<p>Reading storage…</p>';
const row=(k,v,c)=>`<li><span>${c?`<i style="background:${c}"></i>`:''}${k}</span><b>${v}</b></li>`;
function native(){let d;try{d=JSON.parse(NebulaNative.storage())}catch{html='<p>Could not read phone storage.</p>';return render()}
 const used=d.total-d.free,parts=[['Apps and app data',d.apps,'#8fb8ff'],['Photos',d.photos,'#35c27a'],['Videos',d.videos,'#f0a83c'],['Audio',d.audio,'#c58cff'],['Documents and downloads',d.documents,'#ff8fb0']].filter(p=>p[1]>=0);
 const rest=Math.max(0,used-parts.reduce((a,p)=>a+p[1],0));parts.push(['System and other',rest,'#8a90b0']);
 html=`<p class="st-total">${size(d.free)} free</p><div>${size(used)} used of ${size(d.total)}</div>
 <div class="st-bar" role="img" aria-label="${Math.round(used/d.total*100)}% used">${parts.map(p=>`<i style="width:${p[1]/d.total*100}%;background:${p[2]}"></i>`).join('')}</div>
 <ul class="st-list">${parts.map(p=>row(p[0],size(p[1]),p[2])).join('')}</ul>
 <div class="fx-row"><button type="button" data-st="refresh">Refresh</button>${d.media?'':'<button type="button" data-st="media">Allow media sizes</button>'}${d.apps<0?'<button type="button" data-st="usage">Allow app sizes</button>':''}</div>
 <p class="hint">Categories without permission, or hidden by this Android version, are counted under System and other.</p>`;render()}
async function measure(){if(window.NebulaNative)return native();let est={},cache=null,local=null,kept=null;
 try{est=await navigator.storage.estimate()}catch{}
 try{kept=await navigator.storage.persisted()}catch{}
 try{local=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);local+=bytes(k)+bytes(localStorage.getItem(k))}}catch{local=null}
 try{cache=0;for(const name of await caches.keys()){const c=await caches.open(name);for(const req of await c.keys()){const r=await c.match(req);if(r)cache+=(await r.blob()).size}}}catch{cache=null}
 const idb=est.usageDetails?.indexedDB;
 const parts=[['Offline app files',cache,'#8fb8ff'],['Settings, notes and wallpaper',local,'#35c27a'],['Databases',idb,'#f0a83c']].filter(p=>p[1]!=null);
 const total=parts.reduce((a,p)=>a+p[1],0),ios=OS==='ios';
 html=`<p class="st-total">${size(total)}</p><div>used by Nebula on this device (measured)</div>
 <div class="st-bar" role="img" aria-label="${parts.map(p=>p[0]+' '+size(p[1])).join(', ')}">${parts.map(p=>`<i style="width:${total?p[1]/total*100:0}%;background:${p[2]}"></i>`).join('')}</div>
 <ul class="st-list">${parts.map(p=>`<li><span><i style="background:${p[2]}"></i>${p[0]}</span><b>${size(p[1])}</b></li>`).join('')}
 ${est.usage!=null?`<li><span>Browser's own estimate for this site</span><b>${size(est.usage)}</b></li>`:''}
 ${est.quota?`<li><span>Most the browser would let this site store</span><b>${size(est.quota)}</b></li>`:''}
 ${kept!=null?`<li><span>Protected from automatic clearing</span><b>${kept?'Yes':'No'}</b></li>`:''}</ul>
 <div class="fx-row"><button type="button" data-st="refresh">Refresh</button>${kept===false&&navigator.storage.persist?'<button type="button" data-st="keep">Protect my data</button>':''}</div>
 <div class="st-na"><b>Phone storage: not available to web apps</b>
 <p>${ios?'iOS':'Android'} does not let a browser or installed web app read total capacity, free or used space, other apps' usage, or categories such as photos, videos and documents. The browser limit above is not your phone's free space.</p>
 <p>On Android, the Nebula 2.0 app shows these readings here.</p>
 <p>To see them, open ${ios?'Settings → General → iPhone (or iPad) Storage':'your phone\'s Settings → Storage (on some phones under Device care or Battery and device care)'}.</p></div>`;
 render()}
body.storage=()=>html;
document.addEventListener('click',async e=>{const a=e.target.dataset?.st;if(!a)return;
 if(a==='media')return NebulaNative.askMedia();if(a==='usage')return NebulaNative.askUsage();
 if(a==='keep'){const ok=await navigator.storage.persist().catch(()=>false);if(!ok)alert('The browser declined. Installing Nebula to the home screen usually helps.')}
 measure()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)measure()});
window.addEventListener('nebula-storage',measure);
render();measure()})();