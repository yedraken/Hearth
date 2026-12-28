/* HOW LONG IT REALLY TAKES. Step times only cover the cooking, so this adds what recipes leave out:
   getting things out, chopping, heating the oven or a pan of water, coming back to a simmer, and dishing up.
   Speeds are for a home cook who isn't rushing. */
const CUT_MIN={onion:2.5,redOnion:2,shallot:1.2,garlic:.6,pepper:2,carrot:1.5,leek:2.5,celery:.6,springOnion:.4,chilli:1,lemongrass:1,lemon:1,lime:.8,orange:1.5,avocado:1,cucumber:1.5,courgette:1.5,aubergine:2,cauliflower:3,broccoli:2.5,squash:9,celeriac:6,hispi:3,cabbage:4,redCabbage:5,savoy:4,fennel:2,lettuce:1,banana:.5,apple:1.5,pear:1.5,mango:3,corn:1,beetroot:2,parsnip:1.5,cauli:3,pakChoi:1,whiteCabbage:4,plantain:1.5,scotch:1};
const CUT_G={potato:1.1,sweetPotato:1.1,potatoNew:.3,mushrooms:.9,chestnutMush:.9,tomato:.6,spinach:.4,kale:1.4,springGreens:1.4,greenBeans:1,sprouts:1.6,radish:1,swede:1.4,okra:1,peas:0,sweetcorn:0,blueberries:.2,raspberries:.1,strawberries:.8,ginger:9,salad:.3,rocket:.1,tender:.4,asparagus:.5,edamame:0,beansprouts:.1,mangetout:.4,leftoverPotato:.3,leftoverGreens:.2,blackberries:.1,curryLeaves:0};
const CUT_CHEESE={cheddar:1.4,gruyere:1.4,parm:3,hardCheese:3,mozzarella:.6,halloumi:.6,paneer:.6,feta:.4,darkChoc:1.5};
const CUT_RE=/\b(?:chop|slice|dice|grate|peel|trim|shred|cut|crush|halve|quarter|mince|zest|tear|strip|core|finely|pound|blend)/i;
const CUT_MEAT=/^(?:chick(?!peas|Stock)|beef|lamb|pork|rump|ribeye|sirloin|fillet|duck|turkey|bavette|flank|brisket|shin|venison)/;
function cutMins(r,ing,k){const[id,q0,u,prep]=ing,fd=food(id),q=q0*k,g=grams(fd,q,u);if(/skin(?:s)? on|whole|unpeeled|\btin\b/.test(prep||'')&&!CUT_G[id])return id==='garlic'?.5:0;
 const fine=/matchstick|very fine|very thin|paper thin|shaved|brunoise|julienne/.test(prep||'')?1.6:1;
 if(fd.each&&CUT_MIN[id]!==undefined&&u!=='g'){const n=Math.pow(Math.max(q,.5),.85)*CUT_MIN[id];return (id==='garlic'?Math.min(n,6):n)*fine}
 if(CUT_MIN[id]!==undefined){const each=fd.each?fd.each[1]:150;return Math.pow(Math.max(g/each,.5),.85)*CUT_MIN[id]*fine}
 if(CUT_G[id]!==undefined)return Math.pow(g/100,.9)*CUT_G[id]*fine;
 if(CUT_CHEESE[id]!==undefined)return Math.pow(g/100,.8)*CUT_CHEESE[id];
 if(typeof hasProp==='function'&&hasProp(id,'softHerb'))return .8;
 if(CUT_MEAT.test(id)&&!/[mM]ince/.test(id))return /slic|dice|strip|cube|chunk|2cm|3cm/.test(prep||'')?2+g/160:/Diced/.test(id)?1:1.5;
 return fd.aisle==='veg'?1.5*fine:0}
const PASSIVE=(h,m)=>h==='oven'&&m>=12||h==='air'&&m>=7||(h==='low'||h==='medlow')&&m>=15||h==='none'&&m>=20;
/* Minutes a step needs on top of what it says: cold stock or rice has to come up to a simmer first */
/* Is this food used in this step? Imported recipes keep their own words, so they carry a list instead. */
const inStep=(r,s,x)=>s[2].includes('{'+x[0])||!!(r.uses&&(r.uses[r.steps.indexOf(s)]||[]).includes(r.ing.indexOf(x)));
function lagOf(r,s,k){const[h,m,t]=s;if(h==='none'||h==='off'||h==='oven'||h==='air'||/\bbring\b/i.test(t)||m>=60)return 0;if(/\{(?:rice|riceBasmati|brownRice)\}/.test(t)&&/simmer/i.test(t))return 4;
 let ml=0;for(const x of r.ing)if(/^stock/.test(x[0])&&inStep(r,s,x)&&x[2]==='ml')ml+=x[1]*k;const w=t.match(/([\d.]+) ?(ml|litres?) (?:of )?(?:cold )?water/i);if(w)ml+=+w[1]*(w[2]==='ml'?1:1000);return ml>=500?Math.min(12,Math.round(ml/300*hobK())):0}
const WATER_RE=/boiling (?:salted )?water|salted (?:boiling )?water|Boil \{(?:pasta|noodles|potato|potatoNew|egg|penne|spaghetti|udon)|simmering water|water to (?:a|the) (?:bare |gentle )?(?:boil|simmer)/i;
function timing(r,k=1){const key=r.id+'|'+k;if(!r.mine&&timing.c[key])return timing.c[key];
 let end=0,start=0,passive=0;const done=new Set(),rows=[];let water=null,cut=0;const cuts=[];
 r.steps.forEach((s,i)=>{const[h,m,t,par]=s;let lag=lagOf(r,s,k),mm=h==='air'?m*airK()*airGoes(r,k):m;
  /* chopping named inside this step, against the minutes it allows */
  const here=r.ing.filter(x=>!done.has(x)&&inStep(r,s,x)),est=x=>cutMins(r,x,k);
  if(h==='none'&&CUT_RE.test(t)&&m<20){const need=here.reduce((a,x)=>a+est(x),0);here.forEach(x=>done.add(x));if(need+1>m){mm=Math.round(need+1)}}
  else here.forEach(x=>{done.add(x);const c=est(x);if(!c)return;if(passive>=c+2){passive-=c;return}cut+=c;if(c>=.5)cuts.push([x,c])});
  /* par 2 follows the last side job, while the long one carries on */
  if(!par)start=end;const gap=!par&&i&&h!=='none'&&!PASSIVE(h,m)?1:0,row={start:par===2?rows[i-1].start+rows[i-1].run:start+(par?0:gap),m,run:mm+lag};
  if(water===null&&WATER_RE.test(t)&&!/kettle|from the kettle|boiling water over/i.test(t))water=row.start;
  end=Math.max(end,row.start+row.run);if(PASSIVE(h,m)&&!par)passive+=m*.7;rows.push(row)});
 r.ing.forEach(x=>{if(!done.has(x)){const c=cutMins(r,x,k);cut+=c;if(c>=.5)cuts.push([x,c])}});
 const n=r.ing.length,hands=2+n*.35+cut,first=rows.findIndex((x,i)=>r.steps[i][0]==='oven'),maxT=Math.max(0,...r.steps.flatMap(s=>[...s[2].matchAll(/\{oven:(\d+)/g)].map(x=>+x[1])));
 const ovenNeed=first>=0?(maxT>=215?20:maxT>=170?15:12)*preK()-rows[first].start:0,waterNeed=water!==null?Math.max(5,10*hobK())-water:0;
 const ready=Math.round(Math.max(hands,ovenNeed,waterNeed)),plate=['Main','Light','Breakfast'].includes(r.course)?2:0;
 rows.forEach(x=>x.start+=ready);const v={rows,ready,hands:Math.round(hands),cook:end,plate,sum:ready+end+plate,oven:ovenNeed>0?maxT:0,water:waterNeed>0,wait:Math.max(0,ready-Math.round(hands)),need:Math.max(0,ovenNeed,waterNeed),cuts:cuts.sort((a,b)=>b[1]-a[1])};
 if(!r.mine)timing.c[key]=v;return v}
timing.c={};
const roundTime=m=>m<=12?Math.round(m):m<120?Math.ceil(m/5)*5:m<1440?Math.ceil(m/15)*15:Math.round(m);
/* Steps whose minutes were too short: shaping lots of small things, and browning in batches */
const SLOW_STEPS={'black-bean-enchiladas':{5:12},albondigas:{2:18,3:14},falafel:{4:10},souvlaki:{3:8},'leek-ham-gratin':{5:7},'turkey-meatballs':{2:18,3:12},'sausage-rolls':{3:12},'beef-stew-dumplings':{6:8},'glazed-meatloaf':{4:5},'choc-chip-cookies':{5:8},'easy-flatbreads':{4:12},'cinnamon-rolls':{3:15},'mushroom-lentil-wellington':{5:14},'sausage-stuffing':{5:12},'pigs-in-blankets':{1:20},'beef-wellington':{3:14,5:15},'fresh-tagliatelle':{5:12},'potato-gnocchi':{5:22,6:10},'maki-rolls':{5:22},'chicken-satay':{4:14},khachapuri:{3:15},'swedish-meatballs':{2:9,3:22},syrniki:{2:7},brigadeiros:{3:20},turon:{1:16},'anzac-biscuits':{3:8},alfajores:{4:14},'pao-de-queijo':{3:9},carnitas:{3:12,4:14},'pork-gyoza':{3:32},pierogi:{5:42},'vegetable-samosas':{4:35},'summer-rolls':{4:14,5:15},'spinach-ricotta-ravioli':{4:35},'beef-empanadas':{1:8,5:32},'cabbage-rolls':{4:9,5:22},'mince-pies':{4:20,5:7},'chicken-schnitzel':{5:9},'katsu-curry':{5:14},'cottage-pie':{2:14},'chili-con-carne':{2:14},'ragu-bianco':{3:11},'sweet-sour-chicken':{4:13},'triple-cooked-chips':{4:18,6:14},'rogan-josh':{1:14},'bunny-chow':{1:14},kasespatzle:{3:11},'pea-mint-soup':{1:8},'bubble-squeak-hash':{1:8},picadillo:{3:9},chakalaka:{1:9},'caldo-verde':{2:9},'shiro-wat':{1:10},'black-pepper-tofu':{3:8},gyudon:{2:9},menemen:{1:7}};
R.forEach(r=>{const f=SLOW_STEPS[r.id];if(f)for(const n in f)if(f[n]&&r.steps[n-1])r.steps[n-1]=Object.assign([...r.steps[n-1]],{1:f[n]})});
/* Jobs that fit inside a long one, such as a stir-fry while the rice cooks. The steps used to be added up one after another. */
const WHILE={'tomato-egg':[3,4,5]};
R.forEach(r=>{const l=WHILE[r.id];if(l)l.forEach(n=>{r.steps[n-1]=[...r.steps[n-1].slice(0,3),2]})});
/* Rests that help, but that you can skip. The time says what you have to do. The step says what's worth it if you can. */
const OPTIONAL={'creamy-scrambled-eggs':{1:[1,'Beat {egg} with ½ tsp salt, until no streaks show. Leave for 15 minutes if you can. They stay softer.']},'perfect-rice':{2:[1,'Drain well. If you have time, soak it for 15 minutes first. The grains cook more evenly, and don’t break.']},'crispy-persian-rice':{1:[3,'Rinse {rice} until the water runs clear. Soak in cold salted water for 15 minutes, if you have time.']}};
R.forEach(r=>{const o=OPTIONAL[r.id];if(o)for(const n in o){const s=r.steps[n-1];(r.opt=r.opt||{})[n-1]=s[1]-o[n][0];r.steps[n-1]=[s[0],o[n][0],o[n][1],s[3]]}});
/* Things you have to start well before, which no step mentions: [extra minutes, what to do] */
const AHEAD={'ackee-saltfish':[600,'Soak the salt cod overnight.'],'bacalhau-a-bras':[30,'Soak salt cod for 24–48 hours, or salt fresh cod for 30 minutes.'],'garlic-rice-egg':[0,'You need rice that’s already cooked and cold.'],'ginger-chicken-congee':[60,'Freeze the rinsed rice for an hour.'],'buttermilk-roast-chicken':[720,'Put the chicken in its buttermilk the day before.'],'vanilla-ice-cream':[0,'If your machine’s bowl needs freezing, do it the day before.'],'country-sourdough':[240,'Feed your starter 4–8 hours before.']};
const aheadMins=r=>(AHEAD[r.id]||[0])[0];
/* "Chop 1 onion, 2 carrots" and the rest of the get-ready list */
function readyHTML(r,t,start){const pt=S.chain?chainPart(r.id):null,sk=pt&&pt.day?pt.day.skip:[],names=t.cuts.filter(([x])=>!sk.includes(x[0])).slice(0,5).map(([x])=>x[5]?lc1(x[5].name):lc1(fname(food(x[0])).replace(/\s*\(.*?\)/g,''))),b=readyBits(r,t);b.push(fadeOf(r)==='mem'&&!keepAmounts(r)?'Get everything out. Can you remember what needs chopping?':names.length?`Get everything out. Weigh it, and prepare the ${listOf([...new Set(names)])}.`:'Get everything out, and weigh it.');
 return `<li class="step ready"><div class="when"><span class="no">✓</span><span class="clock">${start}</span></div><div><div class="meta"><span class="par">Get ready, about ${t.ready} min</span></div><p class="txt">${esc(b.join(' '))}</p></div></li>`}
