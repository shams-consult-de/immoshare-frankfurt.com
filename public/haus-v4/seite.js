{
const $=i=>document.getElementById(i),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEYS=['WE01','WE02','WE03','WE04','WE05','WE06','WE07'],fz=(n,s=2)=>n.toLocaleString('de-DE',{minimumFractionDigits:s,maximumFractionDigits:s});
const FN=['','Wohnen','Kochen','Schlafen','Bad','Flur','Freisitz','Arbeiten und Abstellen'],FC=['','#f0cf83','#ea9d72','#a5bedb','#8cc4c4','#d5d1c8','#b2cf93','#cba9d8'];
$('reiter').innerHTML=`<button role="tab" data-k="HAUS"><b>Ganzes Haus</b><span>7 Wohnungen</span></button>`+KEYS.map(k=>`<button role="tab" data-k="${k}"><b>WE ${k.slice(2)}</b><span>${fz(WE[k].wf)} m²</span></button>`).join('');
$('wg').innerHTML=KEYS.map(k=>`<div><a href="#grundrisse" data-k="${k}"><div class="b"><img loading="lazy" src="/haus-v4/bilder/${k}_Plan.webp?v=3" alt="Möblierter Grundriss ${WE[k].n}"></div><div class="z"><h3>${WE[k].n}</h3><b>${fz(WE[k].wf)} m²</b></div><small>${WE[k].zi} Zimmer · ${WE[k].lage}</small></a><button class="bw" data-bew="${k}">Interesse an ${WE[k].n}</button></div>`).join('');
// Energie
const E=[['dach','Neues Dach','U-Wert ≤ 0,21','Das Dach des Hauptgebäudes wird abgebrochen und als gedämmtes Dachgeschoss mit Gauben neu aufgebaut.'],['wand','Gedämmte Fassade','16 cm','Wärmedämmverbundsystem mit 18 cm Gesamtstärke, Wärmeleitstufe 035.'],['fen','Neue Fenster','U-Wert ≤ 1,3','Zweifachverglasung, viele Fenster bodentief mit französischem Balkon.'],['kel','Kellerdecke','8 cm','Dämmung unter der Decke, für wärmere Böden im Erdgeschoss.'],['wp','Luft-Wasser-Wärmepumpe','13 kW','Rechnerisch stammen rund 65 % der Energie zum Heizen aus Umweltwärme.'],['pv','Photovoltaik','8,7 kWp','Rund 48 m² Module auf dem Hauptgebäude mit 5 kWh Batteriespeicher. Weitere Module auf dem Nebengebäude sind vorgesehen.'],['hk','Neue Heizkörper','niedrige Temperatur','Größere Heizkörper für niedrige Vorlauftemperaturen, passend zur Wärmepumpe.']];
$('eliste').innerHTML=E.map(e=>`<li><button data-e="${e[0]}" aria-pressed="false"><b>${e[1]}</b><em>${e[2]}</em><span>${e[3]}</span></button></li>`).join('');
{const r=(x,y,w,h,f,c='',e='')=>`<rect class="${c}" x="${x}" y="${-y-h}" width="${w}" height="${h}" fill="${f}" ${e}/>`,p=(d,f,c='',e='')=>`<path class="${c}" d="${d}" fill="${f}" ${e}/>`;let s='';
 const an='#16180f',wand='#fbfaf5',oak='#c79a62';
 s+=r(-1.6,-2.8,30.4,2.8,'#b9b79f')+r(-1.6,-.12,30.4,.12,'#8f8d78');
 s+=r(.35,-1.9,8.8,1.9,'#d6d4c3','t')+r(.35,-.0,8.8,.28,'#e3a64a','t kel');
 // Hof hinten
 s+=r(9.5,0,8.6,4.0,'#dedcd3','t')+r(9.5,4.0,6.4,3.1,'#e8e6de','t');
 // Haupthaus
 s+=r(0,0,9.5,7.1,wand,'t')+r(-.18,.0,.18,7.1,'#e3a64a','t wand')+r(9.5,0,.18,7.1,'#e3a64a','t wand');
 for(let i=0;i<6;i++)for(const x of[0,8.75])s+=r(x+(x?.0:0),.95+i*1.02,i%2?.55:.75,.98,'#efede5','t','stroke="#c9c7be" stroke-width=".03"');
 s+=r(0,3.95,9.5,.16,'#efede5','t')+r(0,6.95,9.5,.16,'#efede5','t');
 s+=p('M-.15 -7.1L4.75 -11.65L9.65 -7.1Z',wand,'t')+r(-.55,9.15,2.8,.22,an,'t dach')+r(7.25,9.15,2.8,.22,an,'t dach')+r(-.1,7.1,1.9,2.1,wand,'t')+r(7.7,7.1,1.9,2.1,wand,'t');
 s+=p('M-.5 -6.95L4.75 -11.9L10 -6.95L9.62 -6.95L4.75 -11.45L-.12 -6.95Z',an,'t dach')+p('M.15 -7.1L4.75 -11.35L9.35 -7.1L8.95 -7.1L4.75 -10.98L.55 -7.1Z','#e3a64a','t dach');
 const F=(x,y,w,h,g=1)=>r(x,y,w,h,an,'t fen')+r(x+.07,y+.07,w/2-.1,h-.14,'#bcd3da','t fen')+r(x+w/2+.03,y+.07,w/2-.1,h-.14,'#bcd3da','t fen')+(g?Array.from({length:9},(_,i)=>r(x+.04+i*(w-.1)/8,y,.035,.9,an,'t')).join('')+r(x-.03,y+.88,w+.06,.05,an,'t'):'');
 for(const y of[.86,4.18])for(const x of[2.15,5.75])s+=F(x,y,1.25,2.05);s+=F(4.12,7.05,1.25,2.05);
 for(const[x,y]of[[1.1,.98],[4.3,.98],[1.1,4.3],[4.3,4.3]]){s+=r(x,y,.8,.62,'#c4532f','t hk');for(let i=1;i<6;i++)s+=r(x+i*.133,y+.05,.03,.52,'#fff6','t hk')}
 // Balkone, Treppe
 for(const y of[.7,3.98,6.85]){s+=r(9.55,y,2.45,.17,an,'t');for(let i=0;i<=14;i++)s+=r(9.6+i*.165,y+.17,.035,.95,an,'t');s+=r(9.55,y+1.1,2.45,.05,an,'t')}
 for(const x of[9.65,11.9])s+=r(x,0,.1,6.9,an,'t');
 for(const[x,y,X,Y]of[[12,.8,14.9,2.6],[14.9,2.6,12,4.1],[12,4.1,14.9,5.5],[14.9,5.5,12,7]])s+=`<path class="t" d="M${x} ${-y}L${X} ${-Y}" stroke="${an}" stroke-width=".22"/><path class="t" d="M${x} ${-y-1}L${X} ${-Y-1}" stroke="${an}" stroke-width=".05"/>`;
 s+=r(14.9,2.5,1.2,.17,an,'t')+r(14.9,5.4,1.2,.17,an,'t')+r(15.95,0,.1,5.5,an,'t');
 // Nebengebäude
 s+=r(18.05,0,5.35,4.85,wand,'t')+r(23.4,0,3.5,2.9,wand,'t')+r(23.3,2.85,3.7,.14,an,'t')+p('M18.05 -4.8L20.72 -6.9L23.4 -4.8Z',wand,'t')+p('M17.55 -4.35L20.72 -7.1L23.9 -4.35L23.5 -4.35L20.72 -6.72L17.95 -4.35Z',an,'t dach')+r(17.87,0,.18,4.4,'#e3a64a','t wand')+r(26.9,0,.18,2.9,'#e3a64a','t wand');
 s+=F(20.2,3.65,.95,1.2,0)+F(18.95,.95,.95,1.1,0)+F(21.4,.95,.95,1.1,0)+r(24,0,2.4,1.95,'#b7bbb0','t');for(let i=1;i<9;i++)s+=r(24,i*.21,2.4,.03,'#8f948a','t');
 // PV
 const pv=(x,y,X,Y,n)=>{let q='';for(let i=0;i<n;i++){const a=(i+.06)/n,b=(i+.94)/n;q+=`<path class="t pv" d="M${x+(X-x)*a} ${-(y+(Y-y)*a)}L${x+(X-x)*b} ${-(y+(Y-y)*b)}" stroke="#1f4e86" stroke-width=".2"/>`}return q};
 s+=pv(5.05,11.85,7.55,9.5,3)+pv(4.45,11.85,1.95,9.5,3)+pv(20.95,7.12,23.6,4.82,3)+pv(20.49,7.12,17.84,4.82,3);
 // Wärmepumpe
 s+=r(12.6,0,1.5,1.25,'#f7f7f3','t wp','stroke="#2b3032" stroke-width=".06"')+`<circle class="t wp" cx="13.2" cy="-.63" r=".45" fill="${an}"/><path class="t wp" d="M12.85 -.63H13.55M13.2 -.98V-.28" stroke="#fff" stroke-width=".08"/>`+r(6.9,-1.75,1.1,1.55,'#c4532f','t wp')+r(5.4,-1.75,1.0,1.2,'#1f4e86','t pv');
 s+=`<path class="t wp flow" d="M12.6 -.3H10.6V.95H8" fill="none" stroke="#c4532f" stroke-width=".13"/><path class="t hk flow" d="M7.4 .2V-.75H2.2M7.4 -.75V-4.05H2.2" fill="none" stroke="#c4532f" stroke-width=".11"/>`;
 $('esvg').innerHTML=s;
 const wahl=k=>{const sv=$('esvg');sv.classList.toggle('an',!!k);sv.querySelectorAll('.t').forEach(n=>n.classList.toggle('on',n.classList.contains(k)));document.querySelectorAll('[data-e]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===k))};let akt='';
 document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>wahl(akt=akt===b.dataset.e?'':b.dataset.e))}
// 3D
let V=null,k='HAUS',modus='haus',ziel=null,tour=0,tz=null,top_=false,dreh=false,expl=0,bereit=false,LAB=[],lauf=0,funZiel=0,growT=1,raumLock=-1,abend=false,anim=null,schT=0;
const cv=$('cv'),si=$('sicht'),TEIL=Object.keys(TEILE),HELL=[.9451,.9451,.9176,1],TAG=[.80,.875,.925,1],NACHT=[.13,.155,.24,1];
const LIFT=3.4,versatz=q=>{const[l,s]=TEILE[q];return[s===2?expl*.9:0,(HOEHE[q]||0)+(q==='UM'?0:l*expl*LIFT),s===3?-expl*1.6:0]},null3=()=>[0,0,0];
const raumKasten=(q,i)=>{const r=WE[q].rooms[i],P=[];for(const f of[...GEO[q].floors,...GEO[q].out])if((r[3]===6)===(GEO[q].out.includes(f))&&f.id===r[0])P.push(...f.p);const x=P.map(p=>p[0]),z=P.map(p=>p[1]);return[Math.min(...x),0,Math.min(...z),Math.max(...x),1,Math.max(...z)]};
const grund=()=>k==='HAUS'?[expl>.5?.5:-.6,expl>.5?.4:.17]:[k==='WE06'||k==='WE07'?.2:-.2,1.08];
const setBg=()=>{V.st.bg=abend?NACHT:modus==='innen'?TAG:HELL;V.st.nacht=abend?1:0;si.classList.toggle('nacht',abend);si.classList.toggle('innen',modus==='innen');si.classList.toggle('we',modus==='we')};
$('b-mehr').onclick=()=>{const l=si.querySelector('.leiste'),a=l.classList.toggle('auf');$('b-mehr').setAttribute('aria-expanded',a);$('b-mehr').textContent=a?'Weniger':'Mehr'};
function tafel(){const t=$('tafel');document.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===k));
 document.querySelectorAll('.leiste [data-m]').forEach(b=>b.hidden=!b.dataset.m.split(' ').includes(modus));$('r-t').textContent=modus==='haus'?'Geschosse öffnen':'Wandhöhe';$('b-zu').textContent=modus==='innen'?'Zum Grundriss':'Zum ganzen Haus';
 if(k==='HAUS'){$('titel').innerHTML='Ganzes Haus<span>Wohnung antippen und hineingehen</span>';t.innerHTML=`<h3>Sieben Wohnungen</h3><div class="m">434,99 m²</div><p>Wohnfläche gesamt laut Bauantrag</p><ul class="rl">${KEYS.map(q=>`<li><button data-k="${q}"><span>${WE[q].n}<span class="s">${WE[q].zi} Zimmer · ${WE[q].lage}</span></span><b>${fz(WE[q].wf)} m²</b></button></li>`).join('')}</ul>`}
 else{const w=WE[k];$('titel').innerHTML=`${w.n}<span>${w.lage}</span>`;t.innerHTML=`<h3>${w.n} · ${w.zi} Zimmer</h3><div class="m">${fz(w.wf)} m²</div><p>Wohnfläche einschließlich ${w.rooms.find(r=>r[3]===6)[1]} zur Hälfte${k==='WE07'?'. Die Dachterrasse ist über sieben Stufen aus dem Arbeitszimmer erreichbar.':''}</p><ul class="rl">${w.rooms.map((r,i)=>`<li><button data-r="${i}" aria-pressed="false"><i style="background:${FC[r[3]]}"></i><span>${r[1]}</span></button></li>`).join('')}</ul><button class="bwt" data-bew="${k}">Interesse an ${w.n}</button>`}
 $('labs').innerHTML=modus==='innen'?'':k==='HAUS'?KEYS.map(q=>`<button class="lab w aus" data-k="${q}">WE ${q.slice(2)}<span>${fz(WE[q].wf)} m²</span></button>`).join(''):WE[k].rooms.map((r,i)=>`<button class="lab r aus" data-i="${i}" aria-label="${r[1]} von innen ansehen">${r[1]}</button>`).join('');LAB=[...$('labs').children]}
function markiere(i){raumLock=i;if(V)V.st.room=modus==='innen'?-1:i;document.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===i))}
function fahre(z,ms=1100,F=['yaw','pitch','tx','ty','tz','dist']){const a={...V.st};let d=z.yaw-a.yaw;d=((d+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;ziel={a,z:{...z,yaw:a.yaw+d},F,t:performance.now(),ms:ruhig?1:ms};los()}
function spiele(ms,f,fertig){anim={t:performance.now(),ms:ruhig?1:ms,f,fertig};los()}
const rand=()=>{const H=si.clientHeight,b=si.querySelector('.leiste').offsetHeight;V.st.oy=(b-(modus==='haus'?60:34))/H;return H/(H-b-(modus==='haus'?60:34))*1.04};
const heim=ms=>{const[y,p]=top_?[0,1.5]:grund();fahre(V.passe(y,p,rand()),ms)};
let film=0;
function filmAus(){if(!film)return;film=0;if(V){V.st.T=99;V.neu()}$('b-film').setAttribute('aria-pressed',false);$('b-film').textContent='Einrichten';los()}
function stop(){filmAus();tour=0;clearTimeout(tz);$('b-tour').setAttribute('aria-pressed',false);$('b-tour').textContent='Rundgang starten'}
const taste=(b,v)=>$(b).setAttribute('aria-pressed',v);
function buehne(){V.zeige(TEIL,versatz);V.st.cut=9;V.st.grow=1;for(const m of V.liste())if(GEO[m.k])m.cut=WANDH[m.k]}
// Schieberegler: Geschosse und Dächer auseinanderziehen
function oeffne(v,ms){const a=expl;if(!ms){expl=v;V.versatz(versatz,performance.now()-schT>110);if(performance.now()-schT>110)schT=performance.now();clearTimeout(oeffne.t);oeffne.t=setTimeout(()=>{V.neu();los()},130);los();return}
 spiele(ms,e=>{expl=a+(v-a)*e;$('r-h').value=expl*100;const s=performance.now()-schT>110;if(s)schT=performance.now();V.versatz(versatz,s)},()=>{expl=v;V.versatz(versatz);$('b-auf').textContent=expl>.5?'Haus schließen':'Haus öffnen'});const e0=expl;expl=v;const[y,p]=grund();const L=V.liste();for(const m of L)m.off=versatz(m.k);const z=V.passe(y,p,rand());expl=e0;for(const m of L)m.off=versatz(m.k);fahre(z,ms)}
function haus(von){stop();k='HAUS';modus='haus';markiere(-1);top_=false;taste('b-top',false);tafel();if(!bereit)return;setBg();V.st.innen=0;V.st.hi='';growT=1;V.st.fun=funZiel=0;taste('b-fun',false);buehne();$('r-h').value=expl*100;$('b-auf').textContent=expl>.5?'Haus schließen':'Haus öffnen';
 const[y,p]=grund();if(von&&!ruhig){const o=versatz(von),c=V.st.cut_||1.2;V.st.tx+=o[0];V.st.ty+=o[1];V.st.tz+=o[2];const z=V.passe(y,p,rand());spiele(1300,e=>{for(const m of V.liste()){if(m.k===von)m.cut=c+(WANDH[von]-c)*e;else m.a=Math.max(0,e*1.5-.5)}V.neu()},()=>{for(const m of V.liste())m.a=1;V.neu()});fahre(z,1300)}
 else{Object.assign(V.st,V.passe(y,p,rand()))}los()}
function wohnung(n,flug){stop();const alt=modus,ausHaus=k==='HAUS';k=n;modus='we';markiere(-1);top_=false;taste('b-top',false);tafel();if(!bereit)return;setBg();V.st.innen=0;V.st.hi='';V.st.fov=.44;
 const fertig=()=>{V.zeige([n],null3);V.st.cut=1.2;V.st.grow=1;$('r-h').value=46;const[y,p]=grund();Object.assign(V.st,V.passe(y,p,rand()));V.neu();los()};
 if(!ausHaus||ruhig||alt==='innen'){fertig();if(!ruhig&&alt!=='innen'){const[y,p]=grund(),e=V.passe(y,p,rand());V.st.yaw-=.5;V.st.dist*=1.12;V.st.pitch-=.12;fahre(e,1300);V.st.cut=.03;V.st.grow=.02;growT=0}return}
 // aus dem Haus heraus: alles andere blendet aus, Wände senken sich
 const o=versatz(n),[y,p]=grund(),b=V.kasten(n,1.2),z=V.passe(y,p,rand(),b);z.tx+=o[0];z.ty+=o[1];z.tz+=o[2];const L=V.liste();spiele(1500,e=>{for(const m of L){if(m.k===n)m.cut=WANDH[n]+(1.2-WANDH[n])*Math.max(0,e*1.4-.4);else m.a=Math.max(0,1-e*1.7)}V.neu()},fertig);fahre(z,1500)}
const wahl=n=>n==='HAUS'?haus(k!=='HAUS'&&modus==='we'?k:0):(n===k&&modus==='we'?0:(anim?.fertig?.(),anim=null,wohnung(n)));
// Innenansicht: im Raum stehen und umsehen
function innen(i){stop();const neu=modus!=='innen';modus='innen';if(neu)tafel();markiere(i);raumLock=i;const r=WE[k].rooms[i];$('titel').innerHTML=`${r[1]}<span>${WE[k].n} · ziehen zum Umsehen</span>`;
 const los2=()=>{setBg();const s=standpunkt(k,i,V.punkte(k));if(neu){expl=0;buehne();V.nur(k)}V.st.innen=1;Object.assign(V.st,{ex:s.x,ez:s.z,ey:HOEHE[k]+1.5,yaw:s.yaw,pitch:.2});V.neu();los();cv.style.opacity=''};
 ziel=null;anim=null;if(ruhig){los2();return}cv.style.opacity=0;setTimeout(los2,260)}
const naechster=d=>{const n=WE[k].rooms.length;innen((raumLock+d+n)%n)};
$('b-vor').onclick=()=>naechster(1);$('b-rueck').onclick=()=>naechster(-1);
$('b-innen').onclick=()=>{if(bereit)innen(raumLock>=0?raumLock:0)};
$('b-zu').onclick=()=>{if(!bereit)return;modus==='innen'?wohnung(k):haus(k)};
$('b-auf').onclick=()=>{if(bereit&&!anim)oeffne(expl>.5?0:1,1900)};
$('b-abend').onclick=()=>{if(!bereit)return;abend=!abend;taste('b-abend',abend);setBg();los()};
function schritt(i){const w=WE[k];if(!tour)return;if(i>=w.rooms.length){markiere(-1);stop();heim();return}markiere(i);const b=raumKasten(k,i),e=.5;const g=grund();fahre(V.passe(g[0]+(i%2?.22:-.12),1.0,1.25,[b[0]-e,0,b[2]-e,b[3]+e,1.2,b[5]+e]),1300);tz=setTimeout(()=>schritt(i+1),ruhig?2200:3100)}
$('b-tour').onclick=()=>{if(!bereit)return;if(tour){stop();markiere(-1);heim();return}tour=1;taste('b-tour',true);$('b-tour').textContent='Anhalten';schritt(0)};
$('b-film').onclick=()=>{if(!bereit)return;if(film){stop();heim();return}stop();markiere(-1);top_=false;taste('b-top',false);growT=1;V.st.grow=1;V.st.cut=1.4;$('r-h').value=55;if(ruhig){V.neu();heim();return}
 const[y,p]=grund(),e=V.passe(y*.5,p+.06,rand());Object.assign(V.st,V.passe(y*2.4,p-.16,rand()));V.st.T=0;film=performance.now();fahre(e,FILM.ende*1000);taste('b-film',true);$('b-film').textContent='Anhalten';los()};
$('b-top').onclick=()=>{if(!bereit)return;stop();markiere(-1);top_=!top_;taste('b-top',top_);heim()};
$('b-fun').onclick=()=>{funZiel=funZiel?0:1;taste('b-fun',!!funZiel);los()};
$('b-dreh').onclick=()=>{dreh=!dreh;taste('b-dreh',dreh);los()};
$('r-h').oninput=e=>{if(!bereit)return;const v=e.target.value/100;if(k==='HAUS'){if(anim)return;oeffne(v);$('b-auf').textContent=v>.5?'Haus schließen':'Haus öffnen';clearTimeout(oeffne.k);const[y,p]=[V.st.yaw,Math.max(V.st.pitch,.17+v*.25)];if(!ziel||performance.now()-ziel.t>150){const z=V.passe(y,p,rand());fahre(z,450)}}else{growT=1;V.st.grow=1;V.st.cut=.08+v*2.42;V.neu()}los()};
const zoom=f=>{if(!bereit||modus==='innen')return;ziel=null;V.st.dist=Math.max(5,Math.min(95,V.st.dist*f));los()};$('b-plus').onclick=()=>zoom(.85);$('b-minus').onclick=()=>zoom(1.18);
document.addEventListener('click',e=>{const b=e.target.closest('[data-k],[data-r],[data-i]');if(!b)return;if(b.dataset.i!=null){if(bereit)innen(+b.dataset.i);return}if(b.dataset.r!=null){if(!bereit)return;const i=+b.dataset.r;if(modus==='innen'){innen(i);return}stop();if(raumLock===i){markiere(-1);heim()}else{markiere(i);const q=raumKasten(k,i);fahre(V.passe(grund()[0],1.05,1.4,[q[0]-.5,0,q[2]-.5,q[3]+.5,1.2,q[5]+.5]))}}else if(!anim)wahl(b.dataset.k)});
// Drehen, Zoomen, Antippen
const pmin=()=>modus==='haus'?.03:.25,grenze=p=>modus==='innen'?Math.max(-.7,Math.min(.95,p)):Math.max(pmin(),Math.min(1.53,p));
const treffer=e=>{const r=si.getBoundingClientRect(),q=V.wer(e.clientX-r.left,e.clientY-r.top);return GEO[q]?q:EIGNER[q]||''};let hz=0;
{const P=new Map();let d0=0,weg=0;si.addEventListener('pointerdown',e=>{if(e.target.closest('button,label'))return;P.set(e.pointerId,[e.clientX,e.clientY]);si.setPointerCapture(e.pointerId);si.classList.add('zieht');weg=0;if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 si.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!bereit)return;if(!p){if(modus==='haus'&&e.pointerType==='mouse'&&!anim&&performance.now()-hz>70&&!e.target.closest('button,label')){hz=performance.now();const h=treffer(e);if(h!==V.st.hi){V.st.hi=h;si.classList.toggle('zeigt',!!h);LAB.forEach(l=>l.classList.toggle('hell',l.dataset.k===h));los()}}return}
  const dx=e.clientX-p[0],dy=e.clientY-p[1];weg+=Math.abs(dx)+Math.abs(dy);if(weg<5&&P.size<2)return;if(!anim)ziel=null;if(tour)stop();P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0)zoom(d0/d);d0=d;return}const f=modus==='innen'?.0042:-.006;V.st.yaw+=dx*f;V.st.pitch=grenze(V.st.pitch+dy*(modus==='innen'?-.004:.005));los()});
 const w=e=>{const da=P.delete(e.pointerId);d0=0;if(!P.size)si.classList.remove('zieht');if(da&&e.type==='pointerup'&&weg<6&&bereit&&modus==='haus'&&!anim){const q=treffer(e);if(q)wohnung(q)}};si.addEventListener('pointerup',w);si.addEventListener('pointercancel',w);
 si.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(Math.exp(e.deltaY*.004))},{passive:false});
 si.addEventListener('keydown',e=>{if(!bereit||e.target!==si)return;const s=modus==='innen'?-1:1,q={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08*s],ArrowDown:[0,-.08*s]}[e.key];if(q){e.preventDefault();ziel=null;V.st.yaw+=q[0];V.st.pitch=grenze(V.st.pitch+q[1]);los()}else if(e.key==='+')zoom(.9);else if(e.key==='-')zoom(1.1)})}
function groesse(){const d=Math.min(devicePixelRatio||1,innerWidth<700?1.75:2),w=Math.round(si.clientWidth*d),h=Math.round(si.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;return true}}
const PIN={WE01:[5,2.2,12.8],WE02:[.6,2.2,3.5],WE03:[5,2.4,12.8],WE04:[.6,2.4,3.5],WE05:[5.4,1.9,12.6],WE06:[21.5,1.9,13],WE07:[21.3,1.5,13]},PIN2={WE01:[8,1.6,9.5],WE02:[14,1.6,3.4],WE03:[8,1.6,9.5],WE04:[14,1.6,3.4],WE05:[9.6,1.4,8.4],WE06:[21.5,1.4,9],WE07:[24.6,1.6,12.6]};
function beschrifte(){if(modus==='innen')return;const W=si.clientWidth,H=si.clientHeight,U=si.querySelector('.leiste').offsetHeight,belegt=[];LAB.forEach((l,i)=>{let p;if(k==='HAUS'){const q=KEYS[i],o=versatz(q),a=PIN[q],c=PIN2[q],m=(j)=>a[j]+(c[j]-a[j])*expl;p=V.ort(m(0)+o[0],m(1)+o[1],m(2)+o[2])}else{const r=WE[k].rooms[i];p=V.ort(r[4],.3,r[5])}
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
async function beginne(){if(start)return;start=true;try{groesse();V=Betrachter(cv);V.luftbild('/haus-v4/umgebung2.webp').then(()=>{try{V.neu();V.male()}catch(e){}})}catch(e){V=null;console.error(e.message)}
 if(!V){$('lade').textContent='3D wird von diesem Gerät nicht unterstützt. Die Bilder der Wohnungen finden Sie weiter unten.';return}
 for(let i=0;i<TEIL.length;i++){$('lade').textContent=`3D-Modell wird aufgebaut, ${Math.round(i/TEIL.length*100)} %`;await new Promise(r=>setTimeout(r,12));V.netz(TEIL[i])}
 bereit=true;const n=k;if(n==='HAUS')haus();else{k='HAUS';modus='haus';setBg();buehne();const[y,p]=grund();Object.assign(V.st,V.passe(y,p,rand()));wohnung(n)}si.classList.add('da')}
tafel();stop();$('r-h').value=0;
const io=new IntersectionObserver(e=>{sichtbar=e[0].isIntersecting;if(sichtbar){beginne();if(dreh)los()}},{rootMargin:'300px'});io.observe(si);
let bw=0;const ro=new ResizeObserver(()=>{if(bereit&&modus!=='innen'&&!anim){if(!ziel&&!tour&&raumLock<0&&si.clientWidth!==bw)Object.assign(V.st,V.passe(V.st.yaw,V.st.pitch,rand()));los()}else if(bereit)los();bw=si.clientWidth});ro.observe(si);
}
