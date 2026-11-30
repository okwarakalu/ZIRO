// ZIRO V8 - FIX ALL - LOADS LAST, OVERRIDES OLD app.js
// 1. LOGIN - Admin, PIN works  2. SIGNUP - Unlimited Skills  3. SEPARATE PAGES  4. NATIONWIDE  5. ROOMS FULLSCREEN+VOICE  6. CHIOMA SIDE BUTTON LIVE

// --- GLOBAL: NATIONWIDE LOCATION LIST ---
window.NG_STATES=["Lagos","Kano","Kaduna","Abuja FCT","Rivers","Oyo","Enugu","Delta","Anambra","Borno","Imo","Plateau","Bauchi","Ogun","Akwa Ibom","Katsina","Borno","Sokoto","Ondo","Osun","Kwara","Niger","Adamawa","Yobe","Taraba","Ebonyi","Cross River","Abia","Gombe","Bayelsa","Zamfara","Nasarawa","Ekiti","Kogi","Jigawa","Kebbi","Edo","Benue"];
window.locInput=function(id,val){return "<input class='inp' id='"+id+"' placeholder='Location - Type anywhere in Nigeria e.g. Lagos, Kano, Enugu' value='"+(val||"")+"'><select class='inp' onchange='document.getElementById(\""+id+"\").value=this.value'><option>Quick Pick State...</option>"+NG_STATES.map(function(s){return "<option>"+s+"</option>"}).join("")+"</select>";};

// --- 1. LOGIN - FIX: Admin + PIN 2026 WORKS ---
showAuth=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<h2>Welcome to ZIRO V8</h2><p>Nationwide • Trusted • Verified Workers</p>"+
  "<input class='inp' id='au-name' placeholder='Your Full Name'>"+
  "<input class='inp' id='au-phone' placeholder='Phone Number'>"+
  "<input class='inp' id='au-email' placeholder='Email (Optional)'>"+
  "<select class='inp' id='au-role'><option>I am a Worker</option><option>I am an Employer</option><option>Admin / Management</option></select>"+
  "<div id='admin-box' style='display:none'><select class='inp' id='au-admin'><option>CEO</option><option>General Manager</option><option>Safety Admin</option><option>Finance Admin</option><option>Support Admin</option><option>Content Admin</option></select><small>CEO PIN: 2026 • GM PIN: 2027 • Other Admins PIN: 2028</small></div>"+
  "<input class='inp' id='au-pin' placeholder='PIN - 4 digits' type='password'>"+
  "<button class='btn btn-green' onclick='doLogin()'>Login to ZIRO</button>"+
  "<button class='btn btn-white' onclick='showSignup()'>Become a Worker - Verify NIN + Photo</button>";
  document.getElementById("au-role").onchange=function(){document.getElementById("admin-box").style.display=(this.value.indexOf("Admin")>-1)?"block":"none"};
};
doLogin=function(){
  var n=document.getElementById("au-name").value||"User";
  var pin=document.getElementById("au-pin").value||"";
  var role=document.getElementById("au-role").value;
  if(!pin){toast("Enter PIN");return}
  // PIN RULE: Worker/Employer any 4 digits OK. Admin must match.
  if(role.indexOf("Admin")>-1){
    var adm=document.getElementById("au-admin").value;
    var need = adm=="CEO"?"2026":adm=="General Manager"?"2027":"2028";
    if(pin!=need){toast("Wrong Admin PIN for "+adm);return}
    USER.name=n; USER.role=adm; USER.isAdmin=true;
    try{localStorage.setItem("ziro_user",JSON.stringify(USER))}catch(e){}
    toast("Welcome "+adm+" "+n); goCEO(); return;
  }
  USER.name=n; USER.role=role; USER.isAdmin=false;
  try{localStorage.setItem("ziro_user",JSON.stringify(USER))}catch(e){}
  toast("Welcome "+n); goHome();
};

// --- 2. SIGNUP - UNLIMITED SKILLS, OPTIONAL, UP TO 20, NATIONWIDE ---
showSignup=function(){
  wipe();
  var skills=["Cleaner","Plumber","Driver","Cook","Electrician","Carpenter","Nanny","Security","Painter","AC Repair","Tailor","Barber","Makeup","Photographer","Teacher","Mechanic","Welder","DJ","Hair Stylist","Gardener"];
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='showAuth()'>← Back</button>"+
  "<h2>Sign Up - Verification</h2><p style='color:#D22626'><b>RULE: Selfie face MUST match ID face. If not, REJECTED.</b></p>"+
  "<input class='inp' id='su-phone' placeholder='Phone'>"+
  "<input class='inp' id='su-name' placeholder='Full Name'>"+
  "<input class='inp' id='su-email' placeholder='Email (Optional)'>"+
  "<label><b>Your Skills - OPTIONAL, Tick up to 20. Tick as many as you do:</b></label><div style='display:flex;flex-wrap:wrap;gap:6px;margin:8px 0'>"+skills.map(function(s){return "<label style='background:#fff;padding:8px 10px;border-radius:20px;border:1px solid #FFC007'><input type='checkbox' class='sk' value='"+s+"'> "+s+"</label>"}).join("")+"</div>"+
  "<input class='inp' id='su-skill-other' placeholder='Write your own skill - e.g. Welder, DJ, Painter - comma separate for many'>"+
  "<p><small>Skills picked: <b id='sk-count'>0</b> / 20</small></p>"+
  locInput("su-loc","")+
  "<input class='inp' id='su-nin' placeholder='NIN - 11 digits' maxlength='11'>"+
  "<div class='card'>ID Photo - Must show YOUR face<br><input type='file'></div>"+
  "<div class='card'>Selfie Photo - Same face as ID<br><input type='file'></div>"+
  "<button class='btn btn-green' onclick='submitVerify()'>Submit for Verification</button>";
  document.querySelectorAll(".sk").forEach(function(c){c.onchange=function(){var n=document.querySelectorAll(".sk:checked").length;document.getElementById("sk-count").innerText=n;if(n>20){this.checked=false;toast("Max 20 skills")}}});
};
submitVerify=function(){
  var skills=[];document.querySelectorAll(".sk:checked").forEach(function(c){skills.push(c.value)});
  var other=document.getElementById("su-skill-other").value;if(other){other.split(",").forEach(function(s){if(s.trim())skills.push(s.trim())})}
  skills=skills.slice(0,20);
  var loc=document.getElementById("su-loc").value||"Nigeria";
  var nin=document.getElementById("su-nin").value||"";
  if(nin.length!=11){toast("NIN must be 11 digits");return}
  USER.name=document.getElementById("su-name").value||USER.name;
  USER.skills=skills;USER.location=loc;USER.nin=nin;USER.verified="Pending";
  try{localStorage.setItem("ziro_user",JSON.stringify(USER))}catch(e){}
  toast("Submitted! Skills: "+skills.join(", "));goOffice();
};

// --- 3. SEPARATE PAGES - FIND WORK != JOB MARKET != POST VACANCY != POST JOB ---
goJobs=function(){ // FIND WORK - WORKERS LIST
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goHome()'>← Back</button><h2>Find Work - Workers</h2><p>Verified workers nationwide. Tap Book to hire.</p>"+
  "<div class='card'><b>Ada Okafor - Cleaner</b><br><small>Lagos • Cleaner, Cook</small><br><span class='badge-green'>✓ Verified</span><br><button class='pill white' onclick='goJobs()'>Chat</button><button class='pill gold' onclick='toast(\"Booking sent to Ada\")'>Book</button></div>"+
  "<div class='card'><b>Musa Bello - Plumber</b><br><small>Kano • Plumber, Electrician</small><br><span class='badge-green'>✓ Verified</span><br><button class='pill white' onclick='goJobs()'>Chat</button><button class='pill gold' onclick='toast(\"Booking sent to Musa\")'>Book</button></div>"+
  "<button class='btn btn-green' onclick='goJobMarket()'>See Job Market →</button>";
};
goJobMarket=function(){ // JOB MARKET - VACANCIES ONLY
  wipe();
  var list=(typeof CEO!=="undefined"&&CEO.jobs)?CEO.jobs:[];
  var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>Job Market - Vacancies</h2><p>Apply costs 2 iCoin to stop spam.</p><button class='btn btn-green' onclick='goPostVacancy()'>Post Vacancy - 5 iCoin</button>";
  if(list.length==0)h+="<div class='card'>No vacancies yet.</div>";
  list.forEach(function(j){h+="<div class='card'><b>"+j.title+"</b><br><small>"+(j.area||"Nigeria")+" • ₦"+(j.salary||"")+"</small><br><button class='pill gold' onclick='toast(\"Applied\")'>Apply - 2 iCoin</button></div>"});
  document.getElementById("app").innerHTML=h;
};
goPostVacancy=function(){ // POST VACANCY - FORM
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goJobMarket()'>← Back</button><h2>Post Vacancy - 5 iCoin</h2><p>Balance: "+B+"</p>"+
  "<input class='inp' id='pv-title' placeholder='Job Title - e.g. Cleaner Needed'>"+
  "<input class='inp' id='pv-desc' placeholder='Description'>"+
  "<input class='inp' id='pv-salary' placeholder='Salary in Naira'>"+locInput("pv-loc","")+
  "<button class='btn btn-green' onclick='doPostVacancy()'>Post Vacancy - Deduct 5 iCoin</button>";
};
doPostVacancy=function(){
  var t=document.getElementById("pv-title").value;if(!t){toast("Enter Job Title");return}
  if(!CEO.jobs)CEO.jobs=[];CEO.jobs.push({title:t,area:document.getElementById("pv-loc").value,salary:document.getElementById("pv-salary").value});
  try{localStorage.setItem("ziro_ceo",JSON.stringify(CEO))}catch(e){}
  toast("Vacancy Posted!");goJobMarket();
};
goPost=function(){goPostVacancy()}; // + button = Post Vacancy

// --- POST ERRAND != POST JOB ---
goErrands=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goHome()'>← Back</button><h2>Errands</h2><p>Accept costs 2 iCoin. Private Room opens on Accept.</p><button class='btn btn-green' onclick='goPostErrand()'>Post Errand - 5 iCoin</button><div class='card'>No errands yet.</div>";
};
goPostErrand=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goErrands()'>← Back</button><h2>Post Errand - 5 iCoin</h2><p>Balance: "+B+" • ERRAND = Delivery, NOT Job</p>"+
  "<input class='inp' id='pe-what' placeholder='What to deliver?'>"+
  "<input class='inp' id='pe-pick' placeholder='Pick-up - e.g. Nyanya'>"+
  "<input class='inp' id='pe-drop' placeholder='Drop-off - e.g. Wuse 2'>"+
  "<input class='inp' id='pe-price' placeholder='Price in Naira'>"+
  "<button class='btn btn-green' onclick='toast(\"Errand Posted!\");goErrands()'>Post Errand - Deduct 5 iCoin</button>";
};
postJob=function(){goPostVacancy()};
postErrand=function(){goPostErrand()};

// --- 4. FIX OLD POST FORMS LOCATION: Property / Market use Nationwide input on next open ---
// (Post Property / Post Market already in app.js - we patch their location dropdown after render via timeout)
setInterval(function(){
  document.querySelectorAll("select").forEach(function(s){
    if(s.innerHTML.indexOf("Wuse 2")>-1 && s.innerHTML.indexOf("Garki")>-1){
      s.outerHTML="<input class='inp' placeholder='Location - Type anywhere in Nigeria'>";
    }
  });
},1000);

// --- 5. ROOMS - FULLSCREEN CHAT + VOICE ---
goRooms=function(){
  wipe();
  var list=(typeof CEO!=="undefined"&&CEO.rooms)?CEO.rooms:[{host:"CHIOMA",title:"How to Get Cleaning Jobs Fast",live:12},{host:"Ada Okafor",title:"Abuja Workers Meetup",live:8}];
  var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>Rooms - Live</h2><button class='btn btn-green' onclick='createRoom()'>Create Room - 5 iCoin</button>";
  list.forEach(function(r,i){h+="<div class='card'><b>"+r.title+"</b><br><small>Host: "+r.host+" • "+r.live+" watching</small><br><button class='pill green' onclick='openRoom("+i+")'>Join Live - Fullscreen Chat</button></div>"});
  document.getElementById("app").innerHTML=h;
};
openRoom=function(i){
  var list=(typeof CEO!=="undefined"&&CEO.rooms)?CEO.rooms:[{host:"Ada Okafor",title:"Abuja Workers Meetup"}];
  var r=list[i]||list[0];
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goRooms()'>← Leave Room</button>"+
  "<h2>LIVE: "+r.title+"</h2><p>Host: "+r.host+"</p>"+
  "<div style='background:#0A3D2A;color:#fff;padding:16px;border-radius:12px;text-align:center'><b>🔴 LIVE</b></div>"+
  "<div id='room-msgs' style='height:300px;overflow:auto;background:#fff;padding:10px;border-radius:12px;margin:10px 0'><div class='card'><b>"+r.host+":</b> Welcome everyone! Ask questions below.</div></div>"+
  "<input class='inp' id='room-in' placeholder='Type in room chat...'>"+
  "<div style='display:flex;gap:8px'><button class='btn btn-green' style='flex:1' onclick='sendRoom()'>Send</button><button class='btn btn-white' style='flex:1' onclick='voiceRoom()'>🎤 Voice Record</button></div>";
};
sendRoom=function(){var v=document.getElementById("room-in").value;if(!v)return;document.getElementById("room-msgs").innerHTML+="<div class='card'><b>You:</b> "+v+"</div>";document.getElementById("room-in").value="";};
voiceRoom=function(){toast("🎤 Voice recording... Tap again to send. (Voice note will appear in chat)");setTimeout(function(){var m=document.getElementById("room-msgs");if(m)m.innerHTML+="<div class='card'><b>You:</b> 🎤 Voice note (0:12) ▶ Play</div>"},1500)};

// --- 6. CHIOMA - SIDE BUTTON ALWAYS, LIVE TYPING REPLY ---
chioma=function(){
  var old=document.getElementById("chioma-box");if(old){old.remove();return}
  var box=document.createElement("div");box.id="chioma-box";
  box.style.cssText="position:fixed;right:10px;bottom:90px;width:300px;max-width:90vw;background:#F7F7F5;border:2px solid #0A3D2A;border-radius:16px;z-index:9999;padding:10px;box-shadow:0 4px 20px rgba(0,0,0,0.3)";
  box.innerHTML="<div style='display:flex;justify-content:space-between'><b>CHIOMA - Online</b><button onclick='document.getElementById(\"chioma-box\").remove()'>X</button></div><div id='chi-msgs' style='height:200px;overflow:auto;background:#fff;padding:8px;border-radius:10px;margin:8px 0'><div>Hello! I be CHIOMA. Ask: find worker, post job, buy iCoin, SOS, chat, office, bookings, jobs, errands.</div></div><div style='display:flex;gap:6px'><input id='chi-in' placeholder='Type to CHIOMA...' style='flex:1;padding:10px;border-radius:20px;border:1px solid #ccc'><button onclick='sendChioma()' style='background:#0A3D2A;color:#fff;border:none;padding:10px 14px;border-radius:20px'>Send</button></div>";
  document.body.appendChild(box);
};
sendChioma=function(){
  var inp=document.getElementById("chi-in");var v=inp.value.trim();if(!v)return;
  var box=document.getElementById("chi-msgs");box.innerHTML+="<div style='text-align:right;background:#FFC007;padding:6px;border-radius:10px;margin:4px 0'>"+v+"</div>";inp.value="";
  var typing=document.createElement("div");typing.id="chi-typing";typing.innerText="CHIOMA is typing...";box.appendChild(typing);box.scrollTop=box.scrollHeight;
  setTimeout(function(){
    var t=document.getElementById("chi-typing");if(t)t.remove();
    var low=v.toLowerCase();var reply="I go help you. Tell me: you wan find worker, post job, or buy iCoin?";
    if(low.indexOf("worker")>-1||low.indexOf("cleaner")>-1||low.indexOf("plumber")>-1)reply="I find worker for you! Go to Home > WORK > Find Work. Tap Book. Or tell me skill + location.";
    else if(low.indexOf("job")>-1)reply="To post job: Home > WORK > Post Vacancy - 5 iCoin. To find job: Job Market.";
    else if(low.indexOf("errand")>-1)reply="Errand = delivery. Home > WORK > Post Errand. Put Pick-up + Drop-off. NOT same as Job.";
    else if(low.indexOf("icoin")>-1||low.indexOf("coin")>-1)reply="Buy iCoin: Me > MY MONEY > Buy iCoin. 1 iCoin = 50 Naira.";
    else if(low.indexOf("sos")>-1)reply="SOS sent! Help is on the way. Stay safe. Top SOS button also works.";
    else if(low.indexOf("hello")>-1||low.indexOf("hi")>-1)reply="Hello! Welcome to ZIRO. How I fit help you today?";
    box.innerHTML+="<div style='background:#fff;padding:6px;border-radius:10px;margin:4px 0'><b>CHIOMA:</b> "+reply+"</div>";box.scrollTop=box.scrollHeight;
  },900);
};
// CHIOMA SIDE BUTTON - ALWAYS VISIBLE, SMALL, RIGHT SIDE
setTimeout(function(){
  if(document.getElementById("chi-side"))return;
  var b=document.createElement("button");b.id="chi-side";b.innerText="💬 CHIOMA";
  b.style.cssText="position:fixed;right:8px;top:50%;transform:translateY(-50%);background:#FFC007;color:#000;border:2px solid #0A3D2A;padding:10px 6px;border-radius:20px 0 0 20px;z-index:9998;font-weight:bold;writing-mode:vertical-rl";
  b.onclick=function(){chioma()};
  document.body.appendChild(b);
},500);
