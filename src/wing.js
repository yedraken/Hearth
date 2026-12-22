/* WING IT ENGINE: judge a swap by the job it has to do, what else it brings, and whether you can undo it. */
const WNAME={coconut:'coconut milk',mayo:'mayonnaise',puree:'tomato purée',toms:'tinned tomatoes',chilliPowder:'chilli powder',rosemary:'rosemary or thyme',wine:'white wine',redWine:'red wine',dijon:'Dijon mustard',yog:'0% yoghurt',yogFull:'full-fat yoghurt',creme:'crème fraîche',stockVeg:'vegetable stock',stockChicken:'chicken stock',butter:'butter',honey:'honey',oil:'cooking oil',pepperBlack:'black pepper',chilliCrisp:'chilli crisp',harissa:'harissa',miso:'miso',peanut:'peanut butter',vinegar:'wine or cider vinegar',hotSauce:'hot sauce (like Tabasco)',egg:'egg',milk:'milk',curryPaste:'Thai curry paste',jam:'jam',cumin:'cumin',rasEl:'ras el hanout',anchovy:'anchovies',bacon:'bacon',darkChoc:'dark chocolate',shallot:'shallot',coriander:'fresh coriander',parsley:'parsley',basil:'basil',mint:'fresh mint',gherkin:'gherkins',bicarb:'bicarbonate of soda',yeast:'dried yeast',flour:'plain flour',sugar:'caster sugar',mustardYellow:'English mustard',lentils:'red lentils'};
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const listOf=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function wname(id){if(WNAME[id])return WNAME[id];if(WING[id]&&WING[id].name)return WING[id].name;return F[id]?food(id).name.replace(/\s*\(.*?\)/g,'').replace(/^tin /,''):id}
const bulkOf=id=>Object.keys(BULK).find(k=>BULK[k].includes(id));
const WING_IDS=()=>[...new Set([...Object.keys(WING),...Object.keys(BAKE),...Object.values(BULK).flat()])];
const dishOf=id=>DISHES.find(d=>d.id===id)||DISHES[0],mainOf=id=>MAINS.find(m=>m.id===id)||MAINS[MAINS.length-1];
const WETS=['cola','orangeJuice','appleJuice','beer','wine','redWine','cider','milk','buttermilk','stockVeg','stockChicken','toms','oatCream'];
const SAVOURY_FAM=['allium','fishy','yeast','soy','meaty','pickle','curry','mustard','smoke','tomato','earthy','mayo','cheese','chilli'];
const AROMA_KIN=[['herb','mint','wood'],['warm','xmas'],['curry','earthy','warm'],['chilli','smoke'],['allium']];
const kin=(a,b)=>a===b?1:AROMA_KIN.some(g=>g.includes(a)&&g.includes(b))?.6:0;
/* Things that go wrong for a physical reason, or that never sit together. cap: 'no' or 'test' */
function wingRules(id,dish,main,miss){const w=WING[id],out=[],add=(cap,msg)=>out.push({cap,msg});if(!w)return out;const d=dish.id,f=w.fam,j=w.j,N=cap1(wname(id));
 if(main.hates[f]||main.hates[id])add('no',main.hates[id]||main.hates[f]);
 if(d==='pud'){if(id==='mintSauce')add('no','It’s mostly vinegar. Use fresh mint instead.');if(SAVOURY_FAM.includes(f)&&!(id==='chilli'&&['fruit','chocM'].includes(main.id)))add('no',`${N} is savoury, and a pudding can’t hide that.`)}
 else{if(['nutella','custard','vanilla'].includes(id))add('no',`${N} makes a savoury dish taste like pudding.`);
  if(['darkChoc','cocoa','coffee'].includes(id)&&main.id!=='chocM')add(d==='stew'?'test':'no',d==='stew'?'A tiny amount adds depth to a dark stew or chilli. Too much makes it bitter.':'Too bitter here, and there’s nothing to balance it.');
  if(id==='mincemeat')add(['ham','pork','duck','parsnips'].includes(main.id)?'test':'no','It’s very sweet, with raisins and spice. It can suit pork or ham, but little else.');
  if(f==='mint'&&!['lamb','salad','fruit','chocM'].includes(main.id)&&!['dip','dressing','curry'].includes(d))add('test','Mint takes over fast. Use a few drops or leaves at the end, not in the cooking.');
  if(f==='xmas'&&id!=='mincemeat'&&['mash','creamy','eggs','pasta','dressing'].includes(d))add('test','Sweet spice can make this taste like dessert. A tiny pinch only.')}
 if(d==='roasties'){if(id==='butter')add('test','Butter burns at roasting heat. Use it with oil, or add it for the last 10 minutes.');else if(id==='mayo')add('test','It’s oil and egg, so it browns well. Use a thin coat.');else if(id==='bacon'||id==='chilliCrisp')add('test','The fat is good, but the bits burn. Add it near the end.');else if((j.fa||0)>=2&&!['oil','olive','gooseFat'].includes(id))add('no','It burns or goes greasy before the potatoes crisp. Toss it through afterwards.');if((j.sw||0)>=2)add('no','Sugar burns long before potatoes go crisp.');if(WETS.includes(id)||['yog','yogFull','buttermilk','cream','creme','mintSauce','ketchup','vinegar','balsamic','lemon','lime'].includes(id))add('no','It’s wet, and wet potatoes steam instead of crisping. Add it at the table.')}
 if(d==='eggs'&&(j.sw||0)>=2&&f!=='chilli')add('no','Sugar catches in the pan before the eggs set.');
 if(d==='creamy'&&(j.so||0)>=2)add('test','Sharp things can curdle a creamy sauce. Take it off the heat, and add a few drops at a time.');
 if(f==='dairy'&&id!=='butter'){if(['glaze','meatglaze'].includes(d))add(miss&&WING[miss]&&WING[miss].fam==='dairy'?'test':'no','Dairy catches and turns grainy in a hot oven. Spoon it over afterwards instead.');if(d==='stirfry')add('no','It splits in a hot wok, and doesn’t suit soy and ginger.');if(d==='stew'&&(j.cr||0)>=2&&!(miss&&WING[miss]&&WING[miss].fam==='dairy'))add('test','It turns this into a creamy stew, like a stroganoff. Fine if you want that.')}
 if(f==='cheese'&&d==='stirfry')add('no','Cheese clumps and sticks in a hot wok.');if(id==='gravyGranules'&&!['gravy','stew','soup'].includes(d))add('test','It thickens as it heats, so this becomes gravy. Use very little.');if(id==='mayo'&&d==='mash')add('test','One spoonful goes creamy. More tastes of mayonnaise.')
 if(['yog','yogFull','buttermilk'].includes(id)&&dish.heat==='simmer')add('test','Yoghurt splits if it boils. Stir it in off the heat.');
 if(id==='mayo'){if(dish.heat==='simmer'||d==='stirfry')add('no','Mayonnaise breaks into oil when it’s simmered.');else if(d==='marinade')add('test','A thin coat browns well, because it’s oil and egg.');else if(['glaze','meatglaze'].includes(d))add('test','It’s mostly oil and egg, so it browns, but it gives no sweetness or stickiness.')}
 if(f==='fishy'&&['glaze','meatglaze','mash','creamy','dip','roasties'].includes(d))add(id==='anchovy'&&d!=='glaze'?'test':'no',id==='anchovy'&&d!=='glaze'?'One anchovy, mashed to nothing, can work. More will taste of fish.':'There’s nowhere for the fishy smell to go.');
 if(['glaze','meatglaze'].includes(d)&&WETS.includes(id))add('test','It’s thin, so it won’t cling. Boil it down until syrupy first.');
 if(['glaze','meatglaze'].includes(d)&&['stockCube','gravyGranules','curryPowder','cornflour','flour'].includes(id))add(id==='curryPowder'?'test':'no',id==='curryPowder'?'Mix it into melted butter first, or it tastes dusty.':'It goes gritty or gluey in a dry oven.');
 if(['peanut','tahini','hummus'].includes(id)&&['glaze','meatglaze','gravy','creamy','mash','eggs'].includes(d))add(id==='tahini'&&d==='glaze'?'test':'no',id==='tahini'&&d==='glaze'?'It scorches in the oven. Loosen with lemon, and drizzle it on afterwards.':'It turns thick and pasty, and coats everything.');
 if(id==='marmite'&&['dressing','dip','creamy'].includes(d))add('test','Very strong and very salty. A tiny scrape, fully mixed in.');
 if(id==='sesame'&&!['stirfry','dressing','marinade','dip','soup'].includes(d))add('test','It takes over everything. A few drops at the very end, or not at all.');
 if(['curryPowder','cumin','garam','rasEl','turmeric','chilliPowder'].includes(id)&&dish.heat==='cold')add('test','Ground spice tastes dusty when raw. Warm it in a little oil first.');
 if(id==='pesto'&&['gravy','curry','stirfry','meatglaze'].includes(d))add('no','The basil and cheese clash, and it goes oily when it’s cooked hard.');
 if(id==='mintSauce'&&['glaze','meatglaze'].includes(d)&&main.id!=='lamb')add('test','It’s mostly vinegar, so it won’t go sticky.');
 if(id==='beer'&&['dressing','dip','eggs','mash'].includes(d))add('no','It’s bitter and thin when it isn’t cooked down.');
 if(id==='coconut'&&['gravy','glaze','meatglaze','mash'].includes(d))add('test','The coconut flavour stays. Only do it if you want that.');
 if(main.id==='ham'&&(j.sa||0)>=2)add('no','Ham is already very salty. This pushes it too far.');
 if(id==='hotSauce'&&miss&&!((WING[miss]||{j:{}}).j.ho))add('test','It’s mostly heat. Use a few drops.');if(id==='brandy')add('test','It’s strong, and it needs a minute of simmering. Keep it away from a flame.');
 return out}
function wingTiming(id,dish){const w=WING[id];if(!w)return '';const j=w.j,h=dish.heat;
 if(id==='cornflour'||id==='flour')return h==='simmer'?'Mix it with cold water first, then stir it in.':'';
 if(id==='egg')return '';
 if(h==='dry'&&(WETS.includes(id)))return 'Boil it down until syrupy before it goes on.';
 if(h==='dry'&&((j.sw||0)>=2||w.fam==='allium'))return 'Put it on for the last 10 minutes. Its sugar and garlic burn in a hot oven.'.replace(' and garlic',id==='sriracha'?' and garlic':'').replace('sugar and',w.fam==='allium'?'':'sugar and').replace('Its  garlic burn','It burns').replace('Its sugar burn ','Its sugar burns ').replace('Its sugar',w.fam==='allium'?'It':'Its sugar').replace('It burn in','It burns in');
 if(h==='simmer'&&w.fam==='dairy'&&id!=='butter')return 'Stir it in at the end, off a hard boil.';
 if(['herb','mint'].includes(w.fam))return h==='cold'?'':'Add it at the very end, so it stays fresh.';
 if(w.fam==='wood')return h==='cold'?'Chop it very finely. It’s tough when raw.':'Add it early. It needs time to soften.';
 if(['curry','earthy','xmas','smoke'].includes(w.fam)&&['ar'].some(k=>(j[k]||0)>=2)&&!(j.sw||j.fa)&&h!=='cold'&&h!=='dry')return 'Warm it in the fat for 30 seconds before anything wet goes in.';
 if(['citrus','sharp'].includes(w.fam)&&h!=='cold')return 'Add it at the end. Heat dulls it.';
 if((j.um||0)>=3||w.loud>=4)return 'Add it a few drops at a time, tasting as you go.';return ''}
const startAmount=id=>{const w=WING[id];if(!w)return '';return({1:'Start with 1–2 tbsp for four people.',2:'Start with 2 tsp for four people.',3:'Start with ½–1 tsp for four people.',4:'Start with a few drops or a pinch.'})[w.loud]};
function addedAllergens(miss,have){const h=new Set([...(WING[miss]?WING[miss].al:[]),...allergensOf(miss)]);return[...new Set(have.flatMap(x=>[...(WING[x]?WING[x].al:[]),...allergensOf(x)]))].filter(a=>!h.has(a))}
const wdiet=id=>WING[id]&&!F[id]?WING[id].diet:F[id]?food(id).diet:'v';
/* Judge a set of stand-ins. lv: go, test, meh (harmless but no help), no */
function judge(q){const dish=dishOf(q.dish),main=mainOf(q.main),miss=q.miss||null,have=(q.have||[]).filter(x=>x!==miss);if(!have.length)return null;
 const R0={dish,main,miss,have,why:[],fix:[],when:[],start:[],bad:[]},done=(lv,x)=>({...R0,...x,lv,al:addedAllergens(miss,have),meat:miss&&wdiet(miss)!=='m'&&have.some(h=>wdiet(h)==='m')?'m':miss&&wdiet(miss)==='v'&&have.some(h=>wdiet(h)==='g')?'g':''});
 if(dish.id==='bake')return judgeBake(R0,done);
 const mg=miss&&bulkOf(miss);
 if(mg&&!WING[miss]){const outs=have.map(h=>{const g=bulkOf(h);if(!g)return['no',`${cap1(wname(h))} is a seasoning. It can’t replace ${wname(miss)}, which is the body of the dish.`];if(g===mg){const s=(SWAPS[miss]||[]).find(x=>x.id===h);return['go',`Both are ${g}, so they cook in about the same time.${s?' '+s.note:' Cut them to a similar size.'}`]}const n=BULK_NEAR[mg+'|'+g]||BULK_NEAR[g+'|'+mg];return n?['test',n]:['no',`${cap1(wname(miss))} is ${mg}, and ${wname(h)} is ${g}. That’s a different dish, so pick a recipe for what you have.`]});
  const ord=['no','test','go'],lv=outs.map(o=>o[0]).sort((a,b)=>ord.indexOf(a)-ord.indexOf(b))[0];const poultry=have.some(h=>/^chick|turkey|^pork|Mince|^mince/.test(h));return done(lv,{job:`${cap1(wname(miss))} is the body of the dish. What matters most is how long it takes to cook.`,why:outs.map(o=>o[1]),when:poultry?['Cook it to 75°C in the middle.']:[]})}
 const known=have.filter(h=>WING[h]),solid=have.filter(h=>!WING[h]);
 if(!known.length)return done('no',{job:miss?`${cap1(wname(miss))} is there for flavour.`:'',why:solid.map(h=>`${cap1(wname(h))} is a main ingredient, not a seasoning. It won’t replace ${miss?wname(miss):'a flavour'}.`)});
 const M=miss&&WING[miss]?WING[miss]:null,J=M?M.j:dish.need,wt={};Object.keys(J).forEach(k=>wt[k]=J[k]*(dish.need[k]?1:.3));
 const lev=k=>{const v=known.map(h=>WING[h].j[k]||0).sort((a,b)=>b-a);let x=v[0]+.35*v.slice(1).reduce((a,b)=>a+b,0);x+=.5*((main.base[k]||0)+((dish.base||{})[k]||0));return x};
 let cov=0,tot=0;const short=[];Object.keys(J).forEach(k=>{let c;if(k==='ar'&&M){c=Math.max(...known.map(h=>{const w=WING[h];return(w.j.ar||0)>=1?Math.max(kin(w.fam,M.fam),main.loves.includes(w.fam)?.55:.2):0}))}else c=Math.min(1,lev(k)/J[k]);tot+=wt[k];cov+=wt[k]*c;if(c<.55&&(dish.need[k]||J[k]>=2))short.push(k)});cov=tot?cov/tot:.6;
 let score=M?cov:.6,caps=[];const over={},brings={};
 known.forEach(h=>{const w=WING[h];if(main.loves.includes(w.fam)||main.loves.includes(h))score+=.1/known.length;wingRules(h,dish,main,miss).forEach(r=>{caps.push({...r,h});});
  ['sw','so','sa','bi','um','ho'].forEach(k=>{const v=w.j[k]||0,lim=dish.max[k]===undefined?2:dish.max[k],base=k==='sw'?0:(main.base[k]||0)*.5,m=M?M.j[k]||0:0;const ex=v+base-lim;if(ex>0&&v>m){const small=w.loud>=3&&(k==='sa'||k==='um')&&(M?(M.j.sa||M.j.um):(dish.need.um||dish.need.sa));over[k]=Math.max(over[k]||0,ex);score-=ex*(small?.05:.15);if(ex>=2&&!small)caps.push({cap:main.loves.includes(w.fam)?'test':'no',h,msg:`${cap1(wname(h))} brings far more ${JOB[k]} than this dish can carry.`})}});
  const e=Object.entries(w.j).sort((a,b)=>b[1]-a[1]),top=[...new Set([...e.filter(x=>x[1]>=2).slice(0,2),...e.filter(([k,v])=>J[k]>=2).slice(0,2)].map(([k,v])=>(v===1?'a little ':'')+JOB[k]))].slice(0,3);brings[h]=top.length?top:Object.keys(w.j).slice(0,1).map(k=>JOB[k])});
 if(miss)known.forEach(h=>{const s=(SWAPS[miss]||[]).find(x=>x.id===h);if(s){score=Math.max(score,s.q>=.7?.72:.5);R0.note=s.note}});
 const no=caps.filter(c=>c.cap==='no'),test=caps.filter(c=>c.cap==='test');
 const wm=Math.max(...Object.values(wt)),helps=known.some(h=>Object.keys(J).some(k=>(WING[h].j[k]||0)>=1&&wt[k]>=.6*wm)),loved=known.filter(h=>main.loves.includes(WING[h].fam)||main.loves.includes(h)),ov=Math.max(0,...Object.values(over));
 let lv;if(no.length)lv='no';else if(ov>=1.5&&score<.3&&!loved.length)lv='no';else if(score<.42)lv=helps&&score>=.25?'test':'meh';else if(test.length||score<.6||(ov>=1&&!loved.length&&!(M&&(M.j.sa||M.j.um))))lv='test';else lv='go';
 if(lv==='meh'&&miss)R0.meh=loved.length?`${cap1(listOf(loved.map(wname)))} can taste good with ${main.name.toLowerCase()}, but won’t do ${wname(miss)}’s job. Use it as well, not instead.`:`It won’t do ${wname(miss)}’s job. A little won’t ruin anything, but you’d be better leaving it out.`;
 const job=miss?`${cap1(wname(miss))}’s job here is ${listOf(Object.entries(J).sort((a,b)=>wt[b[0]]-wt[a[0]]).filter(([k])=>wt[k]>=.8).slice(0,3).map(([k])=>JOB[k]))||'a background flavour'}.`:`This dish wants ${listOf(Object.keys(dish.need).slice(0,3).map(k=>JOB[k]))}.`;
 const why=known.map(h=>`${cap1(wname(h))} brings ${listOf(brings[h])}.`);const give=M?Object.keys(main.base).filter(k=>J[k]>=2):[];if(give.length&&lv!=='no')why.push(`${main.name} already ${/s$/.test(main.name)?'bring':'brings'} some ${listOf(give.map(k=>JOB[k]))}.`);
 const bad=[...new Set([...no,...test].map(c=>c.msg))].slice(0,3);if(!no.length)Object.keys(over).forEach(k=>{if(bad.length<3)bad.push(`Watch the ${JOB[k]}: ${FIX_OVER[k]}.`)});if(R0.note&&lv!=='no'&&bad.length<3&&!bad.includes(R0.note))bad.push(R0.note);
 const fix=lv==='no'||!M?[]:short.filter(k=>FIX_NEED[k]&&!known.some(h=>(WING[h].j[k]||0)>=2)).slice(0,2);const fx=fix.includes('sw')&&fix.includes('st')?['It’s short on sweetness and stickiness. Add a pinch of sugar, then give it a few more minutes in the heat.']:fix.map(k=>`It’s short on ${JOB[k]}. Add ${FIX_NEED[k]}.`);
 const culprit=no.length&&known.length>1?no[0].h:null;
 return done(lv,{job,why,bad,fix:lv==='meh'?[]:fx,score,when:lv==='no'?[]:known.map(h=>{const t=wingTiming(h,dish);return t?`${cap1(wname(h))}: ${t}`:''}).filter(Boolean),start:lv==='no'||lv==='meh'?[]:known.filter(h=>WING[h].loud>=2).map(h=>`${cap1(wname(h))}: ${startAmount(h)}`),culprit})}
function judgeBake(R0,done){const{miss,have}=R0;const rules=BAKE[miss];
 if(rules){const outs=have.map(h=>rules[1][h]||['stop',`${cap1(wname(h))} doesn’t do that. ${cap1(wname(miss))} ${rules[0]}.`]);const ord=['stop','test','go'],w=outs.map(o=>o[0]).sort((a,b)=>ord.indexOf(a)-ord.indexOf(b))[0];
  return done(w==='stop'?'no':w,{job:`In baking, ${wname(miss)} ${rules[0]}.`,why:outs.map((o,i)=>(o[0]==='stop'?'':cap1(wname(have[i]))+': ')+o[1]),fix:w==='stop'&&Object.keys(rules[1]).filter(k=>rules[1][k][0]!=='stop').length?[`What does work: ${listOf(Object.keys(rules[1]).filter(k=>rules[1][k][0]!=='stop').slice(0,3).map(wname))}.`]:[]})}
 const sweetOk=['sweet','fruit','xmas','pudding','choc','coffee','nut','citrus','warm','booze','dairy'];const bads=have.filter(h=>!WING[h]||!sweetOk.includes(WING[h].fam));
 return done(bads.length?'no':'test',{job:miss?`In baking, ${wname(miss)} is mostly there for flavour.`:'Baking is chemistry. Change the flavouring, not the structure.',why:bads.length?bads.map(h=>`${cap1(wname(h))} is savoury, and it can’t come out once it’s baked.`):have.map(h=>`${cap1(wname(h))} is fine as a flavouring, in small amounts. Don’t use it to replace flour, fat, sugar, eggs or the raising agent.`)})}
/* Everything else in the cupboard, sorted for this dish */
function wingBoard(q){const out={go:[],test:[],meh:[],no:[]},dish=dishOf(q.dish),ids=dish.id==='bake'?[...new Set([...(BAKE[q.miss]?Object.keys(BAKE[q.miss][1]):[]),'yog','oil','cornflour','orange','cinnamon','jam','vinegar','soy','mayo','water'])].filter(x=>WING[x]||F[x]):[...new Set([...(SWAPS[q.miss]||[]).map(s=>s.id),...(bulkOf(q.miss)&&!WING[q.miss]?Object.values(BULK).flatMap(a=>a.slice(0,3)).concat(BULK[bulkOf(q.miss)]):BOARD)])];
 ids.filter(x=>x!==q.miss&&x!=='water').forEach(id=>{const v=judge({...q,have:[id]});if(!v)return;const reason=v.lv==='no'?(v.bad&&v.bad[0])||v.why[0]:v.lv==='meh'?v.meh||v.why[0]:(v.bad&&v.bad[0])||v.why[0];out[v.lv].push({id,score:v.score||0,reason})});
 Object.values(out).forEach(a=>a.sort((x,y)=>y.score-x.score));return out}
/* Guess the dish type and main ingredient from a recipe, for the link on recipe pages */
function wingFrom(r){const t=(r.title+' '+r.course).toLowerCase(),has=k=>r.ing.some(i=>k.includes(i[0]));let d='stew';
 if(['Baking'].includes(r.course)||(r.course==='Sweet'&&has(['flour','selfRaising','bakingPowder','puff','pieCrust','oats'])))d='bake';else if(r.course==='Sweet')d='pud';else if(/soup|broth|ramen|pho/.test(t))d='soup';else if(/curry|dal|masala|tikka|korma|bhaji|paneer/.test(t))d='curry';else if(/stir|noodle|fried rice|chow|pad /.test(t))d='stirfry';else if(/carbonara|alfredo|cheese sauce|\bmac\b|creamy|gratin|dauphinoise|béchamel/.test(t))d='creamy';else if(has(['pasta','wholewheat','macaroni','orzo','gnocchi','lasagneSheets']))d='pasta';else if(/mash|purée/.test(t))d='mash';else if(/salad|slaw|vinaigrette|dressing/.test(t))d='dressing';else if(/egg|omelette|scrambl|frittata|shakshuka/.test(t))d='eggs';else if(/roast potato|roasties/.test(t))d='roasties';else if(/hummus|dip|mayo|sandwich|wrap|toast/.test(t))d='dip';else if(/glaze|roast|charred|baked/.test(t)&&diet(r)!=='m')d='glaze';else if(/glaze|sticky/.test(t))d='meatglaze';else if(/gravy|pan sauce/.test(t))d='gravy';else if(r.course==='Sides')d='glaze';
 const map=[['ham',['ham','gammon']],['poultry',['chickThigh','chickThighSkinless','chickBreast','chickenWhole','chickMince','turkeyMince','wings','turkeyCrown']],['beef',['rump','ribeye','mince20','mince5','stewBeef']],['lamb',['lamb','lambDiced','lambMince']],['duck',['duck']],['pork',['porkMince','porkBelly','porkLoin','porkShoulder','sausage','ribs']],['prawns',['prawns']],['fish',['salmon','cod','smokedHaddock','mackerel','tuna','sardines']],['carrots',['carrot']],['parsnips',['parsnip']],['sprouts',['sprouts','hispi','kale','whiteCabbage','redCabbage','springGreens']],['squash',['squash','sweetPotato']],['tofu',['tofu','chickpeas','lentils','brownLentils','cannellini','butterBeans','blackBeans','kidneyBeans','paneer','halloumi']],['starch',['pasta','rice','noodles','riceNoodles','risottoRice','udon','ramen','orzo','gnocchi','macaroni']],['potatoes',['potato','potatoNew']],['mushrooms',['mushrooms']],['veg',['broccoli','tender','cauli','greenBeans','aubergine','courgette']],['eggsM',['egg']],['fruit',['apple','pear','strawberries','blueberries','banana']],['chocM',['darkChoc','cocoa','cream']]];
 const g=new Map(rowsOf(r).map(x=>[x.id,x.g]));let best='other',bw=0;map.forEach(([m,ids])=>{const w=Math.max(0,...ids.map(i=>g.get(i)||0))*(['ham'].includes(m)?3:1)*(['poultry','beef','lamb','duck','pork','prawns','fish','ham'].includes(m)?1.8:1);if(w>bw){bw=w;best=m}});if(d==='stew'&&!r.steps.some(s=>['low','medlow'].includes(s[0])&&s[1]>=20&&!/\{(?:rice|lentils)\}/.test(s[2])))d=['poultry','beef','lamb','duck','pork','prawns','fish','ham','tofu'].includes(best)?'marinade':best==='starch'?'stirfry':'glaze';return{dish:d,main:best}}

/* ALLERGENS: the UK's 14, minus lupin, which no recipe here uses. Errs towards flagging: it includes foods that often contain them. */
const ALLERGENS={nuts:'Tree nuts',peanuts:'Peanuts',milk:'Milk',egg:'Egg',gluten:'Gluten',fish:'Fish',crustaceans:'Prawns and crab',molluscs:'Mussels and oysters',sesame:'Sesame',soya:'Soya',mustard:'Mustard',celery:'Celery',sulphites:'Sulphites'};
const AL_FOODS={
 nuts:'almonds walnuts darkChoc',
 peanuts:'peanuts peanut pb2 chilliCrisp',
 milk:'halloumi halloumiLight butter cream creme yog yogFull milk milkSemi parm hardCheese feta paneer gruyere cheddar mascarpone pecorinoCheese mozzarella goats buttermilk bun darkChoc puff pieCrust leftoverPasta leftoverPotato leftoverGreens gnocchi meringue sausage chickSausage chorizo',
 egg:'egg eggWhite mayo lasagneSheets noodles ramen fingers meringue gnocchi bun leftoverPasta',
 gluten:'flour selfRaising strongFlour wholemeal pasta wholewheat noodles macaroni lasagneSheets oatCream udon ramen orzo gnocchi couscous sourdough ciabatta flatbread whiteBread wraps tortillas baguette bun panko filo puff pieCrust fingers oats soy hoisin miso marmite worcs stockChicken stockVeg stockBeef sausage chickSausage gochujang oysterSauce blackBeanSauce beanPaste bbq mustardYellow leftoverPasta leftoverMeat jerk bakingPowder',
 fish:'salmon cod smokedHaddock mackerel tuna sardines anchovy fishSauce worcs curryPaste greenPaste kimchi',
 crustaceans:'prawns curryPaste greenPaste kimchi fishSauce',
 molluscs:'mussels oysterSauce',
 sesame:'seeds sesame tahini hoisin bun gochujang chilliCrisp',
 soya:'tofu silkenTofu soy miso hoisin gochujang edamame oysterSauce blackBeanSauce beanPaste chilliCrisp darkChoc whiteBread bun wraps ramen sausage chickSausage mayo tuna',
 mustard:'dijon mustardYellow mustardSeed mayo curryPowder bbq gherkin jerk sausage',
 celery:'celery celeriac stockChicken stockVeg stockBeef marmite ketchup sausage rasEl',
 sulphites:'marmalade jam wine redWine apricot sultanas sausage chickSausage chorizo gherkin prawns vinegar bacon pancetta ham dijon leftoverMeat'
};
const alOf={};for(const k in AL_FOODS)AL_FOODS[k].split(' ').forEach(id=>(alOf[id]=alOf[id]||new Set()).add(k));
const allergensOf=id=>[...(alOf[id]||[])];
const recipeAllergens=r=>[...new Set(r.ing.flatMap(i=>allergensOf(i[0])))];
const LEFTOVERS=['leftoverPasta','leftoverPotato','leftoverGreens','leftoverMeat'];
const safeFor=(r,avoid)=>!r.mine&&!r.partial&&!avoid.some(a=>recipeAllergens(r).includes(a));

/* PARTY PLANNER: a menu every guest can eat, within time and money */
const partyDefaults=()=>({n:6,veg:1,vegan:0,meat:true,avoid:[],mins:180,budget:60,style:'dinner',seed:1});
const XMAS_IDS={main:['turkey-crown-herb-butter','marmalade-ham','roast-chicken','marcella-lemon-chicken','buttermilk-roast-chicken','duck-render','pot-roast','slow-roast-salmon','spatchcock-chicken','mushroom-lentil-wellington','stuffed-squash','whole-cauli','tomato-tart','lentil-shepherds-pie','spanakopita','mushroom-risotto','three-bean-chilli'],side:['bicarb-roasties','sriracha-butter-carrots','roast-roots','braised-red-cabbage','sprouts-chilli','delia-cauliflower-cheese','silky-mash','hispi-glaze','ina-parmesan-broccoli','smashed-potatoes'],pud:['baked-apples','apple-crumble','eton-mess','chocolate-mousse','tiramisu','poached-pears','orange-cinnamon-salad','lemon-posset','rice-pudding','coconut-rice-pudding']};
const PARTY_STAPLES=['bicarb-roasties','perfect-rice'];
const hasMeat=r=>r.ing.some(i=>(hasProp(i[0],'meat')||hasProp(i[0],'fish'))&&!['bacon','pancetta'].includes(i[0]));
const scaleOk=(r,n)=>n<=r.base*(r.ctx==='SOLO'?(['Sides','Light'].includes(r.course)?3:2):3);
function partyPool(o){const ok=r=>(r.ctx!=='STAPLE'||PARTY_STAPLES.includes(r.id))&&safeFor(r,o.avoid)&&!r.ing.some(i=>LEFTOVERS.includes(i[0]))&&S.ratings[r.id]!==-1&&totalOf(r)<=o.mins+(['Sweet'].includes(r.course)?1440:0)&&totalOf(r)<=1500;const L=R.filter(ok);
 const X=o.style==='xmas',g=(k,f)=>{const a=L.filter(f);if(!X)return a;const b=a.filter(r=>XMAS_IDS[k].includes(r.id));return b.length?b:a};return{main:g('main',r=>r.course==='Main'&&(o.style!=='buffet'||r.ctx==='FEAST')),side:g('side',r=>(r.course==='Sides'&&!r.extra&&!['stick-blender-mayo','crispy-wings'].includes(r.id))||(r.course==='Light'&&/salad|slaw/i.test(r.title))),pud:g('pud',r=>r.course==='Sweet'&&!r.extra)}}
function partyNeeds(o){const vg=Math.min(o.vegan,o.n),v=Math.min(o.veg,o.n-vg),m=o.n-vg-v;return{vg,v,m}}
function partyMenus(o,k=3){const P=partyPool(o),{vg,v,m}=partyNeeds(o),nonMeat=v+vg,lvl=r=>({v:2,g:1,m:0})[diet(r)],needLv=vg?2:v?1:0,rnd=mulberry(o.seed*7919+o.n);
 const fits=(r,l)=>lvl(r)>=l,menus=[],used=new Set();
 const base=r=>recAffinity(r)*1.2+(r.ctx==='SOLO'?-.7:.6)+(r.course==='Main'&&nutrition(r,'std').p>=22?.3:0)+(o.style==='xmas'&&r.course==='Main'&&XMAS_IDS.main.includes(r.id)?1.6-.13*XMAS_IDS.main.indexOf(r.id):0)+inSeason(r).length*.15+(handsOn(r)>50?-.4:0)+rnd()*.9;
 for(let i=0;i<k;i++){const pick=(L,sc,n=1)=>L.filter(r=>!used.has(r.id)).map(r=>({r,s:sc(r)})).sort((a,b)=>b.s-a.s).slice(0,n).map(x=>x.r);
  const dishes=[];let lead=null;
  if(m&&o.meat){lead=pick(P.main.filter(r=>hasMeat(r)&&scaleOk(r,m)),base)[0];if(lead)dishes.push({r:lead,n:m,for:nonMeat?'Meat eaters':'Everyone'})}
  if(!lead){lead=pick(P.main.filter(r=>fits(r,needLv)&&scaleOk(r,o.n)),base)[0];if(lead)dishes.push({r:lead,n:o.n,for:'Everyone'})}
  else if(nonMeat){const c=lead.cuisine,vm=pick(P.main.filter(r=>fits(r,needLv)&&scaleOk(r,nonMeat)),r=>base(r)+(r.cuisine===c?1.5:0))[0];if(vm)dishes.push({r:vm,n:Math.min(nonMeat+1,o.n),for:vg&&v?'Vegetarians and vegans':vg?'Vegans':'Vegetarians'});else{dishes.length=0;lead=P.main.filter(r=>fits(r,needLv)&&scaleOk(r,o.n)&&!used.has(r.id)).sort((a,b)=>base(b)-base(a))[0];if(lead)dishes.push({r:lead,n:o.n,for:'Everyone'})}}
  if(!lead)break;
  const c=lead.cuisine,heroes=new Set(dishes.flatMap(d=>d.r.hero)),sides=[];for(let q=0;q<(o.n>=5?2:1);q++){const s=P.side.filter(r=>!used.has(r.id)&&!sides.includes(r)&&fits(r,needLv)&&scaleOk(r,o.n)).map(r=>({r,s:base(r)+(r.cuisine===c?1.6:0)-(r.hero.some(h=>heroes.has(h))?1.4:0)-(handsOn(r)>30?.5:0)})).sort((a,b)=>b.s-a.s)[0];if(s){sides.push(s.r);s.r.hero.forEach(h=>heroes.add(h))}}
  sides.forEach(r=>dishes.push({r,n:o.n,for:'Everyone'}));
  const pd=pick(P.pud.filter(r=>fits(r,needLv)&&scaleOk(r,o.n)),r=>base(r)-(handsOn(r)>40?.4:0))[0];if(pd)dishes.push({r:pd,n:o.n,for:'Everyone'});
  dishes.forEach(d=>used.add(d.r.id));const M={dishes};menus.push(partySum(M,o))}
 /* bring cost and hands-on time inside the limits by swapping the worst dish */
 return menus.map(M=>partyTrim(M,o,P,needLv,used))}
function partySum(M,o){const cost=M.dishes.reduce((a,d)=>a+nutrition(d.r,'std').gbp*d.n,0),hands=M.dishes.reduce((a,d)=>a+handsOn(d.r),0);return{...M,cost,hands}}
function partyTrim(M,o,P,needLv,used){const lim=Math.max(60,o.mins);for(let t=0;t<8;t++){const overC=M.cost>o.budget,overT=M.hands>lim;if(!overC&&!overT)break;let best=null;M.dishes.forEach((d,i)=>{const c=d.r.course,meat=diet(d.r)==='m',pool=c==='Main'?P.main.filter(r=>meat&&d.for!=='Everyone'||meat&&hasMeat(d.r)?hasMeat(r):({v:2,g:1,m:0})[diet(r)]>=needLv):(c==='Sweet'?P.pud:P.side).filter(r=>({v:2,g:1,m:0})[diet(r)]>=needLv);pool.forEach(r=>{if(used.has(r.id)||!scaleOk(r,d.n))return;const dc=(nutrition(d.r,'std').gbp-nutrition(r,'std').gbp)*d.n,dt=handsOn(d.r)-handsOn(r),g=(overC?dc/o.budget:Math.min(0,dc/o.budget))+(overT?dt/lim:Math.min(0,dt/lim));if(g>.02&&(!best||g>best.g))best={g,i,r}})});if(!best)break;used.delete(M.dishes[best.i].r.id);used.add(best.r.id);M.dishes[best.i]={...M.dishes[best.i],r:best.r};M=partySum(M,o)}return M}

/* WHAT SHALL I COOK? Three different answers: safest, newest, and one that teaches you something */
function tonight(o){const seen=allCooks(),have=haveSet(),ok=R.filter(r=>['Main','Light','Breakfast'].includes(r.course)&&r.ctx!=='STAPLE'&&!r.ing.some(i=>LEFTOVERS.includes(i[0]))&&S.ratings[r.id]!==-1&&totalOf(r)<=o.mins&&handsOn(r)<=(o.hands||999)&&nutrition(r,'std').gbp<=o.gbp&&(o.diet==='ALL'||(o.diet==='V'&&diet(r)==='v')||(o.diet==='G'&&diet(r)!=='m'))&&!S.avoid.some(a=>recipeAllergens(r).includes(a))&&(!o.feel||tagsOf(r).has(o.feel)||(o.feel==='quick'&&totalOf(r)<=25)));
 if(!ok.length)return[];const skip=new Set(S.nope),L=ok.filter(r=>!skip.has(r.id)),pool=L.length>=3?L:ok,rk=new Map(pool.map(r=>[r.id,cookRank(r,have)])),day=Math.floor(Date.now()/DAY_MS),rnd=mulberry(day),jit=new Map(pool.map(r=>[r.id,rnd()]));
 const st=S.picks.length?r=>rk.get(r.id).score*3+matchInfo(r).has.length*.5:r=>rk.get(r.id).cov+recAffinity(r)*.6;const out=[],take=(lab,f,sc)=>{const x=pool.filter(r=>!out.some(y=>y.r===r)&&f(r)).map(r=>[r,sc(r)+jit.get(r.id)*.35+(lunchDue()&&reheats(r)?.3:0)-(out.length?Math.max(...out.map(y=>similarity(y.r,r))):0)*.8]).sort((a,b)=>b[1]-a[1])[0];if(x)out.push({lab,r:x[0],m:rk.get(x[0].id)})};
 const sk=nextSkills(6).flatMap(x=>x.rs.map(r=>[r.id,x.sk.name])),skm=new Map(sk);
 take(S.picks.length?'Best match for what you have':'Easiest to make now',()=>true,r=>st(r)+(isLazy(r)?.3:0));
 take('Something new',r=>!seen[r.id],r=>st(r)*.6+(isCool(r)?.3:0)+inSeason(r).length*.15);
 take('Learn a skill',r=>skm.has(r.id),r=>st(r)*.5);if(out.length<3)take('Another idea',()=>true,st);
 out.forEach(x=>{if(x.lab==='Learn a skill')x.skill=skm.get(x.r.id)});return out}
const DARES=[['Finish a dish with acid','Before you serve tonight, add a squeeze of lemon or a few drops of vinegar to one spoonful. Taste the difference.'],['Use up the oldest jar','Find the oldest jar in your fridge door. Check a swap with it in Wing it, and use a spoonful this week.'],['Cook one thing with no recipe','Pick one veg, one fat and one sharp thing. Roast, dress, eat.'],['Leave it alone','Next time you fry something, don’t touch it for 3 minutes. Look at the colour.'],['Salt early','Salt your chicken or steak the morning before. That’s the whole challenge.'],['Swap one thing on purpose','Take a recipe you know, and change one ingredient. Log what happened in Wing it.'],['Make a sauce from the pan','After frying meat or mushrooms, add a splash of water and a knob of butter. Scrape and pour.'],['Cook for someone','Make one dish for one other person. It doesn’t have to be fancy.'],['Taste raw, then cooked','Taste a piece of onion or tomato raw, at 5 minutes and at 20 minutes.'],['Try a new cuisine','Pick a cuisine you’ve never cooked from in Recipes. Choose the quickest dish.'],['Add a crunch','Put something crunchy on something soft: toasted nuts, crumbs, crisps or raw onion.'],['Freeze a portion','Cook one extra portion, and give your future self a night off.']];
const dareNow=()=>DARES[Math.floor(Date.now()/DAY_MS/7)%DARES.length];
