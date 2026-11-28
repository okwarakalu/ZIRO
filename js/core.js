// ZIRO V4.1 - CORE - NO FETCH - NEVER STUCK ON LOADING
function get(){try{return JSON.parse(localStorage.getItem('ziro_v41'))||{balance:120,jobs:[],history:[{t:'Welcome Bonus',a:'+120 iCoin'}]}}catch(e){return{balance:120,jobs:[],history:[]}}}
function save(s){localStorage.setItem('ziro_v41',JSON.stringify(s));updateBal()}
function updateBal(){var s=get();var el=document.getElementById('bal');if(el)el.textContent=s.balance+' iCoin';}
function go(p){window.__page=p;render(p)}
function render(p){
  var app=document.getElementById('app');if(!app)return;
  var s=get();
  if(p==='home'||!p){
    app.innerHTML='<div style="padding:14px">'
    +'<input placeholder="Search Cleaner, Plumber, Driver..." style="width:100%;padding:12px;border-radius:12px;border:1px solid #ddd" oninput="doSearch(this.value)">'
    +'<div id="searchRes"></div>'
    +'<h3>Find Work</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
    +'<button onclick="go(\'search\')" style="padding:14px;border-radius:12px;background:#0A3D2A;color:#fff;border:none">Find Work</button>'
    +'<button onclick="go(\'post\')" style="padding:14px;border-radius:12px;background:#FFC107;border:none">Post Job - 5 iCoin</button>'
    +'<button onclick="go(\'wallet\')" style="padding:14px;border-radius:12px;background:#fff;border:1px solid #FFC107">Buy iCoin</button>'
    +'<button onclick="sos()" style="padding:14px;border-radius:12px;background:#E53935;color:#fff;border:none">SOS Help</button></div>'
    +'<h3 style="margin-top:16px">ZIRO Picked For You</h3>'
    +workerCard('Ada Okafor','Cleaner','Abuja - Wuse 2','₦8,000 / day','4.9 ★ Verified')
    +workerCard('Musa Bello','Plumber','Abuja - Garki','₦10,000 / job','4.8 ★ Verified')
    +workerCard('Chidi Eze','Driver','Abuja - Kubwa','₦12,000 / day','4.7 ★ Verified')
    +'<div style="background:#0A3D2A;color:#fff;padding:14px;border-radius:14px;margin-top:14px"><b>CHIOMA</b><br>Tap C below - I can help you find worker, post job, buy iCoin.</div></div>';
  }
  if(p==='search'){
    app.innerHTML='<div style="padding:14px"><h3>Search Workers</h3><input id="q" placeholder="Type Cleaner, Plumber..." style="width:100%;padding:12px;border-radius:12px;border:1px solid #ddd" oninput="doSearch(this.value)"><div id="searchRes" style="margin-top:12px"></div><p style="color:#666">Tip: Type Cleaner to test filter.</p></div>';doSearch('');
  }
  if(p==='post'){
    app.innerHTML='<div style="padding:14px"><h3>Post Job - 5 iCoin</h3><input id="jt" placeholder="Job Title e.g Need Cleaner" style="width:100%;padding:12px;margin-bottom:10px;border-radius:12px;border:1px solid #ddd"><input id="jl" placeholder="Location e.g Wuse 2, Abuja" style="width:100%;padding:12px;margin-bottom:10px;border-radius:12px;border:1px solid #ddd"><input id="jp" placeholder="Pay e.g 8000" type="number" style="width:100%;padding:12px;margin-bottom:12px;border-radius:12px;border:1px solid #ddd"><button onclick="postJob()" style="width:100%;padding:14px;background:#0A3D2A;color:#fff;border:none;border-radius:12px">Post Job - Deduct 5 iCoin</button><p style="color:#666;font-size:13px">Balance: '+s.balance+' iCoin</p></div>';
  }
  if(p==='wallet'){
    app.innerHTML='<div style="padding:14px"><h3>My Wallet</h3><div style="background:#0A3D2A;color:#fff;padding:16px;border-radius:14px"><b style="font-size:24px">'+s.balance+' iCoin</b><br>1 iCoin = ₦50 - Price set by CEO</div><h4>Buy iCoin</h4><button onclick="buyCoin(7,350)" style="width:100%;padding:14px;margin-bottom:8px;border-radius:12px;border:1px solid #ddd;background:#fff">7 iCoin - ₦350 (Min Buy)</button><button onclick="buyCoin(120,6000)" style="width:100%;padding:14px;margin-bottom:8px;border-radius:12px;border:1px solid #ddd;background:#fff">120 iCoin - ₦6,000 +10 Bonus</button><button onclick="buyCoin(1000,50000)" style="width:100%;padding:14px;margin-bottom:8px;border-radius:12px;border:1px solid #ddd;background:#fff">1000 iCoin - ₦50,000 +150 Bonus</button><h4>History</h4><div>'+s.history.map(function(h){return '<div style="padding:8px;border-bottom:1px solid #eee">'+h.t+' - '+h.a+'</div>'}).join('')+'</div></div>';
  }
  if(p==='chat'){
    app.innerHTML='<div style="padding:14px"><h3>Chat</h3><div onclick="openChat(\'Ada\')" style="background:#fff;padding:14px;border-radius:12px;margin-bottom:10px;border:1px solid #eee">Ada Okafor - Cleaner<br><span style="color:#666;font-size:13px">Hello, I can clean tomorrow...</span></div><div onclick="openChat(\'Musa\')" style="background:#fff;padding:14px;border-radius:12px;border:1px solid #eee">Musa Bello - Plumber<br><span style="color:#666;font-size:13px">I am available now...</span></div><div style="margin-top:14px"><button onclick="sos()" style="width:100%;padding:12px;background:#E53935;color:#fff;border:none;border-radius:12px">SOS - Inline Emergency</button></div></div>';
  }
  if(p==='office'){
    app.innerHTML='<div style="padding:14px"><div style="background:#0A3D2A;color:#fff;padding:16px;border-radius:14px"><b>Ada Okafor</b><br>Gold Elite - Trust Score 850<br>Work Passport ZIRO-NG-004872<br>'+s.balance+' iCoin</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px"><button onclick="go(\'wallet\')">My Wallet</button><button onclick="go(\'post\')">My Jobs</button><button onclick="go(\'chat\')">My Rooms</button><button onclick="sos()">My Safety - SOS</button><button onclick="alert(\'ID Card: Ada Okafor - Verified by ZIRO - ZIRO-NG-004872\')">My ID Card</button><button onclick="alert(\'Legal: Terms, Privacy, iCoin Policy, Refund - Coming in Phase 5\')">Legal</button></div></div>';
    var btns=app.querySelectorAll('button');btns.forEach(function(b){if(!b.style.background){b.style.cssText='padding:14px;border-radius:12px;background:#fff;border:1px solid #ddd'}});
  }
  updateBal();window.scrollTo(0,0);
}
function workerCard(n,skill,loc,price,rate){
  return '<div style="background:#fff;padding:14px;border-radius:14px;margin-top:10px;border:1px solid #eee"><b>'+n+'</b> - '+skill+'<br><span style="color:#666;font-size:13px">'+loc+' - '+price+'<br>'+rate+'</span><br><button onclick="go(\'chat\')" style="margin-top:8px;padding:8px 14px;background:#0A3D2A;color:#fff;border:none;border-radius:8px">Chat</button> <button onclick="unlock()" style="padding:8px 14px;background:#fff;border:1px solid #FFC107;border-radius:8px">Unlock Contact</button></div>';
}
function doSearch(q){
  q=(q||'').toLowerCase();var list=[{n:'Ada Okafor',s:'Cleaner'},{n:'Musa Bello',s:'Plumber'},{n:'Chidi Eze',s:'Driver'},{n:'Funke Adebayo',s:'Cook'}];
  var f=list.filter(function(w){return !q||w.n.toLowerCase().includes(q)||w.s.toLowerCase().includes(q)});
  var el=document.getElementById('searchRes');if(!el)return;
  el.innerHTML=f.map(function(w){return '<div style="background:#fff;padding:12px;border-radius:12px;margin-top:8px;border:1px solid #eee"><b>'+w.n+'</b> - '+w.s+' <button onclick="go(\'chat\')" style="float:right;padding:6px 10px;background:#0A3D2A;color:#fff;border:none;border-radius:8px">Chat</button></div>'}).join('')||'<p>No worker found.</p>';
}
function postJob(){
  var s=get();if(s.balance<5){alert('Not enough iCoin. Buy iCoin first. Balance: '+s.balance);go('wallet');return}
  s.balance-=5;s.jobs.push({t:document.getElementById('jt').value||'Job'});s.history.unshift({t:'Post Job',a:'-5 iCoin'});save(s);alert('Job Posted! -5 iCoin. Balance: '+s.balance);go('home');
}
function buyCoin(n,price){
  var bonus=n===120?10:(n===1000?150:0);var s=get();s.balance+=n+bonus;s.history.unshift({t:'Buy '+n+' iCoin',a:'+'+(n+bonus)+' iCoin - ₦'+price});save(s);alert('Success! +'+(n+bonus)+' iCoin added. Balance: '+s.balance);go('wallet');
}
function unlock(){var s=get();if(s.balance<3){alert('Need 3 iCoin to Unlock Contact. Balance: '+s.balance);return} s.balance-=3;s.history.unshift({t:'Unlock Contact',a:'-3 iCoin'});save(s);alert('Contact Unlocked! -3 iCoin. Phone: 0803 XXX XXXX (Demo). Balance: '+s.balance)}
function sos(){alert('SOS — Help Request Sent\n\nYour location + profile sent to ZIRO Safety.\nA trusted contact will be alerted.\n\nIf in immediate danger, call emergency services in your country.')}
function chioma(){
  var q=prompt('CHIOMA - How can I help you?\n\nType: find cleaner / post job / buy icoin / sos / chat / office');
  if(!q)return;q=q.toLowerCase();
  if(q.includes('clean')||q.includes('find')){go('search')}
  else if(q.includes('post')||q.includes('job')){go('post')}
  else if(q.includes('coin')||q.includes('buy')){go('wallet')}
  else if(q.includes('sos')){sos()}
  else if(q.includes('chat')){go('chat')}
  else if(q.includes('office')){go('office')}
  else{alert('CHIOMA: I can help you find worker, post job, buy iCoin, SOS, chat, office. Type one of those.')}
}
function openChat(name){alert('Chat with '+name+'\n\nThis is Private Room. Only you + '+name+' can chat here.\n\nType your message in Phase 3 full chat.')}
document.addEventListener('DOMContentLoaded',function(){updateBal();render('home')});
