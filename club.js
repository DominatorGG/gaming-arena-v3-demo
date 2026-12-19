(()=>{
const $=s=>document.querySelector(s),d=$('dialog'),view=$('#panel'),key='ga-practice-v3'
const games={'Valorant':['1v1 Custom','2v2 Custom','3v3 Custom','4v4 Custom','5v5 Custom','1v1 Deathmatch','Spike Rush'],'CS:GO':['1v1 Custom','Wingman','Aim Map'],'Clash Royale':['1v1 Custom','2v2 Custom'],'Road to Valor':['1v1 Custom','2v2 Custom'],'Age of Empires III':['1v1 Custom','2v2 Custom','3v3 Custom','4v4 Custom']}
const maps=['Citadel','Frostline','Overdrive'],fees=[20,40,80,100,250,500],today=()=>new Date().toLocaleDateString('en-CA')
const blank=()=>({name:'Vanguard',balance:1000,history:[],claimed:[],cups:[],ledger:[['Demo starter credits',1000]],tickets:[],active:null,avatar:'',daily:'',joined:0})
let s=JSON.parse(localStorage.getItem(key)||'null')||blank(),page='',filter='All',proof='',guest=true
const esc=x=>String(x).replace(/[&<>"']/g,a=>'&#'+a.charCodeAt(0)+';')
const money=x=>'₹'+Number(x).toLocaleString('en-IN',{maximumFractionDigits:2})
function save(){localStorage.setItem(key,JSON.stringify(s));$('#balance').textContent=guest?'0':s.balance.toLocaleString('en-IN')}
function move(title,value){s.balance=Math.round((s.balance+value)*100)/100;s.ledger.unshift([title,value])}
function btn(label,id,c='pill',disabled=false){return '<button type="button" data-open="'+esc(id)+'" class="'+c+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
const hot=(t,id,dis)=>btn(t,id,'pill hot',dis),line=(l,r)=>'<div class="box line"><div>'+l+'</div>'+r+'</div>',choose=(a,v)=>a.map(x=>'<option '+(v===x?'selected':'')+'>'+esc(x)+'</option>').join('')
const paths={
 wallet:'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12l2 2h15V8m1 4h-6v4h6Z',
 bell:'M5 16h14l-2-3V9a5 5 0 0 0-10 0v4zM10 19q2 3 4 0M12 2v2',
 pilot:'M3 8 7 3h10l4 5-1 9-6 4h-4l-6-4Z M4 9l8 3 8-3M5 12l7 3 7-3M10 18h4',
 menu:'M3 6h18M3 12h18M8 18h13',down:'m6 9 6 6 6-6',back:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',
 battle:'M3 3l4 1 12 13-2 2L4 7Zm12 16 4-4m-1 3 3 3M14.8 7.8 18 4l3-1-1 4-3.5 3.3M9.2 14.5 4 20m1-5 4 4',
 tourneys:'M7 4h10v7a5 5 0 0 1-10 0ZM7 6H3q0 6 5 6M17 6h4q0 6-5 6M12 16v4m-4 0h8',
 missions:'M12 4a8 8 0 1 0 .01 0M12 2v5m0 10v5M2 12h5m10 0h5M10 12h4',
 daily:'M3 11h18v10H3ZM2 7h20v4H2ZM12 7v14M12 7C0 6 9-3 12 7c12-1 3-10 0 0Z',
 play:'M7 4v16l12-8Z',close:'m5 5 14 14M5 19 19 5',profile:'M12 3a4 4 0 1 1-.01 0M4 21v-2a8 5 0 0 1 16 0v2',
 ranks:'M3 20V10h5v10Zm6 0V4h6v16Zm7 0v-7h5v7Z',support:'M4 15V10a8 8 0 0 1 16 0v6l-3 4h-5M4 11h3v5H4zm16 0h-3v5h3Z'
}
function icon(id){return '<svg viewBox="0 0 24 24" class="glyph" aria-hidden="true"><path d="'+paths[id]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const features=[['Battle','battle','Find a match','#ff502d'],['Tournaments','tourneys','Browse events','#ffb844'],['Missions','missions','View objectives','#3ad7d1'],['Daily reward','daily','Open chest','#ae84ff']]
const simpleCards=features.map(([t,id])=>btn(icon(id)+t,id,'shortcut')).join('')
$('.cards').innerHTML=features.map(([t,id,sub,c],i)=>'<button class="art" data-open="'+id+'" style="--accent:'+c+'"><small>0'+(i+1)+'</small><span class="object"></span><b>'+t+'</b><span class="detail">'+sub+icon('next')+'</span></button>').join('')
const profile=$('#account'),user=$('#user')
function closeProfile(){profile.hidden=true;user.setAttribute('aria-expanded','false')}
user.onclick=()=>{
 if(!profile.hidden)return closeProfile()
 profile.innerHTML='<strong>'+esc(guest?'Guest':s.name)+'</strong><small>Local practice account</small>'+[['Profile','profile'],['Wallet','wallet'],['Match history','history'],['Missions','missions'],['Daily reward','daily'],['Support','support'],['All options','menu']].map(([t,id])=>btn(icon(id==='history'?'battle':id)+t,id,'choice')).join('')
 profile.hidden=false;user.setAttribute('aria-expanded','true')
}
document.addEventListener('click',e=>{if(!user.contains(e.target))closeProfile()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!profile.hidden){closeProfile();user.focus()}})
addEventListener('scroll',closeProfile,{passive:true})
const titles={menu:'Arena menu',battle:'Battle arena',create:'Create match',lobby:'Match lobby',result:'Report result',dispute:'Open dispute',done:'Match summary',tourneys:'Tournaments',missions:'Missions',daily:'Daily reward',ranks:'Leaderboard',wallet:'Demo wallet',profile:'Player profile',support:'Support',alerts:'Notifications',how:'How it works',login:'Local sign-in',reset:'Reset demo?',history:'Match history'}
const matches=Object.keys(games).map((game,i)=>({game,mode:games[game][0],map:maps[i%3],fee:[100,40,20,80,250][i],rival:['Nova','Cipher','Ghost','Echo','Striker'][i]}))
const wins=()=>s.history.filter(x=>x.result==='Win').length
const quests=()=>[['Join or create a match',s.joined>0,25],['Finish a match',s.history.some(x=>['Win','Loss'].includes(x.result)),50],['Win a battle',wins()>0,100]]
const team=m=>parseInt(m.mode)||({'Wingman':2,'Spike Rush':5}[m.mode]||1)
const pool=m=>Math.round(m.fee*team(m)*2*.95*100)/100
const summary=m=>'<b>'+esc(m.game)+' · '+esc(m.mode)+'</b><small>'+esc(m.map)+' / '+esc(m.rival)+' · Entry '+money(m.fee)+'</small>'
const fail=t=>{$('#err').textContent=t;$('#err').scrollIntoView({block:'nearest'})}
const signedIn=()=>Boolean(sessionStorage.getItem('gaPlayer'))
function syncHome(){
 const b=$('.signin')
 if(b)b.textContent=signedIn()?'Dashboard':'Sign in'
}
const bareHome=()=>location.pathname+location.search
function showLogin(skipIntro=false){
 closeProfile()
 page='login'
 d.classList.add('gate')
 const svg=path=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
 const arrow=svg('M3 12h17m-7-7 7 7-7 7')
 view.innerHTML=`
 <button class="leave" aria-label="Close login">${svg('M5 5l14 14M19 5 5 19')}</button>
 <div class="reel">
 <video muted playsinline loop poster="eyelog_boomerang_poster.jpg" preload="none" aria-hidden="true">
 <source media="(max-width:740px)" src="eyelog_boomerang_mobile.mp4" type="video/mp4">
 <source src="eyelog_boomerang_desktop.mp4" type="video/mp4"></video>
 <div class="insignia"><img src="mark.svg" alt="">GAMING <span>ARENA</span></div>
 <button class="pause"></button>
 </div>
 <div class="access">
 <div class="eyebrow">Player login</div>
 <h2 id="panel-title">Welcome <span>back.</span></h2>
 <form autocomplete="off" id="sample">
 <label for="mail">Email</label>
 <div class="entry">${svg('M2 5h20v14H2ZM3 6l9 7 9-7')}<input id="mail" type="email" autocomplete="off" placeholder="you@example.com" required></div>
 <div class="passrow"><label for="pass">Password</label><button type="button" data-note="Password recovery">Forgot password?</button></div>
 <div class="entry">${svg('M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3m-4 4v3')}<input id="pass" type="password" autocomplete="new-password" placeholder="••••••••" required><button type="button" class="peek" aria-label="Show password">${svg('M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}</button></div>
 <button class="launch">Sign in ${arrow}</button>
 </form>
 <div class="register">Don’t have an account? <button data-note="Account creation">Create one</button></div>
 <div class="legal">By signing in, you agree to our <button data-note="Terms of Service">Terms</button> and <button data-note="Privacy Policy">Privacy Policy</button>.</div>
 <div id="demoNote">Use sample details only &nbsp; · &nbsp; <button type="button" id="tryPlayer" style="color:#ff885e;font-weight:bold">Preview dashboard →</button></div><div role="status" id="gateNote" style="text-align:center;font-size:12px"></div>
 </div>`
 const v=$('.reel video'),pause=$('.pause'),peek=$('.peek'),pass=$('#pass'),note=$('#gateNote')
 const update=()=>{pause.innerHTML=v.paused?svg('M7 4l12 8-12 8Z'):svg('M9 6v12m6-12v12');pause.setAttribute('aria-label',v.paused?'Play video':'Pause video')}
 v.onplay=v.onpause=update;update()
 const play=()=>v.play().catch(update)
 pause.onclick=()=>v.paused?play():v.pause()
 $('.leave').onclick=()=>d.close()
 peek.onclick=()=>{const reveal=pass.type==='password';pass.type=reveal?'text':'password';peek.setAttribute('aria-label',reveal?'Hide password':'Show password');peek.classList.toggle('revealed',reveal)}
 view.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>note.textContent=b.dataset.note+' isn’t part of this preview.')
 const enter=()=>{if(!window.playerDesk)return;if(!signedIn())sessionStorage.setItem('gaPlayer','Dominator');syncHome();window.playerDesk({v,d,view,icon,still,showLogin,skipIntro})}
 $('#tryPlayer').onclick=enter
 $('#sample').onsubmit=e=>{e.preventDefault();e.stopPropagation();enter()}
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!still){
 view.onpointermove=e=>{if(e.pointerType==='touch')return;const r=view.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
 v.style.transform='scale(1.04) translate('+((.5-x/r.width)*2)+'%,'+((.5-y/r.height)*2)+'%)'
 view.style.setProperty('--glint',x+'px '+y+'px')}
 play()
 }
 if(!d.open)d.showModal()
 d.scrollTop=0;$('.leave').focus({preventScroll:true})
 d.addEventListener('close',()=>{v.pause();view.onpointermove=null;view.replaceChildren();d.classList.remove('gate');if(location.hash==='#login')history.replaceState(null,'',location.pathname)},{once:true})
}

function open(id){
 closeProfile();
 if(guest&&id!=='menu')return showLogin()
 if(['lobby','result','dispute'].includes(id)&&!s.active)id='battle'
 page=id;let h='',m=s.active
 switch(id){
 case 'menu':
 h='<div class="cards">'+simpleCards+'</div><div class="grid2">'+['profile','wallet','ranks','history','how','support','alerts','tour','home'].map(x=>btn(titles[x]||(x==='home'?'Home':'Play menu'),x,'option')).join('')+'</div>';break
 case 'battle':
 h='<div class="choices">'+(m?hot('Resume lobby','lobby'):hot('+ Create match','create'))+btn('My matches','history')+btn('How it works','how')+'</div>'
 h+='<label>Game<select id="filter">'+choose(['All',...Object.keys(games)],filter)+'</select></label>'
 matches.forEach((x,i)=>{if(filter==='All'||filter===x.game)h+=line(summary(x),hot('Join · '+money(x.fee),'join:'+i,!!m))})
 break
 case 'create':
 if(m)return open('lobby')
 h='<form id="make"><div class="grid2"><label>Game<select name="game">'+choose(Object.keys(games))+'</select></label><label>Format<select name="mode">'+choose(games.Valorant)+'</select></label><label>Map<select name="map">'+choose(maps,$(".row .on").textContent)+'</select></label><label>Entry credits<input name="fee" type="number" min="20" max="5000" value="100" required></label></div><div class="choices">'+fees.map(f=>btn(money(f),'fee:'+f)).join('')+'</div><div id="estimate"></div><button class="pill hot">Create lobby</button></form>';break
 case 'lobby':
 h=line(summary(m),'<b>'+money(pool(m))+' pool</b>')+'<div class="grid2">'+['Blue','Red'].map((t,i)=>'<div class="box"><b>'+t+' team</b><p>'+esc(m.team===i?s.name:m.rival)+'</p><small>'+team(m)+' / '+team(m)+' slots · '+(m.ready?'Ready':'Lobby')+'</small></div>').join('')+'</div><p>Practice room '+m.room+' · Opponents and teammates are simulated.</p>'
 h+='<div class="choices">'+(m.ready?hot('Report result','result')+btn('Dispute','dispute'):hot('Ready up','ready')+btn('Switch team','switch')+btn('Leave & refund','leave'))+'</div><b>Lobby chat</b><div class="box">'+m.chat.map(x=>'<small>'+esc(x)+'</small>').join('')+'</div><form id="chat"><label>Message<input name="text" maxlength="160" required placeholder="Send a local message"></label><button class="pill">Send</button></form>';break
 case 'result':
 h='<form id="report"><label>Result<select name="outcome"><option>Win</option><option>Loss</option></select></label><label>Screenshot proof (optional, kept in this browser only)<input type="file" id="proof" accept="image/png,image/jpeg,image/webp"></label><div id="preview"></div><p>This simulation settles immediately. A win credits your share after the 5% match fee.</p><button class="pill hot">Confirm result</button> '+btn('Back','lobby')+'</form>';proof='';break
 case 'done':case 'history':
 h=(m?hot('Resume lobby','lobby'):'')+s.history.slice(0,id==='done'?1:50).map(x=>line(summary(x),'<div><b>'+x.result+'</b><small>Credited '+money(x.credit)+'</small></div>'+(x.proof?'<img class="proof" src="'+x.proof+'" alt="Match proof">':''))).join('')+(!s.history.length?'<p>No results yet.</p>':'')+'<div class="choices">'+hot('Find a match','battle')+btn('Missions','missions')+btn('Rankings','ranks')+'</div>';break
 case 'tourneys':
 h='<p>Practice events · Registration is saved on this device.</p>'+['Friday Duel Cup','Weekend Open','Rookie Invitational'].map((x,i)=>line('<b>'+x+'</b><small>'+matches[i].game+' · Free registration</small>',s.cups.includes(i)?btn('Leave event','cup:'+i):hot('Register','cup:'+i))).join('');break
 case 'missions':
 h=quests().map(([t,ok,v],i)=>line('<b>'+t+'</b><small>Reward '+money(v)+'</small>',s.claimed.includes(i)?'Claimed':ok?hot('Claim','claim:'+i):btn('Play','battle'))).join('');break
 case 'daily':
 h='<p>Collect 50 practice credits once per local calendar day.</p>'+hot(s.daily===today()?'Collected today':'Collect ₹50','collect',s.daily===today());break
 case 'ranks':
 h='<p>Practice leaderboard · Ranked by match wins</p>'+[[s.name,wins(),true],['Nova',7],['Echo',5],['Viper',2],['Blaze',1]].sort((a,b)=>b[1]-a[1]).map(([name,num,you],i)=>line('<b>'+(i+1)+' &nbsp; '+esc(name)+(you?' <em> (You)</em>':'')+'</b>',num+' wins')).join('');break
 case 'wallet':
 h='<div class="score">'+money(s.balance)+'</div><p>Practice credits only. No real payments or withdrawals.</p><form id="funds"><label>Amount<input name="amount" type="number" min="1" max="5000" required value="100"></label><div class="choices"><button class="pill hot" value="add">Simulate deposit</button><button class="pill" value="take">Simulate withdrawal</button></div></form><b>Activity</b>'+s.ledger.slice(0,30).map(([t,v])=>line(esc(t),'<span class="'+(v>0?'positive':'')+'">'+(v>0?'+':'')+money(v)+'</span>')).join('');break
 case 'profile':case 'login':
 h='<form id="player"><label>Local player name<input name="name" required minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" value="'+esc(s.name)+'"></label><small>Letters, numbers and underscores. This browser has one practice profile. No password or live account needed.</small><div class="choices"><button class="pill hot">'+(guest?'Continue':'Save name')+'</button>'+(guest?'':btn('Sign out','out'))+'</div></form>'
 if(!guest)h+=line(wins()+' wins · '+s.history.filter(x=>x.result==='Loss').length+' losses',btn('My matches','history'))+'<div class="choices">'+btn('Wallet','wallet')+btn('Support','support')+btn('Reset practice data','reset')+'</div>';break
 case 'support':case 'dispute':
 h='<form id="ticket"><label>'+titles[id]+'<textarea name="message" required maxlength="450" placeholder="Describe the issue"></textarea></label><p>Saved locally only. No message is sent to staff.'+(id==='dispute'?' The demo match will be closed and the entry refunded.':'')+'</p><button class="pill hot">Save local ticket</button></form>'+s.tickets.map(x=>line(esc(x),'Saved')).join('');break
 case 'alerts':
 h=(m?line('Your match is open',hot('Resume','lobby')):'')+line(s.daily===today()?'Daily reward collected':'Daily reward available',btn('Rewards','daily'))+line('Review your challenges',btn('Missions','missions'))+line('Latest activity · '+esc(s.ledger[0][0]),btn('Wallet','wallet'));break
 case 'how':
 h='<p>1. Join an open practice match or create one with your preferred game, format, map and entry.</p><p>2. Switch teams, chat and ready up. The actual game is played separately. Only the lobby is simulated here.</p><p>3. Report a win or loss, add a screenshot or open a dispute. The winning team shares 95% of the pool.</p>'+hot('Find a match','battle');break
 case 'reset':
 h='<p>Clear the practice profile, matches, tickets and credits on this device?</p>'+btn('Cancel','profile')+' '+hot('Clear demo data','clear');break
 default:return
 }
 view.innerHTML='<div class="line"><div class="eyebrow">Local demo</div><div class="tabs">'+btn(icon('menu')+' Menu','menu','')+btn(money(s.balance),'wallet','')+btn('Close '+icon('close'),'close','')+'</div></div><h2 id="panel-title">'+titles[id]+'</h2>'+h+'<div id="err" role="alert"></div>'
 if(!d.open)d.showModal();d.scrollTop=0
 if(id==='create')estimate()
}
function estimate(){
 const form=$('#make'),x=Object.fromEntries(new FormData(form))
 $('#estimate').innerHTML='<p>'+team(x)*2+' players · '+money(pool(x))+' prize pool after 5% fee</p>'
}
function start(x){
 if(s.active)return open('lobby')
 if(x.fee>s.balance)return fail('Insufficient practice credits. Open the wallet to add more.')
 move('Match entry · '+x.game,-x.fee)
 s.active={...x,team:0,room:Math.floor(Math.random()*90000)+10000,ready:false,chat:[x.rival+': Ready when you are.']}
 s.joined++;save();open('lobby')
}
function settle(result,credit){
 const m=s.active;if(!m)return
 if(credit)move(result+' · '+m.game,credit)
 s.history.unshift({...m,result,credit,proof:['Win','Loss'].includes(result)?proof:''})
 s.history.slice(10).forEach(x=>x.proof='')
 s.active=null;save();open('done')
}
document.addEventListener('click',e=>{
 if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();return}
 const id=e.target.closest('[data-open]')?.dataset.open;if(!id)return
 const [act,arg]=id.split(':'),i=Number(arg),m=s.active
 switch(act){
 case 'home':case 'tour':d.close();dispatchEvent(new CustomEvent('tour',{detail:act==='home'?0:4}));return
 case 'close':d.close();return
 case 'join':return start(matches[i])
 case 'fee':$('#make').elements.fee.value=i;return estimate()
 case 'ready':m.ready=true;m.chat.push(m.rival+': Good luck!');break
 case 'switch':m.team=1-m.team;break
 case 'leave':if(!m.ready)return settle('Refund',m.fee);return
 case 'cup':s.cups=s.cups.includes(i)?s.cups.filter(n=>n!==i):[...s.cups,i];break
 case 'claim':if(!s.claimed.includes(i)&&quests()[i][1]){s.claimed.push(i);move('Mission reward',quests()[i][2])}break
 case 'collect':if(s.daily!==today()){s.daily=today();move('Daily reward',50)}break
 case 'out':guest=true;save();return open('login')
 case 'clear':s=blank();guest=false;save();return open('profile')
 default:return open(act)
 }
 save();open(page)
})
d.addEventListener('input',e=>{if(page==='create'&&e.target.name==='fee')estimate()})
d.addEventListener('change',async e=>{
 const a=e.target
 if(a.id==='filter'){filter=a.value;open('battle')}
 if(page==='create'){if(a.name==='game')$('#make').elements.mode.innerHTML=choose(games[a.value]);estimate()}
 if(a.id==='proof'){
 proof='';$('#preview').replaceChildren()
 const f=a.files[0];if(!f)return
 if(f.size>8e6||!['image/png','image/jpeg','image/webp'].includes(f.type))return fail('Use a PNG, JPG or WebP under 8 MB.')
 const submit=$('#report button');submit.disabled=true
 try{
 let im=await createImageBitmap(f);if(!a.isConnected)return
 let c=document.createElement('canvas'),k=Math.min(1,480/im.width,480/im.height)
 c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close()
 proof=c.toDataURL('image/jpeg',.65);$('#preview').innerHTML='<img class="proof" alt="Proof preview" src="'+proof+'">';$('#err').textContent=''
 }catch{if(a.isConnected)fail('Could not read this image.')}finally{submit.disabled=false}
 }
})
d.addEventListener('submit',e=>{
 e.preventDefault()
 const x=Object.fromEntries(new FormData(e.target)),m=s.active
 switch(e.target.id){
 case 'make':return start({...x,fee:Number(x.fee),rival:'Nova'})
 case 'player':s.name=x.name;guest=false;save();return open('profile')
 case 'chat':if(!x.text.trim())return;m.chat.push(s.name+': '+x.text.trim());m.chat=m.chat.slice(-12);break
 case 'report':if(m?.ready)return settle(x.outcome,x.outcome==='Win'?pool(m)/team(m):0);return
 case 'ticket':if(!x.message.trim())return fail('Enter an issue.');s.tickets.unshift((page==='dispute'?'Room '+m.room+' · ':'')+x.message.trim());if(page==='dispute')return settle('Disputed',m.fee);break
 case 'funds':let v=Number(x.amount);if(e.submitter?.value==='take'){if(v>s.balance)return fail('Insufficient practice credits.');v=-v}move(v>0?'Demo deposit':'Demo withdrawal',v);break
 }
 save();open(page)
})
const desk=()=>document.querySelector('dialog[aria-label="Player dashboard"]')
window.demoDashboard=(skipIntro=false)=>{
 if(desk()?.open)return
 if(!d.open)showLogin(skipIntro)
 $('#tryPlayer')?.click()
}
window.refreshDemoHome=syncHome
if(signedIn()){
 if(['#login','#dashboard','#arena'].includes(location.hash))history.replaceState(null,'',bareHome())
 history.scrollRestoration='manual'
 scrollTo({top:0,behavior:'instant'})
}else if(['#login','#dashboard','#arena'].includes(location.hash))showLogin()
syncHome()
addEventListener('hashchange',()=>{
 if(!d.open&&location.hash==='#login'){
  if(signedIn())window.demoDashboard(true);else showLogin()
 }
})
document.addEventListener('click',e=>{
 if(!signedIn()||d.open||desk()?.open||!window.playerDesk||e.target.closest('dialog,.audio'))return
 e.preventDefault();e.stopImmediatePropagation()
 window.demoDashboard(true)
},true)
})()
