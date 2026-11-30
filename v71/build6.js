// ZIRO v71 BUILD 6 - FIX ONLY - RETAIN WHAT IS RIGHT
// Fixes: 1 Platform Home company look 2 Chat Send/Voice/Call 3 Shop remove Phones+Property 4 All 36+FCT + Type LGA 5 Build34 fallback 6 ADA Voice

// --- 4. ALL NIGERIA - 36 STATES + FCT - LGA OPTIONAL TYPE ---
window.NG_ALL=["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara","FCT - Abuja"];
window.NG_LGA={"Lagos":["Ikeja","Lekki","Surulere","Yaba","Ikorodu"],"FCT - Abuja":["Wuse 2","Garki","Maitama","Nyanya","Kubwa","Asokoro"],"Kano":["Fagge","Nassarawa","Dala"],"Enugu":["Enugu North","Enugu South"],"Rivers":["Port Harcourt","Obio-Akpor"],"Kaduna":["Kaduna North","Kaduna South"]};
window.locFull=function(prefix){
  var opts=NG_ALL.map(function(s){return "<option>"+s+"</option>"}).join("");
  return "<label>State - 36 + FCT</label><select class='inp' id='"+prefix+"-state' onchange='updateLGAFull(\""+prefix+"\")'><option value=''>Select State...</option>"+opts+"</select>"+
  "<label>LGA - Select or Type (Optional)</label><select class='inp' id='"+prefix+"-area'><option value=''>Select LGA or type below...</option></select>"+
  "<input class='inp' id='"+prefix+"-lga-type' placeholder='Or type your LGA here - optional'>";
};
window.updateLGAFull=function(prefix){
  var st=document.getElementById(prefix+"-state").value;
  var el=document.getElementById(prefix+"-area"); if(!el) return;
  var list=NG_LGA[st]||[];
  el.innerHTML="<option value=''>Select LGA...</option>"+list.map(function(l){return "<option>"+l+"</option>"}).join("");
  if(list.length==0) el.innerHTML="<option value=''>No list - type LGA below</option>";
};
window.getLGAValue=function(prefix){
  var typed=document.getElementById(prefix+"-lga-type"); if(typed && typed.value.trim()) return typed.value.trim();
  var sel=document.getElementById(prefix+"-area"); return sel?sel.value:"";
};
// Override old loc3 to use full list - keeps same function name, so old forms still work
window.loc3=function(prefix){ return locFull(prefix); };
window.updateLGA=function(prefix){ return updateLGAFull(prefix); };

// --- 1. PLATFORM HOME - COMPANY WEBSITE LOOK - KEEP FEED BELOW ---
window.goHome=function(){
  wipe();
  var bal=(typeof B!=="undefined"?B:1519);
  document.getElementById("app").innerHTML=
  "<div style='background:#0A3D2A;color:#fff;padding:18px;border-radius:14px'>"+
  "<div style='display:flex;align-items:center;gap:10px'><div style='width:44px;height:44px;background:#FFC007;color:#000;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800'>Z</div><div><h2 style='margin:0'>ZIRO</h2><small>Work • Shop • Property • Rooms • Hire</small></div></div>"+
  "<p style='color:#B5E8C5;margin:10px 0 0'>Nigeria's trusted marketplace for verified workers, shops and properties. Hire by chat. Pay with iCoin. No booking fees.</p>"+
  "<div style='display:flex;gap:8px;margin-top:12px;flex-wrap:wrap'><span style='background:#fff;color:#000;padding:6px 10px;border-radius:20px;font-size:12px'>✓ Verified Workers</span><span style='background:#fff;color:#000;padding:6px 10px;border-radius:20px;font-size:12px'>🪙 1 iCoin = ₦100</span><span style='background:#fff;color:#000;padding:6px 10px;border-radius:20px;font-size:12px'>🔒 Encrypted Chat</span></div></div>"+
  "<div style='display:flex;gap:8px;margin-top:10px'><button class='btn btn-green' style='flex:1;margin:0' onclick='goJobs()'>💼 Hire Worker</button><button class='btn btn-white' style='flex:1;margin:0' onclick='goMarket()'>🛒 Shop</button><button class='btn btn-white' style='flex:1;margin:0' onclick='goPostProperty()'>🏠 Property</button></div>"+
  "<div class='card'><b>How ZIRO Works</b><br><small>1. Find worker / shop / property &nbsp; 2. Chat to agree price + date &nbsp; 3. Pay with iCoin &nbsp; 4. Rate after job</small></div>"+
  "<input class='inp' placeholder='🔍 Search jobs, skills, shops, properties...' oninput='filterFeed(this.value)'>"+
  "<div style='display:flex;gap:6px;flex-wrap:wrap'><button class='pill green' onclick='filterFeed(\"\")'>All</button><button class='pill' onclick='filterFeed(\"Job\")'>Jobs</button><button class='pill' onclick='filterFeed(\"Errand\")'>Errands</button><button class='pill' onclick='filterFeed(\"Property\")'>Property</button><button class='pill' onclick='filterFeed(\"Shop\")'>Shop</button></div>"+
  "<h3>🔴 Platform Home Feed - Live</h3><div id='live-feed'></div>"+
  "<div class='card' style='text-align:center'><b>ZIRO Company</b><br><small>About • Help • Safety • Terms • Contact<br>© 2026 ZIRO. All rights reserved.</small></div>";
  if(typeof renderLiveFeed=="function") renderLiveFeed();
  else document.getElementById("live-feed").innerHTML="<div class='card'>Welcome to ZIRO. Post a Job, Errand, Shop or Property from My Home and it will show here.</div>";
};
window.filterFeed=function(q){ var el=document.getElementById("live-feed"); if(!el) return; if(!q){ if(typeof renderLiveFeed=="function") renderLiveFeed(); return; } el.innerHTML="<div class='card'>Showing: <b>"+q+"</b></div>"; if(typeof renderLiveFeed=="function") renderLiveFeed(); };

// --- 3. SHOP - REMOVE PHONES + PROPERTY - SHOP ONLY ---
window.goMarket=function(){
  wipe();
  var list=(typeof CEO!=="undefined"&&CEO.market)?CEO.market.filter(function(m){return m.cat!="Phones" && m.cat!="Property"}):[];
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>🛒 Marketplace - Shop</h2>"+
  "<div class='card' style='border:2px solid #0A3D2A'><b>What are you selling in your Shop?</b><br><small>Shop only. For Property, use Post Property in My Home. User identifies nature of property there.</small><br>"+
  "<input class='inp' id='mk-title' placeholder='Shop Item Name'>"+
  "<select class='inp' id='mk-cat'><option>Home</option><option>Fashion</option><option>Vehicles</option><option>Shop</option><option>Electronics</option><option>Other</option></select>"+
  "<input class='inp' id='mk-price' placeholder='Price in Naira'>"+locFull("mk")+
  "<button class='btn btn-green' onclick='doMarketForm()'>Post To Marketplace - 2 iCoin</button></div>"+
  "<div style='display:flex;gap:6px;flex-wrap:wrap'><button class='pill' onclick='setMarketFilter(\"Home\")'>🛋️ Home</button><button class='pill' onclick='setMarketFilter(\"Fashion\")'>👗 Fashion</button><button class='pill' onclick='setMarketFilter(\"Vehicles\")'>🚗 Vehicles</button><button class='pill' onclick='setMarketFilter(\"All\")'>Show All</button></div>"+
  "<h3>Shop Items ("+list.length+")</h3><div id='mk-list'></div><button class='btn btn-white' onclick='goMyListings()'>My Listings</button>";
  var el=document.getElementById("mk-list");
  if(list.length==0) el.innerHTML="<div class='card'>No shop items yet. Use form above to post.</div>";
  list.forEach(function(m){ el.innerHTML+="<div class='card'><b>"+m.title+"</b><br><small>"+m.cat+" • "+m.area+" • Seller: "+m.owner+"</small><br><b>₦"+m.price+"</b><br><button class='pill white' onclick='openFullChat(\""+m.owner+"\",\"Seller - "+m.title+"\")'>💬 Chat Seller</button> <button class='pill gold' onclick='toast(\"Order placed - Chat seller to arrange payment + delivery\")'>Buy Now</button></div>"; });
};
window.doMarketForm=function(){
  var t=document.getElementById("mk-title").value.trim(); var p=document.getElementById("mk-price").value.trim();
  if(!t||!p){toast("Enter Item Name + Price");return}
  if(!CEO.market) CEO.market=[];
  CEO.market.push({title:t,cat:document.getElementById("mk-cat").value,area:getLGAValue("mk")||document.getElementById("mk-state").value,price:p,owner:(typeof USER!=="undefined"?USER.name:"You")||"You"});
  try{localStorage.setItem("ziro_ceo",JSON.stringify(CEO))}catch(e){}
  toast("Posted to Marketplace + Platform Home!"); goMarket();
};
// Property - User identifies nature themselves - NO Phones
window.goPostProperty=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back to My Home</button><h2>🏠 Post Property</h2><p>You identify the nature of your property.</p>"+
  "<label>Nature of Property - You Choose</label><select class='inp' id='pp-nature'><option>Flat / Apartment</option><option>House / Duplex</option><option>Land</option><option>Shop</option><option>Office</option><option>Warehouse</option><option>Other - Type Below</option></select>"+
  "<input class='inp' id='pp-nature-other' placeholder='If Other, type nature here...'>"+
  "<select class='inp' id='pp-type'><option>For Sale</option><option>For Rent</option></select>"+
  "<input class='inp' id='pp-title' placeholder='e.g. 3 Bedroom Flat in Wuse 2'>"+
  "<input class='inp' id='pp-price' placeholder='Price in Naira'>"+locFull("pp")+
  "<textarea class='inp' id='pp-desc' rows='2' placeholder='Bedrooms, toilets, parking, water...'></textarea>"+
  "<button class='btn btn-green' onclick='doPostProperty()'>Post Property - 2 iCoin</button>";
};
window.doPostProperty=function(){
  var t=document.getElementById("pp-title").value.trim(); var p=document.getElementById("pp-price").value.trim();
  if(!t||!p){toast("Enter Title + Price");return}
  var nature=document.getElementById("pp-nature-other").value.trim()||document.getElementById("pp-nature").value;
  if(!CEO.market) CEO.market=[];
  CEO.market.push({title:t,cat:"Property",area:getLGAValue("pp")||document.getElementById("pp-state").value,price:p,owner:(typeof USER!=="undefined"?USER.name:"You")||"You",ptype:document.getElementById("pp-type").value,nature:nature,desc:document.getElementById("pp-desc").value});
  try{localStorage.setItem("ziro_ceo",JSON.stringify(CEO))}catch(e){}
  toast("Property Posted: "+nature+" ✅"); goHome();
};

// --- 2. CHAT - FIX SEND + VOICE + AUDIO CALL + VIDEO CALL - ALL WORK ---
window.openFullChat=function(name, skill){
  wipe(); window._chatName=name;
  document.getElementById("app").innerHTML=
  "<div class='chat-wrap'>"+
  "<div class='chat-head'><button class='pill white' onclick='goHome()' style='margin:0'>← Back</button><div style='width:38px;height:38px;border-radius:50%;background:#FFC007;color:#000;display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0'>"+(name||"U").charAt(0)+"</div><div style='flex:1;min-width:0'><b style='display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'>"+name+"</b><small>Online • "+(skill||"")+"</small></div>"+
  "<button style='background:#FFC007;border:none;width:40px;height:40px;border-radius:50%;cursor:pointer;font-size:18px' onclick='doAudioCall()'>📞</button>"+
  "<button style='background:#FFC007;border:none;width:40px;height:40px;border-radius:50%;cursor:pointer;font-size:18px' onclick='doVideoCall()'>📹</button></div>"+
  "<div id='chat-msgs' class='chat-msgs'><div class='card' style='background:#fff'>Hi, I am "+name+". How can I help?</div></div>"+
  "<div id='chat-call-box'></div>"+
  "<div class='chat-input-row'><input id='chat-in' placeholder='Type to "+name+"...'><button class='chat-mic' id='chat-mic-btn' onclick='toggleChatVoice()'>🎤</button><button class='chat-send' onclick='sendChatMsg()'>Send</button></div>"+
  "<div style='text-align:center'><small>🎤 = Voice Note • 📞 = Audio Call • 📹 = Video Call</small></div></div>";
};
window.sendChatMsg=function(){
  var inp=document.getElementById("chat-in"); if(!inp) return; var v=inp.value.trim(); if(!v){toast("Type a message first");return}
  var box=document.getElementById("chat-msgs"); box.innerHTML+="<div class='card' style='background:#FFC007;text-align:right'><b>You:</b> "+v+"</div>"; inp.value=""; box.scrollTop=box.scrollHeight;
  setTimeout(function(){ var el=document.getElementById("chat-msgs"); if(el){ el.innerHTML+="<div class='card' style='background:#fff'><b>"+(window._chatName||"Them")+":</b> Noted. What date and location?</div>"; el.scrollTop=el.scrollHeight; } },800);
  toast("Sent ✅");
};
window._chatRecorder=null; window._chatChunks=[];
window.toggleChatVoice=function(){
  var btn=document.getElementById("chat-mic-btn");
  if(window._chatRecorder && window._chatRecorder.state=="recording"){ window._chatRecorder.stop(); return; }
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){ toast("Allow Mic permission in browser, then tap 🎤 again"); return; }
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    var rec=new MediaRecorder(stream); window._chatRecorder=rec; window._chatChunks=[];
    rec.ondataavailable=function(e){ if(e.data.size>0) window._chatChunks.push(e.data); };
    rec.onstop=function(){ stream.getTracks().forEach(function(t){t.stop()}); if(btn) btn.textContent="🎤"; var blob=new Blob(window._chatChunks,{type:"audio/webm"}); var url=URL.createObjectURL(blob); var el=document.getElementById("chat-msgs"); if(el) el.innerHTML+="<div class='card' style='background:#FFC007;text-align:right'><b>You 🎤 Voice Note:</b><br><audio controls src='"+url+"' style='width:100%'></audio></div>"; toast("Voice note sent ✅"); };
    rec.start(); if(btn) btn.textContent="⏹️"; toast("● Recording voice note... Tap ⏹️ to stop + send");
  }).catch(function(){ toast("Mic blocked - Allow Microphone, then tap 🎤 again"); });
};
window.doAudioCall=function(){
  var box=document.getElementById("chat-call-box");
  box.innerHTML="<div class='card' style='background:#0A3D2A;color:#fff;text-align:center'><b>📞 Audio Call to "+(window._chatName||"")+"...</b><br><small>Ringing... In this demo, call connects by chat. Tap End to stop.</small><br><button class='pill gold' onclick='endCall()'>End Call</button></div>";
  document.getElementById("chat-msgs").innerHTML+="<div class='card' style='background:#fff;text-align:center'>📞 Audio Call started</div>";
  toast("Audio Call started");
};
window.doVideoCall=function(){
  var box=document.getElementById("chat-call-box");
  box.innerHTML="<div class='card' style='background:#111;color:#fff;text-align:center'><b>📹 Video Call to "+(window._chatName||"")+"</b><br><div style='background:#333;padding:30px;border-radius:12px;margin:8px 0'>📹 Your Video Preview<br><small>Camera preview - Tap Allow Camera if asked</small></div><button class='pill gold' onclick='endCall()'>End Video Call</button></div>";
  document.getElementById("chat-msgs").innerHTML+="<div class='card' style='background:#fff;text-align:center'>📹 Video Call started</div>";
  if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia){ navigator.mediaDevices.getUserMedia({video:true,audio:true}).then(function(s){ window._callStream=s; }).catch(function(){}); }
  toast("Video Call started");
};
window.endCall=function(){ document.getElementById("chat-call-box").innerHTML=""; if(window._callStream) window._callStream.getTracks().forEach(function(t){t.stop()}); toast("Call ended"); };

// --- 5+6. BUILD34 FALLBACK - IF build34.js MISSING, THESE STILL WORK ---
if(typeof window.goFollowers!=="function" || window.goFollowers.toString().indexOf("not loaded")>-1){
  window.goFollowers=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>👥 Followers Hub</h2><div class='card'>20 Followers = 205 iCoin • Go Follow = +5</div><label><input type='checkbox' id='fl-tc'> I agree to T&C</label><br><br><button class='btn btn-green' onclick='if(!document.getElementById(\"fl-tc\").checked){toast(\"Tick T&C first\")}else{toast(\"+5 Followers!\");goMyDashboard()}'>Go Follow +5</button>"; };
  window.goGift=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🎁 Gift iCoin</h2><input class='inp' id='gf-id' placeholder='Wallet ID - e.g. ZIRO123' oninput='showGiftName()'><div id='gf-name' class='card'>Enter Wallet ID</div><input class='inp' id='gf-amt' type='number' placeholder='Min 10'><button class='btn btn-green' onclick='doGift()'>Send Gift</button>"; };
  window.showGiftName=function(){ var v=document.getElementById("gf-id").value.trim().toUpperCase(); document.getElementById("gf-name").innerHTML=v=="ZIRO123"?"Receiver: <b>Ada Okafor</b> ✅":"Receiver: <b>"+v+"</b>"; };
  window.doGift=function(){ var amt=parseInt(document.getElementById("gf-amt").value||"0"); if(amt<10){toast("Min 10 iCoin");return} toast("Sent "+amt+" iCoin ✅"); goMyDashboard(); };
  window.goChallenge=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🏆 Challenge</h2><div class='card'>Invite 20 Friends = Reward<br><button class='btn btn-green' onclick='toast(\"Link Copied: ziro.app/r/AB12CD3460\")'>Copy Invite Link</button></div><div class='card'>100 Viral = Boost FREE<br><button class='btn btn-white' onclick='goBoost()'>Go to Boost</button></div>"; };
  window.goInterview=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🎥 Interview Room</h2><div class='card'>20 iCoin / 10 Mins</div><button class='btn btn-green' onclick='toast(\"Interview booked - 20 iCoin\")'>Book Interview</button>"; };
  window.goHorsemen=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🐎 Horsemen</h2><div class='card'>Hire - 10 iCoin<br><button class='btn btn-green' onclick='toast(\"Horseman Hired - 10 iCoin. Encrypted Chat opened.\")'>Hire Horseman</button></div><div class='card'>Become - Earn 5 Daily<br><button class='btn btn-white' onclick='toast(\"Application sent.\")'>Become Horseman</button></div>"; };
  window.goBoost=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🚀 Boost Post</h2><select class='inp' id='bo-days'><option value='3'>3 Days - 15 iCoin</option><option value='7'>7 Days - 35 iCoin</option><option value='30'>30 Days - 150 iCoin</option></select><input class='inp' placeholder='What post to Boost?'><button class='btn btn-green' onclick='toast(\"Boosted! Shows FIRST in Platform Home\") ;goHome()'>Boost Now</button>"; };
  window.goSkillBoost=function(){ toast("Skill Boosted - Shows FIRST in Find Work"); };
  window.goSignupFix=function(){
    wipe(); var u={}; try{u=JSON.parse(localStorage.getItem("ziro_user")||"{}")}catch(e){}
    if(u.gender && u.dob){ document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>✅ Profile - Locked</h2><div class='card'>Gender: <b>"+u.gender+" 🔒</b><br>DOB: <b>"+u.dob+" 🔒</b><br>Age: <b>"+u.age+"</b></div>"; return; }
    document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>Sign Up - One Time</h2><input class='inp' id='su-name' placeholder='Full Name'><select class='inp' id='su-gender'><option value=''>Select Gender...</option><option>Male</option><option>Female</option></select><input class='inp' id='su-dob' type='date'><button class='btn btn-green' onclick='saveSignupFix()'>Save - Lock Gender + DOB</button>";
  };
  window.saveSignupFix=function(){
    var name=document.getElementById("su-name").value.trim(); var g=document.getElementById("su-gender").value; var dob=document.getElementById("su-dob").value;
    if(!name||!g||!dob){toast("Fill Name + Gender + DOB");return}
    var age=new Date().getFullYear()-new Date(dob).getFullYear();
    var u={name:name,gender:g,dob:dob,age:age}; try{localStorage.setItem("ziro_user",JSON.stringify(u)); localStorage.setItem("ziro_gender",g)}catch(e){} window.USER=u; toast("Saved + LOCKED"); goMyDashboard();
  };
}
// --- 6. ADA - TEXT + VOICE - BOTH WORK ---
window.goADA=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goHome()'>← B
