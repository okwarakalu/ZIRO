// OKOVERSE v72 - ADMIN
// CEO controls ALL prices. GM = Dept 1-9. No one can change prices except CEO.
// ADD Panel: Any admin can add a button, folder, service. That item goes into Manager.
// CEO can Edit, Reject, Delete any post, job, errand, product.

window.OK.register('admin', {
  ceo: function(){
    return '<div class="section"><h3>👑 CEO Dashboard - CEO 001</h3><p>Manage ALL prices. Review all posts.</p></div>'
    +'<div class="section"><h3>Price Control - CEO ONLY</h3>'
    +'<label style="font-size:12px;font-weight:800">Coin Price - Naira per 1 🪙 - LOCKED 200</label><input class="field" id="ceoCoin" type="number" value="200">'
    +'<label style="font-size:12px;font-weight:800">Apply - 🪙</label><input class="field" id="ceoApply" type="number" value="2">'
    +'<label style="font-size:12px;font-weight:800">Post Vacancy - 🪙</label><input class="field" id="ceoVac" type="number" value="5">'
    +'<label style="font-size:12px;font-weight:800">Post Errand - 🪙</label><input class="field" id="ceoErr" type="number" value="5">'
    +'<label style="font-size:12px;font-weight:800">Sell Item - 🪙</label><input class="field" id="ceoSell" type="number" value="2">'
    +'<label style="font-size:12px;font-weight:800">List Property - 🪙</label><input class="field" id="ceoProp" type="number" value="10">'
    +'<button class="btn" onclick="saveCEOPrices()">Save Prices - CEO Only</button></div>'
    +'<div class="section"><h3>Review Queue</h3><p>'+OK_STATE.posts.length+' posts waiting for review.</p><button class="btn" onclick="openFolder(\'jobmarket\')">Review Jobs</button><button class="btn" onclick="openFolder(\'market\')">Review Market</button></div>';
  },
  gm: function(){
    return '<div class="section"><h3>🏢 GM Dashboard - GM 001</h3><p>GM controls Dept 1-9.</p></div><div class="section"><div class="grid2">'
    +'<button onclick="openFolder(\'dept\')">All Departments<small>Dept 1-9</small></button>'
    +'<button onclick="openFolder(\'jobmarket\')">Review Jobs<small>Approve / Reject</small></button>'
    +'<button onclick="openFolder(\'market\')">Review Market<small>Approve / Reject</small></button>'
    +'<button onclick="openFolder(\'add\')">ADD Panel<small>Add Button / Folder</small></button></div></div>';
  },
  dept: function(){
    let depts=['1-Safety & Verification','2-Trust & Quality','3-Hiring','4-Marketplace','5-Property','6-Errands','7-Payments','8-Support','9-Community'];
    let rows=depts.map(d=>'<div class="liveItem"><b>Dept '+d+'</b><br><small>Manager reviews posts in this dept</small></div>').join('');
    return '<div class="section"><h3>🏛️ Departments - Dept 1-9</h3>'+rows+'</div>';
  },
  add: function(){
    return '<div class="section"><h3>➕ ADD Panel - Add Button / Folder / Service</h3><p>Any admin can add. Item goes into Manager for CEO approval.</p>'
    +'<input class="field" id="addName" placeholder="Name - e.g. Car Hire">'
    +'<input class="field" id="addIcon" placeholder="Icon - e.g. 🚗">'
    +'<select class="field" id="addType"><option>Button</option><option>Folder</option><option>Service</option></select>'
    +'<button class="btn" onclick="submitADD()">Submit To Manager</button></div>';
  },
  admin: function(){ return window.OK.modules['admin']['ceo'](); }
});

function saveCEOPrices(){
  let coin=document.getElementById('ceoCoin').value;
  if(coin && coin!=200) return showToast('Coin Price LOCKED at 200 Naira - CEO cannot change this without Board');
  showToast('Prices saved - CEO Only');
}
function submitADD(){
  let n=document.getElementById('addName').value.trim();
  if(!n) return showToast('Enter Name');
  addNotif('ADD Panel: '+n+' submitted to Manager for CEO approval');
  showToast('Submitted to Manager - Waiting CEO approval');
  openFolder('gm');
}
