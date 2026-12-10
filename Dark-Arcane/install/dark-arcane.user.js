// ==UserScript==
// @name         Dark Arcane
// @namespace    Doiua/MotywyNI/Dark-Arcane
// @version      0.3.1
// @description  Dark Arcane dla klasycznego Nowego Interfejsu Margonem.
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

var h={schema:1,version:"0.3.1",assetRef:"1147cbf610fa605ba43e6e33f8e65f40a8bb819c",build:"05e66b9ac21851cd",manifestSHA256:"05e66b9ac21851cd4b4a9be72df571aa9659a1ac45e357472a150d9ca893e958",cssSHA256:"0517c097071dc572a0b8fe9a8a5a1bc20bf50dd9f2fbf57cbe80ea09d30cd7d1"};(async()=>{const i=/^([a-z0-9-]+)\.margonem\.pl$/i.exec(location.hostname);if(!i||/^(www|forum|pomoc|panel|account|static|api)$/i.test(i[1]))return;const c=document.documentElement,d="margonem-theme-dark-arcane",l="dark-arcane.release.v1",b="https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@",m=a=>b+a+"/Dark-Arcane/",f=h,u=f.version.split(".").map(Number),g="css/dark-arcane.css";if(c.dataset.daLoading||c.classList.contains("dark-arcane"))return;c.dataset.daLoading="1";function y(a){if(a?.schema!==1||!/^[a-f0-9]{40}$/.test(a.assetRef)||!/^\d+\.\d+\.\d+$/.test(a.version)||!/^[a-f0-9]{16}$/.test(a.build)||!/^[a-f0-9]{64}$/.test(a.cssSHA256))return!1;const e=a.version.split(".").map(Number),o=e.findIndex((t,n)=>t!==u[n]);return o===-1||e[o]>u[o]}async function p(a){const e=document.createElement("link"),o=a.cssSHA256.match(/../g).map(n=>parseInt(n,16));e.rel="stylesheet",e.media="not all",e.crossOrigin="anonymous",e.integrity="sha256-"+btoa(String.fromCharCode(...o)),e.href=m(a.assetRef)+g;let t;try{await new Promise((n,r)=>{const s=()=>r(new Error("Nie wczytano arkusza Dark Arcane."));t=setTimeout(s,1e4),e.onload=n,e.onerror=s,document.head.append(e)})}catch(n){throw e.remove(),n}finally{clearTimeout(t),e.onload=e.onerror=null}for(const[n,r]of[["--da-gold-icon","goldIconNormal.png"],["--da-credits-icon","draconiteIconNormal.gif"]]){const s=new URL("/img/"+r+"?v=9ba6b5fe1722a",location.origin);c.style.setProperty(n,'url("'+s.href+'")')}document.getElementById(d)?.remove(),e.id=d,e.dataset.themeVersion=a.version,e.dataset.themeBuild=a.build,c.classList.add("dark-arcane"),e.removeAttribute("media")}try{let a;try{const t=await fetch(m("main")+"release.json",{cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(6e3)});t.ok&&(a=await t.json())}catch{}let e;try{e=JSON.parse(localStorage.getItem(l))}catch{}const o=new Set;for(const t of[a,e,f]){if(!y(t))continue;const n=t.assetRef+":"+t.cssSHA256;if(!o.has(n)){o.add(n);try{await p(t)}catch{continue}try{localStorage.setItem(l,JSON.stringify(t))}catch{}return}}console.warn("Dark Arcane: nie za\u0142adowano motywu.")}finally{delete c.dataset.daLoading}})();
