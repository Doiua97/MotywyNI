// ==UserScript==
// @name         Dark Arcane
// @namespace    Doiua/MotywyNI/Dark-Arcane
// @version      0.3.3
// @description  Dark Arcane motyw NI
// @author       Doiua
// @match        https://*.margonem.pl/*
// @exclude      https://www.margonem.pl/*
// @exclude      https://forum.margonem.pl/*
// @exclude      https://pomoc.margonem.pl/*
// @exclude      https://panel.margonem.pl/*
// @updateURL    https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Dark-Arcane/install/dark-arcane.user.js
// @downloadURL  https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Dark-Arcane/install/dark-arcane.user.js
// @grant        none
// @sandbox      raw
// @run-at       document-end
// @noframes
// ==/UserScript==

var h={schema:1,version:"0.3.3",assetRef:"b9ce540bce206bb0c700b7ad92a6cda017ce5adc",build:"17aa00b8027fdad3",cssSHA256:"d58019fbf7888989265f46782c9ee47657e71a08e29131c7ea4c104cd7f07fa4"};(async()=>{const i=/^([a-z0-9-]+)\.margonem\.pl$/i.exec(location.hostname);if(!i||/^(www|forum|pomoc|panel|account|static|api)$/i.test(i[1]))return;const c=document.documentElement,d="margonem-theme-dark-arcane",l="dark-arcane.release.v1",g="https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@",m=t=>g+t+"/Dark-Arcane/",f=h,u=f.version.split(".").map(Number),y="css/dark-arcane.css";if(c.dataset.daLoading||c.classList.contains("dark-arcane"))return;c.dataset.daLoading="1";function b(t){if(t?.schema!==1||!/^[a-f0-9]{40}$/.test(t.assetRef)||!/^\d+\.\d+\.\d+$/.test(t.version)||!/^[a-f0-9]{16}$/.test(t.build)||!/^[a-f0-9]{64}$/.test(t.cssSHA256))return!1;const e=t.version.split(".").map(Number),o=e.findIndex((a,n)=>a!==u[n]);return o===-1||e[o]>u[o]}async function p(t){const e=document.createElement("link"),o=t.cssSHA256.match(/../g).map(n=>parseInt(n,16));e.rel="stylesheet",e.media="not all",e.crossOrigin="anonymous",e.integrity="sha256-"+btoa(String.fromCharCode(...o)),e.href=m(t.assetRef)+y;let a;try{await new Promise((n,r)=>{const s=()=>r(new Error("Nie wczytano arkusza Dark Arcane."));a=setTimeout(s,1e4),e.onload=n,e.onerror=s,document.head.append(e)})}catch(n){throw e.remove(),n}finally{clearTimeout(a),e.onload=e.onerror=null}for(const[n,r]of[["--da-gold-icon","goldIconNormal.png"],["--da-credits-icon","draconiteIconNormal.gif"]]){const s=new URL("/img/"+r+"?v=9ba6b5fe1722a",location.origin);c.style.setProperty(n,'url("'+s.href+'")')}document.getElementById(d)?.remove(),e.id=d,e.dataset.themeVersion=t.version,e.dataset.themeBuild=t.build,c.classList.add("dark-arcane"),e.removeAttribute("media")}try{let t;try{const a=await fetch(m("main")+"release.json",{cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(6e3)});a.ok&&(t=await a.json())}catch{}let e;try{e=JSON.parse(localStorage.getItem(l))}catch{}const o=new Set;for(const a of[t,e,f]){if(!b(a))continue;const n=a.assetRef+":"+a.cssSHA256;if(!o.has(n)){o.add(n);try{await p(a)}catch{continue}try{localStorage.setItem(l,JSON.stringify(a))}catch{}return}}console.warn("Dark Arcane: nie za\u0142adowano motywu.")}finally{delete c.dataset.daLoading}})();
