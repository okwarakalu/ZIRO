// ZIRO v71 BUILD 3+4 COMBINED - ONE FILE - NO REBUILD
// Build 3: Followers / Challenge / Gift / Interview / Horsemen / Boost
// Build 4: Sign Up Gender+DOB Permanent + Chat Voice Note + ADA Voice

// --- SIGNUP - GENDER + DOB PERMANENT, AGE AUTO ---
window.getSignupProfile=function(){ try{return JSON.parse(localStorage.getItem("ziro_user")||"{}")}catch(e){return {}} };
window.calcAgeFromDOB=function(dob){ if(!dob) return 0; var d=new Date(dob); if(isNaN(d)) return 0; var now=new Date(); var age=now.getFullYear()-d.getFullYear(); var m=now.getMonth()-d.getMonth(); if(m<0||(m==0&&now.getDate()<d.getDate())) age--; return age; };
window.goSignupFix=function(){
  wipe(); var u=getSignupProfile();
  if(u.gender && u.dob){
    document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>✅ Your Profile - Locked</h2><div class='card'>Name: <b>"+(u.name||"You")+"</b><br>Gender: <b>"+u.gender+" 🔒 PERMANENT</b><br>DOB: <b>"+u.dob+" 🔒</b><br>Age (Auto): <b>"+calcAgeFromDOB(u.dob)+"</b></div><button class='btn btn-green' onclick='goRooms()'>Go to Rooms</button>";
    return;
  }
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>Sign Up - One Time</h2><p>Gender + DOB are <b>PERMANENT</b>. Age is auto from DOB.</p><input class='inp' id='su-name' placeholder='Full Name' value='"+(u.name||"")+"'><label>Gender - Permanent</label><select class='inp' id='su-gender'><option value=''>Select Gender...</option><option>Male</option><option>Female</option></select><label>Date of Birth - Permanent</label><input class='inp' id='su-dob' type='date' onchange='showAutoAge()'><div id='su-age-show' class='card'>Age: -</div><button class='btn btn-green' onclick='saveSignupFix()'>Save - Lock Gender + DOB</button>";
};
window.showAutoAge=function(){ var dob=document.getElementById("su-dob").value; var el=document.getElementById("su-age-show"); if(el) el.innerHTML="Age (Auto): <b>"+calcAgeFromDOB(dob)+" years</b>"; };
window.saveSignupFix=function(){
  var name=document.getElementById("su-name").value.trim(); var g=document.getElementById("su-gender").value; var dob=document.getElementById("su-dob").value;
  if(!name){toast("Enter Name");return} if(!g){toast("Select Gender - Permanent");return} if(!dob){toast("Select DOB");return} if(calcAgeFromDOB(dob)<10){toast("Age must be 10+");return}
  var u=getSignupProfile(); u.name=name; u.gender=g; u.dob=dob; u.age=calcAgeFromDOB(dob);
  try{localStorage.setItem("ziro_user",JSON.stringify(u)); localStorage.setItem("ziro_gender",g); localStorage.setItem("ziro_age",String(u.age)); localStorage.setItem("ziro_dob",dob);}catch(e){}
  window.USER=u; toast("Saved + LOCKED: "+g+" • Age "+u.age); goMyDashboard();
};

// --- FOLLOWERS HUB ---
window.goFollowers=function(){
  wipe(); var f=parseInt(localStorage.getItem("ziro_followers")||"0");
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back to My Home</button><h2>👥 Followers Hub</h2><div class='card'>Your Followers: <b>"+f+"</b><br><small>20 Followers = <b>205 iCoin</b> • 1 Follower = 5 iCoin when you Go Follow</small></div>"+
  "<label><input type='checkbox' id='fl-tc'> I agree to T&C - No fake followers, no refund abuse</label><br><br>"+
  "<button class='btn btn-green' onclick='doGoFollow()'>Go Follow +5 Followers</button>"+
  "<button class='btn btn-white' onclick='buyFollowers()'>Buy 20 Followers - Get 205 iCoin Value</button>"+
  "<div class='card'><b>How it works:</b><br>1. Tick T&C<br>2. Tap Go Follow<br>3. You follow 5 people, they follow you back<br>4. Your count grows</div>";
};
window.doGoFollow=function(){ if(!document.getElementById("fl-tc").checked){toast("Tick T&C first");return} var f=parseInt(localStorage.getItem("ziro_followers")||"0")+5; localStorage.setItem("ziro_followers",String(f)); toast("+5 Followers! Total: "+f); goFollowers(); };
window.buyFollowers=function(){ if(!document.getElementById("fl-tc").checked){toast("Tick T&C first");return} var f=parseInt(localStorage.getItem("ziro_followers")||"0")+20; localStorage.setItem("ziro_followers",String(f)); toast("20 Followers Added! Total: "+f); goFollowers(); };

// --- CHALLENGE ---
window.goChallenge=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🏆 Challenge</h2>"+
  "<div class='card'><b>Invite 20 Friends Challenge</b><br>Share your link, 20 verified joins = Reward<br><button class='btn btn-green' onclick='toast(\"Link Copied: ziro.app/r/AB12CD3460\")'>Copy My Invite Link</button></div>"+
  "<div class='card'><b>100 Viral Challenge</b><br>Get 100 likes / views on a post = Boost FREE<br><button class='btn btn-white' onclick='goBoost()'>Go to Boost</button></div>";
};

// --- GIFT ---
window.goGift=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🎁 Gift iCoin</h2><p>Enter Wallet ID. Full Name shows before you send. Min 10 iCoin.</p>"+
  "<input class='inp' id='gf-id' placeholder='Wallet ID - e.g. ZIRO123' oninput='showGiftName()'><div id='gf-name' class='card'>Enter Wallet ID to see name</div>"+
  "<input class='inp' id='gf-amt' type='number' placeholder='Amount - Min 10'><button class='btn btn-green' onclick='doGift()'>Send Gift</button>";
};
window.showGiftName=function(){ var v=document.getElementById("gf-id").value.trim().toUpperCase(); var el=document.getElementById("gf-name"); if(v=="ZIRO123") el.innerHTML="Receiver: <b>Ada Okafor</b> ✅ Verified"; else if(v) el.innerHTML="Receiver: <b>"+v+" - Name will show after verify</b>"; else el.innerHTML="Enter Wallet ID to see name"; };
window.doGift=function(){ var amt=parseInt(document.getElementById("gf-amt").value||"0"); var id=document.getElementById("gf-id").value.trim(); if(!id){toast("Enter Wallet ID");return} if(amt<10){toast("Min 10 iCoin - 5 is blocked");return} if(amt>(typeof B!=="undefined"?B:0)){toast("Not enough balance");return} window.B-=amt; try{localStorage.setItem("ziro_balance",String(B))}catch(e){} toast("Sent "+amt+" iCoin to "+id+" ✅"); goMyDashboard(); };

// --- INTERVIEW ---
window.goInterview=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🎥 Interview Room</h2><div class='card'><b>20 iCoin / 10 Mins</b><br>Video interview with worker before you hire. Chat + Video.</div><button class='btn btn-green' onclick='toast(\"Interview booked - 20 iCoin. Link sent to both.\")'>Book Interview - 20 iCoin / 10 Mins</button><button class='btn btn-white' onclick='openFullChat(\"Ada Okafor\",\"Cleaner - Interview\")'>Chat Ada First</button>";
};

// --- HORSEMEN ---
window.goHorsemen=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🐎 Horsemen</h2>"+
  "<div class='card'><b>Hire Horsemen - 10 iCoin</b><br>For delivery, errand, protection, follow-up.<br><button class='btn btn-green' onclick='toast(\"Horseman Hired - 10 iCoin. Encrypted Chat opened.\")'>Hire Horseman - 10 iCoin</button></div>"+
  "<div class='card'><b>Become Horseman - Earn 5 Daily</b><br>Apply, get verified, earn daily.<br><button class='btn btn-white' onclick='toast(\"Application sent. You will be verified.\")'>Become Horseman</button></div>"+
  "<div class='card'><b>Encrypted Chat</b><br>All Horsemen chats are encrypted.</div>"+
  "<button class='btn btn-white' onclick='toast(\"Marked NOT INTERESTED - This Horseman expires for you.\")'>NOT INTERESTED - Expire</button>";
};

// --- BOOST ---
window.goBoost=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>🚀 Boost Post</h2><p>You pick days. Boosted posts show <b>FIRST</b> in Platform Home Feed.</p>"+
  "<select class='inp' id='bo-days' onchange='calcBoost()'><option value='3'>3 Days</option><option value='7'>7 Days</option><option value='14'>14 Days</option><option value='30'>30 Days</option></select>"+
  "<input class='inp' id='bo-post' placeholder='What post to Boost?'><div id='bo-total' class='card'>Total: <b>15 iCoin for 3 Days</b> (5 iCoin / day)</div>"+
  "<button class='btn btn-green' onclick='doBoost()'>Boost Now - Show FIRST</button><button class='btn btn-white' onclick='goSkillBoost()'>Boost My Skill Only</button>";
};
window.calcBoost=function(){ var d=parseInt(document.getElementById("bo-days").value||"3"); document.getElementById("bo-total").innerHTML="Total: <b>"+(d*5)+" iCoin for "+d+" Days</b> (5 iCoin / day)"; };
window.doBoost=function(){ var d=parseInt(document.getElementById("bo-days").value||"3"); var cost=d*5; if(cost>(typeof B!=="undefined"?B:0)){toast("Not enough balance");return} window.B-=cost; try{localStorage.setItem("ziro_balance",String(B))}catch(e){} toast("Boosted! Your post shows FIRST for "+d+" days ✅"); goHome(); };
window.goSkillBoost=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>⚡ Boost My Skill Only</h2><p>Your skill shows FIRST in Find Work.</p><input class='inp' placeholder='Your Skill - e.g. Cleaner'><button class='btn btn-green' onclick='toast(\"Skill Boosted! Shows FIRST in Find Work.\")'>Boost Skill - 5 iCoin / Day</button>"; };

// --- CHAT VOICE NOTE - MIC BESIDE TYPE BOX, NOT CALL ---
window._chatRecorder=null; window._chatChunks=[];
window.toggleChatVoice=function(){
  var btn=document.querySelector(".chat-mic");
  if(window._chatRecorder && window._chatRecorder.state=="recording"){ window._chatRecorder.stop(); return; }
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){ toast("Allow Mic permission, then tap 🎤 again"); return; }
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    var rec=new MediaRecorder(stream); window._chatRecorder=rec; window._chatChunks=[];
    rec.ondataavailable=function(e){ if(e.data.size>0) window._chatChunks.push(e.data); };
    rec.onstop=function(){ stream.getTracks().forEach(function(t){t.stop()}); if(btn) btn.textContent="🎤"; var blob=new Blob(window._chatChunks,{type:"audio/webm"}); var url=URL.createObjectURL(blob); var el=document.getElementById("chat-msgs"); if(el) el.innerHTML+="<div class='card' style='background:#FFC007;text-align:right'><b>You 🎤 Voice Note:</b><br><audio controls src='"+url+"' style='width:100%'></audio></div>"; toast("Voice note sent ✅"); };
    rec.start(); if(btn) btn.textContent="⏹️"; toast("Recording voice note... Tap ⏹️ to stop + send");
  }).catch(function(){ toast("Mic blocked - Allow Microphone in browser"); });
};
window.sendChatMsg=function(){ var inp=document.getElementById("chat-in"); var v=inp.value.trim(); if(!v) return; document.getElementById("chat-msgs").innerHTML+="<div class='card' style='background:#FFC007;text-align:right'><b>You:</b> "+v+"</div>"; inp.value=""; setTimeout(function(){ var el=document.getElementById("chat-msgs"); if(el) el.innerHTML+="<div class='card' style='background:#fff'><b>"+(window._chatName||"Them")+":</b> Noted. What date and location?</div>"; },800); };

// --- ADA VOICE ---
window.speakADA=function(text){ try{ if("speechSynthesis" in window){ var u=new SpeechSynthesisUtterance(text); u.lang="en-NG"; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); } }catch(e){} };
window.askADA=function(){ var v=(document.getElementById("ada-in")||{}).value||""; if(!v.trim()){toast("Type or speak your task first");return} var reply="ADA Guide for: '"+v+"'. Step 1: I will find verified workers in your LGA. Step 2: Chat them to confirm price + date. Step 3: Mark Available workers reply first."; var out=document.getElementById("ada-out"); if(out) out.innerHTML="<div class='card'><b>ADA:</b> "+reply+"</div>"; speakADA(reply); toast("ADA replied ✅"); };
window.askADAByVoice=function(){
  var st=document.getElementById("ada-voice-status"); if(st) st.innerHTML="🎤 ADA Voice: Listening... Speak now"; toast("🎤 ADA Listening... Speak now");
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SR){
    try{
      var rec=new SR(); rec.lang="en-NG"; rec.interimResults=false; rec.maxAlternatives=1;
      rec.onresult=function(e){ var text=e.results[0][0].transcript; var inp=document.getElementById("ada-in"); if(inp) inp.value=text; if(st) st.innerHTML="You said: <b>"+text+"</b>"; toast("Heard: "+text); setTimeout(function(){ askADA(); },600); };
      rec.onerror=function(){ if(st) st.innerHTML="Mic error - Tap again and allow Mic"; toast("Mic error - Allow Mic"); };
      rec.start(); return;
    }catch(e){}
  }
  toast("Voice not supported - Type your task instead");
};
