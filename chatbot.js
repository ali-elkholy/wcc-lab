/* QTIT Lab Assistant — Groq-powered answers grounded in local lab search,
   with a fully offline multilingual keyword/concept search fallback. */
(function(){
'use strict';
/* ===== Groq settings — paste your NEW Groq API key between the quotes ===== */
const GROQ_API_KEY = 'PASTE_YOUR_NEW_GROQ_API_KEY_HERE';
const GROQ_MODEL = 'openai/gpt-oss-20b';
const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const labs=window.QTIT_LABS||[];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- normalization ---------- */
function norm(s){
  return String(s||'').toLowerCase()
    .normalize('NFKD').replace(/[\u0300-\u036f]/g,'')          // latin accents
    .replace(/[\u064B-\u0652\u0640]/g,'')                      // arabic diacritics/tatweel
    .replace(/[إأآا]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
    .replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/[^a-z0-9\u0600-\u06FF\u0400-\u04FF\u4e00-\u9fff]+/g,' ')
    .replace(/\s+/g,' ').trim();
}
const STOP=new Set(('the a an and or to of in on for with how do i can me my is are where what which this that it setup set configure install create add make need want please lab labs section step steps '+
'في من الى علي عن ان ما ماذا اين كيف عايز عاوز اريد ابغى بدي هل لو انا احنا هو هي ده دي دا كده كدا علشان عشان مش لا اي حاجه مكان الاقي الاقيه اعمل اسطب اثبت اركب اشغل اجهز اضبط اظبط اعداد تركيب تثبيت انشاء اضافه '+
'je tu il nous vous les des une un est dans pour comment ou quiero necesito como donde ich und die das wie wo ich mochte voglio come dove eu quero como onde ben istiyorum nasil nerede').split(/\s+/).map(norm));
function tokens(s){return norm(s).split(' ').filter(t=>t.length>1&&!STOP.has(t));}

/* ---------- multilingual concept dictionary ----------
   query words (any language) -> canonical English terms present in lab content */
const CONCEPTS=[
 ['facebook messenger fbm meta فيسبوك فايسبوك ماسنجر صفحه صفحة بيدج', 'facebook messenger page fbm'],
 ['whatsapp واتساب واتس اب واتس', 'whatsapp'],
 ['instagram انستجرام انستا', 'instagram'],
 ['email mail gmail ايميل بريد اميل', 'email gmail'],
 ['sms text message رسايل رسائل نصيه', 'sms'],
 ['chat widget livechat شات محادثه دردشه', 'chat widget'],
 ['ivr menu greeting ترحيب قائمه رد الي', 'ivr flow menu greeting'],
 ['queue queues كيو طابور انتظار', 'queue'],
 ['entry point channel رقم الدخول نقطه دخول', 'entry point channel'],
 ['flow flows designer فلو تدفق مسار', 'flow'],
 ['agent desktop وكيل موظف ايجنت سطح المكتب', 'agent desktop'],
 ['supervisor مشرف مراقبه سوبرفايزر', 'supervisor'],
 ['report reports analyzer dashboard kpi تقارير تقرير تحليلات لوحه', 'analyzer report dashboard'],
 ['record recording calabrio تسجيل مكالمات جوده', 'recording calabrio quality'],
 ['outbound campaign dialer مكالمات صادره حمله اتصال خارجي', 'outbound campaign'],
 ['crm salesforce dynamics servicenow zendesk', 'crm salesforce'],
 ['ai dialogflow virtual agent bot bots ذكاء اصطناعي بوت روبوت', 'dialogflow virtual agent bot'],
 ['tts text to speech صوت نطق تحويل نص', 'tts speech'],
 ['api apis oauth token webhook webhooks برمجه ربط تكامل', 'api oauth webhook'],
 ['provision provisioning license licenses user users ترخيص تراخيص مستخدمين تفعيل', 'provisioning license users'],
 ['feedback survey journey استبيان رضا تقييم عميل', 'feedback survey journey'],
 ['callback معاوده اتصال رد الاتصال', 'callback'],
 ['skill skills routing توجيه مهارات', 'skill routing'],
 ['template templates قالب قوالب رساله جاهزه', 'template'],
 ['connect engage كونكت انجيج', 'connect engage'],
 ['control hub كنترول هب اداره', 'control hub'],
 ['digital channels قنوات رقميه سوشيال اجتماعي', 'digital channels'],
 ['troubleshoot debug error problem مشكله خطا عطل تصحيح', 'troubleshooting debug'],
 ['variable variables متغير متغيرات', 'variables'],
 ['scheduler schedule جدوله مواعيد', 'scheduler'],
 ['screen pop اظهار بيانات العميل', 'screen pop'],
 ['click to call اتصال بنقره', 'click call'],
 ['music hold انتظار موسيقي', 'music hold'],
 ['comfort message رساله انتظار', 'comfort message'],
 ['team teams تيم فريق فرق', 'team'],
 ['site sites موقع مواقع', 'site'],
 ['multimedia وسائط متعدده', 'multimedia'],
 ['voice صوت مكالمه مكالمات تليفون هاتف', 'voice call telephony'],
 ['rapport rapports','report'],['enregistrement','recording'],['attente','queue'],['superviseur','supervisor'],['campagne','campaign'],['courriel','email'],
 ['informe informes','report'],['grabacion','recording'],['cola','queue'],['campana','campaign'],['correo','email'],
 ['bericht berichte','report'],['aufzeichnung','recording'],['warteschlange','queue'],['kampagne','campaign'],
 ['relatorio','report'],['gravacao','recording'],['fila','queue'],['campanha','campaign'],
 ['rapor','report'],['kayit','recording'],['kuyruk','queue'],['temsilci','agent'],['kampanya','campaign'],
 ['отчет','report'],['запись','recording'],['очередь','queue'],['супервизор','supervisor'],['кампания','campaign'],
];
const conceptMap=[];
CONCEPTS.forEach(([q,canon])=>{const ct=tokens(canon);tokens(q).forEach(t=>conceptMap.push([t,ct]));});
function expand(qTokens){
  const out=new Map(); // term -> weight
  qTokens.forEach(t=>out.set(t,Math.max(out.get(t)||0,1)));
  qTokens.forEach(t=>conceptMap.forEach(([k,ct])=>{
    if(t===k||(t.length>4&&k.length>4&&(t.startsWith(k)||k.startsWith(t))))
      ct.forEach(c=>out.set(c,Math.max(out.get(c)||0,.9)));
  }));
  return out;
}

/* ---------- index ---------- */
const docs=[];
labs.forEach(l=>{
  (l.sections||[]).forEach((s,i)=>{
    const code=(s.code||[]).map(c=>typeof c==='string'?c:(c.text||'')).join(' ');
    docs.push({lab:l,sec:i,heading:s.heading||'',
      head:norm((l.title||'')+' '+(s.heading||'')),
      body:norm((s.body||'')+' '+(l.overview||l.desc||'')),
      steps:(s.steps||[]).map(st=>({raw:st,n:norm(st)})),
      code:norm(code), rawCode:code, rawBody:s.body||''});
  });
});
function scoreDoc(d,terms,phrase){
  let sc=0,bestStep=-1;const stepScores={};
  terms.forEach((w,t)=>{
    if(d.head.includes(t))sc+=14*w;
    if(d.body.includes(t))sc+=4*w;
    if(d.code.includes(t))sc+=3*w;
    d.steps.forEach((st,j)=>{if(st.n.includes(t)){sc+=6*w;stepScores[j]=(stepScores[j]||0)+6*w+Math.max(0,5-j*.8);}});
  });
  if(phrase&&phrase.length>3){
    if(d.head.includes(phrase))sc+=30;
    if(d.body.includes(phrase))sc+=10;
    d.steps.forEach((st,j)=>{if(st.n.includes(phrase)){sc+=16;stepScores[j]=(stepScores[j]||0)+16;}});
  }
  Object.entries(stepScores).forEach(([j,v])=>{if(bestStep<0||v>stepScores[bestStep])bestStep=+j;});
  return {sc,bestStep};
}
const SETUP_WORDS=['setup','install','configure','configuration','اسطب','اثبت','اركب','اجهز','اعداد','تركيب','تثبيت','configurer','configurar','einrichten','kurulum'];
const TOPIC_LAB=[
 [['facebook','messenger','fbm','whatsapp','instagram','sms','digital'],12],
 [['ivr'],2],[['supervisor'],4],[['analyzer'],5],[['calabrio'],10],
 [['outbound','campaign'],9],[['crm','salesforce'],6],[['dialogflow','tts'],7],
 [['feedback','survey','journey'],8],[['oauth','webhook'],11],
 [['provisioning'],0],[['multimedia'],1]
];
function search(query){
  const qn=norm(query), qt=tokens(query);
  if(!qt.length)return [];
  const terms=expand(qt);
  const setupIntent=SETUP_WORDS.some(w=>qn.includes(norm(w)));
  const scored=docs.map(d=>{
    let {sc,bestStep}=scoreDoc(d,terms,qt.join(' '));
    if(setupIntent&&/config|setup|provision|channel/.test(d.head))sc+=8;
    TOPIC_LAB.forEach(([keys,lab])=>{if(d.lab.id===lab&&keys.some(k=>terms.has(k)))sc+=35;});
    if(terms.has('ivr')&&d.lab.id===2&&d.sec===1)sc+=18;
    if(terms.has('facebook')&&d.lab.id===12&&d.sec===8)sc+=18;
    if(terms.has('whatsapp')&&d.lab.id===12&&d.sec===10)sc+=18;
    return {d,sc,bestStep};
  }).filter(x=>x.sc>0).sort((a,b)=>b.sc-a.sc);
  // diversify: max 1 per section, prefer distinct labs after first
  const out=[],seenSec=new Set();
  for(const x of scored){
    const key=x.d.lab.id+':'+x.d.sec;
    if(seenSec.has(key))continue;
    seenSec.add(key);out.push(x);
    if(out.length>=3)break;
  }
  return out;
}

/* ---------- language of reply ---------- */
function langOf(q){
  if(/[\u0600-\u06FF]/.test(q))return 'ar';
  const n=' '+norm(q)+' ';
  if(/\b(je|comment|configurer|rapport|enregistrement)\b/.test(n))return 'fr';
  if(/\b(quiero|como|configurar|informe|grabacion)\b/.test(n))return 'es';
  if(/\b(ich|wie|einrichten|bericht|aufzeichnung)\b/.test(n))return 'de';
  return 'en';
}
const T={
 ar:{found:'لقيتها لك 👇 دي أقرب أماكن في اللابات:',go:'روح للمكان ده ←',step:'خطوة',none:'مش لاقي مكان واضح لكده في اللابات. جرّب كلمة أبسط، زي: فيسبوك، واتساب، IVR، تسجيل، تقارير، API.',hello:'أهلًا 👋 اسألني بأي لغة عن أي حاجة في اللابات، وأنا أوديك للاب والمكان الصح على طول.\nمثال: «عايز أسطب الفيسبوك بيدج»',dir:'rtl'},
 en:{found:'Found it 👇 Closest places in the labs:',go:'Go there →',step:'Step',none:'No clear match in the labs. Try a simpler word, e.g. Facebook, WhatsApp, IVR, recording, reports, API.',hello:'Hi 👋 Ask me in any language about anything in the labs and I will take you to the right lab and exact place.\nExample: “I want to set up a Facebook Page”',dir:'ltr'},
 fr:{found:'Trouvé 👇 Endroits les plus proches :',go:'Y aller →',step:'Étape',none:'Aucun résultat clair. Essayez : Facebook, WhatsApp, IVR, enregistrement, rapports, API.',hello:'Bonjour 👋 Demandez-moi dans n’importe quelle langue.',dir:'ltr'},
 es:{found:'Encontrado 👇 Lugares más cercanos:',go:'Ir allí →',step:'Paso',none:'Sin resultado claro. Prueba: Facebook, WhatsApp, IVR, grabación, informes, API.',hello:'Hola 👋 Pregúntame en cualquier idioma.',dir:'ltr'},
 de:{found:'Gefunden 👇 Nächste Stellen in den Labs:',go:'Dorthin →',step:'Schritt',none:'Kein klarer Treffer. Versuchen Sie: Facebook, WhatsApp, IVR, Aufzeichnung, Berichte, API.',hello:'Hallo 👋 Fragen Sie mich in jeder Sprache.',dir:'ltr'},
};

/* ---------- UI ---------- */
const fab=$('#chatFab'),box=$('#chatbot'),msgs=$('#chatMessages'),form=$('#chatForm'),input=$('#chatInput'),sug=$('#chatSuggestions');
if(!fab||!box)return;
let greeted=false;
function addMsg(html,who,dir){
  const div=document.createElement('div');
  div.className='chat-msg '+who;
  if(dir)div.dir=dir;
  div.innerHTML=html;
  msgs.appendChild(div);
  msgs.scrollTop=msgs.scrollHeight;
  return div;
}
function suggestions(){
  const items=['Facebook Page','WhatsApp','IVR queue','Analyzer','Recording','API OAuth'];
  sug.innerHTML=items.map(x=>`<button type="button">${esc(x)}</button>`).join('');
  sug.querySelectorAll('button').forEach(b=>b.onclick=()=>ask(b.textContent));
}
function openChat(){
  box.hidden=false;fab.setAttribute('aria-expanded','true');fab.classList.add('open');
  if(!greeted){greeted=true;addMsg('Ask me','bot','ltr');}
  setTimeout(()=>input.focus(),60);
}
function closeChat(){box.hidden=true;fab.setAttribute('aria-expanded','false');fab.classList.remove('open');}
fab.onclick=()=>box.hidden?openChat():closeChat();
$('#chatClose').onclick=closeChat;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)closeChat();});

function renderHits(hits,t,introHtml){
  let html=introHtml||esc(t.found);
  hits.forEach(({d,bestStep},idx)=>{
    const route='#/lab/'+d.lab.id+'/'+d.sec;
    const stepTxt=bestStep>=0&&d.steps[bestStep]?d.steps[bestStep].raw:'';
    html+=`<div class="chat-hit${idx===0?' top':''}">
      <strong>Lab ${d.lab.id} · ${esc(d.lab.title)}</strong>
      <span>${esc(d.heading)}</span>
      ${stepTxt?`<small>${esc(t.step)} ${bestStep+1}: ${esc(stepTxt.slice(0,180))}${stepTxt.length>180?'…':''}</small>`:''}
      <a class="chat-go" href="${route}" data-lab="${d.lab.id}" data-sec="${d.sec}" data-step="${bestStep}">${esc(t.go)}</a>
    </div>`;
  });
  const div=addMsg(html,'bot',t.dir);
  div.querySelectorAll('.chat-go').forEach(a=>a.addEventListener('click',()=>{
    const step=+a.dataset.step;
    if(step>=0)sessionStorage.setItem('qtit-highlight',JSON.stringify({lab:+a.dataset.lab,sec:+a.dataset.sec,step}));
    if(location.hash===a.getAttribute('href')){
      setTimeout(()=>{const el=document.getElementById('step-'+a.dataset.sec+'-'+step)||document.getElementById('sec-'+a.dataset.sec);
        if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('step-highlight');setTimeout(()=>el.classList.remove('step-highlight'),3500);}},80);
    }
    if(window.innerWidth<720)closeChat();
  }));
  return div;
}
function offlineAnswer(query,hits){
  const t=T[langOf(query)]||T.en;
  hits=hits||search(query);
  if(!hits.length){addMsg(esc(t.none),'bot',t.dir);return;}
  renderHits(hits,t);
}

/* ---------- Groq (grounded in local search, offline fallback) ---------- */
function hasGroqKey(key){
  key=String(key===undefined?GROQ_API_KEY:key||'').trim();
  return key.length>=20&&!/PASTE_|YOUR_|PLACEHOLDER|XXXX/i.test(key);
}
function clip(s,n){s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n)+'…':s;}
function buildContext(hits){
  return hits.map(({d,bestStep},i)=>{
    const around=d.steps
      .map((st,j)=>({st,j}))
      .filter(({j})=>bestStep<0?j<6:Math.abs(j-bestStep)<=3)
      .map(({st,j})=>'  '+(j+1)+'. '+clip(st.raw,260)).join('\n');
    return '['+(i+1)+'] Lab '+d.lab.id+' · '+d.lab.title+'\n'
      +'Section: '+d.heading+'\n'
      +'Route: #/lab/'+d.lab.id+'/'+d.sec+(bestStep>=0?' (highlight step '+(bestStep+1)+')':'')+'\n'
      +(d.rawBody?'About: '+clip(d.rawBody,900)+'\n':'')
      +(around?'Steps:\n'+around+'\n':'')
      +(d.rawCode?'Code/config excerpt: '+clip(d.rawCode,500)+'\n':'');
  }).join('\n');
}
function buildGroqMessages(query,hits){
  return [
    {role:'system',content:
      'You are the QTIT Webex Contact Center Labs assistant by QuadraTech. '
      +'Answer in the exact language and dialect of the user question (Egyptian Arabic stays Egyptian Arabic). '
      +'Use ONLY the lab context provided; never invent labs, sections, steps, settings or links. '
      +'Be concise and practical: say which lab and section to open, then the key steps in order. '
      +'Do not output URLs, routes or markdown links — the page shows clickable lab/section/step links under your answer. '
      +'If the context does not answer the question, say so plainly in the user language and suggest a simpler keyword.'},
    {role:'user',content:'Question: '+query+'\n\nClosest lab context:\n'+buildContext(hits)}
  ];
}
async function groqAnswer(query,hits,fetchImpl,key){
  if(!hasGroqKey(key))throw new Error('no-key');
  const doFetch=fetchImpl||(typeof fetch!=='undefined'?fetch:null);
  if(!doFetch)throw new Error('no-fetch');
  let timer=null,signal;
  if(typeof AbortController!=='undefined'&&typeof setTimeout!=='undefined'){
    const ctl=new AbortController();signal=ctl.signal;
    timer=setTimeout(()=>ctl.abort(),15000);
  }
  try{
    const res=await doFetch(GROQ_ENDPOINT,{
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+String(key===undefined?GROQ_API_KEY:key).trim()},
      body:JSON.stringify({
        model:GROQ_MODEL,
        messages:buildGroqMessages(query,hits),
        temperature:0.2,
        max_completion_tokens:600
      }),
      signal
    });
    if(!res||!res.ok)throw new Error('groq-http-'+(res&&res.status));
    const data=await res.json();
    const text=data&&data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content;
    if(!text||!String(text).trim())throw new Error('groq-empty');
    return String(text).trim();
  }finally{if(timer)clearTimeout(timer);}
}
function formatAiText(text){
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/\n/g,'<br>');
}
async function answer(query){
  const t=T[langOf(query)]||T.en;
  const hits=search(query);
  if(hits.length&&hasGroqKey()){
    try{
      const text=await groqAnswer(query,hits);
      renderHits(hits,t,formatAiText(text));
      return;
    }catch(e){/* no key / offline / Groq error: fall through to local answer */}
  }
  offlineAnswer(query,hits);
}
async function ask(q){
  q=String(q||'').trim();if(!q)return;
  addMsg(esc(q),'user',/[\u0600-\u06FF]/.test(q)?'rtl':'ltr');
  input.value='';
  const typing=addMsg('<span class="chat-typing"><i></i><i></i><i></i></span>','bot');
  try{await answer(q);}finally{typing.remove();}
}
form.addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
window.QTIT_CHAT={search,ask,openChat,hasGroqKey,buildContext,buildGroqMessages,groqAnswer,offlineAnswer,model:GROQ_MODEL,endpoint:GROQ_ENDPOINT};
})();
