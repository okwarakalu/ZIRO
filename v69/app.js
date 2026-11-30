var FLW_KEY = "FLWPUBK-PLACEHOLDER-1234-X";
var B = 120;
var PH = "";

var CEO = {
  w: [],
  j: [],
  sold: 0,
  sos: 0,
  bans: [],
  d: [0,0,0,0,0,0,0,0],
  pend: [],
  log: [],
  verif: [],
  bookings: [],
  jobs: [
    {
      title: "Cleaner Needed - Wuse 2",
      desc: "Clean 3-bed flat, 2 days",
      salary: "30000",
      area: "Wuse 2",
      employer: "Ada Okafor",
      applicants: []
    }
  ],
  errands: [
    {
      title: "Deliver document Nyanya to Wuse",
      pickup: "Nyanya",
      dropoff: "Wuse 2",
      price: "5000",
      employer: "Ada Okafor",
      st: "Open",
      worker: ""
    }
  ],
  tickets: [{ who: "Ada Okafor", msg: "Paid but no coins", st: "Open" }],
  reports: [{ who: "Ada Okafor", msg: "Emeka no show", st: "Open" }],
  refunds: [{ who: "Funke Adebayo", msg: "Duplicate charge", amt: 7, st: "Open" }],
  rooms: [{ host: "Blessing Nwosu", title: "Book Launch", live: 80, st: "Live" }],
  content: [{ who: "Tunde O.", type: "Vacancy", msg: "Driver vacancy", st: "Pending" }]
};

var USER = { name: "", role: "", pin: "" };
var TMP = { selfie: "", idpic: "" };
var BOOKTMP = { worker: "", skill: "" };

try {
  var d = JSON.parse(localStorage.getItem("ziro_v47") || "{}");
  if (d.b) B = d.b;
  if (d.p) PH = d.p;
} catch (e) {}

try {
  var c = JSON.parse(localStorage.getItem("ziro_ceo") || "{}");
  if (c.w) CEO = c;
  if (!CEO.d) CEO.d = [0,0,0,0,0,0,0,0];
  if (!CEO.jobs) CEO.jobs = [];
  if (!CEO.errands) CEO.errands = [];
} catch (e) {}

try {
  var u = JSON.parse(localStorage.getItem("ziro_user") || "{}");
  if (u.name) USER = u;
} catch (e) {}

var DN = ["Verification","Worker Ops","Employer Jobs","Finance","Safety","CHIOMA","Legal","Marketing"];
var MM = ["AUTO","SEMI","MANUAL"];

var TOASTEL = null;
function showToast(m) {
  if (!TOASTEL) {
    TOASTEL = document.createElement("div");
    TOASTEL.style.cssText = "position:fixed;left:16px;right:16px;bottom:95px;background:#0A3D2A;color:#fff;padding:14px;border-radius:14px;text-align:center;font-weight:700;z-index:9999";
    document.body.appendChild(TOASTEL);
  }
  TOASTEL.textContent = m;
  TOASTEL.style.display = "block";
  clearTimeout(TOASTEL._t);
  TOASTEL._t = setTimeout(function() {
    TOASTEL.style.display = "none";
  }, 2200);
}
function toast(m) { showToast(m); }

var MODALEL = null;
function openModal(t, ph, cb) {
  if (MODALEL) MODALEL.remove();
  MODALEL = document.createElement("div");
  MODALEL.style.cssText = "position:fixed;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,.6);z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px";
  MODALEL.innerHTML = "<div style='background:#fff;width:100%;max-width:360px;border-radius:16px;padding:18px'><b>" + t + "</b><input id='mi' placeholder='" + ph + "' style='width:100%;padding:13px;margin:14px 0;border-radius:12px;border:1px solid #ddd'><div style='display:flex;gap:10px'><button id='mok' style='flex:1;padding:13px;background:#0A3D2A;color:#fff;border:none;border-radius:12px;font-weight:700'>OK</button><button id='mc' style='flex:1;padding:13px;background:#eee;border:none;border-radius:12px;font-weight:700'>Cancel</button></div></div>";
  document.body.appendChild(MODALEL);
  var inp = document.getElementById("mi");
  setTimeout(function() { inp.focus(); }, 100);
  document.getElementById("mok").onclick = function() {
    var v = inp.value;
    MODALEL.remove();
    MODALEL = null;
    cb(v);
  };
  document.getElementById("mc").onclick = function() {
    MODALEL.remove();
    MODALEL = null;
  };
}

function wipe() {
  document.getElementById("app").innerHTML = "";
  window.scrollTo(0, 0);
}
function save() {
  try { localStorage.setItem("ziro_v47", JSON.stringify({ b: B, p: PH })); } catch (e) {}
}
function saveCEO() {
  try { localStorage.setItem("ziro_ceo", JSON.stringify(CEO)); } catch (e) {}
}
function saveUSER() {
  try { localStorage.setItem("ziro_user", JSON.stringify(USER)); } catch (e) {}
}
function bal() {
  var e = document.getElementById("bal");
  if (e) e.textContent = B + " iCoin";
  save();
}
function addLog(t) {
  CEO.log.unshift(t + " - Now");
  if (CEO.log.length > 8) CEO.log.pop();
  saveCEO();
}
function isCEO() {
  return USER.role == "CEO" && USER.pin == "2026";
}
function sos() {
  CEO.sos++;
  addLog("SOS by " + USER.name);
  toast("SOS Sent - Help is on the way");
}
function getList() {
  var L = [
    ["Ada Okafor", "Cleaner"],
    ["Musa Bello", "Plumber"],
    ["Chidi Eze", "Driver"],
    ["Funke Adebayo", "Cook"]
  ];
  for (var i = 0; i < CEO.w.length; i++) {
    var p = CEO.w[i].split(" - ");
    L.push([p[0], p[1] || "Worker"]);
  }
  return L;
    }function showLogin() {
  wipe();
  document.getElementById("app").innerHTML =
    "<h2>Welcome to ZIRO V8</h2>" +
    "<p>V6.9 SPLIT - No Escrow</p>" +
    "<input id='ln' class='inp' placeholder='Your Full Name' value='" + USER.name + "'>" +
    "<select id='lr' class='inp'><option value='Worker'>I am a Worker</option><option value='Employer'>I am an Employer</option><option value='CEO'>I am CEO</option></select>" +
    "<input id='lp' type='password' class='inp' placeholder='PIN - CEO is 2026'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='doLogin()'>Login to ZIRO</button>" +
    "<button class='btn' style='background:#fff;border:1px solid #C9A86A' onclick='goSignup()'>Become a Worker - Verify NIN + Photo</button>";
  if (USER.name) document.getElementById("lr").value = USER.role;
}

function doLogin() {
  var n = document.getElementById("ln").value.trim();
  var r = document.getElementById("lr").value;
  var p = document.getElementById("lp").value.trim();
  if (n.length < 3) { toast("Type your full name"); return; }
  if (p.length < 4) { toast("PIN must be 4 digits"); return; }
  if (r == "CEO" && p != "2026") { toast("Wrong CEO PIN. CEO PIN is 2026"); return; }
  USER = { name: n, role: r, pin: p };
  saveUSER();
  toast("Welcome, " + n);
  goHome();
}

function logout() {
  USER = { name: "", role: "", pin: "" };
  saveUSER();
  showLogin();
}

function goSignup() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button>" +
    "<h2>Sign Up - Verification</h2>" +
    "<p style='font-size:12px;color:#E53935'><b>RULE: Selfie face MUST match ID face. If not, you will be REJECTED.</b></p>" +
    "<input id='sph' class='inp' placeholder='Phone'>" +
    "<input id='sn' class='inp' placeholder='Full Name' value='" + (USER.name || "") + "'>" +
    "<select id='ss' class='inp'><option>Cleaner</option><option>Plumber</option><option>Driver</option><option>Cook</option><option>Electrician</option><option>Carpenter</option><option>Nanny</option><option>Security</option></select>" +
    "<select id='sa' class='inp'><option>Wuse 2</option><option>Garki</option><option>Maitama</option><option>Kubwa</option><option>Lugbe</option><option>Gwarinpa</option></select>" +
    "<input id='snin' class='inp' placeholder='NIN - 11 digits' maxlength='11'>" +
    "<label class='card' style='text-align:center'>ID Photo - Must show YOUR face<input type='file' accept='image/*' onchange='upTmp(this,1)' style='display:block;margin:8px auto 0'></label><div id='iprev'></div>" +
    "<label class='card' style='text-align:center'>Selfie Photo - Same face as ID<input type='file' accept='image/*' onchange='upTmp(this,2)' style='display:block;margin:8px auto 0'></label><div id='sprev'></div>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff;margin-top:12px' onclick='doSignup()'>Submit for Verification</button>";
}

function upTmp(inp, k) {
  var f = inp.files[0];
  if (!f) return;
  var r = new FileReader();
  r.onload = function() {
    if (k == 2) {
      TMP.selfie = r.result;
      document.getElementById("sprev").innerHTML = "<img src='" + r.result + "' style='width:100%;border-radius:12px'>";
    } else {
      TMP.idpic = r.result;
      document.getElementById("iprev").innerHTML = "<img src='" + r.result + "' style='width:100%;border-radius:12px'>";
    }
    toast("Photo added");
  };
  r.readAsDataURL(f);
}

function doSignup() {
  var n = document.getElementById("sn").value.trim();
  var ph = document.getElementById("sph").value.trim();
  var sk = document.getElementById("ss").value;
  var ar = document.getElementById("sa").value;
  var nin = document.getElementById("snin").value.trim();
  if (n.length < 3) { toast("Type full name"); return; }
  if (ph.length < 10) { toast("Type valid phone"); return; }
  if (nin.length != 11) { toast("NIN must be 11 digits"); return; }
  if (!TMP.selfie) { toast("Upload Selfie first"); return; }
  if (!TMP.idpic) { toast("Upload ID first"); return; }
  if (CEO.d[0] == 0) {
    CEO.w.push(n + " - " + sk + " - " + ar + " - Verified");
    addLog("AUTO Verified: " + n);
    saveCEO();
    toast("VERIFIED INSTANTLY!");
    TMP = { selfie: "", idpic: "" };
    goSearch();
    return;
  }
  CEO.verif.push({ name: n, phone: ph, skill: sk, area: ar, nin: nin, selfie: TMP.selfie, idpic: TMP.idpic });
  addLog("Pending: " + n);
  saveCEO();
  TMP = { selfie: "", idpic: "" };
  toast("Submitted! Pending - " + MM[CEO.d[0]]);
  goHome();
}

function goHome() {
  wipe();
  if (!USER.name) { showLogin(); return; }
  var cw = "";
  var L = getList();
  for (var i = 0; i < L.length; i++) {
    if (CEO.bans.indexOf(L[i][0]) > -1) continue;
    cw += "<div class='card'><b>" + L[i][0] + " - " + L[i][1] + "</b><br>Verified - Abuja<br><button class='pill dark' onclick='goChat()'>Chat</button> <button class='pill gold' onclick='bookBy(" + i + ")'>Book</button></div>";
  }
  document.getElementById("app").innerHTML =
    "<h2>Find Work</h2><p>Hi " + USER.name + " - " + USER.role + "</p>" +
    "<div class='statgrid'><div class='statcard'><div>Live Workers</div><div class='num'>" + L.length + "</div></div>" +
    "<div class='statcard'><div>Jobs Open</div><div class='num'>" + CEO.jobs.length + "</div></div>" +
    "<div class='statcard'><div>Errands Open</div><div class='num'>" + CEO.errands.length + "</div></div>" +
    "<div class='statcard'><div>Your iCoin</div><div class='num'>" + B + "</div><div>1 iCoin = 50 Naira</div></div></div>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff;margin-top:14px' onclick='goSearch()'>Find Work</button>" +
    "<button class='btn' style='background:#C9A86A;color:#fff' onclick='goJobs()'>Job Market - Vacancies</button>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='goErrands()'>Errands - Pick-up / Drop-off</button>" +
    "<button class='btn' style='background:#fff;border:1px solid #0A3D2A' onclick='goPostVacancy()'>Post Vacancy - 5 iCoin</button>" +
    "<button class='btn' style='background:#fff;border:1px solid #0A3D2A' onclick='goPostErrand()'>Post Errand - 5 iCoin</button>" +
    "<button class='btn' style='background:#fff;border:1px solid #0A3D2A' onclick='goBookings()'>My Bookings</button>" +
    "<button class='btn' style='background:#fff;border:1px solid #C9A86A' onclick='goWallet()'>Buy iCoin - Coin Shop</button>" +
    "<button class='btn' style='background:#fff;border:1px solid #0A3D2A' onclick='goSignup()'>Become a Worker - Verify NIN</button>" +
    "<button class='btn' style='background:#E53935;color:#fff' onclick='sos()'>SOS Help</button>" +
    "<h3>ZIRO Picked For You</h3>" + cw;
  bal();
}

function goSearch() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Search Workers</h2>" +
    "<input id='q' class='inp' placeholder='Type Cleaner...' oninput='doSearch()'><div id='sr'></div>";
  doSearch();
}

function doSearch() {
  var q = (document.getElementById("q") ? document.getElementById("q").value : "").toLowerCase();
  var L = getList();
  var h = "";
  for (var i = 0; i < L.length; i++) {
    if (CEO.bans.indexOf(L[i][0]) > -1) continue;
    if (!q || L[i][0].toLowerCase().indexOf(q) > -1 || L[i][1].toLowerCase().indexOf(q) > -1) {
      h += "<div class='card'><b>" + L[i][0] + " - " + L[i][1] + "</b><br>Verified<br><button class='pill dark' onclick='goChat()'>Chat</button> <button class='pill gold' onclick='bookBy(" + i + ")'>Book</button></div>";
    }
  }
  document.getElementById("sr").innerHTML = h || "<p>No worker found.</p>";
}

function goPost() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Post Job - 5 iCoin</h2><p>Balance: " + B + "</p>" +
    "<input id='jt' class='inp' placeholder='Job Title'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='postJob()'>Post Job - Deduct 5 iCoin</button>";
}

function postJob() {
  if (B < 5) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 5;
  addLog(USER.name + " posted job -5");
  bal();
  toast("Job Posted! -5 iCoin");
  goHome();
}

function goWallet() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Coin Shop</h2>" +
    "<div style='background:#0A3D2A;color:#fff;padding:16px;border-radius:16px'><b>Wallet Balance</b><br><b style='font-size:26px'>" + B + " Coins</b><br>1 iCoin = 50 Naira</div>" +
    "<p style='font-size:12px;text-align:center'>Payment: " + (FLW_KEY.indexOf("PLACEHOLDER") > -1 ? "PLACEHOLDER KEY - Demo Only" : "Flutterwave Live") + "</p>" +
    "<div class='card'><b>Starter - 50 Coins - 7500 Naira</b><br><button class='btn' style='background:#0A3D2A;color:#fff' onclick='payPack(50,7500)'>Buy 50 Coins</button></div>" +
    "<div class='card' style='border:2px solid #C9A86A'><b>Popular - 130 Coins - 6000 Naira</b><br><button class='btn' style='background:#C9A86A;color:#fff' onclick='payPack(130,6000)'>Buy 130 Coins</button></div>" +
    "<div class='card'><b>Pro - 450 Coins - 20000 Naira</b><br><button class='btn' style='background:#0A3D2A;color:#fff' onclick='payPack(450,20000)'>Buy 450 Coins</button></div>" +
    "<div class='card'><b>Business - 1150 Coins - 50000 Naira</b><br><button class='btn' style='background:#0A3D2A;color:#fff' onclick='payPack(1150,50000)'>Buy 1150 Coins</button></div>" +
    "<p style='text-align:center'>Pay With: Flutterwave | Card | Transfer | USSD - No Escrow</p>";
}

function payPack(get, ngn) {
  openModal("Buy " + get + " iCoin - Email", "you@email.com", function(em) {
    if (!em || em.indexOf("@") < 0) { toast("Enter valid email"); return; }
    if (FLW_KEY.indexOf("PLACEHOLDER") > -1) {
      toast("PLACEHOLDER KEY - Demo Only - Use Type PAY to test");
      openModal("Demo - Type PAY", "Type PAY to confirm", function(v) {
        if (!v || v.toLowerCase() != "pay") { toast("Cancelled"); return; }
        confirmPay(get, ngn);
      });
      return;
    }
    if (typeof FlutterwaveCheckout == "undefined") { toast("Flutterwave failed to load - Check internet"); return; }
    FlutterwaveCheckout({
      public_key: FLW_KEY,
      tx_ref: "ZIRO-" + Date.now(),
      amount: ngn,
      currency: "NGN",
      payment_options: "card,transfer,ussd",
      customer: { email: em, name: USER.name || "ZIRO User" },
      customizations: { title: "ZIRO iCoin", description: get + " iCoin", logo: "" },
      callback: function(d) { confirmPay(get, ngn); },
      onclose: function() { toast("Payment closed"); }
    });
  });
}

function confirmPay(get, ngn) {
  if (CEO.d[3] == 2) {
    CEO.pend.push(USER.name + " - " + get + " iCoin - " + ngn + " Naira");
    saveCEO();
    toast("Finance MANUAL - Sent to CEO");
    goHome();
    return;
  }
  B += get;
  CEO.sold += get;
  addLog(USER.name + " bought " + get + " iCoin");
  saveCEO();
  bal();
  toast("+" + get + " iCoin added");
  goWallet();
    }
