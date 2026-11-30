function goProperty() {
  wipe();
  var h = "";
  for (var i = 0; i < CEO.props.length; i++) {
    var p = CEO.props[i];
    var btn = "";
    if (p.status == "For Sale") {
      btn = "<button class='pill gold' onclick='buyProperty(" + i + ")'>Buy - " + p.price + " Naira</button>";
    } else if (p.status == "Sold" && p.owner == USER.name) {
      btn = "<button class='pill dark' onclick='resellProperty(" + i + ")'>Resell This Property</button>";
    } else {
      btn = "<button class='pill'>Sold to " + p.owner + "</button>";
    }
    h += "<div class='card'><b>" + p.title + "</b><br>" + p.area + " - " + p.type + "<br>Price: " + p.price + " Naira<br>Owner: " + p.owner + " - Status: " + p.status + "<br><br>" + btn + " <button class='pill dark' onclick='goChat()'>Chat Seller</button></div>";
  }
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Property Resell</h2><p>Buy property, resell for profit. No Escrow - Pay seller directly.</p>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='goPostProperty()'>Post Property - 10 iCoin</button>" +
    (h || "<p>No properties yet. Be first to post.</p>");
}

function goPostProperty() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goProperty()'>Back</button><h2>Post Property - 10 iCoin</h2><p>Balance: " + B + "</p>" +
    "<input id='pt' class='inp' placeholder='Title - e.g. 3-Bed Flat Wuse 2'>" +
    "<select id='pty' class='inp'><option>Flat</option><option>House</option><option>Land</option><option>Shop</option><option>Office</option></select>" +
    "<select id='pa' class='inp'><option>Wuse 2</option><option>Garki</option><option>Maitama</option><option>Kubwa</option><option>Lugbe</option><option>Gwarinpa</option></select>" +
    "<input id='pp' class='inp' placeholder='Price in Naira'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='postProperty()'>Post Property - Deduct 10 iCoin</button>";
}

function postProperty() {
  var t = document.getElementById("pt").value.trim();
  var ty = document.getElementById("pty").value;
  var a = document.getElementById("pa").value;
  var pr = document.getElementById("pp").value.trim();
  if (t.length < 3) { toast("Type property title"); return; }
  if (!pr || isNaN(pr)) { toast("Enter price"); return; }
  if (B < 10) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 10;
  if (!CEO.props) CEO.props = [];
  CEO.props.unshift({ title: t, type: ty, area: a, price: pr, owner: USER.name, status: "For Sale" });
  saveCEO();
  bal();
  toast("Property Posted! -10 iCoin");
  goProperty();
}

function buyProperty(i) {
  var p = CEO.props[i];
  if (p.owner == USER.name) { toast("This is your property"); return; }
  openModal("Buy " + p.title + " - Type YES", "Type YES to confirm", function(v) {
    if (!v || v.toUpperCase() != "YES") { toast("Cancelled"); return; }
    p.owner = USER.name;
    p.status = "Sold";
    saveCEO();
    toast("You bought it! Now you can Resell");
    goProperty();
  });
}

function resellProperty(i) {
  var p = CEO.props[i];
  openModal("Resell Price - New Price", "New price in Naira", function(v) {
    if (!v || isNaN(v)) { toast("Enter price"); return; }
    p.price = v;
    p.status = "For Sale";
    saveCEO();
    toast("Property listed for Resell!");
    goProperty();
  });
      }
