import{g as e,m as t}from"./viewMath-9Gmm8Hia.js";var n={on:!1,shine:0},r=!1,i=null,a=null,o=`
.fxo-splash{--T:1.4s;--hy:61%;padding-bottom:var(--safe-bottom,0px);position:fixed;inset:0;z-index:40;pointer-events:none;opacity:0}
.fxo-splash.on{animation:fxoFade var(--T) linear forwards}
.fxo-flash{position:absolute;left:50%;top:var(--hy);width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;opacity:0;
 background:radial-gradient(circle,rgba(255,255,255,0) 22%,rgba(255,236,150,.55) 40%,rgba(255,255,255,.85) 46%,rgba(120,200,255,.3) 56%,rgba(255,255,255,0) 68%)}
.fxo-rays{position:absolute;left:50%;top:var(--hy);width:360px;height:360px;margin:-180px 0 0 -180px;border-radius:50%;opacity:0;
 background:conic-gradient(#ff5b5b,#ffd23f,#6fff7a,#4fd6ff,#9b6bff,#ff5bd0,#ff5b5b);
 -webkit-mask:radial-gradient(circle,transparent 42%,#000 46%,#000 52%,transparent 58%);mask:radial-gradient(circle,transparent 42%,#000 46%,#000 52%,transparent 58%)}
.fxo-splash.on .fxo-flash{animation:fxoFlash var(--T) ease-out forwards}
.fxo-splash.on .fxo-rays{animation:fxoRays var(--T) ease-out forwards}
.fxo-splash.special .fxo-flash{background:radial-gradient(circle,rgba(255,255,255,0) 22%,color-mix(in srgb,var(--acc,#ffd23f) 60%,transparent) 40%,rgba(255,255,255,.9) 46%,color-mix(in srgb,var(--acc,#ffd23f) 40%,transparent) 56%,rgba(255,255,255,0) 68%)}
.fxo-splash.special .fxo-rays{background:conic-gradient(var(--acc,#ffd23f),#fff,var(--acc,#ffd23f),#fff,var(--acc,#ffd23f),#fff,var(--acc,#ffd23f));width:420px;height:420px;margin:-210px 0 0 -210px}
.fxo-stack{position:absolute;left:50%;top:var(--st,calc(var(--hy) + 46px));transform:translateX(-50%) scale(var(--sk,1));transform-origin:50% 0;width:min(94vw,380px);display:flex;flex-direction:column;align-items:center;gap:5px}
.fxo-text{font:900 20px/1.1 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#fff;letter-spacing:2px;text-transform:uppercase;text-align:center;opacity:0;
 -webkit-text-stroke:4px var(--ol,#150b26);paint-order:stroke fill;filter:drop-shadow(0 0 7px var(--acc,#ffd23f))}
.fxo-row{display:flex;align-items:center;justify-content:center;gap:12px}
.fxo-ico{width:56px;height:56px;border-radius:14px;box-shadow:0 0 0 2px var(--acc,rgba(255,255,255,.7)),0 0 16px var(--acc,rgba(255,255,255,.6));object-fit:cover;opacity:0}
.fxo-plus{font:900 34px/1 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#fff;opacity:0;-webkit-text-stroke:5px var(--ol,#150b26);paint-order:stroke fill;filter:drop-shadow(0 0 7px var(--acc,#ffd23f))}
.fxo-arrow{width:40px;height:28px;fill:#fff;stroke:var(--ol,#150b26);stroke-width:3px;paint-order:stroke fill;opacity:0;filter:drop-shadow(0 0 6px var(--acc,#ffd23f))}
.fxo-res{display:flex;align-items:center;justify-content:center;gap:8px;max-width:100%}
.fxo-arrow{flex:none}
.fxo-name{display:block;min-width:0;overflow-wrap:anywhere;text-wrap:balance;text-align:center;font:900 clamp(26px,9.9vw,40px)/1.05 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#fff;
 -webkit-text-stroke:5px var(--ol,#150b26);paint-order:stroke fill;filter:drop-shadow(0 0 5px var(--acc,#ffd23f));letter-spacing:.3px;opacity:0}
.fxo-splash.special{--ol:color-mix(in srgb,var(--acc,#ffd23f) 14%,#0a0618)}
.fxo-splash.special .fxo-name{font-size:clamp(28px,10.7vw,44px);filter:drop-shadow(0 0 5px var(--acc,#ffd23f)) drop-shadow(0 0 11px var(--acc,#ffd23f))}
.fxo-splash.special .fxo-text{font-size:22px}
.fxo-splash.on .fxo-text{animation:fxoText var(--T) ease-out forwards}
.fxo-splash.on .fxo-a{animation:fxoA var(--T) ease-out forwards}
.fxo-splash.on .fxo-b{animation:fxoB var(--T) ease-out forwards}
.fxo-splash.on .fxo-plus{animation:fxoPlus var(--T) ease-out forwards}
.fxo-splash.on .fxo-arrow{animation:fxoArrow var(--T) ease-out forwards}
.fxo-splash.on .fxo-name{animation:fxoName var(--T) ease-out forwards}
.fxo-splash.brief{--T:.8s}
.fxo-splash.brief .fxo-row,.fxo-splash.brief .fxo-text,.fxo-splash.brief .fxo-arrow{display:none}
.fxo-splash.brief .fxo-name,.fxo-splash.brief.special .fxo-name{font-size:24px;-webkit-text-stroke-width:4px}
.fxo-splash.brief.on .fxo-flash{animation-name:fxoFlashB}
.fxo-splash.brief.on .fxo-rays{animation-name:fxoRaysB}
.fxo-splash.brief.on .fxo-name{animation-name:fxoNameB}
@media (max-height:640px){.fxo-stack{gap:3px;top:var(--st,calc(var(--hy) + 46px))}.fxo-ico{width:44px;height:44px;border-radius:11px}.fxo-text{font-size:16px}.fxo-plus{font-size:28px}.fxo-arrow{width:32px;height:22px}}
.fxo-banner{position:fixed;left:0;right:0;top:17%;z-index:35;text-align:center;pointer-events:none;opacity:0;padding:0 14px}
.fxo-banner span{display:inline-block;max-width:330px;font:900 23px/1.18 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#fff;letter-spacing:.3px;
 background:linear-gradient(180deg,rgba(70,40,130,.94),rgba(24,18,70,.94));border:3px solid #ffd23f;border-radius:18px;padding:9px 14px 10px;
 -webkit-text-stroke:1px #1a0f3a;paint-order:stroke fill;text-shadow:0 0 12px #ffd23f,0 3px 0 #1a0f3a,0 0 3px #000;
 box-shadow:0 0 0 2px #1a0f3a,0 0 30px rgba(255,210,63,.75),0 8px 22px rgba(0,0,0,.65)}
.fxo-banner.on{animation:fxoBanner 4.2s ease-out forwards}
.fxo-banner.on span{animation:fxoBannerPop .5s cubic-bezier(.2,1.6,.4,1) both}
@keyframes fxoFade{0%{opacity:1}84%{opacity:1}100%{opacity:0}}
@keyframes fxoFlash{0%,32%{opacity:0;transform:scale(.4)}44%{opacity:1;transform:scale(1)}62%{opacity:0;transform:scale(1.35)}100%{opacity:0}}
@keyframes fxoRays{0%,34%{opacity:0;transform:scale(.3) rotate(0)}46%{opacity:.95;transform:scale(.9) rotate(50deg)}66%{opacity:0;transform:scale(1.2) rotate(110deg)}100%{opacity:0}}
@keyframes fxoFlashB{0%{opacity:0;transform:scale(.4)}25%{opacity:1;transform:scale(1)}50%{opacity:0;transform:scale(1.35)}100%{opacity:0}}
@keyframes fxoRaysB{0%{opacity:0;transform:scale(.3) rotate(0)}25%{opacity:.95;transform:scale(.9) rotate(50deg)}55%{opacity:0;transform:scale(1.2) rotate(110deg)}100%{opacity:0}}
@keyframes fxoA{0%{opacity:0;transform:translateX(-46px) scale(.7)}18%{opacity:1;transform:translateX(0) scale(1)}34%{transform:scale(1)}42%{transform:scale(1.22)}56%{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
@keyframes fxoB{0%{opacity:0;transform:translateX(46px) scale(.7)}18%{opacity:1;transform:translateX(0) scale(1)}34%{transform:scale(1)}42%{transform:scale(1.22)}56%{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
@keyframes fxoPlus{0%,10%{opacity:0;transform:scale(.4)}22%{opacity:1;transform:scale(1.25)}30%{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
@keyframes fxoArrow{0%,34%{opacity:0;transform:translateX(-12px)}46%{opacity:1;transform:none}100%{opacity:1;transform:none}}
@keyframes fxoText{0%{opacity:0;transform:scale(.6)}14%{opacity:1;transform:scale(1.14)}22%{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
@keyframes fxoName{0%,34%{opacity:0;transform:scale(.4)}48%{opacity:1;transform:scale(1.06)}58%{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
@keyframes fxoNameB{0%,6%{opacity:0;transform:scale(.6)}18%{opacity:1;transform:scale(1.08)}28%{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
@keyframes fxoBanner{0%{opacity:0;transform:translateY(-14px)}8%{opacity:1;transform:none}88%{opacity:1}100%{opacity:0}}
@keyframes fxoBannerPop{0%{transform:scale(.55)}100%{transform:scale(1)}}
`;function s(){if(typeof document>`u`||!document.body)return!1;if(!r){r=!0;let e=document.createElement(`style`);e.textContent=o,document.head.appendChild(e)}return!0}function c(e){e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`)}function l(e){return`./icons/skills/${e}.webp`}var u=1400,d=800,f=24,p=0,m=null;function h(e){m=e}function g(e){let t=!1;if(e&&m)try{t=m.seen(`fusion:${e}`)}catch{t=!1}return(t?d:u)/1e3}function _(e){if(e.style.width=``,!e.firstChild||e.offsetWidth<=0)return;let t=document.createRange();t.selectNodeContents(e);let n=e.getBoundingClientRect().width/e.offsetWidth||1,r=0;for(let e of Array.from(t.getClientRects()))r=Math.max(r,e.width/n);r>0&&r<e.offsetWidth-1&&(e.style.width=`${Math.ceil(r)+2}px`)}function v(e){e.style.fontSize=``,e.style.width=``;let t=parseFloat(getComputedStyle(e).fontSize)||36;for(let n=0;n<12&&t>f;n++){let n=parseFloat(getComputedStyle(e).lineHeight)||t*1.05;if(e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().height<=n*2.4)break;t=Math.max(f,t-2),e.style.fontSize=`${t}px`}}function y(e,t,n,r=``,a=!1,o=``,f=``,h=null){if(!s())return;if(!i){let e=document.createElement(`div`);e.className=`fxo-splash`,e.innerHTML=`<div class="fxo-rays"></div><div class="fxo-flash"></div><div class="fxo-stack"><div class="fxo-text"></div><div class="fxo-row"><img class="fxo-ico fxo-a" alt=""><span class="fxo-plus">+</span><img class="fxo-ico fxo-b" alt=""></div><div class="fxo-res"><svg class="fxo-arrow" viewBox="0 0 40 28" aria-hidden="true"><path d="M3 10h20V3l14 11-14 11v-7H3z" stroke-linejoin="round"/></svg><div class="fxo-name"></div></div></div>`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),i=e}let g=i;h&&Number.isFinite(h.foot)?g.style.setProperty(`--hy`,`${Math.round(h.foot+10)}px`):g.style.removeProperty(`--hy`),g.style.removeProperty(`--st`),g.style.removeProperty(`--sk`);let y=f?`fusion:${f}`:``,b=!1;if(y&&m)try{b=m.seen(y),b||m.markSeen(y)}catch{b=!1}let[x,S]=Array.from(g.querySelectorAll(`img`));for(let[e,r]of[[x,t],[S,n]])e&&(e.style.visibility=`visible`,e.onerror=()=>{e.style.visibility=`hidden`},e.src=l(r));g.querySelector(`.fxo-text`).textContent=e;let C=g.querySelector(`.fxo-name`);if(C.textContent=r,g.querySelector(`.fxo-res`).style.display=r?``:`none`,g.classList.toggle(`special`,a),g.classList.toggle(`brief`,b),a&&o?g.style.setProperty(`--acc`,o):g.style.removeProperty(`--acc`),r&&(v(C),_(C)),h&&Number.isFinite(h.bottom)){let e=g.querySelector(`.fxo-stack`),t=parseFloat(getComputedStyle(g).paddingBottom)||0,n=h.foot+56,r=window.innerHeight-t-e.offsetHeight-6;if(r<n){let n=Math.round(Math.max(h.bottom+4,r));g.style.setProperty(`--st`,`${n}px`);let i=window.innerHeight-t-6-n;i<e.offsetHeight&&g.style.setProperty(`--sk`,Math.max(.7,i/e.offsetHeight).toFixed(3))}}c(g),p&&clearTimeout(p),p=setTimeout(()=>{p=0,g.classList.remove(`on`)},(b?d:u)+80)}function b(e){if(!s())return;if(!a){let e=document.createElement(`div`);e.className=`fxo-banner`,e.innerHTML=`<span></span>`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),a=e}a.firstElementChild.textContent=e,c(a),x&&clearTimeout(x);let t=a;x=setTimeout(()=>{x=0,t.classList.remove(`on`)},4400)}var x=0;function S(){x&&clearTimeout(x),x=0,p&&clearTimeout(p),p=0,i?.classList.remove(`on`),a?.classList.remove(`on`)}var C=`isekai.view.pitch`,w=null;function T(e){let n=e.trim()===`50n`?`50n`:Number(e);return t(n)?n:null}function E(){let e=null;try{e=window.localStorage.getItem(C)}catch{}return e===null&&(e=w),(e===null?null:T(e))??`50n`}function D(e){w=String(e);try{window.localStorage.setItem(C,w)}catch{}}function O(e){let t=new URLSearchParams(e).get(`pitch`);return t===null||t.trim()===``?null:T(t)}function k(t=typeof location>`u`?``:location.search){let n=O(t)??(typeof window>`u`?`50n`:E());return e(n),n}export{g as a,y as c,S as i,n as l,E as n,h as o,D as r,b as s,k as t};