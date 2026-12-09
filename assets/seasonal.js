'use strict';
(()=>{
const config=window.MIKOLAJ_CONFIG||{},dialog=document.getElementById('seasonal-dialog'),links=[...document.querySelectorAll('[data-seasonal-link]')];
const end=Date.parse(config.salesEnd),price=Number(config.pricePLN);let timer,expiryTimer,previousOverflow='';
const active=()=>Number.isFinite(end)&&Date.now()<=end;
function close(){if(dialog?.open)dialog.close();}
function refresh(){const open=active();links.forEach(link=>link.hidden=!open);if(!open){clearTimeout(timer);close();}clearTimeout(expiryTimer);if(open)expiryTimer=setTimeout(refresh,Math.min(end-Date.now()+1,2147483647));return open;}
if(!refresh()||!dialog||!Number.isFinite(price)||price<=0)return;
dialog.querySelector('[data-campaign-price]').textContent=price.toLocaleString('pl-PL')+' zł';
dialog.querySelector('[data-campaign-cta]').textContent='Zamów dla dziecka — '+price.toLocaleString('pl-PL')+' zł';
dialog.querySelector('[data-campaign-deadline]').textContent='Zamówienia do '+new Intl.DateTimeFormat('pl-PL',{day:'2-digit',month:'2-digit',timeZone:'Europe/Warsaw'}).format(new Date(end))+' · film na maila';
try{if(config.demoVideo){const url=new URL(config.demoVideo,new URL('/mikolaj/',location.origin));if(url.origin===location.origin){const video=document.getElementById('seasonal-video');video.dataset.src=url.href;video.poster='/mikolaj/video/Wiktoria_PL.webp';video.hidden=false;video.muted=true;document.getElementById('seasonal-picture').hidden=true;document.getElementById('seasonal-example').hidden=false;video.addEventListener('error',()=>{video.hidden=true;document.getElementById('seasonal-picture').hidden=false;document.getElementById('seasonal-example').hidden=true;});}}}catch{}
dialog.querySelector('.seasonal-close').addEventListener('click',close);
dialog.addEventListener('click',event=>{const r=dialog.getBoundingClientRect();if(event.target===dialog&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))close();});
dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;dialog.querySelector('video')?.pause();});
function show(){if(!refresh()||window.ReelowniaPopupSession?.used())return;if(document.hidden||document.querySelector('dialog[open]')){timer=setTimeout(show,1000);return}if(!window.ReelowniaPopupSession?.claim('mikolaj'))return;previousOverflow=document.body.style.overflow;dialog.showModal();document.body.style.overflow='hidden';const video=dialog.querySelector('video:not([hidden])');if(video){if(!video.src)video.src=video.dataset.src;video.play().catch(()=>{});}}
if(document.readyState==='complete')timer=setTimeout(show,3000);
else window.addEventListener('load',()=>{timer=setTimeout(show,3000);},{once:true});
window.addEventListener('pagehide',()=>{clearTimeout(timer);clearTimeout(expiryTimer)});
})();
