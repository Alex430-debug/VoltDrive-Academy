const LG={de:'Deutsch',uk:'Українська',ru:'Русский',en:'English',tr:'Türkçe',pl:'Polski',ar:'العربية'};
const TASKS=[[2,3],[4,2.5],[12,.5]];
let S=JSON.parse(localStorage.getItem('av')||'{}');S.lang=S.lang||'de';S.done=S.done||{};S.ci=S.ci||0;
const save=()=>localStorage.setItem('av',JSON.stringify(S));
const cache={};let T,view=location.hash.slice(1)||'home';
const $=s=>document.querySelector(s);
const get=async l=>cache[l]||(cache[l]=await (await fetch('content/'+l+'.json')).json());
async function setLang(l){const d=await get('de'),x=await get(l);T={...d,...x,ui:{...d.ui,...x.ui}};S.lang=l;save();
 document.documentElement.lang=l;document.documentElement.dir=x.dir||'ltr'}
const f=(n)=>'<span class="ltr">'+String(n).replace('.',l10())+'</span>';const l10=()=>S.lang=='de'||S.lang=='tr'||S.lang=='pl'||S.lang=='ru'||S.lang=='uk'?',':'.';
const fill=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>f(o[k]));
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',1800)}
function go(v){view=v;location.hash=v;S.last=['chapter','measure','calc'].includes(v)?v:S.last;save();render();scrollTo(0,0)}
function done(k){S.done[k]=1;save()}
const bc=(...a)=>'<div class="bc">'+a.join(' › ')+'</div>';
const endBtns=()=>`<button class="btn s" onclick="go('menu')">${T.ui.back}</button><button class="btn" onclick="go('measure')">${T.ui.next}</button><button class="btn" onclick="go('calc')">${T.ui.practice}</button>`;
function dia(){return `<svg class="dia" viewBox="0 0 320 210" role="img" aria-label="${T.m.alt}">
<rect x="10" y="10" width="110" height="190" rx="14" fill="#2a2d33"/><rect x="22" y="22" width="86" height="40" rx="6" fill="#0E0F11"/>
<text x="65" y="50" fill="#27D3F5" font-size="22" text-anchor="middle">--.-</text>
<text x="65" y="95" fill="#EDEFF2" font-size="15" text-anchor="middle">V ⎓ (DC)</text>
<circle cx="45" cy="170" r="10" fill="#0E0F11" stroke="#9AA0A8" stroke-width="3"/><circle cx="85" cy="170" r="10" fill="#0E0F11" stroke="#9AA0A8" stroke-width="3"/>
<text x="45" y="148" fill="#9AA0A8" font-size="13" text-anchor="middle">COM</text><text x="85" y="148" fill="#9AA0A8" font-size="13" text-anchor="middle">VΩ</text>
<rect x="200" y="85" width="110" height="90" rx="8" fill="#2a2d33"/><rect x="215" y="72" width="20" height="13" fill="#9AA0A8"/><rect x="275" y="72" width="20" height="13" fill="#9AA0A8"/>
<text x="225" y="128" fill="#FF5252" font-size="30" text-anchor="middle">+</text><text x="285" y="128" fill="#EDEFF2" font-size="30" text-anchor="middle">−</text>
<path d="M85 170 C85 196 225 190 225 74" fill="none" stroke="#FF5252" stroke-width="4"/>
<path d="M45 170 C45 204 285 204 285 74" fill="none" stroke="#EDEFF2" stroke-width="4"/></svg>`}
const V={
home(){const n=Object.keys(S.done).length,p=Math.round(n/3*100),c=2*Math.PI*45;
 return `<h1>AutoVolt Academy</h1><div class="card" style="text-align:center"><svg width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="45" fill="none" stroke="#2a2d33" stroke-width="10"/><circle cx="60" cy="60" r="45" fill="none" stroke="#27D3F5" stroke-width="10" stroke-dasharray="${c*p/100} ${c}" transform="rotate(-90 60 60)" stroke-linecap="round"/><text x="60" y="68" fill="#EDEFF2" font-size="24" text-anchor="middle">${p}%</text></svg></div>
 <button class="btn" onclick="go(S.last||'chapter')">${T.ui.cont}</button><button class="btn s" onclick="go('menu')">${T.ui.menu}</button>`},
menu(){const act={0:'chapter',4:'measure',10:'calc'},ic='⚡🔋📡🧠📏🔍📐❄️🔧🧰🧮📝';
 return bc(T.ui.menu)+`<h1>${T.ui.menu}</h1><div class="grid">`+T.menu.map((t,i)=>`<button class="tile ${act[i]?'on':'off'}" onclick="${act[i]?`go('${act[i]}')`:`toast(T.ui.soon)`}"><i>${ic.match(/\p{Extended_Pictographic}\uFE0F?/gu)[i]}</i>${t}</button>`).join('')+'</div>'},
chapter(){const o=window._open||[];return bc(T.menu[0],T.ch)+`<h1>${T.ch}</h1>`+T.steps.map((s,i)=>`<details ${o.includes(i)||(!o.length&&i==0)?'open':''}><summary>${i+1}. ${s}</summary><p>${T.t[i]}</p>${i==6?`<button class="btn" onclick="go('calc')">${T.ui.practice}</button>`:''}</details>`).join('')+endBtns()},
measure(){return bc(T.menu[4],T.m.title)+`<h1>${T.m.title}</h1>${dia()}<div class="warn">⚠️ ${T.m.safe}</div><div class="card">`+T.m.rows.map(r=>`<div class="row"><b>${r[0]}</b>${r[1]}</div>`).join('')+`</div>`+endBtns()},
calc(){const c=T.c,i=Math.min(S.ci,TASKS.length),end=i>=TASKS.length;
 let h=bc(T.menu[10],c.title)+`<h1>${c.title}</h1><div class="card"><b>${T.ui.ex}</b><p>${fill(c.ex,{R:6,I:2,U:12})}</p></div>`;
 if(end){done('calc');return h+`<div class="card ok">${c.fin}</div><button class="btn s" onclick="S.ci=0;save();render()">↻</button>`+endBtns()}
 const [R,I]=TASKS[i];return h+`<div class="card"><p>${i+1}/${TASKS.length}: ${fill(c.q,{R,I})}</p><input id="a" inputmode="decimal" placeholder="V"><button class="btn" onclick="chk()">${T.ui.check}</button><div id="fb"></div></div>`}
,tests(){return `<h1>${T.ui.tests}</h1><div class="card">${T.ui.soon}</div>`},more(){return `<h1>${T.ui.more}</h1><div class="card">${T.ui.soon}</div>`}};
function chk(){const [R,I]=TASKS[S.ci],U=R*I,v=parseFloat($('#a').value.replace(',','.')),ok=Math.abs(v-U)<.001,c=T.c;
 const fb=fill(ok?c.yes:c.no,{R,I,U});
 $('#fb').innerHTML=`<p class="${ok?'ok':'no'}"><b>${ok?T.ui.ok:T.ui.no}</b> ${fb}</p>`+(ok?`<button class="btn" onclick="S.ci++;save();render()">${T.ui.next}</button>`:'')}
function render(keep){if(view=='chapter'&&keep)window._open=[...document.querySelectorAll('details')].flatMap((d,i)=>d.open?[i]:[]);else window._open=null;
 const y=scrollY;$('#app').innerHTML=(V[view]||V.home)();if(keep)scrollTo(0,y);
 const nv=[['home','⌂'],['menu','☰'],['calc','🧮'],['tests','📝'],['more','⋯']];
 $('#nav').innerHTML=nv.map(([k,e])=>`<button class="${k==view?'on':''}" onclick="go('${k}')"><i>${e}</i>${T.ui[k]||T.ui.menu}</button>`).join('')}
(async()=>{$('#lang').innerHTML=Object.keys(LG).map(k=>`<option value="${k}" ${k==S.lang?'selected':''}>${LG[k]}</option>`).join('');
 $('#lang').onchange=async e=>{await setLang(e.target.value);render(true)};
 await setLang(S.lang);render();addEventListener('hashchange',()=>{view=location.hash.slice(1)||'home';render()});
 if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js')})();
