// ZIRO v71 BUILD 5 - LAYOUT FIX ONLY - FACEBOOK STRUCTURE
// Personal Home != Platform Home | Each screen shows ONLY its own content | Chat fixed, ADA does NOT cover Send | Marketplace FORM FIRST

// --- FIX ADA FLOATING BUTTON - MOVE IT UP, NEVER COVER SEND ---
(function(){
  var s=document.createElement("style");
  s.textContent=
  "#ada-float{position:fixed;right:12px;bottom:82px;width:58px;height:58px;border-radius:50%;background:#0A3D2A;color:#fff;border:2px solid #FFC007;font-weight:800;z-index:9000;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.25)}"+
  ".chat-wrap{display:flex;flex-direction:column;height:calc(100vh - 140px)}"+
  ".chat-head{position:sticky;top:0;background:#0A3D2A;color:#fff;padding:10px;border-radius:12px;display:flex;align-items:center;gap:10px;z-index:10}"+
  ".chat-msgs{flex:1;overflow:auto;padding:10px;background:#F7F7F5;border-radius:12px;margin:10px 0}"+
  ".chat-input-row{position:sticky;bottom:0;background:#fff;padding:8px;border-top:1px solid #eee;display:flex;gap:8px;align-items:center;z-index:10}"+
  ".chat-input-row input{flex:1;padding:12px;border:1px solid #ddd;border-radius:20px}"+
  ".chat-mic{width:44px;height:44px;border-radius:50%;border:1px solid #ddd;background:#fff;font-size:20px;cursor:pointer;flex-shrink:0}"+
  ".chat-send{background:#0A3D2A;color:#fff;border:none;padding:12px 16px;border-radius:20px;font-weight:700;cursor:pointer;flex-shrink:0}";
  document.head.appendChild(s);
  // Remove old ADA circle if it exists in DOM, we will use #ada-float instead
  window.addEventListener("load",function(){ setTimeout(fixADAFloat,500); });
  window.fixADAFloat=function(){
    var old=document.querySelector(".bottom-nav"); // keep bottom nav
    var f=document.getElementById("ada-float"); if(!f){ f=document.createElement("button"); f.id="ada-float"; f.textContent="ADA"; f.onclick=function(){ if(typeof goADA=="function") goADA(); }; document.body.appendChild(f); }
  };
  fixADAFloat();
})();

// --- PLATFORM HOME - ONLY FEED, NO PERSONAL BUTTONS ---
window.goHome=function(){
  wipe(); if(typeof fixADAFloat=="function") fixADAFloat();
  var bal=(typeof B!=="undefined"?B:1419);
  document.getElementById("app").innerHTML=
  "<h2>🏠 ZIRO - Platform Home</h2><p>All users. Jobs, Errands, Shops, Properties. Boosted show FIRST.</p>"+
  "<input class='inp' placeholder='🔍 Search jobs, skills, shops, properties...' oninput='filterFeed(this.value)'>"+
  "<div style='display:flex;gap:6px;flex-wrap:wrap'><button class='pill green' onclick='filterFeed(\"\")'>All</button><button class='pill' onclick='filterFeed(\"Job\")'>Jobs</button><button class='pill' onclick='filterFeed(\"Errand\")'>Errands</button><button class='pill' onclick='filterFeed(\"Property\")'>Property</button><button class='pill' onclick='filterFeed(\"Shop\")'>Shop</button></div>"+
  "<h3>🔴 Platform Home Feed - Live</h3><div id='live-feed'></div>";
  if(typeof renderLiveFeed=="function") renderLiveFeed();
};
window.filterFeed=function(q){
  var el=document.getElementById("live-feed"); if(!el) return;
  if(!q){ if(typeof renderLiveFeed=="function") renderLiveFeed(); return; }
  el.innerHTML="<div class='card'>Showing results for: <b>"+q+"</b><br><small>Boosted posts show first.</small></div>";
  if(typeof renderLiveFeed=="function") renderLiveFeed();
};

// --- PERSONAL HOME - MY HOME - ONLY MY THINGS, LIKE FACEBOOK PROFILE ---
window.goMyDashboard=function(){
  wipe(); if(typeof fixADAFloat=="function") fixADAFloat();
  var u={}; try{u=JSON.parse(localStorage.getItem("ziro_user")||"{}")}catch(e){}
  var bal=(typeof B!=="undefined"?B:1419);
  document.getElementById("app").innerHTML=
  "<h2>👤 My Home - "+(u.name||"You")+"</h2>"+
  "<div class='card'>Balance: <b>"+bal+" iCoin</b> • 1 iCoin = ₦100<br>Gender: <b>"+(u.gender||"Not Set")+" 🔒</b> • Age: <b>"+(u.age||"-")+" (Auto from DOB)</b><br>Referral: <b>ziro.app/r/AB12CD3460</b> • Earn 5 iCoin per verified invite</div>"+
  "<button class='btn btn-green' onclick='goSignupFix()'>📝 Sign Up / View Profile - Gender + DOB</button>"+
  "<h3>My Actions</h3>"+
  "<button class='btn btn-green' onclick='goICoinShop()'>🪙 iCoin Shop - Buy iCoin</button>"+
  "<button class='btn btn-white' onclick='goPostJob()'>+ Post Job Vacancy</button>"+
  "<button class='btn btn-white' onclick='goCreateErrand()'>+ Create Errand</button>"+
  "<button class='btn btn-white' onclick='goPostProperty()'>🏠 Post Property - Sale / Rent</button>"+
  "<button class='btn btn-white' onclick='goSellItem()'>🏪 Post Shop / Sell Item</button>"+
  "<button class='btn btn-white' onclick='markAvailable()'>✅ Mark Available - 5 iCoin</button>"+
  "<h3>My Money / Growth</h3>"+
  "<button class='btn btn-white' onclick='goGift()'>🎁 Gift iCoin</button>"+
  "<button class='btn btn-white' onclick='goFollowers()'>👥 Followers Hub</button>"+
  "<button class='btn btn-white' onclick='goChallenge()'>🏆 Challenge</button>"+
  "<button class='btn btn-white' onclick='goBoost()'>🚀 Boost Post / Skill</button>"+
  "<button class='btn btn-white' onclick='goInterview()'>🎥 Interview Room</button>"+
  "<button class='btn btn-white' onclick='goHorsemen()'>🐎 Horsemen</button>"+
  "<h3>🔔 My Personal Notifications - Only If I Am Available</h3><div id='personal-notif'></div>"+
  "<h3>📋 My Listings</h3><button class='btn btn-white' onclick='goMyListings()'>View My Listings</button>";
  if(typeof renderPersonalNotif=="function") renderPersonalNotif();
};
window.goPostJob=function(){ if(typeof goMyDashboardPostJob=="function") return goMyDashboardPostJob(); wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back to My Home</button><h2>Post Job Vacancy</h2><input class='inp' placeholder='Job Title - e.g. Cleaner needed'><input class='inp' placeholder='Pay in iCoin'>"+loc3("pj")+"<button class='btn btn-green' onclick='toast(\"Job Posted to Platform Home!\");goHome()'>Post Job - Live Now</button>"; };
window.goCreateErrand=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMyDashboard()'>← Back to My Home</button><h2>Create Errand</h2><input class='inp' placeholder='e.g. Pick up parcel from Nyanya, deliver to Maitama'><input class='inp' placeholder='Price YOU pay in iCoin - e.g. 15'><button class='btn btn-green' onclick='toast(\"Errand Sent Live!\");goHome()'>Send Errand - Live Now</button>"; };
window.markAvailable=function(){ toast("You are Marked Available - 5 iCoin. You will get Personal Notifications now."); if(typeof renderPersonalNotif=="function") renderPersonalNotif(); };

// --- WORK - ONLY WORKERS, NOTHING ELSE ---
window.goJobs=function(){
  wipe();
  var workers=[
    {name:"Ada Okafor",skill:"Cleaner, Cook",loc:"Lagos - Lekki"},
    {name:"Musa Bello",skill:"Plumber, Electrician",loc:"Kano - Fagge"},
    {name:"Chidinma Eze",skill:"Nanny, Cook",loc:"Enugu - Enugu North"},
    {name:"Tunde Bakare",skill:"Driver, Mechanic",loc:"Lagos - Ikeja"}
  ];
  var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>Find Work - Workers</h2><p>Verified workers. Tap Chat to discuss and hire. No Booking.</p>";
  workers.forEach(function(w){ h+="<div class='card'><b>"+w.name+"</b><br><small>"+w.loc+" • "+w.skill+"</small><br><span class='badge-green'>✓ Verified</span><br><button class='btn btn-green' onclick='openFullChat(\""+w.name+"\",\""+w.skill+"\")'>💬 Chat to Hire</button></div>"; });
  document.getElementById("app").innerHTML=h;
};

// --- MARKETPLACE - FORM FIRST, ITEMS BELOW, NOT ITEMS FIRST ---
window.goMarket=function(){
  wipe();
  var list=(typeof CEO!=="undefined"&&CEO.market)?CEO.market:[];
  var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>🛒 Marketplace - Sell</h2>"+
  "<div class='card' style='border:2px solid #0A3D2A'><b>What are you selling?</b><br>Fill form, it goes Live to Platform Home.<br>"+
  "<input class='inp' id='mk-title' placeholder='Item / Property / Shop Name'>"+
  "<select class='inp' id='mk-cat'><option>Phones</option><option>Home</option><option>Fashion</option><option>Vehicles</option><option>Property</option><option>Shop</option></select>"+
  "<input class='inp' id='mk-price' placeholder='Price in Naira'>"+
  loc3("mk")+
  "<button class='btn btn-green' onclick='doMarketForm()'>Post To Marketplace - 2 iCoin</button></div>"+
  "<div style='display:flex;gap:6px;flex-wrap:wrap'><button class='pill' onclick='setMarketFilter(\"Phones\")'>📱 Phones</button><button class='pill' onclick='setMarketFilter(\"Home\")'>🛋️ Home</button><button class='pill' onclick='setMarketFilter(\"Fashion\")'>👗 Fashion</button><button class='pill' onclick='setMarketFilter(\"Vehicles\")'>🚗 Vehicles</button><button class='pill' onclick='setMarketFilter(\"Property\")'>🏠 Property</button><button class='pill' onclick='setMarketFilter(\"All\")'>Show All</button></div>"+
  "<h3>Market Items ("+list.length+") - Below Form</h3>";
  list.forEach(function(m){ h+="<div class='card'><b>"+m.title+"</b><br><small>"+m.cat+" • "+m.area+" • Seller: "+m.owner+"</small><br><b>₦"+m.price+"</b><br><button class='pill white' onclick='openFullChat(\""+m.owner+"\",\"Seller - "+m.title+"\")'>💬 Chat Seller</button> <button class='pill gold' onclick='toast(\"Order placed - Chat seller to arrange payment + delivery\")'>Buy Now</button></div>"; });
  h+="<button class='btn btn-white' onclick='goMyListings()'>My Listings</button>";
  document.getElementById("app").innerHTML=h;
};
window.doMarketForm=function(){
  var t=document.getElementById("mk-title").value.trim(); var p=document.getElementById("mk-price").value.trim();
  if(!t||!p){toast("Enter Item Name + Price");return}
  if(!CEO.market) CEO.market=[];
  CEO.market.push({title:t,cat:document.getElementById("mk-cat").value,area:document.getElementById("mk-area")?document.getElementById("mk-area").value:"Nigeria",price:p,owner:(typeof USER!=="undefined"?USER.name:"You")||"You"});
  try{localStorage.setItem("ziro_ceo",JSON.stringify(CEO))}catch(e){}
  if(typeof pushLive=="function") pushLive("MARKET",t,(typeof USER!=="undefined"?USER.name:"You")||"You");
  toast("Posted to Marketplace + Platform Home!"); goMarket();
};
window.goSellItem=function(){ goMarket(); toast("Use the Form at top of Marketplace to sell."); };
window.goPostProperty=function(){ wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMarket()'>← Back to Marketplace</button><h2>🏠 Post Property</h2><p>Form first, like Marketplace.</p><select class='inp' id='pp-type'><option>For Sale</option><option>For Rent</option><option>Shop for Sale</option><option>Shop for Rent</option></select><input class='inp' id='pp-title' placeholder='e.g. 3 Bedroom Flat in Wuse 2'><input class='inp' id='pp-price' placeholder='Price in Naira'>"+loc3("pp")+"<button class='btn btn-green' onclick='doPostProperty()'>Post Property - 2 iCoin</button>"; };

// --- ROOMS - ONLY ROOMS, NO GENDER FORM, NO HOME BUTTONS ---
window.goRooms=function(){
  wipe();
  var u={}; try{u=JSON.parse(localStorage.getItem("ziro_user")||"{}")}catch(e){}
  var g=u.gender||localStorage.getItem("ziro_gender")||"";
  if(!g||!u.dob){
    document.getElementById("app").innerHTML="<button class='pill white' onclick='goHome()'>← Back</button><h2>Rooms - Live</h2><div class='card'>First set Gender + DOB at Sign Up. Rooms does NOT ask it.</div><button class='btn btn-green' onclick='goSignupFix()'>Go to Sign Up</button>";
    return;
  }
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>Rooms - Live</h2><p>You: <b>"+(u.name||"You")+" • "+g+" 🔒 • Age "+(u.age||"")+"</b></p>"+
  "<div class='card'><b>🔵 General Male Room</b><br><small>Verified Male only • Temp Name ONLY • 2 iCoin • 48h</small><br><button class='pill gold' onclick='enterRoom6(\"Male\",2)'>Enter Male Room</button></div>"+
  "<div class='card'><b>🟣 General Female Room</b><br><small>Verified Female only • Temp Name ONLY • 2 iCoin • 48h</small><br><button class='pill gold' onclick='enterRoom6(\"Female\",2)'>Enter Female Room</button></div>"+
  "<div class='card'><b>🟢 Combined Room - 18+</b><br><small>Both Genders • Temp Name ONLY • 7 iCoin • 48h</small><br><button class='pill gold' onclick='enterRoom6(\"Combined\",7)'>Enter Combined</button></div>"+
  "<h3>Sub-Rooms - Live, Disappear 24h</h3><div id='sub-list'></div>";
  try{var subs=JSON.parse(localStorage.getItem("ziro_subrooms")||"[]"); document.getElementById("sub-list").innerHTML=subs.length?subs.map(function(r,i){return "<div class='card'><b>"+r.title+"</b><br><button class='pill green' onclick='openSubRoom("+i+")'>Join</button></div>"}).join(""):"<div class='card'>No Sub-Rooms yet.</div>";}catch(e){}
};

// --- CHAT - FIXED HEADER, FIXED INPUT, ADA NEVER COVERS SEND ---
window.openFullChat=function(name, skill){
  wipe(); window._chatName=name;
  document.getElementById("app").innerHTML=
  "<div class='chat-wrap'>"+
  "<div class='chat-head'><button class='pill white' onclick='goHome()' style='margin:0'>← Back</button><div style='width:38px;height:38px;border-radius:50%;background:#FFC007;color:#000;display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0'>"+(name||"U").charAt(0)+"</div><div style='flex:1;min-width:0'><b style='display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'>"+name+"</b><small>Online • "+(skill||"")+"</small></div><button style='background:#FFC007;border:none;width:36px;height:36px;border-radius:50%;cursor:pointer' onclick='toast(\"📞 Audio Call to "+name+"\")'>📞</button><button style='background:#FFC007;border:none;width:36px;height:36px;border-radius:50%;cursor:pointer' onclick='toast(\"📹 Video Call to "+name+"\")'>📹</button></div>"+
  "<div id='chat-msgs' class='chat-msgs'><div class='card' style='background:#fff'>Hi, I am "+name+". How can I help?</div></div>"+
  "<div class='chat-input-row'><input id='chat-in' placeholder='Type to "+name+"...'><button class='chat-mic' onclick='toggleChatVoice()'>🎤</button><button class='chat-send' onclick='sendChatMsg()'>Send</button></div>"+
  "<div style='text-align:center'><small>🎤 = Voice Note • 📞 / 📹 = Call (separate)</small></div>"+
  "</div>";
};
// ADA - CLEAN, NO FLOATING OVERLAP
window.goADA=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>🔵 ADA</h2><p>Describe your task. ADA will arrange it and give precise Guide / Prompt.</p>"+
  "<textarea class='inp' id='ada-in' rows='3' placeholder='e.g. I need a cleaner in Lekki tomorrow...'></textarea>"+
  "<button class='btn btn-green' onclick='askADA()'>Ask ADA</button>"+
  "<button class='btn btn-white' onclick='askADAByVoice()'>🎤 Ask by Voice</button>"+
  "<div id='ada-voice-status' style='text-align:center;margin:8px 0'><small>Tap 🎤, speak, ADA hears + replies</small></div><div id='ada-out'></div>";
};
