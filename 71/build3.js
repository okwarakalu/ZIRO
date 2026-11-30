// ZIRO v71 BUILD 3 - FOLLOWERS + CHALLENGE + GIFT + INTERVIEW + HORSEMEN + BOOST
// RULES LOCKED: Followers Min 20, 10 per follower + 5 fee = 205 for 20, T&C must tick, Go Follow earns 5 | Challenge Create 20 Friends / 100 Viral, Accept 5 each | Gift Wallet ID -> Full Name, Min 10, Unlimited | Interview 20 iCoin - 10 mins | Horsemen Hire 10, Available 5 Daily, Accept Errand price GM/CEO only, CEO overrides, Encrypted Chat, Expires on NOT INTERESTED | Boost: User picks days, GM/CEO set price only, Boosted First

// --- FOLLOWERS HUB ---
window.goFollowers=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>Followers Hub</h2><p>Need followers? Buy followers. Earn by following others.</p>"+
  "<div class='card'><b>Buy Followers</b><br><small>10 iCoin per follower + 5 iCoin fee. Min 20 followers.</small><br><input class='inp' id='fh-count' type='number' value='20' placeholder='How many followers? Min 20'><div id='fh-cost'>Cost: 20 x 10 + 5 fee = <b>205 iCoin</b></div><label style='display:flex;gap:8px;margin:10px 0'><input type='checkbox' id='fh-tc'> I agree to Followers Hub T&C - No fake accounts, follow back is voluntary.</label><button class='btn btn-green' onclick='buyFollowers()'>Buy Followers</button></div>"+
  "<div class='card'><b>Earn by Following</b><br><small>Go Follow others, earn 5 iCoin per follow.</small><br><button class='btn btn-green' onclick='goFollowEarn()'>Go Follow - Earn 5 iCoin</button></div>"+
  "<div id='fh-list'></div>";
  var inp=document.getElementById("fh-count"); inp.oninput=function(){ var n=parseInt(inp.value||"20"); if(n<20) n=20; document.getElementById("fh-cost").innerHTML="Cost: "+n+" x 10 + 5 fee = <b>"+(n*10+5)+" iCoin</b>"; };
};
window.buyFollowers=function(){
  var n=parseInt(document.getElementById("fh-count").value||"20"); if(n<20){toast("Minimum is 20 followers");return}
  if(!document.getElementById("fh-tc").checked){toast("You must tick T&C first");return}
  var cost=n*10+5; if(!confirm("Buy "+n+" followers for "+cost+" iCoin?")) return;
  if(typeof B!=="undefined") B=B-cost;
  toast("Ordered "+n+" followers for "+cost+" iCoin! Followers will arrive. Hub disappears when target reached.");
  document.getElementById("fh-list").innerHTML="<div class='card'>✅ Order Placed: "+n+" followers • Paid "+cost+" iCoin • Status: Filling...</div>";
  deptAction("followers","New Followers Order: "+n+" followers");
};
window.goFollowEarn=function(){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goFollowers()'>← Back</button><h2>Go Follow - Earn 5 iCoin</h2><p>Follow these users, earn 5 iCoin each.</p><div class='card'><b>Ada Okafor</b> - Cleaner<br><button class='pill gold' onclick='doFollowEarn(\"Ada Okafor\")'>+ Follow - Earn 5</button></div><div class='card'><b>Musa Bello</b> - Plumber<br><button class='pill gold' onclick='doFollowEarn(\"Musa Bello\")'>+ Follow - Earn 5</button></div><div class='card'><b>Tunde Bakare</b> - Driver<br><button class='pill gold' onclick='doFollowEarn(\"Tunde Bakare\")'>+ Follow - Earn 5</button></div>";
};
window.doFollowEarn=function(name){ if(typeof B!=="undefined") B=B+5; toast("You followed "+name+"! +5 iCoin. New balance: "+B); goFollowers(); };

// --- CHALLENGE ---
window.goChallenge=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>Challenge</h2><p>Accept a challenge, complete it, earn.</p>"+
  "<div class='card'><b>Create 20 Friends</b><br><small>Make 20 new friends in ZIRO. Valid while sustained.</small><br><button class='btn btn-green' onclick='acceptChallenge(\"20 Friends\")'>Accept Challenge - 5 iCoin to Accept</button></div>"+
  "<div class='card'><b>Create 100 Viral</b><br><small>Make a post that goes viral to 100 people. Valid while sustained.</small><br><button class='btn btn-green' onclick='acceptChallenge(\"100 Viral\")'>Accept Challenge - 5 iCoin to Accept</button></div>"+
  "<div class='card'><b>Your Active Challenges</b><br><div id='ch-list'>None yet.</div></div>";
  try{var l=JSON.parse(localStorage.getItem("ziro_challenges")||"[]"); if(l.length) document.getElementById("ch-list").innerHTML=l.map(function(c){return "<div>• "+c+" - Active ✅ Valid while sustained</div>"}).join("");}catch(e){}
};
window.acceptChallenge=function(name){
  if(!confirm("Accept Challenge '"+name+"'? 5 iCoin to accept.")) return;
  if(typeof B!=="undefined") B=B-5;
  var l=[]; try{l=JSON.parse(localStorage.getItem("ziro_challenges")||"[]")}catch(e){l=[]}
  l.push(name); try{localStorage.setItem("ziro_challenges",JSON.stringify(l))}catch(e){}
  toast("Challenge Accepted: "+name+"! 5 iCoin deducted. Valid while sustained."); goChallenge();
};

// --- GIFT iCOIN ---
window.goGift=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>🎁 Gift iCoin</h2><p>Enter Wallet ID. Full Name will appear before you send. Min 10 iCoin. Unlimited.</p>"+
  "<input class='inp' id='gift-wallet' placeholder='Wallet ID - e.g. ZIRO123' oninput='lookupWallet()'><div id='gift-name'></div>"+
  "<input class='inp' id='gift-amt' type='number' placeholder='Amount in iCoin - Min 10'><button class='btn btn-green' onclick='doGift()'>Send Gift</button>";
};
window.lookupWallet=function(){
  var w=document.getElementById("gift-wallet").value.trim(); var el=document.getElementById("gift-name");
  if(w.length<3){el.innerHTML="";return}
  var names={"ZIRO123":"Ada Okafor","ZIRO456":"Musa Bello","ZIRO789":"Tunde Bakare"};
  var n=names[w.toUpperCase()]||"Chidinma Eze (Demo User)";
  el.innerHTML="<div class='card' style='border:2px solid #0A3D2A'>✅ Wallet Found<br><b>Full Name: "+n+"</b><br>Wallet: "+w.toUpperCase()+"</div>";
};
window.doGift=function(){
  var amt=parseInt(document.getElementById("gift-amt").value||"0"); if(amt<10){toast("Minimum gift is 10 iCoin");return}
  var w=document.getElementById("gift-wallet").value.trim(); if(!w){toast("Enter Wallet ID");return}
  if(!confirm("Gift "+amt+" iCoin to Wallet "+w+"?")) return;
  if(typeof B!=="undefined") B=B-amt;
  toast("Gifted "+amt+" iCoin to "+w+"! New balance: "+B); goHome();
};

// --- INTERVIEW ROOM ---
window.goInterview=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>Interview Room</h2><p>20 iCoin - 10 mins. Video / Audio interview with employer.</p>"+
  "<input class='inp' id='iv-name' placeholder='Employer / Candidate Name'><input class='inp' id='iv-job' placeholder='Job Title'><button class='btn btn-green' onclick='startInterview()'>Start Interview - 20 iCoin / 10 mins</button>";
};
window.startInterview=function(){
  var n=document.getElementById("iv-name").value.trim(); if(!n){toast("Enter Name");return}
  if(!confirm("Start Interview with "+n+"? 20 iCoin for 10 mins.")) return;
  if(typeof B!=="undefined") B=B-20;
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goHome()'>← Leave Interview</button><h2>🎥 Interview Live - "+n+"</h2><p>Timer: <b>10:00</b> • 20 iCoin paid • Video + Audio + Chat</p><div class='card' style='height:160px;display:flex;align-items:center;justify-content:center;background:#111;color:#fff'>📹 Interview Video - Live</div><div style='display:flex;gap:8px'><button class='btn btn-green' style='flex:1' onclick='toast(\"🎤 Mic On\")'>🎤 Mic</button><button class='btn btn-white' style='flex:1' onclick='toast(\"📹 Camera On\")'>📹 Camera</button><button class='btn btn-white' style='flex:1' onclick='toast(\"💬 Chat\")'>💬 Chat</button></div><button class='btn btn-green' style='background:#D22626' onclick='toast(\"Interview Ended\");goHome()'>End Interview</button>";
};

// --- HORSEMEN ---
window.goHorsemen=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>🐎 Horsemen - Trusted Errand Runners</h2><p>Hire a Horseman: <b>10 iCoin</b> • Mark Yourself Available as Horseman: <b>5 iCoin Daily</b> • Accept Errand price set by GM / CEO only. CEO overrides.</p>"+
  "<button class='btn btn-green' onclick='hireHorseman()'>Hire Horseman - 10 iCoin</button>"+
  "<button class='btn btn-white' onclick='becomeHorseman()'>Become Horseman - Mark Available 5 iCoin / Day</button>"+
  "<div class='card'><b>Musa Bello - Horseman</b> • ⭐ 4.9 • Kano<br><small>Encrypted Private Chat • Fast Delivery</small><br><button class='pill gold' onclick='openHorsemanChat(\"Musa Bello\")'>🔒 Encrypted Chat</button> <button class='pill white' onclick='toast(\"NOT INTERESTED - Horseman expired\")'>NOT INTERESTED</button></div>"+
  "<div class='card'><b>Ada Okafor - Horseman</b> • ⭐ 4.8 • Lagos<br><button class='pill gold' onclick='openHorsemanChat(\"Ada Okafor\")'>🔒 Encrypted Chat</button> <button class='pill white' onclick='toast(\"NOT INTERESTED - Horseman expired\")'>NOT INTERESTED</button></div>";
};
window.hireHorseman=function(){ if(!confirm("Hire Horseman for 10 iCoin?")) return; if(typeof B!=="undefined") B=B-10; toast("Horseman Hired! 10 iCoin deducted. Encrypted chat opened."); openHorsemanChat("Musa Bello"); };
window.becomeHorseman=function(){ if(!confirm("Mark Yourself Available as Horseman for 5 iCoin Today?")) return; if(typeof B!=="undefined") B=B-5; localStorage.setItem("ziro_horseman_until",String(Date.now()+24*60*60*1000)); toast("You are Available as Horseman Today! 5 iCoin deducted. You will be notified first for errands."); goHorsemen(); };
window.openHorsemanChat=function(name){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goHorsemen()'>← Back</button><h2>🔒 Encrypted Chat - "+name+" (Horseman)</h2><p>End-to-end encrypted. Expires exactly when you tap NOT INTERESTED.</p><div id='hm-msgs' style='height:200px;overflow:auto;background:#fff;padding:10px;border-radius:12px'><div class='card'><b>"+name+":</b> I am ready. Where is pickup and delivery?</div></div><input class='inp' id='hm-in' placeholder='Pickup + Delivery + Price YOU will pay...'><button class='btn btn-green' onclick='sendHorsemanChat(\""+name+"\")'>Send - Encrypted</button><button class='btn btn-white' onclick='toast(\"Horseman EXPIRED - NOT INTERESTED\");goHorsemen()'>NOT INTERESTED - Expire Now</button>";
};
window.sendHorsemanChat=function(name){ var v=document.getElementById("hm-in").value.trim(); if(!v) return; document.getElementById("hm-msgs").innerHTML+="<div class='card' style='background:#FFC007'><b>You:</b> "+v+"</div>"; document.getElementById("hm-in").value=""; setTimeout(function(){document.getElementById("hm-msgs").innerHTML+="<div class='card'><b>"+name+":</b> Confirmed. I will pick up now. Accept Errand price is set by GM/CEO.</div>"},800); };

// --- BOOST ---
window.goBoost=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>🚀 Boost Your Post</h2><p>Boosted posts show <b>FIRST</b> in Search + Feed. You pick how many days. GM / CEO set price only. CEO overrides.</p>"+
  "<div class='card'><b>What do you want to boost?</b><br><select class='inp' id='boost-item'><option>My Errand - Nyanya to Maitama</option><option>My Job Vacancy</option><option>My Property for Sale</option><option>My Skill - Plumber</option></select><label>Boost Type</label><select class='inp' id='boost-type'><option value='Normal'>Normal Boost - Top of State + LGA</option><option value='Nationwide'>Nationwide Boost - Top Nationwide</option><option value='Viral'>Viral Boost - Top Nationwide + Home Feed Top + Search Top</option></select><label>How many days? YOU choose</label><select class='inp' id='boost-days'><option value='1'>1 Day</option><option value='3'>3 Days</option><option value='5'>5 Days</option><option value='7'>7 Days</option></select><div class='card'>Price per day: <b>"+ZPRICES.boostPerDay+" iCoin</b> (Set by GM/CEO only)<br>Total: <b id='boost-total'>"+ZPRICES.boostPerDay+" iCoin for 1 Day</b></div><button class='btn btn-green' onclick='doBoost()'>Boost Now - Pay</button></div>";
  document.getElementById("boost-days").onchange=function(){ var d=parseInt(this.value); document.getElementById("boost-total").textContent=(d*ZPRICES.boostPerDay)+" iCoin for "+d+" Day(s)"; };
};
window.doBoost=function(){
  var item=document.getElementById("boost-item").value; var type=document.getElementById("boost-type").value; var days=parseInt(document.getElementById("boost-days").value); var cost=days*ZPRICES.boostPerDay;
  if(!confirm("Boost '"+item+"' - "+type+" for "+days+" day(s) = "+cost+" iCoin?")) return;
  if(typeof B!=="undefined") B=B-cost;
  pushLive("BOOSTED 🚀",item+" - "+type+" for "+days+" day(s)",USER.name||"You");
  toast("BOOSTED! "+item+" is now FIRST for "+days+" day(s). Paid "+cost+" iCoin."); goHome();
};
// Skill Boost - same rule
window.goSkillBoost=function(){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goHome()'>← Back</button><h2>Boost Your Skill</h2><p>When someone searches your skill, boosted skills show FIRST at top.</p><select class='inp' id='skill-name'><option>Plumber</option><option>Electrician</option><option>Cleaner</option><option>Cook</option><option>Driver</option></select><select class='inp' id='skill-days'><option value='1'>1 Day</option><option value='3'>3 Days</option><option value='7'>7 Days</option></select><button class='btn btn-green' onclick='doSkillBoost()'>Boost Skill</button>";
};
window.doSkillBoost=function(){ var s=document.getElementById("skill-name").value; var d=parseInt(document.getElementById("skill-days").value); var cost=d*ZPRICES.skillBoostPerDay; if(!confirm("Boost Skill '"+s+"' for "+d+" day(s) = "+cost+" iCoin? Price set by GM/CEO.")) return; if(typeof B!=="undefined") B=B-cost; pushLive("SKILL BOOSTED",s+" boosted for "+d+" day(s)",USER.name||"You"); toast("Skill '"+s+"' BOOSTED! You will be found FIRST for "+d+" day(s)."); goHome(); };
