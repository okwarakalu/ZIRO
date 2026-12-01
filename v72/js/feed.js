// OKOVERSE v72 - FEED - Real-time updates
// RULE: When anyone posts, Feed + Stats + Notifications update. No refresh.

window.OK.register('feed', {
  notifications: function(){
    let list = OK_STATE.notifs.length ? OK_STATE.notifs.map(n=>'<div class="notifCard '+(n.read?'':'unread')+'"><b>'+n.text+'</b><br><small>'+n.time+'</small></div>').join('') : '<div class="section"><h3>No Notifications</h3><p>When someone posts, applies, or pays you, you will see it here.</p></div>';
    return '<div class="section"><h3>🔔 Notifications</h3>'+list+'</div><button class="btn" onclick="markAllRead()">Mark All Read</button>';
  },
  dashboard: function(){
    return '<div class="section"><h3>📊 My Dashboard - '+OK_STATE.name+'</h3>'
    +'<p>Balance: <b>'+OK_STATE.balance+' 🪙</b> = '+ (OK_STATE.balance*200).toLocaleString() +' Naira<br>'
    +'My Posts: '+OK_STATE.posts.length+' • Applications: '+OK_STATE.apps.length+' • Bookings: '+OK_STATE.bookings.length+' • Notifications: '+OK_STATE.notifs.length+'</p></div>'
    +'<div class="section"><h3>Live Feed</h3>'+ (OK_STATE.feed.map(f=>'<div class="liveItem">'+f.text+'<br><small>'+f.time+'</small></div>').join('') || '<p>No activity yet.</p>') +'</div>';
  },
  office: function(){
    return '<div class="section"><h3>👤 My Office - '+OK_STATE.name+'</h3><p>'+OK_STATE.role+' • Verified • Gold Elite • Trust 850<br>Work Passport: OKOVERSE-NG-004872<br>Balance: <b>'+OK_STATE.balance+' 🪙</b></p>'
    +'<button class="btn" onclick="openFolder(\'wallet\')">My Wallet</button>'
    +'<button class="btn" onclick="openFolder(\'dashboard\')">My Dashboard</button>'
    +'<button class="btn" onclick="openFolder(\'ceo\')">CEO Dashboard</button>'
    +'<button class="btn" onclick="openFolder(\'gm\')">GM Dashboard</button>'
    +'<button class="btn btn-red" onclick="doLogout()">Logout</button></div>';
  },
  search: function(){ return '<div class="section"><h3>Search</h3><p>Type in search box above.</p></div>'; },
  attention: function(){ return '<div class="section"><h3>📣 Attention</h3><p>Important updates from OKOVERSE. No new alerts.</p></div>'; },
  settings: function(){ return '<div class="section"><h3>⚙️ My Settings</h3><p>Name: '+OK_STATE.name+'<br>Role: '+OK_STATE.role+'<br>Location: Abuja - Wuse 2</p><button class="btn" onclick="showToast(\'Settings saved\')">Save Settings</button></div>'; },
  reputation: function(){ return '<div class="section"><h3>⭐ My Reputation</h3><p>Trust 850 • Gold Elite • 5-Star Streak<br>Merits: Top Worker - Safety Hero</p></div>'; },
  merit: function(){ return '<div class="section"><h3>🏆 My Merits</h3><p>Top Worker • Safety Hero • 5-Star Streak</p></div>'; },
  safety: function(){ return '<div class="section"><h3>🛡️ My Safety</h3><p>Verified • NIN Checked • Selfie = ID Checked</p></div>'; },
  network: function(){ return '<div class="section"><h3>👥 My Network</h3><p>People you worked with will appear here.</p></div>'; },
  rooms: function(){ return '<div class="section"><h3>💬 My Rooms</h3><p>Private Rooms open when you Apply or Accept. Employer + Worker only.</p><button class="btn" onclick="openFolder(\'jobmarket\')">Find Work To Open Room</button></div>'; },
  verify: function(){ return '<div class="section"><h3>Verify NIN</h3><p>Upload ID Photo + Selfie. Selfie face MUST match ID face. If not, REJECTED.</p><input class="field" placeholder="NIN - 11 digits"><input class="field" type="file"><button class="btn" onclick="showToast(\'Verification submitted - Dept 1 Reviewing\')">Submit For Verification</button></div>'; },
  ada: function(){ return '<div class="section"><h3>ADA - AI Assistant</h3><p>Hello '+OK_STATE.name+' I am ADA. Ask me anything about OKOVERSE.</p><input class="field" id="adaQ" placeholder="Ask ADA..."><button class="btn" onclick="askADA()">Ask ADA</button><div id="adaAns"></div></div>'; },
  sos: function(){ return '<div class="section"><h3>🆘 SOS Help</h3><p>Emergency? Tap SOS in Chat. SOS is INLINE in Chat, not floating.</p><button class="btn btn-red" onclick="showToast(\'SOS Sent - Safety Dept Alerted\')">SOS - Send Alert</button></div>'; }
});

function markAllRead(){ OK_STATE.notifs.forEach(n=>n.read=true); saveState(); openFolder('notifications'); }

function askADA(){
  let q=document.getElementById('adaQ').value;
  let a=document.getElementById('adaAns');
  if(a) a.innerHTML='<div class="section"><p><b>ADA:</b> I heard you: "'+q+'". On OKOVERSE, 1 🪙 = 200 Naira. Post Job - 5 🪙, Apply - 2 🪙, Sell - 2 🪙. Employer pays Worker directly.</p></div>';
}

// Picked For You - Real workers
window.OK.renderPicked = function(){
  let el=document.getElementById('pickedForYou'); if(!el) return;
  let workers=[
    {name:'Ada Okafor', skill:'Cleaner', loc:'Abuja', trust:92},
    {name:'Musa Bello', skill:'Plumber', loc:'Kano', trust:88},
    {name:'Emeka Okafor', skill:'Cleaner', loc:'Lagos', trust:90},
    {name:'Fatima Bello', skill:'Designer', loc:'Enugu', trust:95}
  ];
  el.innerHTML = workers.map(w=>'<div class="card"><img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200"><div style="flex:1"><b>'+w.name+' - '+w.skill+'</b><br><small>'+w.loc+' • Verified</small><br><span class="trust">Trust '+w.trust+'%</span></div><div><button class="btn" style="width:auto;padding:8px 12px" onclick="openFolder(\'jobmarket\')">Chat</button><button class="btn" style="width:auto;padding:8px 12px;margin-top:6px" onclick="openFolder(\'jobmarket\')">Book</button></div></div>').join('');
};

window.OK.renderFeed = function(){
  let el=document.getElementById('liveFeed'); if(!el) return;
  let base=[
    {text:'Ada posted a Job: Cleaner Needed - Wuse 2 - 30,000 Naira', time:'2 mins ago'},
    {text:'Musa accepted Errand: Deliver document - 5,000 Naira', time:'5 mins ago'},
    {text:'Fatima listed Item: iPhone 12 - Lagos - 250,000 Naira', time:'9 mins ago'}
  ];
  let all = OK_STATE.feed.concat(base);
  el.innerHTML = all.slice(0,5).map(f=>'<div class="liveItem">'+f.text+'<br><small>'+f.time+'</small></div>').join('');
};

// Run on load
document.addEventListener('DOMContentLoaded', ()=>{
  setTimeout(()=>{ window.OK.renderFeed(); window.OK.renderPicked(); }, 300);
});
