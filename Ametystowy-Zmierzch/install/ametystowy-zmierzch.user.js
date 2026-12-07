// ==UserScript==
// @name Ametystowy Zmierzch
// @namespace https://margotools.eu
// @version 1.0.0
// @author Doiua
// @description Ametystowa oprawa głównego widoku Margonem NI.
// @match https://*.margonem.pl/*
// @exclude https://www.margonem.pl/*
// @exclude https://forum.margonem.pl/*
// @exclude https://pomoc.margonem.pl/*
// @updateURL https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Ametystowy-Zmierzch/install/ametystowy-zmierzch.user.js
// @downloadURL https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Ametystowy-Zmierzch/install/ametystowy-zmierzch.user.js
// @grant none
// @sandbox raw
// @run-at document-end
// @noframes
// ==/UserScript==

(async()=>{const i="motywy-ni-ametystowy-zmierzch";if(document.body?.classList.contains("si")||document.getElementById(i))return;const d="https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@";const m="/Ametystowy-Zmierzch/";const f="ametystowy-zmierzch.release.v1";const p={"schema":1,"assetRef":"33da6c396781eb7bd57ee06794be7686090c9c25","version":"0.1.0","build":"5f24bdd0d8233b4c","cssSHA256":"65bc62457ffec0af9c86dacaebc0a461d79b833439ee6d239f0b271ae2e93082","scriptSHA256":"530e68cdb8bce085fbe6b1028093f5085a74b42847cc905735c40ca2e951a8ad"};const t=document.createElement("link");t.id=i;t.rel="stylesheet";t.crossOrigin="anonymous";document.head.append(t);const a=[];try{const e=await fetch(d+"main"+m+"release.json",{cache:"no-store",signal:AbortSignal.timeout(6e3)});if(e.ok)a.push(await e.json())}catch{}try{a.push(JSON.parse(localStorage.getItem(f)))}catch{}a.push(p);const l=/^[a-f0-9]{64}$/;const u=new Set;const h=e=>"sha256-"+btoa(String.fromCharCode(...e.match(/../g).map(c=>parseInt(c,16))));function y(e,c,o){return new Promise(s=>{const n=setTimeout(()=>r(false),12e3);function r(b){clearTimeout(n);e.onload=e.onerror=null;if(!b)o();s(b)}e.onload=()=>r(true);e.onerror=()=>r(false);c()})}for(const e of a){if(e?.schema!==1||!/^[a-f0-9]{40}$/.test(e.assetRef)||!/^\d+\.\d+\.\d+$/.test(e.version)||!/^[a-f0-9]{16}$/.test(e.build)||!l.test(e.cssSHA256)||!l.test(e.scriptSHA256))continue;const c=e.assetRef+":"+e.cssSHA256+":"+e.scriptSHA256;if(u.has(c))continue;u.add(c);const o=d+e.assetRef+m;t.integrity=h(e.cssSHA256);if(!await y(t,()=>{t.href=o+"css/motyw.css"},()=>t.removeAttribute("href")))continue;const s=document.createElement("script");s.src=o+"scripts/hud.js";s.crossOrigin="anonymous";s.integrity=h(e.scriptSHA256);const n=await y(s,()=>document.head.append(s),()=>s.remove());s.remove();if(!n){t.removeAttribute("href");continue}t.dataset.themeVersion=e.version;t.dataset.themeBuild=e.build;try{localStorage.setItem(f,JSON.stringify(e))}catch{}return}t.remove();console.warn("Ametystowy Zmierzch: nie udało się załadować motywu.")})();
