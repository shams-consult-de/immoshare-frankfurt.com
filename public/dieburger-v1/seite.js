{
const $=i=>document.getElementById(i),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEYS=Object.keys(EINH),RL={},RI={},TK=(k,i)=>RI[k][i],fz=(n,s=2)=>n.toLocaleString('de-DE',{minimumFractionDigits:s,maximumFractionDigits:s});
const FN=['','Wohnen','Kochen','Schlafen','Bad','Flur','Freisitz','Arbeiten und Abstellen'],FC=['','#f0cf83','#ea9d72','#a5bedb','#8cc4c4','#d5d1c8','#b2cf93','#cba9d8'];
for(const k of KEYS){RL[k]=[];RI[k]=[];EINH[k].forEach((t,e)=>WE[t].rooms.forEach((r,j)=>{if(r[1]==='Treppe')return;const q=[...r];if(EINH[k].length>1){q.e=e;q.nm=r[1]+(e?' (OG)':'')}else q.nm=r[1];RL[k].push(q);RI[k].push([t,j])}))}
const OBN={WE08O:1,WE09O:1,T8O:1,T9O:1},DZ={},DY=q=>OBN[q]?LUECKE:0,neben=q=>[0,DY(q),0],ZUS={WE08:['VB8','T8E','T8O'],WE09:['VB9','T9E','T9O']};let ebene=-1,ebA=[1,1];
$('reiter').innerHTML=`<button role="tab" data-k="HAUS"><b>Ganzes Haus</b><span>9 Wohnungen</span></button>`+KEYS.map(k=>`<button role="tab" data-k="${k}"><b>WE ${k.slice(2)}</b><span>${fz(WE[k].wf)} m²</span></button>`).join('');
if($('wg'))$('wg').innerHTML=KEYS.map(k=>`<div><a href="#grundrisse" data-k="${k}"><div class="b"><img loading="lazy" src="/dieburger-v1/bilder/${k}_Plan.webp?v=3" alt="Möblierter Grundriss ${WE[k].n}"></div><div class="z"><h3>${WE[k].n}</h3><b>${fz(WE[k].wf)} m²</b></div><small>${WE[k].zi} Zimmer · ${WE[k].lage}</small></a><button class="bw" data-bew="${k}">Interesse an ${WE[k].n}</button></div>`).join('');
// 3D
let V=null,k='HAUS',modus='haus',ziel=null,tour=0,tz=null,top_=false,dreh=false,expl=0,bereit=false,LAB=[],lauf=0,funZiel=0,growT=1,raumLock=-1,abend=false,anim=null,schT=0;
const cv=$('cv'),si=$('sicht'),TEIL=Object.keys(TEILE),HELL=[.9451,.9451,.9176,1],TAG=[.80,.875,.925,1],NACHT=[.13,.155,.24,1];
const KZ=[-6,0,-5,44,9,20],KV=[-1.5,0,-1,34,24,15],LIFT=3.4,versatz=q=>{const[l]=TEILE[q];return[0,(HOEHE[q]||0)+(q==='UM'?0:l*expl*LIFT),0]};
const raumKasten=(k9,i9)=>{const[q,i]=TK(k9,i9),dz=DZ[q]||0,r=WE[q].rooms[i],P=[];for(const f of[...GEO[q].floors,...GEO[q].out])if((r[3]===6)===(GEO[q].out.includes(f))&&f.id===r[0])P.push(...f.p);const x=P.map(p=>p[0]),z=P.map(p=>p[1]+dz);return[Math.min(...x),DY(q),Math.min(...z),Math.max(...x),DY(q)+1,Math.max(...z)]};
const grund=()=>k==='HAUS'?[expl>.5?-.72:-1.12,expl>.5?.42:.5]:EINH[k].length>1&&!top_?(ebene<0?[-.42,.52]:[-.24,.92]):[-.18,1.08];
const setBg=()=>{V.st.bg=abend?NACHT:modus==='innen'?TAG:HELL;V.st.nacht=abend?1:0;si.classList.toggle('nacht',abend);si.classList.toggle('innen',modus==='innen');si.classList.toggle('we',modus==='we')};
$('b-mehr').onclick=()=>{const l=si.querySelector('.leiste'),a=l.classList.toggle('auf');$('b-mehr').setAttribute('aria-expanded',a);$('b-mehr').textContent=a?'Weniger':'Mehr'};
function tafel(){const t=$('tafel');document.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===k));
 document.querySelectorAll('.leiste [data-m]').forEach(b=>b.hidden=!b.dataset.m.split(' ').includes(modus));$('r-t').textContent=modus==='haus'?'Geschosse öffnen':'Wandhöhe';$('b-zu').textContent=modus==='innen'?'Zum Grundriss':'Zum ganzen Haus';
 if(k==='HAUS'){$('titel').innerHTML='Ganzes Haus<span>Wohnung antippen und hineingehen</span>';t.innerHTML=`<h3>Neun Wohnungen</h3><div class="m">632,37 m²</div><p>Wohnfläche gesamt, Berechnung vom 13.11.2026</p><ul class="rl">${KEYS.map(q=>`<li><button data-k="${q}"><span>${WE[q].n}<span class="s">${WE[q].zi} Zimmer · ${WE[q].lage}</span></span><b>${fz(WE[q].wf)} m²</b></button></li>`).join('')}</ul>`}
 else{const w=WE[k];$('titel').innerHTML=`${w.n}<span>${w.lage}</span>`;t.innerHTML=`<h3>${w.n} · ${w.zi} Zimmer</h3><div class="m">${fz(w.wf)} m²</div><p>Wohnfläche laut Berechnung vom 13.11.2026. ${k==='WE01'||k==='WE09'?'Terrasse zu einem Viertel angerechnet.':k==='WE08'?'Balkon zur Hälfte, Terrasse zu einem Viertel angerechnet.':'Balkone zur Hälfte angerechnet.'}</p><ul class="rl">${RL[k].map((r,i)=>`<li><button data-r="${i}" aria-pressed="false"><i style="background:${FC[r[3]]}"></i><span>${r.nm}</span></button></li>`).join('')}</ul><button class="bwt" data-bew="${k}">Interesse an ${w.n}</button>`}
 $('labs').innerHTML=modus==='innen'?'':k==='HAUS'?KEYS.map(q=>`<button class="lab w aus" data-k="${q}">WE ${q.slice(2)}<span>${fz(WE[q].wf)} m²</span></button>`).join(''):RL[k].map((r,i)=>`<button class="lab r aus" data-i="${i}" aria-label="${r[1]} von innen ansehen">${r[1]}</button>`).join('');LAB=[...$('labs').children];ebKnopf()}
function markiere(i){raumLock=i;if(i>=0&&modus==='we'&&EINH[k].length>1&&V){const o=OBN[TK(k,i)[0]]?1:0;if(o!==ebene){ebene=o;ebA=o?[.16,1]:[1,0];for(const m of V.liste()){const z=OBN[m.k]?1:0;m.a=m.k[0]==='V'?(o?.55:0):ebA[z];m.off=[0,z?LUECKE:0,0]}V.neu();ebKnopf()}}if(V){V.st.room=modus==='innen'||i<0?-1:TK(k,i)[1];V.st.rteil=i<0?'':TK(k,i)[0]}document.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===i))}
function fahre(z,ms=1100,F=['yaw','pitch','tx','ty','tz','dist']){const a={...V.st};let d=z.yaw-a.yaw;d=((d+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;ziel={a,z:{...z,yaw:a.yaw+d},F,t:performance.now(),ms:ruhig?1:ms};los()}
function spiele(ms,f,fertig){anim={t:performance.now(),ms:ruhig?1:ms,f,fertig};los()}
const rand=()=>{const H=si.clientHeight,b=si.querySelector('.leiste').offsetHeight;V.st.oy=(b-(modus==='haus'?60:34))/H;return H/(H-b-(modus==='haus'?60:34))*1.04};
const heim=ms=>{const[y,p]=top_?[0,1.5]:grund();fahre(V.passe(y,p,rand(),k==='HAUS'?(expl>.5?KV:KZ):ebKast()),ms)};
// zwei Ebenen: antippen macht eine aktiv, die andere verblasst und rückt ab
const ebKast=()=>{if(k==='HAUS'||EINH[k].length<2||ebene<0)return undefined;const q=EINH[k][ebene],b=V.kasten(q,1.2),y=DY(q);return[b[0],y,b[2],b[3],y+1.2,b[5]+1.2]};
function ebKnopf(){const z=modus==='we'&&EINH[k]?.length>1;$('ebene').hidden=!z;$('ebene').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.e===ebene))}
function setEbene(e,flug=1){if(!bereit||modus!=='we'||EINH[k].length<2)return;stop();markiere(-1);ebene=e;const v=[...ebA],n=e<0?[1,1]:e?[.16,1]:[1,.0],L=V.liste();spiele(700,u=>{ebA=[0,1].map(i=>v[i]+(n[i]-v[i])*u);for(const m of L){const o=OBN[m.k]?1:0;m.a=m.k[0]==='V'?(e<0?1:e?.55:0)*u+(1-u)*(m.a??1):ebA[o];if(o)m.off=[0,LUECKE+(e===0?(1-ebA[1])*3:0),0]}V.neu()},()=>ebKnopf());ebKnopf();if(flug)heim(700)}
document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>setEbene(+b.dataset.e));
let film=0;
function filmAus(){if(!film)return;film=0;if(V){V.st.T=99;V.neu()}$('b-film').setAttribute('aria-pressed',false);$('b-film').textContent='Einrichten';los()}
function stop(){filmAus();tour=0;clearTimeout(tz);$('b-tour').setAttribute('aria-pressed',false);$('b-tour').textContent='Rundgang starten'}
const taste=(b,v)=>$(b).setAttribute('aria-pressed',v);
function buehne(){V.zeige(TEIL,versatz);V.st.cut=9;V.st.grow=1;for(const m of V.liste())if(GEO[m.k])m.cut=WANDH[m.k]}
// Schieberegler: Geschosse und Dächer auseinanderziehen
function oeffne(v,ms){const a=expl;if(!ms){expl=v;V.versatz(versatz,performance.now()-schT>110);if(performance.now()-schT>110)schT=performance.now();clearTimeout(oeffne.t);oeffne.t=setTimeout(()=>{V.neu();los()},130);los();return}
 spiele(ms,e=>{expl=a+(v-a)*e;$('r-h').value=expl*100;const s=performance.now()-schT>110;if(s)schT=performance.now();V.versatz(versatz,s)},()=>{expl=v;V.versatz(versatz);$('b-auf').textContent=expl>.5?'Haus schließen':'Haus öffnen'});const e0=expl;expl=v;const[y,p]=grund();const L=V.liste();for(const m of L)m.off=versatz(m.k);const z=V.passe(y,p,rand(),v>.5?KV:KZ);expl=e0;for(const m of L)m.off=versatz(m.k);fahre(z,ms)}
function haus(von){ebene=-1;stop();k='HAUS';modus='haus';markiere(-1);top_=false;taste('b-top',false);tafel();if(!bereit)return;setBg();V.st.innen=0;V.st.hi='';growT=1;V.st.fun=funZiel=0;taste('b-fun',false);buehne();$('r-h').value=expl*100;$('b-auf').textContent=expl>.5?'Haus schließen':'Haus öffnen';
 const[y,p]=grund();if(von&&!ruhig&&EINH[von].length<2){const o=versatz(von),c=V.st.cut_||1.2;V.st.tx+=o[0];V.st.ty+=o[1];V.st.tz+=o[2];const z=V.passe(y,p,rand());spiele(1300,e=>{for(const m of V.liste()){if(EINH[von].includes(m.k))m.cut=c+(WANDH[m.k]-c)*e;else m.a=Math.max(0,e*1.5-.5)}V.neu()},()=>{for(const m of V.liste())m.a=1;V.neu()});fahre(z,1300)}
 else{Object.assign(V.st,V.passe(y,p,rand(),expl>.5?KV:KZ))}los()}
function wohnung(n,flug){ebene=-1;stop();const alt=modus,ausHaus=k==='HAUS';k=n;modus='we';markiere(-1);top_=false;taste('b-top',false);tafel();if(!bereit)return;setBg();V.st.innen=0;V.st.hi='';V.st.fov=.44;
 const fertig=()=>{ebene=-1;ebA=[1,1];V.zeige([...EINH[n],...(ZUS[n]||[])],neben);V.st.cut=1.2;V.st.grow=1;$('r-h').value=46;const[y,p]=grund();Object.assign(V.st,V.passe(y,p,rand()));V.neu();los()};
 if(!ausHaus||ruhig||alt==='innen'){fertig();if(!ruhig&&alt!=='innen'){const[y,p]=grund(),e=V.passe(y,p,rand());V.st.yaw-=.5;V.st.dist*=1.12;V.st.pitch-=.12;fahre(e,1300);V.st.cut=.03;V.st.grow=.02;growT=0}return}
 // aus dem Haus heraus: alles andere blendet aus, Wände senken sich
 const o=versatz(n),[y,p]=grund(),b=V.kasten(n,1.2),z=V.passe(y,p,rand(),b);z.tx+=o[0];z.ty+=o[1];z.tz+=o[2];const L=V.liste();spiele(1500,e=>{for(const m of L){if(EINH[n].includes(m.k))m.cut=WANDH[m.k]+(1.2-WANDH[m.k])*Math.max(0,e*1.4-.4);else m.a=Math.max(0,1-e*1.7)}V.neu()},fertig);fahre(z,1500)}
const wahl=n=>n==='HAUS'?haus(k!=='HAUS'&&modus==='we'?k:0):(n===k&&modus==='we'?0:(anim?.fertig?.(),anim=null,wohnung(n)));
// Innenansicht: im Raum stehen und umsehen
function innen(i){stop();const neu=modus!=='innen';modus='innen';if(neu)tafel();markiere(i);raumLock=i;const[tk,ti]=TK(k,i),r=RL[k][i];$('titel').innerHTML=`${r.nm}<span>${WE[k].n} · ziehen zum Umsehen</span>`;
 const los2=()=>{setBg();const s=standpunkt(tk,ti,V.punkte(tk));if(neu){expl=0;buehne()}V.nur(tk);V.st.innen=1;Object.assign(V.st,{ex:s.x,ez:s.z,ey:HOEHE[tk]+1.5+AUG(tk,r),yaw:s.yaw,pitch:.2});V.neu();los();cv.style.opacity=''};
 ziel=null;anim=null;if(ruhig){los2();return}cv.style.opacity=0;setTimeout(los2,260)}
const naechster=d=>{const n=RL[k].length;innen((raumLock+d+n)%n)};
$('b-vor').onclick=()=>naechster(1);$('b-rueck').onclick=()=>naechster(-1);
$('b-innen').onclick=()=>{if(bereit)innen(raumLock>=0?raumLock:0)};
$('b-zu').onclick=()=>{if(!bereit)return;modus==='innen'?wohnung(k):haus(k)};
$('b-auf').onclick=()=>{if(bereit&&!anim)oeffne(expl>.5?0:1,1900)};
document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{if(!bereit||modus!=='haus'||anim)return;const z={strasse:[-1.02,.16,[-1.5,0,-1,12,12,15]],front:[-1.571,.05,[-1.5,0,-2,11,12,16]],hof:[1.02,.42,[2,0,-1,30,11,15]],garten:[1.35,.24,[22,0,-1,52,9,15]],oben:[-1.571,1.45,[-2,0,-2,52,8,16]]}[b.dataset.b];expl>.02&&oeffne(0);$('r-h').value=0;$('b-auf').textContent='Haus öffnen';fahre(V.passe(z[0],z[1],rand()*.96,z[2]),1500)});
$('b-abend').onclick=()=>{if(!bereit)return;abend=!abend;taste('b-abend',abend);setBg();los()};
function schritt(i){if(!tour)return;if(i>=RL[k].length){markiere(-1);stop();heim();return}markiere(i);const b=raumKasten(k,i),e=.5;const g=grund();fahre(V.passe(g[0]+(i%2?.22:-.12),1.0,1.25,[b[0]-e,b[1],b[2]-e,b[3]+e,b[1]+1.2,b[5]+e]),1300);tz=setTimeout(()=>schritt(i+1),ruhig?2200:3100)}
$('b-tour').onclick=()=>{if(!bereit)return;if(tour){stop();markiere(-1);heim();return}tour=1;taste('b-tour',true);$('b-tour').textContent='Anhalten';schritt(0)};
$('b-film').onclick=()=>{if(!bereit)return;if(film){stop();heim();return}stop();markiere(-1);top_=false;taste('b-top',false);growT=1;V.st.grow=1;V.st.cut=1.4;$('r-h').value=55;if(ruhig){V.neu();heim();return}
 const[y,p]=grund(),e=V.passe(y*.5,p+.06,rand());Object.assign(V.st,V.passe(y*2.4,p-.16,rand()));V.st.T=0;film=performance.now();fahre(e,FILM.ende*1000);taste('b-film',true);$('b-film').textContent='Anhalten';los()};
$('b-top').onclick=()=>{if(!bereit)return;stop();markiere(-1);top_=!top_;taste('b-top',top_);heim()};
$('b-fun').onclick=()=>{funZiel=funZiel?0:1;taste('b-fun',!!funZiel);los()};
$('b-dreh').onclick=()=>{dreh=!dreh;taste('b-dreh',dreh);los()};
$('r-h').oninput=e=>{if(!bereit)return;const v=e.target.value/100;if(k==='HAUS'){if(anim)return;oeffne(v);$('b-auf').textContent=v>.5?'Haus schließen':'Haus öffnen';clearTimeout(oeffne.k);const[y,p]=[V.st.yaw,Math.max(V.st.pitch,.17+v*.25)];if(!ziel||performance.now()-ziel.t>150){const z=V.passe(y,p,rand(),[-1.5,0,-1,20+v*14,12+v*12,15]);fahre(z,450)}}else{growT=1;V.st.grow=1;V.st.cut=.08+v*2.42;V.neu()}los()};
const zoom=f=>{if(!bereit||modus==='innen')return;ziel=null;V.st.dist=Math.max(5,Math.min(130,V.st.dist*f));los()};$('b-plus').onclick=()=>zoom(.85);$('b-minus').onclick=()=>zoom(1.18);
document.addEventListener('click',e=>{const b=e.target.closest('[data-k],[data-r],[data-i]');if(!b)return;if(b.dataset.i!=null){if(bereit)innen(+b.dataset.i);return}if(b.dataset.r!=null){if(!bereit)return;const i=+b.dataset.r;if(modus==='innen'){innen(i);return}stop();if(raumLock===i){markiere(-1);heim()}else{markiere(i);const q=raumKasten(k,i);fahre(V.passe(grund()[0],1.05,1.4,[q[0]-.5,q[1],q[2]-.5,q[3]+.5,q[1]+1.2,q[5]+.5]))}}else if(!anim)wahl(b.dataset.k)});
// Drehen, Zoomen, Antippen
const pmin=()=>modus==='haus'?.03:.25,grenze=p=>modus==='innen'?Math.max(-.7,Math.min(.95,p)):Math.max(pmin(),Math.min(1.53,p));
const roh=e=>{const r=si.getBoundingClientRect();return V.wer(e.clientX-r.left,e.clientY-r.top)},treffer=e=>{const q=roh(e);return EINH[q]?q:EIGNER[q]||''};let hz=0;
{const P=new Map();let d0=0,weg=0;si.addEventListener('pointerdown',e=>{if(e.target.closest('button,label'))return;P.set(e.pointerId,[e.clientX,e.clientY]);si.setPointerCapture(e.pointerId);si.classList.add('zieht');weg=0;if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 si.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!bereit)return;if(!p){if(modus==='haus'&&e.pointerType==='mouse'&&!anim&&performance.now()-hz>70&&!e.target.closest('button,label')){hz=performance.now();const h=treffer(e);if(h!==V.st.hi){V.st.hi=h;si.classList.toggle('zeigt',!!h);LAB.forEach(l=>l.classList.toggle('hell',l.dataset.k===h));los()}}return}
  const dx=e.clientX-p[0],dy=e.clientY-p[1];weg+=Math.abs(dx)+Math.abs(dy);if(weg<5&&P.size<2)return;if(!anim)ziel=null;if(tour)stop();P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0)zoom(d0/d);d0=d;return}const f=modus==='innen'?.0042:-.006;V.st.yaw+=dx*f;V.st.pitch=grenze(V.st.pitch+dy*(modus==='innen'?-.004:.005));los()});
 const w=e=>{const da=P.delete(e.pointerId);d0=0;if(!P.size)si.classList.remove('zieht');if(da&&e.type==='pointerup'&&weg<6&&bereit&&modus==='we'&&!anim&&EINH[k].length>1){const q=roh(e),n=q&&(OBN[q]?1:EINH[k].includes(q)||q[0]==='T'?0:-2);if(n===0||n===1)setEbene(n===ebene?-1:n);else if(ebene>=0)setEbene(-1)}
  if(da&&e.type==='pointerup'&&weg<6&&bereit&&modus==='haus'&&!anim){const q=treffer(e);if(q)wohnung(q)}};si.addEventListener('pointerup',w);si.addEventListener('pointercancel',w);
 si.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(Math.exp(e.deltaY*.004))},{passive:false});
 si.addEventListener('keydown',e=>{if(!bereit||e.target!==si)return;const s=modus==='innen'?-1:1,q={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08*s],ArrowDown:[0,-.08*s]}[e.key];if(q){e.preventDefault();ziel=null;V.st.yaw+=q[0];V.st.pitch=grenze(V.st.pitch+q[1]);los()}else if(e.key==='+')zoom(.9);else if(e.key==='-')zoom(1.1)})}
function groesse(){const d=Math.min(devicePixelRatio||1,innerWidth<700?1.75:2),w=Math.round(si.clientWidth*d),h=Math.round(si.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;return true}}
const AUG=()=>0,PIN={WE01:[0,1.9,12.2],WE02:[-1,1.3,11],WE03:[-1.3,1.3,3],WE04:[-1,1.3,11],WE05:[-1.3,1.3,3],WE06:[-1,1.3,11],WE07:[-1.3,1.3,3],WE08:[23,2.4,11],WE09:[36.4,2.6,6]},PIN2={WE01:[8,1.6,12],WE02:[3,1.6,12],WE03:[3,1.6,1.6],WE04:[3,1.6,12],WE05:[3,1.6,1.6],WE06:[3,1.6,11],WE07:[8.5,2.0,1.5],WE08:[25,1.6,11],WE09:[34,1.6,8]};
function beschrifte(){if(modus==='innen')return;const W=si.clientWidth,H=si.clientHeight,U=si.querySelector('.leiste').offsetHeight,belegt=[];LAB.forEach((l,i)=>{let p;if(k==='HAUS'){const q=KEYS[i],o=versatz(q),a=PIN[q],c=PIN2[q],m=(j)=>a[j]+(c[j]-a[j])*expl;p=V.ort(m(0)+o[0],m(1)+o[1],m(2)+o[2])}else{const r=RL[k][i],q=TK(k,i)[0];p=V.ort(r[4],.3+DY(q),r[5]);if(ebene>=0&&(OBN[q]?1:0)!==ebene)p=[-999,-999]}
  const w=l.offsetWidth,h=l.offsetHeight,x=p[0]-w/2,y=p[1]-h/2,b=[x,y,x+w,y+h];let ok=x>2&&y>(k==='HAUS'?6:50)&&x+w<W-2&&y+h<H-U&&!belegt.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);if(raumLock>=0&&k!=='HAUS')ok=ok&&i===raumLock;if(film||anim||(k!=='HAUS'&&V.st.cut<.5&&growT<1))ok=false;if(k==='HAUS'&&expl<.3)ok=ok&&V.st.hi===KEYS[i];if(ok)belegt.push(b);l.classList.toggle('aus',!ok);l.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`})}
let letzte=0;function los(){if(!lauf&&bereit){letzte=0;lauf=requestAnimationFrame(zeichne)}}
function zeichne(t){lauf=0;const dt=letzte?Math.min(60,t-letzte):16;letzte=t;let weiter=false;const st=V.st;groesse();const ez=(x,ms)=>{const u=Math.min(1,Math.max(0,(performance.now()-x)/ms));return[u,u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2]};
 if(ziel){const[u,e]=ez(ziel.t,ziel.ms);for(const q of ziel.F)st[q]=ziel.a[q]+(ziel.z[q]-ziel.a[q])*e;if(u<1)weiter=true;else ziel=null}
 if(anim){const[u,e]=ez(anim.t,anim.ms);const a=anim;a.f(e);if(u<1)weiter=true;else{anim=null;ziel=null;a.fertig&&a.fertig();weiter=true}}
 if(growT<1){growT=Math.min(1,growT+dt/1500);const a=Math.min(1,growT*1.7),b=Math.max(0,growT*1.7-.7);st.cut=.03+1.17*(1-Math.pow(1-a,3));st.grow=Math.max(.02,1-Math.pow(1-b,3));V.neu();weiter=true}
 if(film){st.T=(performance.now()-film)/1000;V.neu();weiter=true;if(st.T>FILM.ende)filmAus()}
 if(Math.abs(st.fun-funZiel)>.01){st.fun+=(funZiel-st.fun)*Math.min(1,dt/160);weiter=true}else st.fun=funZiel;
 if(dreh&&!ziel&&!tour&&!anim&&sichtbar){st.yaw+=dt*.00022;weiter=true}
 V.male();beschrifte();if(weiter){lauf=lauf||requestAnimationFrame(zeichne)}else if(!lauf)letzte=0}
let sichtbar=false,start=false;
async function beginne(){if(start)return;start=true;try{groesse();V=Betrachter(cv);V.luftbild('/dieburger-v1/umgebung2.webp').then(()=>{try{V.neu();V.male()}catch(e){}})}catch(e){V=null;console.error(e.message)}
 if(!V){$('lade').textContent='3D wird von diesem Gerät nicht unterstützt. Die Bilder der Wohnungen finden Sie weiter unten.';return}
 for(let i=0;i<TEIL.length;i++){$('lade').textContent=`3D-Modell wird aufgebaut, ${Math.round(i/TEIL.length*100)} %`;await new Promise(r=>setTimeout(r,12));V.netz(TEIL[i])}
 bereit=true;const n=k;if(n==='HAUS')haus();else{k='HAUS';modus='haus';setBg();buehne();const[y,p]=grund();Object.assign(V.st,V.passe(y,p,rand(),KZ));wohnung(n)}si.classList.add('da')}
tafel();stop();$('r-h').value=0;
const io=new IntersectionObserver(e=>{sichtbar=e[0].isIntersecting;if(sichtbar){beginne();if(dreh)los()}},{rootMargin:'300px'});io.observe(si);
let bw=0;const ro=new ResizeObserver(()=>{if(bereit&&modus!=='innen'&&!anim){if(!ziel&&!tour&&raumLock<0&&si.clientWidth!==bw&&groesse()!==9)Object.assign(V.st,V.passe(V.st.yaw,V.st.pitch,rand(),k==='HAUS'?(expl>.5?KV:KZ):ebKast()));los()}else if(bereit)los();bw=si.clientWidth});ro.observe(si);
}
