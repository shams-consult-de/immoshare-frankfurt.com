/* App-Rahmen: Bereiche umschalten, Installation, offline */
(()=>{const $=i=>document.getElementById(i),T=[...document.querySelectorAll('.tb button')],B=[...document.querySelectorAll('[data-b9]')],ta=$('tafel'),mi=$('mehrinfo');
const zeig=n=>{T.forEach(b=>b.setAttribute('aria-selected',b.dataset.t===n));B.forEach(b=>b.hidden=b.dataset.b9!==n);tafel(false)};
const tafel=a=>{ta.classList.toggle('auf',a);mi.setAttribute('aria-expanded',a)};
T.forEach(b=>b.onclick=()=>zeig(b.dataset.t));mi.onclick=()=>tafel(!ta.classList.contains('auf'));
document.addEventListener('click',e=>{const k=e.target.closest('#wg [data-k]');if(k){e.preventDefault();zeig('haus')}if(e.target.closest('#tafel [data-k],#tafel [data-r]'))tafel(false)});
$('sicht').addEventListener('pointerdown',()=>tafel(false),true);
$('haeuser').onclick=()=>$('wechsel').hidden=false;$('wzu').onclick=$('hier').onclick=()=>$('wechsel').hidden=true;
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const z={'#grundrisse':'haus','#wohnungen':'wohn','#energie':'info','#lage':'info','#qng':'info','#innen':'bild'}[a.getAttribute('href')];if(z&&!a.dataset.k){e.preventDefault();zeig(z)}}));
let ev=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;$('inst').hidden=false});$('inst').onclick=async()=>{if(!ev)return;ev.prompt();await ev.userChoice;ev=null;$('inst').hidden=true};addEventListener('appinstalled',()=>$('inst').hidden=true);
const fest=matchMedia('(display-mode:standalone)').matches||navigator.standalone,ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;if(ios&&!fest)setTimeout(()=>$('ios').hidden=false,6000);$('ioszu').onclick=()=>$('ios').hidden=true;
if('serviceWorker'in navigator){const h=location.hostname.toLowerCase(),v=/(^|\.)(lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(h)&&(/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(h.split('.')[0])||/^project--.+-dev\./.test(h)),aus=location.protocol!=='https:'||h==='localhost'||h==='127.0.0.1'||window.self!==window.top||v||/(^|\.)(lovableproject\.com|lovableproject-dev\.com|beta\.lovable\.dev)$/.test(h)||new URLSearchParams(location.search).get('sw')==='off';if(aus){navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.filter(r=>[r.active,r.waiting,r.installing].some(w=>w&&new URL(w.scriptURL).pathname==='/app/sw.js')).map(r=>r.unregister()))).catch(()=>{})}else navigator.serviceWorker.register('/app/sw.js',{scope:'/app/'}).catch(()=>{});}
})();
