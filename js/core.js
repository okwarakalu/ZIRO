// ZIRO V4.2 - NO ALERT / NO PROMPT - BUTTONS JUST WORK
function get(){try{return JSON.parse(localStorage.getItem('ziro_v41'))||{balance:120,jobs:[],history:[{t:'Welcome Bonus',a:'+120 iCoin'}]}}catch(e){return{balance:120,jobs:[],history:[]}}}
function save(s){localStorage.setItem('ziro_v41',JSON.stringify(s));updateBal()}
function updateBal(){var s=get();var el=document.getElementById('bal');if(el)el.textContent=s.balance+' iCoin';}
function go(p){window.__page=p;closeSheet();render(p)}
function toast(msg){var t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#0A3D2A;color:#fff;padding:12px 16px;border-radius:20px;z-index:99;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,.3)';document.body.appendChild(t)}t.textContent=msg;t.style.display='block';clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.style.display='none'},2200)}
function closeSheet(){var s=document.getElementById('sheet');if(s)s.remove()}
function backBtn(){if(window.__page==='home'||!window.__page)return '';return '<button onclick="go(\'home\')" style="margin:10px 0 0 14px;padding:8px 12px;border-radius:20px;border:1px solid #ddd;background:#fff">← Back to Home</button>';}
function render(p){
  var app=document.getElementById('app');if(!app)return;
  var s=get();var top=backBtn();
  if(p==='home'||!p){
    app.innerHTML='<div style="padding:14px">'
    +'<input placeholder="Search Cleaner, Plumber, Driver..." style="width:100%;padding:12px;border-radius:12px;border:1px solid #ddd" oninput="doSearch(this.value)">'
    +'<div id="searchRes"></div>'
    +'<h3>Find Work</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
    +'<button onclick="go(\'search\')" style="padding:16px;border-radius:14px;background:#0A3D2A;color:#fff;border:none;font-weight:700">Find Work</button>'
    +'<button onclick="go(\'post\')" style="padding:16px;border-radius:14px;background:#FFC107;border:none;font-weight:700">Post Job - 5 iCoin</button>'
    +'<button onclick="go(\'wallet\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #FFC107;font-weight:700">Buy iCoin</button>'
    +'<button onclick="sos()" style="padding:16px;border-radius:14px;background:#E53935;color:#fff;border:none;font-weight:700">SOS Help</button></div>'
    +'<h3 style="margin-top:16px">ZIRO Picked For You</h3>'
    +workerCard('Ada Okafor','Cleaner','Abuja - Wuse 2','₦8,000 / day','4.9 ★ Verified')
    +workerCard('Musa Bello','Plumber','Abuja - Garki','₦10,000 / job','4.8 ★ Verified')
    +workerCard('Chidi Eze','Driver','Abuja - Kubwa','₦12,000 / day','4.7 ★ Verified')
    +'<div style="background:#0A3D2A;color:#fff;padding:14px;border-radius:14px;margin-top:14px"><b>CHIOMA</b><br>Tap C below - I can help you find worker, post job, buy iCoin.</div></div>';
  }
  if(p==='search'){
    app.innerHTML=top+'<div style="padding:14px"><h3>Search Workers</h3><input id="q" placeholder="Type Cleaner, Plumber..." style="width:100%;padding:12px;border-radius:12px;border:1px solid #ddd" oninput="doSearch(this.value)"><div id="searchRes" style="margin-top:12px"></div><p style="color:#666">Tip: Type Cleaner to test filter.</p></div>';doSearch('');
  }
  if(p==='post'){
    app.innerHTML=top+'<div style="padding:14px"><h3>Post Job - 5 iCoin</h3><input id="jt" placeholder="Job Title e.g Need Cleaner" style="width:100%;padding:12px;margin-bottom:10px;border-radius:12px;border:1px solid #ddd"><input id="jl" placeholder="Location e.g Wuse 2, Abuja" style="width:100%;padding:12px;margin-bottom:10px;border-radius:12px;border:1px solid #ddd"><input id="jp" placeholder="Pay e.g 8000" type="number" style="width:100%;padding:12px;margin-bottom:12px;border-radius:12px;border:1px solid #ddd"><button onclick="postJob()" style="width:100%;padding:15px;background:#0A3D2A;color:#fff;border:none;border-radius:14px;font-weight:700">Post Job - Deduct 5 iCoin</button><p style="color:#666;font-size:13px">Balance: '+s.balance+' iCoin</p><h4>My Posted Jobs</h4><div>'+(s.jobs.length?s.jobs.map(function(j){return '<div style="padding:12px;background:#fff;border-radius:12px;margin-bottom:8px;border:1px solid #eee"><b>'+j.t+'</b><br><span style="color:#666;font-size:13px">'+(j.l||'')+' - ₦'+(j.p||'')+'</span></div>'}).join(''):'<p style="color:#666">No jobs yet.</p>')+'</div></div>';
  }
  if(p==='wallet'){
    app.innerHTML=top+'<div style="padding:14px"><h3>My Wallet</h3><div style="background:#0A3D2A;color:#fff;padding:16px;border-radius:14px"><b style="font-size:24px">'+s.balance+' iCoin</b><br>1 iCoin = ₦50 - Price set by CEO</div><h4>Buy iCoin</h4><button onclick="buyCoin(7,350)" style="width:100%;padding:15px;margin-bottom:8px;border-radius:14px;border:1px solid #ddd;background:#fff;font-weight:700">7 iCoin - ₦350 (Min Buy)</button><button onclick="buyCoin(120,6000)" style="width:100%;padding:15px;margin-bottom:8px;border-radius:14px;border:1px solid #ddd;background:#fff;font-weight:700">120 iCoin - ₦6,000 +10 Bonus</button><button onclick="buyCoin(1000,50000)" style="width:100%;padding:15px;margin-bottom:8px;border-radius:14px;border:1px solid #ddd;background:#fff;font-weight:700">1000 iCoin - ₦50,000 +150 Bonus</button><h4>History</h4><div>'+s.history.map(function(h){return '<div style="padding:10px;border-bottom:1px solid #eee;background:#fff;border-radius:10px;margin-bottom:6px">'+h.t+' - <b>'+h.a+'</b></div>'}).join('')+'</div></div>';
  }
  if(p==='chat'){
    app.innerHTML=top+'<div style="padding:14px"><h3>Chat</h3><div onclick="openChat(\'Ada Okafor\')" style="background:#fff;padding:14px;border-radius:14px;margin-bottom:10px;border:1px solid #eee;cursor:pointer"><b>Ada Okafor - Cleaner</b><br><span style="color:#666;font-size:13px">Hello, I can clean tomorrow... Tap to open</span></div><div onclick="openChat(\'Musa Bello\')" style="background:#fff;padding:14px;border-radius:14px;border:1px solid #eee;cursor:pointer"><b>Musa Bello - Plumber</b><br><span style="color:#666;font-size:13px">I am available now... Tap to open</span></div><div style="margin-top:14px"><button onclick="sos()" style="width:100%;padding:14px;background:#E53935;color:#fff;border:none;border-radius:14px;font-weight:700">SOS - Inline Emergency</button></div></div>';
  }
  if(p==='office'){
    app.innerHTML=top+'<div style="padding:14px"><div style="background:#0A3D2A;color:#fff;padding:16px;border-radius:14px"><b>Ada Okafor</b><br>Gold Elite - Trust Score 850<br>Work Passport ZIRO-NG-004872<br>'+s.balance+' iCoin</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px"><button onclick="go(\'wallet\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My Wallet</button><button onclick="go(\'post\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My Jobs</button><button onclick="go(\'chat\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My Rooms</button><button onclick="sos()" style="padding:16px;border-radius:14px;background:#E53935;color:#fff;border:none;font-weight:700">My Safety - SOS</button><button onclick="showID()" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My ID Card</button><button onclick="showLegal()" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">Legal</button></div><div style="margin-top:14px;background:#fff;padding:14px;border-radius:12px;border:1px solid #eee"><b>My Jobs</b><br>'+(s.jobs.length?s.jobs.map(function(j){return j.t+'<br>'}).join(''):'No jobs yet. Tap + to post.')+'</div><div id="officeInfo"></div></div>';
  }
  updateBal();window.scrollTo(0,0);
}
function showID(){var el=document.getElementById('officeInfo');if(el)el.innerHTML='<div style="background:#FFC107;padding:14px;border-radius:14px;margin-top:12px"><b>ID CARD</b><br>Ada Okafor - Cleaner<br>Verified by ZIRO<br>ZIRO-NG-004872<br>Trust Score 850</div>';}
function showLegal(){var el=document.getElementById('officeInfo');if(el)el.innerHTML='<div style="background:#fff;padding:14px;border-radius:14px;margin-top:12px;border:1px solid #eee"><b>Legal</b><br>Terms, Privacy, iCoin Policy, Refund Policy.<br>ZIRO never holds user money. Employer pays Worker directly.</div>';}
function workerCard(n,skill,loc,price,rate){
  return '<div style="background:#fff;padding:14px;border-radius:14px;margin-top:10px;border:1px solid #eee"><b>'+n+'</b> - '+skill+'<br><span style="color:#666;font-size:13px">'+loc+' - '+price+'<br>'+rate+'</span><br><button onclick="openChat(\''+n+'\')" style="margin-top:8px;padding:10px 16px;background:#0A3D2A;color:#fff;border:none;border-radius:10px;font-weight:700">Chat</button> <button onclick="unlock()" style="padding:10px 16px;background:#fff;border:1px solid #FFC107;border-radius:10px;font-weight:700">Unlock Contact</button></div>';
}
function doSearch(q){
  q=(q||'').toLowerCase();var list=[{n:'Ada Okafor',s:'Cleaner'},{n:'Musa Bello',s:'Plumber'},{n:'Chidi Eze',s:'Driver'},{n:'Funke Adebayo',s:'Cook'}];
  var f=list.filter(function(w){return !q||w.n.toLowerCase().includes(q)||w.s.toLowerCase().includes(q)});
  var el=document.getElementById('searchRes');if(!el)return;
  el.innerHTML=f.map(function(w){return '<div style="background:#fff;padding:12px;border-radius:12px;margin-top:8px;border:1px solid #eee"><b>'+w.n+'</b> - '+w.s+' <button onclick="openChat(\''+w.n+'\')" style="float:right;padding:8px 12px;background:#0A3D2A;color:#fff;border:none;border-radius:10px;font-weight:700">Chat</button></div>'}).join('')||'<p>No worker found.</p>';
}
function postJob(){
  var s=get();if(s.balance<5){toast('Not enough iCoin. Buy iCoin first.');go('wallet');return}
  var t=document.getElementById('jt').value||'Job';var l=document.getElementById('jl').value||'';var pr=document.getElementById('jp').value||'';
  s.balance-=5;s.jobs.unshift({t:t,l:l,p:pr});s.history.unshift({t:'Post Job - '+t,a:'-5 iCoin'});save(s);toast('Job Posted! -5 iCoin. Balance: '+s.balance);go('home');
}
function buyCoin(n,price){
  var bonus=n===120?10:(n===1000?150:0);var s=get();s.balance+=n+bonus;s.history.unshift({t:'Buy '+n+' iCoin',a:'+'+(n+bonus)+' iCoin - ₦'+price});save(s);toast('Success! +'+(n+bonus)+' iCoin added.');go('wallet');
}
function unlock(){var s=get();if(s.balance<3){toast('Need 3 iCoin to Unlock Contact.');return} s.balance-=3;s.history.unshift({t:'Unlock Contact',a:'-3 iCoin'});save(s);toast('Contact Unlocked! -3 iCoin. Phone shown in Chat.')}
function sos(){toast('SOS Sent - Help is on the way');var app=document.getElementById('app');if(app){var d=document.createElement('div');d.innerHTML='<div style="background:#E53935;color:#fff;padding:14px;border-radius:14px;margin:12px"><b>SOS - Help Request Sent</b><br>Your location + profile sent to ZIRO Safety.<br>If in danger, call emergency services.</div>';app.prepend(d)}}
function chioma(){
  closeSheet();var sh=document.createElement('div');sh.id='sheet';
  sh.style.cssText='position:fixed;left:0;right:0;bottom:0;background:#fff;border-radius:20px 20px 0 0;padding:16px;padding-bottom:90px;z-index:99;box-shadow:0 -4px 20px rgba(0,0,0,.25)';
  sh.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b>CHIOMA - How can I help?</b><button onclick="closeSheet()" style="border:none;background:#eee;padding:8px 12px;border-radius:20px">X Close</button></div><p style="color:#666">Tap one - no typing needed.</p>'
  +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
  +'<button onclick="go(\'search\')" style="padding:16px;border-radius:14px;background:#0A3D2A;color:#fff;border:none;font-weight:700">Find Cleaner</button>'
  +'<button onclick="go(\'post\')" style="padding:16px;border-radius:14px;background:#FFC107;border:none;font-weight:700">Post Job</button>'
  +'<button onclick="go(\'wallet\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #FFC107;font-weight:700">Buy iCoin</button>'
  +'<button onclick="sos()" style="padding:16px;border-radius:14px;background:#E53935;color:#fff;border:none;font-weight:700">SOS</button>'
  +'<button onclick="go(\'chat\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">Chat</button>'
  +'<button onclick="go(\'office\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My Office</button></div>';
  document.body.appendChild(sh);
}
function openChat(name){
  var app=document.getElementById('app');
  app.innerHTML='<div style="padding:14px"><button onclick="go(\'chat\')" style="padding:8px 12px;border-radius:20px;border:1px solid #ddd;background:#fff">← Back to Chat</button><h3>Chat - '+name+'</h3><div style="background:#fff;padding:12px;border-radius:12px;border:1px solid #eee">Hello, I can do the job tomorrow.<br><span style="color:#666;font-size:12px">Private Room - Only you + '+name+'</span></div><div id="msgs" style="margin-top:10px"></div><div style="margin-top:14px;display:flex;gap:8px"><input id="msg" placeholder="Type message..." style="flex:1;padding:12px;border-radius:12px;border:1px solid #ddd"><button onclick="sendMsg()" style="padding:12px 16px;background:#0A3D2A;color:#fff;border:none;border-radius:12px;font-weight:700">Send</button></div><div style="margin-top:12px"><button onclick="sos()" style="width:100%;padding:12px;background:#E53935;color:#fff;border:none;border-radius:12px;font-weight:700">SOS - Inline Emergency</button></div></div>';
}
function sendMsg(){var el=document.getElementById('msg');if(!el||!el.value)return;var box=document.getElementById('msgs');box.innerHTML+='<div style="background:#0A3D2A;color:#fff;padding:10px;border-radius:12px;margin-top:8px;text-align:right">'+el.value+'</div>';el.value='';toast('Message sent');}
document.addEventListener('DOMContentLoaded',function(){updateBal();render('home')});
