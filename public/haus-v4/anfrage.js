/* Anfrageformular der Startseite: bereitet eine E-Mail vor, speichert und überträgt selbst nichts. */
(()=>{const F=document.getElementById('afo');if(!F||F.dataset.an)return;F.dataset.an=1;
const an='info@immoshare-frankfurt.com',feld=n=>F.elements[n];
const meld=i=>i.validity.valueMissing?(i.type==='checkbox'?'Bitte bestätigen.':i.tagName==='SELECT'?'Bitte auswählen.':'Bitte ausfüllen.'):'Bitte eine gültige E-Mail-Adresse eintragen.';
const setz=(i,t)=>{const b=i.closest('.f,.hk2');b.classList.toggle('ff',!!t);i.setAttribute('aria-invalid',t?'true':'false');b.querySelector('.fe2').textContent=t};
/* Kurzfilm und Hinweis ausblenden, solange das Formular zu sehen ist */
if('IntersectionObserver'in window)new IntersectionObserver(e=>document.documentElement.classList.toggle('afo-da',e[0].isIntersecting)).observe(F);
document.addEventListener('click',e=>{const a=e.target.closest('[data-anliegen]');if(a&&feld('Anliegen'))feld('Anliegen').value=a.dataset.anliegen});
F.addEventListener('input',e=>{if(e.target.closest('.ff')&&e.target.checkValidity())setz(e.target,'')});
F.addEventListener('submit',e=>{e.preventDefault();let erst=null;for(const i of F.elements){if(!i.name)continue;const t=i.checkValidity()?'':meld(i);setz(i,t);if(t&&!erst)erst=i}
 if(erst){erst.focus();return}
 const D=[];for(const i of F.elements)if(i.name&&i.type!=='checkbox'&&i.value.trim())D.push(i.name+': '+i.value.trim());D.push('Datenschutzhinweise gelesen: Ja');
 const betr='ImmoShare: '+feld('Anliegen').value+', '+feld('Name').value.trim(),txt=D.join('\n');
 F.innerHTML='<h3 class="g" tabindex="-1">Fast fertig: Bitte jetzt die E-Mail absenden</h3><p class="g">Ihre Anfrage ist als E-Mail vorbereitet. Sie kommt erst bei uns an, wenn Sie diese E-Mail absenden.</p><a class="knopf g">E-Mail öffnen und absenden</a><p class="g">Öffnet sich kein E-Mail-Programm? Dann kopieren Sie den Text und senden ihn an <b>'+an+'</b>.</p><p class="g"><button type="button" class="neb2">Text kopieren</button> <span role="status"></span></p><div class="g txt"></div>';
 F.querySelector('a.knopf').href='mailto:'+an+'?subject='+encodeURIComponent(betr)+'&body='+encodeURIComponent(txt.replace(/\n/g,'\r\n'));F.querySelector('.txt').textContent=txt;
 F.querySelector('.neb2').onclick=async()=>{const k=betr+'\n\n'+txt;try{await navigator.clipboard.writeText(k)}catch{const t=document.createElement('textarea');t.value=k;F.append(t);t.select();document.execCommand('copy');t.remove()}F.querySelector('[role=status]').textContent='Kopiert.'};
 F.querySelector('h3').focus()});
})();
