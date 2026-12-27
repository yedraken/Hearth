/* TOOLS: standalone timer, kitchen converter, display & unit settings, recipe tags, and household sharing. */
const curOf=()=>S.region==='US'?['$',1.27]:S.region==='EU'?['€',1.17]:['£',1];
const money=(gbp,dec=2)=>{const[sym,k]=curOf();return sym+(gbp*k).toFixed(dec)};
const useF=()=>S.region==='US'||S.units==='us';
/* Metric -> US display when S.units==='us' */
function usAmt(q,u){if(S.units!=='us'||!(q>0))return null;
 if(u==='g'){if(q>=454){const oz=Math.round(q/28.3495),lb=Math.floor(oz/16),r=oz%16;return r?`${lb} lb ${r} oz`:`${lb} lb`}if(q>=14)return qtyText(Math.round(q/28.3495*4)/4)+' oz';return null}
 if(u==='ml'){if(q>=55){const cups=q/240;if(cups>=.22){const r=Math.round(cups*4)/4||.25;return qtyText(r)+(r>1?' cups':' cup')}return qtyText(Math.round(q/29.5735*2)/2)+' fl oz'}if(q>=15)return qtyText(Math.round(q/15*2)/2)+' tbsp';return null}
 return null}

function applyTheme(){const t=S.theme||'auto',el=document.documentElement;if(t==='light'||t==='dark')el.dataset.theme=t;else delete el.dataset.theme;
 const m=document.querySelector('meta[name="theme-color"]');if(m){const dark=t==='dark'||(t==='auto'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme:dark)').matches);m.content=dark?'#131714':'#FBF9F5'}}

/* TAGS & COLLECTIONS */
const TAG_SUG=['Weeknight','Batch cook','Freezer','Kids love','Guests','To try','Favourites'];
const recipeTags=id=>(S.tags&&S.tags[id])||[];
function allTags(){const c={};Object.entries(S.tags||{}).forEach(([id,list])=>{if(!R.some(r=>r.id===id))return;(list||[]).forEach(t=>{c[t]=(c[t]||0)+1})});return Object.entries(c).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
function tagAdd(id,raw){const t=String(raw||'').trim().replace(/[<>"]/g,'').replace(/\s+/g,' ').slice(0,30);if(!t)return;const cur=recipeTags(id);if(cur.some(x=>x.toLowerCase()===t.toLowerCase()))return;if(cur.length>=10){toast('Ten tags per recipe is the limit.');return}eSave('tags',{...S.tags,[id]:[...cur,t]})}
function tagDrop(id,t){const next=recipeTags(id).filter(x=>x!==t),all={...S.tags};if(next.length)all[id]=next;else delete all[id];eSave('tags',all)}
function tagBarHTML(id){const ts=recipeTags(id),open=S.tagEd===id;
 return `<div class="r-tags">${ts.map(t=>`<button class="chip sm on" data-a="taggo" data-v="${esc(t)}" title="See all ${esc(t)}">${esc(t)}</button>`).join('')}<button class="chip sm" data-a="tagopen" data-id="${esc(id)}" aria-expanded="${open}">${open?'Done tagging':ts.length?'Edit tags':'+ Tag'}</button></div>`+(open?`<div class="panel tag-ed"><div class="chips">${ts.map(t=>`<button class="chip sm on" data-a="tagdel" data-id="${esc(id)}" data-v="${esc(t)}" aria-label="Remove tag ${esc(t)}">${esc(t)} ✕</button>`).join('')}${[...new Set([...allTags().map(x=>x[0]),...TAG_SUG])].filter(t=>!ts.some(x=>x.toLowerCase()===t.toLowerCase())).slice(0,12).map(t=>`<button class="chip sm" data-a="tagpick" data-id="${esc(id)}" data-v="${esc(t)}">+ ${esc(t)}</button>`).join('')}</div><div class="shop-add"><input class="search" id="tagIn" maxlength="30" placeholder="New tag, e.g. Sunday lunch" value="${esc(S.tagIn||'')}"><button class="btn sm" data-a="tagadd" data-id="${esc(id)}">Add</button></div></div>`:'')}

/* CONVERTER DATA */
const CONV_ING=[
 ['water','Water, milk or stock',1.0],
 ['flour','Plain or bread flour',0.5],
 ['sugar','Caster or granulated sugar',0.833],
 ['brown','Brown sugar (packed)',0.896],
 ['icing','Icing / powdered sugar',0.5],
 ['butter','Butter',0.946],
 ['oats','Rolled oats',0.375],
 ['rice','Uncooked rice',0.792],
 ['honey','Honey or syrup',1.417],
 ['oil','Cooking oil',0.908]
];
const CONV_U=[
 ['g','g (grams)','w',1],
 ['kg','kg (kilograms)','w',1000],
 ['oz','oz (ounces)','w',28.3495],
 ['lb','lb (pounds)','w',453.592],
 ['ml','ml (millilitres)','v',1],
 ['l','l (litres)','v',1000],
 ['tsp','tsp (5ml)','v',5],
 ['tbsp','tbsp (15ml)','v',15],
 ['cup','US cup (240ml)','v',240],
 ['floz','US fl oz (29.6ml)','v',29.5735],
 ['ptuk','UK pint (568ml)','v',568.261],
 ['ptus','US pint (473ml)','v',473.176]
];
function convCalc(val,from,to,ing){const n=parseFloat(val);if(!(n>=0))return null;const f=CONV_U.find(x=>x[0]===from),t=CONV_U.find(x=>x[0]===to),d=(CONV_ING.find(x=>x[0]===ing)||CONV_ING[0])[2];if(!f||!t)return null;
 let base=n*f[3];if(f[2]!==t[2])base=f[2]==='v'?base*d:base/d;const out=base/t[3];return out>=100?Math.round(out*10)/10:out>=10?Math.round(out*100)/100:Math.round(out*1000)/1000}
function ovenCalc(val,kind){const n=parseFloat(val);if(!isFinite(n))return null;let fan;
 if(kind==='fan')fan=n;else if(kind==='conv')fan=n-20;else if(kind==='f')fan=(n-32)*5/9-20;else{const gm={0.25:90,0.5:100,1:120,2:130,3:140,4:160,5:170,6:180,7:200,8:210,9:220};fan=gm[n]??(100+n*14)}
 const conv=fan+20,f=Math.round((conv*9/5+32)/5)*5,gas={110:'¼',120:'½',130:'1',140:'1',150:'2',160:'3',170:'3',180:'4',190:'5',200:'6',210:'6',220:'7',230:'8',240:'9'}[Math.round(conv/10)*10]||(conv<115?'¼':conv>245?'9+':String(Math.max(1,Math.round((conv-120)/14))));
 const off=ovenOff(Math.round(fan));return{fan:Math.round(fan),conv:Math.round(conv),f,gas,off}}
function tinArea(sh,a,b,u){const k=u==='in'?2.54:1,x=parseFloat(a)*k,y=parseFloat(b)*k;if(!(x>0))return 0;if(sh==='round')return Math.PI*(x/2)*(x/2);if(sh==='sq')return x*x;return y>0?x*y:0}
function tinCalc(t){const a1=tinArea(t.s1,t.a1,t.b1,t.u),a2=tinArea(t.s2,t.a2,t.b2,t.u);if(!a1||!a2)return null;const r=a2/a1;return{r,pct:Math.round(r*100),say:r>1.15?'Deeper or wider tin: keep an eye on it, it may need a few minutes longer if deeper, or less if much shallower.':r<.85?'Smaller tin: the batter will sit deeper, so bake a little longer at 10°C lower and test with a skewer.':'Close in size—bake for about the same time.'}}

/* TOOLS SHEET: Timer, Converter, Display & Units */
const TOOLS_DEF=()=>({tab:'timer',tmM:'10',tmS:'',tmL:'',cvV:'1',cvF:'cup',cvT:'g',cvI:'flour',ovV:'180',ovK:'fan',tn:{u:'cm',s1:'round',a1:'20',b1:'20',s2:'sq',a2:'20',b2:'20'}});
function toolSt(){return S.tools||(S.tools=TOOLS_DEF())}
function toolsSheet(){const T=toolSt(),tab=T.tab||'timer',tabs=`<div class="ltabs" role="tablist">${[['timer','Timer'],['convert','Convert'],['prefs','Display & units']].map(([k,l])=>`<button role="tab" data-a="tooltab" data-v="${k}" aria-selected="${tab===k}">${l}</button>`).join('')}</div>`;
 let body='';
 if(tab==='timer'){
  const presets=[[60,'1 min'],[180,'3 min'],[300,'5 min'],[480,'8 min'],[600,'10 min'],[900,'15 min'],[1200,'20 min'],[1800,'30 min'],[2700,'45 min'],[3600,'1 hour']];
  body=`<div class="stack"><p class="hint">Uses the same alarms as cook mode—on the phone app they ring even when Hearth is closed.</p>
   <div><span class="label">Quick presets</span><div class="chips" style="margin-top:6px">${presets.map(([s,l])=>`<button class="chip" data-a="tmpre" data-v="${s}">${l}</button>`).join('')}</div></div>
   <div class="panel stack tight"><span class="label">Custom timer</span>
    <label><span class="label">Label (optional)</span><input class="search" id="tmL" data-tool="tmL" placeholder="Eggs, tea, resting…" value="${esc(T.tmL)}"></label>
    <div class="conv-row"><label><span>Minutes</span><input class="time-in" id="tmM" type="number" inputmode="numeric" min="0" max="1440" data-tool="tmM" value="${esc(T.tmM)}"></label><label><span>Seconds</span><input class="time-in" id="tmS" type="number" inputmode="numeric" min="0" max="59" data-tool="tmS" value="${esc(T.tmS)}"></label></div>
    <div><button class="btn fire" data-a="tmgo">Start timer</button></div></div>
   ${S.timers.length?`<div><h3 class="h">Running now</h3><div class="stack tight">${S.timers.map(t=>{const left=Math.max(0,Math.ceil((t.end-Date.now())/1000));return `<div class="shop-rec"><span><b>${esc(t.label)}</b> · ${left?`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`:'Done'}</span><button class="link" data-a="untimer" data-id="${t.id}">Stop</button></div>`}).join('')}</div></div>`:''}</div>`;
 }else if(tab==='convert'){
  const cv=convCalc(T.cvV,T.cvF,T.cvT,T.cvI),ov=ovenCalc(T.ovV,T.ovK),tn=tinCalc(T.tn),cross=CONV_U.find(x=>x[0]===T.cvF)[2]!==CONV_U.find(x=>x[0]===T.cvT)[2];
  const selU=(k,v)=>`<select class="wsel" data-tool="${k}">${CONV_U.map(u=>`<option value="${u[0]}" ${u[0]===v?'selected':''}>${u[1]}</option>`).join('')}</select>`;
  const shOpt=(k,v)=>`<select class="wsel" data-tin="${k}">${[['round','Round'],['sq','Square'],['rect','Rectangle']].map(([a,b])=>`<option value="${a}" ${a===v?'selected':''}>${b}</option>`).join('')}</select>`;
  body=`<div class="stack">
   <section class="panel stack tight"><h3 class="h">Weight & volume</h3>
    <div class="conv-grid"><input class="time-in" id="cvV" type="number" inputmode="decimal" step="any" min="0" data-tool="cvV" value="${esc(T.cvV)}" aria-label="Amount">${selU('cvF',T.cvF)}<span class="conv-eq">→</span>${selU('cvT',T.cvT)}</div>
    ${cross?`<label><span class="label">Ingredient (for cups ↔ grams)</span><select class="wsel" data-tool="cvI">${CONV_ING.map(x=>`<option value="${x[0]}" ${x[0]===T.cvI?'selected':''}>${x[1]}</option>`).join('')}</select></label>`:''}
    <div class="note good" id="cvOut">${cvOutHTML(T)}</div></section>
   <section class="panel stack tight"><h3 class="h">Oven temperatures</h3>
    <div class="conv-row"><input class="time-in" id="ovV" type="number" inputmode="decimal" step="any" data-tool="ovV" value="${esc(T.ovV)}" aria-label="Oven temperature"><select class="wsel" data-tool="ovK">${[['fan','°C fan'],['conv','°C conventional'],['f','°F'],['gas','Gas mark']].map(([k,l])=>`<option value="${k}" ${k===T.ovK?'selected':''}>${l}</option>`).join('')}</select></div>
    <div id="ovWrap">${ovOutHTML(T)}</div></section>
   <section class="panel stack tight"><h3 class="h">Cake tin & pan scaler</h3>
    <div class="chips" role="group" aria-label="Tin unit">${[['cm','cm'],['in','inches']].map(([u,l])=>`<button class="chip sm" data-a="tinunit" data-v="${u}" aria-pressed="${T.tn.u===u}">${l}</button>`).join('')}</div>
    <div class="tin-row"><span class="label">Recipe’s tin</span>${shOpt('s1',T.tn.s1)}<input class="time-in" id="tnA1" type="number" inputmode="decimal" min="1" data-tin="a1" value="${esc(T.tn.a1)}" aria-label="Recipe tin size">${T.tn.s1==='rect'?`<input class="time-in" id="tnB1" type="number" inputmode="decimal" min="1" data-tin="b1" value="${esc(T.tn.b1)}" aria-label="Recipe tin width">`:''}</div>
    <div class="tin-row"><span class="label">Your tin</span>${shOpt('s2',T.tn.s2)}<input class="time-in" id="tnA2" type="number" inputmode="decimal" min="1" data-tin="a2" value="${esc(T.tn.a2)}" aria-label="Your tin size">${T.tn.s2==='rect'?`<input class="time-in" id="tnB2" type="number" inputmode="decimal" min="1" data-tin="b2" value="${esc(T.tn.b2)}" aria-label="Your tin width">`:''}</div>
    <div id="tinWrap">${tinOutHTML(T)}</div></section></div>`;
 }else{
  body=`<div class="stack">
   <div><h3 class="h">Appearance</h3><div class="chips" role="group" aria-label="Theme">${[['auto','Auto (device)'],['light','Light'],['dark','Dark']].map(([k,l])=>`<button class="chip" data-a="settheme" data-v="${k}" aria-pressed="${(S.theme||'auto')===k}">${l}</button>`).join('')}</div></div>
   <div><h3 class="h">Measurements</h3><div class="chips" role="group" aria-label="Measurements">${[['metric','Metric (g, ml, °C)'],['us','US (oz, cups, °F)']].map(([k,l])=>`<button class="chip" data-a="setunits" data-v="${k}" aria-pressed="${(S.units||'metric')===k}">${l}</button>`).join('')}</div><p class="hint">Metric is best for accuracy. US mode converts weights, liquids and oven temperatures on the page.</p></div>
   <div><h3 class="h">Shopping in</h3><div class="chips" role="group" aria-label="Region">${[['UK','UK (£)'],['US','US ($)'],['EU','EU (€)'],['ASIA','Asia (£)'],['LATAM','South America (£)']].map(([k,l])=>`<button class="chip" data-a="setreg" data-v="${k}" aria-pressed="${S.region===k}">${l}</button>`).join('')}</div><p class="hint">Changes ingredient names, supermarket swaps and estimated prices.</p></div></div>`;
 }
 return sheet('Tools & settings','Quick timers, conversions and display.',tabs+body,tab==='convert')}
function cvOutHTML(T){const cv=convCalc(T.cvV,T.cvF,T.cvT,T.cvI);return `<b>${cv!==null?`${esc(T.cvV)} ${esc(T.cvF)} ≈ ${cv} ${esc(T.cvT)}`:'Enter an amount above'}</b>`}
function ovOutHTML(T){const ov=ovenCalc(T.ovV,T.ovK);return ov?`<div class="pstats" id="ovOut"><div><b>${ov.fan}°C</b><span>Fan</span></div><div><b>${ov.conv}°C</b><span>Conventional</span></div><div><b>${ov.f}°F</b><span>Fahrenheit</span></div><div><b>Gas ${ov.gas}</b><span>Gas mark</span></div></div>${ov.off?`<p class="hint">For your tested oven, set the dial to <b>${useF()?Math.round(((ov.conv+ov.off)*9/5+32)/5)*5+'°F':(ov.fan+ov.off)+'°C fan'}</b>.</p>`:''}`:''}
function tinOutHTML(T){const tn=tinCalc(T.tn);return tn?`<div class="note good" id="tinOut"><b>Use ${tn.r.toFixed(2)}× the recipe (${tn.pct}%)</b><p style="margin-top:4px">${esc(tn.say)}</p></div>`:''}

/* HOUSEHOLD SHARING: shop list text + weekly plan cookbook sheet */
function shopListText(){const d=shopData(),lines=[];
 Object.keys(AISLES).filter(k=>d[k]).forEach(k=>{lines.push(AISLES[k].toUpperCase()+'\n'+d[k].map(x=>'- '+x.text).join('\n'))});
 if((S.shopExtra||[]).length)lines.push('EXTRAS\n'+S.shopExtra.map(x=>'- '+x.text).join('\n'));
 return lines.join('\n\n')}
async function shareShopList(){const txt=shopListText();if(!txt){toast('Your shop list is empty.');return}
 if(navigator.share&&!window.AndroidBridge){try{await navigator.share({title:'Hearth shop list',text:txt});return}catch(e){if(e.name==='AbortError')return}}
 if(window.AndroidBridge&&window.AndroidBridge.share){const d=shopData(),body=`<h1>Shop list</h1>${Object.keys(AISLES).filter(k=>d[k]).map(k=>`<h2>${esc(AISLES[k])}</h2><ul class="ing">${d[k].map(x=>`<li>${esc(x.text)}</li>`).join('')}</ul>`).join('')}${(S.shopExtra||[]).length?`<h2>Extras</h2><ul class="ing">${S.shopExtra.map(x=>`<li>${esc(x.text)}</li>`).join('')}</ul>`:''}`;window.AndroidBridge.share('hearth-shop-list.html','Shop list',wrapPage('Shop list',body));return}
 try{await navigator.clipboard.writeText(txt);toast('Shop list copied to share')}catch(e){const f=document.getElementById('copyFall');if(f){f.hidden=false;f.value=txt;f.focus();f.select();toast('Select and copy the list below')}}}
async function shareWeek(){const p=S.plan;if(!p||!p.days||!p.days.length)return;const sm=planSummary(p.days,p.opt),rs=p.days.filter(d=>d&&!d.off&&d.id).map(d=>R.find(x=>x.id===d.id)).filter(Boolean);
 const planHtml=`<div class="box"><h2>The week’s plan (${p.opt.people} ${p.opt.people===1?'person':'people'})</h2><ul class="ing">${p.days.map((d,i)=>{if(d.off)return `<li><b>${DAY_NAMES[i]}:</b> ${esc(d.off)}</li>`;const r=R.find(x=>x.id===d.id);return r?`<li><b>${DAY_NAMES[i]}:</b> <a href="#${r.id}">${esc(r.title)}</a>${d.done?' (cooked)':''}</li>`:''}).join('')}</ul><p style="margin-top:8px">Estimated shop: ${money(sm.cost)} · About ${Math.round(sm.kcal)} kcal and ${Math.round(sm.p)}g protein a dinner.</p></div>`;
 const wasShop=S.shop,wasServes={...S.serves};S.shop=rs.map(r=>r.id);rs.forEach(r=>{S.serves[r.id]=p.opt.people});const d=shopData();S.shop=wasShop;S.serves=wasServes;
 const shopHtml=`<div class="box"><h2>Combined shop list</h2>${Object.keys(AISLES).filter(k=>d[k]).map(k=>`<h3>${esc(AISLES[k])}</h3><ul class="ing">${d[k].map(x=>`<li>${esc(x.text)}</li>`).join('')}</ul>`).join('')}</div>`;
 return shareHtml('hearth-week.html','My week’s dinners',await bookHtml('My week’s dinners','The weekly plan, combined shop list and every recipe.',rs.map(r=>[r,p.opt.mode||'std',p.opt.people]),planHtml+shopHtml))}

document.addEventListener('input',e=>{const t=e.target;if(t.id==='tagIn'){S.tagIn=t.value;return}
 if(t.dataset&&t.dataset.tool){const T=toolSt();T[t.dataset.tool]=t.value;if(t.dataset.tool==='cvV'){const n=document.getElementById('cvOut');if(n)n.innerHTML=cvOutHTML(T)}if(t.dataset.tool==='ovV'){const n=document.getElementById('ovWrap');if(n)n.innerHTML=ovOutHTML(T)}}
 if(t.dataset&&t.dataset.tin){const T=toolSt();T.tn={...T.tn,[t.dataset.tin]:t.value};const n=document.getElementById('tinWrap');if(n)n.innerHTML=tinOutHTML(T)}});
document.addEventListener('change',e=>{const t=e.target;if(t.tagName!=='SELECT')return;if(t.dataset&&t.dataset.tool){const T=toolSt();T[t.dataset.tool]=t.value;renderOverlays()}if(t.dataset&&t.dataset.tin){const T=toolSt();T.tn={...T.tn,[t.dataset.tin]:t.value};renderOverlays()}});
document.addEventListener('keydown',e=>{if(e.target.id==='tagIn'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();const id=route().id;if(id){tagAdd(id,e.target.value);S.tagIn='';render(1)}}});
Object.assign(ENGINE_ACTIONS,{
 tooltab:c=>{toolSt().tab=c.v;renderOverlays()},
 tmpre:c=>{addTimer(+c.v,fmtTime(Math.round(+c.v/60)),true);toast('Timer started');renderOverlays()},
 tmgo:()=>{const T=toolSt(),sec=Math.round((parseFloat(T.tmM)||0)*60+(parseFloat(T.tmS)||0));if(!(sec>0)||sec>86400){toast('Enter minutes or seconds first.');return}addTimer(sec,(T.tmL||'').trim()||'Kitchen timer',true);T.tmL='';toast('Timer started');renderOverlays()},
 tinunit:c=>{toolSt().tn={...toolSt().tn,u:c.v};renderOverlays()},
 settheme:c=>{eSave('theme',c.v);applyTheme();renderOverlays();render(1)},
 setunits:c=>{eSave('units',c.v);renderOverlays();render(1)},
 tagopen:c=>{S.tagEd=S.tagEd===c.id?null:c.id;S.tagIn='';render(1)},
 tagpick:c=>{tagAdd(c.id,c.v);render(1)},
 tagadd:c=>{const el=document.getElementById('tagIn');tagAdd(c.id,el?el.value:S.tagIn);S.tagIn='';render(1)},
 tagdel:c=>{tagDrop(c.id,c.v);render(1)},
 taggo:c=>{S.tagFilter=c.v;S.picks=[];S.cuisines=[];S.mood='ALL';S.course='ALL';S.ctx='ALL';S.time='ALL';S.diet='ALL';S.q='';go('recipes')},
 tagfilter:c=>{S.tagFilter=S.tagFilter===c.v?'':c.v;render(1)},
 showavoid:()=>{S.showAvoid=!S.showAvoid;render(1)},
 shopshare:()=>shareShopList(),
 shareweek:()=>shareWeek()
});
