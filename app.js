const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CONTENT=[...(typeof CONTENT_A!=='undefined'?CONTENT_A:[]),...(typeof LABS_CONTENT_B!=='undefined'?LABS_CONTENT_B:[]),...(typeof CONTENT_C!=='undefined'?CONTENT_C:[])];
const byId={}; CONTENT.forEach(c=>byId[c.id]=c);
const labs=LABS.map(l=>{const c=byId[l.id]||{};return {...l,...c,id:l.id,title:c.title||l.title,sections:c.sections&&c.sections.length?c.sections:[{heading:'Overview',body:l.desc,steps:l.steps,code:l.code?[l.code.text]:[],images:[],links:[{label:'Open original guide',url:l.url}]}]};});
let done=new Set(JSON.parse(localStorage.getItem('qtit-done')||'[]'));
let checks=new Set(JSON.parse(localStorage.getItem('qtit-checks')||'[]'));
const save=()=>{localStorage.setItem('qtit-done',JSON.stringify([...done]));localStorage.setItem('qtit-checks',JSON.stringify([...checks]));};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200);};
const mins=l=>l.mins?l.mins+' min':'TBD';
function labPct(l){const total=l.sections.reduce((a,s)=>a+(s.steps?.length||0),0);if(!total)return done.has(l.id)?100:0;let n=0;l.sections.forEach((s,i)=>(s.steps||[]).forEach((_,j)=>{if(checks.has(l.id+':'+i+':'+j))n++}));return Math.round(n/total*100);}
function renderSide(){
  $('#sideNav').innerHTML=labs.map(l=>`<a href="#/lab/${l.id}" data-lab="${l.id}" class="${done.has(l.id)?'done':''}"><span class="side-num">${done.has(l.id)?'✓':l.id}</span><span><strong>${esc(l.title)}</strong><small>${esc(l.diff)} · ${mins(l)} · ${l.sections.length} sections</small></span></a>`).join('');
  $('#sideProgress').textContent=done.size+' / '+labs.length+' done';
  $('#sideProgressBar').style.width=Math.round(done.size/labs.length*100)+'%';
}
function card(l){return `<article class="lab-card reveal" data-diff="${esc(l.diff)}" data-done="${done.has(l.id)}">
  <div class="card-top"><span class="lab-icon">${esc(l.icon||'◆')}</span><span class="badge">${esc(l.diff)}</span><span class="badge soft">${mins(l)}</span>${done.has(l.id)?'<span class="badge ok">✓ Done</span>':''}</div>
  <p class="card-cat">Lab ${l.id} · ${esc(l.cat||'')}</p><h3>${esc(l.title)}</h3><p>${esc(l.overview||l.desc)}</p>
  <div class="card-meta"><span>${l.sections.length} sections</span><span>${l.sections.reduce((a,s)=>a+(s.steps?.length||0),0)} steps</span><span>${labPct(l)}%</span></div>
  <div class="bar"><i style="width:${labPct(l)}%"></i></div>
  <a class="btn primary" href="#/lab/${l.id}">Open lab →</a></article>`;}
function home(){
  document.title='QTIT Webex Contact Center Labs';
  $('#app').innerHTML=`
  <section id="labs" class="section labs-home">
    <div class="filters" id="filters">${['all','EASY','MID','HARD','done','todo'].map((f,i)=>`<button class="chip ${i?'':'active'}" data-filter="${f}">${{all:'All labs',EASY:'Easy',MID:'Mid',HARD:'Hard',done:'Completed',todo:'Not started'}[f]}</button>`).join('')}<span id="filterCount"></span></div>
    <div class="lab-grid" id="labGrid">${labs.map(card).join('')}</div>
    <p class="empty" id="emptyState" hidden>No labs match. Try another filter or search above.</p>
  </section>`;
  $('#filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(!b)return;$$('#filters .chip').forEach(c=>c.classList.toggle('active',c===b));const f=b.dataset.filter;let n=0;$$('.lab-card').forEach(c=>{const show=f==='all'||c.dataset.diff===f||(f==='done'&&c.dataset.done==='true')||(f==='todo'&&c.dataset.done!=='true');c.hidden=!show;if(show)n++;});$('#emptyState').hidden=n>0;$('#filterCount').textContent=n+' lab(s)';};
  $('#filterCount').textContent=labs.length+' lab(s)';
  reveal();
}
function mediaHTML(s){
  let h='';
  (s.images||[]).forEach(im=>{const src=typeof im==='string'?im:im.src,alt=typeof im==='string'?'':(im.alt||'');if(src)h+=`<figure class="doc-img"><img loading="lazy" src="${esc(src)}" alt="${esc(alt)}" data-lightbox="${esc(src)}" data-cap="${esc(alt)}">${alt?`<figcaption>${esc(alt)}</figcaption>`:''}</figure>`;});
  (s.videos||[]).forEach(v=>{const url=typeof v==='string'?v:v.url,label=typeof v==='string'?'Watch video':(v.label||'Watch video');if(!url)return;const yt=url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]+)/);h+=yt?`<div class="video-wrap"><iframe loading="lazy" src="https://www.youtube.com/embed/${yt[1]}" title="${esc(label)}" allowfullscreen></iframe></div>`:`<a class="video-link" href="${esc(url)}" target="_blank" rel="noopener">▶ ${esc(label)} ↗</a>`;});
  return h;
}
function sectionHTML(l,s,i){
  const code=(s.code||[]).map(c=>{const text=typeof c==='string'?c:(c.text||''),label=typeof c==='string'?'Code':(c.label||'Code');return text?`<div class="code-box"><div class="code-head"><span>${esc(label)}</span><button class="copy-btn" data-copy="${esc(text)}">Copy</button></div><pre><code>${esc(text)}</code></pre></div>`:''}).join('');
  const steps=(s.steps||[]).length?`<ol class="steps">${s.steps.map((st,j)=>{const key=l.id+':'+i+':'+j;return `<li id="step-${i}-${j}" class="${checks.has(key)?'checked':''}"><label><input type="checkbox" data-check="${key}" ${checks.has(key)?'checked':''}><span>${esc(st)}</span></label></li>`}).join('')}</ol>`:'';
  const notes=(s.notes||[]).map(n=>`<div class="note">⚠ ${esc(n)}</div>`).join('');
  const links=(s.links||[]).filter(x=>x&&x.url).map(x=>`<a class="doc-link" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label||x.url)} ↗</a>`).join('');
  return `<section class="doc-section reveal" id="sec-${i}"><h2><span class="sec-num">${i+1}</span>${esc(s.heading)}</h2>
  ${s.body?`<p>${esc(s.body)}</p>`:''}${notes}${steps}${code}${mediaHTML(s)}${links?`<div class="doc-links">${links}</div>`:''}</section>`;
}
function labPage(id,sec){
  const l=labs.find(x=>x.id===id);if(!l){location.hash='#/';return;}
  document.title='Lab '+l.id+' · '+l.title+' — QTIT Webex Contact Center Labs';
  const prev=labs[id-1],next=labs[id+1];
  $('#app').innerHTML=`
  <nav class="crumbs"><a href="#/">Home</a> › <a href="#/labs">Labs</a> › <span>Lab ${l.id}</span></nav>
  <header class="lab-hero reveal"><p class="eyebrow">LAB ${l.id} · ${esc(l.cat||'')}</p><h1>${esc(l.title)}</h1>
  <p class="hero-sub">${esc(l.overview||l.desc)}</p>
  <div class="lab-badges"><span class="badge">${esc(l.diff)}</span><span class="badge soft">${mins(l)}</span><span class="badge soft">${l.sections.length} sections</span><span class="badge soft">${labPct(l)}% steps done</span>
  <a class="badge link" href="${esc(l.sourceUrl||l.url)}" target="_blank" rel="noopener">Original guide ↗</a></div>
  ${(l.objectives||[]).length?`<div class="info-grid"><div class="info-card"><h3>Objectives</h3><ul>${l.objectives.map(o=>`<li>${esc(o)}</li>`).join('')}</ul></div>${(l.prerequisites||[]).length?`<div class="info-card"><h3>Before you start</h3><ul>${l.prerequisites.map(o=>`<li>${esc(o)}</li>`).join('')}</ul></div>`:''}</div>`:''}
  </header>
  <div class="lab-layout">
    <aside class="toc"><strong>On this page</strong>${l.sections.map((s,i)=>`<a href="#/lab/${l.id}/${i}">${i+1}. ${esc(s.heading)}</a>`).join('')}
    <button class="btn ${done.has(l.id)?'ghost':'primary'} wide" id="toggleDone">${done.has(l.id)?'✓ Completed — undo':'Mark lab complete'}</button>
    <button class="btn ghost wide" id="printBtn">Print / Save PDF</button></aside>
    <article class="doc">${l.sections.map((s,i)=>sectionHTML(l,s,i)).join('')}
    <nav class="prev-next">${prev?`<a href="#/lab/${prev.id}">← Lab ${prev.id}<strong>${esc(prev.title)}</strong></a>`:'<span></span>'}${next?`<a class="next" href="#/lab/${next.id}">Lab ${next.id} →<strong>${esc(next.title)}</strong></a>`:''}</nav>
    </article>
  </div>`;
  $('#toggleDone').onclick=()=>{done.has(l.id)?done.delete(l.id):done.add(l.id);save();renderSide();labPage(id);toast(done.has(l.id)?'Lab '+l.id+' completed 🎉':'Marked as not completed');};
  $('#printBtn').onclick=()=>window.print();
  $$('[data-check]').forEach(cb=>cb.onchange=()=>{cb.checked?checks.add(cb.dataset.check):checks.delete(cb.dataset.check);save();cb.closest('li').classList.toggle('checked',cb.checked);});
  bindDoc();reveal();
  const hl=sessionStorage.getItem('qtit-highlight');
  if(hl){try{const h=JSON.parse(hl);if(h.lab===l.id&&h.step!=null){sessionStorage.removeItem('qtit-highlight');setTimeout(()=>{const el=document.getElementById('step-'+h.sec+'-'+h.step);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('step-highlight');setTimeout(()=>el.classList.remove('step-highlight'),3500);}},180);}}catch(e){}}
  if(sec!=null){const el=$('#sec-'+sec);if(el)setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'start'}),60);}
  else window.scrollTo({top:0});
}
function bindDoc(){
  $$('.copy-btn').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied ✓';toast('Copied to clipboard');}catch{const ta=document.createElement('textarea');ta.value=b.dataset.copy;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();b.textContent='Copied ✓';}setTimeout(()=>b.textContent='Copy',1800);});
  $$('[data-lightbox]').forEach(img=>img.onclick=()=>{$('#lightboxImg').src=img.dataset.lightbox;$('#lightboxImg').alt=img.alt;$('#lightboxCap').textContent=img.dataset.cap||'';$('#lightbox').hidden=false;});
}
function reveal(){/* reveal-failsafe */ setTimeout(()=>$$('.reveal').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('in');}),900); if(!('IntersectionObserver' in window)){$$('.reveal').forEach(el=>el.classList.add('in'));return;}const els=$$('.reveal:not(.in)');if(!('IntersectionObserver' in window)){els.forEach(el=>el.classList.add('in'));return;}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.01,rootMargin:'0px 0px 40px 0px'});els.forEach(el=>io.observe(el));setTimeout(()=>els.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('in');}),900);}
function route(){
  const h=location.hash||'#/';
  $$('#sideNav a').forEach(a=>a.classList.toggle('active',h.startsWith('#/lab/'+a.dataset.lab)));
  closeSidebar();
  const m=h.match(/^#\/lab\/(\d+)(?:\/(\d+))?/);
  if(m)return labPage(+m[1],m[2]!=null?+m[2]:null);
  home();
  if(h==='#/labs')setTimeout(()=>$('#labs')?.scrollIntoView({behavior:'smooth'}),60);
}
const searchIndex=[];
labs.forEach(l=>{searchIndex.push({lab:l.id,sec:null,title:'Lab '+l.id+' · '+l.title,text:(l.overview||l.desc)+' '+(l.topics||[]).join(' ')});
  l.sections.forEach((s,i)=>searchIndex.push({lab:l.id,sec:i,title:'Lab '+l.id+' · '+s.heading,text:(s.body||'')+' '+(s.steps||[]).join(' ')+' '+(s.code||[]).map(c=>typeof c==='string'?c:c.text).join(' ')}));});
const gs=$('#globalSearch'),sr=$('#searchResults');
gs.addEventListener('input',()=>{
  const q=gs.value.trim().toLowerCase();
  if(q.length<2){sr.hidden=true;return;}
  const hits=searchIndex.filter(x=>(x.title+' '+x.text).toLowerCase().includes(q)).slice(0,12);
  sr.innerHTML=hits.length?hits.map(h=>`<a href="#/lab/${h.lab}${h.sec!=null?'/'+h.sec:''}"><strong>${esc(h.title)}</strong><small>${esc(h.text.slice(0,110))}…</small></a>`).join(''):'<p class="no-hit">No results. Try “queue”, “OAuth” or “Dialogflow”.</p>';
  sr.hidden=false;
});
sr.addEventListener('click',()=>{sr.hidden=true;gs.value='';});
document.addEventListener('click',e=>{if(!e.target.closest('.header-search'))sr.hidden=true;});
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();gs.focus();}
  if(e.key==='Escape'){$('#lightbox').hidden=true;sr.hidden=true;closeSidebar();}
});
const theme=localStorage.getItem('qtit-theme-v6')==='dark'?'dark':'light';document.documentElement.dataset.theme=theme;
$('#themeToggle').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('qtit-theme-v6',t);};
function closeSidebar(){$('#sidebar').classList.remove('open');$('#scrim').hidden=true;}
$('#burger').onclick=()=>{$('#sidebar').classList.add('open');$('#scrim').hidden=false;};
$('#scrim').onclick=closeSidebar;
$('#lightboxClose').onclick=()=>$('#lightbox').hidden=true;
$('#lightbox').onclick=e=>{if(e.target.id==='lightbox')e.currentTarget.hidden=true;};
$('#resetProgress').onclick=()=>{if(confirm('Reset all lab progress?')){done.clear();checks.clear();save();window.QTIT_LABS=labs;renderSide();route();toast('Progress reset');}};
window.addEventListener('scroll',()=>$('#toTop').classList.toggle('show',scrollY>600));
$('#toTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});
window.addEventListener('hashchange',route);
renderSide();route();
