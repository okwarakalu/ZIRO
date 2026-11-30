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
    }
