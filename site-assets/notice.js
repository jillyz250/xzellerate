// Cookie notice, shown until the visitor answers. The answer is saved in the browser under "xz-cookies" as "yes" or "no".
// Anything that sets cookies later (analytics, ads) must only start when window.xzCookies()=='yes', or on the "xz-cookies" event.
(()=>{const K='xz-cookies',root=document.documentElement,me=document.currentScript,get=()=>{try{return localStorage.getItem(K)}catch(e){return null}};
window.xzCookies=get;let box=null;
const css=`.ck{position:fixed;z-index:18;left:calc(var(--edge,0px) + 1rem);bottom:calc(1rem + env(safe-area-inset-bottom));box-sizing:border-box;width:min(26rem,calc(100vw - 2rem));max-height:calc(100svh - 7rem);overflow:auto;background:#fff;color:#10203a;border:1px solid #c6ccd5;border-top:3px solid #f7941d;border-radius:var(--ckr,2px);padding:1.15rem 1.25rem 1.25rem;font:400 1rem/1.5 Inter,system-ui,sans-serif;text-align:left;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.7,.15,1)}
.ck-on body{padding-bottom:var(--ckh,15rem)}.ck.off{opacity:0;transform:translateY(1.25rem);pointer-events:none}.ck p{margin:0}.ck .h{font-weight:600;margin-bottom:.3rem}.ck a{color:#1767a8;text-underline-offset:.2em}
.ck div{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1rem}.ck button{flex:1 1 7rem;min-height:2.9rem;padding:.5rem 1rem;border:1.5px solid #10203a;border-radius:var(--ckb,2px);font:600 1rem/1.2 Inter,system-ui,sans-serif;cursor:pointer;background:#fff;color:#10203a}.ck button.y{background:#10203a;color:#fff}.ck button:hover{background:#1767a8;border-color:#1767a8;color:#fff}.ck button:focus-visible{outline:3px solid #29abe2;outline-offset:2px}
@media (max-width:51.25em){.ck-on .float{visibility:hidden}.ck{left:1rem;right:1rem;width:auto;max-width:34rem}}@media (max-height:32em) and (min-width:34em){.ck{left:calc(var(--edge,0px) + .75rem);right:calc(var(--edge,0px) + .75rem);bottom:.75rem;width:auto;max-width:none;display:flex;align-items:center;gap:1.25rem;padding:.8rem 1rem}.ck .h{display:none}.ck div{margin:0;flex:none;flex-wrap:nowrap}.ck button{flex:none;min-height:2.6rem}}@media (prefers-reduced-motion:reduce){.ck{transition:none}}@media print{.ck{display:none}}`;
const close=v=>{try{localStorage.setItem(K,v)}catch(e){}const b=box;box=null;b.classList.add('off');b.inert=true;root.classList.remove('ck-on');setTimeout(()=>b.remove(),500);dispatchEvent(new CustomEvent(K,{detail:v}))};
const show=()=>{if(box)return;const link=[...document.querySelectorAll('footer a')].find(a=>a.pathname.endsWith('cookies.html'));
  if(!document.getElementById('ck-css')){const s=document.createElement('style');s.id='ck-css';s.textContent=css;document.head.append(s)}
  box=document.createElement('section');box.className='ck off';box.setAttribute('aria-label','Cookie notice');if(me.dataset.round!=null){box.style.setProperty('--ckr','16px');box.style.setProperty('--ckb','999px')}
  box.innerHTML='<p class="h">Cookies</p><p>We don’t use tracking cookies right now. If we add cookies to count visits, we’ll only use them if you accept. <a>Cookie Policy</a></p><div><button type="button" class="y">Accept</button><button type="button">Decline</button></div>';
  box.querySelector('a').href=link?link.href:'/cookies.html';const [y,n]=box.querySelectorAll('button');y.onclick=()=>close('yes');n.onclick=()=>close('no');
  document.body.append(box);root.classList.add('ck-on');room();box.classList.remove('off')};
// room under the footer while the notice is open, so nothing stays hidden behind it
const room=()=>box&&root.style.setProperty('--ckh',box.offsetHeight+28+'px');addEventListener('resize',room);
document.querySelectorAll('[data-cookie-choice]').forEach(b=>b.onclick=show);
if(!get()){const t0=Date.now(),wait=()=>root.classList.contains('intro')&&Date.now()-t0<8000?setTimeout(wait,200):setTimeout(show,700);wait()}   // after the opening animation
})();
