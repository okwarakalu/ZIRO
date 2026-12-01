// OKOVERSE v72 - MONEY
// LOCKED: 1 🪙 = 200 Naira. NOT 50.
// Packs: 50 🪙 = 10,000 | 130 🪙 = 26,000 | 450 🪙 = 90,000 | 1150 🪙 = 230,000
// Payment: Paystack / Flutterwave / Card / Transfer / USSD

window.OK.register('money', {
  wallet: function(){
    return '<div class="section"><h3>💰 My Wallet</h3><p style="font-size:28px;font-weight:900;color:#0B3D2E">'+OK_STATE.balance+' 🪙</p><p>= '+(OK_STATE.balance*200).toLocaleString()+' Naira • 1 🪙 = 200 Naira</p>'
    +'<button class="btn" onclick="openFolder(\'coinshop\')">Buy 🪙 - Top Up</button>'
    +'<button class="btn" style="background:#FFC107;color:#111" onclick="showToast(\'Withdraw - Contact Finance Dept\')">Withdraw</button></div>'
    +'<div class="section"><h3>Transactions</h3>'+ (OK_STATE.feed.slice(0,5).map(f=>'<div class="liveItem">'+f.text+'<br><small>'+f.time+'</small></div>').join('') || '<p>No transactions yet.</p>') +'</div>';
  },
  coinshop: function(){
    let packs = window.OK_CONFIG.coinPacks.map(p=>'<div class="card"><div style="flex:1"><b>'+p.name+'</b><br><small>'+p.coins+' 🪙</small></div><div style="text-align:right"><b>'+p.naira.toLocaleString()+' Naira</b><br><button class="btn" style="width:auto;padding:8px 14px;margin-top:6px" onclick="buyCoins('+p.coins+','+p.naira+')">Buy '+p.coins+' 🪙</button></div></div>').join('');
    return '<div class="section"><h3>🪙 Coin Shop - Standard</h3><p>Top up your platform wallet. <b>1 🪙 = 200 Naira</b></p></div>'+packs
    +'<div class="section"><h3>Pay With</h3><p>Paystack / Flutterwave / Card / Transfer / USSD</p><input class="field" id="coinEmail" placeholder="Enter Email for receipt"><p style="font-size:12px;color:#666">Direct Pay. Employer pays Worker directly.</p></div>';
  }
});

function buyCoins(coins, naira){
  let email=document.getElementById('coinEmail');
  if(email && email.value && !email.value.includes('@')) return showToast('Enter valid email');
  // Demo: In live, this opens Paystack / Flutterwave. For now, credit after confirm.
  if(confirm('Buy '+coins+' 🪙 for '+naira.toLocaleString()+' Naira? (Demo - Paystack opens in live)')){
    addCoins(coins, 'Coin Shop: Bought '+coins+' 🪙 for '+naira.toLocaleString()+' Naira');
    showToast(coins+' 🪙 added to your wallet');
    openFolder('wallet');
  }
}
