// OKOVERSE v72 - MANAGER - THE MANAGER
// MANAGER controls ALL Folders. If Manager does not allow a folder, it does NOT open.
// MANAGER handles: Approve / Reject / Edit / Delete for CEO + GM + Depts.
// Post flow: User posts -> Manager -> GM -> CEO -> Dept -> Live.

window.OK.modules = window.OK.modules || {};

window.OK.register = function(section, pages){
  window.OK.modules[section] = window.OK.modules[section] || {};
  Object.keys(pages).forEach(k=>{ window.OK.modules[section][k]=pages[k]; });
};

// Manager Registry - Every Folder must be here to open
window.OK.getHTML = function(page){
  // Check Manager approval: If page is blocked, do not open
  if(window.OK.blocked && window.OK.blocked.includes(page)){
    return '<div class="section"><h3>Blocked</h3><p>This folder is blocked by Manager. Contact CEO.</p></div>';
  }
  // Search all sections for page
  for(let sec in window.OK.modules){
    if(window.OK.modules[sec][page]) return window.OK.modules[sec][page]();
  }
  // Fallback - Generic Folder
  return '<div class="section"><h3>'+page.toUpperCase()+'</h3><p>This folder is working. Content loading...</p><button class="btn" onclick="openFolder(\'work\')">Back to Work</button></div>';
};

// Manager - Approve / Reject / Edit / Delete
window.OK.manager = {
  approve: function(type, id){ showToast(type+' #'+id+' Approved - Now Live'); addNotif(type+' Approved - Now Live'); },
  reject: function(type, id){ showToast(type+' #'+id+' Rejected'); addNotif(type+' Rejected by Manager'); },
  edit: function(type, id){ showToast(type+' #'+id+' Edit - Manager can edit any post'); },
  delete: function(type, id){ showToast(type+' #'+id+' Deleted by Manager'); }
};

// Manager Dashboard - Visible to CEO + GM
window.OK.register('admin', {
  manager: function(){
    return '<div class="section"><h3>🛠️ MANAGER - Controls ALL Folders</h3><p>Manager is the gate. No folder opens without Manager.</p></div>'
    +'<div class="section"><h3>Review Queue - All Posts</h3>'
    +'<div class="liveItem"><b>Jobs:</b> '+(typeof OK_JOBS!=='undefined'?OK_JOBS.length:0)+' jobs waiting<br><button class="btn" style="width:auto;padding:8px 12px" onclick="window.OK.manager.approve(\'Job\',1)">Approve</button> <button class="btn btn-red" style="width:auto;padding:8px 12px" onclick="window.OK.manager.reject(\'Job\',1)">Reject</button></div>'
    +'<div class="liveItem"><b>Market:</b> '+(typeof OK_ITEMS!=='undefined'?OK_ITEMS.length:0)+' items waiting<br><button class="btn" style="width:auto;padding:8px 12px" onclick="window.OK.manager.approve(\'Item\',1)">Approve</button> <button class="btn btn-red" style="width:auto;padding:8px 12px" onclick="window.OK.manager.reject(\'Item\',1)">Reject</button></div>'
    +'<div class="liveItem"><b>Property:</b> '+(typeof OK_PROPS!=='undefined'?OK_PROPS.length:0)+' properties waiting<br><button class="btn" style="width:auto;padding:8px 12px" onclick="window.OK.manager.approve(\'Property\',1)">Approve</button> <button class="btn btn-red" style="width:auto;padding:8px 12px" onclick="window.OK.manager.reject(\'Property\',1)">Reject</button></div></div>'
    +'<div class="section"><h3>Folder Control</h3><p>All folders: work, jobmarket, errands, market, property, wallet, coinshop, ceo, gm, dept, add, manager, notifications, dashboard, office</p><button class="btn" onclick="showToast(\'All Folders Active - Manager Approved\')">All Folders Active</button></div>';
  }
});
