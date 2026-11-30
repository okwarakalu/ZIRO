// FIX SPRINT 1 - Jobs Apply + Errands Accept + Post Job/Errand
function applyJob(i) {
  if (!CEO.jobs) CEO.jobs = [];
  var j = CEO.jobs[i];
  if (!j) { toast("Job not found"); return; }
  if (j.applicants.indexOf(USER.name) > -1) { toast("You already applied"); return; }
  if (B < 2) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 2;
  j.applicants.push(USER.name);
  saveCEO();
  bal();
  toast("Applied! -2 iCoin");
  goJobs();
}

function acceptErrand(i) {
  if (!CEO.errands) CEO.errands = [];
  var e = CEO.errands[i];
  if (!e) { toast("Errand not found"); return; }
  if (e.worker) { toast("Already taken by " + e.worker); return; }
  if (B < 2) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 2;
  e.worker = USER.name;
  e.st = "Accepted";
  saveCEO();
  bal();
  toast("Accepted! -2 iCoin - Private Room Opens");
  goErrandRoom(i);
}

function goErrandRoom(i) {
  var e = CEO.errands[i];
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goErrands()'>Back to Errands</button><h2>Private Room - " + e.title + "</h2><p>Worker: " + e.worker + " - " + e.pickup + " → " + e.dropoff + " - " + e.price + " Naira</p>" +
    "<div class='card'><b>Employer:</b> Chat with employer here. No Escrow - Pay directly.</div><div id='ermsgs'></div>" +
    "<input id='ermsg' class='inp' placeholder='Type in Private Room...'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='sendErrandMsg()'>Send</button>" +
    "<button class='btn' style='background:#E53935;color:#fff' onclick='sos()'>SOS</button>";
}

function sendErrandMsg() {
  var el = document.getElementById("ermsg");
  if (!el.value.trim()) return;
  document.getElementById("ermsgs").innerHTML += "<div class='card' style='text-align:right;background:#0A3D2A;color:#fff'>" + el.value + "</div>";
  el.value = "";
}

function postVacancy() {
  var t = document.getElementById("vtitle").value.trim();
  var d = document.getElementById("vdesc").value.trim();
  var s = document.getElementById("vsal").value.replace(/[^0-9]/g, "");
  var a = document.getElementById("varea").value;
  if (t.length < 3) { toast("Type job title"); return; }
  if (!s || s == "0") { toast("Enter salary - numbers only, e.g. 50000"); return; }
  if (B < 5) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 5;
  if (!CEO.jobs) CEO.jobs = [];
  CEO.jobs.unshift({ title: t, desc: d || "No description", salary: s, area: a, employer: USER.name, applicants: [] });
  saveCEO();
  bal();
  toast("Vacancy Posted! -5 iCoin");
  goJobs();
}

function postErrand() {
  var t = document.getElementById("etitle").value.trim();
  var p = document.getElementById("epick").value.trim();
  var dr = document.getElementById("edrop").value.trim();
  var pr = document.getElementById("eprice").value.replace(/[^0-9]/g, "");
  if (t.length < 3) { toast("Type errand title"); return; }
  if (!pr || pr == "0") { toast("Enter price - numbers only, e.g. 5000"); return; }
  if (B < 5) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 5;
  if (!CEO.errands) CEO.errands = [];
  CEO.errands.unshift({ title: t, pickup: p || "Abuja", dropoff: dr || "Abuja", price: pr, owner: USER.name, worker: "", st: "Open" });
  saveCEO();
  bal();
  toast("Errand Posted! -5 iCoin");
  goErrands();
                    }// CEO + GM CAN UPDATE PRICE - ALL SECTIONS
function editPrice(type, i) {
  var item = null;
  if (type == "job") item = CEO.jobs[i];
  if (type == "errand") item = CEO.errands[i];
  if (type == "prop") item = CEO.props[i];
  if (type == "market") item = CEO.market[i];
  if (!item) return;
  var oldP = item.price || item.salary || "";
  openModal("Update Price - Old: " + oldP, "New price numbers only", function(v) {
    var nv = v.replace(/[^0-9]/g, "");
    if (!nv || nv == "0") { toast("Enter price numbers only"); return; }
    if (type == "job") item.salary = nv;
    else item.price = nv;
    saveCEO();
    toast("Price Updated to " + nv + " Naira");
    goCEO();
  });
}

// Add Edit Price buttons inside CEO Dashboard
var _oldCEO_FIX = goCEO;
goCEO = function() {
  _oldCEO_FIX();
  var app = document.getElementById("app");
  var extra = "<h3>CEO Price Control - Tap to Update Price</h3>";
  if (CEO.jobs) CEO.jobs.forEach(function(j, i) {
    extra += "<div class='card'><b>JOB:</b> " + j.title + " - " + j.salary + " Naira <button class='pill gold' onclick='editPrice(\"job\"," + i + ")'>Edit Price</button></div>";
  });
  if (CEO.errands) CEO.errands.forEach(function(e, i) {
    extra += "<div class='card'><b>ERRAND:</b> " + e.title + " - " + e.price + " Naira <button class='pill gold' onclick='editPrice(\"errand\"," + i + ")'>Edit Price</button></div>";
  });
  if (CEO.props) CEO.props.forEach(function(p, i) {
    extra += "<div class='card'><b>PROPERTY:</b> " + p.title + " - " + p.price + " Naira <button class='pill gold' onclick='editPrice(\"prop\"," + i + ")'>Edit Price</button></div>";
  });
  if (CEO.market) CEO.market.forEach(function(m, i) {
    extra += "<div class='card'><b>MARKET:</b> " + m.title + " - " + m.price + " Naira <button class='pill gold' onclick='editPrice(\"market\"," + i + ")'>Edit Price</button></div>";
  });
  app.innerHTML += extra;
};// FIX MARKET PRICE - NEVER ALLOW PHONE AS PRICE
var _oldPostMarket = postMarket;
postMarket = function() {
  var pr = document.getElementById("mp").value.replace(/[^0-9]/g, "");
  if (pr.length > 8) { toast("Price too long - Enter real price e.g. 150000"); return; }
  if (pr.length < 3) { toast("Enter real price e.g. 150000"); return; }
  _oldPostMarket();
};
