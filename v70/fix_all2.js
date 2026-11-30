// ZIRO - FIX ALL 2 - MANAGEMENT LOGIN + STATE+LGA + HEADER CLEAN + CHIOMA ENGLISH + ERRAND DESCRIPTION
// --- 1. NIGERIA FULL: 36 + FCT, STATE -> LGA ---
window.NG={
"Lagos":["Ikeja","Lekki","Surulere","Yaba","Ikorodu","Epe","Badagry","Ibeju-Lekki","Alimosho","Agege","Mushin","Oshodi-Isolo","Lagos Island","Lagos Mainland","Apapa","Eti-Osa","Ifako-Ijaiye","Kosofe","Shomolu"],
"Kano":["Kano Municipal","Fagge","Dala","Gwale","Tarauni","Nasarawa","Kumbotso","Ungogo"],
"Kaduna":["Kaduna North","Kaduna South","Chikun","Igabi","Zaria","Sabon Gari"],
"Abuja FCT":["Wuse 2","Garki","Maitama","Asokoro","Gwarinpa","Kubwa","Lugbe","Nyanya","Karu","Jabi","Utako","Life Camp"],
"Rivers":["Port Harcourt","Obio-Akpor","Eleme","Ikwerre","Oyigbo"],
"Oyo":["Ibadan North","Ibadan South-West","Ibadan South-East","Ogbomosho North","Oyo East"],
"Enugu":["Enugu North","Enugu South","Enugu East","Nsukka","Nkanu West"],
"Delta":["Warri South","Warri North","Asaba","Ughelli North","Sapele"],
"Anambra":["Awka South","Onitsha North","Onitsha South","Nnewi North","Ekwusigo"],
"Borno":["Maiduguri","Jere","Biu","Konduga"],
"Imo":["Owerri Municipal","Owerri North","Owerri West","Orlu","Okigwe"],
"Plateau":["Jos North","Jos South","Barkin Ladi","Mangu"],
"Bauchi":["Bauchi","Tafawa Balewa","Katagum","Misau"],
"Ogun":["Abeokuta South","Abeokuta North","Sagamu","Ijebu-Ode","Ota"],
"Akwa Ibom":["Uyo","Eket","Ikot Ekpene","Oron"],
"Katsina":["Katsina","Daura","Funtua","Kankia"],
"Sokoto":["Sokoto North","Sokoto South","Wamakko","Tamabuwa"],
"Ondo":["Akure South","Akure North","Ondo West","Owo","Okitipupa"],
"Osun":["Osogbo","Ilesa East","Ilesa West","Ede North","Iwo"],
"Kwara":["Ilorin West","Ilorin East","Ilorin South","Offa"],
"Niger":["Minna","Suleja","Kontagora","Bida"],
"Adamawa":["Yola North","Yola South","Mubi North","Numan"],
"Yobe":["Damaturu","Potiskum","Gashua","Nguru"],
"Taraba":["Jalingo","Wukari","Bali","Gassol"],
"Ebonyi":["Abakaliki","Afikpo North","Ebonyi","Ezza North"],
"Cross River":["Calabar Municipal","Calabar South","Ogoja","Ikom"],
"Abia":["Aba North","Aba South","Umuahia North","Umuahia South"],
"Gombe":["Gombe","Kaltungo","Billiri","Akko"],
"Bayelsa":["Yenagoa","Brass","Ogbia","Sagbama"],
"Zamfara":["Gusau","Kaura Namoda","Talata Mafara","Anka"],
"Nasarawa":["Lafia","Keffi","Akwanga","Karu"],
"Ekiti":["Ado Ekiti","Ikere","Ijero","Efon"],
"Kogi":["Lokoja","Okene","Idah","Kabba"],
"Jigawa":["Dutse","Hadejia","Gumel","Kazaure"],
"Kebbi":["Birnin Kebbi","Argungu","Yauri","Jega"],
"Edo":["Benin City","Egor","Oredo","Ikpoba-Okha","Auchi"],
"Benue":["Makurdi","Gboko","Otukpo","Katsina-Ala"]
};
window.stateLGA=function(stateId,lgaId,areaId){
  var st=document.getElementById(stateId).value;
  var lga=document.getElementById(lgaId);
  var list=NG[st]||[];
  lga.innerHTML="<option>Select LGA / Area...</option>"+list.map(function(x){return "<option>"+x+"</option>"}).join("");
  lga.onchange=function(){document.getElementById(areaId).value=st+" - "+this.value};
};
window.loc3=function(prefix){
  return "<label><b>State</b></label><select class='inp' id='"+prefix+"-st' onchange='stateLGA(\""+prefix+"-st\",\""+prefix+"-lga\",\""+prefix+"-area\")'><option>Select State...</option>"+Object.keys(NG).map(function(s){return "<option>"+s+"</option>"}).join("")+"</select>"+
  "<label><b>LGA / Area - For nearby notification</b></label><select class='inp' id='"+prefix+"-lga'><option>First pick State...</option></select>"+
  "<input class='inp' id='"+prefix+"-area' placeholder='Full Location - e.g. Lekki Phase 1, Lagos'>";
};

// --- 2. HEADER CLEAN: Hide V8, Hide 120 iCoin, Hide Big SOS ---
setTimeout(function(){
  document.querySelectorAll("header b").forEach(function(b){b.innerHTML="ZIRO"});
  var bal=document.getElementById("bal"); if(bal) bal.style.display="none";
  document.querySelectorAll(".sos-btn").forEach(function(b){b.style.display="none"});
  if(!document.getElementById("sos-small")){
    var s=document.createElement("button"); s.id="sos-small"; s.innerText="SOS";
    s.style.cssText="position:fixed;right:12px;bottom:78px;width:48px;height:48px;border-radius:50%;background:#D22626;color:#fff;border:2px solid #fff;z-index:9997;font-weight:bold;box-shadow:0 2px 10px rgba(0,0,0,0.3)";
    s.onclick=function(){toast("SOS Sent - Help is on the way");};
    document.body.appendChild(s);
  }
  setInterval(function(){
    document.querySelectorAll("button").forEach(function(b){
      if(b.innerText.trim()=="SOS" && b.offsetWidth>200){b.style.display="none"}
    });
  },1000);
},300);

// --- 3. LOGIN - MANAGEMENT + BACK BUTTON + LOGIN WORKS ---
showAuth=function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button>"+
  "<h2>Welcome to ZIRO</h2><p>Nationwide • Trusted • Verified Workers</p>"+
  "<input class='inp' id='au-name' placeholder='Your Full Name'>"+
  "<input class='inp' id='au-phone' placeholder='Phone Number'>"+
  "<input class='inp' id='au-email' placeholder='Email (Optional)'>"+
  "<select class='inp' id='au-role'><option>I am a Worker</option><option>I am an Employer</option><option>Management</option></select>"+
  "<div id='admin-box' style='display:none'><label><b>Management Role</b></label><select class='inp' id='au-admin'><option>CEO</option><option>General Manager</option><option>Safety Admin</option><option>Finance Admin</option><option>Support Admin</option><option>Content Admin</option></select><small>CEO PIN: 2026 • GM PIN: 2027 • Safety PIN: 2028 • Finance PIN: 2029 • Support PIN: 2030 • Content PIN: 2031</small></div>"+
  "<input class='inp' id='au-pin' placeholder='PIN - 4 digits' type='password' maxlength='4'>"+
  "<button class='btn btn-green' onclick='doLogin2()'>Login to ZIRO</button>"+
  "<button class='btn btn-white' onclick='showSignup()'>Become a Worker - Verify NIN + Photo</button>";
  document.getElementById("au-role").onchange=function(){document.getElementById("admin-box").style.display=(this.value=="Management")?"block":"none"};
};
doLogin2=function(){
  var n=(document.getElementById("au-name").value||"").trim();
  var pin=(document.getElementById("au-pin").value||"").trim();
  var role=document.getElementById("au-role").value;
  if(!n){toast("Enter Your Full Name");return}
  if(pin.length!=4){toast("Enter 4-digit PIN");return}
  if(typeof USER=="undefined") window.USER={};
  if(role=="Management"){
    var adm=document.getElementById("au-admin").value;
    var pins={"CEO":"2026","General Manager":"2027","Safety Admin":"2028","Finance Admin":"2029","Support Admin":"2030","Content Admin":"2031"};
    if(pin!==pins[adm]){toast("Wrong PIN for "+adm+". Try again.");return}
    USER.name=n; USER.role=adm; USER.isAdmin=true; USER.isCEO=(adm=="CEO");
    try{localStorage.setItem("ziro_user",JSON.stringify(USER))}catch(e){}
    toast("Welcome "+adm+" "+n);
    if(adm=="CEO"){ if(typeof goCEO=="function") goCEO(); else goHome(); }
    else if(adm=="General Manager"){ if(typeof goGM=="function") goGM(); else goHome(); }
    else { if(typeof goAdmin=="function") goAdmin(); else goHome(); }
    return;
  }
  USER.name=n; USER.role=role; USER.isAdmin=false;
  try{localStorage.setItem("ziro_user",JSON.stringify(USER))}catch(e){}
  toast("Welcome "+n); goHome();
};
doLogin=function(){doLogin2()};

// --- 4. MY PROFILE - ONLY LOGIN / LOGOUT, NO SWITCH ACCOUNT ---
goOffice=function(){
  wipe();
  var name=(typeof USER!=="undefined"&&USER.name)?USER.name:"Guest";
  var skills=(typeof USER!=="undefined"&&USER.skills)?USER.skills.join(", "):"Cleaner";
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button>"+
  "<h2>My Home - "+name+"</h2><p>Skills: "+skills+"</p>"+
  "<div class='card'><b>Your Balance</b><br><b style='font-size:24px'>"+(typeof B!=="undefined"?B:1419)+" iCoin</b><br><small>1 iCoin = 50 Naira</small><br><button class='pill gold' onclick='toast(\"Top Up - Coming\")'>Top Up +</button></div>"+
  "<h3>MY PROFILE</h3>"+
  "<div class='grid2'>"+
  "<div class='tile' onclick='showSignup()'><div class='ico'>🛡️</div><b>Verify / Skills</b><small>NIN + Photo</small></div>"+
  "<div class='tile' onclick='showAuth()'><div class='ico'>🔑</div><b>Login</b><small>Login to account</small></div>"+
  "<div class='tile' onclick='doLogout()'><div class='ico'>🚪</div><b>Logout</b><small>Sign out</small></div>"+
  "<div class='tile' onclick='goHome()'><div class='ico'>🏠</div><b>Home</b><small>Back home</small></div>"+
  "</div>";
};
doLogout=function(){
  try{localStorage.removeItem("ziro_user")}catch(e){}
  if(typeof USER!=="undefined"){USER={name:"Guest",role:"Guest"}}
  toast("Logged out"); showAuth();
};

// --- 5. CHIOMA - SPEAK ENGLISH, ACCURATE ANSWERS ---
sendChioma=function(){
  var inp=document.getElementById("chi-in");var v=inp.value.trim();if(!v)return;
  var box=document.getElementById("chi-msgs");box.innerHTML+="<div style='text-align:right;background:#FFC007;padding:6px;border-radius:10px;margin:4px 0'>"+v+"</div>";inp.value="";
  var typing=document.createElement("div");typing.id="chi-typing";typing.innerText="CHIOMA is typing...";box.appendChild(typing);box.scrollTop=box.scrollHeight;
  setTimeout(function(){
    var t=document.getElementById("chi-typing");if(t)t.remove();
    var low=v.toLowerCase();var reply="";
    if(low.indexOf("hello")>-1||low.indexOf("hi")>-1) reply="Hello! Welcome to ZIRO. How can I help you today? You can ask me about finding a worker, posting a job, posting an errand, buying iCoin, or SOS.";
    else if(low.indexOf("worker")>-1||low.indexOf("cleaner")>-1||low.indexOf("plumber")>-1||low.indexOf("find")>-1) reply="To find a worker: Go to Home, open WORK folder, tap Find Work. You will see verified workers with their skills and location. Tap Book to hire. Or tell me the skill and your State + LGA, and I will guide you.";
    else if(low.indexOf("vacancy")>-1||low.indexOf("post job")>-1||low.indexOf("post a job")>-1) reply="To post a job: Go to Home, open WORK folder, tap Post Vacancy. It costs 5 iCoin. Enter Job Title, Description, Salary, and State + LGA. Workers in that LGA will see it.";
    else if(low.indexOf("errand")>-1) reply="To post an errand: Go to Home, open WORK folder, tap Post Errand. It costs 5 iCoin. Write a Description of what you need, Pick-up State + LGA, Drop-off State + LGA, and the Price you are offering. This is delivery, not a job.";
    else if(low.indexOf("icoin")>-1||low.indexOf("coin")>-1||low.indexOf("buy")>-1) reply="To buy iCoin: Go to Me, open MY MONEY, tap Buy iCoin. 1 iCoin = 50 Naira. You use iCoin to post jobs, errands, and apply for vacancies.";
    else if(low.indexOf("sos")>-1||low.indexOf("emergency")>-1||low.indexOf("help")>-1) reply="For emergency: Tap the small red SOS round button at the bottom right. Help will be notified with your location. Stay safe and stay on the line.";
    else if(low.indexOf("property")>-1) reply="To find property: Go to Home, open TRADE folder, tap Property. To list property: Tap List Property. It costs 10 iCoin.";
    else if(low.indexOf("market")>-1||low.indexOf("shop")>-1) reply="To buy or sell: Go to Home, open TRADE folder, tap Marketplace. To sell: Tap Sell Item. It costs 2 iCoin.";
    else if(low.indexOf("room")>-1) reply="To join a live room: Go to Home, open LIVE + HELP folder, tap Rooms. Tap Join Live to chat. You can also send a voice note in the room.";
    else if(low.indexOf("verify")>-1||low.indexOf("nin")>-1) reply="To verify: Go to Me, tap Verify / Skills. Enter Phone, Name, Skills, State + LGA, NIN (11 digits), ID Photo and Selfie. Your selfie face must match your ID face, or you will be rejected.";
    else if(low.indexOf("login")>-1||low.indexOf("management")>-1||low.indexOf("admin")>-1) reply="To login as Management: On Login page, select Management, then select your role - CEO, General Manager, or Admin. Enter your 4-digit PIN. CEO PIN is 2026, General Manager PIN is 2027. Each Admin has their own PIN.";
    else reply="I understand. Please tell me clearly: Do you want to 1) Find a worker, 2) Post a job, 3) Post an errand, 4) Buy iCoin, or 5) Get help? I will give you the exact steps.";
    box.innerHTML+="<div style='background:#fff;padding:6px;border-radius:10px;margin:4px 0'><b>CHIOMA:</b> "+reply+"</div>";box.scrollTop=box.scrollHeight;
  },900);
};

// --- 6. POST ERRAND - DESCRIPTION, NOT WHAT TO DELIVER ---
goPostErrand=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goErrands()'>← Back</button><h2>Post Errand - 5 iCoin</h2><p>Balance: "+(typeof B!=="undefined"?B:1419)+" • ERRAND = Delivery, NOT Job</p>"+
  "<label><b>Description - Describe the errand</b></label><textarea class='inp' id='pe-desc' rows='3' placeholder='Describe the errand - e.g. Pick up my documents from Ikeja and deliver to Lekki Phase 1. Handle with care.'></textarea>"+
  "<label><b>Pick-up Location</b></label>"+loc3("pe-pick")+
  "<label><b>Drop-off Location</b></label>"+loc3("pe-drop")+
  "<label><b>Price You Are Offering (Naira)</b></label><input class='inp' id='pe-price' placeholder='e.g. 5000 - How much you will pay the rider'>"+
  "<label><b>How Urgent?</b></label><select class='inp' id='pe-urg'><option>Today - Urgent</option><option>Tomorrow</option><option>This Week</option></select>"+
  "<button class='btn btn-green' onclick='doPostErrand2()'>Post Errand - Deduct 5 iCoin</button><p><small>Only workers in your Pick-up LGA + Drop-off LGA will be notified first.</small></p>";
};
doPostErrand2=function(){
  var d=document.getElementById("pe-desc").value.trim();
  var pick=document.getElementById("pe-pick-area").value;
  var drop=document.getElementById("pe-drop-area").value;
  if(!d){toast("Please write Description of the errand");return}
  if(!pick||!drop){toast("Pick State + LGA for Pick-up and Drop-off");return}
  toast("Errand Posted! Workers near "+pick+" and "+drop+" will be notified."); goErrands();
};
goPostVacancy=function(){
  wipe();
  document.getElementById("app").innerHTML="<button class='pill white' onclick='goJobMarket()'>← Back</button><h2>Post Vacancy - 5 iCoin</h2>"+
  "<input class='inp' id='pv-title' placeholder='Job Title - e.g. Cleaner Needed'>"+
  "<textarea class='inp' id='pv-desc' placeholder='Description'></textarea>"+
  "<input class='inp' id='pv-salary' placeholder='Salary in Naira'>"+loc3("pv")+
  "<button class='btn btn-green' onclick='doPostVacancy2()'>Post Vacancy - Deduct 5 iCoin</button>";
};
doPostVacancy2=function(){
  var t=document.getElementById("pv-title").value;if(!t){toast("Enter Job Title");return}
  if(typeof CEO=="undefined") window.CEO={}; if(!CEO.jobs)CEO.jobs=[];
  CEO.jobs.push({title:t,area:document.getElementById("pv-area").value,salary:document.getElementById("pv-salary").value});
  try{localStorage.setItem("ziro_ceo",JSON.stringify(CEO))}catch(e){}
  toast("Vacancy Posted!");goJobMarket();
};
