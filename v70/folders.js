// ZIRO V8 - FOLDERS HOME - Click Folder > Options > Task
function toggleFolder(id){
  var el=document.getElementById(id);
  if(!el) return;
  el.style.display = (el.style.display=="none"||!el.style.display) ? "grid" : "none";
}
var _oldGoHome = goHome;
goHome = function(){
  wipe();
  var app=document.getElementById("app");
  app.innerHTML=
  "<h2>Welcome to ZIRO</h2><p>Hi "+USER.name+" • Verified • Trusted</p>"+
  "<div class='search'>🔍 <input placeholder='Search jobs, errands, market, property...'></div>"+
  "<div class='stat-grid'>"+
    "<div class='stat'><small>Live Workers</small><b>4</b></div>"+
    "<div class='stat'><small>Jobs Open</small><b>"+(CEO.jobs?CEO.jobs.length:0)+"</b></div>"+
    "<div class='stat'><small>Errands Open</small><b>"+(CEO.errands?CEO.errands.length:0)+"</b></div>"+
    "<div class='stat'><small>Your iCoin</small><b>"+B+"</b><small>1 iCoin = 50 Naira</small></div>"+
  "</div>"+

  // FOLDER 1 - WORK
  "<div class='folder'><div class='folder-title' onclick='toggleFolder(\"f-work\")'>📁 WORK <span>Tap to Open ▼</span></div>"+
  "<div id='f-work' class='grid2'>"+
    "<div class='tile' onclick='goJobs()'><div class='ico'>💼</div><b>Find Work</b><small>Jobs + Errands</small></div>"+
    "<div class='tile' onclick='goJobs()'><div class='ico'>📋</div><b>Job Market</b><small>Vacancies</small></div>"+
    "<div class='tile' onclick='goErrands()'><div class='ico'>🛵</div><b>Errands</b><small>Pick-up / Drop-off</small></div>"+
    "<div class='tile' onclick='goPost()'><div class='ico'>➕</div><b>Post Vacancy</b><small>5 iCoin</small></div>"+
    "<div class='tile' onclick='goPost()'><div class='ico'>➕</div><b>Post Errand</b><small>5 iCoin</small></div>"+
    "<div class='tile' onclick='goOffice()'><div class='ico'>📖</div><b>My Bookings</b><small>Your jobs</small></div>"+
  "</div></div>"+

  // FOLDER 2 - TRADE
  "<div class='folder'><div class='folder-title' onclick='toggleFolder(\"f-trade\")'>📁 TRADE <span>Tap to Open ▼</span></div>"+
  "<div id='f-trade' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>🛒</div><b>Marketplace</b><small>Buy & Sell</small></div>"+
    "<div class='tile' onclick='goProperty()'><div class='ico'>🏠</div><b>Property</b><small>Flats / Land</small></div>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>📱</div><b>Sell Item</b><small>2 iCoin</small></div>"+
    "<div class='tile' onclick='goProperty()'><div class='ico'>🏘️</div><b>List Property</b><small>5 iCoin</small></div>"+
  "</div></div>"+

  // FOLDER 3 - LIVE + HELP
  "<div class='folder'><div class='folder-title' onclick='toggleFolder(\"f-live\")'>📁 LIVE + HELP <span>Tap to Open ▼</span></div>"+
  "<div id='f-live' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='goRooms()'><div class='ico'>🎙️</div><b>Rooms</b><small>Live rooms</small></div>"+
    "<div class='tile' onclick='chioma()'><div class='ico'>💬</div><b>CHIOMA</b><small>Ask anything</small></div>"+
    "<div class='tile' onclick='sos()'><div class='ico'>🚨</div><b>SOS Help</b><small>Emergency</small></div>"+
    "<div class='tile' onclick='goOffice()'><div class='ico'>🛡️</div><b>Verify NIN</b><small>Become Worker</small></div>"+
  "</div></div>"+

  // FOLDER 4 - MONEY
  "<div class='folder'><div class='folder-title' onclick='toggleFolder(\"f-money\")'>📁 MONEY <span>Tap to Open ▼</span></div>"+
  "<div id='f-money' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='goWallet()'><div class='ico'>👛</div><b>Wallet</b><small>"+B+" iCoin</small></div>"+
    "<div class='tile' onclick='goWallet()'><div class='ico'>🪙</div><b>Buy iCoin</b><small>Coin Shop</small></div>"+
  "</div></div>"+

  // FOLDER 5 - ME
  "<div class='folder'><div class='folder-title' onclick='toggleFolder(\"f-me\")'>📁 ME <span>Tap to Open ▼</span></div>"+
  "<div id='f-me' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='goOffice()'><div class='ico'>👤</div><b>My Office</b><small>Profile</small></div>"+
    "<div class='tile' onclick='goCEO()'><div class='ico'>👑</div><b>CEO Dashboard</b><small>Manage</small></div>"+
    "<div class='tile' onclick='goOffice()'><div class='ico'>⚙️</div><b>GM Dashboard</b><small>Manage</small></div>"+
    "<div class='tile' onclick='logout()'><div class='ico'>🚪</div><b>Logout</b><small>Sign out</small></div>"+
  "</div></div>"+

  "<h3>ZIRO Picked For You</h3>"+
  "<div class='card'><b>Ada Okafor - Cleaner</b><br><span class='badge-green'>✓ Verified</span><br><button class='pill white' onclick='goJobs()'>Chat</button><button class='pill gold' onclick='goJobs()'>Book</button></div>"+
  "<div class='card'><b>Musa Bello - Plumber</b><br><span class='badge-green'>✓ Verified</span><br><button class='pill white' onclick='goJobs()'>Chat</button><button class='pill gold' onclick='goJobs()'>Book</button></div>";
};
