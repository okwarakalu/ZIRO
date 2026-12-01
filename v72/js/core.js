// OKOVERSE v72 - CORE - Login / Logout / Balance / Folder
// RULE: Logout must close everything. Login covers everything.

let OK_STATE = JSON.parse(localStorage.getItem('OKOVERSE_V72') || '{"balance":120,"name":"Ada","role":"Worker","posts":[],"apps":[],"bookings":[],"notifs":[],"feed":[]}');

function saveState(){ localStorage.setItem('OKOVERSE_V72', JSON.stringify(OK_STATE)); updateBalanceUI(); }

function updateBalanceUI(){
  ['balTop','balStat','balFolder','balMoney'].forEach(id=>{
    let el=document.getElementById(id);
    if(el) el.textContent = id==='balFolder' ? OK_STATE.balance+' 🪙' : OK_STATE.balance;
  });
  let n=document.getElementById('userNameTop'); if(n) n.textContent=OK_STATE.name;
  let n2=document.getElementById('userNameTop2'); if(n2) n2.textContent=OK_STATE.name;
  let c=document.getElementById('myPostsCount'); if(c) c.textContent=OK_STATE.posts.length;
  let a=document.getElementById('myAppsCount'); if(a) a.textContent=OK_STATE.apps.length;
  let b=document.getElementById('myBookingsCount'); if(b) b.textContent=OK_STATE.bookings.length;
}

function showToast(msg){
  let t=document.getElementById('toast'); if(!t) return;
  t.textContent=msg; t.style.display='block';
  setTimeout(()=>t.style.display='none', 3000);
}

function doLogin(){
  let name=document.getElementById('loginName').value.trim();
  let role=document.getElementById('loginRole').value;
  let phone=document.getElementById('loginPhone').value.trim();
  let nin=document.getElementById('loginNIN').value.trim();
  let agree=document.getElementById('agreeTerms');
  if(!name) return showToast('Enter Your Full Name');
  if(!agree || !agree.checked) return showToast('You must Agree to Terms');
  if(phone && phone.replace(/\D/g,'').length < 10) return showToast('Type valid phone');
  if(nin && nin.length!==11) return showToast('NIN must be 11 digits');
  // Sign Up = Become A Worker Automatically
  OK_STATE.name=name; OK_STATE.role=role;
  OK_STATE.feed.unshift({text:'Welcome '+name+' - You are now a Worker on OKOVERSE', time:'Just now'});
  saveState();
  document.getElementById('loginScreen').classList.remove('show');
  showToast('Welcome '+name+' - You are a Worker');
  if(window.OK && window.OK.renderFeed) window.OK.renderFeed();
  if(window.OK && window.OK.renderPicked) window.OK.renderPicked();
}

// LOGOUT FIX - Close all, clear session view, show Login covering everything
function doLogout(){
  closeFolder();
  saveState();
  document.getElementById('loginScreen').classList.add('show');
  window.scrollTo(0,0);
  showToast('Logged out');
}

// Deduct - Every post deducts IMMEDIATELY from personal wallet
function deduct(amount, reason){
  if(OK_STATE.balance < amount){ showToast('Not enough 🪙 - Buy Coins'); openFolder('coinshop'); return false; }
  OK_STATE.balance -= amount;
  OK_STATE.feed.unshift({text: reason+' - '+amount+' 🪙 deducted. New balance: '+OK_STATE.balance+' 🪙', time:'Just now'});
  addNotif(reason+' - '+amount+' 🪙 deducted');
  saveState();
  showToast(reason+' - '+amount+' 🪙 deducted');
  return true;
}
function addCoins(n, reason){
  OK_STATE.balance += n;
  OK_STATE.feed.unshift({text: reason+' + '+n+' 🪙. New balance: '+OK_STATE.balance+' 🪙', time:'Just now'});
  addNotif(reason+' + '+n+' 🪙');
  saveState();
}
function addNotif(text){
  OK_STATE.notifs.unshift({text:text, time:'Just now', read:false});
  let dot=document.getElementById('notifCount');
  let unread=OK_STATE.notifs.filter(n=>!n.read).length;
  if(dot){ dot.textContent=unread; dot.style.display= unread>0 ? 'flex':'none'; }
  let c2=document.getElementById('myNotifCount2'); if(c2) c2.textContent=unread;
  saveState();
}

// Folder System - Uses Manager
function openFolder(page){
  let win=document.getElementById('folderWin');
  let body=document.getElementById('folderBody');
  let title=document.getElementById('folderTitle');
  if(!win) return;
  title.textContent = page.toUpperCase();
  body.innerHTML = window.OK.getHTML(page);
  win.classList.add('open');
  window.scrollTo(0,0);
}
function closeFolder(){
  let win=document.getElementById('folderWin'); if(win) win.classList.remove('open');
}
function doSearch(q){
  if(!q) return;
  openFolder('search');
  let body=document.getElementById('folderBody');
  if(body) body.innerHTML = '<div class="section"><h3>Search: '+q+'</h3><p>Searching jobs, errands, market, property nationwide...</p><button class="btn" onclick="openFolder(\'jobmarket\')">View Job Market</button><button class="btn" onclick="openFolder(\'market\')">View Marketplace</button></div>';
}

// On load - If not logged in before, show Login. If logged in, stay logged in but show Login on Logout only.
document.addEventListener('DOMContentLoaded', ()=>{
  updateBalanceUI();
  let unread=OK_STATE.notifs.filter(n=>!n.read).length;
  let dot=document.getElementById('notifCount'); if(dot && unread>0){ dot.textContent=unread; dot.style.display='flex'; }
  // First time: show Login. After login, Login hides until Logout.
  if(!localStorage.getItem('OKOVERSE_V72_LOGGED')){
    document.getElementById('loginScreen').classList.add('show');
  } else {
    document.getElementById('loginScreen').classList.remove('show');
  }
  // Mark logged after first login
  let origLogin = doLogin;
});
// Patch doLogin to remember logged state
let _origDoLogin = doLogin;
doLogin = function(){
  let name=document.getElementById('loginName').value.trim();
  if(!name) return showToast('Enter Your Full Name');
  _origDoLogin();
  localStorage.setItem('OKOVERSE_V72_LOGGED','1');
};
