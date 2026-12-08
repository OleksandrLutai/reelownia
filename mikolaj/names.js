'use strict';
// Suggestions only. A parent always reviews and confirms the spoken form.
window.MikolajNames = (() => {
 const dictionaries={};
 const valid=(value,language)=>language==='ua'?/^[А-Яа-яІіЇїЄєҐґ]{1,20}$/u.test(value):/^[A-Za-zĄąĆćĘęŁłŃńÓóŚśŹźŻż]{1,20}$/u.test(value);
 const normalize=value=>String(value||'').trim().normalize('NFC');
 async function load(language){if(dictionaries[language])return dictionaries[language];const r=await fetch(language==='ua'?'klychnyi.json':'wolacz.json');if(!r.ok)throw Error('dictionary');const source=await r.json();const dict={};for(const [k,v] of Object.entries(source))if(valid(k,language)&&valid(v,language))dict[k.toLocaleLowerCase(language==='ua'?'uk':'pl')]=v;dictionaries[language]=dict;return dict;}
 function suggest(value,language){const name=normalize(value),lower=name.toLocaleLowerCase(language==='ua'?'uk':'pl'),found=dictionaries[language]?.[lower];if(found)return {value:found,source:'dictionary'};let result=name;
 if(language==='ua'){if(/ія$/i.test(name))result=name.slice(0,-1)+'є';else if(/ко$/i.test(name))result=name.slice(0,-1)+'у';else if(/а$/i.test(name))result=name.slice(0,-1)+'о';else if(/ій$/i.test(name))result=name.slice(0,-1)+'ю';}
 else {if(/(sia|zia|nia|cia|dzia)$/i.test(name))result=name.slice(0,-1)+'u';else if(/a$/i.test(name))result=name.slice(0,-1)+'o';else if(/ek$/i.test(name))result=name.slice(0,-2)+'ku';else if(/ś$/i.test(name))result=name.slice(0,-1)+'siu';else if(/sz$/i.test(name))result=name+'u';}
 return {value:result,source:result===name?'manual':'rule'};}
 return {load,suggest,valid,normalize};
})();
