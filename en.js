const pages = [['home','▦','Overview'],['land','◇','Land & buildings'],['options','✿','Crops & livestock'],['calendar','▣','Task calendar'],['budget','◎','Costs & income'],['decisions','▤','Saved decisions']];
const months = 'January February March April May June July August September October November December'.split(' ');
const tasks = [
 ['Set an annual budget and sales targets','List seeds and equipment'],
 ['Sketch the planting layout','Check livestock shelter and feed supplies'],
 ['Plan soil sampling','Schedule indoor seed starting'],
 ['Check fences, water and irrigation','Time cool-season planting around local weather'],
 ['Check the local last frost forecast before transplanting warm-season crops','Arrange market sales'],
 ['Weed beds and check irrigation','Plan pasture rotation'],
 ['Record harvests and sales','Check water and shade for livestock'],
 ['Record yields and losses','Plan fall crops'],
 ['Arrange harvesting and storage','Estimate winter feed needs'],
 ['Harvest remaining crops before frost','Winterize irrigation lines'],
 ['Check winter readiness of livestock shelters','Clean and store equipment'],
 ['Review annual income and expenses','Choose crops and livestock numbers for next year']
];
const opts = [
 {id:'veg',group:'Crops',name:'Mixed vegetables',unit:'acres',description:'Multiple harvests and direct sales are possible. Plan for regular irrigation and labor.',q:0.5,y:4000,p:2,c:2500},
 {id:'garlic',group:'Crops',name:'Garlic',unit:'acres',description:'One large harvest requires space for curing and storage.',q:0,y:3500,p:3,c:4500},
 {id:'berries',group:'Crops',name:'Berries',unit:'acres',description:'Use mature yields for established plants. Early yields may be lower.',q:0,y:2500,p:4,c:4500},
 {id:'hens',group:'Livestock',name:'Laying hens',unit:'head',description:'Eggs can provide regular sales. Hens need daily care and secure housing.',q:20,y:18,p:5,c:48},
 {id:'goats',group:'Livestock',name:'Meat goats',unit:'head',description:'Plan for grazing, strong fences and winter feed. Identify buyers early.',q:0,y:1,p:280,c:210},
 {id:'sheep',group:'Livestock',name:'Meat sheep',unit:'head',description:'Plan for grazing and parasite control.',q:0,y:1,p:300,c:220}
];
const areas=[['houseArea','Home and yard','#4b725e'],['cropArea','Cropland','#84a551'],['pasture','Pasture','#dfb567'],['utility','Roads and farm buildings','#789e9c']];
const capital=[['house','Home purchase or construction'],['prep','Roads and site preparation'],['water','Well, water and irrigation'],['septic','Septic and electricity'],['fence','Fencing'],['barn','Barn and storage'],['tools','Equipment and other items']];
const running=[['labor','Labor'],['insurance','Insurance and property tax'],['utilities','Water, electricity and fuel'],['other','Other annual expenses'],['extra','Other annual income']];
const initial={county:'',land:5,rate:12000,houseArea:0.75,cropArea:1,pasture:2,utility:0.5,house:175000,prep:8000,water:12000,septic:18000,fence:7000,barn:12000,tools:5000,labor:0,insurance:2500,utilities:1200,other:500,extra:0,options:Object.fromEntries(opts.map(({id,q,y,p,c})=>[id,{q,y,p,c}])),checks:{},custom:{},notes:[],scenarios:[]};
const key='michigan-farm-plan-v1';
const copy=x=>JSON.parse(JSON.stringify(x));
let state;
try {state={...copy(initial),...JSON.parse(localStorage.getItem(key)||'{}')};} catch {state=copy(initial);}
let page='home';
let month=Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/Detroit',month:'numeric'}).format(new Date()))-1;
const $=id=>document.getElementById(id);
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bn=new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
const num=x=>bn.format(Math.abs(x)<1e-8?0:x);
const usd=x=>(x<0?'−':'')+'$'+num(Math.abs(x));
const sum=x=>x.reduce((a,b)=>a+b,0);
function totals(s) {
 const allocation=sum(areas.map(([k])=>s[k]));
 const crops=sum(opts.filter(o=>o.group==='Crops').map(o=>s.options[o.id].q));
 const income=sum(opts.map(o=>{const {q,y,p}=s.options[o.id];return q*y*p;}))+s.extra;
 const operating=sum(opts.map(o=>{const {q,c}=s.options[o.id];return q*c;}))+sum(running.slice(0,-1).map(([k])=>s[k]));
 const setup=s.land*s.rate+sum(capital.map(([k])=>s[k]));
 return {remaining:s.land-allocation,crops,income,operating,setup,net:income-operating,first:income-operating-setup};
}
function save(message='Saved in this browser') {
 try {localStorage.setItem(key,JSON.stringify(state));$('status').textContent=message;return true;}
 catch {$('status').textContent='Unable to save. Changes will last only while this page stays open.';return false;}
}
const field=(k,label,value=state[k],step='0.01')=>'<label>'+label+'<input type="text" inputmode="decimal" data-number="'+k+'" data-step="'+step+'" value="'+num(value).replace(/,/g,'')+'"></label>';
const fields=(list,suffix='')=>'<div class="fields">'+list.map(([k,l])=>field(k,l+suffix)).join('')+'</div>';
const heading=(title,desc)=>'<div class="lead"><h1>'+title+'</h1><p class="muted">'+desc+'</p></div>';
const metrics=items=>'<div class="metrics">'+items.map(([label,val])=>'<div class="metric"><span>'+label+'</span><strong>'+val+'</strong></div>').join('')+'</div>';
const landWarning=t=>[t.remaining< -1e-8?'Land allocation exceeds available land by '+num(-t.remaining)+' acres.':'',t.crops-state.cropArea>1e-8?'Planned crops exceed allocated cropland by '+num(t.crops-state.cropArea)+' acres.':''].filter(Boolean).join(' ');
function landChart(t){
 const pieces=[...areas.map(([k,l,c])=>[state[k],l,c]),[Math.max(0,t.remaining),'Unallocated land','#dce3d9']];
 const total=sum(pieces.map(([v])=>v));
 return '<div class="bar" aria-hidden="true">'+pieces.map(([v,,c])=>'<span style="width:'+(total?v/total*100:0)+'%;background:'+c+'"></span>').join('')+'</div><div class="legend">'+pieces.map(([v,l,c])=>'<span><i style="background:'+c+'"></i>'+l+' · '+num(v)+'</span>').join('')+'</div><p class="notice">'+landWarning(t)+'</p>';
}
const finance=t=>metrics([['Initial investment',usd(t.setup)],['Annual income',usd(t.income)],['Annual operating costs',usd(t.operating)],['Annual surplus / deficit',usd(t.net)]]);
function monthTasks(m) {
 return [...tasks[m].map((label,i)=>({id:'base'+i,label})),...(state.custom[m]||[])];
}
function monthList(m){
 const list=monthTasks(m);
 return list.map(({id,label})=>'<div class="row"><label class="check"><input type="checkbox" data-task="'+m+':'+id+'" '+(state.checks[m+':'+id]?'checked':'')+'><span>'+safe(label)+'</span></label></div>').join('');
}
function scenarioRows(t) {
 const row=(name,b)=>'<tr><th scope="row">'+safe(name)+'</th><td>'+usd(b.setup)+'</td><td>'+usd(b.income)+'</td><td>'+usd(b.operating)+'</td><td>'+usd(b.net)+'</td><td>'+usd(b.first)+'</td></tr>';
 return row('Current plan',t)+state.scenarios.map(x=>row(x.name,totals(x.plan))).join('');
}
function render() {
 const t=totals(state);
 $('nav').innerHTML=pages.map(([id,icon,label])=>'<button data-page="'+id+'" '+(page===id?'aria-current="page"':'')+'><i aria-hidden="true">'+icon+'</i>'+label+'</button>').join('');
 if(page==='home'){
  $('view').innerHTML='<section class="hero"><div class="eyebrow">Michigan · Integrated farm</div><h1>My land, home and farm</h1><p>Allocate land, choose crops and livestock, and compare expected income and costs before investing.</p><button data-page="land">Open land plan</button></section>'+metrics([['Total land',num(state.land)+' acres'],['Initial investment',usd(t.setup)],['Annual income',usd(t.income)],['Annual surplus / deficit',usd(t.net)]])+'<div class="grid"><section class="panel"><h2>Land use</h2><p class="muted">'+(state.county?safe(state.county)+' County · ':'')+'Allocation in acres</p>'+landChart(t)+'</section><section class="panel"><h2>'+months[month]+' tasks</h2><div id="taskList">'+monthList(month)+'</div><div class="actions"><button class="secondary" data-page="calendar">View full calendar</button></div></section></div><p class="muted">Starting figures and tasks are editable examples.</p>';
 }
 if(page==='land'){
  $('view').innerHTML=heading('Land & buildings','Allocate land for your home, crops, pasture and buildings.')+
  '<section class="panel section"><h2>Land details</h2><div class="fields"><label>Michigan county<input data-county maxlength="100" value="'+safe(state.county)+'" placeholder="For example, Wayne"></label>'+field('land','Total land · acres')+field('rate','Price per acre · USD')+'</div><p id="landCost"></p></section>'+
  '<section class="panel section"><h2>Land allocation</h2>'+fields(areas,' · acres')+'<div id="landChart"></div></section>'+
  '<section class="panel section"><h2>Buildings and equipment budget</h2>'+fields(capital,' · USD')+'<p id="landSetup"></p></section>';
 }
 if(page==='options'){
  const groups=['Crops','Livestock'].map(group=>'<section class="panel section"><h2>'+group+'</h2><div class="scroller"><table><thead><tr><th scope="col">Option</th><th scope="col">Quantity</th><th scope="col">Marketable yield per unit</th><th scope="col">Sale price · USD</th><th scope="col">Cost per unit · USD</th><th scope="col">Annual contribution</th></tr></thead><tbody>'+opts.filter(o=>o.group===group).map(o=>'<tr><th scope="row">'+o.name+'</th>'+[['q',o.unit],['y',o.id==='hens'?'dozen / hen':group==='Crops'?'lb / acre':'sold / animal'],['p',o.id==='hens'?'per dozen':group==='Crops'?'per pound':'per animal'],['c',o.group==='Crops'?'per acre':'per animal']].map(([k,l])=>'<td>'+field(o.id+'.'+k,l,state.options[o.id][k],group==='Livestock'&&k==='q'?'1':'0.01')+'</td>').join('')+'<td id="net-'+o.id+'"></td></tr>').join('')+'</tbody></table></div></section>').join('');
  $('view').innerHTML=heading('Crops & livestock','Set quantity to zero to exclude an option. Annual contributions exclude shared expenses.')+groups+'<p id="optionArea" class="notice"></p><div class="grid">'+opts.map(o=>'<article class="panel"><h3>'+o.name+'</h3><p class="muted">'+o.description+'</p></article>').join('')+'</div>';
 }
 if(page==='calendar'){
  $('view').innerHTML=heading('Task calendar','Choose a month, add tasks and check off completed work. Adjust sample dates for local weather.')+
  '<div class="chips" aria-label="Month">'+months.map((m,i)=>'<button data-month="'+i+'" aria-pressed="'+(month===i)+'">'+m+'</button>').join('')+'</div><section class="panel"><h2>'+months[month]+'</h2><p class="muted" id="progress"></p><div id="taskList">'+monthList(month)+'</div><form id="taskForm"><div class="actions"><label>New task<input name="task" maxlength="180" required></label><button>Add task</button></div></form></section>';
 }
 if(page==='budget'){
  $('view').innerHTML=heading('Costs & income','All amounts are in US dollars. Replace sample figures with your own prices and estimates.')+
  '<div id="finance"></div><section class="panel section"><h2>Shared annual income and expenses</h2>'+fields(running,' · USD')+'<p id="first"></p><p class="muted">First-year cash flow includes the initial investment. Include applicable loan payments, interest and income taxes in expenses.</p></section><section class="panel section"><h2>Compare plans</h2><p class="muted">Compare the current figures with your saved plans.</p><div class="scroller"><table><thead><tr><th scope="col">Plan</th><th scope="col">Investment</th><th scope="col">Income</th><th scope="col">Operating costs</th><th scope="col">Annual surplus</th><th scope="col">First year</th></tr></thead><tbody id="scenarioRows"></tbody></table></div><div class="actions"><button class="secondary" data-page="decisions">Save plan</button></div></section>';
 }
 if(page==='decisions'){
  $('view').innerHTML=heading('Saved decisions','Record decisions and save a copy of your current inputs for comparison.')+
  '<section class="panel section"><h2>Decision log</h2><form id="noteForm"><div class="fields"><label>Decision title<input name="title" maxlength="100" required></label><label>Details<textarea name="detail" rows="2" maxlength="1200"></textarea></label></div><div class="actions"><button>Save decision</button></div></form>'+state.notes.map(x=>'<div class="row"><div><h3>'+safe(x.title)+'</h3><p class="note">'+safe(x.detail)+'</p></div><button class="secondary" data-remove-note="'+x.id+'" aria-label="Delete decision">Delete</button></div>').join('')+'</section>'+
  '<section class="panel section"><h2>Plan copies</h2><form id="scenarioForm"><div class="actions"><label>Copy name<input name="name" maxlength="100" required placeholder="For example, Start small"></label><button>Save copy</button></div></form>'+state.scenarios.map(x=>'<div class="row"><div><h3>'+safe(x.name)+'</h3><span class="muted">Annual surplus / deficit '+usd(totals(x.plan).net)+'</span></div><div class="actions"><button class="secondary" data-restore="'+x.id+'">Restore inputs</button><button class="secondary" data-remove-scenario="'+x.id+'">Delete</button></div></div>').join('')+'<div class="actions"><button class="secondary" data-page="budget">Compare figures</button></div></section><p class="muted">Data stays in this browser and does not sync across devices.</p>';
 }
 update();
}
function update(){
 const t=totals(state);
 if($('landChart')){
  $('landChart').innerHTML=landChart(t);
  $('landCost').textContent='Total land price '+usd(state.land*state.rate);
  $('landSetup').textContent='Initial investment including land '+usd(t.setup);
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
  $('first').textContent='First-year cash surplus / deficit '+usd(t.first);
  $('scenarioRows').innerHTML=scenarioRows(t);
 }
 if($('progress')){
  const list=monthTasks(month);
  $('progress').textContent=num(list.filter(x=>state.checks[month+':'+x.id]).length)+' / '+num(list.length)+' tasks complete';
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
 if(!valid){$('status').textContent=el.dataset.step==='1'?'Enter a nonnegative whole number.':'Enter a number between zero and one trillion.';return;}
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
 if($('status').textContent.startsWith('Enter ')) save();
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
 if(d.removeNote&&confirm('Delete this decision?')){state.notes=state.notes.filter(x=>x.id!==d.removeNote);save();render();}
 if(d.removeScenario&&confirm('Delete this copy of the plan?')){state.scenarios=state.scenarios.filter(x=>x.id!==d.removeScenario);save();render();}
 if(d.restore&&confirm('Replace current land and financial inputs with this copy?')){
  const entry=state.scenarios.find(x=>x.id===d.restore);
  Object.assign(state,copy(entry.plan));save('Saved inputs restored');page='budget';render();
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
  (state.custom[month]??=[]).push({id,label:val('task')});save('Task added');
 } else if(form.id==='noteForm'&&val('title')){
  state.notes.unshift({id,title:val('title'),detail:val('detail')});save('Decision saved');
 } else if(form.id==='scenarioForm'&&val('name')){
  const {checks,custom,notes,scenarios,...plan}=state;
  state.scenarios.unshift({id,name:val('name'),plan:copy(plan)});save('Plan copy saved');
 } else {$('status').textContent='Enter a name or description.';return;}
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
