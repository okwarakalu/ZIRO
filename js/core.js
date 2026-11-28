// ZIRO V4.3 - CHIOMA REAL CHAT + VOICE + ID CARD PRINT + FULL LEGAL
function get(){try{return JSON.parse(localStorage.getItem('ziro_v41'))||{balance:120,jobs:[],history:[{t:'Welcome Bonus',a:'+120 iCoin'}],photo:''}}catch(e){return{balance:120,jobs:[],history:[],photo:''}}}
function save(s){localStorage.setItem('ziro_v41',JSON.stringify(s));updateBal()}
function updateBal(){var s=get();var el=document.getElementById('bal');if(el)el.textContent=s.balance+' iCoin';}
function go(p){window.__page=p;closeSheet();render(p)}
function toast(msg){var t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#0A3D2A;color:#fff;padding:12px 16px;border-radius:20px;z-index:999;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,.3)';document.body.appendChild(t)}t.textContent=msg;t.style.display='block';clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.style.display='none'},2200)}
function closeSheet(){var s=document.getElementById('sheet');if(s)s.remove()}
function backBtn(){if(window.__page==='home'||!window.__page)return '';return '<button onclick="go(\'home\')" style="margin:10px 0 0 14px;padding:8px 12px;border-radius:20px;border:1px solid #ddd;background:#fff">← Back to Home</button>';}
function speak(text){try{var u=new SpeechSynthesisUtterance(text);u.lang='en-NG';u.rate=1;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast('Voice not supported on this browser')}}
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
    +'</div>';
  }
  if(p==='search'){
    app.innerHTML=top+'<div style="padding:14px"><h3>Search Workers</h3><input id="q" placeholder="Type Cleaner, Plumber..." style="width:100%;padding:12px;border-radius:12px;border:1px solid #ddd" oninput="doSearch(this.value)"><div id="searchRes" style="margin-top:12px"></div></div>';doSearch('');
  }
  if(p==='post'){
    app.innerHTML=top+'<div style="padding:14px"><h3>Post Job - 5 iCoin</h3><input id="jt" placeholder="Job Title e.g Need Cleaner" style="width:100%;padding:12px;margin-bottom:10px;border-radius:12px;border:1px solid #ddd"><input id="jl" placeholder="Location e.g Wuse 2, Abuja" style="width:100%;padding:12px;margin-bottom:10px;border-radius:12px;border:1px solid #ddd"><input id="jp" placeholder="Pay e.g 8000" type="number" style="width:100%;padding:12px;margin-bottom:12px;border-radius:12px;border:1px solid #ddd"><button onclick="postJob()" style="width:100%;padding:15px;background:#0A3D2A;color:#fff;border:none;border-radius:14px;font-weight:700">Post Job - Deduct 5 iCoin</button><p style="color:#666;font-size:13px">Balance: '+s.balance+' iCoin</p><h4>My Posted Jobs</h4><div>'+(s.jobs.length?s.jobs.map(function(j){return '<div style="padding:12px;background:#fff;border-radius:12px;margin-bottom:8px;border:1px solid #eee"><b>'+j.t+'</b></div>'}).join(''):'<p style="color:#666">No jobs yet.</p>')+'</div></div>';
  }
  if(p==='wallet'){
    app.innerHTML=top+'<div style="padding:14px"><h3>My Wallet</h3><div style="background:#0A3D2A;color:#fff;padding:16px;border-radius:14px"><b style="font-size:24px">'+s.balance+' iCoin</b><br>1 iCoin = ₦50 - Price set by CEO</div><h4>Buy iCoin</h4><button onclick="buyCoin(7,350)" style="width:100%;padding:15px;margin-bottom:8px;border-radius:14px;border:1px solid #ddd;background:#fff;font-weight:700">7 iCoin - ₦350 (Min Buy)</button><button onclick="buyCoin(120,6000)" style="width:100%;padding:15px;margin-bottom:8px;border-radius:14px;border:1px solid #ddd;background:#fff;font-weight:700">120 iCoin - ₦6,000 +10 Bonus</button><button onclick="buyCoin(1000,50000)" style="width:100%;padding:15px;margin-bottom:8px;border-radius:14px;border:1px solid #ddd;background:#fff;font-weight:700">1000 iCoin - ₦50,000 +150 Bonus</button><h4>History</h4><div>'+s.history.map(function(h){return '<div style="padding:10px;border-bottom:1px solid #eee;background:#fff;border-radius:10px;margin-bottom:6px">'+h.t+' - <b>'+h.a+'</b></div>'}).join('')+'</div></div>';
  }
  if(p==='chat'){
    app.innerHTML=top+'<div style="padding:14px"><h3>Chat</h3><div onclick="openChat(\'Ada Okafor\',\'Cleaner\')" style="background:#fff;padding:14px;border-radius:14px;margin-bottom:10px;border:1px solid #eee;cursor:pointer"><b>Ada Okafor - Cleaner</b><br><span style="color:#666;font-size:13px">Hello, I can clean tomorrow... Tap to open</span></div><div onclick="openChat(\'Musa Bello\',\'Plumber\')" style="background:#fff;padding:14px;border-radius:14px;border:1px solid #eee;cursor:pointer"><b>Musa Bello - Plumber</b><br><span style="color:#666;font-size:13px">I am available now... Tap to open</span></div><div style="margin-top:14px"><button onclick="sos()" style="width:100%;padding:14px;background:#E53935;color:#fff;border:none;border-radius:14px;font-weight:700">SOS - Inline Emergency</button></div></div>';
  }
  if(p==='office'){
    var photo=s.photo?'<img src="'+s.photo+'" style="width:64px;height:64px;border-radius:50%;object-fit:cover">':'<div style="width:64px;height:64px;border-radius:50%;background:#FFC107;display:flex;align-items:center;justify-content:center;font-size:28px">👩🏾</div>';
    app.innerHTML=top+'<div style="padding:14px"><div style="background:#0A3D2A;color:#fff;padding:16px;border-radius:14px;display:flex;gap:12px;align-items:center">'+photo+'<div><b>Ada Okafor</b><br>Gold Elite - Trust Score 850<br>Work Passport ZIRO-NG-004872<br>'+s.balance+' iCoin</div></div>'
    +'<label style="display:block;margin-top:12px;background:#fff;padding:12px;border-radius:12px;border:1px solid #ddd;text-align:center">📷 Upload Profile Photo for ID Card <input type="file" accept="image/*" onchange="uploadPhoto(this)" style="display:block;margin:8px auto 0"></label>'
    +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px"><button onclick="go(\'wallet\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My Wallet</button><button onclick="go(\'post\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My Jobs</button><button onclick="go(\'chat\')" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My Rooms</button><button onclick="sos()" style="padding:16px;border-radius:14px;background:#E53935;color:#fff;border:none;font-weight:700">My Safety - SOS</button><button onclick="showID()" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">My ID Card</button><button onclick="showLegal()" style="padding:16px;border-radius:14px;background:#fff;border:1px solid #ddd;font-weight:700">Legal - Full Terms</button></div><div id="officeInfo"></div></div>';
  }
  updateBal();window.scrollTo(0,0);
}
function uploadPhoto(inp){var f=inp.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var s=get();s.photo=r.result;save(s);toast('Photo saved for ID Card');go('office')};r.readAsDataURL(f)}
function showID(){var s=get();var ph=s.photo?'<img src="'+s.photo+'" style="width:72px;height:72px;border-radius:10px;object-fit:cover;border:2px solid #fff">':'<div style="width:72px;height:72px;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:32px">👩🏾</div>';
  var el=document.getElementById('officeInfo');if(el)el.innerHTML='<div id="idCard" style="background:linear-gradient(135deg,#0A3D2A,#0A3D2A 60%,#FFC107 60%);color:#fff;padding:16px;border-radius:16px;margin-top:14px;display:flex;gap:14px"><div>'+ph+'<div style="margin-top:6px;background:#fff;color:#000;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:700">VERIFIED ✓</div></div><div><div style="font-size:11px;letter-spacing:2px">ZIRO • WORK PASSPORT</div><b style="font-size:20px">Ada Okafor</b><br>Cleaner • Gold Elite<br>Trust Score: 850<br>ID: ZIRO-NG-004872<br>Abuja, Nigeria</div></div><button onclick="window.print()" style="width:100%;margin-top:10px;padding:14px;background:#0A3D2A;color:#fff;border:none;border-radius:12px;font-weight:700">🖨️ Print ID Card</button><p style="color:#666;font-size:12px">Sample card. Your uploaded photo appears here. This is a ZIRO ID, not a government ID.</p>';}
function showLegal(){var el=document.getElementById('officeInfo');if(el)el.innerHTML='<div style="background:#fff;padding:16px;border-radius:14px;margin-top:14px;border:1px solid #eee"><h3>Legal - Full Terms of ZIRO</h3>'
+'<b>1. Who We Are:</b> ZIRO connects verified workers to employers in Nigeria. ZIRO is a connector only.<br><br>'
+'<b>2. No Escrow - Locked:</b> ZIRO NEVER holds user money. Employer pays Worker directly - Bank / Opay / Cash. ZIRO never touches, holds, or releases job payment.<br><br>'
+'<b>3. iCoin:</b> iCoin is a digital access token, not money, not crypto, not investment. 1 iCoin = ₦50, price set by CEO. iCoin cannot be transferred, sold for cash, or withdrawn as Naira. Promotional iCoin expires in 90 days. Banned for fraud = forfeit.<br><br>'
+'<b>4. Workers:</b> Workers are independent contractors, not employees. ZIRO does not pay salary, pension, or control hours. Workers must give true skills and true ID.<br><br>'
+'<b>5. Employers:</b> Employers must pay Workers directly and fairly. No asking Worker to pay outside ZIRO to avoid iCoin fee.<br><br>'
+'<b>6. Verification:</b> Real NIN / ID + Live Selfie matching ID. Fake ID = instant permanent ban + report to law enforcement. Verified badge means ZIRO checked ID, not guarantee of character.<br><br>'
+'<b>7. Privacy (NDPA 2023):</b> We collect Name, Phone, Photo, Selfie, NIN / ID, Location, Skills, Chat. We NEVER sell NIN / Selfie. Phone hidden until Unlock Contact paid. NIN never shown to other users. You can request Download / Delete via Support. Logs kept 2 years.<br><br>'
+'<b>8. Refunds:</b> iCoin purchase: If paid but not received in 1 hour, contact Admin 3 with receipt, we credit iCoin in 24h. No cash refund unless Paystack confirms double charge. Job / Errand: NO refund from ZIRO, resolve directly, Admin 2 mediates only.<br><br>'
+'<b>9. Safety & SOS:</b> SOS is for real emergencies on jobs only. False SOS = 7-day suspension. If unsafe, leave site, call police 999 / 112, then tap SOS.<br><br>'
+'<b>10. Conduct:</b> No hate, porn, drugs, weapons, political campaign in listings. No harassment, threats, sexual content = Ban.<br><br>'
+'<b>11. Anti-Fraud:</b> One person = One account. Multiple accounts = Ban all. Referral fraud = Forfeit all iCoin + Ban. Appeal ban to GM in 7 days.<br><br>'
+'<b>12. AI Policy:</b> CHIOMA is AI, not human, guidance on using ZIRO only. CHIOMA never reveals Admin duties. I is CEO-only. I advice is advisory, not legal advice.<br><br>'
+'<b>13. Law:</b> Nigerian Law governs. Disputes in Abuja FCT. ZIRO complies with CAMA 2020, NDPA 2023, FCCPC 2018, Cybercrimes Act 2024, Nigeria Tax Act 2025, CBN Regulations, AML Act 2022, Labour Act.<br><br>'
+'<b>14. Changes:</b> ZIRO can change iCoin prices with 7 days notice. CEO price is final.<br><br>'
+'<i>By using ZIRO you agree to all terms above.</i></div>';}
function workerCard(n,skill,loc,price,rate){
  return '<div style="background:#fff;padding:14px;border-radius:14px;margin-top:10px;border:1px solid #eee"><b>'+n+'</b> - '+skill+'<br><span style="color:#666;font-size:13px">'+loc+' - '+price+'<br>'+rate+'</span><br><button onclick="openChat(\''+n+'\',\''+skill+'\')" style="margin-top:8px;padding:10px 16px;background:#0A3D2A;color:#fff;border:none;border-radius:10px;font-weight:700">Chat</button> <button onclick="unlock()" style="padding:10px 16px;background:#fff;border:1px solid #FFC107;border-radius:10px;font-weight:700">Unlock Contact</button></div>';
}
function doSearch(q){
  q=(q||'').toLowerCase();var list=[{n:'Ada Okafor',s:'Cleaner'},{n:'Musa Bello',s:'Plumber'},{n:'Chidi Eze',s:'Driver'},{n:'Funke Adebayo',s:'Cook'}];
  var f=list.filter(function(w){return !q||w.n.toLowerCase().includes(q)||w.s.toLowerCase().includes(q)});
  var el=document.getElementById('searchRes');if(!el)return;
  el.innerHTML=f.map(function(w){return '<div style="background:#fff;padding:12px;border-radius:12px;margin-top:8px;border:1px solid #eee"><b>'+w.n+'</b> - '+w.s+' <button onclick="openChat(\''+w.n+'\',\''+w.s+'\')" style="float:right;padding:8px 12px;background:#0A3D2A;color:#fff;border:none;border-radius:10px;font-weight:700">Chat</button></div>'}).join('')||'<p>No worker found.</p>';
}
function postJob(){
  var s=get();if(s.balance<5){toast('Not enough iCoin. Buy iCoin first.');go('wallet');return}
  var t=document.getElementById('jt').value||'Job';s.balance-=5;s.jobs.unshift({t:t});s.history.unshift({t:'Post Job - '+t,a:'-5 iCoin'});save(s);toast('Job Posted! -5 iCoin. Balance: '+s.balance);go('home');
}
function buyCoin(n,price){
  var bonus=n===120?10:(n===1000?150:0);var s=get();s.balance+=n+bonus;s.history.unshift({t:'Buy '+n+' iCoin',a:'+'+(n+bonus)+' iCoin - ₦'+price});save(s);toast('Success! +'+(n+bonus)+' iCoin added.');go('wallet');
}
function unlock(){var s=get();if(s.balance<3){toast('Need 3 iCoin to Unlock Contact.');return} s.balance-=3;s.history.unshift({t:'Unlock Contact',a:'-3 iCoin'});save(s);toast('Contact Unlocked! -3 iCoin. Phone shown in Chat.')}
function sos(){toast('SOS Sent - Help is on the way');var app=document.getElementById('app');if(app){var d=document.createElement('div');d.innerHTML='<div style="background:#E53935;color:#fff;padding:14px;border-radius:14px;margin:12px"><b>SOS - Help Request Sent</b><br>Your location + profile sent to ZIRO Safety.<br>If in danger, call emergency services.</div>';app.prepend(d)}}
// CHIOMA - REAL CHAT + VOICE
function chioma(){
  closeSheet();var sh=document.createElement('div');sh.id='sheet';
  sh.style.cssText='position:fixed;left:0;right:0;bottom:0;top:0;background:#F7F7F5;z-index:999;display:flex;flex-direction:column';
  sh.innerHTML='<div style="background:#0A3D2A;color:#fff;padding:14px;display:flex;gap:12px;align-items:center"><div style="width:48px;height:48px;border-radius:50%;background:#FFC107;display:flex;align-items:center;justify-content:center;font-size:26px">👩🏾</div><div style="flex:1"><b>CHIOMA</b><br><span style="font-size:12px">Online • ZIRO Assistant • English</span></div><button onclick="closeSheet()" style="border:none;background:#fff;padding:8px 12px;border-radius:20px">X</button></div>'
  +'<div id="chiomaMsgs" style="flex:1;overflow:auto;padding:14px"><div style="background:#fff;padding:12px;border-radius:14px;max-width:85%">Hello! I am CHIOMA 👩🏾<br>Ask me: find cleaner, post job, buy iCoin, SOS, chat, office.<br><button onclick="speak(\'Hello! I am CHIOMA. How can I help you find a worker today?\')" style="margin-top:8px;padding:8px 12px;border-radius:20px;border:1px solid #FFC107;background:#fff">🔊 Hear My Voice</button></div></div>'
  +'<div style="background:#fff;padding:10px;display:flex;gap:8px;border-top:1px solid #eee"><select id="chiomaLang" style="padding:10px;border-radius:12px;border:1px solid #ddd"><option value="en">English</option><option value="pidgin">Pidgin</option><option value="hausa">Hausa</option><option value="igbo">Igbo</option><option value="yoruba">Yoruba</option></select><input id="chiomaInput" placeholder="Type to CHIOMA..." style="flex:1;padding:12px;border-radius:12px;border:1px solid #ddd"><button onclick="chiomaSend()" style="padding:12px 16px;background:#0A3D2A;color:#fff;border:none;border-radius:12px;font-weight:700">Send</button></div>';
  document.body.appendChild(sh);
  setTimeout(function(){var i=document.getElementById('chiomaInput');if(i)i.focus()},200);
}
function chiomaReply(q){
  q=q.toLowerCase();var lang=document.getElementById('chiomaLang')?document.getElementById('chiomaLang').value:'en';
  var ans='I can help you find worker, post job, buy iCoin, SOS, chat, office. Tap a button below or ask again.';
  var act='';
  if(q.includes('clean')||q.includes('plumb')||q.includes('driver')||q.includes('find')||q.includes('worker')){ans='Great! I found verified workers for you. Tap Find Work to see Ada, Musa, and Chidi. All are verified and available now.';act='<button onclick="go(\'search\')" style="margin-top:8px;padding:10px 14px;background:#0A3D2A;color:#fff;border:none;border-radius:10px">👉 See Workers</button>'}
  else if(q.includes('post')||q.includes('job')){ans='To post a job, it costs 5 iCoin. I will open Post Job for you now. Fill title, location, and pay.';act='<button onclick="go(\'post\')" style="margin-top:8px;padding:10px 14px;background:#FFC107;border:none;border-radius:10px;font-weight:700">👉 Post Job - 5 iCoin</button>'}
  else if(q.includes('coin')||q.includes('buy')||q.includes('wallet')){ans='Buying iCoin is easy. Min buy is 7 iCoin for ₦350. 1 iCoin = ₦50. Price set by CEO. I will open Wallet for you.';act='<button onclick="go(\'wallet\')" style="margin-top:8px;padding:10px 14px;background:#fff;border:1px solid #FFC107;border-radius:10px">👉 Buy iCoin</button>'}
  else if(q.includes('sos')||q.includes('help')||q.includes('emergency')||q.includes('danger')){ans='If you are in danger, leave the place and call 999 / 112 now. I have also sent SOS to ZIRO Safety for you.';act='<button onclick="sos()" style="margin-top:8px;padding:10px 14px;background:#E53935;color:#fff;border:none;border-radius:10px">🚨 Send SOS Now</button>'}
  else if(q.includes('chat')){ans='I will open Chat for you. Tap Ada or Musa to start a private room.';act='<button onclick="go(\'chat\')" style="margin-top:8px;padding:10px 14px;background:#0A3D2A;color:#fff;border:none;border-radius:10px">👉 Open Chat</button>'}
  else if(q.includes('office')||q.includes('profile')||q.includes('id')){ans='Your Office has Wallet, Jobs, Rooms, Safety, ID Card, and Legal. Your Trust Score is 850.';act='<button onclick="go(\'office\')" style="margin-top:8px;padding:10px 14px;background:#0A3D2A;color:#fff;border:none;border-radius:10px">👉 My Office</button>'}
  else if(q.includes('hello')||q.includes('hi')||q.includes('good')){ans='Hello! Welcome to ZIRO. How can I help you today? Find worker, post job, or buy iCoin?'}
  if(lang==='pidgin')ans='Na CHIOMA be this. '+ans;
  return {text:ans,btn:act};
}
function chiomaSend(){
  var inp=document.getElementById('chiomaInput');if(!inp||!inp.value.trim())return;
  var box=document.getElementById('chiomaMsgs');var q=inp.value;inp.value='';
  box.innerHTML+='<div style="text-align:right;margin-top:10px"><span style="display:inline-block;background:#0A3D2A;color:#fff;padding:10px 12px;border-radius:14px;max-width:85%">'+q+'</span></div>';
  box.innerHTML+='<div id="chiomaTyping" style="margin-top:
