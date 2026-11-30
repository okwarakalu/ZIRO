// ZIRO v71 BUILD 1 - FOUNDATION - LIVE + DASHBOARD + ADA + FULLSCREEN CHAT + iCOIN SHOP + GM/CEO PRICE CONTROL
// RULES LOCKED: 1 iCoin = 100 Naira, Min 7 = 700 | Only GM+CEO set prices, CEO overrides GM | ADA round circle right side every screen | Fullscreen chat: Text/Voice/Video Record/Video Call/Audio Call/Translator | User sets price for service

// --- PRICES - ONLY GM+CEO CAN EDIT, CEO OVERRIDES ---
window.ZPRICES={icoin:100, acceptErrand:10, boostPerDay:10, skillBoostPerDay:10, available:5};
try{var savedP=JSON.parse(localStorage.getItem("ziro_prices")||"{}"); if(savedP.icoin) ZPRICES=savedP;}catch(e){}
window.setPriceGM=function(key,val){ ZPRICES[key]=val; try{localStorage.setItem("ziro_prices",JSON.stringify(ZPRICES))}catch(e){} toast("GM updated "+key+" = "+val); };
window.setPriceCEO=function(key,val){ ZPRICES[key]=val; try{localStorage.setItem("ziro_prices",JSON.stringify(ZPRICES))}catch(e){} toast("CEO updated "+key+" = "+val+" - FINAL, overrides GM"); };

// --- LIVE FEED - Users see new post instantly ---
window.LIVE_FEED=[]; try{LIVE_FEED=JSON.parse(localStorage.getItem("ziro_live")||"[]")}catch(e){LIVE_FEED=[]}
window.pushLive=function(type,title,by){
  LIVE_FEED.unshift({type:type,title:title,by:by,time:new Date().toLocaleTimeString()});
  try{localStorage.setItem("ziro_live",JSON.stringify(LIVE_FEED.slice(0,30)))}catch(e){}
  renderLiveFeed();
  // Personal notification for Available users
  if(isAvailable()) pushPersonalNotif(type,title,by);
};
window.renderLiveFeed=function(){
  var el=document.getElementById("live-feed"); if(!el) return;
  if(LIVE_FEED.length==0) el.innerHTML="<div class='card'>No live updates yet.</div>";
  else el.innerHTML=LIVE_FEED.map(function(l){return "<div class='card'><b>🔴 LIVE • "+l.type+":</b> "+l.title+"<br><small>By "+l.by+" • "+l.time+"</small></div>"}).join("");
};
window.isAvailable=function(){ var until=parseInt(localStorage.getItem("ziro_available_until")||"0"); return Date.now()<until; };
window.pushPersonalNotif=function(type,title,by){
  var list=[]; try{list=JSON.parse(localStorage.getItem("ziro_personal_notif")||"[]")}catch(e){list=[]}
  list.unshift({type:type,title:title,by:by,time:new Date().toLocaleTimeString()});
  try{localStorage.setItem("ziro_personal_notif",JSON.stringify(list.slice(0,30)))}catch(e){}
  var el=document.getElementById("personal-notif"); if(el) renderPersonalNotif();
};
window.renderPersonalNotif=function(){
  var el=document.getElementById("personal-notif"); if(!el) return;
  var list=[]; try{list=JSON.parse(localStorage.getItem("ziro_personal_notif")||"[]")}catch(e){list=[]}
  if(list.length==0) el.innerHTML="<div class='card'>No personal notifications. Mark yourself Available to get personal notifications here.</div>";
  else el.innerHTML=list.map(function(n){return "<div class='card' style='border-left:4px solid #FFC007'><b>🔔 PERSONAL • "+n.type+":</b> "+n.title+"<br><small>By "+n.by+" • "+n.time+"</small></div>"}).join("");
};

// --- DEPARTMENTS - SEPARATE ---
window.DEPTS={verification:{name:"Verification / KYC",actions:[]},safety:{name:"Safety / SOS",actions:[]},finance:{name:"Finance / iCoin",actions:[]},jobs:{name:"Jobs & Errands",actions:[]},market:{name:"Marketplace",actions:[]},rooms:{name:"Rooms & Community",actions:[]},followers:{name:"Followers & Challenges",actions:[]},horsemen:{name:"Horsemen",actions:[]},support:{name:"Support & ADA",actions:[]},growth:{name:"Growth / Algorithm",actions:[]}};
window.deptAction=function(dept,action){ DEPTS[dept].actions.push({action:action,time:new Date().toLocaleString(),status:"Pending GM"}); pushLive("ADMIN",DEPTS[dept].name+" - "+action,"Dept"); toast(DEPTS[dept].name+" sent to GM: "+action); };

// --- GM DASHBOARD ---
window.goGM=function(){
  wipe(); var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>👔 General Manager - Sees All</h2><p>GM can Approve / Override every dept. GM can set iCoin prices (CEO overrides).</p><div class='card'><b>Set Prices (GM)</b><br>1 iCoin = ₦<input id='gm-icoin' value='"+ZPRICES.icoin+"' style='width:80px'> <button class='pill gold' onclick='setPriceGM(\"icoin\",parseInt(document.getElementById(\"gm-icoin\").value))'>Update</button><br>Accept Errand = <input id='gm-accept' value='"+ZPRICES.acceptErrand+"' style='width:80px'> iCoin <button class='pill gold' onclick='setPriceGM(\"acceptErrand\",parseInt(document.getElementById(\"gm-accept\").value))'>Update</button></div>";
  Object.keys(DEPTS).forEach(function(k){ var d=DEPTS[k]; h+="<div class='card'><b>"+d.name+"</b><br>"+d.actions.map(function(a,i){return "<div>"+a.action+" - <b>"+a.status+"</b> <button class='pill green' onclick='gmApprove(\""+k+"\","+i+")'>Approve</button> <button class='pill gold' onclick='gmOverride(\""+k+"\","+i+")'>Override</button></div>"}).join("")+"</div>"; });
  document.getElementById("app").innerHTML=h;
};
window.gmApprove=function(d,i){ DEPTS[d].actions[i].status="Approved by GM"; toast("GM Approved"); goGM(); };
window.gmOverride=function(d,i){ DEPTS[d].actions[i].status="Overridden by GM"; toast("GM Overrode"); goGM(); };

// --- CEO DASHBOARD ---
window.goCEO=function(){
  wipe(); var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>👑 CEO Dashboard - Controls Everything</h2><p>CEO overrides GM + All Depts. CEO sets final prices.</p><div class='card'><b>Set Prices (CEO - FINAL)</b><br>1 iCoin = ₦<input id='ceo-icoin' value='"+ZPRICES.icoin+"' style='width:80px'> <button class='pill gold' onclick='setPriceCEO(\"icoin\",parseInt(document.getElementById(\"ceo-icoin\").value))'>Update - CEO Final</button><br>Accept Errand = <input id='ceo-accept' value='"+ZPRICES.acceptErrand+"' style='width:80px'> iCoin <button class='pill gold' onclick='setPriceCEO(\"acceptErrand\",parseInt(document.getElementById(\"ceo-accept\").value))'>Update - CEO Final</button></div><button class='btn btn-green' onclick='goGM()'>View GM Dashboard</button>";
  Object.keys(DEPTS).forEach(function(k){ var d=DEPTS[k]; h+="<div class='card'><b>"+d.name+"</b><br>"+d.actions.map(function(a,i){return "<div>"+a.action+" - <b>"+a.status+"</b> <button class='pill gold' onclick='ceoOverride(\""+k+"\","+i+")'>CEO Override</button></div>"}).join("")+"</div>"; });
  h+="<h3>🔴 Live Feed</h3><div id='live-feed'></div>"; document.getElementById("app").innerHTML=h; renderLiveFeed();
};
window.ceoOverride=function(d,i){ DEPTS[d].actions[i].status="Overruled by CEO - FINAL"; toast("CEO Overruled - FINAL"); goCEO(); };

// --- PERSONAL DASHBOARD ---
window.goMyDashboard=function(){
  wipe();
  var bal=(typeof B!=="undefined"?B:1419);
  var link="ziro.app/r/"+(localStorage.getItem("ziro_ref")||(function(){var c="AB12CD34"+Math.floor(Math.random()*99); localStorage.setItem("ziro_ref",c); return c;})());
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>👤 My Personal Dashboard</h2><p>Balance: <b>"+bal+" iCoin</b> • 1 iCoin = ₦"+ZPRICES.icoin+" • Your Auto Referral Link: <b>"+link+"</b> (Auto-generated, not your name) • Earn 5 iCoin per verified invite</p>"+
  "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px'><button class='btn btn-green' onclick='goICoinShop()'>🪙 iCoin Shop - Buy iCoin</button><button class='btn btn-green' onclick='postJobVacancyUI()'>+ Post Job Vacancy</button><button class='btn btn-green' onclick='postErrandUI()'>+ Create Errand</button><button class='btn btn-green' onclick='markAvailableUI()'>✅ Mark Available - 5 iCoin</button></div>"+
  "<h3>🔔 My Personal Notifications - Only if You Are Available</h3><div id='personal-notif'></div>"+
  "<h3>🔴 Platform Home Feed - Live</h3><div id='live-feed'></div>"+
  "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px'><button class='btn btn-white' onclick='goGM()'>[TEST] GM Dashboard</button><button class='btn btn-white' onclick='goCEO()'>[TEST] CEO Dashboard</button></div>";
  renderLiveFeed(); renderPersonalNotif();
};

// --- iCOIN SHOP - Inside Personal Home Page ---
window.goICoinShop=function(){
  wipe();
  var packs=[{c:7,p:7*ZPRICES.icoin},{c:20,p:20*ZPRICES.icoin},{c:50,p:50*ZPRICES.icoin},{c:100,p:100*ZPRICES.icoin}];
  var h="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🪙 iCoin Shop - Buy iCoin</h2><p>1 iCoin = ₦"+ZPRICES.icoin+" • Minimum 7 iCoin = ₦"+(7*ZPRICES.icoin)+"<br><small>Price set by GM / CEO only. CEO overrides GM.</small></p>";
  packs.forEach(function(pk){ h+="<div class='card'><b>"+pk.c+" iCoin</b> - ₦"+pk.p+"<br><button class='pill gold' onclick='buyICoin("+pk.c+","+pk.p+")'>Buy - Pay ₦"+pk.p+"</button></div>"; });
  document.getElementById("app").innerHTML=h;
};
window.buyICoin=function(coins,price){
  if(!confirm("Buy "+coins+" iCoin for ₦"+price+"?")) return;
  if(typeof B!=="undefined"){B=B+coins; try{localStorage.setItem("ziro_balance",B)}catch(e){}}
  toast("Paid ₦"+price+"! +"+coins+" iCoin credited. New balance: "+B); goMyDashboard();
};

// --- POST JOB / ERRAND - User sets price ---
window.postJobVacancyUI=function(){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>Post Job Vacancy</h2><input class='inp' id='job-title' placeholder='Job Title'><textarea class='inp' id='job-desc' placeholder='Description'></textarea><input class='inp' id='job-pay' placeholder='Price YOU will pay in iCoin - e.g. 20'><button class='btn btn-green' onclick='doPostJob()'>Post Job - Live Now</button>";
};
window.doPostJob=function(){ var t=document.getElementById("job-title").value.trim(); if(!t){toast("Enter Title");return} var pay=document.getElementById("job-pay").value||"0"; pushLive("JOB",t+" - You pay "+pay+" iCoin",(typeof USER!=="undefined"&&USER.name)?USER.name:"You"); deptAction("jobs","New Job: "+t); toast("Job Posted Live!"); goMyDashboard(); };
window.postErrandUI=function(){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>Create Errand</h2><p>Example: Pick up from Nyanya, deliver to Maitama</p><textarea class='inp' id='er-desc' placeholder='e.g. Pick up parcel from Nyanya and deliver to Maitama'></textarea><input class='inp' id='er-pay' placeholder='Price YOU will pay in iCoin - e.g. 15'><button class='btn btn-green' onclick='doPostErrand()'>Send Errand - Live Now</button>";
};
window.doPostErrand=function(){ var d=document.getElementById("er-desc").value.trim(); if(!d){toast("Enter Description");return} var pay=document.getElementById("er-pay").value||"0"; pushLive("ERRAND",d+" - You pay "+pay+" iCoin",(typeof USER!=="undefined"&&USER.name)?USER.name:"You"); deptAction("jobs","New Errand: "+d); toast("Errand Posted Live! Accept price is "+ZPRICES.acceptErrand+" iCoin (GM/CEO set)"); goMyDashboard(); };
window.markAvailableUI=function(){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>Mark Yourself Available - 5 iCoin</h2><p>You will get PERSONAL notifications on your Personal Home Page for vacancies, property, rooms, errands.</p><select class='inp' id='av-period'><option value='1'>Today - 24h</option><option value='2'>2 Days</option><option value='5'>5 Days</option><option value='7'>This Week - 7 Days</option></select><button class='btn btn-green' onclick='doMarkAvailable()'>Mark Available - Deduct 5 iCoin</button>";
};
window.doMarkAvailable=function(){ var days=parseInt(document.getElementById("av-period").value); localStorage.setItem("ziro_available_until",String(Date.now()+days*24*60*60*1000)); if(typeof B!=="undefined"){B=B-5} toast("You are Available for "+days+" day(s)! 5 iCoin deducted. You will now get personal notifications."); goMyDashboard(); };

// --- ADA - ROUND CIRCLE BUTTON RIGHT SIDE EVERY SCREEN ---
window.goADA=function(){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goHome()'>← Back</button><h2>🔵 ADA</h2><p>Describe your task. ADA will arrange it and give precise Guide / Prompt. ADA can respond by voice.</p><textarea class='inp' id='ada-task' rows='4' placeholder='e.g. I need a cleaner in Lekki tomorrow...'></textarea><button class='btn btn-green' onclick='askADA()'>Ask ADA</button> <button class='btn btn-white' onclick='toast(\"🎤 ADA Voice: Listening...\")'>🎤 Ask by Voice</button><div id='ada-out'></div>";
};
window.askADA=function(){ var t=document.getElementById("ada-task").value.trim(); if(!t){toast("Describe task to ADA");return} var out=document.getElementById("ada-out"); out.innerHTML="<div class='card'>⏳ ADA is arranging...</div>"; setTimeout(function(){ out.innerHTML="<div class='card' style='border:2px solid #FFC007'><b>ADA Guide:</b><br>Your task: <i>"+t+"</i><br><br>1. Start from Home → Search: <b>"+t+"</b><br>2. Use Chat to discuss price, date, location before you pay.<br>3. Keep payment inside ZIRO.<br><br><button class='btn btn-white' onclick='toast(\"🔊 ADA Voice: Playing voice guide...\")'>🔊 Play ADA Voice Response</button> <button class='btn btn-green' onclick='goMyDashboard()'>Go To Dashboard →</button></div>"; },800); };
window.injectADAButton=function(){
  if(document.getElementById("ada-float")) return;
  var b=document.createElement("button"); b.id="ada-float"; b.innerHTML="ADA";
  b.style.cssText="position:fixed;right:12px;bottom:90px;width:56px;height:56px;border-radius:50%;background:#0A3D2A;color:#fff;border:2px solid #FFC007;font-weight:bold;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,0.3)";
  b.onclick=function(){goADA()}; document.body.appendChild(b);
};
setTimeout(injectADAButton,500); setInterval(injectADAButton,2000);

// --- FULLSCREEN CHAT - Text/Voice/Video Record/Video Call/Audio Call/Translator, Different Colours ---
window.openFullChat=function(name,skill){
  wipe();
  document.getElementById("app").innerHTML=
  "<div style='position:sticky;top:0;background:#0A3D2A;color:#fff;padding:12px;display:flex;align-items:center;gap:10px'><button style='background:#fff;border:none;padding:6px 12px;border-radius:20px' onclick='goHome()'>← Back</button><div style='width:36px;height:36px;border-radius:50%;background:#FFC007;color:#000;display:flex;align-items:center;justify-content:center;font-weight:bold'>"+name.charAt(0)+"</div><div style='flex:1'><b>"+name+"</b><br><small style='color:#B5E8C5'>● Online • "+(skill||"")+"</small></div><button style='background:#FFC007;border:none;padding:8px 10px;border-radius:20px' onclick='toast(\"📞 Audio Call to "+name+"...\")'>📞</button><button style='background:#FFC007;border:none;padding:8px 10px;border-radius:20px' onclick='toast(\"📹 Video Call to "+name+"...\")'>📹</button></div>"+
  "<div id='chat-msgs' style='height:calc(100vh - 280px);overflow:auto;padding:10px;background:#F7F7F5'><div style='max-width:85%;margin:6px 0;padding:10px 12px;border-radius:14px;background:#fff;border:1px solid #eee'><b>"+name+":</b><br>Hello! How can I help you?</div></div>"+
  "<div style='position:fixed;left:10px;right:10px;bottom:78px;background:#fff;padding:8px;border-radius:20px;display:flex;gap:6px;box-shadow:0 2px 10px rgba(0,0,0,0.15)'><input id='chat-in' placeholder='Type to "+name+"...' style='flex:1;border:none;outline:none;padding:10px'><button onclick='sendFullChat(\""+name+"\")' style='background:#0A3D2A;color:#fff;border:none;padding:10px 14px;border-radius:20px'>Send</button><button onclick='toast(\"🎤 Voice Record sent\")' style='background:#FFC007;border:none;padding:10px 12px;border-radius:20px'>🎤</button><button onclick='toast(\"🎥 Video Record sent\")' style='background:#FFC007;border:none;padding:10px 12px;border-radius:20px'>🎥</button><button onclick='toast(\"🌐 Translated: Hello!\")' style='background:#fff;border:1px solid #ddd;padding:10px 12px;border-radius:20px'>🌐</button></div>"+
  "<p style='text-align:center'><small>Your messages = Yellow on Right • Their messages = White on Left • Discuss price, date, location here.</small></p>";
};
window.sendFullChat=function(name){
  var inp=document.getElementById("chat-in"); var v=inp.value.trim(); if(!v) return;
  var box=document.getElementById("chat-msgs"); box.innerHTML+="<div style='max-width:85%;margin:6px 0 6px auto;padding:10px 12px;border-radius:14px;background:#FFC007;color:#000'><b>You:</b><br>"+v+"</div>"; inp.value=""; box.scrollTop=box.scrollHeight;
  setTimeout(function(){ box.innerHTML+="<div style='max-width:85%;margin:6px 0;padding:10px 12px;border-radius:14px;background:#fff;border:1px solid #eee'><b>"+name+":</b><br>Thank you. Please tell me your location (State + LGA) and when you want me, and I will confirm my price.</div>"; box.scrollTop=box.scrollHeight; },1000);
};
