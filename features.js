function viewPhoto(i, k) {
  var v = CEO.verif[i];
  var src = k == 1 ? v.selfie : v.idpic;
  var label = k == 1 ? "SELFIE" : "ID PHOTO";
  var old = document.getElementById("zoom");
  if (old) old.remove();
  var z = document.createElement("div");
  z.id = "zoom";
  z.style.cssText = "position:fixed;left:0;right:0;top:0;bottom:0;background:#000;z-index:20000;display:flex;flex-direction:column";
  z.innerHTML =
    "<div style='color:#fff;padding:14px;display:flex;justify-content:space-between;align-items:center'><b>" + v.name + " - " + label + "</b><button onclick='closeZoom()' style='background:#fff;border:none;padding:8px 14px;border-radius:20px;font-weight:700'>X Close</button></div>" +
    "<img src='" + src + "' style='width:100%;flex:1;object-fit:contain'>" +
    "<div style='background:#fff;padding:14px'><p style='font-size:13px;margin:0 0 10px'><b>CHECK:</b> Same face? Same gender? Same person as NIN name?</p>" +
    "<div style='display:flex;gap:10px'><button onclick='closeZoom();approveVerif(" + i + ")' style='flex:1;padding:14px;background:#0A7A4A;color:#fff;border:none;border-radius:12px;font-weight:700'>Approve</button>" +
    "<button onclick='closeZoom();rejectVerif(" + i + ")' style='flex:1;padding:14px;background:#E53935;color:#fff;border:none;border-radius:12px;font-weight:700'>Reject</button></div></div>";
  document.body.appendChild(z);
}

function closeZoom() {
  var z = document.getElementById("zoom");
  if (z) z.remove();
}

function goJobs() {
  wipe();
  var h = "";
  for (var i = 0; i < CEO.jobs.length; i++) {
    var jb = CEO.jobs[i];
    var applied = false;
    for (var a = 0; a < jb.applicants.length; a++) {
      if (jb.applicants[a].name == USER.name) applied = true;
    }
    var btn = "";
    if (isCEO() || jb.employer == USER.name) {
      btn = "<button class='pill dark' onclick='viewApplicants(" + i + ")'>Applicants (" + jb.applicants.length + ")</button>";
    } else if (applied) {
      btn = "<button class='pill green'>Applied ✓</button>";
    } else {
      btn = "<button class='pill gold' onclick='applyJob(" + i + ")'>Apply - 2 iCoin</button>";
    }
    h += "<div class='card'><b>" + jb.title + "</b><br>" + jb.desc + "<br>Salary: " + jb.salary + " Naira - " + jb.area + "<br>Employer: " + jb.employer + " - Applicants: " + jb.applicants.length + "<br><br>" + btn + " <button class='pill dark' onclick='goChat()'>Chat</button></div>";
  }
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Job Market - Vacancies</h2><p>Apply costs 2 iCoin to stop spam.</p>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='goPostVacancy()'>Post Vacancy - 5 iCoin</button>" +
    (h || "<p>No vacancies yet.</p>");
}

function goPostVacancy() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goJobs()'>Back</button><h2>Post Vacancy - 5 iCoin</h2><p>Balance: " + B + "</p>" +
    "<input id='vt' class='inp' placeholder='Job Title - e.g. Cleaner Needed'>" +
    "<input id='vd' class='inp' placeholder='Description'>" +
    "<input id='vs' class='inp' placeholder='Salary in Naira'>" +
    "<select id='va' class='inp'><option>Wuse 2</option><option>Garki</option><option>Maitama</option><option>Kubwa</option><option>Lugbe</option><option>Gwarinpa</option></select>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='postVacancy()'>Post Vacancy - Deduct 5 iCoin</button>";
}

function postVacancy() {
  var t = document.getElementById("vt").value.trim();
  var d = document.getElementById("vd").value.trim();
  var s = document.getElementById("vs").value.trim();
  var a = document.getElementById("va").value;
  if (t.length < 3) { toast("Type job title"); return; }
  if (!s || isNaN(s)) { toast("Enter salary"); return; }
  if (B < 5) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 5;
  CEO.jobs.unshift({ title: t, desc: d || "No description", salary: s, area: a, employer: USER.name, applicants: [] });
  saveCEO();
  bal();
  toast("Vacancy Posted! -5 iCoin");
  goJobs();
}

function applyJob(i) {
  var jb = CEO.jobs[i];
  if (B < 2) { toast("Need 2 iCoin to Apply"); goWallet(); return; }
  B -= 2;
  bal();
  jb.applicants.push({ name: USER.name, role: USER.role, st: "Pending" });
  saveCEO();
  toast("Applied! -2 iCoin");
  goJobs();
}

function viewApplicants(i) {
  wipe();
  var jb = CEO.jobs[i];
  var h = "";
  for (var a = 0; a < jb.applicants.length; a++) {
    var ap = jb.applicants[a];
    var btns = "";
    if (ap.st == "Pending") {
      btns = "<button class='pill green' onclick='decideApplicant(" + i + "," + a + ",1)'>Accept</button> <button class='pill red' onclick='decideApplicant(" + i + "," + a + ",2)'>Reject</button>";
    }
    h += "<div class='card'><b>" + ap.name + " - " + ap.role + "</b><br>Status: " + ap.st + "<br>" + btns + "</div>";
  }
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goJobs()'>Back</button><h2>Applicants - " + jb.title + "</h2>" +
    (h || "<p>No applicants yet.</p>");
}

function decideApplicant(i, a, dec) {
  var jb = CEO.jobs[i];
  jb.applicants[a].st = dec == 1 ? "Accepted" : "Rejected";
  saveCEO();
  toast(jb.applicants[a].st);
  viewApplicants(i);
}

function goErrands() {
  wipe();
  var h = "";
  for (var i = 0; i < CEO.errands.length; i++) {
    var e = CEO.errands[i];
    var btn = "";
    if (e.st == "Open") {
      btn = "<button class='pill gold' onclick='acceptErrand(" + i + ")'>Accept - 2 iCoin</button>";
    } else if (e.st == "Accepted") {
      btn = "<button class='pill green'>Accepted by " + e.worker + "</button> <button class='pill dark' onclick='openErrandRoom(" + i + ")'>Private Room</button>";
    } else {
      btn = "<button class='pill'>" + e.st + "</button>";
    }
    if (e.st == "Accepted" && e.employer == USER.name) {
      btn += "<br><button class='pill green' onclick='completeErrand(" + i + ")'>Mark Delivered</button>";
    }
    h += "<div class='card'><b>" + e.title + "</b><br>" + e.pickup + " → " + e.dropoff + "<br>Price: " + e.price + " Naira - Employer: " + e.employer + "<br>Status: <b>" + e.st + "</b><br><br>" + btn + "</div>";
  }
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Errands</h2><p>Accept costs 2 iCoin. Private Room opens on Accept.</p>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='goPostErrand()'>Post Errand - 5 iCoin</button>" +
    (h || "<p>No errands yet.</p>");
}

function goPostErrand() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goErrands()'>Back</button><h2>Post Errand - 5 iCoin</h2><p>Balance: " + B + "</p>" +
    "<input id='et' class='inp' placeholder='What to deliver?'>" +
    "<input id='ep' class='inp' placeholder='Pick-up - e.g. Nyanya'>" +
    "<input id='ed' class='inp' placeholder='Drop-off - e.g. Wuse 2'>" +
    "<input id='epr' class='inp' placeholder='Price in Naira'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='postErrand()'>Post Errand - Deduct 5 iCoin</button>";
}

function postErrand() {
  var t = document.getElementById("et").value.trim();
  var p = document.getElementById("ep").value.trim();
  var d = document.getElementById("ed").value.trim();
  var pr = document.getElementById("epr").value.trim();
  if (t.length < 3) { toast("Describe errand"); return; }
  if (!p || !d) { toast("Enter pick-up + drop-off"); return; }
  if (!pr || isNaN(pr)) { toast("Enter price"); return; }
  if (B < 5) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 5;
  CEO.errands.unshift({ title: t, pickup: p, dropoff: d, price: pr, employer: USER.name, st: "Open", worker: "" });
  saveCEO();
  bal();
  toast("Errand Posted! -5 iCoin");
  goErrands();
}

function acceptErrand(i) {
  var e = CEO.errands[i];
  if (e.st != "Open") { toast("Already taken"); return; }
  if (B < 2) { toast("Need 2 iCoin to Accept"); goWallet(); return; }
  B -= 2;
  bal();
  e.st = "Accepted";
  e.worker = USER.name;
  saveCEO();
  toast("Errand Accepted! Private Room Open");
  openErrandRoom(i);
}

function openErrandRoom(i) {
  wipe();
  var e = CEO.errands[i];
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goErrands()'>Back</button><h2>Private Room - Errand</h2>" +
    "<div class='card'><b>" + e.title + "</b><br>" + e.pickup + " → " + e.dropoff + "<br>Price: " + e.price + " Naira<br>Employer: " + e.employer + " - Worker: " + e.worker + "<br>Status: " + e.st + "<br><span style='font-size:12px'>Only Employer + Accepted Worker can see this room.</span></div>" +
    "<div id='msgs'></div><input id='msg' class='inp' placeholder='Type message...' style='margin-top:10px'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='sendMsg()'>Send Message</button>" +
    "<button class='btn' style='background:#E53935;color:#fff' onclick='sos()'>SOS</button>";
}

function completeErrand(i) {
  var e = CEO.errands[i];
  e.st = "Delivered";
  saveCEO();
  toast("Errand Delivered - Pay worker directly");
  goErrands();
    }function goOffice() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>My Office - Profile</h2>" +
    "<div style='background:#0A3D2A;color:#fff;padding:16px;border-radius:16px'><b>" + USER.name + "</b><br>" + USER.role + " - Abuja - Verified - Gold Elite - Trust 850<br>ID: ZIRO-NG-004872<br>" + B + " iCoin</div>" +
    "<div class='card'><b>Merits</b><br>Top Worker - Safety Hero - 5-Star Streak</div>" +
    "<label style='display:block;margin-top:12px;background:#fff;padding:12px;border-radius:12px;text-align:center'>Upload Photo<input type='file' accept='image/*' onchange='upPhoto(this)' style='display:block;margin:8px auto 0'></label><br>" +
    (isCEO() ? "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='goCEO()'>CEO DASHBOARD - Master Admin</button>" : "<button class='btn' style='background:#ddd' onclick='toast(\"Only CEO - PIN 2026\")'>CEO Dashboard - Locked</button>") +
    "<div class='fld' onclick='goWallet()'><span>💰</span><b>My Wallet</b><span>›</span></div>" +
    "<div class='fld' onclick='goBookings()'><span>📅</span><b>My Bookings</b><span>›</span></div>" +
    "<div class='fld' onclick='goJobs()'><span>💼</span><b>Job Market</b><span>›</span></div>" +
    "<div class='fld' onclick='goErrands()'><span>🏃</span><b>Errands</b><span>›</span></div>" +
    "<div class='fld' onclick='goChat()'><span>💬</span><b>Chat</b><span>›</span></div>" +
    "<button class='btn' style='background:#fff;border:1px solid #ddd;margin-top:12px' onclick='goSignup()'>Become a Worker</button>" +
    "<button class='btn' style='background:#E53935;color:#fff' onclick='logout()'>Logout</button>";
}

function upPhoto(inp) {
  var f = inp.files[0];
  if (!f) return;
  var r = new FileReader();
  r.onload = function() {
    PH = r.result;
    bal();
    toast("Photo saved");
    goOffice();
  };
  r.readAsDataURL(f);
}

function goCEO() {
  wipe();
  if (!isCEO()) { toast("Only CEO - PIN 2026"); showLogin(); return; }
  var rows = "";
  for (var i = 0; i < 8; i++) {
    rows += "<div class='card'><b>" + (i+1) + ". " + DN[i] + "</b><br>Mode: " + MM[CEO.d[i]] + "<br><button class='pill' onclick='cycleMode(" + i + ")'>Change Mode</button> <button class='pill dark' onclick='ceoOverride(" + i + ")'>CEO OVERRIDE</button></div>";
  }
  var vhtml = "";
  for (var i = 0; i < CEO.verif.length; i++) {
    var v = CEO.verif[i];
    vhtml += "<div class='card'><b>" + v.name + " - " + v.skill + " - " + v.area + "</b><br>Phone: " + v.phone + " - NIN: " + v.nin + "<br><span style='font-size:12px;color:#0A3D2A'><b>TAP PHOTO TO ZOOM - Check face match</b></span><br>" +
      (v.selfie ? "<img src='" + v.selfie + "' onclick='viewPhoto(" + i + ",1)' style='width:48%;border-radius:10px;margin-top:8px'>" : "") +
      (v.idpic ? "<img src='" + v.idpic + "' onclick='viewPhoto(" + i + ",2)' style='width:48%;border-radius:10px;margin-top:8px;margin-left:4%'>" : "") +
      "<br><span style='font-size:11px'>Left: Selfie - Right: ID</span><br><button class='pill green' onclick='approveVerif(" + i + ")'>Approve</button> <button class='pill red' onclick='rejectVerif(" + i + ")'>Reject</button></div>";
  }
  var ph = "";
  for (var i = 0; i < CEO.pend.length; i++) {
    ph += "<div class='card'>" + CEO.pend[i] + " <button class='pill dark' onclick='approvePay(" + i + ")'>Approve</button></div>";
  }
  var bh = "";
  for (var i = 0; i < CEO.bookings.length; i++) {
    var b = CEO.bookings[i];
    bh += "<div class='card'><b>" + b.worker + " - " + b.skill + "</b><br>" + b.employer + " - " + b.price + " Naira - " + b.status + "</div>";
  }
  var jh = "";
  for (var i = 0; i < CEO.jobs.length; i++) {
    var jb = CEO.jobs[i];
    jh += "<div class='card'><b>" + jb.title + " - " + jb.salary + " Naira</b><br>Employer: " + jb.employer + " - Applicants: " + jb.applicants.length + " <button class='pill dark' onclick='viewApplicants(" + i + ")'>View</button></div>";
  }
  var eh = "";
  for (var i = 0; i < CEO.errands.length; i++) {
    var er = CEO.errands[i];
    eh += "<div class='card'><b>" + er.title + "</b><br>" + er.pickup + " → " + er.dropoff + " - " + er.price + " Naira - " + er.st + " - Worker: " + (er.worker || "None") + "</div>";
  }
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goOffice()'>Back to Office</button><h2>Master Dashboard - CHIOMA Super Admin</h2><p>CEO: " + USER.name + " - No Escrow</p>" +
    "<div class='statgrid'><div class='statcard'><div>Live Users</div><div class='num'>" + getList().length + "</div></div>" +
    "<div class='statcard'><div>Jobs Open</div><div class='num'>" + CEO.jobs.length + "</div></div>" +
    "<div class='statcard'><div>Errands</div><div class='num'>" + CEO.errands.length + "</div></div>" +
    "<div class='statcard'><div>Pending Verify</div><div class='num'>" + CEO.verif.length + "</div></div></div>" +
    "<div style='display:flex;gap:8px;overflow-x:auto;margin-top:12px'><button class='pill gold' onclick='goAdmin(1)'>Safety</button><button class='pill gold' onclick='goAdmin(2)'>Finance</button><button class='pill gold' onclick='goAdmin(3)'>Support</button><button class='pill gold' onclick='goAdmin(4)'>Rooms</button><button class='pill gold' onclick='goAdmin(5)'>Content</button></div>" +
    "<h3>Pending Verifications - TAP PHOTO TO ZOOM</h3>" + (vhtml || "<p>No pending.</p>") +
    "<h3>All Jobs</h3>" + (jh || "<p>No jobs.</p>") +
    "<h3>All Errands</h3>" + (eh || "<p>No errands.</p>") +
    "<h3>All Bookings</h3>" + (bh || "<p>No bookings yet.</p>") +
    "<h3>Pending Payments</h3>" + (ph || "<p>No pending.</p>") +
    "<h3>Departments</h3>" + rows +
    "<h3>ADD Panel</h3><button class='btn' style='background:#0A3D2A;color:#fff' onclick='addWorker()'>+ ADD Worker</button>" +
    "<button class='btn' style='background:#C9A86A;color:#fff' onclick='addJob()'>+ ADD Job</button>" +
    "<button class='btn' style='background:#fff;border:1px solid #ddd' onclick='addPack()'>+ ADD iCoin Sale</button>" +
    "<button class='btn' style='background:#fff;border:1px solid #ddd' onclick='exportCEO()'>Export Data</button>" +
    "<h3>Workers</h3>" + (CEO.w.map(function(w, idx) {
      return "<div class='card'>" + w + " <button class='pill red' style='float:right' onclick='banByIdx(" + idx + ")'>Ban</button></div>";
    }).join("") || "<p>None yet.</p>") +
    "<button class='btn' style='background:#E53935;color:#fff;margin-top:14px' onclick='resetCEO()'>Reset CEO Data</button>";
  bal();
}

function goAdmin(t) {
  wipe();
  var h = "";
  if (t == 1) {
    h = "<h2>Safety Admin - Chidi</h2>";
    for (var i = 0; i < CEO.reports.length; i++) {
      var r = CEO.reports[i];
      h += "<div class='card'><b>" + r.who + " - " + r.msg + "</b><br>Status: " + r.st + "<br><button class='pill gold' onclick='safetyAct(" + i + ",1)'>Warn</button> <button class='pill red' onclick='safetyAct(" + i + ",3)'>Ban 7 Days</button> <button class='pill' onclick='safetyAct(" + i + ",5)'>Dismiss</button></div>";
    }
  } else if (t == 2) {
    h = "<h2>Finance Admin - Ngozi</h2><p>Coins Sold: " + CEO.sold + " - Revenue: " + (CEO.sold * 50) + " Naira</p>";
    for (var i = 0; i < CEO.refunds.length; i++) {
      var rf = CEO.refunds[i];
      h += "<div class='card'><b>" + rf.who + " - " + rf.msg + "</b><br>" + rf.amt + " iCoin - " + rf.st + "<br><button class='pill green' onclick='refundAct(" + i + ",1)'>Credit Coins</button> <button class='pill red' onclick='refundAct(" + i + ",3)'>Reject</button></div>";
    }
  } else if (t == 3) {
    h = "<h2>Support Admin - CHIOMA</h2>";
    for (var i = 0; i < CEO.tickets.length; i++) {
      var tk = CEO.tickets[i];
      h += "<div class='card'><b>" + tk.who + " - " + tk.msg + "</b><br>" + tk.st + "<br><button class='pill dark' onclick='ticketAct(" + i + ",1)'>Reply</button> <button class='pill green' onclick='ticketAct(" + i + ",4)'>Solved</button></div>";
    }
  } else if (t == 4) {
    h = "<h2>Rooms Admin - Blessing</h2>";
    for (var i = 0; i < CEO.rooms.length; i++) {
      var rm = CEO.rooms[i];
      h += "<div class='card'><b>" + rm.host + " - " + rm.title + "</b><br>" + rm.live + " people - " + rm.st + "<br><button class='pill dark' onclick='toast(\"Viewing Room\")'>View</button> <button class='pill red' onclick='toast(\"Room Ended\")'>End Room</button></div>";
    }
  } else {
    h = "<h2>Content Admin - Tunde</h2>";
    for (var i = 0; i < CEO.content.length; i++) {
      var ct = CEO.content[i];
      h += "<div class='card'><b>" + ct.type + " - " + ct.who + "</b><br>" + ct.msg + " - " + ct.st + "<br><button class='pill green' onclick='contentAct(" + i + ",1)'>Approve</button> <button class='pill red' onclick='contentAct(" + i + ",2)'>Reject</button></div>";
    }
  }
  document.getElementById("app").innerHTML = "<button class='pill' onclick='goCEO()'>Back to CEO</button>" + h;
}

function safetyAct(i, a) {
  var r = CEO.reports[i];
  r.st = a == 1 ? "Warned" : a == 3 ? "Banned 7 Days" : "Dismissed";
  if (a == 3) CEO.bans.push(r.who);
  saveCEO();
  toast(r.st);
  goAdmin(1);
}
function refundAct(i, a) {
  var r = CEO.refunds[i];
  r.st = a == 1 ? "Credited" : "Rejected";
  if (a == 1) B += r.amt;
  saveCEO();
  bal();
  toast(r.st);
  goAdmin(2);
}
function ticketAct(i, a) {
  var tk = CEO.tickets[i];
  tk.st = a == 4 ? "Solved" : "Replied";
  saveCEO();
  toast(tk.st);
  goAdmin(3);
}
function contentAct(i, a) {
  var c = CEO.content[i];
  c.st = a == 1 ? "Approved" : "Rejected";
  saveCEO();
  toast(c.st);
  goAdmin(5);
}
function approveVerif(i) {
  var v = CEO.verif[i];
  CEO.verif.splice(i, 1);
  CEO.w.push(v.name + " - " + v.skill + " - " + v.area + " - Verified");
  saveCEO();
  toast("Approved: " + v.name);
  goCEO();
}
function rejectVerif(i) {
  CEO.verif.splice(i, 1);
  saveCEO();
  toast("Rejected");
  goCEO();
}
function cycleMode(i) {
  CEO.d[i] = (CEO.d[i] + 1) % 3;
  saveCEO();
  toast(DN[i] + " -> " + MM[CEO.d[i]]);
  goCEO();
}
function ceoOverride(i) {
  if (i == 3) {
    openModal("CEO OVERRIDE - Add iCoin", "How many?", function(v) {
      var n = parseInt(v);
      if (n > 0) { CEO.sold += n; B += n; saveCEO(); bal(); toast("+" + n + " iCoin"); }
      goCEO();
    });
    return;
  }
  if (i == 0) {
    for (var k = CEO.verif.length - 1; k >= 0; k--) {
      var vv = CEO.verif[k];
      CEO.w.push(vv.name + " - " + vv.skill + " - " + vv.area + " - Verified");
      CEO.verif.splice(k, 1);
    }
    saveCEO();
    toast("All Approved");
    goCEO();
    return;
  }
  if (i == 4) { CEO.sos = 0; saveCEO(); toast("SOS cleared"); }
  else if (i == 1) { CEO.bans = []; saveCEO(); toast("Bans lifted"); }
  else toast("OVERRIDE applied");
  goCEO();
}
function approvePay(i) {

  var txt = CEO.pend[i];
  var m = txt.match(/- (\d+) iCoin/);
  var v = m ? parseInt(m[1]) : 0;
  if (v > 0) { B += v; CEO.sold += v; }
  CEO.pend.splice(i, 1);
  saveCEO();
  bal();
  toast("Payment Approved +" + v);
  goCEO();
}
function addWorker() {
  openModal("ADD Worker", "e.g. Lisa - Cleaner", function(n) {
    if (!n || n.trim().length < 3) { toast("Type Name - Skill"); return; }
    CEO.w.push(n.trim());
    saveCEO();
    toast("Worker Added");
    goCEO();
  });
}
function addJob() {
  openModal("ADD Job", "e.g. Clean flat", function(j) {
    if (!j || j.trim().length < 3) { toast("Type Job"); return; }
    CEO.jobs.unshift({ title: j.trim(), desc: "Added by CEO", salary: "0", area: "Abuja", employer: USER.name, applicants: [] });
    saveCEO();
    toast("Job Added");
    goCEO();
  });
}
function addPack() {
  openModal("ADD iCoin Sale", "e.g. 130", function(p) {
    var v = parseInt(p);
    if (!v || v <= 0) { toast("Type number"); return; }
    CEO.sold += v;
    saveCEO();
    toast("+" + v + " recorded");
    goCEO();
  });
}
function banByIdx(idx) {
  var w = CEO.w[idx];
  var nm = w.split(" - ")[0];
  CEO.bans.push(nm);
  CEO.w = CEO.w.filter(function(x) { return x.split(" - ")[0] != nm; });
  saveCEO();
  toast("Banned: " + nm);
  goCEO();
}
function exportCEO() {
  var txt = "ZIRO CEO REPORT - Workers: " + getList().length + " - Jobs: " + CEO.jobs.length + " - Errands: " + CEO.errands.length + " - Coins: " + CEO.sold;
  toast(txt);
}
function resetCEO() {
  CEO = { w: [], j: [], sold: 0, sos: 0, bans: [], d: [0,0,0,0,0,0,0,0], pend: [], log: [], verif: [], bookings: [], jobs: [], errands: [], tickets: [], reports: [], refunds: [], rooms: [], content: [] };
  saveCEO();
  goCEO();
}
function bookBy(idx) {
  var L = getList();
  var w = L[idx];
  if (!w) return;
  bookWorker(w[0], w[1]);
}
function bookWorker(worker, skill) {
  wipe();
  BOOKTMP = { worker: worker, skill: skill };
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goSearch()'>Back</button><h2>Book " + worker + "</h2><p>" + skill + " - Verified</p>" +
    "<input id='bjob' class='inp' placeholder='What job?'>" +
    "<select id='barea' class='inp'><option>Wuse 2</option><option>Garki</option><option>Maitama</option><option>Kubwa</option><option>Lugbe</option><option>Gwarinpa</option></select>" +
    "<input id='bdate' class='inp' type='date'><input id='bprice' class='inp' placeholder='Price in Naira'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='confirmBooking()'>Send Booking Request</button>" +
    "<p style='font-size:12px'>No iCoin for booking. Pay worker directly - No Escrow.</p>";
}
function confirmBooking() {
  var worker = BOOKTMP.worker;
  var skill = BOOKTMP.skill;
  var job = document.getElementById("bjob").value.trim();
  var area = document.getElementById("barea").value;
  var date = document.getElementById("bdate").value;
  var price = document.getElementById("bprice").value.trim();
  if (job.length < 3) { toast("Describe the job"); return; }
  if (!date) { toast("Pick a date"); return; }
  if (!price || isNaN(price)) { toast("Enter price"); return; }
  CEO.bookings.push({ worker: worker, skill: skill, employer: USER.name, job: job, area: area, date: date, price: price, status: "Pending" });
  saveCEO();
  toast("Booking Sent!");
  goBookings();
}
function goBookings() {
  wipe();
  var h = "";
  for (var i = 0; i < CEO.bookings.length; i++) {
    var b = CEO.bookings[i];
    if (!isCEO() && b.employer != USER.name && b.worker != USER.name) continue;
    var btns = "";
    if (b.status == "Pending") {
      btns += "<button class='pill green' onclick='setBooking(" + i + ",1)'>Accept</button> <button class='pill red' onclick='setBooking(" + i + ",2)'>Reject</button>";
    } else if (b.status == "Accepted") {
      btns += "<button class='pill gold' onclick='setBooking(" + i + ",4)'>Mark Done</button>";
    }
    h += "<div class='card'><b>" + b.worker + " - " + b.skill + "</b><br>Job: " + b.job + "<br>Employer: " + b.employer + " - " + b.area + " - " + b.date + " - " + b.price + " Naira<br>Status: <b>" + b.status + "</b><br>" + btns + " <button class='pill dark' onclick='goChat()'>Chat</button></div>";
  }
  document.getElementById("app").innerHTML = "<button class='pill' onclick='goHome()'>Back</button><h2>My Bookings</h2>" + (h || "<p>No bookings yet.</p><button class='btn' style='background:#0A3D2A;color:#fff' onclick='goSearch()'>Find Worker to Book</button>");
}
function setBooking(i, a) {
  var b = CEO.bookings[i];
  b.status = a == 1 ? "Accepted" : a == 2 ? "Rejected" : a == 4 ? "Done" : "Cancelled";
  saveCEO();
  toast("Booking " + b.status);
  goBookings();
}
function goChat() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Chat</h2>" +
    "<div class='card'><b>Ada Okafor - Cleaner</b><br>Private Room - Verified</div><div id='msgs'></div>" +
    "<input id='msg' class='inp' placeholder='Type message...' style='margin-top:10px'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='sendMsg()'>Send Message</button>" +
    "<button class='btn' style='background:#E53935;color:#fff' onclick='sos()'>SOS</button>";
}
function sendMsg() {
  var e = document.getElementById("msg");
  if (!e.value) return;
  document.getElementById("msgs").innerHTML += "<div class='card' style='text-align:right;background:#0A3D2A;color:#fff'>" + e.value + "</div>";
  e.value = "";
  toast("Message sent");
}
function chioma() {
  var old = document.getElementById("sheet");
  if (old) old.remove();
  var sh = document.createElement("div");
  sh.id = "sheet";
  sh.style.cssText = "position:fixed;left:0;right:0;bottom:0;top:0;background:#F7F3EB;z-index:999;display:flex;flex-direction:column";
  sh.innerHTML =
    "<div style='background:#0A3D2A;color:#fff;padding:14px;display:flex;gap:12px;align-items:center'><div style='width:48px;height:48px;border-radius:50%;background:#C9A86A;display:flex;align-items:center;justify-content:center;font-size:26px'>C</div><div style='flex:1'><b>CHIOMA</b><br><span style='font-size:12px'>Online - Hausa | Igbo | Yoruba | English</span></div><button onclick='closeSheet()' style='border:none;background:#fff;padding:8px 12px;border-radius:20px'>X</button></div>" +
    "<div id='cm' style='flex:1;overflow:auto;padding:14px'><div style='background:#fff;padding:12px;border-radius:14px'>Hello! I be CHIOMA.<br>Ask: find worker, post job, buy iCoin, SOS, chat, office, bookings, jobs, errands.</div></div>" +
    "<div style='background:#fff;padding:10px;display:flex;gap:8px'><input id='ci' placeholder='Type to CHIOMA...' style='flex:1;padding:12px;border-radius:12px;border:1px solid #ddd'><button onclick='chiomaSend()' style='padding:12px 16px;background:#0A3D2A;color:#fff;border:none;border-radius:12px'>Send</button></div>";
  document.body.appendChild(sh);
}
function closeSheet() {
  var s = document.getElementById("sheet");
  if (s) s.remove();
}
function chiomaSend() {
  var inp = document.getElementById("ci");
  if (!inp.value.trim()) return;
  var q = inp.value;
  inp.value = "";
  var low = q.toLowerCase();
  var box = document.getElementById("cm");
  box.innerHTML += "<div style='text-align:right;margin-top:10px'><span style='display:inline-block;background:#0A3D2A;color:#fff;padding:10px 12px;border-radius:14px'>" + q + "</span></div>";
  var ans = "I can help find worker, post job, buy iCoin, SOS, chat, office, bookings, jobs, errands.";
  var fn = "goHome()";
  var lbl = "Go Home";
  if (low.indexOf("errand") > -1) { ans = "Errands: Post 5 iCoin, Accept 2 iCoin, Private Room opens."; fn = "goErrands()"; lbl = "Errands"; }
  else if (low.indexOf("job") > -1) { ans = "Job Market has vacancies. Apply costs 2 iCoin."; fn = "goJobs()"; lbl = "Job Market"; }
  else if (low.indexOf("find") > -1 || low.indexOf("worker") > -1) { ans = "I found verified workers."; fn = "goSearch()"; lbl = "See Workers"; }
  else if (low.indexOf("book") > -1) { ans = "Your bookings are here."; fn = "goBookings()"; lbl = "My Bookings"; }
  else if (low.indexOf("post") > -1) { ans = "Post Vacancy or Errand is 5 iCoin."; fn = "goPostVacancy()"; lbl = "Post Vacancy"; }
  else if (low.indexOf("coin") > -1 || low.indexOf("buy") > -1) { ans = "Buying iCoin is easy. 130 iCoin for 6000 Naira."; fn = "goWallet()"; lbl = "Buy iCoin"; }
  else if (low.indexOf("sos") > -1) { ans = "Stay calm. Leave now and call 999 / 112."; fn = "sos()"; lbl = "Send SOS"; }
  else if (low.indexOf("chat") > -1) { ans = "I will open Chat."; fn = "goChat()"; lbl = "Open Chat"; }
  else if (low.indexOf("office") > -1) { ans = "Your Office has Wallet, Jobs, ID Card."; fn = "goOffice()"; lbl = "My Office"; }
  window.CHIOMAFN = fn;
  box.innerHTML += "<div style='margin-top:10px'><div style='background:#fff;padding:12px;border-radius:14px'>" + ans + "<br><button onclick='chiomaGo()' style='margin-top:8px;padding:10px 14px;background:#0A3D2A;color:#fff;border:none;border-radius:10px'>" + lbl + "</button></div></div>";
  box.scrollTop = box.scrollHeight;
}
function chiomaGo() {
  closeSheet();
  var f = window.CHIOMAFN || "goHome()";
  if (f == "goSearch()") goSearch();
  else if (f == "goJobs()") goJobs();
  else if (f == "goErrands()") goErrands();
  else if (f == "goPostVacancy()") goPostVacancy();
  else if (f == "goBookings()") goBookings();
  else if (f == "goPost()") goPost();
  else if (f == "goWallet()") goWallet();
  else if (f == "sos()") sos();
  else if (f == "goChat()") goChat();
  else if (f == "goOffice()") goOffice();
  else goHome();
}

if (!USER.name) { showLogin(); } else { goHome(); }  
