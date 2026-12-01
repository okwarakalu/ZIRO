// OKOVERSE v72 - TRADE
// RULES: Sell Item - 2 🪙, List Property - 10 🪙
 // Marketplace = NATIONWIDE, not just Abuja. User types item + Nationwide location + Price.
// Property: "Pay seller directly" - NO "No Escrow" text.

let OK_ITEMS = JSON.parse(localStorage.getItem('OK_ITEMS_V72') || '[{"item":"iPhone 12","cat":"Phone","loc":"Lagos","price":250000,"seller":"Fatima"}]');
let OK_PROPS = JSON.parse(localStorage.getItem('OK_PROPS_V72') || '[{"title":"2-Bed Flat","type":"Flat","loc":"Wuse 2, Abuja","price":1500000,"seller":"Ada"}]');
function saveItems(){ localStorage.setItem('OK_ITEMS_V72', JSON.stringify(OK_ITEMS)); }
function saveProps(){ localStorage.setItem('OK_PROPS_V72', JSON.stringify(OK_PROPS)); }

window.OK.register('trade', {
  shop: function(){ return window.OK.modules['trade']['market'](); },
  market: function(){
    let rows = OK_ITEMS.map((it,i)=>'<div class="card"><div style="flex:1"><b>'+it.item+'</b><br><small>'+it.cat+' • '+it.loc+' • Seller '+it.seller+'</small><br><b>'+it.price.toLocaleString()+' Naira</b></div><div><button class="btn" style="width:auto;padding:8px 12px" onclick="buyItem('+i+')">Buy</button><button class="btn" style="width:auto;padding:8px 12px;margin-top:6px" onclick="openChat(\''+it.seller+'\')">Chat</button></div></div>').join('');
    return '<div class="section"><h3>Marketplace - Nationwide Nigeria</h3><p>Buy and sell anything. 36 States + FCT.</p></div>'+rows+'<button class="btn" onclick="openFolder(\'sell\')">Sell Item - 2 🪙</button>';
  },
  property: function(){
    let rows = OK_PROPS.map((p,i)=>'<div class="card"><div style="flex:1"><b>'+p.title+'</b><br><small>'+p.type+' • '+p.loc+' • Seller '+p.seller+'</small><br><b>'+p.price.toLocaleString()+' Naira</b></div><div><button class="btn" style="width:auto;padding:8px 12px" onclick="buyProp('+i+')">Buy</button><button class="btn" style="width:auto;padding:8px 12px;margin-top:6px" onclick="openChat(\''+p.seller+'\')">Chat</button></div></div>').join('');
    return '<div class="section"><h3>Property</h3><p>Buy property, resell for profit. Pay seller directly.</p></div>'+rows+'<button class="btn" onclick="openFolder(\'listprop\')">List Property - 10 🪙</button>';
  },
  sell: function(){
    return '<div class="section"><h3>Sell Item - 2 🪙</h3>'
    +'<input class="field" id="sellItem" placeholder="Item - Type your item - e.g. iPhone 12">'
    +'<select class="field" id="sellCat"><option>Phone</option><option>Fashion</option><option>Home</option><option>Electronics</option><option>Car</option><option>Other</option></select>'
    +'<label style="font-size:12px;font-weight:800">Location - Nationwide</label><select class="field" id="sellState">'+window.OK_CONFIG.states.map(s=>'<option>'+s+'</option>').join('')+'</select>'
    +'<input class="field" id="sellLGA" placeholder="LGA / Area - e.g. Ikeja, Wuse 2">'
    +'<input class="field" id="sellPrice" type="number" placeholder="Price - Numbers only - Do NOT type comma or Naira sign">'
    +'<button class="btn" onclick="submitSell()">Post - Deduct 2 🪙 Now</button>'
    +'<p style="font-size:12px;color:#666;margin-top:8px">Post goes to Dept + GM + CEO for review and approval.</p></div>';
  },
  listprop: function(){
    return '<div class="section"><h3>List Property - 10 🪙</h3>'
    +'<input class="field" id="propTitle" placeholder="Title - e.g. 2-Bed Flat">'
    +'<select class="field" id="propType"><option>Flat</option><option>House</option><option>Land</option><option>Shop</option><option>Office</option></select>'
    +'<label style="font-size:12px;font-weight:800">Location - Nationwide</label><select class="field" id="propState">'+window.OK_CONFIG.states.map(s=>'<option>'+s+'</option>').join('')+'</select>'
    +'<input class="field" id="propLGA" placeholder="LGA / Area">'
    +'<input class="field" id="propPrice" type="number" placeholder="Price - Numbers only">'
    +'<button class="btn" onclick="submitProp()">Post - Deduct 10 🪙 Now</button></div>';
  }
});

function buyItem(i){ showToast('Contact seller '+OK_ITEMS[i].seller+' - Pay seller directly'); openChat(OK_ITEMS[i].seller); }
function buyProp(i){ showToast('Contact seller '+OK_PROPS[i].seller+' - Pay seller directly'); openChat(OK_PROPS[i].seller); }

function submitSell(){
  let item=document.getElementById('sellItem').value.trim();
  let cat=document.getElementById('sellCat').value;
  let st=document.getElementById('sellState').value;
  let lga=document.getElementById('sellLGA').value.trim();
  let price=document.getElementById('sellPrice').value || '0';
  if(!item) return showToast('Type your item');
  if(!deduct(2,'Sell Item: '+item)) return;
  let loc=(lga?lga+', ':'')+st;
  OK_ITEMS.unshift({item:item, cat:cat, loc:loc, price:Number(price), seller:OK_STATE.name});
  saveItems();
  OK_STATE.posts.push('Item: '+item+' - '+loc+' - '+price+' Naira - Sent to Dept + GM + CEO');
  saveState();
  addNotif('Item posted: '+item+' - Sent for review');
  showToast('Item Posted - 2 🪙 deducted');
  openFolder('market');
}
function submitProp(){
  let t=document.getElementById('propTitle').value.trim();
  let type=document.getElementById('propType').value;
  let st=document.getElementById('propState').value;
  let lga=document.getElementById('propLGA').value.trim();
  let price=document.getElementById('propPrice').value || '0';
  if(!t) return showToast('Enter Title');
  if(!deduct(10,'List Property: '+t)) return;
  let loc=(lga?lga+', ':'')+st;
  OK_PROPS.unshift({title:t, type:type, loc:loc, price:Number(price), seller:OK_STATE.name});
  saveProps();
  OK_STATE.posts.push('Property: '+t+' - '+loc+' - '+price+' - Sent to Dept + GM + CEO');
  saveState();
  addNotif('Property posted: '+t+' - Sent for review');
  showToast('Property Posted - 10 🪙 deducted');
  openFolder('property');
}
