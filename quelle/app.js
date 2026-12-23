/* Betrugs-Alarm – Ablauf der App. Inhalte stehen in daten.js. */
{
const $=i=>document.getElementById(i),M=$('main'),root=document.documentElement;
const KEY='betrugsalarm-v1',LETZT=4;
const ruhig=matchMedia('(prefers-reduced-motion: reduce)');
let ST={seen:{},ueb:{},best:0,theme:'dark',size:1,ok:{},lage:'',bank:''};
try{ST=Object.assign(ST,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST));}catch(e){}};
const byId=Object.fromEntries(MASCHEN.map(m=>[m.id,m]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const uebOf=id=>UEB.filter(u=>u.m===id);
const quellen=(ks,titel='Quellen und mehr Infos')=>`<details class="src"><summary>${titel}</summary><ul>${ks.map(k=>`<li><a href="${Q[k][1]}" target="_blank" rel="noopener noreferrer">${Q[k][0]}</a></li>`).join('')}</ul></details>`;

/* Darstellung */
const mq=matchMedia('(prefers-color-scheme: light)');
function thema(){root.dataset.theme=ST.theme==='auto'?(mq.matches?'light':'dark'):ST.theme;
 $('theme').querySelectorAll('button').forEach(b=>{const an=b.dataset.m===ST.theme;b.classList.toggle('on',an);b.setAttribute('aria-pressed',an);});}
$('theme').onclick=e=>{const b=e.target.closest('button');if(b){ST.theme=b.dataset.m;save();thema();}};
mq.addEventListener('change',thema);
function groesse(){root.dataset.size=ST.size;$('size').textContent=['A+','A++','A'][ST.size-1];$('size').setAttribute('aria-label','Schriftgröße ändern, jetzt Stufe '+ST.size+' von 3');}
$('size').onclick=()=>{ST.size=ST.size%3+1;save();groesse();};

/* Szene zeichnen */
function szene(m){return `<svg viewBox="0 0 400 280" role="img" aria-label="Bild zur Masche">${m.szene.map(s=>`<g opacity="0">${s[3]}</g>`).join('')}</svg>`;}
function malen(svg,m,si,p){
 m.szene.forEach((s,i)=>{const g=svg.children[i];
  if(si<s[0]||si>s[1]){g.setAttribute('opacity',0);return;}
  const roh=si>s[0]?1:clamp((p-s[2])/.14,0,1),k=1-(1-roh)**3,t=si>s[0]?1+p:p;let tr=`translate(0 ${(1-k)*14})`;
  if(s[4]==='ring'&&k===1&&p<1)tr=`translate(${Math.sin(t*90)*3} 0)`;
  if(s[4]&&s[4].startsWith('weg:')){const q=si>s[0]?1:clamp((p-s[2]-.08)/.4,0,1);tr=`translate(${(+s[4].slice(4))*q*q*(3-2*q)} 0)`;}
  if(s[4]==='linie'){const q=si>s[0]?1:clamp((p-s[2])/.5,0,1),l=g.firstElementChild;l.setAttribute('stroke-dasharray','100 100');l.setAttribute('stroke-dashoffset',100*(1-q));tr='';}
  g.setAttribute('opacity',k);g.setAttribute('transform',tr);});
}

/* Lernvideo */
let raf=0;
function stopp(){cancelAnimationFrame(raf);raf=0;}
function player(m){
 const n=m.steps.length,dau=m.steps.map(s=>Math.max(7000,s.length*72)),anf=dau.map((_,i)=>dau.slice(0,i).reduce((a,b)=>a+b,0)),ges=anf[n-1]+dau[n-1];
 const svg=document.querySelector('.player svg');let t=0,tempo=1,laeuft=!ruhig.matches,last=0,alt=-1;
 const zeig=()=>{
  let si=n-1;while(si>0&&t<anf[si])si--;
  const p=ruhig.matches?1:clamp((t-anf[si])/dau[si],0,1);malen(svg,m,si,p);
  if(si!==alt){alt=si;$('sn').textContent=`Schritt ${si+1} von ${n}`;document.querySelectorAll('#say span').forEach((s,i)=>{s.classList.toggle('on',i===si);s.setAttribute('aria-hidden',i!==si);});document.querySelectorAll('#steps .sb').forEach((b,i)=>b.classList.toggle('on',i===si));}
  $('rg').value=t/ges*1000;$('pb').textContent=laeuft?'❚❚ Pause':t>=ges?'↻ Nochmal':'▶ Start';
  if(si===n-1&&!ST.seen[m.id]){ST.seen[m.id]=1;save();seite();}
 };
 const lauf=z=>{raf=0;if(!laeuft)return;t+=Math.min(100,z-(last||z))*tempo;last=z;if(t>=ges){t=ges;laeuft=false;}zeig();if(laeuft)raf=requestAnimationFrame(lauf);};
 const an=()=>{if(t>=ges)t=0;laeuft=true;last=0;stopp();raf=requestAnimationFrame(lauf);zeig();},aus=()=>{laeuft=false;stopp();zeig();};
 $('pb').onclick=svg.onclick=()=>laeuft?aus():an();
 $('rg').oninput=e=>{t=e.target.value/1000*ges;zeig();};
 $('rs').onclick=()=>{t=0;an();};
 document.querySelectorAll('#steps .sb').forEach((b,i)=>b.onclick=()=>{t=anf[i];ruhig.matches?aus():an();});
 document.querySelectorAll('#spd .sb').forEach(b=>b.onclick=()=>{tempo=+b.dataset.s;document.querySelectorAll('#spd .sb').forEach(x=>x.classList.toggle('on',x===b));});
 zeig();if(laeuft)raf=requestAnimationFrame(lauf);
}

/* Seitenleiste */
function seite(){
 const q=$('srch').value.trim().toLowerCase(),h=location.hash.slice(1);
 const L=MASCHEN.filter(m=>!q||[m.name,m.kurz,m.was,m.tun,m.tipp,...m.steps,...m.zeichen].join(' ').replace(/\u00AD/g,'').toLowerCase().includes(q));
 $('side').innerHTML=`<a href="#notfall" style="--ac:#f43f5e" class="${h==='notfall'?'act':''}">🚨 Notfallplan</a>`+L.map(m=>`<a href="#l-${m.id}" style="--ac:${m.ac}" class="${h.endsWith('-'+m.id)?'act':''}"><span>${m.ico}</span>${m.name}${ST.seen[m.id]?'<i aria-label="gesehen">✓</i>':''}</a>`).join('')+(L.length?'':'<p style="padding:10px;font-size:16px">Nichts gefunden.</p>')+`<a href="#quiz" style="--ac:#e879f9" class="${h==='quiz'?'act':''}">🎯 Quiz</a>`;
}
$('srch').oninput=seite;

/* Startseite */
function vHome(){
 M.innerHTML=`<section class="hero"><h1>Betrug erkennen. Ruhig bleiben.</h1><p>Lernen Sie sieben Maschen kennen und üben Sie: Ist das echt oder Betrug?</p></section>
 <a class="sos" href="#notfall"><span class="e">🚨</span><span>Schon geklickt oder bezahlt?<small>Hier steht, was Sie jetzt tun.</small></span><span class="pf" aria-hidden="true">›</span></a>
 <div class="bento">${MASCHEN.map((m,i)=>{const u=ST.ueb[m.id]||0,s=ST.seen[m.id]?1:0;return `<a class="tile ${i===0?'w w1':''}" href="#l-${m.id}" style="--ac:${m.ac}"><span class="ico">${m.ico}</span><h2>${m.name}</h2><p>${m.kurz}</p><div class="prog"><i style="width:${(s*5+u)*10}%"></i></div><div class="ft">${s?'✓ Gelernt':'Lektion offen'} · Übung ${u}/5</div></a>`;}).join('')}
 <a class="tile w" href="#quiz" style="--ac:#e879f9"><span class="ico">🎯</span><h2>Das große Quiz</h2><p>10 gemischte Fragen aus allen Maschen.</p><div class="prog"><i style="width:${ST.best*10}%"></i></div><div class="ft">Bestwert ${ST.best}/10</div></a></div>
 <h2 class="sec">Drei Regeln helfen fast immer</h2>
 <div class="regeln"><div><span>✋</span><b>Stopp</b><p>Druck ist ein Warnzeichen. Auflegen, nicht klicken, nichts zahlen.</p></div><div><span>🔎</span><b>Selbst prüfen</b><p>Eine bekannte Nummer selbst wählen. Die Seite selbst öffnen.</p></div><div><span>💬</span><b>Darüber reden</b><p>Fragen Sie jemanden, dem Sie vertrauen. Erst dann handeln.</p></div></div>
 ${quellen([...new Set(MASCHEN.flatMap(m=>m.q).concat(NQ))],'Alle Quellen')}
 <p class="hinw">Alle Beispiele sind erfunden, auch Firmen und Namen. Ihr Lernstand bleibt nur auf diesem Gerät. Die App ersetzt keine Beratung. Nummern geprüft im Dezember 2026.</p>`;
}

/* Lektion */
function vLektion(id){
 const m=byId[id];if(!m)return vHome();
 const i=MASCHEN.indexOf(m),nx=MASCHEN[(i+1)%MASCHEN.length];
 M.innerHTML=`<a class="back" href="#home">← Startseite</a><div style="--ac:${m.ac}"><h1 class="lt"><span>${m.ico}</span>${m.name}</h1>
 <div class="player">${szene(m)}<div class="cap"><div class="sn" id="sn"></div><p id="say">${m.steps.map(s=>`<span>${s}</span>`).join('')}</p></div>
 <div class="ctrl"><button class="pbtn" id="pb">▶ Start</button><input type="range" id="rg" min="0" max="1000" value="0" aria-label="Vor- und zurückspulen"></div>
 <div class="ctrl2"><div id="steps">${m.steps.map((_,k)=>`<button class="sb" aria-label="Schritt ${k+1}">${k+1}</button>`).join('')}</div><div><span id="spd" style="display:flex;gap:6px"><button class="sb" data-s=".5" aria-label="Halbe Geschwindigkeit">½×</button><button class="sb on" data-s="1" aria-label="Normale Geschwindigkeit">1×</button><button class="sb" data-s="2" aria-label="Doppelte Geschwindigkeit">2×</button></span><button class="sb" id="rs" aria-label="Von vorn">⟲</button></div></div></div>
 <a class="big" href="#u-${m.id}">Jetzt üben: Echt oder Betrug?</a>
 <div class="info"><div class="ib" style="--c:var(--blue)"><h3>Was ist das?</h3><p>${m.was}</p></div>
 <div class="ib" style="--c:var(--red)"><h3>Warnzeichen</h3><ul>${m.zeichen.map(z=>`<li>${z}</li>`).join('')}</ul></div>
 <div class="ib" style="--c:var(--green)"><h3>So schützen Sie sich</h3><p>${m.tun}</p></div>
 <div class="ib" style="--c:var(--gold)"><h3>Tipp</h3><p>${m.tipp}</p></div></div>
 ${quellen(m.q)}<a class="big z" href="#l-${nx.id}">Nächste Masche: ${nx.name} →</a><a class="big z" href="#notfall">🚨 Notfallplan ansehen</a></div>`;
 player(m);
}

/* Nachgestelltes Beispiel */
const ART={anruf:['📞','Anruf von'],sms:['💬','Nachricht von'],mail:['✉️','Von'],chat:['💬','Chat mit'],seite:['🌐','Internet-Seite'],brief:['📄','Post'],app:['📱','Anzeige auf dem Handy']};
const mk=s=>s.replace(/<(?=\{|[a-z])/g,'&lt;').replace(/\{(\d):([^}]*)\}/g,'<mark data-n="$1">$2</mark>');
const mock=u=>`${u.sit?`<p class="sit"><b>Die Lage:</b> ${u.sit}</p>`:''}<div class="mock zu" id="mock"><div class="ueb">Übung – frei erfunden</div><div class="${/anruf|chat|sms/.test(u.art)?'anr':''}"><div class="kopf"><small>${ART[u.art][0]} ${ART[u.art][1]}</small><b>${mk(u.von)}</b>${u.be?`<small style="margin-top:6px">Betreff</small><b>${mk(u.be)}</b>`:''}</div><div class="leib">${u.t.map(p=>`<p>${mk(p)}</p>`).join('')}${u.kn?`<span class="kn">${mk(u.kn)}</span>`:''}</div></div></div>`;
const wahl='<div class="wahl"><button class="e" data-b="0">✓ Echt</button><button class="b" data-b="1">⚠ Betrug</button></div>';
function urteil(u,b,weiter){
 const ok=b===u.b,zit={};[u.von,u.be||'',...u.t,u.kn||''].join(' ').replace(/\{(\d):([^}]*)\}/g,(_,n,s)=>{zit[n]=s.replace(/[„“]/g,'');});$('mock').className='mock auf';document.querySelector('.wahl').remove();
 $('fb').innerHTML=`<div class="fb" role="status" style="--fc:var(${ok?'--green':'--red'});--mc:var(${u.b?'--red':'--green'})"><b>${ok?'✓ Richtig!':'✗ Leider nicht.'} Das ist ${u.b?'Betrug':'echt'}.</b>${u.b?'Daran merken Sie es:':'Darum ist es in Ordnung:'}<ol>${u.g.map((g,i)=>`<li><i>${u.b?i+1:'✓'}</i><span>${zit[i+1]?`<q>„${zit[i+1]}“</q>`:''}${g}</span></li>`).join('')}</ol><p class="tun"><b>So machen Sie es richtig:</b> ${u.r}</p></div>${weiter}`;
 $('fb').firstElementChild.scrollIntoView({block:'start',behavior:ruhig.matches?'auto':'smooth'});return ok;
}

/* Übung je Masche */
let U=null;
function vUebung(id){
 const m=byId[id];if(!m)return vHome();
 if(!U||U.id!==id)U={id,L:shuf(uebOf(id)),i:0,p:0};
 const kopf=`<a class="back" href="#l-${id}">← Zur Lektion</a><div style="--ac:${m.ac}">`;
 if(U.i>=U.L.length){
  const p=U.p;ST.ueb[id]=Math.max(ST.ueb[id]||0,p);save();const nx=MASCHEN[(MASCHEN.indexOf(m)+1)%MASCHEN.length];U=null;
  M.innerHTML=kopf+`<div class="mitte"><div class="score">${p}/5</div><p class="qq">${p===5?'Alles richtig. Ihnen macht so schnell keiner etwas vor!':p>=3?'Gut gemacht! Noch einmal üben lohnt sich.':'Kein Problem. Sehen Sie sich die Lektion noch einmal an.'}</p></div><button class="big" id="neu">Noch einmal üben</button><a class="big z" href="#l-${nx.id}">Nächste Masche: ${nx.name} →</a><a class="big z" href="#home">Zur Startseite</a></div>`;
  $('neu').onclick=()=>{vUebung(id);oben();};return;}
 const u=U.L[U.i];
 M.innerHTML=kopf+`<div class="qtop"><span>Beispiel ${U.i+1} von 5</span><span>${U.p} richtig</span></div><div class="qbar"><i style="width:${U.i*20}%"></i></div><h1 class="qq">${m.ico} Echt oder Betrug?</h1>${mock(u)}${wahl}<div id="fb"></div></div>`;
 M.querySelectorAll('.wahl button').forEach(b=>b.onclick=()=>{if(urteil(u,+b.dataset.b,`<button class="big" id="nx">${U.i<4?'Nächstes Beispiel →':'Ergebnis ansehen'}</button>`))U.p++;
  $('nx').onclick=()=>{U.i++;vUebung(id);oben();};});
}

/* Quiz */
let QZ=null;
function neu(){const e=shuf(UEB.filter(u=>u.b)).slice(0,3).concat(shuf(UEB.filter(u=>!u.b)).slice(0,2)).map(u=>({u,l:u.m})),
 w=shuf(WISSEN).slice(0,3).map(k=>({q:k[0],o:shuf(k[1]),r:k[1][0],l:k[2],x:k[3]})),
 b=shuf(MASCHEN).slice(0,2).map(m=>({bild:m,q:'Welche Masche sehen Sie auf dem Bild?',o:shuf([m,...shuf(MASCHEN.filter(x=>x!==m)).slice(0,2)]).map(x=>x.name),r:m.name,l:m.id,x:`Das Bild zeigt: ${m.name}. ${m.was}`}));
 QZ={L:shuf([...e,...w,...b]),i:0,p:0,f:[]};}
const ziel=l=>l==='notfall'?['#notfall','🚨','Notfallplan']:['#l-'+l,byId[l].ico,byId[l].name];
function vQuiz(){
 const kopf='<a class="back" href="#home">← Startseite</a><div style="--ac:#e879f9">';
 if(!QZ){M.innerHTML=kopf+`<div class="mitte"><div style="font-size:4rem">🎯</div><h1 class="hero" style="font:800 1.8rem/1.1 var(--mono)">Das große Quiz</h1><p style="margin-top:10px">10 gemischte Fragen. Sie haben so viel Zeit, wie Sie möchten.</p><p>Ihr Bestwert: <b>${ST.best}/10</b></p></div><button class="big" id="go">Quiz starten</button></div>`;$('go').onclick=()=>{neu();vQuiz();oben();};return;}
 if(QZ.i>=10){const p=QZ.p,best=p>ST.best;if(best){ST.best=p;save();}const f=[...new Set(QZ.f)];QZ=null;
  M.innerHTML=kopf+`<div class="mitte"><div class="score">${p}/10</div><p class="qq">${best?'Neuer Bestwert! ':''}${p>=8?'Sehr stark!':p>=5?'Gut gemacht!':'Üben Sie ruhig noch etwas.'}</p></div>${f.length?`<h2 class="sec">Zum Wiederholen</h2><div class="rep">${f.map(l=>{const z=ziel(l);return `<a href="${z[0]}"><span>${z[1]}</span>${z[2]}</a>`;}).join('')}</div>`:''}<button class="big" id="go">Neues Quiz</button><a class="big z" href="#home">Zur Startseite</a></div>`;$('go').onclick=()=>{neu();vQuiz();oben();};return;}
 const x=QZ.L[QZ.i],z=ziel(x.l),nxt=`<button class="big" id="nx">${QZ.i<9?'Nächste Frage →':'Ergebnis ansehen'}</button><a class="big z" href="${z[0]}">${z[1]} Dazu lernen: ${z[2]}</a>`;
 const fertig=ok=>{ok?QZ.p++:QZ.f.push(x.l);$('nx').onclick=()=>{QZ.i++;vQuiz();oben();};};
 M.innerHTML=kopf+`<div class="qtop"><span>Frage ${QZ.i+1} von 10</span><span>${QZ.p} richtig</span></div><div class="qbar"><i style="width:${QZ.i*10}%"></i></div>`+(x.u?`<h1 class="qq">Echt oder Betrug?</h1>${mock(x.u)}${wahl}`:`${x.bild?`<div class="qimg">${szene(x.bild)}</div>`:''}<h1 class="qq">${x.q}</h1><div class="opts">${x.o.map(o=>`<button class="opt">${o}</button>`).join('')}</div>`)+'<div id="fb"></div></div>';
 if(x.bild)malen(M.querySelector('.qimg svg'),x.bild,x.bild.bild,1);
 M.querySelectorAll('.wahl button').forEach(b=>b.onclick=()=>fertig(urteil(x.u,+b.dataset.b,nxt)));
 M.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=b.textContent===x.r;M.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(o.textContent===x.r){o.classList.add('ok');o.prepend('✓ ');}else if(o===b){o.classList.add('no');o.prepend('✗ ');}});
  $('fb').innerHTML=`<div class="fb" role="status" style="--fc:var(${ok?'--green':'--red'})"><b>${ok?'✓ Richtig!':'✗ Leider nicht.'}</b>${x.x}</div>${nxt}`;fertig(ok);$('fb').scrollIntoView({block:'nearest',behavior:ruhig.matches?'auto':'smooth'});});
}

/* Notfallplan */
function vNotfall(){
 M.innerHTML=`<a class="back" href="#home">← Startseite</a><h1 class="lt"><span>🚨</span>Das tun Sie jetzt</h1><p>Atmen Sie durch. Dann gehen Sie die Schritte der Reihe nach durch.</p>
 <div class="nr"><a href="tel:116116" style="--c:var(--gold)"><b>116 116</b><small>Karten und Onlinebanking sperren, Tag und Nacht</small><em aria-hidden="true">📞</em></a><a href="tel:110" style="--c:var(--red)"><b>110</b><small>Polizei, wenn Gefahr besteht oder jemand kommt</small><em aria-hidden="true">📞</em></a><a href="tel:116006" style="--c:var(--blue)"><b>116 006</b><small>WEISSER RING, Hilfe für Opfer, 7 bis 22 Uhr</small><em aria-hidden="true">📞</em></a></div>
 <h2 class="sec">Was ist passiert?</h2><div class="lage">${LAGEN.map(l=>`<button data-l="${l[0]}"><span>${l[1]}</span>${l[2]}</button>`).join('')}</div>
 <h2 class="sec" id="pt" style="scroll-margin-top:76px"></h2><ol class="plan" id="plan"></ol><button class="big z" id="leer">Alle Häkchen löschen</button>
 <div class="bn"><label for="bn">Telefonnummer meiner Bank</label><input id="bn" type="tel" autocomplete="off" placeholder="Hier eintragen"><p>Am besten heute schon eintragen. Die Nummer bleibt nur auf diesem Gerät. Schreiben Sie hier nie eine PIN hinein.</p></div>
 <h2 class="sec">Weitere Hilfe</h2><div class="info"><div class="ib" style="--c:var(--blue)"><h3>Anzeige im Internet</h3><p>Die Onlinewache der Polizei gibt es für jedes Bundesland. <a class="tl" style="white-space:normal" href="${Q.wache[1]}" target="_blank" rel="noopener noreferrer">Onlinewache öffnen</a></p></div><div class="ib" style="--c:var(--blue)"><h3>Fragen zu Handy und Computer</h3><p>BSI, kostenlos: ${T('08002741000','0800 274 1000')}, Montag bis Donnerstag 8 bis 17 Uhr, Freitag bis 16 Uhr.</p></div></div>
 ${quellen(NQ)}<p class="hinw">Nummern geprüft im Dezember 2026.</p>`;
 const plan=()=>{const l=LAGEN.find(x=>x[0]===ST.lage),S=l?l[3]:GRUND;
  $('pt').textContent=l?`Ihr Plan: ${l[2]}`:'Die vier wichtigsten Schritte';
  document.querySelectorAll('.lage button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===ST.lage));
  $('plan').innerHTML=S.map((k,i)=>`<li class="${ST.ok[k]?'ok':''}"><h3><i>${ST.ok[k]?'✓':i+1}</i>${SCHRITTE[k][0]}</h3><ul>${SCHRITTE[k][1].map(z=>`<li>${z}</li>`).join('')}${k==='bank'&&ST.bank?'<li>Ihre Bank: <a class="tl" data-bank></a></li>':''}</ul><label><input type="checkbox" id="ck-${k}" ${ST.ok[k]?'checked':''}>Erledigt</label></li>`).join('');
  const a=document.querySelector('[data-bank]');if(a){a.textContent=ST.bank;a.href='tel:'+ST.bank.replace(/[^\d+]/g,'');}
  $('plan').querySelectorAll('input').forEach(c=>c.onchange=()=>{const k=c.id.slice(3);if(c.checked)ST.ok[k]=1;else delete ST.ok[k];save();plan();$('ck-'+k).focus({preventScroll:true});});};
 document.querySelectorAll('.lage button').forEach(b=>b.onclick=()=>{ST.lage=ST.lage===b.dataset.l?'':b.dataset.l;save();plan();$('pt').scrollIntoView({behavior:ruhig.matches?'auto':'smooth'});});
 $('leer').onclick=()=>{ST.ok={};save();plan();$('pt').scrollIntoView();};
 $('bn').value=ST.bank;$('bn').oninput=e=>{ST.bank=e.target.value.slice(0,30);save();plan();};plan();
}

/* Wege */
function oben(){scrollTo(0,0);M.focus({preventScroll:true});}
function weg(){
 stopp();const h=location.hash.slice(1),m=h.match(/^([lu])-(\w+)$/);
 if(!m||m[1]!=='u')U=null;if(h!=='quiz')QZ=null;
 if(m)m[1]==='l'?vLektion(m[2]):vUebung(m[2]);else if(h==='notfall')vNotfall();else if(h==='quiz')vQuiz();else vHome();
 seite();oben();
}
addEventListener('hashchange',weg);
thema();groesse();weg();
if('serviceWorker' in navigator&&location.hostname.endsWith('kompassapps.de'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
