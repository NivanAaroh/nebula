var sky={k:'clear',day:new Date().getHours()>5&&new Date().getHours()<19};
const QA=['Start with the smallest step','Begin before you feel ready','Give one task your full attention','Ask the question you have been avoiding','Protect the first hour of your day','Finish something small today','Write the plan in plain words','Choose progress over polish','Learn one thing slowly and well','Check the basics before the clever fix','Keep one promise to yourself','Take a short walk when stuck','Say no to one distraction','Review yesterday without blame','Practise the part you find hard','Make the next action obvious','Rest before your patience runs out','Share your work while it is rough','Thank someone who helped you'];
const QB=['Momentum will follow.','Clarity often arrives midway.','Small gains add up.','Your later self will thank you.','Confidence is built this way.','The rest can wait its turn.','Good work grows from steady habits.','You can improve it tomorrow.','Calm effort travels far.','That is how skill compounds.','The hard part gets lighter.','One honest attempt teaches plenty.','Focus is a choice you can repeat.','Patience is part of the method.','It counts, even if nobody sees it.','A clear mind notices more.','Done well once, it gets easier.','Direction matters more than speed.','Curiosity will carry you further.','Let today be enough.'];
function quote(n){const e=document.querySelector('#quote')||Object.assign(document.createElement('p'),{id:'quote'});if(!e.isConnected)document.querySelector('header').after(e);
 const day=(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(n.getFullYear(),0,1))/864e5,i=(day*143)%380,t=`${QA[i%19]}. ${QB[i%20]}`;if(e.textContent!==t)e.textContent=t}
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const safe=u=>/^https?:\/\//i.test(u)?u:'https://'+u;
const open_=u=>S.newTab&&navigator.userActivation?.isActive!==false?void window.open(safe(u),'_blank','noopener'):location.assign(safe(u));
const P=`g|Google|https://www.google.com/search?q=%s
yt|YouTube|https://www.youtube.com/results?search_query=%s
gh|GitHub|https://github.com/search?q=%s
ai|ChatGPT|https://chatgpt.com/?q=%s
gem|Gemini|https://gemini.google.com/app
cla|Claude|https://claude.ai/new?q=%s
p|Perplexity|https://www.perplexity.ai/search?q=%s
news|News|https://news.google.com/search?q=%s
sp|Spotify|https://open.spotify.com/search/%s
in|LinkedIn|https://www.linkedin.com/search/results/all/?keywords=%s
drive|Drive|https://drive.google.com/drive/search?q=%s
maps|Maps|https://www.google.com/maps/search/%s
gmail|Gmail|https://mail.google.com/mail/u/0/#search/%s
cal|Calendar|https://calendar.google.com/calendar/u/0/r/search?q=%s`;
const A=Object.entries({AI:'ChatGPT=chatgpt.com,Claude=claude.ai,Gemini=gemini.google.com,Perplexity=perplexity.ai',Development:'GitHub=github.com,Stack Overflow=stackoverflow.com,LeetCode=leetcode.com',Google:'Gmail=mail.google.com,Drive=drive.google.com,Docs=docs.google.com,Sheets=sheets.google.com,Calendar=calendar.google.com,Meet=meet.google.com,Maps=maps.google.com',Social:'WhatsApp=web.whatsapp.com,LinkedIn=linkedin.com,YouTube=youtube.com',Career:'Naukri=naukri.com',Learning:'NPTEL=nptel.ac.in'}).flatMap(([c,l])=>l.split(',').map(x=>c+'|'+x.replace('=','|https://'))).join('\n');
const W={clock:'Date and time',weather:'Weather',tasks:'Tasks',notes:'Notes',focus:'Focus timer',links:'Favorites',system:'System',google:'Google today'};
const ICO={'clock': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2', 'weather': 'M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 11a3.5 3.5 0 0 1-.5 7z', 'tasks': 'M9 11l3 3 8-8M20 12v7H4V5h11', 'notes': 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3', 'focus': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8', 'comm': 'M4 5h16v11H8l-4 4z', 'links': 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z', 'system': 'M3 5h18v11H3zM8 20h8M12 16v4', 'google': 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4'};
const layout=()=>Object.keys(W).map(id=>({id,s:['clock','tasks','notes'].includes(id)?2:1,on:true}));
const DEF={t:0,apps:A,providers:P,def:'g',history:[],keep:true,fav:[],contacts:'',chat:'wa',name:'',fx:'auto',browser:'',dock:['call','sms','chat'],dockPos:'',cc:'91',tasks:[],notes:'',city:'',work:25,brk:5,theme:'',accent:'#8fb8ff',op:8,blur:16,radius:18,gap:16,scale:100,bg:'',still:false,h12:true,navtop:false,key:'k',newTab:true,launcher:false,favSplit:[],favGroup:{},panels:[],pcolor:{},favStack:true,favAt:'',stacks:[],swipe:true,favCfg:{},noteVault:{},noteList:[],noteAt:'',notesReady:false,noteSwipe:true,noteCfg:{},haptic:true,sound:false,d:layout(),m:layout()};
let S=structuredClone(DEF);try{Object.assign(S,JSON.parse(localStorage.neb||'{}'))}catch{}
if(!S.v){S.apps=S.apps.split('\n').filter(l=>!/\/\/(gitlab\.com|developer\.mozilla|indeed\.com|khanacademy|coursera|news\.google|news\.ycombinator|netflix|fast\.com)/.test(l)).join('\n');
 if(!S.apps.includes('web.whatsapp.com'))S.apps+='\nSocial|WhatsApp|https://web.whatsapp.com';
 for(const l of P.split('\n'))if(!S.providers.split('\n').some(x=>x.split('|')[0]===l.split('|')[0]))S.providers+='\n'+l;
 delete S.recent;S.v=2}
const people=()=>S.contacts.split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(c=>c[0]&&c[1]);
function contact(mode,who,text=''){const c=people().find(p=>p[0].toLowerCase()===who.trim().toLowerCase());
 let n=(c?c[1]:who).replace(/[^\d+]/g,'');if(n.replace('+','').length<3)return alert('Enter a phone number or a saved contact name.');
 if(n.length===10&&!n.startsWith('+'))n='+'+S.cc+n;
 const t=encodeURIComponent(text);
 if(mode==='wa')return open_('https://wa.me/'+n.replace('+','')+(t?'?text='+t:''));
 location.assign(mode==='call'?'tel:'+n:'sms:'+n+(t?'?body='+t:''))}
function quick(v){const m=v.match(/^(wa|sms|call)\s+(.+)$/i);if(!m)return false;const rest=m[2];
 const c=people().sort((a,b)=>b[0].length-a[0].length).find(p=>(rest.toLowerCase()+' ').startsWith(p[0].toLowerCase()+' '));
 const who=c?c[0]:rest.match(/^\+?[\d()-]{5,}/)?.[0];if(!who)return false;
 contact(m[1].toLowerCase(),who,rest.slice(who.length).trim());return true}
const OK='<button type="button" class="ok" aria-label="Apply">✓</button>';
function wall(){let w=$('#wall');if(!w){w=document.createElement('div');w.id='wall';document.body.prepend(w)}
 let u=S.bg;try{u=u||localStorage.neb_wall}catch{}w.style.backgroundImage=u?`url(${JSON.stringify(u)})`:''}
const L=()=>S[innerWidth<=650?'m':'d'];
let saveT=0;
function flush(){if(!saveT)return;clearTimeout(saveT);saveT=0;try{localStorage.neb=JSON.stringify(S);window.saveFailed=false}catch{window.saveFailed=true}window.push?.()}
function save(){S.t=Date.now();clearTimeout(saveT);saveT=setTimeout(flush,250)}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
// device tier: weaker devices get lighter effects
const LITE=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4||!!navigator.connection?.saveData||matchMedia('(pointer:coarse)').matches;
const rows=t=>t.split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(r=>r.length>2&&r[2]);
const stored=()=>rows(S.apps).map(([c,n,u,p])=>({c,n,u,p}));
// Inside the Android app the list is what is installed on the phone, never the built-in catalogue
const APP='https://app.local/';let DEVICE=null;
function deviceApps(){if(!DEVICE)try{DEVICE=JSON.parse(NebulaNative.apps()).map(a=>({c:a.c,n:a.n,u:APP+a.p,p:a.p}))}catch{DEVICE=[]}return DEVICE}
const apps=()=>window.NebulaNative?.apps?deviceApps():stored();
addEventListener('nebula-storage',()=>{if(!window.NebulaNative?.apps)return;const old=JSON.stringify(DEVICE);DEVICE=null;if(JSON.stringify(deviceApps())!==old)render()});
const OS=/Android/i.test(navigator.userAgent)?'android':/iPhone|iPad|iPod/i.test(navigator.userAgent)||/Mac/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1?'ios':'desktop';
const CATALOG={
Social:'WhatsApp,web.whatsapp.com,com.whatsapp,whatsapp://app;Instagram,instagram.com,com.instagram.android,instagram://app;Facebook,facebook.com,com.facebook.katana,fb://;X,x.com,com.twitter.android,twitter://;Telegram,web.telegram.org,org.telegram.messenger,tg://resolve;Snapchat,snapchat.com,com.snapchat.android,snapchat://;LinkedIn,linkedin.com,com.linkedin.android,linkedin://;Reddit,reddit.com,com.reddit.frontpage,reddit://;Discord,discord.com,com.discord,discord://;Pinterest,pinterest.com,com.pinterest;Signal,signal.org,org.thoughtcrime.securesms;Threads,threads.net;Quora,quora.com;Medium,medium.com;Twitch,twitch.tv;Messenger,messenger.com,com.facebook.orca;WeChat,wechat.com,com.tencent.mm;LINE,line.me,jp.naver.line.android;Viber,viber.com,com.viber.voip;Tumblr,tumblr.com;Bluesky,bsky.app,xyz.blueskyweb.app;ShareChat,sharechat.com',
AI:'ChatGPT,chatgpt.com,com.openai.chatgpt;Claude,claude.ai,com.anthropic.claude;Gemini,gemini.google.com,@apps.bard;Perplexity,perplexity.ai,ai.perplexity.app.android;Copilot,copilot.microsoft.com,com.microsoft.copilot;DeepSeek,chat.deepseek.com;Grok,grok.com;Mistral,chat.mistral.ai;Hugging Face,huggingface.co;Midjourney,midjourney.com;NotebookLM,notebooklm.google.com;Poe,poe.com;ElevenLabs,elevenlabs.io;Suno,suno.com;v0,v0.app',
Google:'Gmail,mail.google.com,@gm,googlegmail://;Drive,drive.google.com,@apps.docs,googledrive://;Docs,docs.google.com,@apps.docs.editors.docs;Sheets,sheets.google.com,@apps.docs.editors.sheets;Calendar,calendar.google.com,@calendar;Meet,meet.google.com,@apps.tachyon;Maps,maps.google.com,@apps.maps,comgooglemaps://;Photos,photos.google.com,@apps.photos;Google Chat,chat.google.com,@apps.dynamite;Messages,messages.google.com,@apps.messaging,sms:;Keep,keep.google.com,@keep;Translate,translate.google.com,@apps.translate;Google,google.com,@googlequicksearchbox;Play Store,play.google.com,com.android.vending',
Entertainment:'YouTube,youtube.com,@youtube,youtube://;YouTube Music,music.youtube.com,@apps.youtube.music;Spotify,open.spotify.com,com.spotify.music,spotify://;Netflix,netflix.com,com.netflix.mediaclient;Prime Video,primevideo.com,com.amazon.avod.thirdpartyclient;JioHotstar,hotstar.com,in.startv.hotstar;SonyLIV,sonyliv.com;ZEE5,zee5.com;Disney+,disneyplus.com;JioSaavn,jiosaavn.com;Gaana,gaana.com;Apple Music,music.apple.com;SoundCloud,soundcloud.com;Audible,audible.in;Kindle,read.amazon.com;Steam,store.steampowered.com;BookMyShow,in.bookmyshow.com;Viki,viki.com,com.viki.android;iQIYI,iq.com,com.iqiyi.i18n;Webtoon,webtoons.com,com.naver.linewebtoon',
Shopping:'Amazon,amazon.in,in.amazon.mShop.android.shopping;Flipkart,flipkart.com,com.flipkart.android;Myntra,myntra.com,com.myntra.android;Meesho,meesho.com,com.meesho.supply;Ajio,ajio.com;Nykaa,nykaa.com;Snapdeal,snapdeal.com;eBay,ebay.com;AliExpress,aliexpress.com;Tata CLiQ,tatacliq.com;OLX,olx.in;Blinkit,blinkit.com;Zepto,zeptonow.com;BigBasket,bigbasket.com;IKEA,ikea.com;JioMart,jiomart.com,com.jpl.jiomart',
Payments:'Google Pay,pay.google.com,@apps.nbu.paisa.user;PhonePe,phonepe.com,com.phonepe.app;Samsung Wallet (Pay),samsung.com,com.samsung.android.spay;Google Wallet,wallet.google.com,@apps.walletnfcrel;BHIM,bhimupi.org.in,in.org.npci.upiapp;CRED,cred.club,com.dreamplug.androidapp;PayPal,paypal.com,com.paypal.android.p2pmobile;MobiKwik,mobikwik.com,com.mobikwik_new;Freecharge,freecharge.in,com.freecharge.android;Paytm,paytm.com,net.one97.paytm;Groww,groww.in;Zerodha Kite,kite.zerodha.com;Upstox,upstox.com;Wise,wise.com',
'Food and travel':'Swiggy,swiggy.com,in.swiggy.android;Zomato,zomato.com,com.application.zomato;Uber,uber.com,com.ubercab;Ola,olacabs.com,com.olacabs.customer;IRCTC,irctc.co.in,cris.org.in.prs.ima;Domino’s,dominos.co.in;McDonald’s,mcdonalds.com;Rapido,rapido.bike;MakeMyTrip,makemytrip.com;Goibibo,goibibo.com;redBus,redbus.in;ixigo,ixigo.com;Booking.com,booking.com;Airbnb,airbnb.com;Agoda,agoda.com;Skyscanner,skyscanner.co.in',
Work:'Outlook,outlook.live.com,com.microsoft.office.outlook;Teams,teams.microsoft.com,com.microsoft.teams;Zoom,zoom.us,us.zoom.videomeetings;Slack,slack.com;Notion,notion.so;Trello,trello.com;Jira,atlassian.com;Asana,asana.com;Figma,figma.com;Canva,canva.com;Dropbox,dropbox.com;OneDrive,onedrive.live.com;Slides,slides.google.com;Forms,forms.google.com;monday.com,monday.com;ClickUp,clickup.com;Miro,miro.com;Evernote,evernote.com;Todoist,todoist.com;Webex,webex.com;Calendly,calendly.com;Airtable,airtable.com;Excel,excel.cloud.microsoft,com.microsoft.office.excel;Word,word.cloud.microsoft,com.microsoft.office.word',
Development:'GitHub,github.com,com.github.android;GitLab,gitlab.com;Stack Overflow,stackoverflow.com;LeetCode,leetcode.com;HackerRank,hackerrank.com;Vercel,vercel.com;Netlify,netlify.com;Supabase,supabase.com;Firebase,console.firebase.google.com;Google Cloud,console.cloud.google.com;AWS,aws.amazon.com;Azure,portal.azure.com;Databricks,databricks.com;Snowflake,snowflake.com;Kaggle,kaggle.com;Colab,colab.research.google.com;Docker Hub,hub.docker.com;npm,npmjs.com;PyPI,pypi.org;MDN,developer.mozilla.org;Postman,postman.com;Replit,replit.com;CodePen,codepen.io;Bitbucket,bitbucket.org;Render,render.com;Railway,railway.app;DigitalOcean,digitalocean.com;Cloudflare,dash.cloudflare.com;Heroku,heroku.com;CodeSandbox,codesandbox.io;StackBlitz,stackblitz.com',
Career:'Naukri,naukri.com,naukriApp.appModules.login;Indeed,indeed.com,com.indeed.android.jobsearch;Glassdoor,glassdoor.co.in;Internshala,internshala.com;Foundit,foundit.in;Wellfound,wellfound.com;Unstop,unstop.com',
Education:'Coursera,coursera.org,org.coursera.android;Khan Academy,khanacademy.org,org.khanacademy.android;Duolingo,duolingo.com,com.duolingo;NPTEL,nptel.ac.in;Udemy,udemy.com;edX,edx.org;Udacity,udacity.com;DataCamp,datacamp.com;GeeksforGeeks,geeksforgeeks.org;W3Schools,w3schools.com;SWAYAM,swayam.gov.in;Unacademy,unacademy.com;Skillshare,skillshare.com;Codecademy,codecademy.com;freeCodeCamp,freecodecamp.org;Brilliant,brilliant.org;Physics Wallah,pw.live;Wikipedia,wikipedia.org',
News:'Google News,news.google.com;Hacker News,news.ycombinator.com;BBC,bbc.com;The Hindu,thehindu.com;NDTV,ndtv.com;Times of India,timesofindia.indiatimes.com;Reuters,reuters.com;CNN,cnn.com;Indian Express,indianexpress.com;Hindustan Times,hindustantimes.com',
Utilities:'Speed Test,fast.com;WeTransfer,wetransfer.com;Google Earth,earth.google.com;Google One,one.google.com;DigiLocker,digilocker.gov.in;UMANG,web.umang.gov.in;Weather.com,weather.com'};
const KNOWN=Object.entries(CATALOG).flatMap(([c,l])=>l.split(';').map(x=>{const[n,h,p,i]=x.split(',');return{c,n,h,p:p?.replace('@','com.google.android.'),i,u:'https://'+h}}));
const host=u=>safe(u).split('/')[2].toLowerCase().replace(/^www\./,'');
const known=u=>KNOWN.find(a=>a.h===host(u));
const classify=(n,u)=>known(u)?.c||[['Education',/learn|course|academy|\.edu|\.ac\./],['Shopping',/shop|store|mart|kart/],['Payments',/bank|pay|wallet/],['News',/news|times/],['Entertainment',/tv|music|video|game|stream/],['Development',/git|dev|code|api/],['Career',/job|career/]].find(([,r])=>r.test((n+' '+host(u)).toLowerCase()))?.[0]||'Other';
const intent=(q,back)=>`intent://open?${q}#Intent;scheme=nebula;package=app.nebula;S.browser_fallback_url=${encodeURIComponent(back)};end`;
function launch(u){(S.used??={})[u]={n:(S.used[u]?.n||0)+1,t:Date.now()};save();
 const k=known(u),a=apps().find(x=>x.u===u),url=safe(u);
 if(window.NebulaNative)return NebulaNative.launch(url,a?.n||k?.n||'',a?.p||k?.p||'');
 if(OS==='android'&&S.launcher)return location.assign(intent(new URLSearchParams({u:url,n:a?.n||k?.n||'',p:a?.p||k?.p||''}),url));
 if(k?.i&&OS==='ios')return location.assign(k.i);
 open_(u)}
// app launching through the Android app was off by default, so installed apps opened as websites
if(OS==='android'&&!S.launcherSet){S.launcher=true;S.launcherSet=true}
if(S.v<3){S.apps=S.apps.replace(/^Learning\|/gm,'Education|');
 const have=new Set(stored().map(a=>host(a.u)));
 S.apps+=KNOWN.filter(a=>!have.has(a.h)).map(a=>`\n${a.c}|${a.n}|${a.u}`).join('');S.v=3}
if(S.v<4){const have=new Set(stored().map(a=>host(a.u)));
 S.apps+=KNOWN.filter(a=>a.c==='Payments'&&!have.has(a.h)).map(a=>`\n${a.c}|${a.n}|${a.u}`).join('');S.v=4}
if(S.v<5){const have=new Set(stored().map(a=>host(a.u))),add='google.com play.google.com viki.com iq.com webtoons.com jiomart.com excel.cloud.microsoft word.cloud.microsoft'.split(' ');
 S.apps+=KNOWN.filter(a=>add.includes(a.h)&&!have.has(a.h)).map(a=>`\n${a.c}|${a.n}|${a.u}`).join('');S.v=5}
let appq='';
const az=(a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'});
function appEditor(){if(window.NebulaNative?.apps)return `<div id="appBox"><p>Apps are the ones installed on this phone. Add them to Favorites above or with ☆ in the Apps menu.</p></div>`;
 const have=new Set(apps().map(a=>host(a.u)));
 const list=[...KNOWN,...apps().filter(a=>!known(a.u)).map(a=>({...a,own:true}))].sort((a,b)=>az(a.n,b.n));
 return `<div id="appBox"><p>Apps (${list.length}, A to Z)</p><input type="search" id="appQ" value="${esc(appq)}" placeholder="Search apps or categories" aria-label="Search apps">
 <div class="applist">${list.map(a=>`<div class="arow" data-find="${esc((a.n+' '+a.c).toLowerCase())}" ${(a.n+' '+a.c).toLowerCase().includes(appq)?'':'hidden'}>${logo(a)}<span>${esc(a.n)}<small>${esc(a.c)}</small></span>${a.own?`<button data-appx="${esc(a.u)}" aria-label="Remove ${esc(a.n)}">×</button>`:`<input type="checkbox" data-app="${a.h}" aria-label="${esc(a.n)}" ${have.has(a.h)?'checked':''}>`}</div>`).join('')}</div>
 <details><summary>Add another app</summary><input id="appN" placeholder="Name" aria-label="Name"> <input id="appU" placeholder="Web address" aria-label="Web address"> <input id="appP" placeholder="Android package (optional)" aria-label="Android package"> <button id="appAdd">Add</button></details></div>`}
document.addEventListener('input',e=>{if(e.target.id!=='appQ')return;appq=e.target.value.trim().toLowerCase();for(const r of document.querySelectorAll('.arow[data-find]'))r.hidden=!r.dataset.find.includes(appq)});
function redraw(){const d=$('#set'),y=d.scrollTop,ly=d.querySelector('.applist')?.scrollTop||0,o=[...d.querySelectorAll('details')].map(x=>x.open);save();render();settings();d.querySelectorAll('details').forEach((x,i)=>x.open=o[i]);d.scrollTop=y;const l=d.querySelector('.applist');if(l)l.scrollTop=ly}
function dropApps(test){const gone=apps().filter(test).map(a=>a.u);S.apps=S.apps.split('\n').filter(l=>!gone.includes(l.split('|')[2]?.trim())).join('\n');S.dock=S.dock.filter(x=>!gone.includes(x))}
const addApp=(c,n,u,p)=>S.apps+=`\n${c}|${n}|${u}${p?'|'+p:''}`;
document.addEventListener('change',e=>{const h=e.target.dataset.app;if(!h)return;const a=KNOWN.find(x=>x.h===h);
 if(e.target.checked)addApp(a.c,a.n,a.u);else dropApps(x=>host(x.u)===h);redraw()});
document.addEventListener('click',e=>{const x=e.target.dataset.appx;
 if(x){dropApps(a=>a.u===x);return redraw()}
 if(e.target.id!=='appAdd')return;const clean=v=>v.replace(/[|\n]/g,'').trim(),n=clean($('#appN').value),p=clean($('#appP').value);let u=clean($('#appU').value);
 if(!n||!/^[^\s]+\.[^\s]+$/.test(u))return alert('Enter a name and a web address.');
 u=safe(u);try{new URL(u)}catch{return alert('That web address is not valid.')}
 if(apps().some(a=>a.u===u))return alert('That app is already added.');
 addApp(classify(n,u),n,u,/^[\w.]+$/.test(p)?p:'');redraw()});
document.addEventListener('click',e=>{if(e.target.id==='testApp')location.assign(intent('test=1',location.origin+'/?launcher=missing'))});
if(new URLSearchParams(location.search).has('launcher')){history.replaceState(null,'',location.pathname);setTimeout(()=>alert('This browser could not reach Nebula Launcher. Install nebula-2.0.apk, then open this site in Chrome and test again.'),300)}
const BROWSERS={chrome:['Chrome','com.android.chrome','googlechromes://'],edge:['Edge','com.microsoft.emmx','microsoft-edge-https://'],brave:['Brave','com.brave.browser','brave://open-url?url='],firefox:['Firefox','org.mozilla.firefox','firefox://open-url?url='],samsung:['Samsung Internet','com.sec.android.app.sbrowser'],opera:['Opera','com.opera.browser'],jio:['JioSphere','com.jio.web']};
function browse(u){const url=safe(u),b=BROWSERS[S.browser];
 if(b&&OS==='android'&&!url.includes('#'))return location.assign(`intent://${url.replace(/^https?:\/\//i,'')}#Intent;scheme=${url.split(':')[0]};package=${b[1]};S.browser_fallback_url=${encodeURIComponent(url)};end`);
 if(b?.[2]&&OS==='ios')return location.assign(b[2].endsWith('=')?b[2]+encodeURIComponent(url):b[2]+url.replace(/^https?:\/\//i,''));
 open_(url)}
function search(v){v=v.trim();if(!v)return;if(v[0]==='!')return palette(v.slice(1));
 if(quick(v))return;
 const P=rows(S.providers),[k,...rest]=v.split(' ');let p=P.find(x=>x[0].toLowerCase()===k.toLowerCase()),q=rest.join(' ');
 if(!p||!q){if(/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v))return browse(v);p=P.find(x=>x[0]===S.def)||P[0];q=v}
 if(S.keep){S.history=[v,...S.history.filter(x=>x!==v)].slice(0,30);save()}
 browse(p[2].replace('%s',()=>encodeURIComponent(q)))}
const ART={note:'M4 5h16v11H8l-4 4zM8 9h8M8 12h5',chat:'M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5M8 11h8M8 14h5',send:'M21 3 3 10l7 3 3 7zM10 13l5-5',camera:'M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7',people:'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M3 20c0-7 12-7 12 0M16 6a3 3 0 0 1 0 6M17 15c3 0 4 2 4 5',
spark:'M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z',mail:'M3 6h18v12H3zM3 7l9 7 9-7',folder:'M3 6h6l2 3h10v10H3z',doc:'M6 3h9l4 4v14H6zM9 11h7M9 15h7',grid:'M4 4h16v16H4zM4 10h16M10 4v16',calendar:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',video:'M3 6h12v12H3zM15 10l6-3v10l-6-3',pin:'M12 21c-10-11-5-18 0-18s10 7 0 18M12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4',image:'M4 4h16v16H4zM4 17l5-5 4 4 3-3 4 4M15 8h.1',
play:'M4 5h16v14H4zM10 9l5 3-5 3z',music:'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0',bag:'M5 8h14l1 13H4zM9 10V7a3 3 0 0 1 6 0v3',wallet:'M4 6h15v3M4 6v13h17V9H4M16 14h2',food:'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M18 21V3c-4 2-5 8-3 12h3',car:'M5 17v-5l2-5h10l2 5v5zM5 12h14M7 17v3M17 17v3',code:'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',case:'M3 8h18v12H3zM9 8V4h6v4M3 13h18',book:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c-6 6-6 12 0 18 6-6 6-12 0-18',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2'};
const PICK={chat:'web.whatsapp.com chat.google.com messages.google.com discord.com signal.org',send:'web.telegram.org',camera:'instagram.com snapchat.com',people:'facebook.com x.com reddit.com linkedin.com teams.microsoft.com',spark:'chatgpt.com claude.ai gemini.google.com perplexity.ai copilot.microsoft.com',mail:'mail.google.com outlook.live.com',folder:'drive.google.com',doc:'docs.google.com keep.google.com word.cloud.microsoft',grid:'sheets.google.com excel.cloud.microsoft',calendar:'calendar.google.com',video:'meet.google.com zoom.us',pin:'maps.google.com pinterest.com',image:'photos.google.com',play:'youtube.com netflix.com primevideo.com hotstar.com',music:'music.youtube.com open.spotify.com',wallet:'pay.google.com phonepe.com paytm.com',food:'swiggy.com zomato.com',car:'uber.com olacabs.com irctc.co.in',globe:'translate.google.com'};
const BY={AI:'spark',Social:'people',Google:'globe',Entertainment:'play',Shopping:'bag',Payments:'wallet','Food and travel':'car',Work:'case',Development:'code',Utilities:'globe',Career:'case',Education:'book',News:'doc'};
const HUE={Utilities:200,AI:265,Social:330,Google:215,Entertainment:8,Shopping:35,Payments:155,'Food and travel':22,Work:195,Development:235,Career:50,Education:175};
const logo=a=>`<i>${esc(a.n[0])}<img src="${a.u.startsWith(APP)?esc(a.u):'https://www.google.com/s2/favicons?sz=64&domain='+encodeURIComponent(host(a.u))}" alt="" loading="lazy" onerror="this.remove()"></i>`;
const tile=(art,hue,text='')=>`<i class="neb" style="--h:${hue}">${art?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ART[art]}"/></svg>`:esc(text)}</i>`;
function mark(a){const h=host(a.u),c=a.c||known(a.u)?.c||apps().find(x=>x.u===a.u)?.c;
 const art=Object.keys(PICK).find(k=>PICK[k].split(' ').includes(h))||BY[c];return tile(art,HUE[c]??220,(a.n||'?')[0])}
const link=a=>`<a href="${esc(safe(a.u))}" data-u="${esc(a.u)}" title="${esc(a.n)}">${logo(a)}${esc(a.n)}<button class="fav" data-f="${esc(a.u)}" aria-label="Toggle favorite">${S.fav.includes(a.u)?'★':'☆'}</button></a>`;
// Phone-only apps: never listed on desktop, never saved into S.apps.
// Android ones open through Nebula Launcher by package name. store:true falls back to Play Store.
const PHONE=OS==='desktop'||window.NebulaNative?.apps?[]:[
 {id:'share',n:'Share Nebula',art:'send'},
 {id:'camera',n:'Camera',art:'camera',p:'com.sec.android.app.camera'},
 {id:'gallery',n:'Gallery',art:'image',p:'com.sec.android.gallery3d'},
 {id:'files',n:'My Files',art:'folder',p:'com.sec.android.app.myfiles'},
 {id:'contacts',n:'Contacts',art:'people',p:'com.samsung.android.app.contacts'},
 {id:'calc',n:'Calculator',art:'grid',p:'com.sec.android.app.popupcalculator'},
 {id:'clock',n:'Clock',art:'calendar',p:'com.sec.android.app.clockpackage'},
 {id:'recorder',n:'Voice Recorder',art:'music',p:'com.sec.android.app.voicenote'},
 {id:'settings',n:'Settings',art:'globe',p:'com.android.settings'},
 {id:'health',n:'Samsung Health',art:'spark',p:'com.sec.android.app.shealth'},
 {id:'routines',n:'Modes and Routines',art:'spark',p:'com.samsung.android.app.routines'},
 {id:'bixby',n:'Bixby',art:'chat',p:'com.samsung.android.bixby.agent'},
 {id:'assistant',n:'Google Assistant',art:'chat',p:'com.google.android.apps.googleassistant',store:true},
 {id:'auth',n:'Google Authenticator',art:'case',p:'com.google.android.apps.authenticator2',store:true},
 {id:'gtv',n:'Google TV',art:'play',p:'com.google.android.videos',store:true},
 {id:'inshot',n:'InShot',art:'video',p:'com.camerasideas.instashot',store:true},
 {id:'ludo',n:'Ludo King',art:'play',p:'com.ludo.king',store:true}
].filter(x=>x.id==='share'?!!navigator.share:OS==='android');
function device(id){const x=PHONE.find(d=>d.id===id);if(!x)return;
 if(x.id==='share')return navigator.share({title:document.title,url:location.origin+location.pathname}).catch(()=>{});
 const back=x.store?'https://play.google.com/store/apps/details?id='+x.p:location.origin+'/?launcher=missing';
 location.assign(intent(new URLSearchParams({u:back,n:x.n,p:x.p}),back))}
const phoneOnly=id=>OS==='desktop'&&(id==='call'||id==='sms');
document.addEventListener('click',e=>{const x=e.target.closest('[data-dev]');if(x){e.preventDefault();device(x.dataset.dev)}});
let sideHtml='',gridHtml='';
const phoneMenu=cat=>PHONE.length?`<details name="cat" ${cat==='Phone'?'open':''}><summary title="Phone">${tile('phone',150)} Phone</summary>${PHONE.map(x=>`<a href="#" data-dev="${x.id}">${tile(x.art,150)}${x.n}</a>`).join('')}</details>`:'';
function side(){const g={};apps().forEach(a=>(g[a.c]??=[]).push(a));
 const cat=$('#side details[open] summary')?.title;
 const html=`<button id="navT" aria-label="Navigation" aria-expanded="${$('#side').classList.contains('open')}"></button><div id="navL">`+Object.entries(g).map(([c,l])=>`<details name="cat" ${c===cat?'open':''}><summary title="${esc(c)}">${tile(BY[c]||'folder',HUE[c]??220)} ${esc(c)}</summary>${l.map(link).join('')}</details>`).join('')+phoneMenu(cat)+'</div>';
 if(html!==sideHtml)$('#side').innerHTML=sideHtml=html}
let wx='Set a city to see the forecast.',timer={left:0,end:0,brk:false},tmsg='';
try{const t=JSON.parse(localStorage.neb_timer);if(t&&typeof t.end==='number')timer=t}catch{}
const body={
 clock:()=>`<p class="big" id="time"></p><div id="date"></div>`,
 weather:()=>`<input class="full" data-k="city" value="${esc(S.city)}" placeholder="City (used if location is off)" aria-label="City">${OK}<button type="button" data-loc>Update location</button>${wx}`,
 tasks:()=>`<form id="add"><input name="x" placeholder="New task" required> <input type="date" name="due" aria-label="Due date"> <select name="pr" aria-label="Priority"><option>Normal</option><option>High</option></select> <button>Add task</button></form><ul>${S.tasks.map((t,i)=>`<li><input type="checkbox" data-c="${i}" ${t.done?'checked':''} aria-label="Done"><span class="${t.done?'done':''}">${t.pr==='High'?'<em>High</em> ':''}${esc(t.x)} <small>${esc(t.due)}</small></span><button data-e="${i}">Edit</button><button data-x="${i}" aria-label="Delete">×</button></li>`).join('')||'<li>No tasks yet.</li>'}</ul>`,
 notes:()=>`<textarea rows="6" data-k="notes" aria-label="Notes">${esc(S.notes)}</textarea>`,
 focus:()=>`<p class="big" id="pomo"></p><button id="go">Start / pause</button> <button id="rs">Reset</button><div class="fx-row">${OS==='android'?'<button type="button" id="clockT">Use phone clock</button>':''}<button type="button" id="dnd">${OS==='android'?'Do Not Disturb on/off':'Focus Mode'}</button></div><p class="hint" id="thint">${tmsg}</p>`,
 google:()=>window.gview?.()||'Loading.',
 links:()=>favBody(''),
 system:()=>`<div id="sys"></div>${/Android/i.test(navigator.userAgent)?'<button type="button" id="native">NFC, Wi-Fi, RAM and more</button>':''}`};
const bar=(key,names,at)=>`<div class="sbar" role="group" aria-label="Panel switcher"><strong>${esc(names[at])}</strong><span>${names.map((n,i)=>`<i class="${i===at?'on':''}"></i>`).join('')}</span><small>${at+1} of ${names.length}</small><button type="button" data-next="${esc(key)}" aria-label="Show next panel">›</button></div>`;

// Widget stacks: the first id of each stack is the visible card. Edit mode shows every card.
const stackOf=id=>S.stacks.findIndex(st=>st?.includes(id));
function deckFor(id,list){const n=stackOf(id);if(n<0||document.body.dataset.edit)return null;const l=S.stacks[n].filter(x=>list.some(w=>w.id===x));return l.length>1?l:null}
function stacked(list){const done=new Set();return list.map(w=>{const d=deckFor(w.id,list);if(!d)return w;const n=stackOf(w.id);if(done.has(n))return null;done.add(n);return list.find(x=>x.id===d[0])}).filter(Boolean)}
function stackEditor(){return `<div id="stackBox"><p>Widget stacks (widgets with the same number share one space)</p>${L().map(w=>`<div class="drow"><span>${W[w.id]}</span><select data-stack="${esc(w.id)}" aria-label="Stack for ${W[w.id]}"><option value="-1">Not stacked</option>${[0,1,2,3].map(n=>`<option value="${n}" ${stackOf(w.id)===n?'selected':''}>Stack ${n+1}</option>`).join('')}</select></div>`).join('')}</div>`}
document.addEventListener('change',e=>{const id=e.target.dataset.stack;if(!id)return;const n=+e.target.value;
 S.stacks=[0,1,2,3].map(i=>(S.stacks[i]||[]).filter(x=>x!==id));if(n>=0)S.stacks[n].push(id);redraw()});
function nextPanel(key){
 const n=stackOf(key);if(n<0)return;const st=S.stacks[n],shown=L().filter(w=>w.on).map(w=>w.id);do st.push(st.shift());while(!shown.includes(st[0]));
 fb('switch');save();render();
 const id=S.stacks[n][0],el=$(`.w[data-id="${CSS.escape(id)}"]`);
 if(el&&!S.still&&!matchMedia('(prefers-reduced-motion:reduce)').matches)el.querySelector('.wb').animate([{opacity:0,transform:'translateY(10px) scale(.97)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
 el?.querySelector('[data-next]')?.focus({preventScroll:true})}
document.addEventListener('click',e=>{const k=e.target.closest('[data-next]')?.dataset.next;if(k)nextPanel(k)});
// Swipe (touch or pen only) on a stacked card. Controls, edit mode and horizontal scrollers are left alone.
let sw=null,swiped=0;
document.addEventListener('pointerdown',e=>{sw=null;const el=e.target.closest('.w');if(!S.swipe||e.pointerType==='mouse'||!el||document.body.dataset.edit||!el.querySelector('[data-next]')||e.target.closest('input,textarea,select,button,.fp[data-pages]'))return;
 for(let n=e.target;n&&n!==el;n=n.parentElement)if(n.scrollWidth>n.clientWidth+4&&/auto|scroll/.test(getComputedStyle(n).overflowX))return;
 sw={x:e.clientX,y:e.clientY,key:el.querySelector('[data-next]').dataset.next}});
document.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y,k=sw.key;sw=null;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy)){swiped=Date.now();nextPanel(k)}});
document.addEventListener('pointercancel',()=>sw=null);
document.addEventListener('click',e=>{if(Date.now()-swiped<350&&e.target.closest('a[data-u]')){e.preventDefault();e.stopPropagation()}},true);

// Feedback: separate switches for vibration and sound. Timer alerts do not use this.
let ac,fbAt=0;
function fb(kind='tap'){const now=Date.now();if(now-fbAt<70)return;fbAt=now;
 if(S.haptic)try{navigator.vibrate?.({tap:12,open:[8,30,8],close:8,switch:[10,40,10]}[kind])}catch{}
 if(!S.sound)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{});
  const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;o.type='sine';o.frequency.setValueAtTime({tap:660,open:520,close:420,switch:587}[kind],t);if(kind==='switch'||kind==='open')o.frequency.linearRampToValueAtTime(784,t+.07);
  v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.035,t+.008);v.gain.exponentialRampToValueAtTime(.0001,t+.09);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+.1)}catch{}}
document.addEventListener('click',e=>{const x=e.target.closest('button,a,summary,input[type=checkbox]');if(!x||x.dataset.next)return;
 fb(x.matches('summary')?(x.parentElement.open?'close':'open'):x.id==='navT'?($('#side').classList.contains('open')?'close':'open'):'tap')},true);
// Simple home: clock, search, favourites and dock. Everything else is one swipe away.
var view=new URLSearchParams(location.search).get('do')==='task'?'more':'home';
function isHome(){return S.simple!==false&&view==='home'&&S.mode!=='minimal'&&!document.body.dataset.edit}
function goView(v){if(view===v||S.simple===false||S.mode==='minimal')return;view=v;render();scrollTo(0,0);
 if(!S.still&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#grid').animate([{opacity:0,translate:(v==='more'?30:-30)+'px 0'},{opacity:1,translate:'0 0'}],{duration:200,easing:'ease-out'})}
function render(){syncFav();for(const k of['d','m'])S[k]=S[k].filter(w=>W[w.id]);
 for(const k of['d','m'])for(const id in W)if(!S[k].some(w=>w.id===id))S[k].push({id,s:1,on:true});
 for(const k of['d','m'])for(const w of S[k])w.h??=false;
 const r=document.documentElement,st=r.style;
 r.dataset.lite=LITE?'1':'';r.className=(S.theme||(matchMedia('(prefers-color-scheme:light)').matches?'light':''))+(S.still?' still':'');
 document.body.className=(S.still?'still ':'')+(dockPos()==='top'?'dtop':'dbottom');
 dock();
 st.setProperty('--a',S.accent);st.setProperty('--op',(r.className.includes('light')?.57:0)+S.op/100);st.setProperty('--blur',S.blur+'px');st.setProperty('--r',S.radius+'px');st.setProperty('--gap',S.gap+'px');document.body.style.zoom=S.scale/100;
 wall();
 side();const home=isHome(),shown=L().filter(w=>w.on&&(!home||w.id==='clock'||w.id==='links'||w.id.startsWith('fav:'))),zones={grid:[],top:[],bottom:[],left:[],right:[]};
 for(const w of stacked(shown))zones[fpZone(w.id)].push(w);
 const card=w=>`<article class="w s${w.s}${w.min?' min':''}${w.h?' row':''}" data-id="${w.id}"><h2><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[w.id]}"/></svg>${W[w.id]}</b><span><button data-min aria-label="Minimise or restore">${w.min?'+':'−'}</button> <button data-mv="-1" aria-label="Move earlier">↑</button> <button data-mv="1" aria-label="Move later">↓</button> <button data-sz aria-label="Resize">⤢</button> <button data-or aria-label="Switch orientation" aria-pressed="${!!w.h}">⇆</button></span></h2>${(d=>d?bar(w.id,d.map(x=>W[x]),0):'')(deckFor(w.id,shown))}<div class="wb">${body[w.id]?body[w.id]():favBody(w.id.slice(4))}</div></article>`;
 fpZoneStyle(zones);
 r.dataset.view=home?'home':'';const pg=$('#pager');if(pg){pg.hidden=S.simple===false||S.mode==='minimal'||!!document.body.dataset.edit;for(const b of pg.children)b.setAttribute('aria-current',b.dataset.view===view)}
 const html=Object.entries(zones).map(([z,l])=>[z,l.map(card).join('')]),all=JSON.stringify(html);
 if(all!==gridHtml){const f=window.noteFocus?.();gridHtml=all;for(const[z,h]of html)$(z==='grid'?'#grid':'#z'+z[0].toUpperCase()+z.slice(1)).innerHTML=h;window.paintSys?.();window.noteMount?.(f)}
 fpMount();window.pack?.();
 window.miniSync?.();window.fxSync?.();tick()}
function tick(){const n=new Date(),set=(s,v)=>{const e=$(s);if(e&&e.textContent!==String(v))e.textContent=v};
 set('#hello',(h=>h<5?'Good night':h<12?'Good morning':h<17?'Good afternoon':h<21?'Good evening':'Good night')(n.getHours())+(S.name.trim()?', '+S.name.trim():''));quote(n);
 set('#time',n.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:S.h12}));set('#date',n.toLocaleDateString([],{dateStyle:'full'}));
 let s=timer.end?Math.ceil((timer.end-Date.now())/1000):timer.left||(timer.brk?S.brk:S.work)*60;
 if(timer.end&&s<=0){timer={left:0,end:0,brk:!timer.brk};s=(timer.brk?S.brk:S.work)*60;finish(timer.brk?'Focus session done. Take a break.':'Break over.')}
 set('#pomo',`${timer.brk?'Break ':''}${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`);timer.shown=s}
const go=()=>{timer.end?(timer.left=timer.shown,timer.end=0):timer.end=Date.now()+timer.shown*1000;arm();tick()};
// Timer alarm. A web page cannot promise to ring once the browser suspends or closes it, and says so below.
let alarmCtx,alarmNodes=[],alarmT=0;
function hint(t){tmsg=t;const e=$('#thint');if(e)e.textContent=t}
function silence(){for(const o of alarmNodes)try{o.stop()}catch{}alarmNodes=[]}
function beep(delay){try{alarmCtx??=new(window.AudioContext||window.webkitAudioContext)();alarmCtx.resume().catch(()=>{});
 for(let i=0;i<8;i++){const o=alarmCtx.createOscillator(),v=alarmCtx.createGain(),t=alarmCtx.currentTime+delay+i*.45;o.frequency.value=i%2?880:988;v.gain.value=.25;o.connect(v).connect(alarmCtx.destination);o.start(t);o.stop(t+.3);alarmNodes.push(o)}}catch{}}
function arm(){silence();clearTimeout(alarmT);try{localStorage.neb_timer=JSON.stringify({left:timer.left,end:timer.end,brk:timer.brk})}catch{}
 if(!timer.end)return hint('');const ms=Math.max(0,timer.end-Date.now());beep(ms/1000);alarmT=setTimeout(()=>tick(),ms+50);
 if(window.Notification?.permission==='default')Notification.requestPermission().then(arm).catch(()=>{});
 hint(window.Notification?.permission==='granted'?'Alarm and notification set. Keep Nebula open: a suspended or closed browser may not ring.':'Sound only, while Nebula stays open. Allow notifications for an alert.')}
async function finish(text){clearTimeout(alarmT);try{localStorage.neb_timer=JSON.stringify({left:0,end:0,brk:timer.brk})}catch{}
 if(!alarmNodes.length)beep(0);setTimeout(()=>alarmNodes=[],4000);hint(text);
 if(window.Notification?.permission!=='granted')return;const o={body:text,tag:'neb-timer',renotify:true,requireInteraction:true,icon:'favicon/web-app-manifest-192x192.png'};
 try{const r=await navigator.serviceWorker?.getRegistration();if(r)await r.showNotification('Nebula timer',o);else new Notification('Nebula timer',o)}catch{}}
function phoneClock(){const sec=Math.max(1,Math.min(86400,timer.end?Math.ceil((timer.end-Date.now())/1000):timer.shown));
 if(!timer.end)go();silence();hint('Sent to your phone clock. Pause and Reset here do not change it; stop it in the Clock app.');
 location.assign(intent('timer='+sec,location.origin+'/?launcher=missing'))}
function focusMode(){if(OS==='android')return location.assign(intent('dnd=1',location.origin+'/?launcher=missing'));
 if(OS==='ios'){hint('Create a shortcut named “Nebula Focus” with the Set Focus action. Nebula runs that shortcut.');return location.assign('shortcuts://run-shortcut?name=Nebula%20Focus')}
 if(/Windows/.test(navigator.userAgent)){hint('A website cannot switch Focus on. Opening Windows Focus settings.');return location.assign('ms-settings:quiethours')}
 hint('A website cannot switch Focus on here. Open Focus or Do Not Disturb in your system settings.')}
document.addEventListener('click',e=>{if(e.target.id==='clockT')phoneClock();else if(e.target.id==='dnd')focusMode()});
async function locate(force){let c,st;try{c=JSON.parse(localStorage.neb_geo)}catch{}
 try{st=(await navigator.permissions.query({name:'geolocation'})).state}catch{}
 if(!navigator.geolocation||st==='denied')return null;
 if(!force&&st!=='granted'&&(c||localStorage.neb_asked))return c;
 localStorage.neb_asked=1;
 return new Promise(r=>navigator.geolocation.getCurrentPosition(p=>{const g={latitude:+p.coords.latitude.toFixed(2),longitude:+p.coords.longitude.toFixed(2),name:'Your location'};localStorage.neb_geo=JSON.stringify(g);r(g)},()=>r(c),{timeout:10000,maximumAge:600000}))}
const SKY={clear:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19',cloudy:'M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 11a3.5 3.5 0 0 1-.5 7z',fog:'M4 9h16M3 13h18M6 17h12',rain:'M7 15a4 4 0 0 1-.5-8A6 6 0 0 1 18 8a3.5 3.5 0 0 1-.5 7zM8 18l-1 3M13 18l-1 3M18 18l-1 3',snow:'M12 3v18M4 7.5l16 9M20 7.5l-16 9',storm:'M7 14a4 4 0 0 1-.5-8A6 6 0 0 1 18 7a3.5 3.5 0 0 1-.5 7M13 11l-3 5h4l-3 5'};
const kind=c=>c<1?'clear':c<4?'cloudy':c<50?'fog':c<70||c>79&&c<83?'rain':c<87?'snow':'storm';
const icon=k=>`<svg class="sky ${k}" viewBox="0 0 24 24" aria-label="${k}"><path d="${SKY[k]}"/></svg>`;
async function weather(force){try{
 let g=await locate(force);
 if(!g){if(!S.city){wx='<p>Turn on location, or enter a city.</p>';return render()}
  g=(await(await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&name='+encodeURIComponent(S.city))).json()).results[0]}
 const d=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${g.latitude}&longitude=${g.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto`)).json();
 const n=d.current,k=kind(n.weather_code),r=Math.round;sky={k,day:!!n.is_day};
 wx=`<div class="now">${icon(k)}<b>${r(n.temperature_2m)}°</b><div><strong>${k[0].toUpperCase()+k.slice(1)}</strong><span>${esc(g.name)}</span></div></div><p class="facts"><span>Feels ${r(n.apparent_temperature)}°C</span><span>Humidity ${n.relative_humidity_2m}%</span><span>Wind ${r(n.wind_speed_10m)} km/h</span></p><div class="days">${d.daily.time.map((t,i)=>`<div><span>${i?new Date(t+'T00:00').toLocaleDateString([],{weekday:'short'}):'Today'}</span>${icon(kind(d.daily.weather_code[i]))}<b>${r(d.daily.temperature_2m_max[i])}°</b><span>${r(d.daily.temperature_2m_min[i])}°</span></div>`).join('')}</div>`}catch{wx='<p>Weather unavailable. Check your connection or city name.</p>'}render()}
document.addEventListener('click',e=>{if(e.target.closest('[data-loc]'))weather(true)});
const cmds=()=>[...people().flatMap(([n])=>[['WhatsApp '+n,()=>contact('wa',n)],...(OS==='desktop'?[]:[['Call '+n,()=>contact('call',n)],['Text '+n,()=>contact('sms',n)]])]),...PHONE.map(x=>['Open '+x.n,()=>device(x.id)]),...apps().map(a=>['Open '+a.n,()=>launch(a.u)]),...rows(S.providers).map(p=>['Search '+p[1],()=>{$('#q').value=p[0]+' ';$('#q').focus()}]),...L().map(w=>['Toggle widget: '+W[w.id],()=>{w.on=!w.on;save();render()}]),['Change theme',()=>{S.theme=document.documentElement.classList.contains('light')?'dark':'light';save();render()}],['Open settings',settings],['Start or pause Pomodoro',go],['Add a task',()=>{goView('more');$('#add input')?.focus()}]];
let hits=[],sel=0;
const fuzzy=(q,s)=>{let i=0;for(const c of s.toLowerCase())if(c===q[i])i++;return i===q.length};
function list(){const q=$('#pq').value.toLowerCase().replace(/ /g,'');hits=cmds().filter(c=>fuzzy(q,c[0].replace(/ /g,''))).slice(0,9);sel=Math.max(0,Math.min(sel,hits.length-1));$('#pl').innerHTML=hits.map((c,i)=>`<li><button data-i="${i}" class="${i===sel?'on':''}">${esc(c[0])}</button></li>`).join('')||'<li>No matching command.</li>'}
function palette(q=''){$('#pal').showModal();$('#pq').value=q;sel=0;list()}
const run=i=>{$('#pal').close();hits[i]?.[1]()};
function settings(){const d=$('#set'),f=(k,n,t,x='')=>`<label>${n} <input type="${t}" data-s="${k}" ${t==='checkbox'?(S[k]?'checked':''):`value="${esc(S[k])}"`} ${x}></label>`;
 d.innerHTML=`<h2>Settings</h2><button id="close">Close</button> <button id="auth">Sign in or out with Google</button>
 <button type="button" id="editLayout">Edit widget layout</button>
 ${f('name','Your name','text','maxlength="30"')}
 <label>Background effect <select data-s="fx">${['auto','clear','stars','cloudy','fog','rain','snow','storm','off'].map(v=>`<option value="${v}" ${S.fx===v?'selected':''}>${v==='auto'?'Match my weather':v[0].toUpperCase()+v.slice(1)}</option>`).join('')}</select></label>
 <label>Theme <select data-s="theme">${[['','System'],['dark','Dark'],['light','Light']].map(([v,n])=>`<option value="${v}" ${S.theme===v?'selected':''}>${n}</option>`).join('')}</select></label>
 ${f('accent','Accent','color')}${f('bg','Background image URL (direct https image link)','url')}<label>Or upload a wallpaper from this device <input type="file" id="wp" accept="image/*"></label><button id="nowall">Remove wallpaper</button>${f('op','Panel opacity','range','max="40"')}${f('blur','Blur','range','max="40"')}${f('radius','Corner radius','range','max="32"')}${f('gap','Spacing','range','max="32"')}${f('scale','UI scale','range','min="80" max="130"')}
 ${f('newTab','Open links in a new tab','checkbox')}${OS==='android'?f('launcher','Open apps with Nebula Launcher','checkbox'):''}${f('still','Reduce motion','checkbox')}${f('h12','12-hour clock','checkbox')}<label>App dock position <select data-s="dockPos">${['bottom','top'].map(p=>`<option value="${p}" ${dockPos()===p?'selected':''}>${p==='top'?'Top (navigation at bottom)':'Bottom (navigation at top)'}</option>`).join('')}</select></label>${f('keep','Keep search history','checkbox')}${f('work','Work minutes','number','min="1"')}${f('brk','Break minutes','number','min="1"')}${f('key','Command key (with Ctrl)','text','maxlength="1"')}${f('def','Default search prefix','text')}
 ${dockEditor()}
 ${OS==='desktop'?'':`<label>Browser for searches <select data-s="browser">${[['','Current browser'],...Object.entries(BROWSERS).filter(([,b])=>OS==='android'||b[2]).map(([k,b])=>[k,b[0]])].map(([k,n])=>`<option value="${k}" ${S.browser===k?'selected':''}>${n}</option>`).join('')}</select></label>`}
 <label>Default chat app <select data-s="chat">${Object.entries(CHATS).map(([k,c])=>`<option value="${k}" ${S.chat===k?'selected':''}>${c[0]}</option>`).join('')}</select></label>
 <label>Contacts, one per line: Name|Number<textarea rows="5" data-s="contacts">${esc(S.contacts)}</textarea></label>
 ${f('cc','Country code for 10-digit numbers','text','maxlength="4"')}
 ${favEditor()}
 ${stackEditor()}
 ${noteSettings()}
 <label><input type="checkbox" data-s="swipe" ${S.swipe?'checked':''}> Swipe to switch stacked panels</label>
 <label><input type="checkbox" data-s="haptic" ${S.haptic?'checked':''} ${navigator.vibrate?'':'disabled'}> Haptic feedback${navigator.vibrate?'':' (not supported on this device)'}</label>
 <label><input type="checkbox" data-s="sound" ${S.sound?'checked':''}> Interaction sound effects</label>
 ${appEditor()}
 <label>Advanced: edit the app list: Category|Name|URL<textarea rows="8" data-s="apps">${esc(S.apps)}</textarea></label>
 <label>Search providers: prefix|Name|URL with %s<textarea rows="6" data-s="providers">${esc(S.providers)}</textarea></label>
 <p>Widgets on this device</p>${L().map(w=>`<label><input type="checkbox" data-w="${w.id}" ${w.on?'checked':''}> ${W[w.id]}</label>`).join('')}
 <button id="exp">Export</button> <button id="clr">Clear history</button> <button id="rst">Reset this device</button> <label>Import a Nebula backup (nebula.json) <input type="file" id="imp" accept=".json"></label>`;d.querySelectorAll('input[data-s]:is([type=url],[type=text],[type=number]),textarea[data-s]').forEach(i=>i.insertAdjacentHTML('afterend',OK));tabs(d);d.open||d.showModal()}
document.addEventListener('click',e=>{const t=e.target,d=t.dataset,w=L().find(x=>x.id===t.closest('.w')?.dataset.id),a=t.closest('a[data-u]');
 if(d.f){e.preventDefault();S.fav=S.fav.includes(d.f)?S.fav.filter(x=>x!==d.f):[...S.fav,d.f]}
 else if(a){e.preventDefault();return launch(a.dataset.u)}
 else if(d.mv){const l=L(),i=l.indexOf(w),j=i+ +d.mv;if(l[j])[l[i],l[j]]=[l[j],l[i]]}
 else if('min'in d)w.min=!w.min;
 else if('or'in d)w.h=!w.h;
 else if(w?.min&&t.closest('h2'))w.min=false;
 else if('sz'in d)w.s=w.s===1?2:w.s===2?4:1;
 else if(d.x)S.tasks.splice(d.x,1);
 else if(d.e){const v=prompt('Edit task',S.tasks[d.e].x);if(!v)return;S.tasks[d.e].x=v}
 else if(d.i)return run(d.i);
 else if(t.id==='bPal')return palette();else if(t.id==='bSet')return settings();else if(t.id==='close')return $('#set').close();
 else if(t.id==='bFull'){S.fs=!document.fullscreenElement;save();return S.fs?document.documentElement.requestFullscreen?.():document.exitFullscreen()}
 else if(t.id==='go')return go();else if(t.id==='rs'){timer={left:0,end:0,brk:false};arm();return tick()}
 else if(t.id==='auth')return window.auth?.();
 else if(t.id==='exp'){const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(S)]));l.download='nebula.json';return l.click()}
 else if(t.id==='clr'){S.history=[]}
 else if(t.id==='rst'){if(!confirm('Reset all settings and data on this device?'))return;clearTimeout(saveT);saveT=0;localStorage.removeItem('neb');localStorage.removeItem('neb_uid');localStorage.removeItem('neb_wall');return location.reload()}
 else return;
 save();render()});
document.addEventListener('change',async e=>{const t=e.target,d=t.dataset;
 if(d.s)S[d.s]=t.type==='checkbox'?t.checked:['range','number'].includes(t.type)?+t.value:t.value;
 else if(d.w)L().find(x=>x.id===d.w).on=t.checked;else if(d.c)S.tasks[d.c].done=t.checked;
 else if(d.fg){S.favGroup={...S.favGroup,[d.fg]:cleanG(t.value)}}
 else if(d.k==='city'){S.city=t.value;save();return weather()}
 else if(t.id==='imp'){try{const j=JSON.parse(await t.files[0].text());for(const k in DEF)if(typeof j[k]===typeof DEF[k])S[k]=j[k]}catch{return alert('That file is not a Nebula export.')}}
 else return;
 save();render()});
document.addEventListener('input',e=>{if(e.target.dataset.k==='notes'){S.notes=e.target.value;save()}if(e.target.id==='pq'){sel=0;list()}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='search')search($('#q').value);else if(e.target.id==='add'){S.tasks.push({...Object.fromEntries(new FormData(e.target)),done:false,id:Date.now(),q:true});save();render();window.gsync?.()}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===S.key){e.preventDefault();return palette()}
 if(e.target.id==='q'&&e.key==='!'&&!e.target.value){e.preventDefault();return palette()}
 if(e.target.id==='pq'){if(e.key==='Enter'){e.preventDefault();run(sel)}if(e.key.startsWith('Arrow')){e.preventDefault();sel+=e.key==='ArrowDown'?1:-1;list()}}});
let drag;
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.w');if(!el||el.parentElement.id!=='grid'||!document.body.dataset.edit||e.button||!e.isPrimary||e.target.closest('button,input,textarea,select,a,label'))return;
 const r=el.getBoundingClientRect();drag={el,x:e.clientX,y:e.clientY,gx:e.clientX-r.left,gy:e.clientY-r.top,title:!!e.target.closest('h2'),armed:false,on:false};
 drag.timer=setTimeout(()=>{if(drag){drag.armed=true;lift();fb()}},350)});
function lift(){drag.el.style.transform='';drag.el.classList.add('drag');document.body.classList.add('dragging');getSelection().removeAllRanges()}
function follow(x,y){const{el,gx,gy}=drag,g=el.offsetParent.getBoundingClientRect(),z=S.scale/100;el.style.translate=`${(x-gx-g.left)/z-el.offsetLeft}px ${(y-gy-g.top)/z-el.offsetTop}px`}
function reorder(el,to){const all=[...$('#grid').children],old=new Map(all.map(c=>[c,c.getBoundingClientRect()]));
 el.compareDocumentPosition(to)&Node.DOCUMENT_POSITION_FOLLOWING?to.after(el):to.before(el);
 window.pack?.();
 if(S.still)return;for(const c of all){if(c===el)continue;const o=old.get(c),n=c.getBoundingClientRect();if(o.left!==n.left||o.top!==n.top)c.animate([{translate:`${o.left-n.left}px ${o.top-n.top}px`},{translate:'0 0'}],{duration:220,easing:'ease-out'})}}
let moveEv,moveRaf=0;
function dragMove(){moveRaf=0;if(!drag)return;const e=moveEv;
 if(!drag.on){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
  if(!drag.armed){clearTimeout(drag.timer);if(!drag.title){drag=null;return}lift()}drag.on=true}
 if(e.clientY<90)scrollBy(0,-12);else if(e.clientY>innerHeight-110)scrollBy(0,12);
 const to=document.elementsFromPoint(e.clientX,e.clientY).map(x=>x.closest('.w')).find(x=>x&&x!==drag.el&&x.parentElement===drag.el.parentElement);
 if(!to)drag.last=null;else if(to!==drag.last){drag.last=to;reorder(drag.el,to)}
 follow(e.clientX,e.clientY)}
document.addEventListener('pointermove',e=>{if(!drag)return;moveEv=e;moveRaf||=requestAnimationFrame(dragMove)},{passive:true});
function drop(){if(!drag)return;const{el,on,timer}=drag;clearTimeout(timer);drag=null;el.classList.remove('drag');el.style.translate='';document.body.classList.remove('dragging');if(!on)return;
 const order=[...$('#grid').children].map(x=>x.dataset.id),l=L(),at=id=>order.includes(id)?order.indexOf(id):99;
 l.sort((a,b)=>at(a.id)-at(b.id));save();render()}
document.addEventListener('pointerup',drop);document.addEventListener('pointercancel',drop);
document.addEventListener('touchmove',e=>{if(drag&&(drag.armed||drag.title))e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(drag?.armed)e.preventDefault()});
// 3D tilt and parallax, mouse only
const calm=matchMedia('(prefers-reduced-motion:reduce)');let tilted,raf,mouse;
const flat=()=>{if(tilted)tilted.style.transform='';tilted=null};
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||LITE||S.still||calm.matches)return;mouse=e;raf??=requestAnimationFrame(()=>{raf=null;
 const{clientX:x,clientY:y,target}=mouse,px=x/innerWidth-.5,py=y/innerHeight-.5;
 par.x=px;par.y=py;const wl=document.querySelector('#wall');if(wl?.style.backgroundImage)wl.style.translate=`${-px*16}px ${-py*16}px`;
 const el=target.closest?.('.w');if(tilted!==el)flat();if(!el||drag||el.contains(document.activeElement))return flat();
 const r=el.getBoundingClientRect(),dx=(x-r.left)/r.width-.5,dy=(y-r.top)/r.height-.5,max=r.width>600?3:7;
 tilted=el;el.style.transform=`perspective(900px) rotateX(${(-dy*max).toFixed(2)}deg) rotateY(${(dx*max).toFixed(2)}deg) translateZ(6px)`;
 el.style.setProperty('--gx',(dx+.5)*100+'%');el.style.setProperty('--gy',(dy+.5)*100+'%')})});
document.documentElement.addEventListener('pointerleave',flat);
const GLYPH={call:['Phone','M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2'],sms:['Messages','M4 5h16v11H8l-4 4z'],chat:['Chat','M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5M8 11h8M8 14h5']};
const SITES={wa:['WhatsApp','https://web.whatsapp.com'],gchat:['Google Chat','https://chat.google.com'],tg:['Telegram','https://web.telegram.org']};
function dockPos(){return S.dockPos||(S.navtop?'top':'bottom')}
function choices(){return [...Object.entries({...GLYPH,...(window.NebulaNative?.apps?{}:SITES)}).filter(([id])=>!phoneOnly(id)).map(([id,v])=>[id,v[0]]),...apps().filter(a=>!a.u.includes('web.whatsapp')).map(a=>[a.u,a.n])].sort((a,b)=>az(a[1],b[1]))}
function dockItem(id){if(phoneOnly(id))return '';const g=GLYPH[id];
 if(g)return `<button type="button" data-open="${id}" aria-label="${g[0]}" title="${g[0]}">${tile({call:'phone',sms:'note',chat:'chat'}[id],{call:150,sms:215,chat:265}[id])}<span>${g[0]}</span></button>`;
 if(SITES[id]){const[n,u]=SITES[id];return `<button type="button" data-open="${id}" aria-label="${n}">${mark({n,u})}<span>${n}</span></button>`}
 const a=apps().find(x=>x.u===id);return a?`<a href="${esc(safe(a.u))}" data-u="${esc(a.u)}" title="${esc(a.n)}">${mark(a)}<span>${esc(a.n)}</span></a>`:''}
function dock(){let d=$('#dock');if(!d){d=document.createElement('nav');d.id='dock';d.setAttribute('aria-label','App dock');document.body.append(d)}
 d.innerHTML=S.dock.map(dockItem).join('');d.hidden=!d.innerHTML}
let dockq='';
function dockEditor(){const all=choices(),name=id=>all.find(c=>c[0]===id)?.[1]||id,full=S.dock.length>=6;
 return `<div id="dockBox"><p>App dock (${S.dock.length} of 6${S.dock.some(phoneOnly)?', including phone-only shortcuts hidden here':''})</p>${S.dock.map((id,i)=>phoneOnly(id)?'':`<div class="drow"><span>${esc(name(id))}</span><button data-dm="${i}:-1" aria-label="Move left">←</button><button data-dm="${i}:1" aria-label="Move right">→</button><button data-dr="${i}" aria-label="Remove">×</button></div>`).join('')}
 <input type="search" id="dockQ" value="${esc(dockq)}" placeholder="${full?'Dock is full. Remove an app first':'Search apps to add to the dock'}" aria-label="Search apps for the dock">
 <div class="applist docklist">${all.filter(c=>!S.dock.includes(c[0])).map(([id,n])=>`<div class="arow" data-dfind="${esc(n.toLowerCase())}" ${n.toLowerCase().includes(dockq)?'':'hidden'}><span>${esc(n)}</span><button data-da="${esc(id)}" aria-label="Add ${esc(n)} to dock" ${full?'disabled':''}>Add</button></div>`).join('')}</div></div>`}
document.addEventListener('input',e=>{if(e.target.id!=='dockQ')return;dockq=e.target.value.trim().toLowerCase();for(const r of document.querySelectorAll('[data-dfind]'))r.hidden=!r.dataset.dfind.includes(dockq)});
document.addEventListener('click',e=>{const t=e.target,{dm,dr,da}=t.dataset,l=[...S.dock];
 if(dm){const[i,s]=dm.split(':').map(Number);if(l[i+s]===undefined)return;[l[i],l[i+s]]=[l[i+s],l[i]]}
 else if(dr)l.splice(+dr,1);
 else if(da&&l.length<6&&!l.includes(da)){l.push(da);dockq=''}
 else return;
 S.dock=l;redraw()});
render();weather();setInterval(tick,1000);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
function nav(open){const s=$('#side');s.classList.toggle('open',open);$('#navT')?.setAttribute('aria-expanded',open);
 if(!open&&s.contains(document.activeElement))document.activeElement.blur()}
const isOpen=()=>$('#side').classList.contains('open');
document.addEventListener('click',e=>{if(e.target.id==='navT')nav(!isOpen());else if(!e.target.closest('#side')||e.target.closest('a[data-u],a[data-dev]')&&!e.target.dataset.f)nav(false);},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),450);
 if(b.matches('.ok')&&b.closest('.w')){S.city=b.parentElement.querySelector('[data-k=city]').value.trim();save();weather()}
 if(b.id==='nowall'){S.bg='';localStorage.removeItem('neb_wall');const i=$('#set [data-s=bg]');if(i)i.value='';save();wall()}},true);
let outside=false;
const isOutside=e=>{const r=e.target.getBoundingClientRect();return e.target.tagName==='DIALOG'&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};
document.addEventListener('pointerdown',e=>outside=isOutside(e));
document.addEventListener('click',e=>{if(outside&&isOutside(e))e.target.close();outside=false});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.s==='bg'&&t.value){localStorage.removeItem('neb_wall');const i=new Image();i.onerror=()=>alert('That link did not load as an image. Use a direct https link to the image file, or upload it.');i.src=t.value}
 if(t.id==='wp'&&t.files[0]){const i=new Image(),src=URL.createObjectURL(t.files[0]);
  i.onload=()=>{const k=Math.min(1,1920/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(src);
   try{localStorage.neb_wall=c.toDataURL('image/jpeg',.8)}catch{return alert('Not enough browser storage for this image.')}
   S.bg='';const b=$('#set [data-s=bg]');if(b)b.value='';save();wall()};
  i.onerror=()=>alert('This image format is not supported. Use JPG, PNG or WebP.');i.src=src}});
let autoFull=false;
document.addEventListener('click',e=>{if(autoFull||S.fs===false||e.target.closest('#side,a,[data-open],[data-dev],#bFull,#search,input,select,textarea'))return;autoFull=true;document.documentElement.requestFullscreen?.().catch(()=>{})});
document.addEventListener('fullscreenchange',()=>$('#bFull').textContent=document.fullscreenElement?'Exit full screen':'Full screen');
document.addEventListener('input',e=>{if(e.target.id==='q'&&e.target.value==='!'){e.target.value='';palette()}});
const CHATS={wa:['WhatsApp','https://web.whatsapp.com'],gchat:['Google Chat','https://chat.google.com'],tg:['Telegram','https://web.telegram.org'],gm:['Google Messages','https://messages.google.com/web']};
document.addEventListener('click',e=>{const k=e.target.closest('[data-open]')?.dataset.open;if(!k)return;
 if(k==='sms'&&OS==='android'&&S.launcher&&!window.NebulaNative)return location.assign(intent('msg=1',location.origin+'/?launcher=missing'));
 if(k==='call'||k==='sms')return location.assign(k==='call'?'tel:':'sms:');
 const c=CHATS[k==='chat'?S.chat:k]||CHATS.wa;launch(c[1])});
let sugN=0,sugI=-1;
const sug=()=>$('#sug'),hide=()=>{sug().hidden=true;sugI=-1;$('#q').setAttribute('aria-expanded',false)};
function show(l){sugI=-1;sug().innerHTML=l.slice(0,8).map(h=>`<li role="option"><button type="button">${esc(h)}</button></li>`).join('');sug().hidden=!l.length;$('#q').setAttribute('aria-expanded',!!l.length)}
let sugAbort;
function suggest(){sugAbort?.abort();sugAbort=new AbortController();const n=++sugN,v=$('#q').value.trim();
 if(!v)return show(S.history.slice(0,6));
 if(/^(!|wa |sms |call )/i.test(v))return hide();
 (async()=>{try{const l=await(await fetch('/api/suggest?q='+encodeURIComponent(v),{signal:sugAbort.signal})).json();if(n===sugN&&document.activeElement===$('#q'))show(l)}catch{if(n===sugN)hide()}})()}
$('#q').addEventListener('input',suggest);$('#q').addEventListener('focus',suggest);
$('#q').addEventListener('keydown',e=>{const b=[...sug().querySelectorAll('button')];
 if(e.key==='Escape')return hide();if(!/^Arrow(Up|Down)$/.test(e.key)||sug().hidden)return;e.preventDefault();
 sugI=(sugI+(e.key==='ArrowDown'?1:sugI<0?0:-1)+b.length)%b.length;b.forEach((x,i)=>x.classList.toggle('on',i===sugI));$('#q').value=b[sugI].textContent});
sug().addEventListener('pointerdown',e=>e.preventDefault());
sug().addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('#q').value=b.textContent;hide();search(b.textContent)});
$('#q').addEventListener('blur',()=>{sugN++;hide()});
const asked=new URLSearchParams(location.search).get('q');
if(asked){history.replaceState(null,'',location.pathname);search(asked)}
const act={task:'#add input',comm:'#dock button'}[new URLSearchParams(location.search).get('do')];
if(act){$(act)?.scrollIntoView({block:'center'});$(act)?.focus()}

let stab='General';
function tabs(d){const look='fx theme accent bg wp nowall op blur radius gap scale still h12'.split(' '),app='apps providers chat contacts cc dockPos dockBox testApp appBox appN favBox'.split(' '),data='exp clr rst imp auth'.split(' ');
 let g='General';
 for(const el of [...d.children]){if(el.tagName==='H2'||el.id==='close')continue;
  const x=el.matches('[data-s],[id]')?el:el.querySelector('[data-s],[id]'),k=x&&(x.dataset.s||x.id),t=el.textContent.trim();
  if(look.includes(k))g='Appearance';else if(data.includes(k))g='Data';else if(app.includes(k)||/^App/.test(t)&&el.tagName==='P')g='Apps';else if(k||/^Widgets/.test(t))g='General';
  if(k==='noteBox'){el.dataset.g='Notes';continue}
  el.dataset.g=g}
 $('#close').insertAdjacentHTML('afterend',`<div class="tabs" role="tablist">${['General','Appearance','Apps','Notes','Data'].map(n=>`<button type="button" role="tab" data-tab="${n}">${n}</button>`).join('')}</div>`);
 const box=d.querySelector('#appBox');if(box)d.querySelector('.tabs').after(box);const db=d.querySelector('#dockBox');if(db)d.querySelector('.tabs').after(db);
 show_tab()}
function show_tab(){for(const el of $('#set').querySelectorAll(':scope>[data-g]'))el.hidden=el.dataset.g!==stab;
 for(const b of $('#set').querySelectorAll('[data-tab]'))b.setAttribute('aria-selected',b.dataset.tab===stab)}
document.addEventListener('click',e=>{const n=e.target.dataset.tab;if(n){stab=n;show_tab()}});

var par={x:0,y:0};
// Weather-driven 3D background
(()=>{const c=document.createElement('canvas');c.id='fx';c.setAttribute('aria-hidden','true');document.body.prepend(c);const g=c.getContext('2d');
let w,h,mode='',parts=[],last=0,flash=0,raf=0,q_=LITE?.45:1,cost=0,puff,puffKey='';const small=()=>innerWidth<650,R=Math.random;
const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;mode=''};addEventListener('resize',()=>{if(innerWidth!==w)size();else h=c.height=innerHeight});size();
const COUNT={snow:140,rain:180,storm:220,stars:160,clear:45,cloudy:14,fog:18};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const make=()=>({x:R(),y:R(),z:.25+R()*.75,p:R()*7});
const V=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[2,5],[3,4],[3,5]];
function solid(cx,cy,r,a,col){const pt=V.map(([x,y,z])=>{let X=x*Math.cos(a)-z*Math.sin(a),Z=x*Math.sin(a)+z*Math.cos(a),Y=y*Math.cos(a*.6)-Z*Math.sin(a*.6);Z=y*Math.sin(a*.6)+Z*Math.cos(a*.6);const k=3/(3+Z);return[cx+X*r*k,cy+Y*r*k]});
 g.strokeStyle=col;g.lineWidth=1.2;g.beginPath();for(const[i,j]of E){g.moveTo(...pt[i]);g.lineTo(...pt[j])}g.stroke()}
const off=()=>S.mode==='minimal'||S.fx==='off'||S.still||calm.matches||document.hidden;
function frame(t){raf=0;if(off()){g.clearRect(0,0,w,h);return}raf=requestAnimationFrame(frame);if(t-last<(LITE?40:31))return;const began=performance.now();const dt=Math.min(3,(t-last)/16.7);last=t;
 let m=S.fx==='auto'?sky.k==='clear'&&!sky.day?'stars':sky.k:S.fx;
 g.clearRect(0,0,w,h);
 if(m!==mode){mode=m;parts=Array.from({length:Math.round((COUNT[m]||40)*(small()?.5:1)*q_)},make)}
 const light=document.documentElement.classList.contains('light'),ink=light?'60,85,160':'220,232,255',px=par.x,py=par.y;
 if(puffKey!==ink){puffKey=ink;puff=Object.assign(document.createElement('canvas'),{width:128,height:128});const p=puff.getContext('2d'),gr=p.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,`rgba(${ink},1)`);gr.addColorStop(1,`rgba(${ink},0)`);p.fillStyle=gr;p.fillRect(0,0,128,128)}
 [[.12,.3,46],[.86,.22,30],[.78,.76,62]].forEach(([x,y,r],i)=>solid(x*w-px*60*(i+1)/2,y*h+Math.sin(t/1800+i*2)*18-py*40,r*(small()?.6:1),t/(3200+i*900)+i,`rgba(${ink},.22)`));
 for(const q of parts){const z=q.z,x=q.x*w-px*70*z,y=q.y*h-py*50*z;
  if(m==='snow'){q.y+=.0012*z*dt;q.x+=Math.sin(t/900+q.p)*.0004*dt;g.fillStyle=`rgba(${ink},${z*.85})`;g.beginPath();g.arc(x,y,z*3.4,0,7);g.fill()}
  else if(m==='rain'||m==='storm'){q.y+=.016*z*dt;q.x-=.0015*z*dt;g.strokeStyle=`rgba(${ink},${z*.5})`;g.lineWidth=z*1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x-3*z,y+18*z);g.stroke()}
  else if(m==='cloudy'||m==='fog'){q.x+=.0004*z*dt;const r=(m==='fog'?190:130)*z;g.globalAlpha=m==='fog'?.13:.11;g.drawImage(puff,x-r,y-r,r*2,r*2);g.globalAlpha=1}
  else if(m==='stars'){g.fillStyle=`rgba(${ink},${z*(.55+.45*Math.sin(t/600+q.p*3))})`;g.beginPath();g.arc(x,y,z*1.7,0,7);g.fill()}
  else{q.y-=.0004*z*dt;g.fillStyle=`rgba(255,190,70,${z*.55})`;g.beginPath();g.arc(x+Math.sin(t/1500+q.p)*14,y,z*3,0,7);g.fill()}
  if(q.y>1.05){q.y=-.05;q.x=R()}if(q.y<-.05)q.y=1.05;if(q.x>1.1)q.x=-.1;if(q.x<-.1)q.x=1.1}
 if(m==='storm'){if(R()<.003*dt)flash=1;if(flash>.02){g.fillStyle=`rgba(255,255,255,${flash*.22})`;g.fillRect(0,0,w,h);flash*=.85}}
 cost=cost*.9+(performance.now()-began)*.1;if(cost>7&&q_>.25){q_*=.7;cost=0;mode=''}}
window.fxSync=()=>{if(!raf)raf=requestAnimationFrame(frame)};
document.addEventListener('visibilitychange',fxSync);calm.addEventListener('change',fxSync);
(window.requestIdleCallback||setTimeout)(fxSync)})();

// Live system panel
(()=>{const info={},start=Date.now(),N=navigator;let fps=0;
const seen=()=>{const e=document.querySelector('[data-id=system]');if(!e||document.hidden||e.classList.contains('min'))return false;const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
function sample(){if(!seen())return;let n=0,t0;requestAnimationFrame(function f(t){t0??=t;if(t-t0<500){n++;requestAnimationFrame(f)}else fps=Math.round((n)*1000/(t-t0))})}
const gb=b=>(b/1073741824).toFixed(1)+' GB',ua=N.userAgent;
try{const x=document.createElement('canvas').getContext('webgl'),e=x.getExtension('WEBGL_debug_renderer_info');info.gpu=x.getParameter(e?e.UNMASKED_RENDERER_WEBGL:x.RENDERER)}catch{}
N.userAgentData?.getHighEntropyValues(['model','platformVersion']).then(v=>{info.os=`${N.userAgentData.platform} ${v.platformVersion}`;info.model=v.model}).catch(()=>{});
async function slow(){try{info.st=await N.storage.estimate()}catch{}try{info.bat=await N.getBattery()}catch{}
 try{info.loc=(await N.permissions.query({name:'geolocation'})).state}catch{}
 try{const d=await N.mediaDevices.enumerateDevices(),n=k=>d.filter(x=>x.kind===k).length;info.media=`${n('videoinput')} camera, ${n('audioinput')} mic, ${n('audiooutput')} speaker`}catch{}}
function paint(){const el=document.querySelector('#sys');if(!el||el.firstChild&&!seen())return;const c=N.connection,m=performance.memory,{bat,st}=info,up=Math.floor((Date.now()-start)/1000);
 const level=bat&&Math.round(bat.level*100),used=st?.quota?st.usage/st.quota*100:null,heap=m?m.usedJSHeapSize/m.jsHeapSizeLimit*100:null;
 const rate=(v,warn,bad)=>v>=bad?'bad':v>=warn?'warn':'ok';
 const sections=[
 ['Power',[['Battery',bat&&level+'%',bat&&(bat.charging||level>20?'ok':level>10?'warn':'bad'),level],['Charging',bat&&(bat.charging?'Yes':'No')]]],
 ['Network',[['Network',N.onLine?'Online':'Offline',N.onLine?'ok':'bad'],['Connection',c?.type],['Speed class',c?.effectiveType?.toUpperCase(),c&&(/2g/.test(c.effectiveType)?'warn':'ok')],['Downlink',c?.downlink&&c.downlink+' Mbps'],['Latency',c?.rtt!=null&&c.rtt+' ms',c?.rtt!=null&&rate(c.rtt,600,1500)],['Data saver',c&&(c.saveData?'On':'Off')]]],
 ['Performance',[['Tab memory',m&&Math.round(m.usedJSHeapSize/1048576)+' MB',m&&rate(heap,70,90),heap],['Device RAM',N.deviceMemory&&'about '+N.deviceMemory+' GB'],['CPU threads',N.hardwareConcurrency],['Frame rate',fps&&fps+' fps',fps&&(fps<20?'bad':fps<40?'warn':'ok')],['GPU',info.gpu]]],
 ['Storage',[['Site storage',st&&(st.usage/1048576).toFixed(1)+' MB',used!=null&&rate(used,80,95),used],['Browser allowance',st?.quota&&gb(st.quota)+' (not phone free space)']]],
 ['Device',[['Device',info.model],['Platform',info.os||N.platform],['Browser',/SamsungBrowser/.test(ua)?'Samsung Internet':/Edg/.test(ua)?'Edge':/Firefox|FxiOS/.test(ua)?'Firefox':N.brave?'Brave':/Chrome|CriOS/.test(ua)?'Chrome':/Safari/.test(ua)?'Safari':'Other'],['Screen',`${Math.round(screen.width*devicePixelRatio)} × ${Math.round(screen.height*devicePixelRatio)}`],['Language',N.language],['Time zone',Intl.DateTimeFormat().resolvedOptions().timeZone],['Session',`${Math.floor(up/60)}m ${up%60}s`]]],
 ['Access and features',[['Location access',info.loc&&{granted:'Allowed',denied:'Blocked',prompt:'Not yet allowed'}[info.loc],info.loc==='granted'?'ok':info.loc==='denied'?'warn':''],['Media devices',info.media],['Sharing',N.share?'Supported':'Not supported'],['Web NFC','NDEFReader' in window?'Supported':'Not supported']]]];
 const all=sections.flatMap(x=>x[1]),bad=all.filter(r=>r[1]&&r[2]==='bad'),warn=all.filter(r=>r[1]&&r[2]==='warn');
 const state=bad.length?'bad':warn.length?'warn':'ok',note=[...bad,...warn].map(r=>r[0]).join(', ');
 const out=`<p class="sys-top t-${state}"><i></i><strong>${{ok:'Healthy',warn:'Needs attention',bad:'Problem detected'}[state]}</strong><span>${note?'Check: '+note:'No issues in the available readings'}</span></p><div class="sys-grid">${sections.map(([title,list])=>{const rows=list.filter(r=>r[1]||r[1]===0);return rows.length?`<section><h3>${title}</h3><dl>${rows.map(([k,v,tone,p])=>`<div class="${tone?'t-'+tone:''}"><dt><i></i>${k}</dt><dd>${esc(v)}</dd>${p!=null&&p!==false?`<meter min="0" max="100" value="${Math.round(p)}" aria-label="${k}"></meter>`:''}</div>`).join('')}</dl></section>`:''}).join('')}</div>`;
 if(el.innerHTML!==out)el.innerHTML=out}
window.paintSys=paint;slow().then(paint);setInterval(paint,3000);setInterval(()=>{if(seen()){slow();sample()}},15000);setTimeout(sample,2000);
document.addEventListener('click',e=>{if(e.target.id==='native')location.assign(intent('sys=1',location.origin+'/?launcher=missing'))})})();

// Packed layout: natural heights, shortest slot first, then stretch to close gaps
(()=>{const grid=document.querySelector('#grid');
if(!S.wideSys){const w=S.d.find(x=>x.id==='system');if(w){w.s=4;S.wideSys=true;save();render()}}
const splits={};
window.pack=()=>{const all=[...grid.children],W=grid.clientWidth,gap=S.gap,bs=getComputedStyle(document.body),room=innerWidth-parseFloat(bs.paddingLeft)-parseFloat(bs.paddingRight),cols=isHome()?1:room>1000?4:room>650?2:1;let top=0;
 const place=(el,x,y,w)=>Object.assign(el.style,{position:'absolute',left:x+'px',top:y+'px',width:w+'px',height:''});
 // contiguous split into k columns with the smallest tallest column, keeping the chosen order
 const split=(h,k)=>{let best,score=Infinity;(function go(i,left,cuts){if(left===1){const c=[...cuts,h.length];let p=0,max=0,sq=0;for(const e of c){const t=h.slice(p,e).reduce((a,v)=>a+v+gap,0);max=Math.max(max,t);sq+=t*t;p=e}const v=max*1e7+sq;if(v<score){score=v;best=c}return}
   for(let e=i+1;e<=h.length-left+1;e++)go(e,left-1,[...cuts,e])})(0,k,[]);return best};
 const band=list=>{if(!list.length)return;const k=Math.min(cols,list.length);
  for(const el of list)place(el,0,0,(W-gap*(k-1))/k);
  let p=0;const key=k+':'+list.map(el=>el.dataset.id),typing=document.activeElement?.classList.contains('note-text');
  const cuts=typing&&splits[key]||(splits[key]=split(list.map(el=>el.offsetHeight),k));const columns=cuts.map(e=>list.slice(p,p=e));
  const weight=columns.map(c=>Math.max(...c.map(el=>el.classList.contains('s2')?1.4:1))),total=weight.reduce((a,v)=>a+v,0);
  let x=0;const done=columns.map((c,i)=>{const w=(W-gap*(k-1))*weight[i]/total;for(const el of c)place(el,x,0,w);x+=w+gap;const h=c.map(el=>el.offsetHeight);return{c,h,sum:h.reduce((a,v)=>a+v,0)+gap*(c.length-1)}});
  const tall=Math.max(...done.map(d=>d.sum));
  for(const{c,h}of done){let y=top;c.forEach((el,i)=>{el.style.top=y+'px';y+=h[i]+gap})}
  top+=tall+gap};
 let run=[];for(const el of all){if(cols>1&&el.matches('.s4, .row')){band(run);run=[];place(el,0,top,W);top+=el.offsetHeight+gap}else run.push(el)}
 band(run);grid.style.height=Math.max(0,top-gap)+'px'};
const full=window.pack;let sig='',queued=0,width=0;
const measure=()=>[...grid.children].map(el=>{let h=el.className;for(const c of el.children)h+=','+c.offsetHeight;return el.dataset.id+h}).join(';');
window.pack=()=>{full();sig=measure();width=grid.clientWidth};
const check=()=>{queued||=requestAnimationFrame(()=>{queued=0;if(grid.clientWidth!==width||measure()!==sig)pack()})};
new MutationObserver(check).observe(grid,{childList:true,subtree:true,characterData:true});
new ResizeObserver(check).observe(grid.parentElement);
document.addEventListener('pointerup',check);document.fonts?.ready.then(()=>pack());pack()})();
// Edit mode is started from Settings and ended with the floating Done button
(()=>{const done=Object.assign(document.createElement('button'),{type:'button',id:'bDone',textContent:'Done',hidden:true});document.body.append(done);
function edit(on){on?document.body.dataset.edit='1':delete document.body.dataset.edit;done.hidden=!on;render()}
done.addEventListener('click',()=>edit(false));
document.addEventListener('click',e=>{if(e.target.id!=='editLayout')return;document.querySelector('#set').close();edit(true)})})();
// Sun/moon theme toggle and icon-only header
(()=>{const t=Object.assign(document.createElement('button'),{type:'button',id:'bTheme'});document.querySelector('#bSet').before(t);
const label=()=>{const light=document.documentElement.classList.contains('light'),x=light?'Switch to dark theme':'Switch to light theme';t.title=x;t.textContent=x};
t.addEventListener('click',()=>{S.theme=document.documentElement.classList.contains('light')?'dark':'light';save();render()});
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['class']});label();
for(const[id,n]of[['bPal','Commands'],['bSet','Settings'],['bFull','Full screen']])document.querySelector('#'+id).title=n})();
// Multi-note workspace
const DESTS={local:'Nebula Notepad',gdocs:'Google Docs',file:'Text file (Notepad)'};
const canFile=!!window.showSaveFilePicker,NOTE_DEF={dest:'local',on:{local:true,gdocs:true,file:true},w:360,h:96,mw:720,mh:420,auto:true};
function noteCfg(){const c={...NOTE_DEF,...S.noteCfg};c.on={...NOTE_DEF.on,...c.on,local:true};
 const n=(v,a,b)=>Math.min(b,Math.max(a,+v||a));c.w=n(c.w,220,1200);c.h=n(c.h,60,800);c.mw=n(c.mw,c.w,1200);c.mh=n(c.mh,c.h,1000);return c}
const destList=()=>Object.keys(DESTS).filter(d=>noteCfg().on[d]&&(d!=='file'||canFile));
// With a passcode, notes exist in plain form only in vNotes (memory). S.noteVault holds the AES-GCM ciphertext.
let vKey=null,vNotes=[],vSalt='',sealing=Promise.resolve(),idleT=0,hiddenAt=0,fails=0,waitUntil=0,lockMsg='',docPick=null;
const vaulted=()=>!!S.noteVault?.data;
const locked=()=>vaulted()&&(!vKey||S.noteVault.salt!==vSalt);
const notes_=()=>vaulted()?(locked()?[]:vNotes):S.noteList;
const setNotes=l=>vaulted()?vNotes=l:S.noteList=l;
const openNotes=()=>notes_().filter(n=>n.open);
function newNote(text='',from){const c=noteCfg(),n={id:'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:from?from.title+' copy':'Note '+(notes_().length+1),text,dest:from?.dest||(destList().includes(c.dest)?c.dest:'local'),w:from?.w||0,h:from?.h||0,v:text?1:0,sv:0,open:true};
 notes_().push(n);S.noteAt=n.id;return n}
if(!S.notesReady&&!vaulted()){if(S.notes&&!S.noteList.length){const n=newNote(S.notes);n.dest='local';n.title='My note'}S.notesReady=true;save()}
const cur=()=>{const l=openNotes();return l.find(n=>n.id===S.noteAt)||l[0]};
const nroot=Object.assign(document.createElement('div'),{className:'notes'});
const state={},timers={},running={};
function status(n){if(state[n.id])return state[n.id];if(window.saveFailed)return['error','Error: browser storage is full'];
 if(n.dest==='local')return['saved','Saved on this device'];
 return n.sv===n.v&&n.v?['saved','Saved to '+DESTS[n.dest]]:['unsaved','Unsaved to '+DESTS[n.dest]+' (kept on this device)']}
function mark_(n,kind,text){if(kind)state[n.id]=[kind,text];else delete state[n.id];if(cur()?.id===n.id){const e=nroot.querySelector('.nstat');if(e){const[k,t]=status(n);e.className='nstat '+k;e.textContent=t}}}
// ---- passcode lock ----
const b64=b=>{let t='';for(const x of new Uint8Array(b))t+=String.fromCharCode(x);return btoa(t)},un64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function derive(pass,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:un64(salt),iterations:310000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function encrypt(key,salt,list){const iv=crypto.getRandomValues(new Uint8Array(12));
 return{salt,iv:b64(iv),data:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(list))))}}
const decrypt=async(key,v)=>JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(v.iv)},key,un64(v.data))));
// write changes: plain mode saves S, locked mode re-encrypts first (in order, latest wins)
function persist(){if(!vaulted())return save();
 if(locked())return;const key=vKey,salt=vSalt,list=vNotes;
 return sealing=sealing.then(async()=>{const v=await encrypt(key,salt,list);if(S.noteVault.salt!==salt)return;S.noteVault=v;S.noteList=[];S.notes='';save();flush()}).catch(()=>{window.saveFailed=true})}
function lockNotes(){if(!vKey)return;openNotes().forEach(n=>saveNote(n));persist();
 vKey=null;vNotes=[];vSalt='';docPick=null;lockMsg='';for(const k in timers)clearTimeout(timers[k]);for(const k in state)delete state[k];
 paintNotes();window.pack?.()}
async function unlock(pass){const v=S.noteVault;if(Date.now()<waitUntil)throw Error('Too many attempts. Wait '+Math.ceil((waitUntil-Date.now())/1000)+' seconds.');
 const key=await derive(pass,v.salt);let list;
 try{list=await decrypt(key,v)}catch{if(++fails>=5){fails=0;waitUntil=Date.now()+30000}throw Error('Wrong passcode.')}
 fails=0;vKey=key;vSalt=v.salt;vNotes=list;
 // plain notes that arrived from an older copy or a sync are folded into the encrypted set
 if(S.noteList.length){for(const n of S.noteList)if(!vNotes.some(x=>x.id===n.id))vNotes.push(n);await persist()}
 idle();openNotes().forEach(queue)}
async function setPass(pass){const salt=b64(crypto.getRandomValues(new Uint8Array(16))),key=await derive(pass,salt),list=notes_();
 S.noteVault=await encrypt(key,salt,list);vKey=key;vSalt=salt;vNotes=list;S.noteList=[];S.notes='';save();flush();idle()}
async function checkPass(pass){try{await decrypt(await derive(pass,S.noteVault.salt),S.noteVault);return true}catch{return false}}
function idle(){clearTimeout(idleT);if(vKey)idleT=setTimeout(lockNotes,300000)}
for(const ev of['keydown','pointerdown'])document.addEventListener(ev,idle,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else if(hiddenAt&&Date.now()-hiddenAt>30000)lockNotes()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-min]');if(b&&b.closest('.w')?.dataset.id==='notes')lockNotes()},true);

function gline(){const e=nroot.querySelector('.gstat');if(!e)return;const g=window.gdocs?.state()||{kind:'error',text:'Google integration did not load.'};
 const b=(a,t)=>`<button type="button" data-n="${a}">${t}</button>`;
 e.className='gstat is-'+g.kind;e.innerHTML=`<span role="status">${esc(g.text)}</span>`+(g.kind==='ok'?b('import','Open a Google Doc'):g.kind==='checking'?'':(window.gdocs?.on()?b('connect','Reconnect')+b('check','Check connection'):window.gdocs?.ready?b('connect','Connect Google'):''))}
window.addEventListener('gstate',()=>{gline();window.pack?.()});

function paintNotes(){if(locked()){nroot.innerHTML=`<form class="nlock"><p><b>Notes are locked</b></p><input type="password" data-nf="pc" autocomplete="current-password" aria-label="Notes passcode" placeholder="Passcode" required><button>Unlock</button><p class="nstat error" role="alert">${esc(lockMsg)}</p><button type="button" data-n="forgot">Forgot passcode</button></form>`;return}
 const l=openNotes(),n=cur(),shut=notes_().filter(x=>!x.open);if(n)S.noteAt=n.id;
 const opt=(v,t,on)=>`<option value="${esc(v)}" ${on?'selected':''}>${esc(t)}</option>`,btn=(a,t,label=t)=>`<button type="button" data-n="${a}" aria-label="${label}">${t}</button>`;
 const top=`<div class="nbar">${btn('new','+ New')}${l.length?`<select data-nf="at" aria-label="Open notes">${l.map(x=>opt(x.id,x.title||'Untitled',x===n)).join('')}</select><small>${l.indexOf(n)+1} of ${l.length}</small>${btn('next','›','Next note')}`:''}${shut.length?`<select data-nf="reopen" aria-label="Closed notes">${opt('','Closed ('+shut.length+')')}${shut.map(x=>opt(x.id,x.title||'Untitled')).join('')}</select>`:''}</div>`;
 const lockBtn=vaulted()?btn('lock','Lock'):'';
 const picker=docPick?`<div class="dpick"><p>${docPick.note}</p>${docPick.files.map(f=>`<button type="button" data-n="doc" data-id="${esc(f.id)}" data-name="${esc(f.name)}">${esc(f.name)}</button>`).join('')||'<p>No documents found.</p>'}${btn('nodoc','Cancel')}</div>`:'';
 const gbox=n?.dest==='gdocs'||(!n&&destList().includes('gdocs'))?'<div class="gstat"></div>':'';
 if(!n){nroot.innerHTML=top+'<p>No open notes.</p>'+gbox+picker+`<div class="nrow">${lockBtn}</div>`;gline();return}
 const dests=destList().includes(n.dest)?destList():[n.dest,...destList()],[k,t]=status(n);
 nroot.innerHTML=`${top}<div class="note"><div class="nrow"><input data-nf="title" value="${esc(n.title)}" aria-label="Note title" maxlength="80"><select data-nf="dest" aria-label="Save destination">${dests.map(d=>opt(d,DESTS[d],d===n.dest)).join('')}</select></div>
 <textarea class="note-text" data-nf="text" aria-label="Note" placeholder="Write a note">${esc(n.text)}</textarea><div class="nrow"><span class="nstat ${k}" role="status">${esc(t)}</span></div>${gbox}${picker}
 <div class="nrow">${lockBtn}${n.dest==='local'?'':btn('save','Save')}${btn('dup','Duplicate')}${btn('close','Close')}${btn('del','Delete')}${btn('small','−','Smaller')}${btn('big','+','Larger')}${n.w||n.h?btn('fit','Auto size'):''}</div></div>`;
 gline();requestAnimationFrame(fit)}
function fit(){const n=cur(),ta=nroot.querySelector('textarea');if(!n||!ta||!ta.isConnected)return;const c=noteCfg(),y=scrollY;
 const max=Math.max(60,Math.min(c.mh,Math.round(innerHeight*.6))),base=Math.min(n.h||c.h,max),before=ta.offsetHeight;
 ta.style.height=base+'px';const need=ta.scrollHeight+2,h=c.auto?Math.min(max,Math.max(base,need)):base;ta.style.height=h+'px';ta.style.overflowY=need>h?'auto':'hidden';
 const w=n.w||(c.auto&&need>max?c.mw:c.w);nroot.querySelector('.note').style.width=`min(${w}px,100%)`;
 ta.dataset.nh=ta.offsetHeight;ta.dataset.nw=ta.offsetWidth;if(scrollY!==y)scrollTo(scrollX,y);if(before!==ta.offsetHeight)window.pack?.()}
window.noteFocus=()=>{const a=document.activeElement;return nroot.contains(a)&&a.dataset.nf?{a,s:a.selectionStart,e:a.selectionEnd}:null};
window.noteMount=f=>{const slot=$('#notes');if(!slot)return;slot.append(nroot);if(f){f.a.focus({preventScroll:true});if(f.s!=null)f.a.setSelectionRange(f.s,f.e)}fit()};
// file handles cannot go in localStorage, so they are kept in IndexedDB
const idb=(mode,fn)=>new Promise((ok,no)=>{const o=indexedDB.open('neb-files',1);o.onupgradeneeded=()=>o.result.createObjectStore('h');o.onerror=()=>no(o.error);
 o.onsuccess=()=>{const t=o.result.transaction('h',mode),r=fn(t.objectStore('h'));t.oncomplete=()=>{o.result.close();ok(r.result)};t.onerror=()=>no(t.error)}});
async function writeFile(n,asked){let h=await idb('readonly',s=>s.get(n.id));
 if(!h){if(!asked)throw Error('Press Save to choose a file');h=await showSaveFilePicker({suggestedName:(n.title||'note').replace(/[\\/:*?"<>|]/g,'-')+'.txt',types:[{description:'Text',accept:{'text/plain':['.txt']}}]});await idb('readwrite',s=>s.put(h,n.id))}
 if(await h.queryPermission({mode:'readwrite'})!=='granted'&&(!asked||await h.requestPermission({mode:'readwrite'})!=='granted'))throw Error('Press Save to allow file access');
 const w=await h.createWritable();await w.write(n.text);await w.close()}
async function writeDoc(n){const G=window.gdocs;if(!G)throw Error('Google integration did not load');if(!navigator.onLine)throw Error('You are offline');
 await G.verify();
 const F='https://www.googleapis.com/drive/v3/files',U='https://www.googleapis.com/upload/drive/v3/files';
 if(!n.docId){ // look for a document an earlier, interrupted save may have created
  const q=encodeURIComponent(`appProperties has { key='nebulaNote' and value='${n.id}' } and trashed=false`);n.docId=(await G.api(F+'?q='+q+'&fields=files(id)')).files?.[0]?.id}
 const b='neb'+Date.now(),meta={name:n.title||'Untitled',...(n.docId?{}:{mimeType:'application/vnd.google-apps.document',appProperties:{nebulaNote:n.id}})};
 const body=`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${b}\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n${n.text}\r\n--${b}--`;
 try{const r=await G.api(U+(n.docId?'/'+n.docId:'')+'?uploadType=multipart&fields=id',{method:n.docId?'PATCH':'POST',body,type:'multipart/related; boundary='+b});n.docId=r.id}
 catch(x){if(x.status===404&&n.docId){delete n.docId;throw Error('The document was deleted. Press Save to make a new one')}
  throw x}}
async function saveNote(n,asked){clearTimeout(timers[n.id]);if(n.dest==='local'||running[n.id])return;
 if(!asked&&(n.sv===n.v||!n.v))return;running[n.id]=true;const v=n.v,dest=n.dest;mark_(n,'saving','Saving to '+DESTS[dest]+'…');
 try{if(dest==='file')await writeFile(n,asked);else await writeDoc(n);if(n.dest===dest){n.sv=v;mark_(n)}persist();if(n.v!==v)queue(n)}
 catch(x){mark_(n,'error',x.name==='AbortError'?'Not saved. Your text is safe on this device.':`Not saved to ${DESTS[dest]}. ${x.message||'Save failed.'}`)}
 finally{running[n.id]=false}}
function queue(n){clearTimeout(timers[n.id]);if(n.dest!=='local')timers[n.id]=setTimeout(()=>saveNote(n),2500)}
function changed(n){n.v++;delete state[n.id];persist();mark_(n);queue(n)}
function show(id){S.noteAt=id;persist();paintNotes();window.pack?.();if(!S.still&&!matchMedia('(prefers-reduced-motion:reduce)').matches)nroot.querySelector('.note')?.animate([{opacity:0,transform:'translateY(8px) scale(.98)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-out'})}
function nextNote(){const l=openNotes();if(l.length<2)return;const i=l.indexOf(cur());window.fbNote?.();show(l[(i+1)%l.length].id)}
nroot.addEventListener('input',e=>{const n=cur(),f=e.target.dataset.nf;if(!n)return;
 if(f==='text'){n.text=e.target.value;changed(n);fit();const b=e.target.getBoundingClientRect().bottom;if(b>innerHeight-110&&e.target.selectionStart===n.text.length)scrollBy(0,b-innerHeight+110)}
 else if(f==='title'){n.title=e.target.value;changed(n);const o=nroot.querySelector('[data-nf=at] option:checked');if(o)o.textContent=n.title||'Untitled'}});
nroot.addEventListener('change',e=>{const n=cur(),f=e.target.dataset.nf,v=e.target.value;
 if(f==='at')show(v);else if(f==='reopen'&&v){notes_().find(x=>x.id===v).open=true;show(v)}
 else if(f==='dest'&&n){n.dest=v;n.sv=0;n.v=Math.max(1,n.v);delete state[n.id];persist();paintNotes();window.pack?.();if(v==='gdocs')window.gdocs?.verify(true).then(()=>queue(n),()=>{});else queue(n)}});
nroot.addEventListener('submit',async e=>{const i=e.target.querySelector('[type=password]');if(!i)return;
 try{lockMsg='';await unlock(i.value)}catch(x){lockMsg=x.message}paintNotes();window.pack?.()});
async function importAct(a,el){const G=window.gdocs;
 try{if(a==='import'){const r=await G.choose();if(!r)return;
   if(r.files){docPick={files:r.files,note:'Only documents created by Nebula are listed. Add googleApiKey to config.js to choose any document.'};paintNotes();window.pack?.();return}
   el={dataset:r}}
  const{id,name}=el.dataset,text=await G.read(id);if(locked())return;
  // imported as a copy kept on this device: writing plain text back would strip the original's formatting
  const x=newNote(text.replace(/^\uFEFF/,''));x.title=name.slice(0,80);x.dest='local';docPick=null;show(x.id)}
 catch(x){alert(x.message)}}
nroot.addEventListener('click',e=>{const t=e.target.closest('[data-n]'),a=t?.dataset.n,n=cur();if(!a)return;
 if(a==='forgot'){if(prompt('A forgotten passcode cannot be recovered. Type DELETE to erase all notes on this device and remove the lock.')!=='DELETE')return;S.noteVault={};S.noteList=[];S.notes='';save();flush();paintNotes();return window.pack?.()}
 if(locked())return;
 if(a==='lock')return lockNotes();
 if(a==='check')return window.gdocs?.verify(true).catch(()=>{});
 if(a==='import'||a==='doc')return importAct(a,t);
 if(a==='nodoc'){docPick=null;paintNotes();return window.pack?.()}
 if(a==='new'){const x=newNote();show(x.id);nroot.querySelector('textarea').focus({preventScroll:true});return}
 if(a==='next')return nextNote();if(a==='connect')return window.gdocs?.connect();if(!n)return;
 if(a==='save')return saveNote(n,true);
 if(a==='dup')return show(newNote(n.text,n).id);
 if(a==='close'){saveNote(n);nextNote();n.open=false}
 else if(a==='del'){if(!confirm(`Delete "${n.title}" from Nebula?${n.docId||n.dest==='file'?' The saved document or file is not deleted.':''}`))return;clearTimeout(timers[n.id]);setNotes(notes_().filter(x=>x!==n));idb('readwrite',s=>s.delete(n.id)).catch(()=>{});if(!notes_().length)S.notes=''}
 else if(a==='fit'){n.w=n.h=0}
 else{const ta=nroot.querySelector('textarea'),d=a==='big'?60:-60,c=noteCfg();n.h=Math.min(c.mh,Math.max(60,ta.offsetHeight+d));n.w=Math.min(c.mw,Math.max(220,ta.offsetWidth+d))}
 show(cur()?.id||'')});
// manual resize by the corner handle
document.addEventListener('pointerup',()=>{const ta=nroot.querySelector('textarea'),n=cur();if(!ta?.dataset.nh||!n)return;
 const dh=Math.abs(ta.offsetHeight-ta.dataset.nh),dw=Math.abs(ta.offsetWidth-ta.dataset.nw);if(dh<4&&dw<4)return;const c=noteCfg();
 if(dh>=4)n.h=Math.min(c.mh,ta.offsetHeight);if(dw>=4){n.w=Math.min(c.mw,ta.offsetWidth);ta.style.width=''}persist();fit()});
// swipe on the note's top bar only, so text selection and scrolling are untouched
let nsw=null;
nroot.addEventListener('pointerdown',e=>{if(!e.target.closest('.nbar'))return;e.stopPropagation();nsw=S.noteSwipe&&e.pointerType!=='mouse'&&!e.target.closest('button,select')?{x:e.clientX,y:e.clientY}:null});
document.addEventListener('pointerup',e=>{if(!nsw)return;const dx=e.clientX-nsw.x,dy=e.clientY-nsw.y;nsw=null;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy))nextNote()});
function noteSettings(){const c=noteCfg(),num=(k,t)=>`<label>${t} <input type="number" data-ns="${k}" value="${c[k]}"></label>`;
 const pw=(id,t)=>`<label>${t} <input type="password" id="${id}" autocomplete="new-password"></label>`,lb=(a,t)=>`<button type="button" data-lk="${a}">${t}</button>`;
 const lockUi=vaulted()?`<p>Notes passcode: on (notes are encrypted on this device)</p>${pw('lkOld','Current passcode')}${pw('lkNew','New passcode')}${pw('lkRep','Repeat new passcode')}${lb('change','Change passcode')} ${lb('off','Remove passcode')}`
  :`<p>Notes passcode: off</p>${pw('lkNew','New passcode (6 or more characters)')}${pw('lkRep','Repeat passcode')}${lb('on','Turn on passcode')}<p class="hint">Notes are encrypted with it. A forgotten passcode cannot be recovered.</p>`;
 return `<div id="noteBox">${lockUi}<label>Default destination <select data-ns="dest">${destList().map(d=>`<option value="${d}" ${c.dest===d?'selected':''}>${DESTS[d]}</option>`).join('')}</select></label>
 <p>Destinations</p>${Object.entries(DESTS).map(([d,t])=>`<label><input type="checkbox" data-non="${d}" ${c.on[d]&&(d!=='file'||canFile)?'checked':''} ${d==='local'||d==='file'&&!canFile?'disabled':''}> ${t}${d==='file'&&!canFile?' (not supported in this browser)':''}</label>`).join('')}
 ${num('w','Initial width (px)')}${num('h','Initial height (px)')}${num('mw','Maximum width (px)')}${num('mh','Maximum height (px)')}
 <label><input type="checkbox" data-ns="auto" ${c.auto?'checked':''}> Automatic expansion</label><label><input type="checkbox" data-s="noteSwipe" ${S.noteSwipe?'checked':''}> Swipe the note bar to change note</label>
 <div class="nprev" aria-label="Size preview"><div style="width:${c.mw/12}%;height:${c.mh/5}px"><div style="width:${c.w/c.mw*100}%;height:${c.h/c.mh*100}%"></div></div></div><small>Inner box: initial size. Outer box: maximum.</small>
 <button type="button" data-nreset>Reset note sizes to default</button></div>`}
document.addEventListener('click',async e=>{const a=e.target.dataset.lk;if(!a)return;const val=i=>$('#'+i)?.value||'';
 if(!crypto.subtle)return alert('The passcode needs a secure (https) connection.');
 if(a!=='on'&&!await checkPass(val('lkOld')))return alert('The current passcode is wrong.');
 if(a==='off'){if(locked())await unlock(val('lkOld'));await sealing;S.noteList=vNotes;S.noteVault={};vKey=null;vNotes=[];save();flush()}
 else{const p=val('lkNew');if(p.length<6)return alert('Use at least 6 characters.');if(p!==val('lkRep'))return alert('The two passcodes do not match.');
  if(a==='change'&&locked())await unlock(val('lkOld'));await sealing;await setPass(p)}
 redraw();paintNotes();window.pack?.();alert(a==='off'?'Passcode removed.':'Passcode saved.')});
function applyCfg(k,v){S.noteCfg={...noteCfg(),[k]:v};S.noteCfg=noteCfg();redraw();paintNotes();window.pack?.()}
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(d.ns)applyCfg(d.ns,t.type==='checkbox'?t.checked:t.value);else if(d.non)applyCfg('on',{...noteCfg().on,[d.non]:t.checked})});
document.addEventListener('click',e=>{if(!('nreset'in e.target.dataset))return;const{dest,on}=noteCfg();S.noteCfg={dest,on};for(const n of notes_())n.w=n.h=0;persist();redraw();paintNotes();window.pack?.()});
addEventListener('resize',()=>requestAnimationFrame(fit));
addEventListener('online',()=>openNotes().forEach(queue));
window.fbNote=()=>fb('switch');
body.notes=()=>'<div id="notes"></div>';
paintNotes();gridHtml='';render();openNotes().forEach(queue);
// ---- From Homelauncher Nebula: minimal mode, analog clock, recent/frequent apps ----
const MINI={clock:'Clock',analog:'Analog clock',date:'Date',search:'Search bar',list:'App list',icons:'App icons'};
const mini=()=>({bg:'black',clock:true,analog:true,date:true,search:true,list:true,icons:false,show:'fav',...S.mini});
const miniBox=Object.assign(document.createElement('section'),{id:'mini',hidden:true});$('#search').after(miniBox);
function analog(n){const h=(n.getHours()%12+n.getMinutes()/60)*30,m=n.getMinutes()*6,line=(a,len,w)=>`<line x1="50" y1="50" x2="50" y2="${50-len}" stroke-width="${w}" transform="rotate(${a} 50 50)"/>`;
 return `<svg class="aclock" viewBox="0 0 100 100" role="img" aria-label="${n.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:S.h12})}"><circle cx="50" cy="50" r="46"/>${Array.from({length:12},(_,i)=>`<line x1="50" y1="6" x2="50" y2="${i%3?9:12}" transform="rotate(${i*30} 50 50)"/>`).join('')}${line(h,24,3.5)}${line(m,36,2)}<circle class="pin" cx="50" cy="50" r="2.5"/></svg>`}
function miniApps(){const a=apps(),how=mini().show,u=S.used||{};
 if(how==='fav')return S.fav.map(x=>a.find(y=>y.u===x)).filter(Boolean);
 const all=[...a].sort((x,y)=>az(x.n,y.n));if(how==='all')return all;
 const k=how==='recent'?'t':'n';return all.filter(x=>u[x.u]).sort((x,y)=>u[y.u][k]-u[x.u][k]).slice(0,12)}
let miniHtml='',clockKey='';
function miniClock(){const n=new Date(),c=mini(),min=S.mode==='minimal',key=[min,S.clockStyle,S.h12,c.clock,c.analog,c.date,n.getHours(),n.getMinutes()].join();
 const face=$('#time');
 if(face&&S.clockStyle==='analog'){if(face.dataset.k!==key){face.dataset.k=key;face.innerHTML=analog(n)}}
 else if(face&&face.dataset.k){delete face.dataset.k;face.textContent=n.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:S.h12})}
 const t=$('#mclock');if(!t||key===clockKey&&t.childNodes.length)return;clockKey=key;
 t.innerHTML=(c.clock?c.analog?analog(n):`<p class="mtime">${n.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:S.h12})}</p>`:'')+(c.date?`<p>${n.toLocaleDateString([],{weekday:'long',day:'numeric',month:'long'})}</p>`:'')}
window.miniSync=()=>{const min=S.mode==='minimal',c=mini(),r=document.documentElement;
 r.dataset.mode=min?'minimal':'';r.dataset.bg=min?c.bg:'';r.dataset.nosearch=min&&!c.search?'1':'';
 if(min&&c.bg!=='theme'){r.classList.toggle('light',c.bg==='white')}
 document.querySelector('meta[name=theme-color]').content=min?(c.bg==='white'?'#ffffff':c.bg==='black'?'#000000':'#0c1030'):'#0c1030';
 miniBox.hidden=!min;if(!min){miniHtml='';return}
 const l=c.list?miniApps():[];
 const html=`<div id="mclock"></div><nav class="mlist${c.icons?' grid':''}" aria-label="Apps">${l.map(a=>`<a href="${esc(safe(a.u))}" data-u="${esc(a.u)}">${c.icons?logo(a):''}<span>${esc(a.n)}</span></a>`).join('')||(c.list?'<p>Star apps in the Apps menu, or choose another list in Settings.</p>':'')}</nav>`;
 if(html!==miniHtml){miniBox.innerHTML=miniHtml=html;clockKey=''}miniClock()};
setInterval(miniClock,1000);
function modeEditor(){const c=mini(),pick=(k,label,v,opts)=>`<label>${label} <select data-mode="${k}">${opts.map(([o,t])=>`<option value="${o}" ${v===o?'selected':''}>${t}</option>`).join('')}</select></label>`;
 return `<div id="modeBox">${pick('mode','Mode',S.mode||'full',[['full','Full Nebula'],['minimal','Minimal']])}${pick('clockStyle','Dashboard clock',S.clockStyle||'digital',[['digital','Digital'],['analog','Analog']])}
 <p>Minimal mode</p>${pick('bg','Background',c.bg,[['black','Pure black'],['white','Pure white'],['theme','Current theme']])}${pick('show','App list shows',c.show,[['fav','Favorites'],['all','All apps, A to Z'],['recent','Recently used'],['count','Frequently used']])}
 ${Object.entries(MINI).map(([k,t])=>`<label><input type="checkbox" data-mode="${k}" ${c[k]?'checked':''}> ${t}</label>`).join('')}
 <button type="button" id="clrUse">Clear usage history</button></div>`}
document.addEventListener('change',e=>{const k=e.target.dataset.mode;if(!k)return;const v=e.target.type==='checkbox'?e.target.checked:e.target.value;
 if(k==='mode'||k==='clockStyle')S[k]=v;else S.mini={...mini(),[k]:v};redraw()});
document.addEventListener('click',e=>{if(e.target.id==='clrUse'){S.used={};redraw()}});
// settings() is extended rather than rewritten: the new block joins the General tab
const openSettings=settings;
settings=function(){openSettings();$('#set .tabs').insertAdjacentHTML('afterend',modeEditor());$('#modeBox').dataset.g='General';show_tab()};

// ---- Add your own website, app or shortcut ----
if(!window.NebulaNative?.apps){
 const dlg=Object.assign(document.createElement('dialog'),{id:'addDlg'});dlg.setAttribute('aria-label','Add an app');document.body.append(dlg);
 const plus=Object.assign(document.createElement('button'),{type:'button',id:'bAdd',textContent:'Add app',title:'Add a website, app or shortcut'});$('#bSet').before(plus);
 const clean=v=>v.replace(/[<>&"'|\n\r]/g,'').trim().slice(0,40);
 plus.addEventListener('click',()=>{const cats=[...new Set([...apps().map(a=>a.c),...S.panels])].sort(az);
  dlg.innerHTML=`<form id="addF"><h2>Add app</h2><label>Name <input name="n" maxlength="40" required></label><label>Web address <input name="u" inputmode="url" placeholder="example.com" autocapitalize="none" required></label>
  <label>Category <select name="c">${cats.map(c=>`<option>${esc(c)}</option>`).join('')}<option value="">New category…</option></select></label>
  <label hidden>New category <input name="nc" maxlength="30"></label><label><input type="checkbox" name="fav" checked> Also add to Favorites, in this category</label>
  <p class="hint" role="alert"></p><button>Add</button> <button type="button" data-cancel>Cancel</button></form>`;
  const f=dlg.firstChild,sync=()=>{const isNew=!f.c.value;f.nc.parentElement.hidden=!isNew;f.nc.required=isNew};f.c.addEventListener('change',sync);sync();dlg.showModal()});
 dlg.addEventListener('click',e=>{if('cancel'in e.target.dataset)dlg.close()});
 dlg.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();const f=e.target,err=t=>f.querySelector('.hint').textContent=t;
  const name=clean(f.n.value),cat=clean(f.c.value||f.nc.value);let url;
  try{const x=new URL(safe(f.u.value.trim()));if(!x.hostname.includes('.')||x.username)throw 0;url=x.href.replace(/\|/g,'%7C')}catch{return err('Enter a valid web address.')}
  if(!name||!cat)return err('Enter a name and a category.');
  if(apps().some(a=>a.u===url))return err('That address is already added.');
  addApp(cat,name,url);
  if(f.fav.checked){S.fav=[...S.fav,url];const g=cleanG(cat);S.favGroup={...S.favGroup,[url]:g}}
  dlg.close();save();render()})}
render();
(()=>{const pg=Object.assign(document.createElement('nav'),{id:'pager'});pg.setAttribute('aria-label','Screens');
pg.innerHTML='<button type="button" data-view="home">Home</button><button type="button" data-view="more">Everything else</button>';
$('#search').after(pg);pg.addEventListener('click',e=>{const v=e.target.dataset.view;if(v)goView(v)});
// swipe left for everything else, right for home; controls and horizontally swiped areas are left alone
let p=null;
document.addEventListener('touchstart',e=>{p=null;const t=e.target;if(e.touches.length>1||document.body.dataset.edit||t.closest('input,textarea,select,dialog,#side,#dock,.fp,.nbar,.sbar,.w:has([data-next])'))return;
 for(let n=t;n&&n!==document.body;n=n.parentElement)if(n.scrollWidth>n.clientWidth+4&&/auto|scroll/.test(getComputedStyle(n).overflowX))return;
 p={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
document.addEventListener('touchend',e=>{if(!p)return;const dx=e.changedTouches[0].clientX-p.x,dy=e.changedTouches[0].clientY-p.y;p=null;
 if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy)){e.preventDefault();goView(dx<0?'more':'home')}});
// a Settings switch to turn the simple home off
const open=settings;settings=function(){open();const box=$('#modeBox');box?.insertAdjacentHTML('afterbegin',`<label><input type="checkbox" id="simpleHome" ${S.simple!==false?'checked':''}> Simple home screen</label>`)};
document.addEventListener('change',e=>{if(e.target.id!=='simpleHome')return;S.simple=e.target.checked;view='home';redraw()});
render()})();