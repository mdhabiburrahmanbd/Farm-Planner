const pages = [['home','▦','সারসংক্ষেপ'],['land','◇','জমি ও অবকাঠামো'],['options','✿','ফসল ও পশুপালন'],['calendar','▣','কাজের ক্যালেন্ডার'],['budget','◎','খরচ ও আয়'],['decisions','▤','সংরক্ষিত সিদ্ধান্ত']];
const months = 'জানুয়ারি ফেব্রুয়ারি মার্চ এপ্রিল মে জুন জুলাই আগস্ট সেপ্টেম্বর অক্টোবর নভেম্বর ডিসেম্বর'.split(' ');
const tasks = [
 ['বার্ষিক বাজেট ও বিক্রির লক্ষ্য লিখুন','বীজ ও সরঞ্জামের তালিকা করুন'],
 ['ফসলের বিন্যাস আঁকুন','পশুর আশ্রয় ও খাবারের মজুত দেখুন'],
 ['মাটি পরীক্ষার নমুনা সংগ্রহের পরিকল্পনা করুন','ঘরের ভেতরে চারা তৈরির সময় ঠিক করুন'],
 ['বেড়া, পানি ও সেচ পরীক্ষা করুন','স্থানীয় আবহাওয়া দেখে শীতসহনশীল ফসলের বপন ঠিক করুন'],
 ['স্থানীয় শেষ তুষারের পূর্বাভাস দেখে উষ্ণ মৌসুমের চারা লাগান','বাজারে বিক্রির ব্যবস্থা করুন'],
 ['আগাছা পরিষ্কার ও সেচ পরীক্ষা করুন','চারণভূমির ব্যবহার পর্যায়ক্রমে সাজান'],
 ['ফসল সংগ্রহ ও বিক্রির হিসাব লিখুন','পশুর পানি ও ছায়া পরীক্ষা করুন'],
 ['ফসলের উৎপাদন ও অপচয়ের হিসাব নিন','শরতের ফসলের পরিকল্পনা করুন'],
 ['সংগ্রহ ও সংরক্ষণের ব্যবস্থা করুন','শীতের পশুখাদ্য মজুতের হিসাব করুন'],
 ['তুষারের আগে অবশিষ্ট ফসল তুলুন','সেচলাইন শীতের জন্য প্রস্তুত করুন'],
 ['পশুশালার শীতকালীন প্রস্তুতি পরীক্ষা করুন','সরঞ্জাম পরিষ্কার করে রাখুন'],
 ['বছরের আয় ও খরচ পর্যালোচনা করুন','পরের বছরের ফসল ও পশুর সংখ্যা ঠিক করুন']
];
const opts = [
 {id:'veg',group:'ফসল',name:'মিশ্র সবজি',unit:'একর',description:'বারবার সংগ্রহ ও সরাসরি বিক্রির সুযোগ। নিয়মিত সেচ ও শ্রম লাগে।',q:0.5,y:4000,p:2,c:2500},
 {id:'garlic',group:'ফসল',name:'রসুন',unit:'একর',description:'একবারে বড় সংগ্রহ। শুকানো ও সংরক্ষণের জায়গা দরকার।',q:0,y:3500,p:3,c:4500},
 {id:'berries',group:'ফসল',name:'বেরি',unit:'একর',description:'প্রতিষ্ঠিত গাছের উৎপাদন ধরে হিসাব করুন। প্রথম দিকের বছরগুলোতে ফলন কম হতে পারে।',q:0,y:2500,p:4,c:4500},
 {id:'hens',group:'পশুপালন',name:'ডিমের মুরগি',unit:'টি',description:'নিয়মিত ডিম বিক্রির সুযোগ। প্রতিদিন পরিচর্যা ও নিরাপদ ঘর দরকার।',q:20,y:18,p:5,c:48},
 {id:'goats',group:'পশুপালন',name:'মাংসের ছাগল',unit:'টি',description:'চারণ, মজবুত বেড়া ও শীতের খাবার দরকার। বিক্রির পথ আগে ঠিক করুন।',q:0,y:1,p:280,c:210},
 {id:'sheep',group:'পশুপালন',name:'মাংসের ভেড়া',unit:'টি',description:'চারণ ও পরজীবী নিয়ন্ত্রণের পরিকল্পনা দরকার।',q:0,y:1,p:300,c:220}
];
const areas=[['houseArea','বাড়ি ও আঙিনা','#4b725e'],['cropArea','ফসলি জমি','#84a551'],['pasture','চারণভূমি','#dfb567'],['utility','রাস্তা ও খামার স্থাপনা','#789e9c']];
const capital=[['house','বাড়ি কেনা বা নির্মাণ'],['prep','রাস্তা ও জমি প্রস্তুতি'],['water','কূপ, পানি ও সেচ'],['septic','পয়োনিষ্কাশন ও বিদ্যুৎ'],['fence','বেড়া'],['barn','পশুশালা ও সংরক্ষণ'],['tools','যন্ত্রপাতি ও অন্যান্য']];
const running=[['labor','শ্রম'],['insurance','বিমা ও সম্পত্তি কর'],['utilities','পানি, বিদ্যুৎ ও জ্বালানি'],['other','অন্যান্য বার্ষিক ব্যয়'],['extra','অন্যান্য বার্ষিক আয়']];
const initial={county:'',land:5,rate:12000,houseArea:0.75,cropArea:1,pasture:2,utility:0.5,house:175000,prep:8000,water:12000,septic:18000,fence:7000,barn:12000,tools:5000,labor:0,insurance:2500,utilities:1200,other:500,extra:0,options:Object.fromEntries(opts.map(({id,q,y,p,c})=>[id,{q,y,p,c}])),checks:{},custom:{},notes:[],scenarios:[]};
const key='michigan-farm-plan-v1';
const copy=x=>JSON.parse(JSON.stringify(x));
let state;
try {state={...copy(initial),...JSON.parse(localStorage.getItem(key)||'{}')};} catch {state=copy(initial);}
let page='home';
let month=Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/Detroit',month:'numeric'}).format(new Date()))-1;
const $=id=>document.getElementById(id);
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bn=new Intl.NumberFormat('bn-BD',{maximumFractionDigits:2});
const num=x=>bn.format(Math.abs(x)<1e-8?0:x);
const usd=x=>(x<0?'−':'')+'$'+num(Math.abs(x));
const sum=x=>x.reduce((a,b)=>a+b,0);
function totals(s) {
 const allocation=sum(areas.map(([k])=>s[k]));
 const crops=sum(opts.filter(o=>o.group==='ফসল').map(o=>s.options[o.id].q));
 const income=sum(opts.map(o=>{const {q,y,p}=s.options[o.id];return q*y*p;}))+s.extra;
 const operating=sum(opts.map(o=>{const {q,c}=s.options[o.id];return q*c;}))+sum(running.slice(0,-1).map(([k])=>s[k]));
 const setup=s.land*s.rate+sum(capital.map(([k])=>s[k]));
 return {remaining:s.land-allocation,crops,income,operating,setup,net:income-operating,first:income-operating-setup};
}
function save(message='এই ব্রাউজারে সংরক্ষিত') {
 try {localStorage.setItem(key,JSON.stringify(state));$('status').textContent=message;return true;}
 catch {$('status').textContent='সংরক্ষণ করা যায়নি। পরিবর্তন শুধু খোলা পৃষ্ঠায় আছে।';return false;}
}
const field=(k,label,value=state[k],step='0.01')=>'<label>'+label+'<input type="text" inputmode="decimal" data-number="'+k+'" data-step="'+step+'" value="'+num(value).replace(/,/g,'')+'"></label>';
const fields=(list,suffix='')=>'<div class="fields">'+list.map(([k,l])=>field(k,l+suffix)).join('')+'</div>';
const heading=(title,desc)=>'<div class="lead"><h1>'+title+'</h1><p class="muted">'+desc+'</p></div>';
const metrics=items=>'<div class="metrics">'+items.map(([label,val])=>'<div class="metric"><span>'+label+'</span><strong>'+val+'</strong></div>').join('')+'</div>';
const landWarning=t=>[t.remaining< -1e-8?'মোট বরাদ্দ জমির চেয়ে '+num(-t.remaining)+' একর বেশি।':'',t.crops-state.cropArea>1e-8?'ফসলের জন্য পরিকল্পিত জমি বরাদ্দের চেয়ে '+num(t.crops-state.cropArea)+' একর বেশি।':''].filter(Boolean).join(' ');
function landChart(t){
 const pieces=[...areas.map(([k,l,c])=>[state[k],l,c]),[Math.max(0,t.remaining),'অবরাদ্দ জমি','#dce3d9']];
 const total=sum(pieces.map(([v])=>v));
 return '<div class="bar" aria-hidden="true">'+pieces.map(([v,,c])=>'<span style="width:'+(total?v/total*100:0)+'%;background:'+c+'"></span>').join('')+'</div><div class="legend">'+pieces.map(([v,l,c])=>'<span><i style="background:'+c+'"></i>'+l+' · '+num(v)+'</span>').join('')+'</div><p class="notice">'+landWarning(t)+'</p>';
}
const finance=t=>metrics([['এককালীন বিনিয়োগ',usd(t.setup)],['বার্ষিক আয়',usd(t.income)],['বার্ষিক পরিচালন ব্যয়',usd(t.operating)],['বার্ষিক উদ্বৃত্ত / ঘাটতি',usd(t.net)]]);
function monthTasks(m) {
 return [...tasks[m].map((label,i)=>({id:'base'+i,label})),...(state.custom[m]||[])];
}
function monthList(m){
 const list=monthTasks(m);
 return list.map(({id,label})=>'<div class="row"><label class="check"><input type="checkbox" data-task="'+m+':'+id+'" '+(state.checks[m+':'+id]?'checked':'')+'><span>'+safe(label)+'</span></label></div>').join('');
}
function scenarioRows(t) {
 const row=(name,b)=>'<tr><th scope="row">'+safe(name)+'</th><td>'+usd(b.setup)+'</td><td>'+usd(b.income)+'</td><td>'+usd(b.operating)+'</td><td>'+usd(b.net)+'</td><td>'+usd(b.first)+'</td></tr>';
 return row('বর্তমান পরিকল্পনা',t)+state.scenarios.map(x=>row(x.name,totals(x.plan))).join('');
}
function render() {
 const t=totals(state);
 $('nav').innerHTML=pages.map(([id,icon,label])=>'<button data-page="'+id+'" '+(page===id?'aria-current="page"':'')+'><i aria-hidden="true">'+icon+'</i>'+label+'</button>').join('');
 if(page==='home'){
  $('view').innerHTML='<section class="hero"><div class="eyebrow">মিশিগান · সমন্বিত খামার</div><h1>আমার জমি, বাড়ি ও খামার</h1><p>জমি ভাগ করুন, ফসল ও পশু বেছে নিন, আর বিনিয়োগের আগে সম্ভাব্য আয় ও খরচ মিলিয়ে দেখুন।</p><button data-page="land">জমির পরিকল্পনা খুলুন</button></section>'+metrics([['মোট জমি',num(state.land)+' একর'],['এককালীন বিনিয়োগ',usd(t.setup)],['বার্ষিক আয়',usd(t.income)],['বার্ষিক উদ্বৃত্ত / ঘাটতি',usd(t.net)]])+'<div class="grid"><section class="panel"><h2>জমির ব্যবহার</h2><p class="muted">'+(state.county?safe(state.county)+' কাউন্টি · ':'')+'একর হিসাবে বরাদ্দ</p>'+landChart(t)+'</section><section class="panel"><h2>'+months[month]+' মাসের কাজ</h2><div id="taskList">'+monthList(month)+'</div><div class="actions"><button class="secondary" data-page="calendar">পুরো ক্যালেন্ডার দেখুন</button></div></section></div><p class="muted">শুরুর সংখ্যা ও কাজের তালিকা সম্পাদনযোগ্য উদাহরণ।</p>';
 }
 if(page==='land'){
  $('view').innerHTML=heading('জমি ও অবকাঠামো','বাড়ি, আবাদ, চারণ ও স্থাপনার জন্য জমি ভাগ করুন।')+
  '<section class="panel section"><h2>জমির তথ্য</h2><div class="fields"><label>মিশিগানের কাউন্টি<input data-county maxlength="100" value="'+safe(state.county)+'" placeholder="যেমন ওয়েন"></label>'+field('land','মোট জমি · একর')+field('rate','প্রতি একরের দাম · ডলার')+'</div><p id="landCost"></p></section>'+
  '<section class="panel section"><h2>জমি বরাদ্দ</h2>'+fields(areas,' · একর')+'<div id="landChart"></div></section>'+
  '<section class="panel section"><h2>স্থাপনা ও সরঞ্জামের বাজেট</h2>'+fields(capital,' · ডলার')+'<p id="landSetup"></p></section>';
 }
 if(page==='options'){
  const groups=['ফসল','পশুপালন'].map(group=>'<section class="panel section"><h2>'+group+'</h2><div class="scroller"><table><thead><tr><th scope="col">বিকল্প</th><th scope="col">পরিমাণ</th><th scope="col">এককপ্রতি বিক্রয়যোগ্য ফলন</th><th scope="col">বিক্রয়দর · ডলার</th><th scope="col">এককপ্রতি ব্যয় · ডলার</th><th scope="col">বার্ষিক অবদান</th></tr></thead><tbody>'+opts.filter(o=>o.group===group).map(o=>'<tr><th scope="row">'+o.name+'</th>'+[['q',o.unit],['y',o.id==='hens'?'ডজন / মুরগি':group==='ফসল'?'পাউন্ড / একর':'বিক্রি / পশু'],['p',o.id==='hens'?'প্রতি ডজন':group==='ফসল'?'প্রতি পাউন্ড':'প্রতি পশু'],['c','প্রতি '+o.unit]].map(([k,l])=>'<td>'+field(o.id+'.'+k,l,state.options[o.id][k],group==='পশুপালন'&&k==='q'?'1':'0.01')+'</td>').join('')+'<td id="net-'+o.id+'"></td></tr>').join('')+'</tbody></table></div></section>').join('');
  $('view').innerHTML=heading('ফসল ও পশুপালন','পরিমাণ শূন্য রাখলে বিকল্পটি মোট হিসাবে যোগ হবে না। বার্ষিক অবদান থেকে সাধারণ খরচ এখনো বাদ দেওয়া হয়নি।')+groups+'<p id="optionArea" class="notice"></p><div class="grid">'+opts.map(o=>'<article class="panel"><h3>'+o.name+'</h3><p class="muted">'+o.description+'</p></article>').join('')+'</div>';
 }
 if(page==='calendar'){
  $('view').innerHTML=heading('কাজের ক্যালেন্ডার','মাস বেছে কাজ দেখুন, নতুন কাজ যোগ করুন ও সম্পন্ন হলে টিক দিন। নমুনা কাজের সময় স্থানীয় আবহাওয়া অনুযায়ী ঠিক করুন।')+
  '<div class="chips" aria-label="মাস">'+months.map((m,i)=>'<button data-month="'+i+'" aria-pressed="'+(month===i)+'">'+m+'</button>').join('')+'</div><section class="panel"><h2>'+months[month]+'</h2><p class="muted" id="progress"></p><div id="taskList">'+monthList(month)+'</div><form id="taskForm"><div class="actions"><label>নতুন কাজ<input name="task" maxlength="180" required></label><button>কাজ যোগ করুন</button></div></form></section>';
 }
 if(page==='budget'){
  $('view').innerHTML=heading('খরচ ও আয়','সব অঙ্ক মার্কিন ডলারে। শুরুর সংখ্যা নমুনা হিসেবে দেওয়া হয়েছে, নিজের দর ও অনুমান বসান।')+
  '<div id="finance"></div><section class="panel section"><h2>সাধারণ বার্ষিক আয় ও ব্যয়</h2>'+fields(running,' · ডলার')+'<p id="first"></p><p class="muted">প্রথম বছরের নগদ হিসাব এককালীন বিনিয়োগসহ দেখানো হয়েছে। ঋণের কিস্তি, সুদ বা আয়কর ধরতে প্রযোজ্য পরিমাণ ব্যয়ে যোগ করুন।</p></section><section class="panel section"><h2>পরিকল্পনার তুলনা</h2><p class="muted">বর্তমান ইনপুট ও সংরক্ষিত পরিকল্পনার হিসাব পাশাপাশি দেখুন।</p><div class="scroller"><table><thead><tr><th scope="col">পরিকল্পনা</th><th scope="col">বিনিয়োগ</th><th scope="col">আয়</th><th scope="col">পরিচালন ব্যয়</th><th scope="col">বার্ষিক উদ্বৃত্ত</th><th scope="col">প্রথম বছর</th></tr></thead><tbody id="scenarioRows"></tbody></table></div><div class="actions"><button class="secondary" data-page="decisions">পরিকল্পনা সংরক্ষণ করুন</button></div></section>';
 }
 if(page==='decisions'){
  $('view').innerHTML=heading('সংরক্ষিত সিদ্ধান্ত','সিদ্ধান্তের নোট রাখুন এবং পরে তুলনার জন্য বর্তমান ইনপুটের একটি কপি সংরক্ষণ করুন।')+
  '<section class="panel section"><h2>সিদ্ধান্তের খাতা</h2><form id="noteForm"><div class="fields"><label>সিদ্ধান্তের শিরোনাম<input name="title" maxlength="100" required></label><label>বিস্তারিত<textarea name="detail" rows="2" maxlength="1200"></textarea></label></div><div class="actions"><button>সিদ্ধান্ত সংরক্ষণ করুন</button></div></form>'+state.notes.map(x=>'<div class="row"><div><h3>'+safe(x.title)+'</h3><p class="note">'+safe(x.detail)+'</p></div><button class="secondary" data-remove-note="'+x.id+'" aria-label="সিদ্ধান্ত মুছুন">মুছুন</button></div>').join('')+'</section>'+
  '<section class="panel section"><h2>পরিকল্পনার কপি</h2><form id="scenarioForm"><div class="actions"><label>কপির নাম<input name="name" maxlength="100" required placeholder="যেমন ছোট পরিসরে শুরু"></label><button>কপি সংরক্ষণ করুন</button></div></form>'+state.scenarios.map(x=>'<div class="row"><div><h3>'+safe(x.name)+'</h3><span class="muted">বার্ষিক উদ্বৃত্ত / ঘাটতি '+usd(totals(x.plan).net)+'</span></div><div class="actions"><button class="secondary" data-restore="'+x.id+'">ইনপুট ফিরিয়ে আনুন</button><button class="secondary" data-remove-scenario="'+x.id+'">মুছুন</button></div></div>').join('')+'<div class="actions"><button class="secondary" data-page="budget">হিসাব তুলনা করুন</button></div></section><p class="muted">ডেটা এই ব্রাউজারেই থাকে। অন্য ডিভাইসে স্বয়ংক্রিয়ভাবে যায় না।</p>';
 }
 update();
}
function update(){
 const t=totals(state);
 if($('landChart')){
  $('landChart').innerHTML=landChart(t);
  $('landCost').textContent='মোট জমির দাম '+usd(state.land*state.rate);
  $('landSetup').textContent='জমিসহ এককালীন বিনিয়োগ '+usd(t.setup);
 }
 if($('optionArea')){
  $('optionArea').textContent=t.crops-state.cropArea>1e-8?landWarning(t):'';
  for(const {id} of opts){
   const {q,y,p,c}=state.options[id], value=q*(y*p-c);
   $('net-'+id).textContent=usd(value);
   $('net-'+id).classList.toggle('negative',value<0);
  }
 }
 if($('finance')){
  $('finance').innerHTML=finance(t);
  $('first').textContent='প্রথম বছরের নগদ উদ্বৃত্ত / ঘাটতি '+usd(t.first);
  $('scenarioRows').innerHTML=scenarioRows(t);
 }
 if($('progress')){
  const list=monthTasks(month);
  $('progress').textContent=num(list.filter(x=>state.checks[month+':'+x.id]).length)+' / '+num(list.length)+' কাজ সম্পন্ন';
 }
}
const normal=x=>x.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/,/g,'').trim();
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.hasAttribute('data-county')){state.county=el.value;save();return;}
 if(!el.dataset.number)return;
 const raw=normal(el.value);
 const value=Number(raw);
 const valid=/^(?:\d+(?:\.\d*)?|\.\d+)?$/.test(raw)&&Number.isFinite(value)&&value<=1e12&&(el.dataset.step!=='1'||Number.isInteger(value));
 el.setAttribute('aria-invalid',String(!valid));
 if(!valid){$('status').textContent=el.dataset.step==='1'?'শূন্য বা ধনাত্মক পূর্ণসংখ্যা লিখুন।':'শূন্য থেকে এক লক্ষ কোটি পর্যন্ত সংখ্যা লিখুন।';return;}
 const [id,k]=el.dataset.number.split('.');
 if(k)state.options[id][k]=value;
 else state[id]=value;
 update();
 save();
});
document.addEventListener('focusout',e=>{
 const el=e.target;
 if(!el.dataset.number)return;
 const [id,k]=el.dataset.number.split('.');
 el.value=num(k?state.options[id][k]:state[id]).replace(/,/g,'');
 el.removeAttribute('aria-invalid');
 if($('status').textContent.endsWith('লিখুন।')) save();
});
document.addEventListener('change',e=>{
 if(e.target.dataset.task){state.checks[e.target.dataset.task]=e.target.checked;update();save();}
});
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if(d.page){page=d.page;render();window.scrollTo(0,0);$('view').querySelector('h1').setAttribute('tabindex','-1');$('view').querySelector('h1').focus();return;}
 if(d.month!==undefined){month=Number(d.month);render();document.querySelector('[data-month="'+month+'"]').focus();return;}
 if(d.removeNote&&confirm('এই সিদ্ধান্তটি মুছে ফেলবেন?')){state.notes=state.notes.filter(x=>x.id!==d.removeNote);save();render();}
 if(d.removeScenario&&confirm('পরিকল্পনার এই কপিটি মুছে ফেলবেন?')){state.scenarios=state.scenarios.filter(x=>x.id!==d.removeScenario);save();render();}
 if(d.restore&&confirm('বর্তমান জমি ও হিসাবের ইনপুট এই কপি দিয়ে বদলাবেন?')){
  const entry=state.scenarios.find(x=>x.id===d.restore);
  Object.assign(state,copy(entry.plan));save('সংরক্ষিত ইনপুট ফিরিয়ে আনা হয়েছে');page='budget';render();
 }
});
document.addEventListener('submit',e=>{
 const form=e.target;
 if(!['taskForm','noteForm','scenarioForm'].includes(form.id))return;
 e.preventDefault();
 const data=new FormData(form);
 const val=k=>String(data.get(k)||'').trim();
 const id=crypto.randomUUID();
 if(form.id==='taskForm'&&val('task')){
  (state.custom[month]??=[]).push({id,label:val('task')});save('কাজ যোগ হয়েছে');
 } else if(form.id==='noteForm'&&val('title')){
  state.notes.unshift({id,title:val('title'),detail:val('detail')});save('সিদ্ধান্ত সংরক্ষিত');
 } else if(form.id==='scenarioForm'&&val('name')){
  const {checks,custom,notes,scenarios,...plan}=state;
  state.scenarios.unshift({id,name:val('name'),plan:copy(plan)});save('পরিকল্পনার কপি সংরক্ষিত');
 } else {$('status').textContent='একটি নাম বা বিবরণ লিখুন।';return;}
 render();
 document.getElementById(form.id).querySelector('input').focus();
});

const languageLink = document.querySelector('#language');
const locationState = new URLSearchParams(location.hash.slice(1));
if (pages.some(([id]) => id === locationState.get('page'))) page = locationState.get('page');
if (/^([0-9]|1[01])$/.test(locationState.get('month'))) month = Number(locationState.get('month'));
languageLink.addEventListener('click', () => {
 languageLink.hash = new URLSearchParams({page,month});
});
render();
