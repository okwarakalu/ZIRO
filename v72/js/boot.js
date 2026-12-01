// OKOVERSE v72 - BOOT - Loads Manager FIRST
// ORDER FIX: Manager MUST load before any folder opens.
// If boot loads last, folders break.

window.OK = window.OK || {};
window.OK.modules = window.OK.modules || {};
window.OK.blocked = [];

// Boot - Check Manager, Check Login, Render Home
document.addEventListener('DOMContentLoaded', ()=>{
  console.log('OKOVERSE v72 Booted - Manager Active');
  // Manager Check
  if(!window.OK.getHTML){
    console.log('Manager not loaded - check script order in index.html');
    return;
  }
  // Render Home Feed
  setTimeout(()=>{
    if(window.OK.renderFeed) window.OK.renderFeed();
    if(window.OK.renderPicked) window.OK.renderPicked();
  }, 200);
});
