/* Kleine Bedienungsanleitung als Film: öffnet sich unten rechts, speichert nichts. */
(()=>{
if(window.__film)return;window.__film=1;
const EINB=document.documentElement.classList.contains('einb');const O='/dieburger-v1/',haus=!!document.getElementById('sicht'),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,h='')=>{const e=document.createElement(t);if(c)e.className=c;e.innerHTML=h;return e};
const HAND='<svg viewBox="0 0 22 26" aria-hidden="true"><path fill="#fff" stroke="#16180f" stroke-width="1.5" stroke-linejoin="round" d="M8.5 1.2a2 2 0 0 1 2 2v7.3l6.6 1.5a2.6 2.6 0 0 1 2 3.1l-1.2 6a3.5 3.5 0 0 1-3.4 2.8h-4a4 4 0 0 1-3-1.4L2 16.600a1.700 1.700 0 0 1 2.500-2.300l2 1.700V3.200a2 2 0 0 1 2-2Z"/></svg>';
const IK=['<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>','<path d="M12 3l9 4.500-9 4.500-9-4.500ZM3 12.500l9 4.500 9-4.500M3 17l9 4.500 9-4.500"/>','<path d="M9 11V5.500a1.500 1.500 0 0 1 3 0V11l5 1.200a2 2 0 0 1 1.500 2.300L17.600 19a2.500 2.500 0 0 1-2.500 2h-3a3 3 0 0 1-2.300-1L5.500 15.500a1.300 1.300 0 0 1 2-1.700L9 15ZM5.500 6a5 5 0 0 1 10 0"/>','<path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>','<path d="M6 3h12v18H6ZM9 8h6M9 12h6M9 16h3"/>'];
const S=[
 ['Haus drehen','Mit Maus oder Finger über das Haus ziehen.',4600],
 ['Geschosse öffnen','Den Regler nach rechts schieben.',4200],
 ['Wohnung antippen','Der Grundriss der Wohnung öffnet sich.',3800],
 ['Räume ansehen','„Innen umsehen“ antippen und umschauen.',4800],
 ['Online bewerben','Formular ausfüllen und E-Mail absenden.',4200]];
const N={drehen:24,oeffnen:16,innen:16,wohnung:1};
const k=el('div','fk',`<div class="fkopf"><b>So geht’s</b><button type="button" data-f="pause"></button><button type="button" data-f="zu" aria-label="Schließen"><svg viewBox="0 0 18 18"><path d="M3 4.400 4.400 3 9 7.600 13.600 3 15 4.400 10.400 9 15 13.600 13.600 15 9 10.400 4.400 15 3 13.600 7.600 9Z"/></svg></button></div>
<div class="fb" aria-hidden="true">${Object.keys(N).map(n=>`<i class="fs" data-s="${n}"></i>`).join('')}<i class="freg"><i></i><i></i></i><i class="fta">Innen umsehen</i><i class="ffo"><i style="top:12%"><i></i></i><i style="top:32%"><i></i></i><i style="top:52%"><i></i></i><i class="fta" style="width:auto;height:auto;left:50%;bottom:9%">Bewerben</i></i><i class="fring"></i><i class="fhand">${HAND}</i></div>
<div class="ftx"><b></b><span></span></div><div class="fz">${S.map((s,i)=>`<button type="button" data-n="${i}" aria-label="Schritt ${i+1}: ${s[0]}" title="${s[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${IK[i]}</svg></button>`).join('')}</div>
<a class="flos" href="${haus?'#grundrisse':'/dieburger-strasse-70#grundrisse'}">Selbst ausprobieren</a>`);
k.setAttribute('role','region');k.setAttribute('aria-label','Kurzfilm: So bedienen Sie das 3D-Haus');k.hidden=true;
const pill=el('button','fpill','<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2v14l12-7Z"/></svg>So geht’s');pill.type='button';pill.hidden=true;
document.body.append(k,pill);
const q=s=>k.querySelector(s),hand=q('.fhand'),ring=q('.fring'),reg=q('.freg'),knopf=reg.children[1],ta=q('.fb>.fta'),fo=q('.ffo'),L={},bt=k.querySelectorAll('.fz button');
for(const n in N)L[n]=q(`[data-s=${n}]`);
let sanft=ruhig,geladen=0,n=0,t=0,vor=0,an=false,raf=0;
const laden=()=>{if(geladen)return;geladen=1;for(const s in N){L[s].style.backgroundImage=`url(${O}film_${s}.webp)`;L[s].style.backgroundSize=N[s]*100+'% 100%'}};
const e=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x)),stufe=(p,a,b)=>e((p-a)/(b-a));
const bild=(s,p=0)=>{for(const m in L)L[m].classList.toggle('an',m===s);if(N[s]>1)L[s].style.backgroundPositionX=Math.round(p*(N[s]-1))/(N[s]-1)*100+'%'};
const zeig=(x,y,tipp)=>{hand.style.left=x+'%';hand.style.top=y+'%';ring.style.left=x+'%';ring.style.top=y+'%';const r=tipp>0&&tipp<1;ring.style.opacity=r?1-tipp:0;ring.style.transform=`scale(${.4+1.3*Math.max(0,tipp)})`;hand.style.transform=r&&tipp<.35?'scale(.88)':''};
const weg=(p,a,b,X,Y)=>{const u=stufe(p,a,b);return[X[0]+(X[1]-X[0])*u,Y[0]+(Y[1]-Y[0])*u]};
const Z=[
 p=>{const u=.5-.5*Math.cos(2*Math.PI*Math.min(1,p*1.04));bild('drehen',u);zeig(28+44*u,58,-1)},
 p=>{const u=stufe(p,.14,.72);bild('oeffnen',u);knopf.style.left=8+84*u+'%';zeig(17+66*(.08+.84*u),88,-1)},
 p=>{const w=weg(p,.05,.4,[82,44],[84,33]);if(p<.56)bild('oeffnen',1);else bild('wohnung');zeig(...w,(p-.42)/.2)},
 p=>{const w=weg(p,.02,.2,[70,50],[60,88]);if(p<.34)bild('wohnung');else bild('innen',stufe(p,.42,.95));ta.style.opacity=p<.34?1:0;if(p<.4)zeig(...w,(p-.21)/.13);else zeig(66-30*stufe(p,.42,.95),60,-1)},
 p=>{bild('innen',1);[...fo.children].slice(0,3).forEach((c,i)=>c.firstChild.style.width=100*stufe(p,.1+i*.17,.24+i*.17)+'%');zeig(...weg(p,.55,.74,[72,51],[60,82]),(p-.77)/.18)}];
const male=()=>{const p=t/S[n][2];reg.hidden=0;reg.style.display=n===1?'block':'none';ta.style.display=n===3?'block':'none';fo.style.display=n===4?'block':'none';Z[n](sanft?[.1,.5,.92][Math.min(2,Math.floor(p*3))]:p);bt[n].style.setProperty('--p',Math.min(1,p))};
const text=()=>{q('.ftx b').textContent=S[n][0];q('.ftx span').textContent=S[n][1];bt.forEach((b,i)=>{b.setAttribute('aria-current',i===n);b.style.setProperty('--p',i<n?1:0)})};
const knopfP=()=>{const b=q('[data-f=pause]');b.innerHTML=an?'<svg viewBox="0 0 18 18"><path d="M4 2h3.500v14H4ZM10.500 2H14v14h-3.500Z"/></svg>':'<svg viewBox="0 0 18 18"><path d="M4 2v14l12-7Z"/></svg>';b.setAttribute('aria-label',an?'Film anhalten':'Film abspielen')};
const lauf=z=>{raf=0;if(!an)return;t+=Math.min(80,z-vor);vor=z;if(t>=S[n][2]){if(n<4){n++;t=0;text()}else{t=S[4][2];male();an=false;knopfP();return}}male();raf=requestAnimationFrame(lauf)};
const los=()=>{an=true;knopfP();vor=performance.now();if(!raf)raf=requestAnimationFrame(lauf)};
const halt=()=>{an=false;knopfP()};
const geh=i=>{n=i;t=0;text();male()};
const auf=()=>{laden();pill.hidden=true;k.hidden=false;geh(0);requestAnimationFrame(()=>k.classList.add('an'));los()};
const zu=()=>{halt();k.classList.remove('an');k.hidden=true;pill.hidden=false};
k.addEventListener('click',v=>{const b=v.target.closest('button,a');if(!b)return;if(b.dataset.f==='zu'){zu();pill.focus()}else if(b.dataset.f==='pause'){if(an)halt();else{sanft=false;if(n===4&&t>=S[4][2])geh(0);los()}}else if(b.dataset.n){geh(+b.dataset.n);los()}else zu()});
k.addEventListener('keydown',v=>{if(v.key==='Escape'){zu();pill.focus()}});
pill.onclick=()=>{auf();q('[data-f=zu]').focus()};
// Wer von der eigenen Startseite kommt, hat den Film schon gesehen.
let intern=false;try{intern=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch{}
if(EINB){}else if(intern||location.hash)pill.hidden=false;else setTimeout(()=>{if(document.querySelector('dialog[open]'))pill.hidden=false;else auf()},1400);
// Hinweis direkt auf dem 3D-Haus, bis zur ersten Berührung
if(haus){const s=document.getElementById('sicht'),h=el('div','fhin',HAND+'<span>Ziehen zum Drehen</span>');h.setAttribute('aria-hidden','true');
 const ende=()=>{h.style.opacity=0;setTimeout(()=>h.remove(),400);clearInterval(iv);s.removeEventListener('pointerdown',ende,true);s.removeEventListener('keydown',ende,true)};
 const iv=setInterval(()=>{const l=document.getElementById('lade'),bereit=l&&(l.hidden||getComputedStyle(l).display==='none'||getComputedStyle(l).opacity==='0'||!l.isConnected);if(l&&/nicht unterst/.test(l.textContent)){clearInterval(iv);return}if(bereit||!l){s.append(h);clearInterval(iv)}},400);
 s.addEventListener('pointerdown',ende,true);s.addEventListener('keydown',ende,true);document.getElementById('reiter')?.addEventListener('click',ende,{once:true});document.getElementById('tafel')?.addEventListener('click',ende,{once:true})}
// Frage-Blase von Shams Consult: nach 90 Sekunden auf der Seite, einmal je Aufruf, speichert nichts.
if(!EINB){const bl=el('div','bl',`<img src="/haus-v4/bilder/shams_hell.webp" alt="Shams Consult" width="87" height="36"><button type="button" aria-label="Schließen">×</button><b>Möchten Sie auch ein ähnliches Projekt entwickeln?</b><p>Dann sprechen Sie mit dem Architekturbüro hinter ImmoShare: Shams Consult, Architektur und Stadtplanung.</p><div class="tasten"><a class="knopf rot" href="https://shams-consult.de/#contact" target="_blank" rel="noopener">Kontakt aufnehmen</a><a class="knopf glas" href="mailto:office@shams-consult.de?subject=Anfrage%20%C3%BCber%20ImmoShare%3A%20eigenes%20Projekt%20entwickeln&amp;body=Guten%20Tag%20Herr%20Shams%2C%0A%0Aich%20m%C3%B6chte%20ein%20%C3%A4hnliches%20Projekt%20entwickeln.%0A%0AOrt%20des%20Grundst%C3%BCcks%20oder%20Geb%C3%A4udes%3A%0AWas%20ist%20geplant%3A%0AZeitraum%3A%0A%0ASo%20erreichen%20Sie%20mich%3A%0A">E-Mail</a></div>`);bl.setAttribute('role','region');bl.setAttribute('aria-label','Hinweis von Shams Consult');bl.hidden=true;document.body.append(bl);let sek=0;const zb=()=>{bl.classList.remove('an');setTimeout(()=>bl.hidden=true,350)};
const iv=setInterval(()=>{if(document.hidden)return;sek++;if(sek<(window.__blase||90)||document.querySelector('dialog[open]')||!k.hidden&&an)return;clearInterval(iv);if(!k.hidden)zu();bl.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>bl.classList.add('an')))},1000);bl.querySelector('button').onclick=zb;bl.addEventListener('keydown',v=>{if(v.key==='Escape')zb()});bl.querySelectorAll('a').forEach(a=>a.addEventListener('click',zb))}
})();
