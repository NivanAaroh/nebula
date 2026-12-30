// Cloud sync. Tasks and notes are merged item by item; other settings follow the newest change.
// sorted keys, because the database does not keep key order
const canon=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort()):x);
// three-way choice: keep whichever side changed since the last sync; if both did, the newer device wins
const pick=(b,l,r,localNewer)=>canon(l)===canon(b)?r:canon(r)===canon(b)?l:localNewer?l??r:r??l;
function mergeList(base=[],local=[],remote=[],localNewer){
 const map=l=>new Map(l.map(x=>[x.id,x])),B=map(base),L=map(local),R=map(remote);
 return[...new Set([...L.keys(),...R.keys()])].map(id=>pick(B.get(id),L.get(id),R.get(id),localNewer)).filter(Boolean)}
if(typeof module!=='undefined')module.exports={mergeList,pick,canon};

if(typeof window!=='undefined')(async()=>{const c=window.NEBULA||{};
window.auth=()=>alert('Cloud sync is not set up. See README.md.');
if(!c.url||!c.key)return;
try{const{createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
const db=createClient(c.url,c.key),{data:{session}}=await db.auth.getSession(),u=session?.user;
window.auth=async()=>{if(u){await db.auth.signOut();localStorage.removeItem('neb_uid');localStorage.removeItem('neb_base');location.reload()}else await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin}})};
if(!u)return;
const run=async()=>{const{data,error}=await db.from('nebula').select('data').maybeSingle();if(error)return console.warn(error.message);
 const remote=data?.data,first=localStorage.neb_uid!==u.id;let base={};
 if(!first)try{base=JSON.parse(localStorage.neb_base||'{}')}catch{}
 if(remote){const newer=!first&&S.t>remote.t,next={...(newer?remote:S),...(newer?S:remote)};
  next.tasks=mergeList(base.tasks,S.tasks,remote.tasks,newer);
  next.noteList=mergeList(base.noteList,S.noteList,remote.noteList,newer);
  next.noteVault=pick(base.noteVault,S.noteVault,remote.noteVault,newer)||{};
  next.t=Math.max(S.t||0,remote.t||0);
  if(canon(next)!==canon(S)){Object.assign(S,next);localStorage.neb=JSON.stringify(S);render();weather()}}
 const sent=structuredClone(S);
 if(!remote||canon(sent)!==canon(remote)){const r=await db.from('nebula').upsert({user_id:u.id,data:sent});if(r.error)return console.warn(r.error.message)}
 localStorage.neb_uid=u.id;
 localStorage.neb_base=JSON.stringify({tasks:sent.tasks,noteList:sent.noteList,noteVault:sent.noteVault})};
let chain=Promise.resolve(),h;
const sync=()=>chain=chain.then(run).catch(e=>console.warn('Sync failed',e));
await sync();
window.push=()=>{clearTimeout(h);h=setTimeout(sync,1000)};
addEventListener('focus',sync);addEventListener('online',sync);
}catch(e){console.warn('Sync unavailable',e)}})();