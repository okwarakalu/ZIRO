// ZIRO V8 - 3 SEPARATE PAGES: 1) GENERAL HOME 2) USER HOME (Me) 3) ADMIN PORTAL
// + Welcome Fix: No CEO, No V6.9, Full Name + Phone + Email optional, Multi-Skill + Free Location

// --- 1. WELCOME / LOGIN - FIX ---
var _oldAuth = showAuth;
showAuth = function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<h2>Welcome to ZIRO V8</h2><p>Nationwide • Trusted • Verified Workers</p>"+
  "<input class='inp' id='au-name' placeholder='Your Full Name'>"+
  "<input class='inp' id='au-phone' placeholder='Phone Number'>"+
  "<input class='inp' id='au-email' placeholder='Email (Optional)'>"+
  "<select class='inp' id='au-role'><option>I am a Worker</option><option>I am an Employer</option></select>"+
  "<input class='inp' id='au-pin' placeholder='PIN - Create 4 digits' type='password'>"+
  "<button class='btn btn-green' onclick='doLogin()'>Login to ZIRO</button>"+
  "<button class='btn btn-white' onclick='showSignup()'>Become a Worker - Verify NIN + Photo</button>"+
  "<p style='text-align:center'>Worker = Employer. Same account. Same verification.</p>";
};
function doLogin(){
  var n=document.getElementById("au-name").value||"User";
  var p=document.getElementById("au-phone").value||"";
  USER.name=n; USER.phone=p; USER.role=document.getElementById("au-role").value;
  try{localStorage.setItem("ziro_user",JSON.stringify(USER))}catch(e){}
  toast("Welcome "+n); goHome();
}

// --- 2. SIGNUP - MULTI SKILL + FREE LOCATION ---
var _oldSignup = showSignup;
showSignup = function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='showAuth()'>← Back</button>"+
  "<h2>Sign Up - Verification</h2><p style='color:#D22626'><b>RULE: Selfie face MUST match ID face. If not, REJECTED.</b></p>"+
  "<input class='inp' id='su-phone' placeholder='Phone'>"+
  "<input class='inp' id='su-name' placeholder='Full Name'>"+
  "<input class='inp' id='su-email' placeholder='Email (Optional)'>"+
  "<label><b>Your Skills - Tick as many as you do:</b></label>"+
  "<div style='display:flex;flex-wrap:wrap;gap:6px;margin:8px 0'>"+
  ["Cleaner","Plumber","Driver","Cook","Electrician","Carpenter","Nanny","Security","Painter","AC Repair","Tailor","Barber","Makeup","Photographer","Teacher","Mechanic"].map(function(s){return "<label style='background:#fff;padding:8px 10px;border-radius:20px;border:1px solid #FFC007'><input type='checkbox' class='sk' value='"+s+"'> "+s+"</label>"}).join("")+
  "</div>"+
  "<input class='inp' id='su-skill-other' placeholder='Other Skill - Write your own e.g. Welder, DJ'>"+
  "<input class='inp' id='su-loc' placeholder='Your Location - Type ANYWHERE in Nigeria e.g. Lagos, Kano, Enugu'>"+
  "<input class='inp' id='su-nin' placeholder='NIN - 11 digits' maxlength='11'>"+
  "<div class='card'>ID Photo - Must show YOUR face<br><input type='file' id='su-id'></div>"+
  "<div class='card'>Selfie Photo - Same face as ID<br><input type='file' id='su-selfie'></div>"+
  "<button class='btn btn-green' onclick='submitVerify()'>Submit for Verification</button>";
};
function submitVerify(){
  var skills=[]; document.querySelectorAll(".sk:checked").forEach(function(c){skills.push(c.value)});
  var other=document.getElementById("su-skill-other").value; if(other) skills.push(other);
  var loc=document.getElementById("su-loc").value||"Nigeria";
  var nin=document.getElementById("su-nin").value||"";
  if(skills.length==0){toast("Tick at least 1 skill");return}
  if(nin.length!=11){toast("NIN must be 11 digits");return}
  USER.name=document.getElementById("su-name").value||USER.name;
  USER.skills=skills; USER.location=loc; USER.nin=nin; USER.verified="Pending";
  try{localStorage.setItem("ziro_user",JSON.stringify(USER))}catch(e){}
  toast("Submitted! Admin will verify your ID + Selfie"); goOffice();
}

// --- 3. USER HOME (Me) - PROFILE + WALLET + TOPUP ---
var _oldOffice = goOffice;
goOffice = function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<h2>My Home - "+USER.name+"</h2>"+
  "<div class='profile'><img src='https://i.pravatar.cc/150?u="+USER.name+"'><div><b>"+USER.name+"</b><br><span class='badge-green'>✓ "+(USER.verified||"Verified")+"</span><br><small>ID: ZIRO-NG-004872 • "+(USER.location||"Nigeria")+"</small><br><small>Skills: "+(USER.skills?USER.skills.join(", "):"Cleaner")+"</small></div></div>"+
  "<div class='wallet'><div><small>Your Balance</small><br><b>"+B+" iCoin</b><br><small>1 iCoin = 50 Naira</small></div><button class='pill gold' onclick='goWallet()'>Top Up +</button></div>"+
  "<div class='folder'><div class='folder-title'>📁 MY FOLDERS</div><div class='grid2'>"+
    "<div class='tile' onclick='goJobs()'><div class='ico'>📖</div><b>My Bookings</b></div>"+
    "<div class='tile' onclick='goWallet()'><div class='ico'>👛</div><b>My Wallet</b></div>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>🛒</div><b>My Listings</b></div>"+
    "<div class='tile' onclick='showSignup()'><div class='ico'>🛡️</div><b>Verify / Update Skills</b></div>"+
    "<div class='tile' onclick='goRooms()'><div class='ico'>🎙️</div><b>My Rooms</b></div>"+
    "<div class='tile' onclick='goOffice()'><div class='ico'>⚙️</div><b>Settings</b></div>"+
  "</div></div>"+
  "<button class='btn btn-white' onclick='showAuth()'>Switch Account</button>"+
  "<button class='btn btn-red' onclick='logout()'>Logout</button>"+
  "<p style='text-align:center;color:#888'>Admin Portal is PRIVATE. Not here. Only for admins.</p>";
};

// --- 4. ADMIN PORTAL - FOLDERS THAT WORK ---
var _oldCEO = goCEO;
goCEO = function(){
  wipe();
  var tab = window._adminTab||"Safety";
  var tabs = ["Safety","Finance","Support","Rooms","Content","Verification"];
  var html="<button class='pill white' onclick='goOffice()'>← Back to My Home</button>"+
  "<h2>Admin Portal - Private</h2><p>CEO / GM / Admins Only • "+USER.name+"</p>"+
  "<div class='stat-grid'><div class='stat'><small>Live Users</small><b>4</b></div><div class='stat'><small>Jobs Open</small><b>0</b></div><div class='stat'><small>Pending Verify</small><b>0</b></div><div class='stat'><small>SOS Open</small><b>0</b></div></div>"+
  "<div style='display:flex;flex-wrap:wrap;gap:6px'>"+tabs.map(function(t){return "<button class='pill "+(t==tab?"green":"gold")+"' onclick='window._adminTab=\""+t+"\";goCEO()'>"+t+"</button>"}).join("")+"</div>"+
  "<div class='card'><h3>"+tab+" Department</h3>";
  if(tab=="Safety") html+="<p>SOS Alerts, Safety Reports, Verified Workers</p><button class='btn btn-red' onclick='sos()'>View SOS Queue</button><button class='btn btn-white' onclick='goJobs()'>View All Jobs</button>";
  if(tab=="Finance") html+="<p>iCoin Sales, Payouts, Wallet Top-ups</p><button class='btn btn-green' onclick='goWallet()'>Open Coin Shop</button>";
  if(tab=="Support") html+="<p>CHIOMA Chats, User Complaints</p><button class='btn btn-green' onclick='chioma()'>Open CHIOMA Support</button>";
  if(tab=="Rooms") html+="<p>Live Rooms, Hosts</p><button class='btn btn-green' onclick='goRooms()'>Open Rooms</button>";
  if(tab=="Content") html+="<p>Market + Property Listings to Approve</p><button class='btn btn-green' onclick='goMarket()'>Open Market</button><button class='btn btn-gold' onclick='goProperty()'>Open Property</button>";
  if(tab=="Verification") html+="<p>NIN + ID + Selfie Verification Queue</p><p>No pending. Selfie MUST match ID.</p><button class='btn btn-green' onclick='showSignup()'>Test Verification Form</button>";
  html+="</div><h3>Pending Verifications</h3><div class='card'>No pending.</div>";
  document.getElementById("app").innerHTML=html;
};
