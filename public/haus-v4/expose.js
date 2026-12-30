/* Exposé auf Anfrage: kurzes Formular, Versand über denselben Maildienst wie shams-consult.de. Klappt das nicht, wird eine E-Mail vorbereitet. */
(()=>{if(window.__expose)return;window.__expose=1;
const an='info@immoshare-frankfurt.com',P={dieburger:'Dieburger Straße',taunus:'Projekt Taunus 2',beide:'Beide Projekte'},R=['Investor','Mietinteressent','Projektpartner oder Projektentwickler','Etwas anderes'];
const hier=/taunus/.test(location.pathname)?'taunus':/dieburger/.test(location.pathname)?'dieburger':'';
const DIENST='https://email.nordible.co/api/send-email',KENN='shams-consult';
async function senden(o){const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);try{const a=await fetch(DIENST,{method:'POST',headers:{'Content-Type':'application/json','x-client-id':KENN},signal:c.signal,body:JSON.stringify({clientId:KENN,brochureDownload:false,phone:'Nicht angegeben',...o})}),d=await a.json().catch(()=>({}));return a.ok&&d.success!==false}catch{return false}finally{clearTimeout(t)}}
const s=document.createElement('style');s.textContent='#exdlg{width:min(680px,100vw);height:fit-content;max-height:100dvh}#exdlg .innen2{overflow:auto;padding:22px clamp(20px,4vw,34px) 30px}#exdlg .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}#exdlg [disabled]{opacity:.6;cursor:wait}#exdlg .innen2>p{margin:0 0 18px;line-height:1.55;color:var(--mut)}#exdlg .afo{background:none;padding:0;border-radius:0}#exdlg .knopf svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}@media(max-width:560px){#exdlg{width:100vw;height:100dvh}}button.lkn{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:4px;text-align:left}.dreiw .lk button.lkn{font-weight:700;color:var(--ink)}button.knopf{cursor:pointer;font-family:inherit}';document.head.append(s);
const D=document.createElement('dialog');D.id='exdlg';D.setAttribute('aria-labelledby','ext');document.body.append(D);
const f=(l,i,g)=>'<label class="f'+(g?' g':'')+'">'+l+i+'<span class="fe2" role="alert"></span></label>',opt=(a,w)=>a.map(([v,t])=>'<option value="'+v+'"'+(v===w?' selected':'')+'>'+t+'</option>').join('');
const setz=(i,t)=>{const b=i.closest('.f,.hk2');b.classList.toggle('ff',!!t);i.setAttribute('aria-invalid',t?'true':'false');b.querySelector('.fe2').textContent=t};
const zu=()=>D.close();
function auf(p,r){D.innerHTML='<div class="dk0"><h2 id="ext">Exposé anfordern</h2><button type="button" aria-label="Schließen" data-zu>×</button></div><div class="innen2"><p>Tragen Sie sich kurz ein. Sie bekommen das Exposé mit Grundrissen, Flächen und Visualisierungen als PDF per E-Mail, kostenlos und unverbindlich.</p><form class="afo" novalidate>'
+f('Projekt *','<select name="Projekt" required>'+opt([['','Bitte wählen'],...Object.entries(P).map(([,v])=>[v,v])],P[p]||'')+'</select>')
+f('Ich bin *','<select name="Ich bin" required>'+opt([['','Bitte wählen'],...R.map(v=>[v,v])],r||'')+'</select>')
+f('Name *','<input name="Name" type="text" required maxlength="120" autocomplete="name">')
+f('E-Mail *','<input name="E-Mail" type="email" required maxlength="120" autocomplete="email">')
+f('Firma','<input name="Firma" type="text" maxlength="120" autocomplete="organization">',1)
+f('Ihre Nachricht','<textarea name="Nachricht" maxlength="1200" placeholder="Freiwillig, zum Beispiel was Sie besonders interessiert"></textarea>',1)
+'<label class="hk2 g"><input type="checkbox" name="Datenschutz" required><span>Ich habe die <a href="/datenschutz" target="_blank">Datenschutzhinweise</a> gelesen. *<span class="fe2" role="alert"></span></span></label><p class="g" style="font-size:14.5px;color:var(--mut)">Ihre Angaben verwenden wir nur, um Ihnen das Exposé zu senden und Fragen dazu zu klären.</p><div class="hp" aria-hidden="true"><label>Webseite, bitte frei lassen<input type="text" data-hp tabindex="-1" autocomplete="off"></label></div><button class="knopf" type="submit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3ZM3 6l9 7 9-7"/></svg>Exposé anfordern</button></form></div>';
 if(!D.open)D.showModal();const F=D.querySelector('form'),e1=[...F.elements].find(i=>i.name&&!i.value);if(e1)e1.focus();
 F.addEventListener('input',e=>{if(e.target.closest('.ff')&&e.target.checkValidity())setz(e.target,'')});
 F.addEventListener('submit',async e=>{e.preventDefault();let erst=null;for(const i of F.elements){if(!i.name)continue;if(i.required&&i.type==='text')i.value=i.value.trim();const t=i.checkValidity()?'':i.validity.valueMissing?(i.type==='checkbox'?'Bitte bestätigen.':i.tagName==='SELECT'?'Bitte auswählen.':'Bitte ausfüllen.'):'Bitte eine gültige E-Mail-Adresse eintragen.';setz(i,t);if(t&&!erst)erst=i}
  if(erst){erst.focus();return}
  const w=n=>F.elements[n].value.trim(),Z=['Bitte senden Sie mir das Exposé.',''];for(const i of F.elements)if(i.name&&i.type!=='checkbox'&&i.value.trim())Z.push(i.name+': '+i.value.trim());Z.push('Datenschutzhinweise gelesen: Ja');
  const betr='Exposé-Anfrage: '+w('Projekt')+', '+w('Ich bin')+', '+w('Name'),txt=Z.join('\n');
  const kn=F.querySelector('button.knopf'),hp=F.querySelector('[data-hp]').value,mail=w('E-Mail');if(kn.disabled)return;kn.disabled=true;kn.lastChild.textContent='Wird gesendet';
  const ok=await senden({fullName:w('Name'),email:mail,projectType:'Exposé-Anfrage ImmoShare: '+w('Projekt')+', '+w('Ich bin'),description:Z.join('\n'),website_url:hp||undefined,honeypot:hp||undefined});
  if(ok){D.querySelector('.innen2>p').remove();F.innerHTML='<h3 class="g" tabindex="-1">Vielen Dank, Ihre Anfrage ist bei uns</h3><p class="g">Wir prüfen sie und senden Ihnen das Exposé per E-Mail an <b></b>. Sehen Sie bitte auch im Spam-Ordner nach.</p><button type="button" class="knopf g" data-zu>Schließen</button>';F.querySelector('b').textContent=mail;F.querySelector('h3').focus();return}
  F.innerHTML='<h3 class="g" tabindex="-1">Fast fertig: Bitte jetzt die E-Mail absenden</h3><p class="g">Ihre Anfrage ist als E-Mail vorbereitet. Sie kommt erst bei uns an, wenn Sie diese E-Mail absenden. Das Exposé erhalten Sie danach an Ihre E-Mail-Adresse.</p><a class="knopf g">E-Mail öffnen und absenden</a><p class="g">Öffnet sich kein E-Mail-Programm? Dann kopieren Sie den Text und senden ihn an <b>'+an+'</b>.</p><p class="g"><button type="button" class="neb2">Text kopieren</button> <span role="status"></span></p><div class="g txt"></div>';
  D.querySelector('.innen2>p').remove();
  F.querySelector('a.knopf').href='mailto:'+an+'?subject='+encodeURIComponent(betr)+'&body='+encodeURIComponent(txt.replace(/\n/g,'\r\n'));F.querySelector('.txt').textContent=txt;
  F.querySelector('.neb2').onclick=async()=>{const k=betr+'\n\n'+txt;try{await navigator.clipboard.writeText(k)}catch{const t=document.createElement('textarea');t.value=k;F.append(t);t.select();document.execCommand('copy');t.remove()}F.querySelector('[role=status]').textContent='Kopiert.'};
  F.querySelector('h3').focus()})}
D.addEventListener('click',e=>{if(e.target===D||e.target.closest('[data-zu]'))zu()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-expose]');if(a){e.preventDefault();auf(a.dataset.expose||hier,a.dataset.rolle)}});
/* Direkter Aufruf, zum Beispiel von shams-consult.de oder über eine frühere PDF-Adresse: /taunus-2?expose */
if(new URLSearchParams(location.search).has('expose'))auf(hier);
})();
