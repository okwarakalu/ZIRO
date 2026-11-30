// ZIRO v71 TEST - ADMIN CORE + GM + CEO + LIVE UPDATE
// Departments separate. GM sees all. CEO overrides all.

window.LIVE_FEED = window.LIVE_FEED || [];
window.pushLive = function(type,title,by){
  LIVE_FEED.unshift({type:type,title:title,by:by,time:new Date().toLocaleTimeString()});
  try{localStorage.setItem("ziro_live",JSON.stringify(LIVE_FEED.slice(0,20)))}catch(e){}
  renderLiveFeed();
  // Personal Notifications: only if Available
  if(window.USER_AVAILABLE){
    var pn = document.getElementById("personal-notifs");
    if(pn) pn.innerHTML = "<div class='card'><b>🔔 Personal:</b> "+type+" - "+title+"</div>" + pn.innerHTML;
  }
};
window.renderLiveFeed = function(){
  var el=document.getElementById("live-feed"); if(!el) return;
  if(LIVE_FEED.length==0) el.innerHTML="<div class='card'>No live updates yet.</div>";
  else el.innerHTML=LIVE_FEED.map(function(l){return "<div class='card'><b>🔴 LIVE • "+l.type+":</b> "+l.title+"<br><small>By "+l.by+" • "+l.time+"</small></div>"}).join("");
};

window.DEPTS = window.DEPTS || {
  verification:{name:"Verification / KYC",actions:[]},
  safety:{name:"Safety / SOS",actions:[]},
  finance:{name:"Finance / iCoin",actions:[]},
  jobs:{name:"Jobs & Errands",actions:[]},
  market:{name:"Marketplace",actions:[]},
  rooms:{name:"Rooms & Community",actions:[]},
  followers:{name:"Followers & Challenges",actions:[]},
  horsemen:{name:"Horsemen",actions:[]},
  support:{name:"Support & ADA",actions:[]},
  growth:{name:"Growth / Algorithm",actions:[]}
};
window.deptAction = function(dept,action){
  DEPTS[dept].actions.push({action:action,time:new Date().toLocaleString(),status:"Pending GM"});
  pushLive("ADMIN",DEPTS[dept].name+" - "+action,"Dept: "+dept);
  toast(DEPTS[dept].name+" action sent to GM: "+action);
};

window.goGM = function(){
  wipe();
  var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>👔 General Manager - Sees All</h2><p>GM can Approve / Override every department.</p>";
  Object.keys(DEPTS).forEach(function(k){
    var d=DEPTS[k];
    h+="<div class='card'><b>"+d.name+"</b><br><small>Actions: "+d.actions.length+"</small><br>"+d.actions.map(function(a,i){return "<div>"+a.action+" - <b>"+a.status+"</b> <button class='pill green' onclick='gmApprove(\""+k+"\","+i+")'>Approve</button> <button class='pill gold' onclick='gmOverride(\""+k+"\","+i+")'>Override</button></div>"}).join("")+"</div>";
  });
  document.getElementById("app").innerHTML=h;
};
window.gmApprove = function(dept,i){ DEPTS[dept].actions[i].status="Approved by GM"; toast("GM Approved"); goGM(); };
window.gmOverride = function(dept,i){ DEPTS[dept].actions[i].status="Overridden by GM"; toast("GM Overrode"); goGM(); };

window.goCEO = function(){
  wipe();
  var h="<button class='pill white' onclick='goHome()'>← Back</button><h2>👑 CEO Dashboard - Controls Everything</h2><p>CEO sees GM + All Departments. CEO can override ANY decision.</p><button class='btn btn-green' onclick='goGM()'>View GM Dashboard</button>";
  Object.keys(DEPTS).forEach(function(k){
    var d=DEPTS[k];
    h+="<div class='card'><b>"+d.name+"</b><br>"+d.actions.map(function(a,i){return "<div>"+a.action+" - <b>"+a.status+"</b> <button class='pill gold' onclick='ceoOverride(\""+k+"\","+i+")'>CEO Override</button></div>"}).join("")+"</div>";
  });
  h+="<h3>🔴 Live Feed</h3><div id='live-feed'></div>";
  document.getElementById("app").innerHTML=h; renderLiveFeed();
};
window.ceoOverride = function(dept,i){ DEPTS[dept].actions[i].status="Overruled by CEO - FINAL"; toast("CEO Overruled - FINAL"); goCEO(); };

window.goMyDashboard = function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goHome()'>← Back</button><h2>👤 My Personal Dashboard</h2>"+
  "<h3>🔔 Personal Notifications (Available users only)</h3><div id='personal-notifs'><div class='card'>No personal notifications yet. Mark Available to get them.</div></div>"+
  "<h3>🔴 Live Feed</h3><div id='live-feed'></div>"+
  "<button class='btn btn-green' onclick='postJobVacancyUI()'>+ Post Job Vacancy</button>"+
  "<button class='btn btn-green' onclick='goJobs()'>View Jobs - Apply / Accept</button>"+
  "<button class='btn btn-green' onclick='goHorsemen()'>Post Errand</button>"+
  "<button class='btn btn-green' onclick='goGM()'>[TEST] GM Dashboard</button>"+
  "<button class='btn btn-green' onclick='goCEO()'>[TEST] CEO Dashboard</button>";
  renderLiveFeed();
};
window.postJobVacancyUI = function(){
  wipe();
  document.getElementById("app").innerHTML=
  "<button class='pill white' onclick='goMyDashboard()'>← Back</button><h2>Post Job Vacancy</h2>"+
  "<input class='inp' id='job-title' placeholder='Job Title - e.g. Cleaner Needed'>"+
  "<textarea class='inp' id='job-desc' placeholder='Description'></textarea>"+
  (typeof loc3=="function"?loc3("job"):"<input class='inp' id='job-area' placeholder='Location'>")+
  "<input class='inp' id='job-pay' placeholder='Pay - e.g. 5000 per day'>"+
  "<button class='btn btn-green' onclick='doPostJob()'>Post Job - Live Now</button>";
};
window.doPostJob = function(){
  var t=document.getElementById("job-title").value.trim(); if(!t){toast("Enter Job Title");return}
  pushLive("JOB",t,(typeof USER!=="undefined"&&USER.name)?USER.name:"You");
  deptAction("jobs","New Job Posted: "+t+" - Awaiting GM Approval");
  toast("Job Posted! Now LIVE."); goMyDashboard();
};
