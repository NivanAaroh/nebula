(()=>{const id=window.NEBULA?.googleClientId,T='https://tasks.googleapis.com/tasks/v1/lists/@default/tasks';
let tk={};try{tk=JSON.parse(sessionStorage.gtk2||'{}')}catch{}
let tasks=[],events=[],msg='',client;
const C='https://www.googleapis.com/calendar/v3/calendars/primary/events';
const ok=()=>tk.exp>Date.now(),day=()=>new Date().toLocaleDateString('en-CA');
window.gview=()=>{if(!id)return 'Add googleClientId to config.js to connect Google.';
 if(!ok())return `<button id="gcon">Connect Google</button><p>${msg}</p>`;
 return `<b>Meetings and events</b><ul>${events.map(e=>`<li>${e.start.dateTime?new Date(e.start.dateTime).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'All day'} ${esc(e.summary||'Untitled')}</li>`).join('')||'<li>None today.</li>'}</ul><b>Tasks due today</b><ul>${tasks.map(t=>`<li><input type="checkbox" data-g="${esc(t.id)}" aria-label="Complete"><span>${esc(t.title)}</span></li>`).join('')||'<li>None due today.</li>'}</ul><button id="gref">Refresh</button><p>${msg}</p>`};
async function api(url,opt={}){const r=await fetch(url,{...opt,headers:{Authorization:'Bearer '+tk.v,'Content-Type':'application/json'}});
 if(r.status===401){tk={};sessionStorage.removeItem('gtk2')}if(!r.ok)throw Error('Google request failed ('+r.status+')');return r.json()}
async function load(){if(!ok())return render();try{const a=new Date();a.setHours(0,0,0,0);const b=new Date(a);b.setDate(b.getDate()+1);
 const[t,e]=await Promise.all([api(T+'?showCompleted=false&maxResults=100'),api('https://www.googleapis.com/calendar/v3/calendars/primary/events?singleEvents=true&orderBy=startTime&timeMin='+a.toISOString()+'&timeMax='+b.toISOString())]);
 tasks=(t.items||[]).filter(x=>x.due?.slice(0,10)===day());events=e.items||[];msg=''}catch(x){msg=esc(x.message)}render()}
function connect(){if(!window.google)return alert('Google sign-in is still loading or blocked. Try again.');
 client??=google.accounts.oauth2.initTokenClient({client_id:id,scope:'https://www.googleapis.com/auth/tasks https://www.googleapis.com/auth/calendar.events',
  callback:r=>{if(!r.access_token)return;tk={v:r.access_token,exp:Date.now()+(r.expires_in-60)*1000};sessionStorage.gtk2=JSON.stringify(tk);localStorage.gcon=1;sync()}});
 client.requestAccessToken(localStorage.gcon?{prompt:''}:{})}
document.addEventListener('click',e=>{if(e.target.id==='gcon')connect();if(e.target.id==='gref')load()});
document.addEventListener('change',async e=>{const g=e.target.dataset.g;if(!g)return;try{await api(T+'/'+encodeURIComponent(g),{method:'PATCH',body:'{"status":"completed"}'})}catch(x){alert(x.message)}load()});
let busy=false;
async function sync(){if(busy||!ok())return;busy=true;
 try{let t;while(t=S.tasks.find(x=>x.q)){const d=t.due||day(),n=new Date(d+'T00:00:00Z');n.setUTCDate(n.getUTCDate()+1);const id=t.id;
  const mark=k=>{const x=S.tasks.find(y=>y.id===id);if(x){x[k]=true;x.q=!(x.gt&&x.gc);save()}};
  if(!t.gt){await api(T,{method:'POST',body:JSON.stringify({title:t.x,due:d+'T00:00:00.000Z'})});mark('gt')}
  if(!t.gc){await api(C,{method:'POST',body:JSON.stringify({summary:t.x,start:{date:d},end:{date:n.toISOString().slice(0,10)}})});mark('gc')}}
  msg=''}catch(x){alert('Not synced to Google yet. '+x.message)}
 busy=false;load()}
window.gsync=()=>{if(ok())sync();else if(id&&localStorage.gcon)connect();else alert('Saved on this device. It will sync when you connect Google.')};
render();ok()?sync():load()})();