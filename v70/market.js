function goMarket() {
  wipe();
  if (!CEO.market) CEO.market = [];
  var h = "";
  for (var i = 0; i < CEO.market.length; i++) {
    var m = CEO.market[i];
    var btn = "";
    if (m.status == "For Sale") {
      btn = "<button class='pill gold' onclick='buyMarket(" + i + ")'>Buy - " + m.price + " Naira</button>";
    } else {
      btn = "<button class='pill'>Sold to " + m.owner + "</button>";
    }
    h += "<div class='card'><b>" + m.title + "</b><br>" + m.cat + " - " + m.area + "<br>Price: " + m.price + " Naira<br>Seller: " + m.owner + " - " + m.status + "<br><br>" + btn + " <button class='pill dark' onclick='goChat()'>Chat Seller</button></div>";
  }
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Marketplace</h2><p>Buy and sell anything in Abuja. No Escrow - Pay seller directly.</p>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='goPostMarket()'>Sell Item - 2 iCoin</button>" +
    (h || "<p>No items yet. Be first to sell.</p>");
}

function goPostMarket() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goMarket()'>Back</button><h2>Sell Item - 2 iCoin</h2><p>Balance: " + B + "</p>" +
    "<input id='mt' class='inp' placeholder='Item - e.g. iPhone 12 - Neatly Used'>" +
    "<select id='mc' class='inp'><option>Phone</option><option>Fashion</option><option>Home</option><option>Electronics</option><option>Car</option><option>Other</option></select>" +
    "<select id='ma' class='inp'><option>Wuse 2</option><option>Garki</option><option>Maitama</option><option>Kubwa</option><option>Lugbe</option><option>Gwarinpa</option></select>" +
    "<input id='mp' class='inp' placeholder='Price - numbers only, e.g. 150000' inputmode='numeric'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='postMarket()'>Post Item - Deduct 2 iCoin</button>" +
    "<p style='font-size:12px;text-align:center'>Do NOT type comma or Naira sign. Just numbers.</p>";
}

function postMarket() {
  var t = document.getElementById("mt").value.trim();
  var c = document.getElementById("mc").value;
  var a = document.getElementById("ma").value;
  var pr = document.getElementById("mp").value.replace(/[^0-9]/g, "");
  if (t.length < 3) { toast("Type item name"); return; }
  if (!pr || pr == "0") { toast("Enter price - numbers only"); return; }
  if (B < 2) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 2;
  if (!CEO.market) CEO.market = [];
  CEO.market.unshift({ title: t, cat: c, area: a, price: pr, owner: USER.name, status: "For Sale" });
  saveCEO();
  bal();
  toast("Item Posted! -2 iCoin");
  goMarket();
}

function buyMarket(i) {
  var m = CEO.market[i];
  if (m.owner == USER.name) { toast("This is your item"); return; }
  openModal("Buy " + m.title + " - Type YES", "Type YES to confirm", function(v) {
    if (!v || v.toUpperCase() != "YES") { toast("Cancelled"); return; }
    m.owner = USER.name;
    m.status = "Sold";
    saveCEO();
    toast("You bought it! Check CEO Dashboard");
    goMarket();
  });
}

// Show Marketplace inside CEO Dashboard
var _oldCEO2 = goCEO;
goCEO = function() {
  _oldCEO2();
  if (!CEO.market) CEO.market = [];
  var mh = "<h3>All Marketplace - " + CEO.market.length + "</h3>";
  for (var i = 0; i < CEO.market.length; i++) {
    var m = CEO.market[i];
    mh += "<div class='card'><b>" + m.title + " - " + m.price + " Naira</b><br>" + m.cat + " - " + m.area + "<br>Seller: " + m.owner + " - " + m.status + "</div>";
  }
  if (CEO.market.length == 0) mh += "<p>No items yet.</p>";
  document.getElementById("app").innerHTML += mh;
};
