// ==UserScript==
// @name Witcher NI
// @namespace https://margotools.eu
// @version 1.0.0
// @author Doiua
// @description Mroczny motyw interfejsu Margonem NI.
// @icon https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@6a241ce288748f046245c50ee5dc5b58ebb0583e/Witcher-NI/assets/logo.png
// @match https://*.margonem.pl/*
// @exclude https://margonem.pl/*
// @exclude https://www.margonem.pl/*
// @exclude https://forum.margonem.pl/*
// @exclude https://pomoc.margonem.pl/*
// @updateURL https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Witcher-NI/install/witcher-ni.user.js
// @downloadURL https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Witcher-NI/install/witcher-ni.user.js
// @grant none
// @sandbox raw
// @run-at document-end
// @noframes
// ==/UserScript==

(async()=>{const o="motywy-ni-witcher-ni";const c="witcher-ni.release.v1";const i="https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@";const d={"schema":1,"assetRef":"6a241ce288748f046245c50ee5dc5b58ebb0583e","version":"0.1.0","build":"b265752b7f782ff5","cssSHA256":"5064873b067af3bc66984a84ab59c7cebb627c320907563c9080a33f97899922"};if(document.getElementById(o))return;const t=document.createElement("link");t.id=o;t.rel="stylesheet";t.crossOrigin="anonymous";document.head.append(t);const s=[];try{const e=await fetch(i+"main/Witcher-NI/release.json",{cache:"no-store",signal:AbortSignal.timeout(6e3)});if(e.ok)s.push(await e.json())}catch{}try{s.push(JSON.parse(localStorage.getItem(c)))}catch{}s.push(d);const r=new Set;for(const e of s){if(e?.schema!==1||!/^[a-f0-9]{40}$/.test(e.assetRef)||!/^\d+\.\d+\.\d+$/.test(e.version)||!/^[a-f0-9]{16}$/.test(e.build)||!/^[a-f0-9]{64}$/.test(e.cssSHA256))continue;const l=e.assetRef+":"+e.cssSHA256;if(r.has(l))continue;r.add(l);t.integrity="sha256-"+btoa(String.fromCharCode(...e.cssSHA256.match(/../g).map(n=>parseInt(n,16))));const h=await new Promise(n=>{const m=setTimeout(()=>a(false),12e3);function a(f){clearTimeout(m);t.onload=t.onerror=null;if(!f)t.removeAttribute("href");n(f)}t.onload=()=>a(true);t.onerror=()=>a(false);t.href=i+e.assetRef+"/Witcher-NI/css/witcher-ni.css"});if(!h)continue;t.dataset.themeVersion=e.version;t.dataset.themeBuild=e.build;try{localStorage.setItem(c,JSON.stringify(e))}catch{}return}t.remove();console.warn("Witcher NI: nie załadowano motywu.")})();
