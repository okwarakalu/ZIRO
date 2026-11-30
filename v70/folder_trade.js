// ZIRO V8 - FOLDERS WORK PART 3 - MARKET + PROPERTY + ROOMS IN FOLDERS
function toggleFolder3(id){
  var el=document.getElementById(id);
  if(!el) return;
  el.style.display=(el.style.display=="none"||!el.style.display)?"grid":"none";
}

// --- MARKET IN FOLDERS ---
var _oldMarket = goMarket;
goMarket = function(){
  wipe();
  var list = (typeof CEO!=="undefined"&&CEO.market)?CEO.market:[];
  // CLEAN - remove phone as price
  list = list.filter(function(m){var p=String(m.price||"").replace(/[^0-9]/g,"");return p.length>=3&&p.length<=8});
  var html="<button class='pill white' onclick='goHome()'>← Back Home</button><h2>Marketplace - Buy & Sell</h2><p>Nationwide • Verified Sellers</p>"+
  "<div class='search'>🔍 <input placeholder='Search market...'></div>"+
  // FOLDER 1 - SHOP
  "<div class='folder'><div class='folder-title' onclick='toggleFolder3(\"m-shop\")'>📁 SHOP <span>Tap ▼</span></div><div id='m-shop' class='grid2'>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>📱</div><b>Phones</b><small>All phones</small></div>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>🛋️</div><b>Home</b><small>Furniture</small></div>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>👗</div><b>Fashion</b><small>Clothes / Shoes</small></div>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>🚗</div><b>Vehicles</b><small>Cars / Bikes</small></div>"+
  "</div></div>"+
  // FOLDER 2 - SELL
  "<div class='folder'><div class='folder-title' onclick='toggleFolder3(\"m-sell\")'>📁 SELL <span>Tap ▼</span></div><div id='m-sell' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='postMarket()'><div class='ico'>➕</div><b>Sell Item</b><small>2 iCoin</small></div>"+
    "<div class='tile' onclick='goMarket()'><div class='ico'>📦</div><b>My Listings</b><small>Your items</small></div>"+
  "</div></div>"+
  "<h3>Market Items ("+list.length+")</h3>";
  if(list.length==0) html+="<div class='card'>No items yet. Be first to sell.</div>";
  list.forEach(function(m){
    html+="<div class='card'><b>"+m.title+"</b><br><small>"+m.cat+" • "+m.area+" • Seller: "+m.owner+"</small><br><b style='color:#0A3D2A'>₦"+Number(m.price).toLocaleString()+"</b><br><button class='pill white' onclick='goJobs()'>Chat Seller</button><button class='pill gold' onclick='toast(\"Buy request sent\")'>Buy Now</button></div>";
  });
  document.getElementById("app").innerHTML=html;
};

// --- PROPERTY IN FOLDERS ---
var _oldProp = goProperty;
goProperty = function(){
  wipe();
  var list = (typeof CEO!=="undefined"&&CEO.props)?CEO.props:[];
  var html="<button class='pill white' onclick='goHome()'>← Back Home</button><h2>Property - Flats / Land / Shops</h2><p>Nationwide • Verified Owners</p>"+
  "<div class='search'>🔍 <input placeholder='Search property - Lagos, Kano, Abuja...'></div>"+
  "<div class='folder'><div class='folder-title' onclick='toggleFolder3(\"p-type\")'>📁 PROPERTY TYPE <span>Tap ▼</span></div><div id='p-type' class='grid2'>"+
    "<div class='tile' onclick='goProperty()'><div class='ico'>🏠</div><b>Flats</b><small>1-3 Bed</small></div>"+
    "<div class='tile' onclick='goProperty()'><div class='ico'>🏘️</div><b>Houses</b><small>Full houses</small></div>"+
    "<div class='tile' onclick='goProperty()'><div class='ico'>📍</div><b>Land</b><small>Plots</small></div>"+
    "<div class='tile' onclick='goProperty()'><div class='ico'>🏪</div><b>Shops</b><small>Commercial</small></div>"+
  "</div></div>"+
  "<div class='folder'><div class='folder-title' onclick='toggleFolder3(\"p-sell\")'>📁 LIST PROPERTY <span>Tap ▼</span></div><div id='p-sell' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='postProperty()'><div class='ico'>➕</div><b>List Property</b><small>5 iCoin</small></div>"+
    "<div class='tile' onclick='goProperty()'><div class='ico'>📋</div><b>My Properties</b><small>Your listings</small></div>"+
  "</div></div>"+
  "<h3>Properties ("+list.length+")</h3>";
  if(list.length==0) html+="<div class='card'>No properties yet.</div>";
  list.forEach(function(p){
    html+="<div class='card'><b>"+p.title+"</b><br><small>"+p.type+" • "+p.area+" • Owner: "+p.owner+"</small><br><b style='color:#0A3D2A'>₦"+Number(p.price).toLocaleString()+"</b><br><button class='pill white' onclick='goJobs()'>Chat Owner</button><button class='pill gold' onclick='toast(\"Viewing requested\")'>Book Viewing</button></div>";
  });
  document.getElementById("app").innerHTML=html;
};

// --- ROOMS IN FOLDERS ---
var _oldRooms = goRooms;
goRooms = function(){
  wipe();
  var list = (typeof CEO!=="undefined"&&CEO.rooms)?CEO.rooms:[];
  var html="<button class='pill white' onclick='goHome()'>← Back Home</button><h2>Rooms - Live</h2><p>Learn • Meet • Ask</p>"+
  "<div class='folder'><div class='folder-title' onclick='toggleFolder3(\"r-live\")'>📁 LIVE ROOMS <span>Tap ▼</span></div><div id='r-live' class='grid2'>"+
    "<div class='tile' onclick='goRooms()'><div class='ico'>🎙️</div><b>All Live</b><small>Now live</small></div>"+
    "<div class='tile' onclick='goRooms()'><div class='ico'>📚</div><b>Training</b><small>Learn skills</small></div>"+
    "<div class='tile' onclick='goRooms()'><div class='ico'>🤝</div><b>Meetup</b><small>Workers meet</small></div>"+
    "<div class='tile' onclick='goRooms()'><div class='ico'>❓</div><b>Q&A</b><small>Ask CHIOMA</small></div>"+
  "</div></div>"+
  "<div class='folder'><div class='folder-title' onclick='toggleFolder3(\"r-host\")'>📁 HOST <span>Tap ▼</span></div><div id='r-host' class='grid2' style='display:none'>"+
    "<div class='tile' onclick='createRoom()'><div class='ico'>➕</div><b>Create Room</b><small>Host live</small></div>"+
    "<div class='tile' onclick='goRooms()'><div class='ico'>📋</div><b>My Rooms</b><small>Your rooms</small></div>"+
  "</div></div>"+
  "<h3>Live Now ("+list.length+")</h3>";
  if(list.length==0) html+="<div class='card'>No live rooms. Create one.</div>";
  list.forEach(function(r){
    html+="<div class='card'><b>"+r.title+"</b><br><small>Host: "+r.host+" • "+r.live+" listening • "+r.st+"</small><br><button class='pill green' onclick='toast(\"Joined room\")'>Join Live</button></div>";
  });
  document.getElementById("app").innerHTML=html;
};
