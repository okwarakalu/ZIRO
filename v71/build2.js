// ZIRO v71 BUILD 2 - FIND WORK CHAT ONLY + SHOP + ROOMS + SUB-ROOMS
// RULES: Find Work NO Book, Only Chat | Shop categories filter | Rooms Temp Name ONLY 48h, Retain SAME price | Gender LOCKED | No Coin in General Room | SOS Flag Host | Sub-Room FREE, Admin 15/15, Retain 20 + Rejoin 10

// --- FIND WORK - NO BOOK, ONLY CHAT ---
window.goJobs=function(){
  wipe();
  var workers=[
    {name:"Ada Okafor",skill:"Cleaner, Cook",loc:"Lagos - Lekki"},
    {name:"Musa Bello",skill:"Plumber, Electrician",loc:"Kano - Fagge"},
    {name:"Chidinma Eze",skill:"Nanny, Cook",loc:"Enugu - Enugu North"},
    {name:"Tunde Bakare",skill:"Driver, Mechanic",loc:"Lagos - Ikeja"}
  ];
  var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>Find Work - Workers</h2><p>Verified workers. Tap <b>Chat</b> to discuss and hire. No Booking.</p>";
  workers.forEach(function(w){ h+="<div class='card'><b>"+w.name+"</b><br><small>"+w.loc+" • "+w.skill+"</small><br><span class='badge-green'>✓ Verified</span><br><button class='btn btn-green' onclick='openFullChat(\""+w.name+"\",\""+w.skill+"\")'>💬 Chat to Hire</button></div>"; });
  document.getElementById("app").innerHTML=h;
};

// --- SHOP / MARKETPLACE ---
window.MARKET_FILTER="All";
window.setMarketFilter=function(c){ MARKET_FILTER=c; goMarket(); };
window.goMarket=function(){
  wipe();
  if(!CEO.market) CEO.market=[
    {title:"iPhone 12 - Neatly Used",cat:"Phones",area:"Wuse 2",price:"180000",owner:"Musa Bello"},
    {title:"Sofa Set - 3 Seater",cat:"Home",area:"Garki",price:"120000",owner:"Ada Okafor"},
    {title:"Ankara Gown - New",cat:"Fashion",area:"Lekki",price:"25000",owner:"Chidinma Eze"},
    {title:"Toyota Camry 2012",cat:"Vehicles",area:"Ikeja",price:"3500000",owner:"Tunde Bakare"}
  ];
  var list=CEO.market.filter(function(m){return MARKET_FILTER=="All"||m.cat==MARKET_FILTER});
  var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>Marketplace</h2><p>Showing: <b>"+MARKET_FILTER+"</b></p>"+
  "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px'><div class='tile' onclick='setMarketFilter(\"Phones\")'><div class='ico'>📱</div><b>Phones</b></div><div class='tile' onclick='setMarketFilter(\"Home\")'><div class='ico'>🛋️</div><b>Home</b></div><div class='tile' onclick='setMarketFilter(\"Fashion\")'><div class='ico'>👗</div><b>Fashion</b></div><div class='tile' onclick='setMarketFilter(\"Vehicles\")'><div class='ico'>🚗</div><b>Vehicles</b></div><div class='tile' style='grid-column:span 2' onclick='setMarketFilter(\"All\")'><b>Show All</b></div></div>"+
  "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px'><button class='btn btn-green' onclick='goSellItem()'>+ Sell Item - 2 iCoin</button><button class='btn btn-green' onclick='goMyListings()'>My Listings</button></div><h3>Market Items ("+list.length+")</h3>";
  list.forEach(function(m){ h+="<div class='card'><b>"+m.title+"</b><br><small>"+m.cat+" • "+m.area+" • Seller: "+m.owner+"</small><br><b>₦"+m.price+"</b><br><button class='pill white' onclick='openFullChat(\""+m.owner+"\",\"Seller - "+m.title+"\")'>💬 Chat Seller</button> <button class='pill gold' onclick='toast(\"Order placed for "+m.title+"! Chat seller to arrange payment + delivery.\")'>Buy Now</button></div>"; });
  document.getElementById("app").innerHTML=h;
};
window.goSellItem=function(){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goMarket()'>← Back</button><h2>Sell Item - 2 iCoin</h2><input class='inp' id='si-title' placeholder='Item Title'><select class='inp' id='si-cat'><option>Phones</option><option>Home</option><option>Fashion</option><option>Vehicles</option></select><input class='inp' id='si-price' placeholder='Price in Naira'>"+loc3("si")+"<button class='btn btn-green' onclick='doSellItem()'>List Item</button>";
};
window.doSellItem=function(){ var t=document.getElementById("si-title").value.trim(); var p=document.getElementById("si-price").value.trim(); if(!t||!p){toast("Enter Title + Price");return} if(!CEO.market) CEO.market=[]; CEO.market.push({title:t,cat:document.getElementById("si-cat").value,area:document.getElementById("si-area")?document.getElementById("si-area").value:"Nigeria",price:p,owner:USER.name||"You"}); try{localStorage.setItem("ziro_ceo",JSON.stringify(CEO))}catch(e){} pushLive("MARKET",t,USER.name||"You"); toast("Item Listed!"); goMarket(); };
window.goMyListings=function(){ wipe(); var me=USER.name||"You"; var list=(CEO.market||[]).filter(function(m){return m.owner==me}); var h="<button class='pill white' onclick='goMarket()'>← Back</button><h2>My Listings</h2>"; if(list.length==0) h+="<div class='card'>No listings yet.</div>"; list.forEach(function(m){h+="<div class='card'><b>"+m.title+"</b><br><b>₦"+m.price+"</b></div>"}); document.getElementById("app").innerHTML=h; };

// --- ROOMS ---
window.getTempName=function(room){ try{var a=JSON.parse(localStorage.getItem("ziro_tempnames")||"{}"); var r=a[room]; if(!r) return null; if(Date.now()>r.expires){delete a[room]; localStorage.setItem("ziro_tempnames",JSON.stringify(a)); return null} return r.name;}catch(e){return null} };
window.saveTempName=function(room,name,price){ try{var a=JSON.parse(localStorage.getItem("ziro_tempnames")||"{}"); a[room]={name:name,expires:Date.now()+48*60*60*1000,price:price}; localStorage.setItem("ziro_tempnames",JSON.stringify(a))}catch(e){} };
window.retainTempName=function(room){ try{var a=JSON.parse(localStorage.getItem("ziro_tempnames")||"{}"); var r=a[room]; if(!r){toast("No Temp Name to retain");return} var cost=r.price||2; if(!confirm("Retain '"+r.name+"' for NEXT 48h for SAME price: "+cost+" iCoin?")) return; r.expires=Date.now()+48*60*60*1000; a[room]=r; localStorage.setItem("ziro_tempnames",JSON.stringify(a)); toast("Retained +48h - "+cost+" iCoin"); goRooms();}catch(e){} };
window.setGenderAge=function(){
  var old=localStorage.getItem("ziro_gender"); if(old){toast("Gender LOCKED: "+old+" - Cannot be edited"); goRooms(); return}
  var g=document.getElementById("rg-gender").value; var age=parseInt(document.getElementById("rg-age").value||"0");
  if(!g){toast("Select Verified Gender");return} if(!age||age<10){toast("Enter real Age");return}
  USER.gender=g; USER.age=age; try{localStorage.setItem("ziro_gender",g); localStorage.setItem("ziro_age",String(age)); localStorage.setItem("ziro_user",JSON.stringify(USER))}catch(e){} toast("Saved + LOCKED: "+g); goRooms();
};
window.goRooms=function(){
  wipe(); var g=localStorage.getItem("ziro_gender")||""; var age=localStorage.getItem("ziro_age")||"";
  var subs=[]; try{subs=JSON.parse(localStorage.getItem("ziro_subrooms")||"[]").filter(function(r){return (Date.now()-r.created)<24*60*60*1000})}catch(e){subs=[]}
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>Rooms - Live</h2><p>Gender: <b>"+(g||"Not Set")+"</b> "+(g?"🔒 LOCKED":"")+" • Age: <b>"+(age||"Not Set")+"</b></p>"+
  "<div class='card'><b>Set Gender + Age (ONE TIME - LOCKED)</b><br><select class='inp' id='rg-gender'><option value=''>Select Gender...</option><option>Male</option><option>Female</option></select><input class='inp' id='rg-age' type='number' placeholder='Age'><button class='btn btn-green' onclick='setGenderAge()'>Save + Lock</button></div>"+
  "<div class='card'><b>🔵 General Male Room</b><br><small>Verified Male only • Temp Name ONLY • 2 iCoin • 48h</small><br><button class='pill gold' onclick='enterRoom6(\"Male\",2)'>Enter Male Room - 2 iCoin</button></div>"+
  "<div class='card'><b>🟣 General Female Room</b><br><small>Verified Female only • Temp Name ONLY • 2 iCoin • 48h</small><br><button class='pill gold' onclick='enterRoom6(\"Female\",2)'>Enter Female Room - 2 iCoin</button></div>"+
  "<div class='card'><b>🟢 Combined Room - 18+</b><br><small>Both Genders • Temp Name ONLY • 7 iCoin • 48h</small><br><button class='pill gold' onclick='enterRoom6(\"Combined\",7)'>Enter Combined - 7 iCoin</button></div>"+
  "<h3>Sub-Rooms Live ("+subs.length+") - Disappear after 24h</h3><div id='sub-list'></div>";
  var sl=document.getElementById("sub-list"); if(subs.length==0) sl.innerHTML="<div class='card'>No Sub-Rooms yet. Enter a General Room and create one - FREE.</div>";
  subs.forEach(function(r,i){ sl.innerHTML+="<div class='card'><b>"+r.title+"</b><br><small>Admin: "+r.admin+" • "+r.members.length+" members</small><br><button class='pill green' onclick='openSubRoom("+i+")'>Join Sub-Room</button></div>"; });
};
window.enterRoom6=function(roomGender,price){
  if(roomGender!="Combined"){ var g=localStorage.getItem("ziro_gender")||""; if(!g){toast("Set Verified Gender first");return} if(g!==roomGender){toast("This room is for Verified "+roomGender+" only");return} }
  else { var age=parseInt(localStorage.getItem("ziro_age")||"0"); if(!age||age<18){toast("Combined Room is 18+ only");return} }
  var key="GENERAL_"+roomGender; var ex=getTempName(key); if(ex){ openGeneralRoom6(roomGender,ex,price); return; }
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goRooms()'>← Back</button><h2>"+roomGender+" Room - "+price+" iCoin</h2><p>ONLY <b>Temporary Username</b>. Valid <b>48 hours</b>. Retain for next 48h = SAME price ("+price+" iCoin). Cannot be searched in ZIRO.</p><input class='inp' id='rn-name' placeholder='Create Temporary Username'><button class='btn btn-green' onclick='confirmRoom6(\""+roomGender+"\","+price+")'>Pay "+price+" iCoin + Enter</button>";
};
window.confirmRoom6=function(roomGender,price){ var n=document.getElementById("rn-name").value.trim(); if(n.length<3){toast("Temp Name must be 3+ letters");return} saveTempName("GENERAL_"+roomGender,n,price); toast("Welcome "+n+"! "+price+" iCoin charged. Valid 48h."); openGeneralRoom6(roomGender,n,price); };
window.openGeneralRoom6=function(gender,myName,price){
  wipe(); document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goRooms()'>← Leave Room</button><h2>General "+gender+" Room - LIVE</h2><p>You are: <b>"+myName+"</b> • Temp Name 48h • <button class='pill gold' onclick='retainTempName(\"GENERAL_"+gender+"\")'>Retain +48h - SAME Price</button></p>"+
  "<div class='card' style='background:#FFE5E5;border:2px solid red'><b>⛔ Rules:</b> No Coin Request / No Personal Coin Transfer in General Room. Room Name cannot be searched. <br><button class='btn btn-green' style='background:#D22626' onclick='roomSOS(\""+gender+"\")'>🚨 SOS - Flag Host / Admin</button></div>"+
  "<button class='btn btn-green' onclick='createSubRoomUI(\""+gender+"\",\""+myName+"\")'>+ Create Sub-Room - FREE (You become Admin)</button>"+
  "<div id='room-msgs' style='height:160px;overflow:auto;background:#fff;padding:10px;border-radius:12px'><div class='card'><b>Host:</b> Welcome! Be respectful.</div></div>"+
  "<input class='inp' id='room-in' placeholder='Type...'><div style='display:flex;gap:8px'><button class='btn btn-green' style='flex:1' onclick='sendRoomMsg()'>Send</button><button class='btn btn-white' style='flex:1' onclick='toast(\"🎤 Voice sent\")'>🎤 Voice</button><button class='btn btn-white' style='flex:1' onclick='toast(\"🌐 Translated\")'>🌐 Translate</button></div>"+
  "<div class='card'><b>LagosKing</b> • ⭐ 4.9 • Top Worker 🏆<br><small>Real profile HIDDEN</small><br><button class='pill gold' onclick='toast(\"Request sent to LagosKing - 20 iCoin\")'>+ Send Request - 20 iCoin</button></div>";
};
window.sendRoomMsg=function(){ var v=document.getElementById("room-in").value.trim(); if(!v) return; var low=v.toLowerCase(); if(low.indexOf("send coin")>-1||low.indexOf("request coin")>-1){toast("⛔ Coin Request NOT allowed in General Room"); document.getElementById("room-in").value=""; return} document.getElementById("room-msgs").innerHTML+="<div class='card'><b>You:</b> "+v+"</div>"; document.getElementById("room-in").value=""; };
window.roomSOS=function(room){ if(!confirm("Click SOS? This will FLAG Host/Admin for review.")) return; toast("🚨 SOS Sent! Host flagged for Admin review."); deptAction("safety","Room SOS in "+room+" Room - Host Flagged"); };
window.createSubRoomUI=function(parent,myName){
  wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goRooms()'>← Back</button><h2>Create Sub-Room - FREE</h2><p>Inside: <b>"+parent+"</b> • You = <b>Admin automatically</b></p><input class='inp' id='sr-title' placeholder='Sub-Room Title'><input class='inp' id='sr-invites' placeholder='Invite Temp Names, comma separated - e.g. LagosKing, QueenAda'><select class='inp' id='sr-profile'><option value='no'>Hide Full Profile</option><option value='yes'>Allow Full Profile If User Allows</option></select><div class='card'><small>Admin pays 15 per invited • Invited pays 15 to join • Disappears 24h • Retain 20 + Rejoin 10</small></div><button class='btn btn-green' onclick='doCreateSubRoom(\""+parent+"\",\""+myName+"\")'>Create Sub-Room - FREE</button>";
};
window.doCreateSubRoom=function(parent,myName){ var t=document.getElementById("sr-title").value.trim(); if(!t){toast("Enter Title");return} var invites=document.getElementById("sr-invites").value.split(",").map(function(s){return s.trim()}).filter(function(s){return s}); var cost=invites.length*15; if(!confirm("Create FREE + Invite "+invites.length+"? You pay "+cost+" iCoin (15 per invite). Each pays 15 to join.")) return; var list=[]; try{list=JSON.parse(localStorage.getItem("ziro_subrooms")||"[]")}catch(e){list=[]} list.push({title:t,parent:parent,admin:myName,members:[myName].concat(invites),profileAllow:document.getElementById("sr-profile").value=="yes",created:Date.now(),chats:[{from:"Admin",text:"Welcome to "+t}]}); try{localStorage.setItem("ziro_subrooms",JSON.stringify(list))}catch(e){} pushLive("ROOM","Sub-Room: "+t,myName); toast("Sub-Room Created! You are Admin. "+cost+" iCoin for invites."); goRooms(); };
window.openSubRoom=function(idx){ var list=[]; try{list=JSON.parse(localStorage.getItem("ziro_subrooms")||"[]")}catch(e){list=[]} var r=list[idx]; if(!r) return; wipe(); document.getElementById("app").innerHTML="<button class='pill white' onclick='goRooms()'>← Back</button><h2>Sub-Room: "+r.title+"</h2><p>Admin: <b>"+r.admin+"</b> • Profile: "+(r.profileAllow?"Visible if user allows":"Hidden")+"</p><div id='sub-msgs' style='height:200px;overflow:auto;background:#fff;padding:10px;border-radius:12px'>"+r.chats.map(function(c){return "<div class='card'><b>"+c.from+":</b> "+c.text+"</div>"}).join("")+"</div><input class='inp' id='sub-in' placeholder='Type...'><div style='display:flex;gap:8px'><button class='btn btn-green' style='flex:1' onclick='sendSubMsg("+idx+")'>Send</button><button class='btn btn-white' style='flex:1' onclick='toast(\"🎤 Voice sent\")'>🎤 Voice</button><button class='btn btn-white' style='flex:1' onclick='toast(\"🌐 Translated\")'>🌐 Translate</button></div><button class='btn btn-green' onclick='retainSubRoom("+idx+")'>Retain +24h - 20 iCoin (Keep All Chats)</button><button class='btn btn-white' onclick='toast(\"🎁 Gift sent\")'>🎁 Gift / Top-up Member</button>"; };
window.sendSubMsg=function(idx){ var v=document.getElementById("sub-in").value; if(!v) return; var list=JSON.parse(localStorage.getItem("ziro_subrooms")||"[]"); list[idx].chats.push({from:"You",text:v}); localStorage.setItem("ziro_subrooms",JSON.stringify(list)); openSubRoom(idx); };
window.retainSubRoom=function(idx){ if(!confirm("Retain for +24h? 20 iCoin (Admin). All chats kept. Invited pays 10 to re-join.")) return; var list=JSON.parse(localStorage.getItem("ziro_subrooms")||"[]"); list[idx].created=Date.now(); localStorage.setItem("ziro_subrooms",JSON.stringify(list)); toast("Retained +24h - 20 iCoin. Chats kept."); goRooms(); };
