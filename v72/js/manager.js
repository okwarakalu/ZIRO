// OKOVERSE v72 - MANAGER
// Loads modules, isolates failure. If work.js fails, wallet.js still works.
window.OK = window.OK || { modules: {}, errors: [], version: "v72" };

window.OK.register = function(name, htmlMap){
  try{
    window.OK.modules[name] = htmlMap;
    console.log("OKOVERSE Manager: Loaded", name);
  }catch(e){
    window.OK.errors.push(name + ": " + e.message);
    console.warn("OKOVERSE Manager: Failed", name, e);
  }
};

window.OK.getHTML = function(p){
  for(let k in window.OK.modules){
    if(window.OK.modules[k][p]) return window.OK.modules[k][p]();
  }
  return '<div style="background:#fff;padding:14px;border-radius:12px"><h3>Opening '+p+'...</h3><p>Module loading. If this stays, check Manager.</p></div>';
};

window.OK.status = function(){
  return "Loaded: " + Object.keys(window.OK.modules).join(", ") + " | Errors: " + (window.OK.errors.length || "None");
};

// Helper: State dropdown - Nationwide
window.OK.stateSelect = function(id){
  return '<select id="'+id+'" class="field">' + window.OK_CONFIG.states.map(s=>'<option>'+s+'</option>').join('') + '</select>';
};

// Helper: Format coin - NEVER words, always 🪙 + number
window.OK.coin = function(n){ return n + ' 🪙'; };
window.OK.naira = function(n){ return Number(n).toLocaleString('en-NG') + ' Naira'; };
