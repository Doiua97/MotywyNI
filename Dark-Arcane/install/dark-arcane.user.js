// ==UserScript==
// @name         Dark Arcane
// @namespace    Doiua/MotywyNI/Dark-Arcane
// @version      0.3.4
// @description  Dark Arcane motyw NI
// @author       Doiua
// @icon         https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Dark-Arcane/assets/dark-arcane-icon.png
// @match        https://*.margonem.pl/*
// @exclude      https://www.margonem.pl/*
// @exclude      https://forum.margonem.pl/*
// @exclude      https://pomoc.margonem.pl/*
// @exclude      https://panel.margonem.pl/*
// @updateURL    https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Dark-Arcane/install/dark-arcane.user.js
// @downloadURL  https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Dark-Arcane/install/dark-arcane.user.js
// @grant        none
// @sandbox      raw
// @run-at       document-start
// @noframes
// ==/UserScript==

(async()=>{const l=/^([a-z0-9-]+)\.margonem\.pl$/i.exec(location.hostname);if(!l||/^(www|forum|pomoc|panel|account|static|api)$/i.test(l[1]))return;const m=document.head??await new Promise(e=>{const t=new MutationObserver(()=>{document.head&&(t.disconnect(),e(document.head))});t.observe(document,{childList:!0,subtree:!0})}),s=document.documentElement,g="margonem-theme-dark-arcane",u="dark-arcane.release.v1",w="https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@",i=e=>w+e+"/Dark-Arcane/",y=["https://raw.githubusercontent.com/Doiua97/MotywyNI/main/Dark-Arcane/release.json",i("main")+"release.json"],p="css/dark-arcane.css";if(s.dataset.daLoading||s.classList.contains("dark-arcane"))return;s.dataset.daLoading="1";function f(e){return e?.schema===1&&/^[a-f0-9]{40}$/.test(e.assetRef)&&/^\d+\.\d+\.\d+$/.test(e.version)&&/^[a-f0-9]{16}$/.test(e.build)&&/^[a-f0-9]{64}$/.test(e.cssSHA256)}async function k(){for(const e of y){const t=new URL(e);t.searchParams.set("refresh",Date.now());try{const a=await fetch(t,{cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(4500)});if(!a.ok)continue;const n=await a.json();if(f(n))return n}catch{}}}async function b(e){const t=document.createElement("link"),a=e.cssSHA256.match(/../g).map(o=>parseInt(o,16));t.rel="stylesheet",t.crossOrigin="anonymous",t.integrity="sha256-"+btoa(String.fromCharCode(...a)),t.href=i(e.assetRef)+p;let n;try{await new Promise((o,c)=>{const r=()=>c(new Error("Nie wczytano arkusza Dark Arcane."));n=setTimeout(r,1e4),t.onload=o,t.onerror=r,m.append(t)})}catch(o){throw t.remove(),o}finally{clearTimeout(n),t.onload=t.onerror=null}t.id=g,t.dataset.themeVersion=e.version,t.dataset.themeBuild=e.build}function v(e){for(const[n,o]of[["--da-gold-icon","goldIconNormal.png"],["--da-credits-icon","draconiteIconNormal.gif"]]){const c=new URL("/img/"+o+"?v=9ba6b5fe1722a",location.origin);s.style.setProperty(n,'url("'+c.href+'")')}s.classList.add("dark-arcane");const t=h(e,"favicon");t&&S(t);const a=h(e,"moveMarker");a&&I(a).catch(()=>{})}function h(e,t){const a=e.artwork?.[t];if(typeof a=="string"&&/^assets\/[a-z\d-]+\.png$/.test(a))return i(e.assetRef)+a}function S(e){const t=document.createElement("link");t.id="dark-arcane-favicon",t.rel="icon",t.type="image/png",t.href=e,document.getElementById(t.id)?.remove(),m.append(t)}async function I(e){const t=await fetch(e,{credentials:"omit",signal:AbortSignal.timeout(6e3)});if(!t.ok)return;const a=new Uint8Array(await t.arrayBuffer());if(!a.length||a.length>32768)return;const n="data:image/png;base64,"+btoa(String.fromCharCode(...a)),o=new Image;if(o.src=n,await o.decode(),!(o.naturalWidth!==32||o.naturalHeight!==32))for(let c=0;c<150;c++){const r=window.Engine?.imgLoader?.checkExist?.("/img/cross.gif",!1);if(r instanceof HTMLImageElement&&r.complete&&r.naturalWidth){const d=r.src;r.src=n;try{await r.decode()}catch{r.src===n&&(r.src=d)}return}await new Promise(d=>setTimeout(d,200))}}try{const e=await k();let t;try{t=JSON.parse(localStorage.getItem(u))}catch{}const a=new Set;for(const n of[e,t]){if(!f(n))continue;const o=n.assetRef+":"+n.cssSHA256;if(!a.has(o)){a.add(o);try{await b(n)}catch{continue}try{localStorage.setItem(u,JSON.stringify(n))}catch{}v(n);return}}console.warn("Dark Arcane: nie za\u0142adowano motywu.")}finally{delete s.dataset.daLoading}})();
