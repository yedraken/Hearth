/* ENGINE DATA: what the algorithms know about ingredients. */
const PROPS={allium:['onion','redOnion','shallot','leek','springOnion'],citrus:['lemon','lime','orange'],sharp:['lemon','lime','orange','vinegar','balsamic','wine','redWine','toms','tomato','yog','yogFull','yogPlant','buttermilk','tamarind','dijon','mustardYellow','kimchi','sumac','creme','gherkin','capers','hotSauce','sriracha','harissa','pineapple','apple','strawberries','goats','feta','mayo','ketchup','bbq','chipotle','worcs','gochujang','miso'],softHerb:['parsley','coriander','basil','mint'],woodyHerb:['rosemary','sage','oregano'],chilliHeat:['chilli','pulBiber','scotch','harissa','gochujang','sriracha','chilliCrisp','jerk','curryPaste','greenPaste','chilliPowder','beanPaste','chipotle','hotSauce'],umami:['soy','miso','fishSauce','parm','hardCheese','pecorinoCheese','anchovy','marmite','worcs','mushrooms','oysterMush','kingOyster','oysterSauce','puree','nooch','kimchi','gochujang','bacon','pancetta','chorizo','ham','olives','capers','hoisin','blackBeanSauce','beanPaste','cheddar','gruyere','stockBeef','toms','tomato','nori','sardines','mackerel','smokedHaddock','tuna'],crunch:['peanuts','almonds','walnuts','seeds','panko','radish','cucumber','apple','lettuce','beansprouts','chilliCrisp','sourdough','baguette','ciabatta','tortillas','gherkin','bacon','pancetta','whiteBread','puff','filo'],sweetness:['sugar','brownSugar','honey','maple','syrup','jam','icing'],meat:['rump','rumpLean','ribeye','duck','duckSkinless','chickThigh','chickThighSkinless','chickBreast','mince20','mince5','porkMince','turkeyMince','porkBelly','porkLoin','porkLoinLean','sausage','chickSausage','chorizo','lamb','lambDiced','lambMince','porkShoulder','stewBeef','chickenWhole','wings','ribs','chickMince','gammon','turkeyCrown','bacon','pancetta','ham','leftoverMeat'],fish:['salmon','cod','prawns','smokedHaddock','mackerel','tuna','sardines','mussels'],freshFish:['salmon','cod','smokedHaddock','mussels'],pulse:['cannellini','butterBeans','chickpeas','dryChickpeas','lentils','brownLentils','blackBeans','kidneyBeans','blackEyed','splitPeas','bakedBeans'],veggieProtein:['tofu','smokedTofu','silkenTofu','halloumi','paneer','egg']};
const propOf={};for(const k in PROPS)for(const id of PROPS[k])(propOf[id]=propOf[id]||new Set()).add(k);
const hasProp=(id,p)=>!!(propOf[id]&&propOf[id].has(p));

/* Cupboard things most kitchens have. People can untick any of these. */
const BASICS=['water','oil','olive','butter','sugar','flour','vinegar','soy','pepperBlack','stockChicken','stockVeg','stockBeef','garlic','onion','puree','dijon','honey','paprika','cumin','curryPowder','oregano','cornflour','bicarb','turmeric','groundCoriander','chilliPowder','cinnamon','bakingPowder'];

/* Swap groups: [foods, quality 0-1, note, savoury only].
   A swap needs similar behaviour in the pan, not only a similar name. */
const SUBS=[
 [['onion','shallot','redOnion','leek'],.85,'Use the same weight, and soften gently.',1],
 [['springOnion','shallot','redOnion'],.65,'Use less if it’s going in raw.',1],
 [['lemon','lime'],.85,'Same amount of juice.',1],
 [['vinegar','lemon','lime'],.65,'Start with less, then taste.',1],
 [['wine','vinegar'],.45,'Use 1 tbsp of vinegar in the same amount of stock.',1],
 [['wine','redWine'],.7,'The sauce will be darker and deeper.',1],
 [['parsley','coriander','basil','mint'],.55,'A different flavour, but the same fresh lift.',1],
 [['cream','creme','oatCream','mascarpone'],.75,'Keep half-fat crème fraîche at a gentle simmer so it doesn’t split.',1],
 [['cream','yogFull','yog'],.5,'Stir it in off the heat. It’s sharper, and splits if it boils.',1],
 [['yog','yogFull','creme'],.8,'Stir in off the heat.',1],
 [['parm','hardCheese','pecorinoCheese'],.9,'Pecorino is saltier, so season after adding.',1],
 [['cheddar','gruyere'],.8,'Both melt well.',1],
 [['feta','goats','halloumi'],.5,'Halloumi needs frying first.',1],
 [['stockChicken','stockVeg'],.85,'Taste, as stocks vary in salt.',1],
 [['stockBeef','stockChicken'],.65,'A lighter flavour.',1],
 [['cannellini','butterBeans','chickpeas','blackBeans','kidneyBeans','blackEyed'],.8,'Any drained tin works.',1],
 [['lentils','brownLentils'],.55,'Red lentils collapse, and tinned ones stay whole. Adjust the time.',1],
 [['pasta','wholewheat','macaroni'],.85,'Check the pack for timing.',1],
 [['noodles','udon','ramen','riceNoodles'],.75,'Cook as the pack says.',1],
 [['potato','potatoNew','sweetPotato'],.65,'Sweet potato cooks faster and browns sooner.',1],
 [['parsnip','carrot','swede','celeriac'],.7,'Cut to the same size.',1],
 [['spinach','kale','springGreens'],.7,'Tougher leaves need a few more minutes.',1],
 [['hispi','whiteCabbage','springGreens'],.75,'Shred or cut into wedges.',1],
 [['tender','broccoli'],.9,'Cut into even pieces.',1],
 [['chickThighSkinless','chickBreast'],.75,'Breast dries out faster. Cook to 75°C and stop.',1],
 [['mince20','mince5','lambMince'],.75,'Leaner mince may need a little oil.',1],
 [['porkMince','chickMince','turkeyMince'],.7,'Cook through, to at least 75°C.',1],
 [['salmon','cod'],.7,'White fish is leaner and cooks faster.',1],
 [['pancetta','bacon','chorizo'],.75,'Fry in a dry pan first.',1],
 [['sourdough','ciabatta','baguette','whiteBread'],.85,'Any good bread works.',1],
 [['flatbread','tortillas','wraps'],.8,'Warm in a dry pan.',1],
 [['maple','honey','syrup'],.8,'Same amount. Honey isn’t vegan.',1],
 [['sriracha','hotSauce','chilliCrisp'],.65,'Add a little at a time.',1],
 [['almonds','walnuts','peanuts'],.8,'Toast them first. Check for allergies.',1],
 [['peanut','tahini'],.65,'Tahini is more bitter, so add a little sweetness.',1],
 [['tofu','paneer','halloumi'],.5,'Fry until golden.',1],
 [['chilli','scotch'],.45,'Scotch bonnet is far hotter. Use a small piece.',1],
 [['curryPaste','greenPaste'],.85,'Check for shrimp paste if it’s for vegans.',1]
];
const SWAPS={};SUBS.forEach(([ids,q,note,sav])=>ids.forEach(a=>ids.forEach(b=>{if(a!==b){(SWAPS[a]=SWAPS[a]||[]).push({id:b,q,note,sav})}})));

/* Pack sizes (g or ml) for perishables, so the planner can see what's left over */
const PACKS={spinach:200,parsley:30,coriander:30,basil:30,mint:30,rosemary:20,sage:20,mushrooms:250,cream:300,creme:300,yog:500,yogFull:500,milk:1136,milkSemi:1136,buttermilk:284,oatCream:250,tofu:280,silkenTofu:300,feta:200,halloumi:225,paneer:225,mozzarella:125,goats:125,cheddar:350,gruyere:200,parm:180,hardCheese:180,pecorinoCheese:150,mascarpone:250,kimchi:300,bacon:200,pancetta:130,chorizo:200,ham:125,sausage:400,mince20:500,mince5:500,porkMince:500,turkeyMince:500,chickMince:500,lambMince:500,stewBeef:500,lambDiced:400,chickThigh:1000,chickThighSkinless:600,chickBreast:600,salmon:240,cod:280,smokedHaddock:250,mackerel:200,tomato:400,greenBeans:200,tender:200,broccoli:350,springGreens:300,kale:200,mangetout:150,beansprouts:300,lettuce:180,radish:200,springOnion:100,asparagus:200,strawberries:400,blueberries:150,puff:320,pieCrust:320,filo:270,gnocchi:500,porkBelly:500,porkLoin:400,prawns:300,lemongrass:60,ginger:100,chilli:50,garlic:50};
const AMBIENT=new Set(['egg','potato','potatoNew','onion','redOnion','shallot','garlic','sweetPotato','carrot','parsnip','swede','celeriac','squash','beetroot','lemon','lime','orange','apple','banana']);

/* Seasonal produce by region and month (0 = January), from published calendars. Frozen foods are left out.
   UK: Hubbub month-by-month guide. US: USDA SNAP-Ed Seasonal Produce Guide, by season. EU: German calendar, used as a guide for central Europe.
   Asia: Japanese guides. South America: Argentine guides, including Secretaría de Bioeconomía lists, with seasons reversed. */
const mo=(ids,...m)=>({ids:ids.split(' '),m});
const ranges=(a,b)=>{const o=[];for(let i=a;i<=b;i++)o.push(i);return o};
function monthTable(rows){const t={};for(let i=0;i<12;i++)t[i]=[];rows.forEach(r=>r.m.flat().forEach(i=>t[i].push(...r.ids)));for(let i=0;i<12;i++)t[i]=[...new Set(t[i])];return t}
const UK_SUMMER='aubergine basil beetroot blueberries broccoli carrot chilli coriander courgette fennel greenBeans garlic lettuce mangetout mint onion oregano pakChoi parsley potatoNew radish rosemary sage springOnion strawberries tomato';
const SEASON_TABLES={
 UK:{0:'apple beetroot sprouts cauli celeriac celery kale leek parsnip pear potato shallot swede',1:'sprouts cauli beetroot celeriac kale leek parsnip potato shallot swede',2:'cauli kale leek spinach springOnion swede',3:'asparagus basil broccoli lettuce potatoNew radish spinach springOnion',4:'asparagus basil broccoli carrot coriander lettuce mint potatoNew parsley oregano radish rosemary sage spinach springOnion',5:'asparagus spinach '+UK_SUMMER,6:'shallot spinach '+UK_SUMMER,7:'aubergine basil beetroot blueberries broccoli carrot chilli coriander courgette cucumber fennel greenBeans garlic lettuce mangetout mint onion oregano pakChoi parsley pepper potato radish rosemary sage shallot springOnion strawberries corn tomato',8:'apple aubergine beetroot broccoli squash carrot celeriac celery chilli coriander courgette cucumber fennel greenBeans garlic kale leek lettuce mangetout mint onion oregano pakChoi parsley pear pepper potato radish rosemary sage shallot springOnion corn tomato',9:'apple beetroot broccoli squash celeriac celery chilli fennel garlic kale leek lettuce parsley parsnip pear potato radish rosemary sage shallot swede corn tomato',10:'apple beetroot squash cauli celeriac celery kale leek parsnip pear potato rosemary sage shallot swede',11:'apple beetroot sprouts cauli celeriac celery kale leek parsnip pear potato shallot swede'},
 US:monthTable([mo('asparagus broccoli whiteCabbage carrot celery garlic kale lettuce mushrooms onion radish spinach strawberries lemon lime avocado',[2,3,4]),mo('beetroot pepper blueberries corn cucumber aubergine garlic greenBeans okra strawberries courgette tomato carrot celery onion lemon lime avocado',[5,6,7]),mo('beetroot pepper broccoli sprouts whiteCabbage cauli ginger greenBeans kale lettuce mushrooms okra parsnip pear sweetPotato potato radish squash spinach apple carrot celery onion lemon lime',[8,9,10]),mo('beetroot sprouts whiteCabbage kale leek orange parsnip pear potato sweetPotato squash swede carrot celery onion lemon lime avocado',[11,0,1])]),
 EU:monthTable([mo('leek',ranges(0,4),ranges(6,11)),mo('spinach',ranges(2,4),ranges(8,10)),mo('asparagus',ranges(3,5)),mo('parsnip',ranges(0,2),ranges(8,11)),mo('sprouts',ranges(0,2),ranges(9,11)),mo('kale',[0,1,10,11]),mo('hispi',[4,5]),mo('cauli springOnion radish',ranges(4,9)),mo('broccoli cucumber carrot potato courgette',ranges(5,9)),mo('fennel redCabbage whiteCabbage',ranges(5,10)),mo('aubergine greenBeans pepper onion',ranges(6,9)),mo('celery tomato beetroot',ranges(6,10)),mo('corn',ranges(7,9)),mo('squash',ranges(7,10))]),
 ASIA:monthTable([mo('spinach leek',[11,0,1]),mo('whiteCabbage',[1,4]),mo('strawberries',[2,3,4]),mo('onion',[3]),mo('ginger',[5]),mo('tomato',[5,6,7]),mo('cucumber corn',[6,7]),mo('squash aubergine',[8]),mo('sweetPotato carrot',[8,9,10]),mo('pear',[9]),mo('apple',[10])]),
 LATAM:monthTable([mo('pear strawberries blueberries squash aubergine onion greenBeans corn cucumber pepper radish tomato basil asparagus lettuce courgette',[11,0,1]),mo('pear apple aubergine pepper corn squash tomato spinach',[2]),mo('lemon orange apple banana avocado',[3,4]),mo('orange lemon pear avocado broccoli cauli spinach carrot squash leek beetroot',[5,6,7]),mo('asparagus celery',[8,9,10]),mo('avocado',[8]),mo('basil spinach kale courgette blueberries strawberries',[10])])};
for(const k of ['UK'])for(const m in SEASON_TABLES[k])SEASON_TABLES[k][m]=SEASON_TABLES[k][m].split(' ');
const SEASON_NOTE={UK:'Based on a UK month-by-month guide.',US:'Based on the USDA’s national guide, which works by season, so your state may differ.',EU:'Based on a German calendar. Southern Europe usually starts earlier.',ASIA:'Based on Japan, so it won’t suit tropical Asia. This list is short.',LATAM:'Based on Argentina. Seasons are reversed from the UK, and the tropics differ.'};
/* In shops all year, so they say little about the season */
const SEASON_QUIET=new Set(['potato','onion','garlic','carrot','shallot','celery','parsley','rosemary','sage','oregano','lemon','lime','apple','orange','banana','avocado']);

/* Fibre and saturated fat per 100g: typical label values, rounded */
const NUT2={rump:[0,4.2],ribeye:[0,8.5],duck:[0,7],chickThigh:[0,3.4],chickThighSkinless:[0,1.7],chickBreast:[0,.3],mince20:[0,8.8],mince5:[0,2.2],porkMince:[0,5.5],turkeyMince:[0,.6],porkBelly:[0,8.5],porkLoin:[0,3.5],sausage:[1,8],chorizo:[0,12],pancetta:[0,10],lamb:[0,10],lambDiced:[0,8],lambMince:[0,8],porkShoulder:[0,6],stewBeef:[0,3.5],chickenWhole:[0,3],wings:[0,4],ribs:[0,8],bacon:[0,11],ham:[0,1],salmon:[0,2.8],cod:[0,.1],smokedHaddock:[0,.1],mackerel:[0,6],tuna:[0,.2],sardines:[0,2.5],prawns:[0,.1],halloumi:[0,16],tofu:[1,.8],silkenTofu:[.3,.4],egg:[0,3],butter:[0,52],cream:[0,30],creme:[0,10],yog:[0,.1],yogFull:[0,6.5],milk:[0,2.3],milkSemi:[0,1.1],parm:[0,19],hardCheese:[0,19],pecorinoCheese:[0,17],feta:[0,14],paneer:[0,16],cheddar:[0,22],gruyere:[0,19],mozzarella:[0,13],goats:[0,17],mascarpone:[0,28],mayo:[0,6.5],oil:[0,7],olive:[0,14],sesame:[0,14],coconut:[0,16],coconutLight:[0,6],potato:[2.2,0],potatoNew:[1.9,0],sweetPotato:[3,0],onion:[1.5,0],carrot:[2.8,0],hispi:[2.5,0],whiteCabbage:[2.5,0],redCabbage:[2.5,0],tender:[3,0],broccoli:[2.6,0],cauli:[2,0],mushrooms:[1,0],aubergine:[2.5,0],spinach:[2.2,0],kale:[3.6,0],springGreens:[3,0],pepper:[1.9,0],tomato:[1.2,0],toms:[1,0],courgette:[1.1,0],leek:[1.8,0],parsnip:[4.6,0],swede:[2.3,0],celeriac:[1.8,0],squash:[2,0],beetroot:[2.8,0],greenBeans:[3,0],peas:[5.5,0],sweetcorn:[2.4,0],corn:[2.4,0],sprouts:[3.8,0],apple:[2.4,0],banana:[2.6,0],avocado:[6.7,2.1],strawberries:[2,0],blueberries:[2.4,0],edamame:[5,.8],cannellini:[6.3,.1],butterBeans:[5,.1],chickpeas:[6.4,.2],dryChickpeas:[12,.4],lentils:[10.8,.2],brownLentils:[5,.1],blackBeans:[7,.1],kidneyBeans:[6.4,.1],blackEyed:[5.5,.1],splitPeas:[12,.2],bakedBeans:[3.7,.1],shortPasta:[3,.2],ramenPlain:[2.5,.5],artichoke:[5,.9],chestnut:[5,0],oysterMush:[2.3,0],kingOyster:[2.5,0],smokedTofu:[1.5,.9],yogPlant:[1,.1],gyozaVeg:[2.5,1.1],pasta:[3,.2],wholewheat:[9,.5],macaroni:[3,.2],noodles:[2.5,.5],riceNoodles:[1.5,.1],rice:[1,.1],risottoRice:[1,.1],udon:[1.5,.1],ramen:[2.5,5],orzo:[3,.2],gnocchi:[1.8,.1],couscous:[3,.1],sourdough:[2.8,.2],ciabatta:[2.5,.5],baguette:[2.5,.2],whiteBread:[2.7,.3],flatbread:[2.5,.5],tortillas:[3,1],wraps:[2.5,1.2],bun:[2.3,1],flour:[3,.1],strongFlour:[3,.1],selfRaising:[3,.1],wholemeal:[10,.3],oats:[9,1.2],panko:[3,.3],puff:[1.5,12],pieCrust:[1.8,10],filo:[2,.5],peanut:[6,12],peanuts:[7,8],almonds:[11,3.7],walnuts:[6.5,6],seeds:[8,7],tahini:[9,8],darkChoc:[11,28],cocoa:[30,12]};

/* Skill tree. Each skill points at techniques, and its dishes come from those techniques. */
const SKILLS=[
 ['season','Season in stages','Foundations',['seasonwithin','osmosis','acid'],[]],
 ['sweatveg','Soften onions and veg','Foundations',['sweat'],[]],
 ['pasta','Sauce pasta properly','Foundations',['starch'],['season']],
 ['eggs','Cook eggs gently','Foundations',['softscramble','carryover'],[]],
 ['brown','Brown food well','Heat',['maillard','dryfry','listen'],['season']],
 ['rest','Rest meat','Heat',['rest'],['brown']],
 ['roast','Roast with a crisp finish','Heat',['roastfirst','parboil','layerheat'],['brown']],
 ['deglaze','Make a pan sauce','Sauces',['deglaze','reduce'],['brown']],
 ['mount','Finish sauces with butter','Sauces',['mount','emulsify'],['deglaze']],
 ['roux','Make a white sauce','Sauces',['roux'],['sweatveg']],
 ['caramelise','Caramelise onions','Heat',['caramelonion'],['sweatveg']],
 ['braise','Braise tough cuts','Heat',['collagen'],['deglaze','sweatveg']],
 ['bloom','Bloom spices','Spice',['bloom','toast'],['sweatveg']],
 ['tarka','Finish with a tarka','Spice',['tarka'],['bloom']],
 ['friedbase','Build a fried curry base','Spice',['friedbase'],['bloom']],
 ['ricecook','Cook and store rice','Grains',['ricecool'],[]],
 ['wok','Stir-fry at high heat','Heat',['wok','wokhei'],['brown','ricecook']],
 ['velvet','Velvet meat','Heat',['velvet','oilvelvet'],['wok']],
 ['crispfat','Render fat for crisp skin','Heat',['coldrender'],['brown']],
 ['hotfat','Shallow-fry safely','Heat',['hotoil','fatheat'],['brown']],
 ['pickle','Pickle and balance','Sauces',['quickpickle'],['season']],
 ['rub','Rub fat into flour','Baking',['rubbing'],[]],
 ['cream','Cream butter and sugar','Baking',['creaming'],['rub']],
 ['bread','Knead and prove bread','Baking',['kneading','proofing'],['rub']],
 ['pastry','Blind-bake pastry','Baking',['blindbake'],['rub']],
 ['caramel','Work with caramel','Advanced',['caramel'],['cream']],
 ['slowfat','Confit and slow roasting','Advanced',['confit','slowroast'],['roast']],
 ['brine','Brine and cure','Advanced',['brine','quickcure'],['roast']]
].map(([id,name,branch,tech,req])=>({id,name,branch,tech,req}));

/* Finishing touches that fit a cuisine, used by the balance checker. Plant-based on purpose, so they work on any diet. */
const FIX_ACID={Italian:'lemon or a splash of red wine vinegar',French:'a few drops of wine vinegar',Indian:'lemon, or a spoon of yoghurt',Thai:'lime',Vietnamese:'lime',Chinese:'a dash of rice or black vinegar',Japanese:'a little rice vinegar',Korean:'a spoon of kimchi brine, or rice vinegar',Mexican:'lime',British:'a dash of malt or cider vinegar',American:'pickles or a dash of hot sauce','Middle Eastern':'lemon or sumac',Greek:'lemon',Spanish:'sherry vinegar',Caribbean:'lime','West African':'lime',Modern:'lemon or vinegar'};
const FIX_CRUNCH={Italian:'toasted breadcrumbs',French:'toasted bread or crisp shallots',Indian:'crisp onions or a poppadom',Thai:'chopped peanuts',Vietnamese:'chopped peanuts',Chinese:'toasted sesame seeds',Japanese:'toasted sesame seeds',Korean:'toasted sesame seeds',Mexican:'tortilla chips or raw onion',British:'toasted crumbs or seeds','Middle Eastern':'toasted nuts or crisp pitta',Greek:'crisp pitta or raw onion',Modern:'toasted seeds or nuts'};
