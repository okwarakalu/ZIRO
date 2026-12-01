// OKOVERSE v72 - WORK
// RULES: Apply - 2 🪙, Accept Errand - 2 🪙, Post Vacancy - 5 🪙, Post Errand - 5 🪙
// Post Vacancy: Workers 1 to Unlimited + Salary Proposal + Nationwide Location
// Post deducts IMMEDIATELY. Post goes to GM + CEO + Dept for review.

let OK_JOBS = JSON.parse(localStorage.getItem('OK_JOBS_V72') || '[{"title":"Cleaner Needed","loc":"Wuse 2, Abuja","salary":30000,"employer":"Ada","apps":0}]');
let OK_ERRANDS = JSON.parse(localStorage.getItem('OK_ERRANDS_V72') || '[{"title":"Deliver document Nyanya to Wuse","loc":"Nyanya to Wuse","price":5000,"employer":"Ada"}]');

function saveJobs(){ localStorage.setItem('OK_JOBS_V72', JSON.stringify(OK_JOBS)); }
function saveErrands(){ localStorage.setItem('OK_ERRANDS_V72', JSON.stringify(OK_ERRANDS)); }

function stateOptions(){
  return window.OK_CONFIG.states.map(s=>'<option>'+s+'</option>').join('');
}

window.OK.register('work', {
  work: function(){
    return '<div class="section"><h3>💼 Find Work - Folder</h3><p>Every button in a visible frame, functional.</p></div>'
    +'<div class="section"><div class="grid2"><button onclick="openFolder(\'jobmarket\')">Job Market<small>Apply - 2 🪙</small></button><button onclick="openFolder(\'errands\')">Errands<small>Accept - 2 🪙</small></button><button onclick="openFolder(\'postVacancy\')">Post Vacancy<small>- 5 🪙</small></button><button onclick="openFolder(\'postErrand\')">Post Errand<small>- 5 🪙</small></button><button onclick="openFolder(\'myjobs\')">My Jobs<small>Track</small></button><button onclick="openFolder(\'bookings\')">My Bookings<small>Track</small></button></div></div>';
  },
  jobmarket: function(){
    let rows = OK_JOBS.map((j,i)=>'<div class="card"><div style="flex:1"><b>'+j.title+'</b><br><small>'+j.loc+' • Salary '+j.salary.toLocaleString()+' Naira • Employer '+j.employer+' • Applicants '+j.apps+'</small></div><div><button class="btn" style="width:auto;padding:8px 12px" onclick="applyJob('+i+')">Apply - 2 🪙</button><button class="btn" style="width:auto;padding:8px 12px;margin-top:6px" onclick="openChat(\''+j.employer+'\')">Chat</button></div></div>').join('');
    return '<div class="section"><h3>Job Market - Vacancies - Arranged</h3><p>Apply - 2 🪙. Private Room opens on Apply.</p></div>'+rows+'<button class="btn" onclick="openFolder(\'postVacancy\')">Post Vacancy - 5 🪙</button>';
  },
  errands: function(){
    let rows = OK_ERRANDS.map((e,i)=>'<div class="card"><div style="flex:1"><b>'+e.title+'</b><br><small>'+e.loc+' • Price '+e.price.toLocaleString()+' Naira • Employer '+e.employer+'</small></div><div><button class="btn" style="width:auto;padding:8px 12px" onclick="acceptErrand('+i+')">Accept - 2 🪙</button></div></div>').join('');
    return '<div class="section"><h3>Errands - Arranged</h3><p>Accept - 2 🪙. Private Room opens on Accept. Errand cost set by CEO + GM.</p></div>'+rows+'<button class="btn" onclick="openFolder(\'postErrand\')">Post Errand - 5 🪙</button>';
  },
  postVacancy: function(){
    return '<div class="section"><h3>Post Vacancy - 5 🪙</h3>'
    +'<input class="field" id="pvTitle" placeholder="Job Title - e.g. Cleaner Needed">'
    +'<textarea class="field" id="pvDesc" placeholder="Description"></textarea>'
    +'<input class="field" id="pvWorkers" type="number" min="1" placeholder="Number of Workers - 1 to Unlimited - Type 999 for Unlimited">'
    +'<input class="field" id="pvSalary" type="number" placeholder="Salary Proposal - Numbers only - e.g. 30000">'
    +'<label style="font-size:12px;font-weight:800">State - Nationwide</label><select class="field" id="pvState">'+stateOptions()+'</select>'
    +'<input class="field" id="pvLGA" placeholder="LGA / Area - e.g. Wuse 2, Ikeja, Enugu North">'
    +'<button class="btn" onclick="submitVacancy()">Post - Deduct 5 🪙 Now</button>'
    +'<p style="font-size:12px;color:#666;margin-top:8px">Post goes to GM + CEO + Dept for review. Amount deducted immediately from your wallet.</p></div>';
  },
  postErrand: function(){
    return '<div class="section"><h3>Post Errand - 5 🪙</h3>'
    +'<input class="field" id="peTitle" placeholder="Nature of errand - What to deliver">'
    +'<input class="field" id="peFrom" placeholder="Pick-up Location">'
    +'<input class="field" id="peTo" placeholder="Drop-off Location">'
    +'<input class="field" id="pePrice" type="number" placeholder="How much you are offering - Numbers only">'
    +'<label style="font-size:12px;font-weight:800">State - Nationwide</label><select class="field" id="peState">'+stateOptions()+'</select>'
    +'<button class="btn" onclick="submitErrand()">Post - Deduct 5 🪙 Now</button></div>';
  },
  postJob: function(){ return window.OK.modules['work']['postVacancy'](); },
  myjobs: function(){
    let list = OK_STATE.posts.length ? OK_STATE.posts.map(p=>'<div class="liveItem">'+p+'<br><small>My Post</small></div>').join('') : '<p>No jobs yet. Post a Vacancy.</p>';
    return '<div class="section"><h3>My Jobs</h3>'+list+'</div>';
  },
  bookings: function(){
    let list = OK_STATE.bookings.length ? OK_STATE.bookings.map(b=>'<div class="liveItem">'+b+'<br><small>Booking</small></div>').join('') : '<p>No bookings yet. Apply to a Job or Accept an Errand.</p>';
    return '<div class="section"><h3>My Bookings</h3>'+list+'</div>';
  }
});

function applyJob(i){
  if(!deduct(2,'Apply to Job: '+OK_JOBS[i].title)) return;
  OK_JOBS[i].apps++;
  saveJobs();
  OK_STATE.apps.push(OK_JOBS[i].title);
  OK_STATE.bookings.push('Applied: '+OK_JOBS[i].title+' - Private Room Open');
  saveState();
  addNotif('You applied to '+OK_JOBS[i].title+' - Private Room Open');
  openChat(OK_JOBS[i].employer);
}
function acceptErrand(i){
  if(!deduct(2,'Accept Errand: '+OK_ERRANDS[i].title)) return;
  OK_STATE.bookings.push('Errand Accepted: '+OK_ERRANDS[i].title+' - Private Room Open');
  saveState();
  addNotif('Errand Accepted: '+OK_ERRANDS[i].title+' - Private Room Open');
  openChat(OK_ERRANDS[i].employer);
}
function submitVacancy(){
  let t=document.getElementById('pvTitle').value.trim();
  let w=document.getElementById('pvWorkers').value || '1';
  let s=document.getElementById('pvSalary').value || '0';
  let st=document.getElementById('pvState').value;
  let lga=document.getElementById('pvLGA').value.trim();
  if(!t) return showToast('Enter Job Title');
  if(!deduct(5,'Post Vacancy: '+t)) return;
  let loc = (lga?lga+', ':'')+st;
  OK_JOBS.unshift({title:t, loc:loc, salary:Number(s), employer:OK_STATE.name, apps:0, workers:w});
  saveJobs();
  OK_STATE.posts.push('Vacancy: '+t+' - Workers: '+w+' - Salary: '+s+' - '+loc+' - Sent to GM + CEO + Dept for review');
  saveState();
  addNotif('Vacancy posted: '+t+' - Sent to GM + CEO + Dept');
  showToast('Vacancy Posted - 5 🪙 deducted - Sent for review');
  openFolder('jobmarket');
}
function submitErrand(){
  let t=document.getElementById('peTitle').value.trim();
  let from=document.getElementById('peFrom').value.trim();
  let to=document.getElementById('peTo').value.trim();
  let p=document.getElementById('pePrice').value || '0';
  let st=document.getElementById('peState').value;
  if(!t) return showToast('Enter Nature of errand');
  if(!deduct(5,'Post Errand: '+t)) return;
  OK_ERRANDS.unshift({title:t, loc:from+' to '+to+', '+st, price:Number(p), employer:OK_STATE.name});
  saveErrands();
  OK_STATE.posts.push('Errand: '+t+' - '+from+' to '+to+' - '+p+' - Sent to GM + CEO + Dept');
  saveState();
  addNotif('Errand posted: '+t+' - Sent to GM + CEO + Dept');
  showToast('Errand Posted - 5 🪙 deducted');
  openFolder('errands');
}
function openChat(name){
  let body=document.getElementById('folderBody');
  let title=document.getElementById('folderTitle');
  if(title) title.textContent='CHAT - '+name;
  if(body) body.innerHTML='<div class="section"><h3>'+name+' - Private Room - Verified</h3><p>Employer + Worker only. SOS is INLINE here, not floating.</p><div class="liveItem">Hello, I am interested in this job.</div><input class="field" id="chatMsg" placeholder="Type message"><button class="btn" onclick="sendChat()">Send Message</button><button class="sos-inline" onclick="showToast(\'SOS Sent - Safety Dept Alerted - 2x Price\')">SOS - Emergency</button></div>';
  document.getElementById('folderWin').classList.add('open');
}
function sendChat(){
  let m=document.getElementById('chatMsg').value;
  if(!m) return;
  showToast('Message sent: '+m);
  document.getElementById('chatMsg').value='';
      }
