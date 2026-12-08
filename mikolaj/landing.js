'use strict';
(()=>{const ua=window.MikolajI18n?.ua===true,price=window.MIKOLAJ_CONFIG?.pricePLN;document.querySelectorAll('[data-order-cta]').forEach(a=>{a.textContent=(ua?'Замовити відео':'Zamów wideo')+(Number.isFinite(price)?' — '+price.toLocaleString(ua?'uk-UA':'pl-PL')+' zł':'');});})();
