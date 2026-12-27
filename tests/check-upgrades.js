/* End-to-end functional & UI checks for all Hearth upgrades:
   allergy enforcement, safeFor own recipes, persisted portions, theme/units/currency,
   upgraded shop list, manual week editing, tags/collections, tools & converter,
   live All at once voice commands, PWA assets, and 360px/390px/1280px layout checks. */
const fs=require('fs'),path=require('path');

module.exports=async function({b,url,fail,shots}){
 const bad=x=>fail.push('upgrades: '+x);
 const eq=(a,e,m)=>{if(JSON.stringify(a)!==JSON.stringify(e))bad(`${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(e)}`)};

 /* 1. PWA manifest, icon, service worker, and HTML links */
 {const docs=path.join(__dirname,'../docs'),dist=path.join(__dirname,'../dist');
  for(const f of ['manifest.json','icon.svg','sw.js','index.html'])if(!fs.existsSync(path.join(docs,f)))bad('missing docs/'+f);
  try{const mf=JSON.parse(fs.readFileSync(path.join(docs,'manifest.json'),'utf8'));
   if(mf.name!=='Hearth'||mf.display!=='standalone'||!mf.icons||!mf.icons.length)bad('bad manifest.json');
  }catch(e){bad('manifest parse: '+e.message)}
  const svg=fs.readFileSync(path.join(docs,'icon.svg'),'utf8');if(!/<svg\b/.test(svg)||!/#C93A08/.test(svg))bad('bad icon.svg');
  const sw=fs.readFileSync(path.join(docs,'sw.js'),'utf8');if(!/caches\.open/.test(sw)||!/fetch/.test(sw))bad('bad sw.js');
  const idx=fs.readFileSync(path.join(docs,'index.html'),'utf8');if(!/manifest\.json/.test(idx)||!/icon\.svg/.test(idx))bad('docs/index.html missing PWA links');
  const cl=fs.readFileSync(path.join(dist,'hearth.html'),'utf8');if(/manifest\.json/.test(cl))bad('dist/hearth.html should stay self-contained');
 }

 /* Helper to open a clean page at a viewport */
 const open=async(w,h,m)=>{
  const c=await b.newContext({viewport:{width:w,height:h},hasTouch:m,isMobile:m});
  const p=await c.newPage();
  p.on('pageerror',e=>bad(`pageerror(${w}): `+e.message));
  await p.route(/^https?:/,r=>r.abort());
  await p.goto(url);
  await p.waitForSelector('#view h1, #view h2');
  return p;
 };
 const checkUI=async(p,tag,shotName,full=false)=>{
  await p.waitForTimeout(120);
  const [ov,undef]=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,/undefined|NaN/.test(document.body.innerText)]);
  if(ov>1)bad(`${tag} scrolls sideways by ${ov}px`);
  if(undef)bad(`${tag} contains undefined/NaN`);
  if(shots&&shotName)await p.screenshot({path:path.join(shots,shotName),fullPage:full});
 };

 /* 2. Core functional + desktop UI tests (1280x860) */
 {const p=await open(1280,860,false);
  /* safeFor bug fix: own recipes allowed when no allergies, excluded when allergies set */
  const ownRes=await p.evaluate(()=>{
   MY.docs['my-up-test']={title:'Mum’s ginger chicken',cuisine:'British',course:'Main',serves:2,sum:'Quick weeknight pan.',ings:'300g chicken thighs\n1 onion\n150g rice',steps:'Fry the chicken and onion for 10 minutes.\nServe with rice.',kit:'',ctx:'WEEK',at:5};
   refreshMine();
   const r=R.find(x=>x.id==='my-up-test');
   S.avoid=[];S.stock={};stockAdd('chickThighSkinless',600);
   const noAvoid={safe:safeFor(r,[]),plan:planCandidates(planDefaults()).some(x=>x.id==='my-up-test'),party:partyPool({style:'dinner',n:4,veg:0,vegan:0,meat:true,avoid:[],mins:120,budget:60,seed:1}).main.some(x=>x.id==='my-up-test'),use:useUp(30).some(x=>x.r.id==='my-up-test')};
   const withAvoid={safe:safeFor(r,['milk']),plan:(S.avoid=['milk'],planCandidates(planDefaults()).some(x=>x.id==='my-up-test'))};
   S.avoid=[];S.stock={};
   return{noAvoid,withAvoid};
  });
  if(!ownRes.noAvoid.safe||!ownRes.noAvoid.plan||!ownRes.noAvoid.party)bad('own recipe blocked without allergies: '+JSON.stringify(ownRes.noAvoid));
  if(ownRes.withAvoid.safe||ownRes.withAvoid.plan)bad('own recipe leaked with allergy: '+JSON.stringify(ownRes.withAvoid));

  /* Allergy enforcement across Recipes, Recipe page, and My week */
  await p.evaluate(()=>{eSave('avoid',['milk']);go('recipes')});
  await checkUI(p,'wide-recipes-avoid','wide-upg-recipes-avoid.png');
  const avText=await p.innerText('.avoid-bar');
  if(!/Leaving out dishes with milk/i.test(avText))bad('missing allergy strip on Recipes: '+avText);
  const leakedMilk=await p.evaluate(()=>filtered().some(r=>!safeFor(r,['milk'])));
  if(leakedMilk)bad('filtered() leaked milk recipe');
  await p.click('[data-a=showavoid]');
  await p.waitForTimeout(80);
  if(!await p.evaluate(()=>filtered().some(r=>r.id==='lasagne')))bad('Show them anyway did not reveal lasagne');
  await p.click('[data-a=showavoid]');

  /* Direct recipe view shows allergy warning banner + tags editor */
  await p.evaluate(()=>go('r-lasagne'));
  const warnTxt=await p.innerText('#view');
  if(!/Contains milk/i.test(warnTxt))bad('direct recipe missing allergy warning');
  await p.click('[data-a=tagopen]');
  await p.click('[data-a=tagpick][data-v="Weeknight"]');
  await p.fill('#tagIn','Sunday special');
  await p.click('[data-a=tagadd]');
  await checkUI(p,'wide-recipe-avoid-tags','wide-upg-recipe-tags.png');

  /* Persisted S.serves across reload */
  await p.evaluate(()=>{eSave('avoid',[]);go('r-carbonara')});
  const sv0=await p.evaluate(()=>S.serves['carbonara']||R.find(r=>r.id==='carbonara').base);
  await p.click('[data-a=serves][data-d="1"]');
  await p.click('[data-a=serves][data-d="1"]');
  await p.reload();await p.waitForSelector('#view h1, #view h2');
  const afterReload=await p.evaluate(()=>({sv:S.serves['carbonara'],tags:S.tags['lasagne']}));
  eq(afterReload.sv,sv0+2,'persisted serves');
  if(!afterReload.tags||!afterReload.tags.includes('Sunday special')||!afterReload.tags.includes('Weeknight'))bad('persisted tags: '+JSON.stringify(afterReload.tags));

  /* Tag filtering on Recipes & Collections in My kitchen */
  await p.evaluate(()=>go('journal'));
  if(!/Sunday special/.test(await p.innerText('#view')))bad('Collections missing in My kitchen');
  await p.click('[data-a=taggo][data-v="Sunday special"]');
  await p.waitForTimeout(100);
  const tagCards=await p.locator('.card').count();
  eq(tagCards,1,'tag filter count');
  await p.evaluate(()=>{S.tagFilter='';go('r-lasagne')});
  await p.click('[data-a=tagopen]');
  await p.click('[data-a=tagdel][data-v="Sunday special"]');
  if(await p.evaluate(()=>recipeTags('lasagne').includes('Sunday special')))bad('tag not removed');

  /* Theme, US units, and Region currency via Tools sheet */
  await p.click('[data-a=sheet][data-v=tools]');
  await checkUI(p,'wide-tools-timer','wide-upg-tools-timer.png');
  await p.click('[data-a=tmpre][data-v="300"]');
  await p.fill('#tmL','Soft eggs');await p.fill('#tmM','4');await p.fill('#tmS','30');
  await p.click('[data-a=tmgo]');
  if(await p.evaluate(()=>S.timers.length!==2||S.timers[1].label!=='Soft eggs'))bad('standalone timers wrong: '+await p.evaluate(()=>JSON.stringify(S.timers.map(t=>t.label))));
  await p.click('[data-a=tooltab][data-v=convert]');
  await checkUI(p,'wide-tools-convert','wide-upg-tools-convert.png');
  const cvOut=await p.innerText('#cvOut'),ovOut=await p.innerText('#ovOut'),tinOut=await p.innerText('#tinOut');
  if(!/120\s*g/.test(cvOut))bad('flour cup converter: '+cvOut);
  if(!/180°C/.test(ovOut)||!/200°C/.test(ovOut)||!/390°F/.test(ovOut)||!/Gas 6/.test(ovOut))bad('oven converter: '+ovOut);
  if(!/1\.27×/.test(tinOut)||!/127%/.test(tinOut))bad('tin converter: '+tinOut);
  await p.selectOption('[data-tin=s2]','rect');
  await p.fill('#tnA2','20');await p.fill('#tnB2','30');
  if(!/1\.91×/.test(await p.innerText('#tinOut')))bad('rect tin converter: '+await p.innerText('#tinOut'));

  /* Display & units tab: Dark theme + US units + US/EU currency */
  await p.click('[data-a=tooltab][data-v=prefs]');
  await p.click('[data-a=settheme][data-v=dark]');
  await checkUI(p,'wide-tools-prefs-dark','wide-upg-tools-dark.png');
  const darkCheck=await p.evaluate(()=>({attr:document.documentElement.dataset.theme,bg:getComputedStyle(document.body).backgroundColor}));
  if(darkCheck.attr!=='dark'||darkCheck.bg!=='rgb(19, 23, 20)')bad('dark theme not applied: '+JSON.stringify(darkCheck));
  await p.click('[data-a=setunits][data-v=us]');
  await p.click('[data-a=setreg][data-v=US]');
  await p.click('.sheet [data-a=close]');
  await p.evaluate(()=>go('r-lasagne'));
  await checkUI(p,'wide-dark-recipe-us','wide-upg-dark-recipe.png');
  const usRec=await p.innerText('#view');
  if(!/\$/.test(usRec)||!/°F/.test(usRec)||!/\b(?:oz|lb|cup)/.test(usRec))bad('US units/currency missing on recipe');
  await p.evaluate(()=>{S.region='EU';render(1)});
  if(!/€/.test(await p.innerText('#view')))bad('EU currency missing');
  await p.reload();await p.waitForSelector('#view h1, #view h2');
  if(await p.evaluate(()=>document.documentElement.dataset.theme)!=='dark'||await p.evaluate(()=>S.units)!=='us')bad('theme/units did not persist');
  await p.evaluate(()=>{eSave('theme','auto');eSave('units','metric');S.region='UK';store.set('region','UK');applyTheme();S.timers=[];keepTimers();renderDock();render(1)});

  /* Upgraded Shop list: freeform extras, hide stocked, skip/unskip, share text */
  await p.evaluate(()=>{S.shop=['carbonara'];S.shopExtra=[];S.shopSkip=[];S.shopHideStock=false;S.stock={};stockAdd('egg',600);store.set('shop',S.shop);S.sheet='shop';renderOverlays()});
  await p.fill('#shopAddIn','Kitchen roll');
  await p.click('[data-a=shopadd]');
  await p.fill('#shopAddIn','Oat milk');
  await p.press('#shopAddIn','Enter');
  await checkUI(p,'wide-shop-list','wide-upg-shop.png');
  const shopTxt0=await p.innerText('.sheet');
  if(!/Kitchen roll/.test(shopTxt0)||!/Oat milk/.test(shopTxt0))bad('shop extras missing');
  if(await p.evaluate(()=>!shopListText().includes('EXTRAS')||!shopListText().includes('Kitchen roll')))bad('shopListText missing extras');
  await p.click('[data-a=shophide]');
  if(await p.evaluate(()=>Object.values(shopData()).flat().some(x=>x.key==='egg')))bad('shopHideStock did not hide stocked egg');
  await p.click('[data-a=shophide]');
  const firstSkip=await p.locator('.sheet [data-a=shopskip]').first().getAttribute('data-k');
  await p.locator('.sheet [data-a=shopskip]').first().click();
  if(await p.evaluate(k=>Object.values(shopData()).flat().some(x=>x.key===k),firstSkip))bad('shopSkip did not hide item');
  await p.click('[data-a=shopunskip]');
  if(await p.evaluate(k=>!Object.values(shopData()).flat().some(x=>x.key===k),firstSkip))bad('shopunskip did not restore item');
  await p.reload();await p.waitForSelector('#view h1, #view h2');
  if(await p.evaluate(()=>S.shopExtra.length)!==2)bad('shopExtra did not persist');
  await p.evaluate(()=>{S.sheet='shop';renderOverlays()});
  await p.click('[data-a=clearshop]');
  if(await p.evaluate(()=>S.shop.length||S.shopExtra.length||S.shopSkip.length))bad('shopclear left items');
  await p.evaluate(()=>{S.sheet=null;S.stock={};renderOverlays()});

  /* Manual editing in My week + allergy compliance + Share week */
  await p.evaluate(()=>{eSave('avoid',['milk']);S.ptab='week';go('plan')});
  await p.click('[data-a=psolve]');
  await p.waitForSelector('.pday');
  if(await p.evaluate(()=>S.plan.days.some(d=>d.id&&!safeFor(R.find(r=>r.id===d.id),['milk']))))bad('My week planned a milk dish while milk avoided');
  await p.evaluate(()=>{eSave('avoid',[])});
  await p.click('[data-a=ppickopen][data-v="0"]');
  await p.fill('#pPickQ','carbonara');
  await p.click('[data-a=ppickset][data-k="0"][data-id="carbonara"]');
  if(await p.evaluate(()=>S.plan.days[0].id)!=='carbonara')bad('manual week pick failed');
  await p.click('[data-a=pmove][data-k="0"][data-v="1"]');
  if(await p.evaluate(()=>S.plan.days[1].id)!=='carbonara')bad('week swap days failed');
  const cnt0=await p.evaluate(()=>planSummary(S.plan.days,S.plan.opt).seq.length);
  await p.click('[data-a=poff][data-v="2"]');
  const cnt1=await p.evaluate(()=>planSummary(S.plan.days,S.plan.opt).seq.length);
  if(cnt1!==cnt0-1||await p.evaluate(()=>!S.plan.days[2].off))bad('off-night failed');
  await p.click('[data-a=pdone][data-v="1"]');
  if(await p.evaluate(()=>!S.plan.days[1].done||!(S.cooked.carbonara&&S.cooked.carbonara.length)))bad('mark day cooked failed');
  await checkUI(p,'wide-week-edited','wide-upg-week.png',true);
  await p.click('[data-a=pshop]');
  if(await p.evaluate(()=>S.shop.includes(undefined)||S.serves.carbonara!==S.plan.opt.people))bad('pshop failed after off-night');

  /* Backup round-trip of all new persisted fields */
  const bkOk=await p.evaluate(async()=>{
   S.serves={carbonara:5};S.shopExtra=[{id:'x1',text:'Tin foil',done:false}];S.tags={carbonara:['Quick']};S.theme='dark';S.units='us';
   const raw=await backupMake();
   S.serves={};S.shopExtra=[];S.tags={};S.theme='auto';S.units='metric';
   await backupApply(backupRead(raw),'all');
   return S.serves.carbonara===5&&S.shopExtra.length===1&&S.shopExtra[0].text==='Tin foil'&&S.tags.carbonara[0]==='Quick'&&S.theme==='dark'&&S.units==='us';
  });
  if(!bkOk)bad('backup round-trip lost new fields');

  await p.context().close();
 }

 /* 3. Mobile 360x700 & 390x844 UI + All at once Voice Commands */
 for(const [label,w,h] of [['small',360,700],['phone',390,844]]){
  const p=await open(w,h,true);
  /* Open More sheet -> Tools & settings -> check all 3 tabs at mobile width */
  await p.click('[data-a=sheet][data-v=more]');
  await checkUI(p,`${label}-more-sheet`,label==='small'?'small-upg-more.png':'');
  await p.click('.sheet [data-a=sheet][data-v=tools]');
  await checkUI(p,`${label}-tools-timer`,label==='small'?'small-upg-tools-timer.png':'');
  await p.click('[data-a=tooltab][data-v=convert]');
  await checkUI(p,`${label}-tools-convert`,label==='small'?'small-upg-tools-convert.png':'');
  await p.click('[data-a=tooltab][data-v=prefs]');
  await checkUI(p,`${label}-tools-prefs`);
  await p.click('.sheet [data-a=close]');

  /* Mobile My week with picker open & off-night */
  await p.evaluate(()=>{S.ptab='week';go('plan')});
  await p.click('[data-a=psolve]');
  await p.click('[data-a=poff][data-v="1"]');
  await p.click('[data-a=ppickopen][data-v="0"]');
  await checkUI(p,`${label}-week-picker`,label==='small'?'small-upg-week.png':'',true);

  /* Live All at once voice commands (hands-free) */
  await p.evaluate(()=>{
   window.said=[];window.ears=null;
   window.AndroidBridge={speak:t=>{said.push(t);setTimeout(()=>__voice('spoken',''),5)},quiet(){},listen:v=>{window.ears=v},timerSet(){},timerCancel(){},timerRings:()=>true,timersStopped:()=>'[]',keepScreen(){}};
   S.dinner=['m-pasta','m-peas'];S.ptab='dinner';go('plan');
  });
  await p.click('[data-a=livestart][data-v=now]');
  await p.waitForSelector('#cook .live');
  await p.click('#cook [data-a=hfon]');
  await p.waitForTimeout(80);
  if(await p.evaluate(()=>!HF.on||!S.live.say||window.ears!==true||!said.length))bad(`${label} live hfon failed`);
  await checkUI(p,`${label}-live-hf`,label==='phone'?'phone-upg-live-hf.png':'small-upg-live-hf.png');
  const say=async t=>{await p.evaluate(t=>__voice('heard',t),t);await p.waitForTimeout(60);return p.evaluate(()=>said[said.length-1])};
  const eatAns=await say('when do we eat');
  if(!/eat at \d\d:\d\d/i.test(eatAns))bad(`${label} live eatTime: `+eatAns);
  const t0=await p.evaluate(()=>S.live.target);
  const lateAns=await say('five more minutes');
  const t1=await p.evaluate(()=>S.live.target);
  if(t1-t0<240000||!/five minutes later/i.test(lateAns))bad(`${label} live late5: `+lateAns);
  const undoAns=await say('undo');
  const t2=await p.evaluate(()=>S.live.target);
  if(Math.abs(t2-t0)>1000||!/Undone/i.test(undoAns))bad(`${label} live undo: `+undoAns);
  const startAns=await say('start');
  if(await p.evaluate(()=>!Object.keys(S.live.t).length))bad(`${label} live start did nothing: `+startAns);
  const more2Ans=await say('two more minutes');
  if(!/two minutes/i.test(more2Ans))bad(`${label} live more2: `+more2Ans);
  const nextAns=await say('what is next');
  if(!/Next at|Nothing else/i.test(nextAns))bad(`${label} live next: `+nextAns);
  await say('stop listening');
  if(await p.evaluate(()=>HF.on||window.ears!==false))bad(`${label} live stop listening left mic on`);
  await p.evaluate(()=>liveEnd());

  await p.context().close();
 }
};
