// Node test: loads data + content, validates structure, links, search index logic
const fs=require('fs'),path=require('path');const dir=__dirname;
global.window={};
for(const f of ['data.js','content-a.js','content-b.js','content-c.js']){
  const p=path.join(dir,f);
  if(!fs.existsSync(p)){console.error('MISSING',f);process.exitCode=1;continue;}
  eval(fs.readFileSync(p,'utf8').replace('const LABS =','global.LABS =')
    +'\n;if(typeof CONTENT_A!=="undefined")window.CONTENT_A=CONTENT_A;'
    +'\n;if(typeof LABS_CONTENT_B!=="undefined")window.CONTENT_B=LABS_CONTENT_B;'
    +'\n;if(typeof CONTENT_C!=="undefined")window.CONTENT_C=CONTENT_C;');
}
const content=[...(window.CONTENT_A||[]),...(window.CONTENT_B||[]),...(window.CONTENT_C||[])];
let fail=0;const ok=(c,m)=>{console.log((c?'PASS':'FAIL')+' '+m);if(!c){fail++;}};
ok(global.LABS.length===13,'13 labs in data.js');
ok(content.length===13,'13 labs in content files, got '+content.length);
let sections=0,steps=0,images=0,videos=0,codes=0,links=0;
for(let i=0;i<13;i++){
  const c=content.find(x=>x.id===i);
  ok(!!c,'lab '+i+' present'); if(!c)continue;
  ok(c.sections&&c.sections.length>=(i===10?1:2),'lab '+i+' sections='+ (c.sections||[]).length+(i===10?' (source: work in progress)':''));
  ok(!!(c.sourceUrl||'').startsWith('https://webexcc-sa.github.io/labs/'),'lab '+i+' sourceUrl');
  (c.sections||[]).forEach(s=>{sections++;steps+=(s.steps||[]).length;images+=(s.images||[]).length;videos+=(s.videos||[]).length;codes+=(s.code||[]).length;links+=(s.links||[]).length;
    if(!s.heading){ok(false,'lab '+i+' section without heading');}
    (s.images||[]).forEach(im=>{const src=typeof im==='string'?im:im.src;if(!/^https?:\/\//.test(src))ok(false,'lab '+i+' bad image '+src);});
    (s.links||[]).forEach(l=>{if(l.url&&!/^https?:\/\//.test(l.url))ok(false,'lab '+i+' bad link '+l.url);});
  });
}
console.log({sections,steps,images,videos,codes,links});
ok(sections>=60,'total sections >=60');
ok(steps>=200,'total steps >=200');
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
for(const s of ['QTIT Webex Contact Center Labs','© 2026 QuadraTech. All Rights Reserved.','quadratech-logo.jpg','favicon-270.jpg','content-a.js','content-b.js','content-c.js'])
  ok(html.includes(s),'index.html contains: '+s);
ok(fs.existsSync(path.join(dir,'assets/quadratech-logo.jpg')),'logo asset exists');
ok(fs.existsSync(path.join(dir,'assets/favicon-270.jpg')),'favicon asset exists');

// v6: v2 look + requested removals + minimal English chatbot UI
const app=fs.readFileSync(path.join(dir,'app.js'),'utf8');
for(const gone of ['Learning Path','One track','Start with Lab 0','cta-band','hero-panel','hero-stats','path-track','Inside the lab','Support'])
  ok(!html.includes(gone)&&!app.includes(gone),'removed: '+gone);
ok(!html.includes('#/path')&&!app.includes('#/path'),'track route removed');
const footer=(html.match(/<footer[\s\S]*?<\/footer>/)||[''])[0];
ok(footer.includes('quadratech-logo.jpg')&&footer.includes('© 2026 QuadraTech. All Rights Reserved.')&&!footer.includes('Learn. Configure'),'footer = logo + copyright only');
ok(!/[\u0600-\u06FF]/.test(html)&&!/[\u0600-\u06FF]/.test(app),'no Arabic in UI (index/app)');
ok(html.includes('Ask me')&&html.includes('placeholder="Ask me…"'),'minimal Ask me chatbot UI');
const css=fs.readFileSync(path.join(dir,'styles.css'),'utf8');
ok(css.includes('[hidden]{display:none!important}'),'hidden overlay fix (lightbox/scrim stay hidden)');
ok(html.includes('data-theme="light"'),'default theme is light');
ok(app.includes("qtit-theme-v6"),'fresh theme key defaults light, old dark not carried');
ok(app.includes('IntersectionObserver')&&app.includes('setTimeout'),'reveal has failsafe, no stuck faded content');
for(const c of ['.lab-icon','.card-cat','.bar i'])ok(css.includes(c),'card class styled: '+c);
ok(html.includes('chatbot.js')&&html.includes('id="chatbot"')&&html.includes('id="chatFab"'),'chatbot wired in index');
const vm=require('vm');const ctx={console};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['data.js','content-a.js','content-b.js','content-c.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx);
vm.runInContext('const C=[...CONTENT_A,...LABS_CONTENT_B,...CONTENT_C];const by={};C.forEach(c=>by[c.id]=c);window.QTIT_LABS=LABS.map(l=>({...l,...by[l.id],id:l.id,sections:by[l.id].sections}));',ctx);
const el=()=>({hidden:true,children:[],classList:{add(){},remove(){}},setAttribute(){},addEventListener(){},querySelectorAll:()=>[],appendChild(c){this.children.push(c);},remove(){this.removed=true;},focus(){},scrollTop:0,scrollHeight:0,style:{},dataset:{}});
ctx.__els={};ctx.document={querySelector:q=>ctx.__els[q]||(ctx.__els[q]=el()),addEventListener(){},createElement:()=>el()};
vm.runInContext(fs.readFileSync(path.join(dir,'chatbot.js'),'utf8'),ctx);
const fb=ctx.QTIT_CHAT.search('عايز أسطب الفيسبوك بيدج بس مش عارف في أي لاب')[0];
ok(fb&&fb.d.lab.id===12&&fb.d.sec===8&&fb.bestStep>=0,'chatbot Arabic Facebook -> Lab 12 sec 12.9 step '+(fb&&fb.bestStep));
const wa=ctx.QTIT_CHAT.search('WhatsApp setup')[0];
ok(wa&&wa.d.lab.id===12&&wa.d.sec===10,'chatbot WhatsApp -> Lab 12 sec 12.11');
const ivr=ctx.QTIT_CHAT.search('عايز أعمل IVR وكيو')[0];
ok(ivr&&ivr.d.lab.id===2,'chatbot Arabic IVR -> Lab 2');
const fr=ctx.QTIT_CHAT.search('comment configurer enregistrement')[0];
ok(!!fr,'chatbot French recording returns a hit');
ok(ctx.QTIT_CHAT.search('حاجة مش موجودة خالص ززز').length===0,'chatbot no-match returns empty');

// v4: Groq wiring with placeholder key + offline fallback (no real key used)
const chatSrc=fs.readFileSync(path.join(dir,'chatbot.js'),'utf8');
const readme=fs.readFileSync(path.join(dir,'README.txt'),'utf8');
ok(chatSrc.indexOf('const GROQ_API_KEY')>-1&&chatSrc.indexOf('const GROQ_API_KEY')<600,'GROQ_API_KEY constant at top of chatbot.js');
ok(chatSrc.includes('PASTE_YOUR_NEW_GROQ_API_KEY_HERE'),'placeholder key, to be replaced by owner');
ok(!/gsk_[A-Za-z0-9]{10,}/.test(chatSrc)&&!/gsk_[A-Za-z0-9]{10,}/.test(readme),'no real Groq key in chatbot.js or README');
ok(ctx.QTIT_CHAT.model==='openai/gpt-oss-20b','fast Groq model configured');
ok(ctx.QTIT_CHAT.endpoint==='https://api.groq.com/openai/v1/chat/completions','Groq endpoint configured');
ok(ctx.QTIT_CHAT.hasGroqKey()===false,'placeholder key => offline mode');
const fakeKey='test-key-1234567890abcd';
ok(ctx.QTIT_CHAT.hasGroqKey(fakeKey)===true,'pasted key detected');
const msgs=ctx.QTIT_CHAT.buildGroqMessages('عايز أسطب الفيسبوك بيدج',[fb]);
ok(msgs[0].content.includes('exact language'),'Groq prompt: reply in user language');
ok(msgs[1].content.includes('Lab 12')&&msgs[1].content.includes('#/lab/12/8'),'Groq context carries lab/section route');
ok(/Steps:/.test(msgs[1].content),'Groq context carries steps');
(async()=>{
  let seen=null;
  const mockOk=async(url,opts)=>{seen={url,opts};return{ok:true,status:200,json:async()=>({choices:[{message:{content:'روح Lab 12 قسم فيسبوك وكمل الخطوات.'}}]})};}
  const txt=await ctx.QTIT_CHAT.groqAnswer('عايز أسطب الفيسبوك بيدج',[fb],mockOk,fakeKey);
  ok(txt.includes('Lab 12'),'mock Groq answer returned');
  ok(seen.url===ctx.QTIT_CHAT.endpoint,'mock Groq called endpoint');
  const body=JSON.parse(seen.opts.body);
  ok(body.model==='openai/gpt-oss-20b'&&body.messages.length===2,'mock Groq payload model+messages');
  ok(seen.opts.headers.Authorization==='Bearer '+fakeKey,'mock Groq auth header from code constant value');
  let threw=false;
  try{await ctx.QTIT_CHAT.groqAnswer('x',[fb],async()=>({ok:false,status:401,json:async()=>({})}),fakeKey);}catch(e){threw=true;}
  ok(threw,'Groq HTTP error throws => caller falls back offline');
  threw=false;
  try{await ctx.QTIT_CHAT.groqAnswer('x',[fb],mockOk);}catch(e){threw=e.message==='no-key';}
  ok(threw,'no key => groqAnswer refuses, offline fallback used');
  await ctx.QTIT_CHAT.ask('عايز أسطب الفيسبوك بيدج');
  const rendered=ctx.__els['#chatMessages'].children.map(c=>c.innerHTML||'').join(' ');
  ok(rendered.includes('Lab 12')&&rendered.includes('#/lab/12/8'),'offline ask (placeholder key) renders Lab 12 link');
  console.log(fail?fail+' FAILURES':'ALL TESTS PASS');
  process.exitCode=fail?1:0;
})();
