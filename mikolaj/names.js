'use strict';
// Suggestions only. A parent always reviews and confirms the spoken form.
window.MikolajNames = (() => {
 const dictionaries={},stresses={};
 const valid=(value,language)=>language==='ua'?(String(value).length<=20&&/^[А-Яа-яІіЇїЄєҐґ]+(?:['’ʼ][А-Яа-яІіЇїЄєҐґ]+)?$/u.test(value)):/^[A-Za-zĄąĆćĘęŁłŃńÓóŚśŹźŻż]{1,20}$/u.test(value);
 const normalize=value=>String(value||'').trim().normalize('NFC');
 const validStress=(marked,plain)=>typeof marked==='string'&&marked.replace(/́/g,'')===plain&&(marked.match(/́/g)||[]).length===1&&/[АЕЄИІЇОУЮЯаеєиіїоуюя]́/u.test(marked);
 async function load(language){if(dictionaries[language])return dictionaries[language];const r=await fetch(language==='ua'?'klychnyi.json?v=ua-stress-20261208':'wolacz.json');if(!r.ok)throw Error('dictionary');const source=await r.json();const dict={},marks={};for(const [k,entry] of Object.entries(source)){const value=typeof entry==='string'?entry:entry?.vocative;if(!valid(k,language)||!valid(value,language))continue;dict[k.toLocaleLowerCase(language==='ua'?'uk':'pl')]=value;if(language==='ua'&&validStress(entry?.stressed,value))marks[value]=entry.stressed;}dictionaries[language]=dict;stresses[language]=marks;return dict;}
 function stressedVocative(value,language){return language==='ua'?stresses.ua?.[normalize(value)]||null:null;}
 function suggest(value,language){const name=normalize(value),lower=name.toLocaleLowerCase(language==='ua'?'uk':'pl'),found=dictionaries[language]?.[lower];if(found)return {value:found,stressed:stressedVocative(found,language),source:'dictionary'};let result=name;
 if(language==='ua'){if(/ія$/i.test(name))result=name.slice(0,-1)+'є';else if(/ко$/i.test(name))result=name.slice(0,-1)+'у';else if(/а$/i.test(name))result=name.slice(0,-1)+'о';else if(/ій$/i.test(name))result=name.slice(0,-1)+'ю';}
 else {if(/(sia|zia|nia|cia|dzia)$/i.test(name))result=name.slice(0,-1)+'u';else if(/a$/i.test(name))result=name.slice(0,-1)+'o';else if(/ek$/i.test(name))result=name.slice(0,-2)+'ku';else if(/ś$/i.test(name))result=name.slice(0,-1)+'siu';else if(/sz$/i.test(name))result=name+'u';}
 return {value:result,stressed:stressedVocative(result,language),source:result===name?'manual':'rule'};}
 return {load,suggest,valid,normalize,stressedVocative};
})();
