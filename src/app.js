/* STATE */
const store={get(k,d){try{const v=localStorage.getItem('ll_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('ll_'+k,JSON.stringify(v))}catch(e){}}};
const S={region:store.get('region','UK'),mode:store.get('mode','std'),pan:store.get('pan','skillet'),done:store.get('done','safe'),eat:store.get('eat','19:30'),
 shop:store.get('shop',['steak-flip','crispy-tofu']),ticked:store.get('ticked',[]),notes:store.get('notes',{}),
 hero:'chicken',fb:store.get('fb',{}),taste:store.get('taste',{salt:0,heat:0,oven:0,pace:0}),stock:store.get('stock',{}),stq:'',stEd:null,took:null,bkAt:store.get('bkAt',0),bkFile:null,bkSure:false,bkErr:'',bkBusy:false,hfSeen:store.get('hfSeen',false),tut:{},tutAt:null,aiBack:false,vids:store.get('vids',{}),vhide:store.get('vhide',[]),vadd:'',ratings:store.get('ratings',{}),cooked:store.get('cooked',{}),plan:store.get('plan',null),planOpt:store.get('planOpt',{days:7,people:2,budget:45,mins:45,kcal:0,protein:0,mode:'std',diet:'ALL',seed:1}),dinner:store.get('dinner',[]),noBasics:store.get('noBasics',[]),wing:store.get('wing',[]),avoid:store.get('avoid',[]),life:store.get('life',{days:['normal','normal','normal','normal','normal','off','off'],lunch:false}),party:store.get('party',{n:6,veg:1,vegan:0,meat:true,avoid:[],mins:180,budget:60,style:'dinner',seed:1}),menus:false,w:store.get('w',{dish:'glaze',main:'carrots',miss:'honey',have:['butter','sriracha']}),wtab:'check',wmq:'',whq:'',tq:'',lane:'med',dr:{i:0,pick:null,n:0,good:0},dayNow:null,tFeel:'',tGbp:store.get('tGbp',4),tDiet:store.get('tDiet','ALL'),nope:[],ask:{n:0},byhand:false,askq:'',askMins:null,ai:store.get('ai',{on:false,p:'deepseek',keys:{},models:{},url:''}),aiList:null,aiMsg:null,aiBusy:false,sampleOk:false,ptab:'week',dq:'',pickNear:false,learn:'course',cq:'',fx:{},cost:{price:14,yield:50,grams:160,rest:1.2,gp:70},chef:store.get('chef',{}),chefNotes:store.get('chefNotes',{}),fOpen:null,limit:24,lkey:'',cut:null,saved:store.get('saved',[]),ed:null,delR:null,journal:[],logNote:'',logStep:'',logBusy:false,logDel:null,logLoad:false,expR:null,tech:null,tlevel:0,course:'ALL',mood:'ALL',ctx:'ALL',picks:store.get('picks',[]),pickAll:false,pickGroup:0,pq:'',cuisines:[],time:'ALL',diet:'ALL',sort:'time',q:'',serves:{},mise:{},sauce:'beurre',basket:{protein:'chicken',veg:'cabbage',sauce:'sriracha'},
 gear:store.get('gear',[]),runs:store.get('runs',[]),runAt:0,ktest:store.get('ktest',{}),ktAt:store.get('ktAt',0),ktId:'boil',ktD:{},palate:store.get('palate',{}),tasteId:null,tastePick:null,chain:store.get('chain',null),chP:2,chAt:0,fade:store.get('fade',{}),heart:store.get('heart',{}),peek:null,mem:null,amt:'',look:null,gcat:'pans',gearId:null,sheet:null,cook:null,timers:store.get('timers',[]).filter(t=>t&&t.end>Date.now()-18e5).map(t=>({...t,rang:t.end<=Date.now()})),wake:null};
const REGIONS={UK:'UK',US:'US',EU:'EU',ASIA:'Asia',LATAM:'LatAm'};
const REGION_LONG={UK:'UK supermarket',US:'United States',EU:'Europe',ASIA:'Asia',LATAM:'South America'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s);

/* NUMBERS */
const FR={.25:'¼',.33:'⅓',.5:'½',.75:'¾'};
function qtyText(q){const w=Math.floor(q+1e-6),f=Math.round((q-w)*100)/100;if(!f)return String(w);const near=[.25,.33,.5,.75].find(x=>Math.abs(x-f)<.05);if(near)return (w||'')+FR[near];return String(Math.round(q*10)/10)}
function roundQty(q,u){if(u==='g'||u==='ml'){if(q>=50)return Math.round(q/5)*5;return Math.max(1,Math.round(q))}return Math.round(q*4)/4||.25}
const food=id=>{const f=F[id];return{id,name:f[0],kcal:f[1],p:f[2],c:f[3],f:f[4],gbp:f[5],aisle:f[6],diet:f[7],each:f[8]||null,reg:f[9]||{}}};
const fname=fd=>S.region!=='UK'&&fd.reg[S.region]?fd.reg[S.region]:fd.name;
const grams=(fd,q,u)=>u==='g'||u==='ml'?q:u==='tbsp'?q*15:u==='tsp'?q*5:q*(fd.each?fd.each[1]:1);

/* Apply lean/standard/bulk to a recipe's ingredient list. Originals keep their key so step text still resolves. */
function ingredients(r,mode){const m=mode==='std'?{}:(r[mode]||{}),rows=[];
 r.ing.forEach(row=>{const[id,q,u='',prep='',eat=1]=row,to=(m.swap&&m.swap[id])||id,nq=m.set&&m.set[id]!==undefined?m.set[id]:q;
  rows.push({key:id,id:to,q:nq,std:q,u,prep,eat:m.keep&&m.keep[id]!==undefined?m.keep[id]:eat,added:false})});
 (m.add||[]).forEach(row=>{const[id,q,u='',prep='',eat=1]=row;const x=rows.find(r=>r.key===id&&!r.added);if(x){x.q+=q}else rows.push({key:id+'+',id,q,std:0,u,prep,eat,added:true})});
 if(ADJ_ON())rows.forEach(x=>{const k=adjFactor(r,x.id);if(k!==1)x.q*=k});
 return rows}
function nutrition(r,mode){const t={kcal:0,p:0,c:0,f:0,gbp:0};ingredients(r,mode).forEach(x=>{const fd=food(x.id),g=grams(fd,x.q,x.u),e=g*fatRetained(r,x.key,x.eat)/100;t.kcal+=fd.kcal*e;t.p+=fd.p*e;t.c+=fd.c*e;t.f+=fd.f*e;t.gbp+=fd.gbp*g/100});
 Object.keys(t).forEach(k=>t[k]/=r.base);return t}
function diet(r){const d=r.ing.map(x=>food(x[0]).diet);return d.includes('m')?'m':d.includes('g')?'g':'v'}
/* The usual times, moved to fit your own speed */
function schedule(r,k=1){const t=timing(r,k),m=myTimes(r,t);let cum=0,base=0;const rows=t.rows.map((x,i)=>{const par=r.steps[i][3];if(!par)base=cum;const y={...x,start:x.start-t.ready+m.ready+base,run:x.run+m.rows[i]};if(!par)cum+=m.rows[i];return y}).map(x=>({...x,start:Math.round(x.start),run:Math.max(0,r1(x.run))})),sum=m.ready+t.cook+cum+t.plate;return{...t,rows,ready:m.ready,sum,total:roundTime(sum)+aheadMins(r)+extraTime(r)}}
const totalOf=r=>schedule(r).total;
function handsOn(r){return r.steps.reduce((n,s)=>{const[h,m,x,par]=s;if(h==='none'&&m>=15&&/(?:leave|rest|chill|freeze|soak|marinate|prove|cool|stand)\b/i.test(x))return n+(par?0:5);if(par||h==='oven'||h==='off')return n;if((h==='low'&&m>=15)||(h==='none'&&m>=30)||(h==='medlow'&&m>=20))return n;return n+m},0)+timing(r).hands+2+handsMore(r)}
const handsMore=r=>{const t=timing(r),m=myTimes(r,t);return Math.round(m.hands-t.hands+m.rows.reduce((a,x)=>a+x,0))};
const isLazy=r=>handsOn(r)<=25&&r.steps.length<=6;
const isCool=r=>techOf(r).some(t=>t.level===3);
const bucket=m=>m<=30?'RAPID':m<=60?'MID':'SLOW';
const fmtTime=m=>m>=2880?Math.round(m/1440)+' days':m<60?m+' min':Math.floor(m/60)+'h'+(m%60?' '+m%60+'m':'');
function clockAt(eat,minsBefore){minsBefore=Math.round(minsBefore);const[h,mi]=eat.split(':').map(Number);let t=((h*60+mi-minsBefore)%1440+1440)%1440;return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}

/* TEXT TOKENS */
function ovenText(c){c+=ovenOff(c);const conv=c+20,gas={120:'½',130:1,140:1,150:2,160:3,170:3,180:4,190:5,200:6,210:6,220:7,230:8}[conv]??Math.max(1,Math.round((conv-120)/14));
 if(S.region==='US')return Math.round((conv*9/5+32)/25)*25+'°F';return c+'°C fan (Gas '+gas+')'}
function ingText(row,fd,q){if(fd.id.startsWith('c_'))return fd.name;const unit=row.u;const n=fname(fd).replace(/\s*\([^)]*\)/g,'');
 if(unit==='g'||unit==='ml')return qtyText(q)+unit+' '+n;if(unit==='tbsp'||unit==='tsp')return qtyText(q)+' '+unit+' '+n;
 if(!fd.each)return qtyText(q)+' '+n;const[one,,many]=fd.each,word=q>1?many:one,re=new RegExp('\\b'+one+'\\b');
 if(re.test(n))return qtyText(q)+' '+n.replace(re,word);if(new RegExp('\\b'+many+'\\b').test(n))return qtyText(q)+' '+n;
 if(n===fd.name.replace(/\s*\([^)]*\)/g,''))return qtyText(q)+' '+word+' '+n;return qtyText(q)+' × '+n}
function fill(r,text,mode,serves){const rows=ingC(r,mode),sc=serves/r.base;
 return text.replace(/\{([\w]+)(?::([\d.]+))?\}/g,(m,key,part)=>{
  if(key==='oven')return '<span class="mono">'+ovenText(+part)+'</span>';
  if(key==='done')return r.done?'<b>'+esc(S.done==='chef'?r.done.chef:r.done.safe)+'</b>':'';
  const row=rows.find(x=>x.key===key);if(!row)return m;
  const fd=food(row.id),ratio=row.std?row.q/row.std:1,unitPart=part?(row.u==='tbsp'?+part/15:row.u==='tsp'?+part/5:+part):0,q=roundQty((part?unitPart*ratio:row.q)*sc,row.u);
  return '<b>'+esc(ingText(row,fd,q))+'</b>'})}
function chips(html,label){return html.replace(/(\d+(?:\.\d+)?)(?:–(\d+))?(\s*)(seconds?|minutes?|mins?|hours?)\b/g,(m,a,b,sp,u)=>{const mult=/^s/.test(u)?1:/^h/.test(u)?3600:60,sec=Math.round(+a*mult);return `<button class="t" data-a="timer" data-s="${sec}" data-l="${esc(label)}" aria-label="Start ${esc(m)} timer">${m}</button>`})}
/* Technique links: mark phrases in raw text, turn marks into buttons after the rest of the formatting */
const techCache={};
const techHit=(t,x,r)=>!(NO_TECH[r.id]&&NO_TECH[r.id].split(' ').includes(t.id))&&(t.id!=='rest'||r.mine||r.ing.some(i=>hasProp(i[0],'meat')))&&t.re.test(x)&&(!t.guard||t.guard(x,r));
function techOf(r){if(techCache[r.id])return techCache[r.id];const parts=[...r.steps.map(s=>s[2]),r.why,...r.mise],all=parts.join(' ');return techCache[r.id]=TECH.filter(t=>parts.some(x=>techHit(t,x,r))||(t.also&&t.also.test(all)&&(!t.alsoIf||t.alsoIf(r))))}
function markTech(text,max=2,r){let out=text,n=0;const used=new Set();for(const t of TECH){if(n>=max)break;if(t.guard&&!t.guard(text,r))continue;const re=new RegExp(t.re.source,t.re.flags.replace('g','')),m=re.exec(out);if(!m||used.has(t.id))continue;const before=out.slice(0,m.index);const open=(before.match(/\{/g)||[]).length>(before.match(/\}/g)||[]).length;const inMark=(before.match(/⟦/g)||[]).length>(before.match(/⟧/g)||[]).length;if(open||inMark||m[0].includes('{'))continue;out=before+'⟦'+t.id+'¦'+m[0]+'⟧'+out.slice(m.index+m[0].length);used.add(t.id);n++}return out}
/* Per-step notes: why it works, one flavour tip, and a taste check on the last step */
const noteCache={};
function stepNotes(r,mode){const key=r.id+'|'+mode;if(noteCache[key])return noteCache[key];const seen=new Set(),usedTip=new Set(),rows=ingredients(r,mode);let tipN=0;
 const notes=r.steps.map(s=>{const out={};const t=TECH.find(x=>techHit(x,s[2],r)&&!seen.has(x.id));if(t){seen.add(t.id);out.tech=t;out.why=t.flavour.split(/(?<=[.])\s/)[0]}
  if(tipN<5){const m=[...s[2].matchAll(/\{(\w+)(?::[\d.]+)?\}/g)].map(x=>x[1]);for(const k of m){const row=rows.find(x=>x.key===k),id=row?row.id:k;const tip=tipFor(id,k,r,r.steps.indexOf(s),rows);if(tip&&!usedTip.has(tip)){usedTip.add(tip);out.tip=tip;tipN++;break}}}
  return out});
 const chk=tasteCheck(r);if(chk)notes[notes.length-1].check=chk;
 return noteCache[key]=notes}
function noteHTML(n){return `${n.why?`<p class="sn why-n"><button class="sl" data-a="tech" data-id="${n.tech.id}">Why it works</button> ${esc(n.why)}</p>`:''}${n.tip?`<p class="sn tip-n"><b>Flavour tip</b> ${esc(n.tip)}</p>`:''}${n.check?`<p class="sn chk-n"><b>Taste check</b> ${esc(n.check)}</p>`:''}`}
const techBtns=html=>html.replace(/⟦(\w+)¦([^⟧]*)⟧/g,(m,id,w)=>`<button class="tl" data-a="tech" data-id="${id}">${w}</button>`);
const plain=html=>html.replace(/<[^>]+>/g,'');
const gauge=(h,big)=>{const[nm,lv,ind]=HEAT[h];if(h==='none')return '<span class="gauge">Off the hob</span>';if(h==='oven')return '<span class="gauge">Oven</span>';
 if(h==='off')return '<span class="gauge">Heat off</span>';return `<span class="gauge"><span class="bars" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span>${nm} · ${ind} of 9</span>`};

/* ROUTER */
function setHash(h){try{if(location.hash.slice(1)!==h)location.hash=h}catch(e){}}
function go(h,keep){S.route=h;setHash(h);render(keep);if(!keep)scrollTo(0,0)}
function route(){const h=S.route||location.hash.slice(1)||'today';const m=h.match(/^(r|i|l)-(.+)$/);
 if(m&&m[1]==='r'&&R.find(x=>x.id===m[2]))return{view:'recipe',id:m[2]};
 if(m&&m[1]==='l'&&lessonOf(m[2]))return{view:'lesson',id:m[2]};
 if(m&&m[1]==='i'&&H.find(x=>x.id===m[2])){S.hero=m[2];return{view:'larder'}}
 return{view:['today','wing','larder','basket','plan','recipes','craft','journal'].includes(h)?h:'today'}}
function render(keep){const r=route(),y=scrollY,main=$('#view');
 main.innerHTML=({today:vToday,wing:vWing,larder:vLarder,basket:vBasket,plan:vPlan,recipes:vRecipes,craft:vCraft,journal:vJournal,recipe:()=>vRecipe(r.id),lesson:()=>vLesson(r.id)})[r.view]();
 document.querySelectorAll('[data-nav]').forEach(a=>{const on=a.dataset.nav===r.view||(r.view==='basket'&&a.dataset.nav==='plan')||(['larder','lesson'].includes(r.view)&&a.dataset.nav==='craft')||(r.view==='recipe'&&a.dataset.nav==='recipes');on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $('#shopN').textContent=S.shop.length;renderOverlays();if(keep)scrollTo(0,y)}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h&&h!==S.route){S.route=h;render();scrollTo(0,0)}});

/* VIEWS */
const PICK_ON=()=>PICKS.filter(x=>x[2].some(f=>R.some(r=>r.ing.some(i=>i[0]===f))));
function matchInfo(r){const has=S.picks.filter(l=>{const x=PICKS.find(y=>y[0]===l);return x&&r.ing.some(i=>x[2].includes(i[0]))});return{has,miss:S.picks.filter(l=>!has.includes(l))}}
function card(r,showMatch){const a=nutrition(r,'lean'),b=nutrition(r,'bulk'),t=totalOf(r),d=diet(r),n=nutrition(r,'std');const mi=showMatch===true&&S.picks.length?cookRank(r,haveSet()):null;
 const dl=d==='v'?'<span class="tag v">Vegan</span>':d==='g'?'<span class="tag g">Vegetarian</span>':'';
 return `<a class="card${plateOf(r.id)?' has-pic':''}" href="#r-${r.id}">${picHTML(r)}<div class="tags"><span class="tag c">${esc(r.cuisine)}</span><span class="tag">${fmtTime(t)}</span><span class="tag">${{SOLO:'Solo',FEAST:'Feast',STAPLE:'Staple'}[r.ctx]}</span>${dl}${r.mine?'<span class="tag lazy">Mine</span>':''}${S.saved.includes(r.id)?'<span class="tag lazy">Saved</span>':''}${isLazy(r)?'<span class="tag lazy">Lazy</span>':''}</div>
 <h3>${esc(r.title)}</h3><p>${esc(plain(r.sum))}</p>${r.after?`<span class="after">After ${esc(r.after)}</span>`:''}${mi?`<span class="match"><b>${Math.round(mi.cov*100)}% ready</b>${mi.miss.length?` · need ${esc(mi.miss.slice(0,3).join(', '))}${mi.miss.length>3?` and ${mi.miss.length-3} more`:''}`:mi.swaps.length?' · you can make this now':' · you have everything'}${mi.swaps.length?` · use ${esc(mi.swaps[0].use)} for ${esc(mi.swaps[0].need)}`:''}</span>`:''}
 <div class="range"><span>${Math.round(a.kcal)}–${Math.round(b.kcal)} kcal</span><span>${Math.round(n.p)}g protein</span><span>≈£${n.gbp.toFixed(2)}</span></div></a>`}
function vLarder(){const h=H.find(x=>x.id===S.hero),recs=R.filter(r=>r.hero.includes(h.id));
 const note=S.region==='UK'||!h.reg[S.region]?h.note:h.reg[S.region];
 return `<a class="crumb" href="#craft">← Learn</a><div class="page-h"><h1>Pick an ingredient. Get the rule, the upgrade and the dish.</h1><p>Start from what's in your kitchen, not a recipe name. Everything here is written for ${{UK:'a UK supermarket',US:'a US supermarket',EU:'an EU supermarket',ASIA:'supermarkets in Asia',LATAM:'supermarkets in South America'}[S.region]}, with ingredient names and swaps to match. You can change your country at the top. Got several things to use up? <a href="#recipes">Search by ingredients</a>.</p></div>
 <div class="larder"><nav class="hero-list" aria-label="Ingredients">${['Vegetables','Fruit','Meat & fish','Plant protein, eggs & cheese','Rice, pasta & bread','Sauces'].map(g=>`<span class="hl-g">${g}</span>`+H.filter(x=>HERO_GROUP(x.id)===g).sort((a,b)=>g==='Vegetables'?a.name.localeCompare(b.name):0).map(x=>`<button data-a="hero" data-id="${x.id}" aria-pressed="${x.id===h.id}"><span>${esc(x.name)}</span><small>${R.filter(r=>r.hero.includes(x.id)).length}</small></button>`).join('')).join('')}</nav>
 <article class="detail stack"><div><span class="label">${esc(h.cat)}</span><h2>${esc(h.name)}</h2><p style="margin-top:8px;color:var(--ink-2);max-width:62ch">${esc(note)}</p>${tutBtn('i-'+h.id,'Ask about '+lc1(h.name),'','btn sm alt')}</div>
 ${(HERO_FOODS[h.id]||[]).some(f=>TASTE[f])?`<section class="note good"><b>Make it taste better</b><ul class="tips">${[...new Set(HERO_FOODS[h.id].map(f=>TASTE[f]).filter(Boolean))].map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>`:''}
 <section class="panel"><h3 style="font-size:1.3rem;margin-bottom:6px">The food science rule</h3>${h.rules.map((x,i)=>`<div class="rule"><span class="n">${i+1}</span><div><h4>${esc(x[0])}</h4><p>${esc(x[1])}</p></div></div>`).join('')}</section>
 <section><h3 style="font-size:1.3rem;margin-bottom:8px">The chef's elevation</h3><div class="grid2">${h.elev.map(x=>`<div class="elev"><span class="who">After ${esc(x[0])}</span>${esc(x[1])}</div>`).join('')}</div></section>
 <section><h3 style="font-size:1.3rem;margin-bottom:8px">Dishes</h3><div class="grid2">${recs.map(r=>card(r)).join('')}</div></section>
 <section class="panel"><label class="label" for="note-i-${h.id}">Your notes on ${esc(h.name)}</label><textarea id="note-i-${h.id}" data-note="i-${h.id}" placeholder="What worked, which shop, which brand" style="margin-top:6px">${esc(S.notes['i-'+h.id]||'')}</textarea></section></article></div>${foot()}`}
function group(key,opts){return `<div class="chips" role="group">${opts.map(([v,l])=>`<button class="chip" data-a="filter" data-k="${key}" data-v="${v}" aria-pressed="${S[key]===v}">${l}</button>`).join('')}</div>`}
function filtered(){const q=S.q.trim(),sr=q?searchRun(q):null,have=S.picks.length?haveSet():null;S.searchInfo=sr;let list=R.filter(r=>{const d=diet(r);return (S.ctx==='ALL'||r.ctx===S.ctx)&&(S.time==='ALL'||bucket(totalOf(r))===S.time)&&(S.diet==='ALL'||(S.diet==='V'&&d==='v')||(S.diet==='G'&&d!=='m'))&&(S.course==='ALL'||r.course===S.course)&&(S.mood==='ALL'||(S.mood==='lazy'&&isLazy(r))||(S.mood==='cool'&&isCool(r))||(S.mood==='saved'&&S.saved.includes(r.id))||(S.mood==='mine'&&r.mine))&&(!S.cuisines.length||S.cuisines.includes(r.cuisine))&&(!S.picks.length||(S.pickAll?matchInfo(r).miss.length===0:matchInfo(r).has.length>0))&&(!S.pickNear||!have||cookRank(r,have).miss.length<=2)&&(!sr||sr.has(r.id))});
 const by={time:r=>totalOf(r),protein:r=>-nutrition(r,'std').p,light:r=>nutrition(r,'lean').kcal,cost:r=>nutrition(r,'std').gbp}[S.sort];const rank=have?new Map(list.map(r=>[r.id,cookRank(r,have).score])):null;return list.sort((a,b)=>(rank?rank.get(b.id)-rank.get(a.id):0)||(sr?sr.get(b.id)-sr.get(a.id):0)||by(a)-by(b))}
function pickPanel(){const on=PICK_ON(),q=S.pq.trim().toLowerCase(),list=q?on.filter(x=>x[0].toLowerCase().includes(q)):on.filter(x=>x[1]===S.pickGroup);list.sort((a,b)=>a[0].localeCompare(b[0]));const n=filtered().length;
 return `<section class="panel pick"><div class="pick-h"><h2>Cook with what you have</h2>${S.picks.length?`<button class="link" data-a="pickclear">Clear ${S.picks.length}</button>`:''}</div>
 <p>Choose as many ingredients as you like. Dishes using the most of them come first.</p>
 ${stockGood().length?`<button class="btn sm alt" data-a="stpick" style="margin:4px 0 10px">Use my kitchen list</button>`:''}${S.picks.length?`<div class="chips sel">${S.picks.map(p=>`<button class="chip on" data-a="pick" data-v="${esc(p)}" aria-label="Remove ${esc(p)}">${esc(p)} ✕</button>`).join('')}</div>
 <label class="check"><input type="checkbox" id="pickAll" data-a="pickall" ${S.pickAll?'checked':''}><span>Only show dishes that use all of them</span></label><label class="check"><input type="checkbox" data-a="picknear" ${S.pickNear?'checked':''}><span>Only dishes needing 2 extra things or fewer</span></label>${basicsHTML()}`:''}
 <input class="search" id="pq" type="search" placeholder="Find an ingredient" value="${esc(S.pq)}" aria-label="Find an ingredient">
 ${q?'':`<div class="ptabs" role="group" aria-label="Ingredient type">${PICK_GROUPS.map((g,i)=>`<button data-a="pgroup" data-v="${i}" aria-pressed="${S.pickGroup===i}">${g}</button>`).join('')}</div>`}
 ${list.length?`<div class="chips">${list.map(x=>`<button class="chip" data-a="pick" data-v="${esc(x[0])}" aria-pressed="${S.picks.includes(x[0])}">${esc(x[0])}</button>`).join('')}</div>`:'<p class="none">No ingredient matches. Try a shorter word.</p>'}${S.picks.length?`<button class="btn see" data-a="jump" data-id="results">See ${n} ${n===1?'dish':'dishes'}</button>`:''}</section>`}
function cuisineRow(){const count={};R.forEach(r=>count[r.cuisine]=(count[r.cuisine]||0)+1);return `<div class="chips" role="group">${Object.keys(count).sort().map(c=>`<button class="chip" data-a="cuisine" data-v="${esc(c)}" aria-pressed="${S.cuisines.includes(c)}">${esc(c)} <span class="ct">${count[c]}</span></button>`).join('')}</div>`}
function vRecipes(){const l=filtered(),active=S.picks.length||S.cuisines.length||S.mood!=='ALL'||S.course!=='ALL'||S.ctx!=='ALL'||S.time!=='ALL'||S.diet!=='ALL'||S.q;const nFilters=S.cuisines.length+['mood','course','ctx','time','diet'].filter(k=>S[k]!=='ALL').length,lkey=JSON.stringify([S.picks,S.pickAll,S.cuisines,S.mood,S.course,S.ctx,S.time,S.diet,S.q,S.sort]);if(lkey!==S.lkey){S.lkey=lkey;S.limit=24}return `<div class="page-h"><h1>Recipes</h1><p>${R.length} dishes from ${new Set(R.map(r=>r.cuisine)).size} food cultures, each with lean and bulk versions.</p></div>
 <div class="r-tools"><input class="search" id="q" type="search" placeholder="Search dishes or ingredients" value="${esc(S.q)}" aria-label="Search recipes">${S.q.trim()&&S.searchInfo&&S.searchInfo.parsed.said.length?`<p class="hint">Searching for: ${esc(S.searchInfo.parsed.said.join(', '))}${S.searchInfo.loose?'. Showing the closest matches.':''}</p>`:''}<div class="ftogs"><button class="ftog" data-a="ftog" data-v="pick" aria-expanded="${S.fOpen==='pick'}">Use what I have${S.picks.length?` <b>${S.picks.length}</b>`:''}</button><button class="ftog" data-a="ftog" data-v="filters" aria-expanded="${S.fOpen==='filters'}">Filters${nFilters?` <b>${nFilters}</b>`:''}</button></div></div>
 <div class="fold ${S.fOpen==='pick'?'open':''}">${pickPanel()}</div>
 <div class="fold ${S.fOpen==='filters'?'open':''}"><div class="filters">
 <div class="filter-row"><span class="label">Cuisine</span>${cuisineRow()}</div>
 <div class="filter-row"><span class="label">Mood</span>${group('mood',[['ALL','Anything'],['lazy','Lazy, 15 min hands-on or less'],['cool','Cool technique'],['saved','Saved'],['mine','My recipes']])}</div>
 <div class="filter-row"><span class="label">Course</span>${group('course',[['ALL','All'],['Breakfast','Breakfast'],['Light','Soups & light'],['Main','Mains'],['Sides','Sides & snacks'],['Sweet','Sweet'],['Baking','Baking & bread']])}</div>
 <div class="filter-row"><span class="label">Who for</span>${group('ctx',[['ALL','All'],['SOLO','Solo weekday (1–2)'],['FEAST','Big group (4–8+)'],['STAPLE','General staples']])}</div>
 <div class="filter-row"><span class="label">Time</span>${group('time',[['ALL','Any'],['RAPID','30 min or less'],['MID','30 to 60 min'],['SLOW','Over an hour']])}</div>
 <div class="filter-row"><span class="label">Diet</span>${group('diet',[['ALL','Everything'],['G','Vegetarian'],['V','Vegan']])}</div>
 <div class="filter-row"><span class="label">Sort</span>${group('sort',[['time','Quickest'],['protein','Most protein'],['light','Lightest'],['cost','Cheapest']])}</div></div></div>
 <div class="count" id="results"><span class="label">${l.length} ${l.length===1?'dish':'dishes'}</span>${active?'<button class="link" data-a="clearall">Clear all filters</button>':''}</div>
 ${l.length?`<div class="cards">${l.slice(0,S.limit).map(r=>card(r,true)).join('')}</div>${l.length>S.limit?`<button class="btn more" data-a="showmore">Show more (${l.length-S.limit} left)</button>`:''}`:`<div class="note">No dishes match all of that. Untick “use all of them”, or clear a filter.</div>`}${foot()}`}
function vRecipe(id){const r=R.find(x=>x.id===id),mode=(r[S.mode]||S.mode==='std')?S.mode:'std',serves=S.serves[id]||r.base,rows=ingC(r,mode),lv=fadeOf(r),usual=plainTotal(r,cookScale(r)),n=nutrition(r,mode),sc=serves/r.base,sched=schedule(r,cookScale(r)),d=diet(r),inShop=S.shop.includes(id);
 const tile=(k,l)=>{const v=nutrition(r,k);return `<button class="mode" data-a="mode" data-v="${k}" aria-pressed="${mode===k}"><span class="label">${l}</span><span class="k">${Math.round(v.kcal)}</span><span class="m">kcal · ${Math.round(v.p)}g protein</span></button>`};
 const m=mode==='std'?null:r[mode];const crowd=r.crowd&&((r.max&&serves>r.max)||(r.min&&serves<r.min));
 const swaps=S.region==='UK'?[]:[...new Map(rows.map(x=>food(x.id)).filter(f=>f.reg[S.region]).map(f=>[f.id,f])).values()];
 const plate=plateOf(id),fact=(b,s)=>`<li><b>${b}</b><span>${s}</span></li>`;
 return `<a class="crumb" href="#recipes">← All recipes</a><header class="r-head"><p class="kick"><button data-a="cuisinego" data-v="${esc(r.cuisine)}">${esc(r.cuisine)}</button>${r.after?`, after ${AFTER_URL[r.after]?`<a href="${AFTER_URL[r.after]}" target="_blank" rel="noopener">${esc(r.after)}</a>`:esc(r.after)}`:''}</p><h1>${esc(r.title)}</h1><p class="headnote">${esc(r.sum)}</p>
 <ul class="facts">${fact(fmtTime(sched.total),Math.abs(sched.total-usual)>=5?`for you, prep included. Most people take ${fmtTime(usual)}`:'start to finish, prep included')}${fact(fmtTime(Math.min(roundTime(handsOn(r)),sched.total)),'hands-on')}${fact('£'+n.gbp.toFixed(2),'a portion')}${fact(Math.round(n.kcal),'kcal')}${d==='v'?fact('Vegan','no animal products'):d==='g'?fact('Vegetarian','no meat or fish'):''}</ul>${PLATING[id]?`<button class="link pl-jump" data-a="jump" data-id="plating">See how to plate it</button>`:''}
 <div class="r-actions"><button class="btn fire" data-a="cook" data-id="${id}">Start cook mode</button><button class="btn alt" data-a="shop" data-id="${id}">${inShop?'Remove from shop list':'Add to shop list'}</button><button class="btn alt" data-a="logjump">Add photo${S.journal.filter(e=>e.recipe===id).length?` (${S.journal.filter(e=>e.recipe===id).length})`:''}</button><button class="btn alt" data-a="save" data-id="${id}">${S.saved.includes(id)?'Saved':'Save'}</button><button class="btn alt" data-a="exportopen" data-id="${id}">Share</button><button class="btn alt" data-a="edcopy" data-id="${id}">${r.mine?'Edit':'Make my version'}</button>${r.mine?(S.delR===id?`<button class="btn alt" data-a="rdelok" data-id="${id}">Delete for good</button><button class="btn alt" data-a="rdelno">Keep</button>`:`<button class="btn alt" data-a="rdel" data-id="${id}">Delete</button>`):''}</div></header>
 ${r.mine?'':`<div class="modes" role="group" aria-label="Calorie version">${tile('lean','Lean')}${tile('std','Standard')}${tile('bulk','Bulk')}</div>`}
 ${r.partial?`<div class="note warn" style="margin-top:10px">Calories leave out ${r.partial} ingredient${r.partial>1?'s':''} the app didn’t recognise. Diet labels are turned off for this recipe.</div>`:''}<div class="macro"><span>Per portion: ${Math.round(n.kcal)} kcal</span><span>Protein ${Math.round(n.p)}g</span><span>Carbs ${Math.round(n.c)}g</span><span>Fat ${Math.round(n.f)}g</span></div>
 ${m&&m.note?`<div class="note good" style="margin-top:10px"><b>${mode==='lean'?'Lean':'Bulk'} changes:</b> ${esc(m.note)}</div>`:''}
 ${plate?`<figure class="plate"><img src="${photoSrc(plate)}" alt="${esc(plate.note||r.title)}">${plate.note?`<figcaption>${esc(plate.note)}</figcaption>`:''}</figure>`:''}${chainNote(r)}${learnedHTML(r)}<div class="r-grid"><aside class="side">
 <section class="panel"><span class="label">Serves</span><div class="stepper" style="margin:6px 0 10px"><button data-a="serves" data-d="-1" aria-label="Fewer">−</button><output>${serves}</output><button data-a="serves" data-d="1" aria-label="More">+</button></div>
 ${crowd?`<div class="note warn" style="margin-bottom:10px"><b>At this size:</b> ${fill(r,r.crowd,mode,serves)}</div>`:''}
 <h2>Ingredients</h2>${lv==='mem'&&!keepAmounts(r)&&S.amt!==id?`<p class="hint">Hidden, so you can test yourself.</p><button class="btn alt sm" data-a="amt" data-id="${id}">Show the amounts</button>`:`<ul class="ings">${rows.map(x=>{const fd=food(x.id),q=roundQty(x.q*sc,x.u);return `<li class="${x.added?'added':''}${x.skip?' got':''}">${esc(ingText(x,fd,q))}${x.skip?'<small>You already have this from the big cook</small>':x.prep?`<small>${esc(x.prep)}</small>`:''}</li>`}).join('')}</ul>`}${lv==='mem'&&S.amt!==id?'':recipeWing(r)}</section>
 ${swaps.length?`<section class="panel"><h3>Swaps for ${REGION_LONG[S.region]}</h3><ul class="ings">${swaps.map(f=>`<li><small>UK: ${esc(f.name.replace(/\s*\([^)]*\)/g,''))}</small>${esc(f.reg[S.region])}</li>`).join('')}</ul></section>`:''}
 <section class="panel row-field"><label class="label" for="eat">Eat at</label><input class="time-in" id="eat" type="time" value="${esc(S.eat)}"><p style="color:var(--ink-2);font-size:.92rem">Start at <b class="mono">${clockAt(S.eat,sched.total)}</b>. That includes getting ready, but not washing up.</p></section>
 <section class="panel"><h3>Pan or appliance</h3><div class="seg" style="margin-bottom:9px">${[['skillet','Heavy pan'],['nonstick','Non-stick'],['air','Air fryer']].map(([k,l])=>`<button class="chip" data-a="pan" data-v="${k}" aria-pressed="${S.pan===k}">${l}</button>`).join('')}</div><p style="font-size:.94rem">${fill(r,r.pans[S.pan],mode,serves)}</p>${r.kit?`<p style="margin-top:9px;color:var(--ink-2);font-size:.92rem"><b>Kit:</b> ${esc(r.kit)}</p>`:''}${kitHTML(r)}</section>
 </aside><div class="stack">
 ${r.done?`<section class="note warn"><b>Doneness:</b> ${esc(r.done.note)}<div class="seg" style="margin-top:8px"><button class="chip" data-a="done" data-v="safe" aria-pressed="${S.done==='safe'}">Cooked through</button><button class="chip" data-a="done" data-v="chef" aria-pressed="${S.done==='chef'}">Chef's pink</button></div></section>`:''}
 ${lv==='mem'?`<section class="block method">${fadeBar(r,lv)}${recallHTML(r,mode,serves)}</section>`:''}${lv==='full'?watchRecipe(r):''}
 ${lv==='full'&&r.mise.length?`<section class="block"><h3>Before you light anything</h3><ul class="mise">${r.mise.map((t,i)=>`<li><label><input type="checkbox" id="mise-${id}-${i}" data-a="mise" data-k="${id}-${i}" ${S.mise[id+'-'+i]?'checked':''}><span>${esc(t)}</span></label></li>`).join('')}</ul></section>`:''}
 <section class="block method"><h2>${lv==='mem'?'The steps':'Method'}</h2>${lv==='mem'?'':fadeBar(r,lv)}${lv!=='full'?fadeSteps(r,lv,mode,serves,sched):`<ol class="steps">${readyHTML(r,sched,clockAt(S.eat,sched.total-aheadMins(r)))}${r.steps.map((s,i)=>{const[h,mins,t,par]=s;return `<li class="step"><div class="when"><span class="no">${i+1}</span><span class="clock">${clockAt(S.eat,sched.total-sched.rows[i].start)}</span></div><div><div class="meta">${gauge(h)}${par?'<span class="par">At the same time</span>':''}</div><p class="txt">${techBtns(chips(fill(r,markTech(t,2,r),mode,serves),'Step '+(i+1)))}</p>${stepMine(r,i)}${noteHTML(stepNotes(r,mode)[i])}<div class="sx">${stepVid(r,i)}${lookBtn(r,i)}${tutBtn('r-'+id,'Ask',String(i+1),'link sask')}</div></div></li>`}).join('')}</ol>`}</section>
 ${chainAfter(r)}${tasteHere(r)}${lv==='full'?'':`<details class="rest"><summary>What to look for, videos, plating and the science</summary><div class="stack">${watchRecipe(r)}`}
 ${platingSec(r)}${helpHTML(r)}
 ${r.day2?`<section class="grid2"><div class="note good"><b>Tomorrow, with the other half</b><p style="margin-top:4px">${fill(r,r.day2,mode,serves)}</p></div><div class="note"><b>Pour with it</b><p style="margin-top:4px">${esc(r.drink)}</p></div></section>`:''}
 ${lv==='full'?rateBar(r)+'<section class="block notes"><h2>Cook’s notes</h2></section>':''}
 ${r.why?`<section class="why"><span class="label" style="color:var(--pine)">The science</span><p style="margin-top:4px">${techBtns(esc(markTech(r.why,3,r)))}</p></section>`:''}
 ${techSection(r)}
 ${recipeBasics(r)}
 ${lv==='full'?'':`</div></details>${rateBar(r)}`}
 ${r.plant?`<div class="note"><b>Plant-based version:</b> ${esc(r.plant)}</div>`:''}
 ${logPanel(r)}
 <section class="panel"><label class="label" for="note-r-${id}">Your notes</label><textarea id="note-r-${id}" data-note="r-${id}" placeholder="Timings, tweaks, what you'd change" style="margin-top:6px">${esc(S.notes['r-'+id]||'')}</textarea><div class="r-actions"><button class="btn alt" data-a="copynote" data-id="${id}">Copy note</button>${tutBtn('r-'+id,'Ask about this recipe','','btn alt')}</div></section>
 </div></div>${foot()}`}
function techSection(r){const t=techOf(r).slice().sort((a,b)=>b.level-a.level).slice(0,5);if(!t.length)return '';return `<section class="block"><span class="label">Skills in this dish</span><div class="chips" style="margin-top:6px">${t.map(x=>`<button class="chip sk" data-a="tech" data-id="${x.id}"><span class="lvl l${x.level}">${LEVELS[x.level]}</span> ${esc(x.name)}</button>`).join('')}</div></section>`}
function vBasket(){const pick=(k)=>BASKET[k].find(x=>x[0]===S.basket[k]);const p=pick('protein'),v=pick('veg'),s=pick('sauce');
 const plantP=['tofu','chickpeas','beans','halloumi','eggs'].includes(p[0]);
 const score=R.map(r=>{let n=0;if(r.hero.includes(p[0]))n+=3;if(r.hero.includes(v[0]))n+=2;if(s[0]==='sriracha'&&r.ing.some(i=>i[0]==='sriracha'))n++;if(s[0]==='marmite'&&r.ing.some(i=>i[0]==='marmite'))n++;if(s[0]==='hoisin'&&r.ing.some(i=>i[0]==='hoisin'))n++;if(s[0]==='tahini'&&r.ing.some(i=>i[0]==='tahini'))n++;if(s[0]==='chilli'&&r.ing.some(i=>i[0]==='peanut'))n++;if(s[0]==='charcutiere'&&r.ing.some(i=>i[0]==='gherkin'))n++;if(v[0]==='noodles'&&r.ing.some(i=>['noodles','pasta','riceNoodles'].includes(i[0])))n+=2;if(v[0]==='peas'&&r.ing.some(i=>i[0]==='peas'))n+=2;return{r,n}}).filter(x=>x.n>=2).sort((a,b)=>b.n-a.n).slice(0,4);
 const col=(k,t)=>`<div><span class="label">${t}</span><div class="chips" style="margin-top:6px">${BASKET[k].map(x=>`<button class="chip" data-a="basket" data-k="${k}" data-v="${x[0]}" aria-pressed="${S.basket[k]===x[0]}">${esc(x[1])}</button>`).join('')}</div></div>`;
 return `<div class="page-h"><h1>What's in your basket?</h1><p>Choose a main, a veg or carb, and a sauce. You get a method for the combination, plus dishes that already use them.</p></div>
 <section class="panel stack">${col('protein','1. Main')}${col('veg','2. Veg or carb')}${col('sauce','3. Sauce')}</section>
 <div class="grid2" style="margin-top:16px;align-items:start"><section class="panel"><h2 style="font-size:1.55rem;margin-bottom:12px">${esc(p[1])} + ${esc(v[1])} + ${esc(s[1])}</h2><ol class="bp"><li><p><b>Start the slower part.</b> ${esc(v[2])}</p></li><li><p><b>Cook the main.</b> ${esc(p[2])}</p></li><li><p><b>Finish in the same pan.</b> ${esc(s[2])}</p></li></ol>${plantP?`<div class="note" style="margin-top:12px"><b>To keep it plant-based:</b> ${esc(s[3])}</div>`:''}</section>
 <section><h2 style="font-size:1.3rem;margin-bottom:10px">Closest dishes</h2>${score.length?`<div class="stack">${score.map(x=>card(x.r)).join('')}</div>`:'<div class="note">No close match. The method on this page will still work.</div>'}</section></div>${foot()}`}
function table(heads,rows){return `<div class="tbl"><table><thead><tr>${heads.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function recipeBasics(r){const e=elementsOf(r),k=knifeWork(r);return `<section class="block basics">${lintHTML(r)}${e?`<h3 class="h">Salt, fat, acid, heat in this dish</h3><dl class="els">${e.map(x=>`<div class="el-${x[0].toLowerCase()}"><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>`:''}${k.length?`<div class="knifeline"><span class="label">How to cut</span><div class="chips">${k.map(c=>`<button class="chip sm" data-a="cut" data-id="${c}">${esc(CUTS[c].name)}</button>`).join('')}</div></div>`:''}${balanceHTML(r)}${swapHTML(r)}${deeper(lessonsFor(r))}<button class="link" data-a="nutri" data-id="${r.id}">Nutrition detail</button></section>`}
function vCraft(){const s=SAUCES.find(x=>x.id===S.sauce);const dl=a=>`<div class="dl">${a.map(x=>`<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`;
 const tabs=`<div class="ltabs" role="tablist">${[['course','The course'],['found','Basics'],['tech','Techniques'],['plate','Plating'],['taste','Taste'],['gear','Equipment'],['watch','Watch'],['larder','Ingredients'],['skills','My skills'],['ref','Reference']].map(x=>`<button role="tab" data-a="learn" data-v="${x[0]}" aria-selected="${S.learn===x[0]}">${x[1]}</button>`).join('')}</div>`,head=`<div class="page-h"><h1>Learn to cook</h1><p>What cooking school and professional kitchens teach, for your own kitchen. New to this? Begin with Basics.</p></div>${tabs}`;
 if(S.learn==='course')return head+vCourse()+foot();
 if(S.learn==='found')return head+vFoundations()+foot();
 if(S.learn==='gear')return head+vGear()+foot();
 if(S.learn==='taste')return head+vPalate()+foot();
 if(S.learn==='plate')return head+vPlating()+foot();
 if(S.learn==='watch')return head+vWatch()+foot();
 if(S.learn==='skills')return head+vSkills()+foot();
 if(S.learn==='tech')return head+`<section class="sec first" id="library"><h2>Technique library</h2><p>${TECH.length} methods, each with why it adds flavour and the dishes to practise it on. Steps in every recipe link here.</p><div class="chips" role="group" style="margin-bottom:12px">${[[0,'All'],[1,'Foundation'],[2,'Confident'],[3,'Advanced']].map(([v,l])=>`<button class="chip" data-a="tlevel" data-v="${v}" aria-pressed="${S.tlevel===v}">${l}</button>`).join('')}</div><div class="tgrid wide">${TECH.filter(t=>!S.tlevel||t.level===S.tlevel).map(x=>`<button class="tcard" data-a="tech" data-id="${x.id}"><span class="lvl l${x.level}">${LEVELS[x.level]}</span><b>${esc(x.name)}</b><span>${esc(x.what)}</span><small>${R.filter(r=>techOf(r).includes(x)).length} dishes</small></button>`).join('')}</div></section>`+foot();
 return head+`<nav class="toc" aria-label="On this page">${[['tastecheck','Taste check'],['fridge','Fridge raid'],['larder10','10-bottle larder'],['sauces','Sauces'],['heat','Pan heat'],['simmer','Simmer'],['pulses','Tinned vs dried'],['salt','Salt'],['garlic','Garlic cuts'],['terms','Terms'],['waste','Yellow stickers'],['influences','Influences']].map(x=>`<a href="#craft" data-a="jump" data-id="${x[0]}">${x[1]}</a>`).join('')}</nav>
 ${guideSections()}
 <section class="sec" id="sauces"><h2>Sauce matrix</h2><p>Four stages, in the same order, for every pan sauce.</p><div class="chips">${SAUCES.map(x=>`<button class="chip" data-a="sauce" data-v="${x.id}" aria-pressed="${x.id===s.id}">${esc(x.name)}</button>`).join('')}</div>
 <div class="ladder">${['Aromatic','Deglaze','Body','Finish'].map((l,i)=>`<div><span class="label">${l}</span><p>${esc(s.s[i])}</p></div>`).join('')}</div><p style="margin-top:9px"><b>Best with:</b> ${esc(s.best)}. <span style="color:var(--ink-2)">${esc(s.src)}.</span></p><div class="note" style="margin-top:8px"><b>Plant-based:</b> ${esc(s.plant)}</div>
 <div class="grid3" style="margin-top:14px">${FORMULAS.map(f=>`<div class="panel"><span class="label">${esc(f.tag)}</span><h3 style="font-size:1.12rem;margin:3px 0 6px">${esc(f.title)}</h3><p class="mono" style="font-size:.82rem;color:var(--flame)">${esc(f.ratio)}</p><p style="margin-top:6px;color:var(--ink-2);font-size:.94rem">${esc(f.body)}</p></div>`).join('')}</div></section>
 <section class="sec" id="heat"><h2>Pan heat</h2><p>Hobs vary, so the numbers assume a 9-point dial. Trust the sign in the last column. Heat a stainless pan until a water drop skates, then add oil.</p>${table(['Setting','Dial','Use for','What you should see'],CRAFT.heat)}</section>
 <section class="sec" id="simmer"><h2>How hard should it bubble?</h2><p>Most long-cooked dishes want less heat than you think. Temperatures are approximate.</p>${table(['Level','Water temp','Use for','What you should see'],CRAFT.simmer)}</section>
 <section class="sec" id="pulses"><h2>Tinned vs dried</h2><p>A 400g tin gives about 240g drained, or what 100g of dried gives you. Tinned pulses are already cooked. Dried simmer times vary with age, so taste them.</p>${table(['Pulse','Tinned','Dried','Notes'],CRAFT.pulse)}<div class="note bad" style="margin-top:10px"><b>Red kidney beans:</b> raw and undercooked beans contain a toxin. Boil dried beans hard for at least 10 minutes, and never start them in a slow cooker.</div></section>
 <section class="sec" id="salt"><h2>Salt by the spoon</h2><p>Spoons measure volume, and salts differ. Weigh salt for dry-brining (1% of the meat's weight).</p>${table(['Salt','Weight','Note'],CRAFT.salt)}</section>
 <section class="sec" id="garlic"><h2>Garlic cuts</h2><p>More broken cells means sharper flavour and faster burning.</p><div class="panel">${dl(CRAFT.garlic)}</div></section>
 <section class="sec" id="terms"><h2>Kitchen terms</h2><div class="panel">${dl(CRAFT.terms)}</div></section>
 <section class="sec" id="waste"><h2>Yellow stickers and leftovers</h2><p>Leftovers go in the fridge within 2 hours and are eaten within 2 days. Reheat once, until steaming hot. Rice cools within 1 hour and keeps no more than 1 day.</p><div class="panel">${dl(CRAFT.yellow)}</div></section>
 <section class="sec" id="influences"><h2>Influences</h2><p>These cooks shaped the approach. The recipes here are original adaptations, not theirs, and this app isn't connected to them.</p><p>For the real thing, read <a href="https://alfiecooks.substack.com" target="_blank" rel="noopener">Alfie Steiner’s newsletter, The Veg Table</a>. His first cookbook, Eat Your Veg, is due in April 2027.</p><div class="panel">${dl(CHEFS)}</div></section>${foot()}`}
function foot(){return `<footer class="foot"><p>Calories, macros and prices are estimates from typical UK label values and rough own-brand prices. Check packs if you're tracking closely.</p><p>Temperatures follow UK Food Standards Agency guidance by default. If you're pregnant, older, very young or immunocompromised, skip the chef's pink options.</p></footer>`}

/* OVERLAYS */
function renderOverlays(){const o=$('#overlay');
 if(S.sheet==='rescue')o.innerHTML=sheet('Rescue my dish','Fixes that take about 30 seconds.',RESCUE.map(x=>`<div class="rescue-item"><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></div>`).join(''));
 else if(S.sheet==='temps')o.innerHTML=sheet('Temperatures and cues','Chef targets sit alongside UK guidance. Measure at the thickest point, away from bone.',`<div class="note" style="margin-bottom:10px"><b>UK standard:</b> 70°C for 2 minutes. Equal to 75°C for 30 seconds, 80°C for 6 seconds, 65°C for 10 minutes or 60°C for 45 minutes.</div>`+table(['Food','Pull at','After resting','UK guidance','No probe?'],TEMPS),1);
 else if(S.sheet==='ai')o.innerHTML=aiSheet();
 else if(S.sheet==='tech')o.innerHTML=techSheet();
 else if(S.sheet==='ktest')o.innerHTML=ktestSheet();
 else if(S.sheet==='taste')o.innerHTML=tastingSheet();
 else if(S.sheet==='look')o.innerHTML=lookSheet();
 else if(S.sheet==='gear')o.innerHTML=gearSheet(S.gearId);
 else if(S.sheet==='tutor')o.innerHTML=tutSheet();
 else if(S.sheet==='rate')o.innerHTML=rateSheet(S.rateR);
 else if(S.sheet==='nutri')o.innerHTML=nutriSheet(S.nutriR);
 else if(S.sheet==='cut')o.innerHTML=sheet('How to cut: '+CUTS[S.cut].name,CUTS[S.cut].steps.length+' steps',cutBody(S.cut));
 else if(S.sheet==='more')o.innerHTML=sheet('More','Tools and where you shop.',`<div class="stack"><button class="btn" data-a="sheet" data-v="temps">Temperatures and cues</button><button class="btn alt" data-a="aiopen">AI help</button><div><h3 class="h">Shopping in</h3><div class="chips">${[['UK','UK'],['US','US'],['EU','EU'],['ASIA','Asia'],['LATAM','South America']].map(x=>`<button class="chip" data-a="setreg" data-v="${x[0]}" aria-pressed="${S.region===x[0]}">${x[1]}</button>`).join('')}</div></div></div>`);
 else if(S.sheet==='export')o.innerHTML=exportSheet(R.find(x=>x.id===S.expR));
 else if(S.sheet==='editor')o.innerHTML=editorSheet();
 else if(S.sheet==='shop')o.innerHTML=sheet('Shop list','Sorted by aisle and added together across recipes.',shopHTML());
 else o.innerHTML='';
 if(S.cook)renderCook();else $('#cook').innerHTML='';renderDock()}
function sheet(t,sub,body,wide){return `<div class="scrim" data-a="scrim"><section class="sheet ${wide?'wide':''}" role="dialog" aria-modal="true" aria-label="${esc(t)}"><div class="sheet-h"><div><h2>${esc(t)}</h2><p style="color:var(--ink-2);margin-top:4px">${esc(sub)}</p></div><button class="x" data-a="close" aria-label="Close">✕</button></div>${body}</section></div>`}
function shopData(){const a={};S.shop.forEach(id=>{const r=R.find(x=>x.id===id);if(!r)return;const mode=S.mode==='std'||r[S.mode]?S.mode:'std',sc=(S.serves[id]||r.base)/r.base;ingC(r,mode).forEach(x=>{const fd=food(x.id);if(fd.aisle==='none'||x.skip)return;const k=x.id+'|'+x.u;a[k]=a[k]||{row:{u:x.u},fd,q:0};a[k].q+=x.q*sc})});
 const out={};Object.values(a).forEach(v=>{(out[v.fd.aisle]=out[v.fd.aisle]||[]).push({text:ingText(v.row,v.fd,roundQty(v.q,v.row.u)),key:v.fd.id,g:grams(v.fd,v.q,v.row.u)})});return out}
function shopHTML(){if(!S.shop.length)return '<div class="note">Your list is empty. Open a recipe and choose Add to shop list.</div>';const d=shopData();
 return `<div class="stack"><div>${S.shop.map(id=>{const r=R.find(x=>x.id===id);return r?`<div class="shop-rec"><a href="#r-${id}" data-a="close">${esc(r.title)}</a><button class="link" data-a="shop" data-id="${id}">Remove</button></div>`:''}).join('')}</div></div>
 ${Object.keys(AISLES).filter(k=>d[k]).map(k=>`<div class="shop-a"><h3>${AISLES[k]}</h3>${d[k].map(x=>`<label><input type="checkbox" id="tick-${x.key}" data-a="tick" data-k="${x.key}" ${S.ticked.includes(x.key)?'checked':''}><span>${esc(x.text)}${S.stock[x.key]&&stockOk(x.key)?`<small>You have ${stockAmt(x.key,S.stock[x.key].g)}</small>`:''}</span></label>`).join('')}</div>`).join('')}
 <p class="hint">Back from the shop? Tick what you bought, or none for all of it, and it goes on your kitchen list.</p>
 <div class="r-actions"><button class="btn fire" data-a="stbuy">I’ve bought it</button><button class="btn alt" data-a="copy" id="copyBtn">Copy list</button><button class="btn alt" data-a="clearshop">Clear list</button></div><textarea id="copyFall" hidden readonly aria-label="Shop list text"></textarea>`}
function techSheet(){const t=TECH.find(x=>x.id===S.tech),rs=R.filter(r=>techOf(r).some(x=>x.id===t.id)).sort((a,b)=>totalOf(a)-totalOf(b)).slice(0,6);return sheet(t.name,LEVELS[t.level]+' technique. '+t.what,`<div class="stack"><div class="why"><span class="label" style="color:var(--pine)">Why it adds flavour</span><p style="margin-top:4px">${esc(t.flavour)}</p></div><div><h3 class="h">How to do it</h3><p>${esc(t.how)}</p></div><div class="note warn"><b>Common mistake:</b> ${esc(t.mistake)}</div><div class="note good"><b>Take it further:</b> ${esc(t.up)}</div>${tutBtn('t-'+t.id,'Ask about this','','btn')}${watchTech(t)}<div><label class="label" for="technote">Your notes on this</label><textarea class="search" id="technote" data-note="t-${t.id}" rows="${S.notes['t-'+t.id]?5:2}" placeholder="What worked for you">${esc(S.notes['t-'+t.id]||'')}</textarea></div>${deeper(lessonsForTech(t.id),1)}${rs.length?`<div><h3 class="h">Practise it on</h3>${rs.map(r=>`<div class="shop-rec"><a href="#r-${r.id}" data-a="close">${esc(r.title)}</a><span class="tag">${fmtTime(totalOf(r))}</span></div>`).join('')}</div>`:''}</div>`)}
function renderCook(){const{id,i}=S.cook,r=R.find(x=>x.id===id),mode=r[S.mode]||S.mode==='std'?S.mode:'std',serves=S.serves[id]||r.base,s=r.steps[i],last=i===r.steps.length-1;
 $('#cook').innerHTML=`<section class="cook ${S.timers.length?'timers':''}" role="dialog" aria-modal="true" aria-label="Cook mode"><div class="cook-h"><div><h2>${esc(r.title)}</h2><small><span id="cleft">${leftText()}</span>${S.wake==='off'?'. Your screen may sleep, so check your settings':''}</small></div><button class="x" data-a="cookexit" aria-label="Exit cook mode">✕</button></div>
 <div class="cook-b">${i<0?readyCook(r):`<div class="cook-n">Step ${i+1} of ${r.steps.length}${s[3]?' · at the same time':''}</div>${gauge(s[0])}${stepCook(r,i,mode,serves)}<div class="cook-n2">${stepMine(r,i)}${(S.cook.lv||'full')==='full'||S.cook.show==='full'?noteHTML(stepNotes(r,mode)[i]):''}<div class="sx">${stepVid(r,i)}${lookBtn(r,i)}${tutBtn('r-'+id,'Ask about this step',String(i+1),'link sask')}</div>${last?tasteHere(r)+chainAfter(r):''}${last&&PLATING[id]?`<details class="cook-pl"><summary>Plate it like a restaurant</summary>${platingHTML(r,'ck')}</details>`:''}</div>`}</div>
 <div class="cook-x"><div class="hf" id="hf">${hfInner()}</div><div class="cook-f"><button class="prev" data-a="cookstep" data-d="-1" ${i>=0?'':'disabled'}>Back</button><button class="next" data-a="cookstep" data-d="1">${last?'Finish':i<0?'Start cooking':'Next step'}</button></div></div></section>`}

/* TIMERS */
let actx=null;function audio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume&&actx.resume()}catch(e){}}
function chime(){if(!actx)return;try{[0,.3,.6].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);const s=actx.currentTime+t;g.gain.setValueAtTime(.001,s);g.gain.exponentialRampToValueAtTime(.3,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+.24);o.start(s);o.stop(s+.25)})}catch(e){}}
const keepTimers=()=>store.set('timers',S.timers.map(t=>({id:t.id,end:t.end,label:t.label})));
/* On Android the phone's own alarm rings, even with Hearth closed. Elsewhere the page has to stay open. */
const nativeTimer=t=>{const A=window.AndroidBridge;if(A&&A.timerSet&&t.end>Date.now())try{A.timerSet(String(t.id),t.label,t.end)}catch(e){}};
const dropTimer=id=>{S.timers=S.timers.filter(t=>String(t.id)!==String(id));keepTimers();const A=window.AndroidBridge;if(A&&A.timerCancel)try{A.timerCancel(String(id))}catch(e){}renderDock();if(S.cook)renderCook()};
function addTimer(sec,label){audio();const rt=route(),r=R.find(x=>x.id===(S.cook?S.cook.id:rt.view==='recipe'?rt.id:'')),t={id:Date.now()+'-'+Math.floor(Math.random()*1e4),end:Date.now()+sec*1000,label:r?`${r.title.split(/ with | on |,/)[0].slice(0,34)}, ${lc1(label)}`:label,rang:false};S.timers.push(t);keepTimers();nativeTimer(t);if(!window.AndroidBridge&&!inArtifact()&&window.Notification&&Notification.permission==='default')try{Notification.requestPermission()}catch(e){}renderDock();if(S.cook)renderCook()}
function timerDone(t){const A=window.AndroidBridge;let rings=false;try{rings=!!(A&&A.timerRings&&A.timerRings())}catch(e){}if(!rings)chime();if(!A&&document.hidden&&window.Notification&&Notification.permission==='granted')try{new Notification('Time’s up',{body:t.label,tag:String(t.id)})}catch(e){}if(HF.on&&!rings)hfSay(`Time’s up. ${t.label}.`)}
function syncTimers(){const A=window.AndroidBridge;if(!A||!A.timersStopped)return;try{const l=JSON.parse(A.timersStopped());if(l.length){S.timers=S.timers.filter(t=>!l.includes(String(t.id)));keepTimers();renderDock();if(S.cook)renderCook()}}catch(e){}}
function renderDock(){const d=$('#dock');d.hidden=!S.timers.length;d.classList.toggle('over',!!S.cook);d.innerHTML=S.timers.map(t=>{const left=Math.max(0,Math.ceil((t.end-Date.now())/1000));return `<div class="tm ${left?'':'done'}"><span>${esc(t.label)}</span><b>${left?String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'):'Done'}</b><button data-a="untimer" data-id="${t.id}" aria-label="Stop timer">✕</button></div>`}).join('')}
setInterval(()=>{if(!S.timers.length)return;S.timers.forEach(t=>{if(!t.rang&&t.end<=Date.now()){t.rang=true;timerDone(t)}});renderDock()},500);

/* WAKE LOCK */
async function wake(){if(window.AndroidBridge){window.AndroidBridge.keepScreen(true);S.wake='on';if(S.cook)renderCook();return}try{const l=await navigator.wakeLock.request('screen');S.wakeLock=l;S.wake='on'}catch(e){S.wake='off'}if(S.cook)renderCook()}
function unwake(){if(window.AndroidBridge)window.AndroidBridge.keepScreen(false);try{S.wakeLock&&S.wakeLock.release()}catch(e){}S.wakeLock=null;S.wake=null}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){syncTimers();if(S.cook)wake()}});
/* Move to a step. Past the last one, the dish is cooked. */
function cookTo(n){const c=S.cook,r=R.find(x=>x.id===c.id);cookTick();if(n>=r.steps.length){const run=runRead(r,c.log,cookScale(r));hfOff();S.cook=null;unwake();markCooked(r.id);S.runAt=0;S.byHeart=false;if(run&&!r.mine){S.runAt=Date.now();eSave('runs',[...S.runs,{id:r.id,at:S.runAt,...run}].slice(-80));fbSoft()}if(run&&c.lv==='mem'&&(c.peeks||0)<=2){S.byHeart=true;eSave('heart',{...S.heart,[r.id]:[...(S.heart[r.id]||[]),Date.now()]})}S.rateR=r.id;S.sheet='rate';render(1)}else if(n>=-1){c.i=n;c.show='';renderCook();const b=document.querySelector('.cook-b');if(b)b.scrollTop=0;if(HF.on)hfRead()}}
function cookOut(){hfOff();S.cook=null;unwake();render(1)}

/* EVENTS */
const saveAll=()=>{['region','mode','pan','done','eat','shop','ticked','notes','picks'].forEach(k=>store.set(k,S[k]))};
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(link&&!link.dataset.a){e.preventDefault();if(S.sheet){S.sheet=null}go(link.getAttribute('href').slice(1));return}
 const el=e.target.closest('[data-a]');if(!el)return;const{a,id,v,k,d}=el.dataset;
 if(a==='scrim'){if(e.target===el){S.sheet=null;renderOverlays()}return}
 const act={
  sheet(){S.sheet=v;renderOverlays();const c=$('#overlay .x');c&&c.focus()},close(){S.sheet=null;if(S.cook&&el.tagName==='A'){hfOff();S.cook=null;unwake()}renderOverlays();if(el.tagName==='A'){e.preventDefault();go(el.getAttribute('href').slice(1))}},
  hero(){S.hero=id;go('i-'+id,1)},filter(){S[k]=v;render(1)},
  mode(){S.mode=v;render(1)},serves(){const r=R.find(x=>x.id===route().id),n=(S.serves[r.id]||r.base)+ +d;S.serves[r.id]=Math.max(1,Math.min(16,n));render(1)},
  pan(){S.pan=v;render(1)},done(){S.done=v;render(1)},
  mise(){S.mise[k]=el.checked},timer(){e.preventDefault();addTimer(+el.dataset.s,el.dataset.l)},untimer(){dropTimer(id)},
  shop(){S.shop=S.shop.includes(id)?S.shop.filter(x=>x!==id):[...S.shop,id];saveAll();render(1)},tick(){S.ticked=el.checked?[...S.ticked,k]:S.ticked.filter(x=>x!==k);saveAll()},
  clearshop(){S.shop=[];S.ticked=[];saveAll();render(1)},copy(){copyList(el)},
  basket(){S.basket[k]=v;render(1)},
  save(){toggleSaved(id)},edopen(){S.ed={};S.sheet='editor';renderOverlays()},edcopy(){const r=R.find(x=>x.id===id);S.ed=r.mine?{...r.raw,id}:copyToEditor(r,'std');S.sheet='editor';renderOverlays()},edsave(){saveRecipe()},rdel(){S.delR=id;render(1)},rdelno(){S.delR=null;render(1)},rdelok(){deleteRecipe(id)},
  exportsaved(){exportSaved(k)},copysaved(){copyText(savedList().map(r=>recipeMd(r)).join('\n---\n\n'),'Saved recipes copied')},exportnotes(){saveFile('my-notes.md',notesMd())},copynotes(){copyText(notesMd(),'Notes copied')},copynote(){copyText(S.notes['r-'+id]||'','Note copied')},
  logjump(){const c=document.getElementById('cooklog');c&&c.scrollIntoView()},exportopen(){S.expR=id;S.sheet='export';renderOverlays()},doexport(){runExport(k,id)},exportlog(){exportLog()},exportallmd(){saveFile('hearth-cookbook.md',cookbookMd())},
  lognote(){addEntry(id,[])},logdel(){S.logDel=id;render(1)},logdelno(){S.logDel=null;render(1)},logdelok(){delEntry(id)},
  tech(){e.preventDefault();e.stopPropagation();S.tech=id;S.sheet='tech';renderOverlays();const c=$('#overlay .x');c&&c.focus()},tlevel(){S.tlevel=+v;render(1)},
  pick(){S.picks=S.picks.includes(v)?S.picks.filter(x=>x!==v):[...S.picks,v];render(1)},pickclear(){S.picks=[];S.pickAll=false;render(1)},pickall(){S.pickAll=el.checked;render(1)},pgroup(){S.pickGroup=+v;render(1)},
  cuisine(){S.cuisines=S.cuisines.includes(v)?S.cuisines.filter(x=>x!==v):[...S.cuisines,v];render(1)},cuisinego(){S.cuisines=[v];S.picks=[];go('recipes')},
  clearall(){S.picks=[];S.pickAll=false;S.cuisines=[];S.mood='ALL';S.course='ALL';S.ctx='ALL';S.time='ALL';S.diet='ALL';S.q='';S.pq='';render(1)},sauce(){S.sauce=v;render(1)},jump(){e.preventDefault();const j=document.getElementById(id);if(!j)return;const d=j.closest('details');if(d)d.open=true;j.scrollIntoView()},learn(){if(v==='larder'){go('larder');return}S.learn=v;render();scrollTo(0,0)},ftog(){S.fOpen=S.fOpen===v?null:v;render(1)},showmore(){S.limit+=24;render(1)},cut(){S.cut=id;S.sheet='cut';renderOverlays()},setreg(){const g=$('#region');g.value=v;g.dispatchEvent(new Event('change',{bubbles:true}));S.sheet=null;renderOverlays()},
  cook(){audio();S.cook={id,i:-1,log:{},t:Date.now(),lv:fadeOf(R.find(x=>x.id===id)),show:'',peeks:0};S.wake=null;render(1);wake()},cookexit(){cookOut()},
  cookstep(){cookTo(S.cook.i+ +d)}
 };if(act[a])act[a]();else if(ENGINE_ACTIONS[a])ENGINE_ACTIONS[a]({v,k,id});saveAll()});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.note!==undefined){S.notes[t.dataset.note]=t.value;saveAll();saveNoteCloud(t.dataset.note)}if(t.id==='logNote')S.logNote=t.value;if(t.id==='stq')S.stq=t.value;if(t.dataset.tut!==undefined){tutOf(t.dataset.tut).draft=t.value;return}if(courseInput(t))return;if(t.id==='askq')S.askq=t.value;if(t.dataset.ai==='key'){S.ai.keys[S.ai.p]=t.value.trim();aiSave()}if(t.dataset.ai==='url'){S.ai.url=t.value;aiSave()}if(['q','pq','dq','tq','wmq','whq'].includes(t.id)){S[t.id]=t.value;const pos=t.selectionStart,id=t.id;render(1);const q=$('#'+id);q.focus();q.setSelectionRange(pos,pos)}});
document.addEventListener('change',e=>{const t=e.target;if(wingChange(t)||askChange(t)||stockChange(t)||backupChange(t))return;if(t.dataset.shot){if(t.files.length)addEntry(t.dataset.shot,[t.files[0]]);return}if(t.id==='eat2'){S.eat=t.value;store.set('eat',S.eat);render(1)}if(t.dataset.a==='picknear'){S.pickNear=t.checked;render(1)}if(t.id==='edImport'&&t.files.length){const f=t.files[0];f.text().then(x=>{S.ed={...readEditor(),...parseMdRecipe(x)};renderOverlays();toast('Imported. Check it, then save.')})}if(t.id==='logFile'&&t.files.length){addEntry(t.dataset.rid,[...t.files]);t.value=''}if(t.id==='logStep')S.logStep=t.value;if(t.id==='region'){S.region=t.value;saveAll();render(1)}if(t.id==='eat'&&t.value){S.eat=t.value;saveAll();render(1)}});
document.addEventListener('keydown',e=>{if(e.target.dataset&&e.target.dataset.tut!==undefined&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();tutAsk(e.target.dataset.tut,e.target.value,e.target.dataset.part);return}if(e.target.id==='askq'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();askChef(e.target.value);return}if(e.key==='Escape'){if(S.sheet&&S.cook){S.sheet=null;renderOverlays();return}if(S.cook)cookOut();else if(S.sheet){S.sheet=null;renderOverlays()}}
 if(S.sheet||/TEXTAREA|INPUT|SELECT/.test(e.target.tagName))return;
 if(S.cook&&(e.key===' '||e.key==='ArrowRight')&&e.target.tagName!=='BUTTON'){e.preventDefault();const r=R.find(x=>x.id===S.cook.id);if(S.cook.i<r.steps.length-1)cookTo(S.cook.i+1)}
 if(S.cook&&e.key==='ArrowLeft'&&S.cook.i>=0)cookTo(S.cook.i-1)});
function copyList(btn){const d=shopData(),txt=Object.keys(AISLES).filter(k=>d[k]).map(k=>AISLES[k].toUpperCase()+'\n'+d[k].map(x=>'- '+x.text).join('\n')).join('\n\n');
 const fall=()=>{const f=$('#copyFall');if(!f)return;f.hidden=false;f.value=txt;f.focus();f.select();btn.textContent='Select and copy the text below'};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(()=>{btn.textContent='Copied'},fall);else fall()}

$('#region').value=S.region;
aiUnlock();chainServe();syncTimers();S.timers.forEach(nativeTimer);
render();
initLog().then(initMine).then(initEngine).then(initAsk);
