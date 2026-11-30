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
    }
