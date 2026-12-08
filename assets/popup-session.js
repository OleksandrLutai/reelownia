'use strict';
window.ReelowniaPopupSession=(()=>{
let memory='';const key='reelownia.popup.v1';
function used(){try{return memory||sessionStorage.getItem(key)||(sessionStorage.getItem('reelownia.exit')==='1'?'exit':'')}catch{return memory}}
function claim(kind){if(used())return false;memory=kind;try{sessionStorage.setItem(key,kind);sessionStorage.setItem('reelownia.exit','1')}catch{}return true;}
return {used,claim};
})();
