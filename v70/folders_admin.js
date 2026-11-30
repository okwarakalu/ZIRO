// ZIRO V8 - FOLDERS WORK PART 2 - CEO + GM + USER OFFICE IN FOLDERS
function toggleFolder2(id){
  var el=document.getElementById(id);
  if(!el) return;
  el.style.display=(el.style.display=="none"||!el.style.display)?"grid":"none";
}

// --- USER OFFICE IN FOLDERS (Replaces old broken Office) ---
var _oldOffice2 = goOffice;
goOffice = function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<h2>My Home - "+USER.name+"</h2>"+
  "<div class='profile'><div class='avatar' style='width:64px;height:64px;font-size:24px'>"+(USER.name?USER.name[0]:"A")+"</div><div><b>"+USER.name+"</b><br><span class='badge-green'>✓ "+(USER.verified||"Verified")+"</span><br><small>ID: ZIRO-NG-004872 • "+(USER.location||"Nigeria")+"</small><br><small>Skills: "+(USER.skills?USER.skills.join(", "):"Cleaner")+"</small></div></div>"+
  "<div class='wallet'><div><small>Your Balance</small><br><b>"+B+" iCoin</b><br><small>1 iCoin = 50 Naira</small></div><button class='pill gold' onclick='goWallet()'>Top Up +</button></div>"+
  // FOLDER 1 - MY WORK
  "<div class='folder'><div class='folder-title' onclick='toggleFolder2(\"o-work\")'>📁 MY WORK <span>Tap ▼</span></div><div id='o-work' class='grid2'>"+
    "<div class='tile' onclick='goJobs()'><div class='ico'>📖</div><b>My Bookings</b><small>Your jobs</small></div>"+
    "<div class='tile' onclick='goJobs()'><div class='ico'>💼</div><b>Find Work</b><small>New jobs</small></div>"+
    "<div class='tile' onclick='goErrands()'><div class='ico'>🛵</div><b>My Errands</b><small>Deliveries</small></div>"+
  "</div></div>"+
  // FOLDER 2 - MY MONEY
  "<div class='folder'><div class='folder-title' onclick='toggleFolder2(\"o-money\")'>📁 MY MONEY <span>Tap ▼</span></div><div id='o-money' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='goWallet()'><div class='ico'>👛</div><b>Wallet</b><small>"+B+" iCoin</small></div>"+
    "<div class='tile' onclick='goWallet()'><div class='ico'>🪙</div><b>Buy iCoin</b><small>Coin Shop</small></div>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>🛒</div><b>My Listings</b><small>Shop items</small></div>"+
  "</div></div>"+
  // FOLDER 3 - MY PROFILE
  "<div class='folder'><div class='folder-title' onclick='toggleFolder2(\"o-me\")'>📁 MY PROFILE <span>Tap ▼</span></div><div id='o-me' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='showSignup()'><div class='ico'>🛡️</div><b>Verify / Skills</b><small>NIN + Photo</small></div>"+
    "<div class='tile' onclick='showAuth()'><div class='ico'>🔄</div><b>Switch Account</b><small>Login</small></div>"+
    "<div class='tile' onclick='logout()'><div class='ico'>🚪</div><b>Logout</b><small>Sign out</small></div>"+
  "</div></div>"+
  "<p style='text-align:center;color:#888'>Admin Portal is separate. Ask CEO for access.</p>";
};

// --- CEO DASHBOARD IN FOLDERS ---
var _oldCEO2 = goCEO;
goCEO = function(){
  wipe();
  var tab=window._adminTab||"Safety";
  var tabs=["Safety","Finance","Support","Rooms","Content","Verification"];
  var html="<button class='pill white' onclick='goOffice()'>← Back to My Home</button><h2>CEO Dashboard - Master Admin</h2><p>Private • "+USER.name+"</p>"+
  "<div class='stat-grid'><div class='stat'><small>Live Users</small><b>4</b></div><div class='stat'><small>Jobs Open</small><b>0</b></div><div class='stat'><small>Pending Verify</small><b>0</b></div><div class='stat'><small>SOS Open</small><b>0</b></div></div>"+
  "<div class='folder'><div class='folder-title'>📁 ADMIN FOLDERS - Tap to Open</div><div class='grid2'>";
  tabs.forEach(function(t){
    var ico = t=="Safety"?"🚨":t=="Finance"?"💰":t=="Support"?"💬":t=="Rooms"?"🎙️":t=="Content"?"🛒":"🛡️";
    html+="<div class='tile' onclick='window._adminTab=\""+t+"\";goCEO()' style='"+(t==tab?"background:#0A3D2A;color:#fff":"")+"'><div class='ico'>"+ico+"</div><b style='"+(t==tab?"color:#fff":"")+"'>"+t+"</b><small>"+(t==tab?"OPEN":"Tap to Open")+"</small></div>";
  });
  html+="</div></div><div class='card'><h3>"+tab+" Department - OPEN</h3>";
  if(tab=="Safety") html+="<p>SOS Alerts, Safety Reports</p><button class='btn btn-red' onclick='sos()'>View SOS Queue</button><button class='btn btn-white' onclick='goJobs()'>View All Jobs</button>";
  if(tab=="Finance") html+="<p>iCoin Sales, Payouts</p><button class='btn btn-green' onclick='goWallet()'>Open Coin Shop</button>";
  if(tab=="Support") html+="<p>CHIOMA Chats, Complaints</p><button class='btn btn-green' onclick='chioma()'>Open CHIOMA</button>";
  if(tab=="Rooms") html+="<p>Live Rooms</p><button class='btn btn-green' onclick='goRooms()'>Open Rooms</button>";
  if(tab=="Content") html+="<p>Market + Property to Approve</p><button class='btn btn-green' onclick='goMarket()'>Market</button><button class='btn btn-gold' onclick='goProperty()'>Property</button>";
  if(tab=="Verification") html+="<p>NIN + ID + Selfie Queue - Selfie MUST match ID</p><button class='btn btn-green' onclick='showSignup()'>Test Form</button>";
  html+="</div>";
  document.getElementById("app").innerHTML=html;
};

// --- GM DASHBOARD = SAME AS CEO BUT NO FINANCE DELETE ---
window.goGM = function(){ window._adminTab="Support"; goCEO(); toast("GM Dashboard - Support + Rooms + Content"); };
