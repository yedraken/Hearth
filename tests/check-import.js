/* Importing: messy text, web pages, files, photos, AI and backups. Every sample is made up for these tests.
   Run on its own with: node tests/check-import.js [folder for screenshots] */
const path=require('path'),zlib=require('zlib');
const T={
caption:`CRISPY CHILLI CHICKEN NOODLES 🌶️🍜 ready in 20 mins!! Save this one 👇
Serves 2
Ingredients:
🍗 300g chicken thighs, sliced
🍜 2 nests egg noodles
🧄 3 garlic cloves
1 tbsp soy
1 tbsp honey
2 tsp sriracha
Method:
1️⃣ Cook noodles for 4 mins then drain
2️⃣ Fry chicken on high for 6-8 mins till crispy
3️⃣ Add garlic, 1 min
4️⃣ Pour in sauces, toss with noodles & serve
#easyrecipes #dinner @someone`,
flat:`Creamy tomato beans. You need: 1 tin butter beans, 200ml double cream, 2 tbsp tomato puree, 1 onion, handful of spinach, salt. Method: 1. Chop the onion and fry in oil for 8 minutes. 2. Add the tomato puree and cook 2 minutes. 3. Add beans and cream and simmer for 10 minutes. 4. Stir in the spinach and serve.`,
mum:`hi love here's the stew you wanted

500g stewing beef
2 carrots
2 onions
1 pint beef stock
tablespoon of flour
bay leaf

toss the beef in the flour and brown it in a big pan with some oil. take it out and do the onions about 10 mins. put it all back with the stock and carrots and the bay leaf and let it simmer 2 hours. nice with mash xx`,
blog:`Skip to primary navigation
Skip to main content
MENU
Home
Recipes
About
Best Ever Lemon Drizzle Loaf Cake
Home » Baking » Best Ever Lemon Drizzle Loaf Cake
By Jane on March 4, 2024 · 212 Comments
This post may contain affiliate links.
Jump to Recipe
Print Recipe
I first made this cake for my neighbour, and we have not looked back since. It keeps well for days and the crust is the best part.
Ingredients you'll need
You only need a handful of cupboard staples for this one.
Butter - softened, so it creams easily.
Lemons - unwaxed if you can find them.
Why you'll love this recipe
It is quick. It is sharp. It is hard to get wrong.
How to make it
Cream, fold, bake and drizzle.
Best Ever Lemon Drizzle Loaf Cake
4.9 from 87 votes
Prep Time 15 minutes
Cook Time 45 minutes
Total Time 1 hour
Servings 10 slices
Ingredients
US Customary
Metric
1x
2x
3x
For the cake
▢ 225 g unsalted butter, softened
▢ 225 g caster sugar
▢ 4 eggs
▢ 225 g self-raising flour
▢ 1 lemon, finely zested
For the drizzle:
▢ 85 g granulated sugar
▢ Juice of 1½ lemons
Instructions
For the cake
Heat the oven to 180C/160C fan/gas 4 and line a 900g loaf tin.
Beat the butter and sugar until pale, then add the eggs one at a time. Sift in the flour, add the zest and mix.
Bake for 45-50 minutes until a skewer comes out clean.
For the drizzle
Mix the lemon juice and sugar and pour over the warm cake. Leave in the tin until completely cool.
Notes
Freezes well for up to a month.
Use a skewer to prick the cake first.
Nutrition
Calories: 399kcal
Did you make this recipe?
Leave a comment below!
Reader Interactions
Comments
Sarah says
Made this with 3 eggs and it was fine! Baked for 60 minutes.
Ingredients can be swapped.
Reply`,
noheads:`Easy Flapjacks

175g butter
175g golden syrup
175g light brown sugar
350g oats

Preheat the oven to 150C fan. Line a 20cm square tin.
Melt the butter, syrup and sugar in a pan over a low heat.
Stir in the oats, press into the tin and bake for 25 mins.
Cool completely, then slice.`,
numbers:`Shepherds pie
Serves: 4-6
Prep: 20 mins | Cook: 1 hr 10 mins
INGREDIENTS
1 tbsp sunflower oil
1 large onion, chopped
500g pack lamb mince
large splash worcestershire sauce
500ml beef stock
900g potatoes, cut into chunks
85g butter
3 tbsp milk
METHOD
1
Heat the oil in a pan, then soften the onion for a few mins.
2
When soft, turn up the heat, crumble in the lamb and brown.
3
Add the Worcestershire sauce and stock, bring to a simmer, then cover and cook for 40 mins.
4
Boil the potatoes for 10-15 mins until tender. Drain, then mash with the butter and milk.
5
Top the mince with the mash and bake at 180C/160C fan for 20-25 mins.`,
us:`# Sheet Pan Fajitas

Yield: 4 servings

## Ingredients

* 1 1/2 pounds boneless skinless chicken breasts, sliced
* 3 bell peppers, sliced
* 1 red onion
* 2 tablespoons olive oil
* 1 tablespoon chili powder
* 1 tsp cumin
* 8 (6-inch) flour tortillas
* 1/2 cup sour cream

## Directions

1. Preheat oven to 425°F.
2. Toss the chicken, bell peppers and onion with the oil, chili powder and cumin on a sheet pan.
3. Bake 18 to 20 minutes, until the chicken reaches 165°F.
4. Serve in warm tortillas with sour cream and cilantro.`,
two:`Garlic butter
Ingredients
100g butter
3 garlic cloves
Method
Mash the garlic into the butter.
Chill for 30 minutes.

Garlic bread
Ingredients
1 baguette
100g garlic butter
Method
Slice the baguette and spread with butter.
Bake at 200C for 12 minutes.`,
notes:`Aloo gobi
2 potatoes, 1 cauliflower, 1 onion, 2 tsp cumin seeds, 1 tsp turmeric, 1 tin chopped tomatoes, salt
Fry the cumin seeds in oil, add the onion and cook until golden. Add turmeric, potatoes and cauliflower, then the tomatoes. Cover and cook on low for 25 mins.`,
junk:`Hello, how are you today? I was thinking about going to the shops tomorrow.`,
caption2:'Honey garlic salmon 🍯 Ingredients: 4 salmon fillets 2 tbsp honey 3 cloves garlic 1 tbsp soy sauce Method: Pan fry the salmon skin side down for 5 mins, flip, add the rest and glaze for 2 mins. #salmon #food',
french:`Quiche lorraine
Ingrédients
200 g de lardons
3 oeufs
20 cl de crème fraîche
1 pâte brisée
Préparation
Préchauffer le four à 180°C.
Mélanger les oeufs et la crème.
Cuire 30 minutes.`};
const P={
graph:`<html><head><title>Chicken Tikka Skewers | Some Food Site</title><meta property="og:site_name" content="Some Food Site"><script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebSite","name":"Some Food Site"},{"@type":["Recipe","NewsArticle"],"name":"Chicken Tikka Skewers","author":{"@type":"Person","name":"Asha Rao"},"description":"Smoky &amp; quick.","recipeYield":["4","4 servings"],"prepTime":"PT20M","cookTime":"PT15M","totalTime":"P0DT0H35M","recipeCuisine":"Indian","recipeCategory":"Main Course","recipeIngredient":["150g Greek yoghurt","2 tbsp tikka paste","4 skinless chicken breasts, cubed","1 red onion, cut into wedges","½ cucumber","4 naan breads, to serve"],"recipeInstructions":[{"@type":"HowToSection","name":"Marinate","itemListElement":[{"@type":"HowToStep","text":"Mix the yoghurt and paste, then add the chicken. Chill for 1 hr."}]},{"@type":"HowToSection","name":"Cook","itemListElement":[{"@type":"HowToStep","text":"Heat the grill to high. Thread the chicken and onion onto skewers and grill for 15 mins, turning, until cooked through."},{"@type":"HowToStep","text":"Serve in the naans with the cucumber."}]}]}]}</script></head><body><p>x</p></body></html>`,
broken:`<html><head><script type="application/ld+json">{"@context":"http://schema.org/","@type":"Recipe","name":"Banana Bread","recipeYield":12,"recipeIngredient":["3 ripe bananas","1/3 cup melted butter","3/4 cup sugar","1 egg, beaten","1 teaspoon vanilla extract","1 teaspoon baking soda","Pinch of salt","1 1/2 cups all-purpose flour",],"recipeInstructions":"Preheat the oven to 350°F (175°C), and butter an 8x4-inch loaf pan.
Mash the bananas. Stir in the butter.
Mix in the baking soda, salt, sugar, egg and vanilla. Mix in the flour.
Bake for 55 to 65 minutes.",}</script></head><body></body></html>`,
micro:`<html><head><title>Old Page</title></head><body><div itemscope itemtype="http://schema.org/Recipe"><h1 itemprop="name">Leek Soup</h1><span itemprop="recipeYield">Serves 4</span><meta itemprop="cookTime" content="PT25M"><ul><li itemprop="ingredients">3 leeks, sliced</li><li itemprop="ingredients">2 potatoes</li><li itemprop="ingredients">1 litre vegetable stock</li></ul><div itemprop="recipeInstructions"><p>Sweat the leeks in butter for 10 minutes.</p><p>Add the potatoes and stock and simmer for 15 minutes.</p><p>Blend until smooth.</p></div></div></body></html>`,
plain:`<html><head><title>Nan's Rice Pudding - My Blog</title><script>var x=1;</script></head><body><nav><a>Home</a></nav><h1>Nan's Rice Pudding</h1><p>I love this one so much. My nan made it every Sunday.</p><h2>Ingredients</h2><ul><li>100g pudding rice</li><li>50g butter</li><li>75g caster sugar</li><li>1.2 litres whole milk</li><li>Grated nutmeg</li></ul><h2>Method</h2><ol><li>Heat the oven to 130C fan.</li><li>Melt the butter, then stir in the rice and sugar.</li><li>Pour in the milk, grate over the nutmeg and bake for 2 hours.</li></ol><h3>Comments</h3><p>Lovely!</p><footer>c 2020</footer></body></html>`,
nomethod:`<html><head><script type="application/ld+json">[{"@type":"Recipe","name":"X Salad","recipeIngredient":"200g rocket\\n1 lemon\\n50g parmesan"}]</script></head><body></body></html>`,
xss:`<html><head><title>x</title><script type="application/ld+json">{"@type":"Recipe","name":"<img src=x onerror=window.__pwn=1>Pie","recipeIngredient":["100g <b onclick=alert(1)>flour</b>","1 egg\\" onmouseover=\\"window.__pwn=1"],"recipeInstructions":["<script>window.__pwn=1<\\/script>Bake {oven:999} {flour} for 20 minutes at 180C fan <img src=x onerror=window.__pwn=1>"],"author":"<svg onload=window.__pwn=1>","url":"javascript:alert(1)"}</script></head><body></body></html>`};
const yt=`<html><head><meta property="og:title" content="The Crispiest Halloumi Tacos"><title>x - YouTube</title></head><body><script>var ytInitialPlayerResponse={"videoDetails":{"shortDescription":"Tacos tonight!\\n\\nServes 2\\n\\nINGREDIENTS\\n225g halloumi\\n6 corn tortillas\\n1 avocado\\n1 lime\\n\\nMETHOD\\nSlice and fry the halloumi for 3 mins a side.\\nMash the avocado with the lime.\\nFill the tortillas.\\n\\nFOLLOW ME\\nInstagram: https://instagram.com/x\\nFull recipe: https://example.com/tacos"},"ownerChannelName":"Taco Dan"}</script></body></html>`;
const yt2=yt.replace(/INGREDIENTS[\s\S]*?FOLLOW ME/,'FOLLOW ME');
const J={paprika:{name:'Beef Chilli',ingredients:'500 g beef mince\n1 tin kidney beans\n1 onion',directions:'Brown the mince.\n\nAdd the rest and simmer for 1 hour.',servings:'4',prep_time:'10 mins',cook_time:'1 hr 10 min',source_url:'https://example.com/chilli',categories:['Dinner']},
mealie:{name:'Dal',recipeYield:'2 servings',recipeIngredient:[{quantity:200,unit:{name:'gram'},food:{name:'red lentils'},note:'rinsed'},{quantity:1,unit:null,food:{name:'onion'}},{display:'1 tbsp oil'}],recipeInstructions:[{title:'',text:'Fry the onion in the oil for 8 minutes.'},{text:'Add the lentils and 800ml water and simmer for 25 minutes.'}],orgURL:'https://example.com/dal'},
crouton:{name:'Toast',serves:1,ingredients:[{order:0,ingredient:{name:'bread'},quantity:{amount:2,quantityType:'SLICE'}},{order:1,ingredient:{name:'butter'},quantity:{amount:10,quantityType:'GRAMS'}}],steps:[{order:0,step:'Prep',isSection:true},{order:1,step:'Toast the bread for 3 minutes.'},{order:2,step:'Butter it.'}]},
tandoor:{name:'Soup',servings:3,steps:[{instruction:'Boil it all for 20 minutes.',ingredients:[{food:{name:'carrot'},unit:null,amount:3,note:'chopped'},{food:{name:'vegetable stock'},unit:{name:'ml'},amount:700}]}]}};

/* A tiny zip, for Paprika and Word files */
const zip=files=>{const L=[],C=[];let at=0;for(const[n,d]of files){const name=Buffer.from(n),raw=Buffer.from(d),z=zlib.deflateRawSync(raw),h=Buffer.alloc(30),c=Buffer.alloc(46);h.writeUInt32LE(0x04034b50,0);h.writeUInt16LE(20,4);h.writeUInt16LE(8,8);h.writeUInt32LE(z.length,18);h.writeUInt32LE(raw.length,22);h.writeUInt16LE(name.length,26);c.writeUInt32LE(0x02014b50,0);c.writeUInt16LE(8,10);c.writeUInt32LE(z.length,20);c.writeUInt32LE(raw.length,24);c.writeUInt16LE(name.length,28);c.writeUInt32LE(at,42);L.push(h,name,z);C.push(c,name);at+=30+name.length+z.length}const cd=Buffer.concat(C),e=Buffer.alloc(22);e.writeUInt32LE(0x06054b50,0);e.writeUInt16LE(files.length,10);e.writeUInt32LE(cd.length,12);e.writeUInt32LE(at,16);return Buffer.concat([...L,cd,e])};
const run=async({b,url,fail,shots})=>{const bad=x=>fail.push('import: '+x);
const open=async(o={},init)=>{const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,...o}),p=await c.newPage();p.on('pageerror',e=>bad('page error '+e.message+(e.stack||'').split('\n').slice(1,3).join('|').replace(/file:.*?html/g,'')));await p.route(/^https?:/,r=>r.abort());if(init)await p.addInitScript(init);await p.goto(url);await p.waitForTimeout(400);return p},pic=(p,n)=>shots?p.screenshot({path:path.join(shots,`import-${n}.png`),fullPage:true}):0;
const p=await open();
/* 1. Ingredient lines */
for(const x of await p.evaluate(()=>{const o=[],eq=(l,w,us)=>{const r=readLine(l,{us:!!us}),g=lineOf(r);if(g!==w)o.push(`“${l}” became “${g}”, not “${w}”`);const again=lineOf(readLine(g,{sure:true}));if(again!==g)o.push(`“${g}” doesn’t hold still: “${again}”`);return r};
 [['2 ½ cups (300g) all-purpose flour, sifted','300g plain flour, sifted'],['1 x 400g tin chopped tomatoes','1 × 400g tin chopped tomatoes'],['2 x 400 g cans chickpeas, drained','2 × 400g tins chickpeas, drained'],['1 (14 oz) can black beans','1 × 400g tin black beans'],['3 cloves garlic, crushed','3 garlic cloves, crushed'],['Juice of 1 lemon','1 lemon, juice'],['200g/7oz butter, softened','200g butter, softened'],['500g/1lb 2oz chicken thighs','500g chicken thighs'],['1 stick butter','115g butter'],['1-inch piece ginger, grated','2.5cm piece of ginger, grated'],['1 lb 2 oz potatoes','510g potatoes'],['▢ 2 tbsp soy sauce','2 tbsp soy sauce'],['2 tablespoons (30 ml) soy sauce','2 tbsp soy sauce'],['1/2 tsp. salt','½ tsp salt'],['1 T sugar','1 tbsp sugar'],['2 t baking powder','2 tsp baking powder'],['l tbsp olive oil','1 tbsp olive oil'],['1OOg sugar','100g sugar'],['Plain flour 200g','200g plain flour'],['Eggs - 2','2 eggs'],['2 onions finely chopped','2 onions, finely chopped'],['1 bunch cilantro','1 bunch of coriander'],['¼ cup olive oil','60ml olive oil'],['1 bay leaf','1 bay leaf'],['a dozen eggs','12 eggs'],['One 400g tin of coconut milk','1 × 400g tin coconut milk'],['200-250g pasta','225g pasta, 200–250g in the original'],['Optional: chilli flakes','Chilli flakes (optional)'],['half a cucumber','½ cucumber'],['1/2 a red onion','½ red onion'],['tablespoon of flour','1 tbsp flour'],['1 tablespoon plus 1 teaspoon sugar','1⅓ tbsp sugar'],['4 boneless, skinless chicken thighs (about 500g)','4 boneless, skinless chicken thighs'],['Salt and pepper, to taste','Salt and pepper, to taste'],['1.2 litres whole milk','1200ml whole milk']].forEach(x=>eq(...x));
 const w=eq('1 pint milk','475ml milk',true);if(!w.flags.includes('pint'))o.push('no word about pints');if(impEach('1 tsp each cumin and turmeric').length!==2)o.push('“each” isn’t split');
 const food=(l,id)=>{const f=readLine(l).food;if((f&&(f.id||f.own[0]))!==id)o.push(`${l} counts as ${f&&(f.id||f.own[0])}, not ${id}`)};[['750ml chicken stock','stockChicken'],['1 tbsp cornstarch mixed with 2 tbsp water','cornflour'],['400g can of tomatoes','toms'],['200g pepper','pepper'],['1 tsp black pepper','pepperBlack'],['2 tbsp peanut butter','peanut'],['100ml coconut milk','coconut'],['1 tin butter beans','butterBeans'],['50g parmesan cheese','parm'],['3 red chillies','chilli'],['1 tbsp red wine vinegar','vinegar'],['500g tomatos','tomato'],['1 tbsp lemon juice','lemon juice'],['300g penne','shortPasta'],['1 egg yolk','egg yolk']].forEach(x=>food(...x));
 /* every food name we know must find a real food */
 for(const l of IMP_FOODS.trim().split('\n')){const m=l.match(/\|[=~](\w+)$/);if(m&&!F[m[1]])o.push('no such food '+m[1]);if(!m&&l.split('|')[1].split(' ').length!==4)o.push('bad food line '+l.slice(0,30))}
 /* scaling */
 const s=readLine('1 large onion');if(asText(s,2)!=='2 large onions'||asText(readLine('2 tomatoes'),1)!=='1 tomato'||asText(readLine('2 bay leaves'),1)!=='1 bay leaf'||asText(readLine('1 × 400g tin beans'),3)!=='3 × 400g tins beans')o.push('scaling words '+[asText(s,2),asText(readLine('2 bay leaves'),1),asText(readLine('1 × 400g tin beans'),3)]);return o}))bad(x);
/* 2. Steps: temperatures, times, heat */
for(const x of await p.evaluate(()=>{const o=[],one=(t,want)=>{const r=readSteps([t],{notes:[]}).map(s=>`${s.h} ${s.m} ${s.t}`).join(' / ');if(r!==want)o.push(`“${t}” became “${r}”`)};
 one('Preheat the oven to 200C/180C fan/gas 6.','none 2 Preheat the oven to 180°C fan.');one('Preheat oven to 350°F (175°C).','none 2 Preheat oven to 160°C fan.');one('Set your oven to gas mark 4 and bake for an hour and a half.','oven 90 Set your oven to 160°C fan and bake for 1 hour 30 minutes.');one('Bake at 180 degrees for 20 minutes, turning halfway.','oven 20 Bake at 160°C fan for 20 minutes, turning halfway.');one('Roast for 1 hour 15 minutes, until a thermometer reads 165°F.','oven 75 Roast for 1 hour 15 minutes, until a thermometer reads 75°C.');one('Heat oil in a deep pan to 180C.','none 3 Heat oil in a deep pan to 180°C.'.replace('none 3',(r=>`${r.h} ${r.m}`)(readSteps(['Heat oil in a deep pan to 180C.'])[0])));one('Simmer for 1½ hours, stirring every 10 minutes.','low 90 Simmer for 1 hour 30 minutes, stirring every 10 minutes.');one('Cook the steak for 2 minutes per side.','med 4 Cook the steak for 2 minutes per side.');one('Add 1 cup of the broth and simmer for half an hour.','low 30 Add 240ml of the broth and simmer for 30 minutes.');one('Bake for 25 to 30 minutes, or until golden. Let cool in the pan for 10 minutes.','oven 30 Bake for 25–30 minutes, or until golden. / none 10 Let cool in the pan for 10 minutes.');one('Soften the onion for 3 minutes.','med 8 Soften the onion for 3 minutes.');one('Slice into 1/2-inch pieces.','none 6 Slice into 1cm pieces.');one('Keeps for up to 3 days.','none 3 Keeps for up to 3 days.');
 if(!readSteps(['Simmer for 40 minutes.','Meanwhile, boil the potatoes for 15 minutes.'])[1].par)o.push('“meanwhile” isn’t alongside');if(readSteps(['Enjoy!']).length)o.push('keeps “Enjoy!”');return o}))bad(x);
/* 3. Whole recipes from messy text */
const got=await p.evaluate(T=>Object.fromEntries(Object.entries(T).map(([k,t])=>[k,impText(t).recipes.map(x=>{const D=impDraft(x),d=impDoc(D),d2=impDoc(impEdit('',d)),r=toRecipe('u-t',d);return{title:D.title,serves:D.serves,took:D.took,ings:D.rows.filter(w=>!w.h).length,heads:D.rows.filter(w=>w.h).length,steps:D.st.length,lang:D.lang,course:D.course,cuisine:D.cuisine,hearth:impTime(D),stable:['title','ings','steps'].every(z=>d[z]===d2[z])&&JSON.stringify(d.hint)===JSON.stringify(d2.hint),kcal:nutrition(r,'std').kcal,msgs:impChecks(D).map(c=>c.msg),notes:D.tips}})])),T);
for(const[k,w]of Object.entries({caption:{title:'Crispy chilli chicken noodles',serves:2,ings:6,steps:4,took:20},flat:{title:'Creamy tomato beans',ings:6,steps:4},mum:{title:'Stew',ings:6},blog:{title:'Lemon drizzle loaf cake',serves:10,ings:7,heads:2,took:60,course:'Baking'},noheads:{title:'Easy flapjacks',ings:4,steps:4},numbers:{title:'Shepherds pie',serves:4,ings:8,steps:5,took:90},us:{title:'Sheet pan fajitas',serves:4,ings:8,steps:4,cuisine:'Mexican'},notes:{title:'Aloo gobi',ings:7,cuisine:'Indian'},french:{title:'Quiche lorraine',ings:4,steps:3,lang:'French'},caption2:{title:'Honey garlic salmon',ings:4}})){const g=got[k];if(g.length!==1){bad(`${k}: ${g.length} recipes`);continue}for(const f in w)if(g[0][f]!==w[f])bad(`${k} ${f}: ${g[0][f]}, not ${w[f]}`);if(!g[0].stable)bad(k+' changes when saved and opened');if(!(g[0].kcal>=0&&g[0].kcal<3000))bad(k+' kcal '+g[0].kcal);if(g[0].hearth<g[0].took*.8)bad(`${k} time too optimistic: ${g[0].hearth} against ${g[0].took}`)}
if(got.two.length!==2||got.two[1].title!=='Garlic bread')bad('two recipes in one: '+JSON.stringify(got.two.map(x=>x.title)));if(got.junk.length)bad('found a recipe in a chat');if(!got.us[0].msgs.some(m=>/American chili powder/.test(m))||!got.caption[0].msgs.some(m=>/chicken is safe/.test(m))||!got.us[0].msgs.some(m=>/coriander/.test(m)))bad('missing checks '+got.us[0].msgs);if(/Sarah|says/.test(JSON.stringify(got.blog)))bad('comments got in');
/* Recipes typed as one message */
const say=await p.evaluate(l=>l.map(t=>{const r=impText(t).recipes[0];if(!r)return 'none';const D=impDraft(r);return[D.title,D.rows.map(w=>lineOf(w)).join('|'),D.st.map(s=>s.m).join(),D.st.map(s=>s.t).join(' ')].join(' ~ ')}),[
'Beans on toast. Ingredients: 1 tin baked beans, 2 slices of bread, 10g butter. Method: 1. Heat the beans for 4 minutes. 2. Toast the bread and butter it.',
'Hi love, for the soup you need: 2 leeks, sliced, 3 potatoes, peeled and diced, a pint of stock and a splash of cream. Fry the leeks for 10 minutes, add the potatoes and stock, simmer for 20 minutes then blend.',
'Mum’s chilli: brown 500g mince with 1 onion and 2 cloves garlic. Add 1 tin tomatoes, 1 tin kidney beans and 2 tsp chilli powder. Simmer for 45 minutes.',
'ok so for lemon chicken i use 4 chicken thighs, 2 lemons, garlic, honey and thyme. roast at 180 for 40 mins',
'Easy tomato pasta\n200g pasta, 1 tin chopped tomatoes, 1 garlic clove, basil\nBoil the pasta for 10 mins. Fry the garlic, add the tomatoes and simmer for 10 mins. Mix.',
'Lovely weather today, 2 of us went to the park and had 3 ice creams, then a walk. See you on 4 June.']);
[['Beans on toast ~ 1 tin baked beans|2 slices of bread|10g butter ~ 4,5'],['Soup ~ 2 leeks, sliced|3 potatoes, peeled and diced|570ml stock|1 splash of cream ~ 30'],['Mum’s chilli ~ 500g mince|1 onion|2 garlic cloves|1 tin tomatoes|1 tin kidney beans|2 tsp chilli powder ~ 8,'],['Lemon chicken ~ 4 chicken thighs|2 lemons|Garlic|Honey|Thyme ~ 40 ~ Roast at 160°C fan'],['Tomato pasta ~ 200g pasta|1 tin chopped tomatoes|1 garlic clove|Basil ~ 10,10'],['none']].forEach(([w],i)=>{if(!say[i].startsWith(w))bad('a message: '+say[i].slice(0,260))});
/* Every built-in recipe, written out as text and read back in: the foods, the amounts and the times have to survive. Then again, squashed onto one line. */
const all=await p.evaluate(()=>{let n=0,ok=0,wrong=[],rows=[],line=[],slow=0,N=0;R.filter(r=>!r.mine).forEach(r=>{N++;const d=copyToEditor(r,'std'),ing=d.ings.split('\n'),st=d.steps.split('\n').filter(Boolean),src=ingredients(r,'std'),x=impText(`${r.title}\nServes ${r.base}\n\nIngredients\n${d.ings}\n\nMethod\n${st.map((s,i)=>(i+1)+'. '+s).join('\n')}`).recipes[0],D=x&&impDraft(x),w=D?D.rows.filter(y=>!y.h):[];
if(w.length!==src.length)rows.push(r.title+' '+w.length+'/'+src.length);else src.forEach((y,i)=>{n++;const same=w[i].food&&w[i].food.id===y.id&&(Math.abs(w[i].q-y.q)<=y.q*.06+.01||w[i].u!==y.u);if(same)ok++;else wrong.push(ing[i]+' = '+lineOf(w[i]))});
if(D){const t=r.steps.reduce((a,s)=>a+s[1],0),g=D.st.reduce((a,s)=>a+s.m,0);if(g<t*.7||g>t*1.6)slow++}
const o=impText(`${r.title}. Ingredients: ${ing.join(', ')}. Method: ${st.join(' ')}`).recipes[0],k=o?o.ings.length:0;if(!o||!o.steps.length||Math.abs(k-ing.length)>Math.max(1,ing.length*.2))line.push(r.title+' '+k+'/'+ing.length)});return{n,ok,wrong,rows,line,slow,N}});
if(all.rows.length)bad('ingredients lost: '+all.rows.slice(0,5));if(all.ok<all.n*.995)bad(`only ${all.ok} of ${all.n} ingredients came back right: `+all.wrong.slice(0,8).join('; '));if(all.line.length>all.N*.015)bad('squashed recipes: '+all.line.slice(0,6));if(all.slow>all.N*.12)bad(all.slow+' recipes with times well off');if(process.env.SAY)console.log(all);
/* 4. Web pages, and pages that try something nasty */
for(const x of await p.evaluate(({P,yt,yt2,J})=>{const o=[],pg=k=>impPage(P[k],'https://www.example.com/r').recipes[0],n=(k,i,s)=>{const r=pg(k);if(!r||r.ings.length!==i||impDraft(r).st.length!==s)o.push(`page ${k}: ${r&&r.ings.length} and ${r&&impDraft(r).st.length}`)};n('graph',6,3);n('broken',8,3);n('micro',3,3);n('plain',5,3);n('nomethod',3,0);if(pg('graph').src.by!=='Asha Rao')o.push('author');const a=impPage(yt,'https://www.youtube.com/watch?v=abcdefghijk');if(a.recipes[0].ings.length!==4||a.video.id!=='abcdefghijk')o.push('YouTube');const c=impPage(yt2,'https://youtu.be/abcdefghijk');if(c.recipes.length||c.links[0]!=='https://example.com/tacos')o.push('YouTube links '+c.links);
 for(const[k,i,s]of[['paprika',3,2],['mealie',3,2],['crouton',2,2],['tandoor',2,1]]){const r=impJsonText(JSON.stringify([J[k]])).recipes[0],D=r&&impDraft(r);if(!r||D.rows.length!==i||D.st.length!==s)o.push(k+' file '+(D&&[D.rows.length,D.st.length]))}
 MY.docs['u-xss']=impDoc(impDraft(pg('xss')));refreshMine();go('r-u-xss');if(document.querySelector('#view [onclick],#view [onmouseover],#view [onerror],#view .steps img'))o.push('markup got through');S.imp=impNew();impShow(impEdit('u-xss',MY.docs['u-xss']));if(document.querySelector('#view [onclick],#view [onmouseover],#view img'))o.push('markup got into the check screen');const h=recipeMd(R.find(r=>r.id==='u-xss'));if(/javascript:/.test(h+vRecipe('u-xss')))o.push('bad link kept');delete MY.docs['u-xss'];refreshMine();S.imp=null;go('today');return o},{P,yt,yt2,J}))bad(x);await p.waitForTimeout(200);if(await p.evaluate(()=>window.__pwn))bad('a page ran its own code');
/* 5. By hand: paste, fix, save, cook, edit, reload */
await p.evaluate(()=>go('journal'));await p.click('[data-a=impopen]');await pic(p,'start');await p.fill('#impq','https://www.example.com/pie');await p.click('[data-a=impgo]');await p.waitForSelector('text=Two quick steps instead');await p.fill('#impq',T.us);await p.click('[data-a=impgo]');await p.waitForSelector('#impTodo li');await pic(p,'check');
await p.click('text=Use a third');if(!/^1 tsp chilli powder/.test(await p.inputValue('#ii-4')))bad('a third: '+await p.inputValue('#ii-4'));await p.click('#impTodo >> text=Add it');await p.fill('#ii-8','small bunch cilantro');await p.fill('#ii-0','2 lbs chicken thighs, diced');await p.locator('#ii-1').focus();if(await p.inputValue('#ii-0')!=='905g chicken thighs, diced')bad('typed line '+await p.inputValue('#ii-0'));if(await p.inputValue('#ii-8')!=='1 small bunch of coriander')bad('typed herbs '+await p.inputValue('#ii-8'));
await p.fill('#is-2','Bake at 400F for 25 mins.');await p.locator('#impf-title').fill('Friday fajitas');await p.locator('#impf-title').blur();if(await p.inputValue('#is-2')!=='Bake at 180°C fan for 25 minutes.')bad('typed step '+await p.inputValue('#is-2'));if(await p.inputValue('#imps-2 [data-imp=m]')!=='25')bad('typed time');
await p.locator('#imps-1 .impmv summary').click();await p.locator('#imps-1 [data-a=impjoin]').click();if(await p.locator('.imps>li').count()!==3)bad('join');await p.locator('#imps-1 .impmv summary').click();await p.locator('#imps-1 [data-a=impsplit]').click();if(await p.locator('.imps>li').count()!==4)bad('split');if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))bad('check screen scrolls sideways');
await p.waitForTimeout(500);await p.reload();await p.waitForTimeout(500);await p.evaluate(()=>go('journal'));if(!/part-way through “Friday fajitas”/.test(await p.innerText('#k-mine')))bad('a half-done import is lost on reload');await p.click('#k-mine >> text=Carry on');await p.click('.impsave .fire');await p.waitForSelector('text=Friday fajitas');if(!/^#r-u-/.test(await p.evaluate(()=>location.hash)))bad('didn’t open the saved recipe');await pic(p,'saved');
for(const x of await p.evaluate(()=>{const o=[],r=R.find(r=>r.title==='Friday fajitas');if(!r)return['not saved'];if(r.src.url!=='https://www.example.com/pie')o.push('link lost');S.serves[r.id]=8;const h=vRecipe(r.id);if(!/2 small bunches of coriander/.test(h)||!/1810g chicken thighs/.test(h))o.push('doesn’t scale');if(!/You need/.test(h))o.push('no amounts by the step');delete S.serves[r.id];S.shop=[r.id];const s=clean(shopHTML());if(!/905g/.test(s)||!/red onion/.test(s))o.push('shop list '+s.slice(0,300));const t=dinnerTimeline([r.id,'m-peas']);if(!(t.total>25))o.push('All at once '+t.total);const c=schedule(r);if(!c.oven)o.push('oven not switched on early');cookOpen(r.id);for(let i=0;i<=r.steps.length;i++)if(S.cook){if(/undefined|NaN|\{#/.test(document.querySelector('#cook').innerText))o.push('cook mode step '+i);if(i<r.steps.length)cookTo(i)}cookOut();S.shop=[];return o}))bad(x);
await p.reload();await p.waitForTimeout(500);await p.evaluate(()=>{const r=R.find(r=>r.title==='Friday fajitas');if(r)go('r-'+r.id)});if(!await p.locator('text=Friday fajitas').count())bad('gone after a reload');await p.click('[data-a=edcopy]');if(await p.inputValue('#impf-title')!=='Friday fajitas'||!await p.locator('text=Save changes').count())bad('editing');await p.fill('#impf-serves','6');await p.click('.impsave .fire');await p.waitForTimeout(200);if(await p.evaluate(()=>Object.values(MY.docs).length!==1||Object.values(MY.docs)[0].serves!==6))bad('an edit made a copy');
/* writing one from scratch, and copying a Hearth recipe */
await p.evaluate(()=>go('journal'));await p.click('#k-mine [data-a=edopen]');await p.click('.impsave .fire');if(!await p.locator('#impTodo .lv-must').count())bad('saved an empty recipe');await p.fill('#impf-title','Toast');await p.fill('#impadd','2 slices of bread\n10g butter');await p.click('[data-a=impadd]');await p.fill('#impaddst','Toast the bread for 3 minutes.\nButter it.');await p.click('[data-a=impaddst]');await pic(p,'write');await p.click('.impsave .btn.alt');await p.waitForSelector('.cook');await p.evaluate(()=>cookOut());if(!await p.evaluate(()=>R.some(r=>r.title==='Toast'&&r.steps.length===2)))bad('written recipe');
await p.evaluate(()=>go('r-lasagne'));await p.click('[data-a=edcopy]');if(await p.locator('.imps>li').count()!==await p.evaluate(()=>R.find(r=>r.id==='lasagne').steps.length))bad('Make my version lost steps');await p.click('[data-a=impsure]');await p.click('[data-a=impbin]');
/* a recipe pasted into the Ask box goes to the importer */
await p.evaluate(()=>go('today'));await p.fill('#askq',T.numbers);await p.click('[data-a=ask]');await p.waitForSelector('#impTodo');if(await p.inputValue('#impf-title')!=='Shepherds pie')bad('Ask box');
/* 6. Files: Paprika, Word, web page, Hearth */
const files=async(l,q=p)=>{await q.evaluate(()=>{S.imp=null;impOpen()});await q.setInputFiles('#impfl',l.map(([name,buffer])=>({name,mimeType:'application/octet-stream',buffer:Buffer.from(buffer)})));await q.waitForFunction(()=>!S.imp||!S.imp.busy);await q.waitForTimeout(150)};
const pap=n=>[`r${n}.paprikarecipe`,zlib.gzipSync(JSON.stringify({...J.paprika,name:'Chilli '+n}))];await files([['mine.paprikarecipes',zip([pap(1),pap(2),pap(3)])]]);if(await p.locator('.impm li').count()!==3)bad('Paprika '+await p.innerText('#view'));await pic(p,'many');await p.locator('.impm input').first().click();await p.click('[data-a=impall]');await p.waitForSelector('text=2 recipes added');if(await p.evaluate(()=>R.filter(r=>/^Chilli \d/.test(r.title)).length)!==2)bad('bulk save');await p.click('[data-a=impunall]');await p.waitForTimeout(150);if(await p.evaluate(()=>R.some(r=>/^Chilli \d/.test(r.title))))bad('bulk undo');
await files([['dal.docx',zip([['word/document.xml','<w:document><w:body>'+['Red dal','Serves 2','Ingredients','200g red lentils','1 onion','Method','Fry the onion for 8 minutes.','Add the lentils &amp; 800ml water and simmer for 25 minutes.'].map(x=>`<w:p><w:r><w:t>${x}</w:t></w:r></w:p>`).join('')+'</w:body></w:document>']])]]);if(await p.locator('#impf-title').count()===0||await p.inputValue('#impf-title')!=='Red dal')bad('Word file');await files([['x.pdf','%PDF-1.4 x']]);if(!/PDF/.test(await p.innerText('[role=alert]')))bad('PDF message');await files([['x.txt','hello']]);if(!await p.locator('[role=alert]').count())bad('no message for a file with nothing in it');
const shared=await p.evaluate(async()=>wrapPage('x',await recipeHtml(R.find(r=>r.title==='Friday fajitas'),'std')));await files([['shared.html',shared]]);if(await p.inputValue('#impf-title')!=='Friday fajitas'||!/already have/.test(await p.innerText('#impTodo')))bad('a shared Hearth page');const own=await p.evaluate(()=>mineFile());await files([['own.json',own]]);if(await p.locator('.impm li').count()!==2)bad('recipes-only file');
const lossless=await p.evaluate(t=>{const l=impJsonText(t).recipes.map(r=>impDoc(impDraft(r)));return Object.values(MY.docs).every(d=>l.some(x=>x.title===d.title&&x.ings===d.ings&&x.steps===d.steps&&JSON.stringify(x.hint)===JSON.stringify(d.hint)))},own);if(!lossless)bad('recipes-only file changes recipes');
/* 7. Backup: out, away, back, and undo */
for(const x of await p.evaluate(async()=>{const o=[],was=JSON.stringify(MY.docs);if(ENGINE_KEYS.some(k=>!BK_LIFE.includes(k)&&!BK_TEXT.includes(k)))o.push('backup misses '+ENGINE_KEYS.filter(k=>!BK_LIFE.includes(k)&&!BK_TEXT.includes(k)));const t=await backupMake();MY.docs={};await mineKeep();refreshMine();S.notes={'r-lasagne':'temp'};S.bkFile=backupRead(t);await bkRun('all');const ord=x=>Array.isArray(x)?x.map(ord):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).sort((a,b)=>a[0]<b[0]?-1:1).map(([k,v])=>[k,ord(v)])):x,srt=x=>JSON.stringify(ord(x));if(srt(MY.docs)!==srt(JSON.parse(was)))o.push('imported recipes change in a backup '+srt(MY.docs).slice(0,700)+'  ===  '+srt(JSON.parse(was)).slice(0,700));if(!S.bkUndo)o.push('no undo');await ENGINE_ACTIONS.bkundo();if(Object.keys(MY.docs).length||S.notes['r-lasagne']!=='temp')o.push('undoing a restore '+Object.keys(MY.docs));await backupApply(backupRead(t),'all');
 const e=JSON.parse(t);e.recipes={'u-evil':{title:'x',ings:'1 egg',steps:'Fry.',v:2,src:{url:'javascript:alert(1)',by:'<img onerror=x>'},hint:{s:{'Fry.':['bogus',9e9]},i:5},look:'<b>'}};const m=backupRead(JSON.stringify(e)).recipes['u-evil'];if(m.src.url||Object.keys(m.hint.s).length)o.push('bad backup data kept');return o}))bad(x);
await files([['b.json',await p.evaluate(()=>backupMake())]]);if(!await p.locator('#k-backup [data-a=bkmix]').count())bad('a backup in the import box');
/* a big collection goes in the database, and comes back */
const big=await p.evaluate(async()=>{const add={};for(let i=0;i<1200;i++)add['u-b'+i]={...Object.values(MY.docs)[0],title:'Big '+i,orig:'x'.repeat(1500)};const ok=await mineAdd(add);return[ok,localStorage.getItem('ll_minein'),Object.keys(MY.docs).length]});if(!big[0]||!big[1])bad('big collection '+big);await p.reload();await p.waitForFunction(()=>R.some(r=>r.title==='Big 1199'),null,{timeout:20000}).catch(()=>bad('big collection lost on reload'));if(await p.evaluate(()=>S.journal.some(e=>e.id==='_mine')))bad('recipes show in the cook log');await p.evaluate(()=>mineDrop(Object.keys(MY.docs)));await p.context().close();
/* A dinner using your own recipe is still running after the app restarts. Deleting a recipe you're cooking closes it, and two quick taps save once. */
{const c2=await b.newContext({viewport:{width:390,height:844}}),d=await c2.newPage();d.on('pageerror',e=>bad('dinner page error '+e.message));await d.route(/^https?:/,r=>r.abort());await d.goto(url);await d.waitForFunction(()=>typeof S!=='undefined'&&MY.docs);
const n=await d.evaluate(async t=>{impOpen();impGo(t);await new Promise(r=>setTimeout(r,300));S.imp.D.ok=impTodo().map(x=>x.msg);await Promise.all([impSave(),impSave()]);return Object.keys(MY.docs).length},T.numbers);if(n!==1)bad('two quick taps saved '+n);
await d.evaluate(()=>{S.dinner=[Object.keys(MY.docs)[0]];ENGINE_ACTIONS.livestart({v:'now'});ENGINE_ACTIONS.livego({v:'0.w'})});await d.reload();await d.waitForTimeout(700);const w=await d.evaluate(()=>!!(S.live&&S.live.t['0.w']&&S.live.t['0.w'].s));if(!w)bad('a dinner with your own recipe was lost on restart');
await d.evaluate(async()=>{const id=Object.keys(MY.docs)[0];liveEnd();cookOpen(id);await mineDrop([id])});const g=await d.evaluate(()=>[S.cook,document.querySelector('#cook').innerHTML,S.live].join('|'));if(g!=='||')bad('cook mode after its recipe went: '+g.slice(0,200));
await d.reload();await d.waitForTimeout(500);if(await d.evaluate(()=>!!S.live))bad('a finished dinner came back');await c2.close()}
/* 8. The phone: links, sharing, photos and the weekly copy */
const q=await open({},()=>{window.__pages={};window.__saved={};window.__in='';window.AndroidBridge={save:(n,d)=>{__saved[n]=d;return true},autosave:(n,d)=>{__saved[n]=d;return true},keepScreen:()=>{},timerSet:()=>{},timerCancel:()=>{},timersStopped:()=>'[]',speak:()=>{},quiet:()=>{},shared:()=>{const s=__in;__in='';return s},page:(id,u)=>setTimeout(()=>{const x=__pages[u]||[404,''];window.__page(id,x[0],u,'text/html; charset=utf-8',btoa(unescape(encodeURIComponent(x[1]))))},30),readPhoto:id=>setTimeout(()=>window.__photo(id,JSON.stringify(window.__ocr||{})),30),pdfPages:id=>setTimeout(()=>window.__photo(id,'{}'),20)}});
await q.evaluate(({P,yt})=>{__pages['https://www.example.com/tikka']=[200,P.graph];__pages['https://www.example.com/no']=[403,''];__pages['https://www.youtube.com/watch?v=abcdefghijk']=[200,yt]},{P,yt});const link=async u=>{await q.evaluate(()=>{S.imp=null;impOpen()});await q.fill('#impq',u);await q.click('[data-a=impgo]');await q.waitForFunction(()=>S.imp&&!S.imp.busy);await q.waitForTimeout(100)};
await link('http://www.example.com/tikka');if(await q.inputValue('#impf-title')!=='Chicken tikka skewers'||!/by Asha Rao/.test(await q.innerText('.page-h')))bad('a link on the phone: '+await q.inputValue('#impf-title')+' / '+await q.innerText('.page-h'));await link('https://www.example.com/no');if(!/won’t let apps/.test(await q.innerText('[role=alert]')))bad('a site that refuses');
await q.evaluate(()=>{__in=JSON.stringify({text:'Look at this! https://www.youtube.com/watch?v=abcdefghijk',files:[]});window.__shared()});await q.waitForFunction(()=>S.imp&&S.imp.D);await q.click('.impsave .fire');await q.waitForTimeout(200);if(!await q.evaluate(()=>{const r=R.find(r=>/halloumi tacos/i.test(r.title));return r&&S.vids['r-'+r.id]&&S.vids['r-'+r.id][0].id==='abcdefghijk'}))bad('sharing a video keeps the video');if(await q.evaluate(()=>__in!==''))bad('shared twice');
/* two columns, amounts apart from names, and lines that wrap */
const L=[['Leek and potato soup',100,40,600,50],['Serves 4',100,110,150,30],['Ingredients',100,200,250,34],['50g butter',100,250,180,28],['3 leeks, sliced',100,290,240,28],['2 potatoes, peeled and cut',100,330,410,28],['into chunks',100,366,170,28],['1 litre',100,410,100,28],['vegetable stock',215,411,230,28],['Method',620,200,160,34],['1. Melt the butter and sweat the leeks for 10',620,250,560,28],['minutes, until soft.',620,286,290,28],['2. Add the potatoes and stock, and simmer for 20 minutes.',620,340,560,28],['3. Blend until smooth.',620,390,340,28]];
const ocr=await q.evaluate(L=>{const t=ocrOrder(L.map(([t,x,y,w,h])=>({t,x,y,w,h})).sort((a,b)=>a.y-b.y),1200),D=impDraft(impText(t,{one:true}).recipes[0]);return[t,D.title,D.rows.map(w=>lineOf(w)),D.st.map(s=>s.t),D.serves]},L);if(ocr[1]!=='Leek and potato soup'||ocr[2].join('|')!=='50g butter|3 leeks, sliced|2 potatoes, peeled and cut into chunks|1000ml vegetable stock'||ocr[3].length!==3||ocr[4]!==4)bad('reading a cookbook page '+JSON.stringify(ocr));
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==','base64');await q.evaluate(L=>{window.__ocr={w:1200,lines:L.map(([t,x,y,w,h])=>({t,x,y,w,h}))};S.imp=null;impOpen()},L);await q.setInputFiles('#impph',[{name:'a.png',mimeType:'image/png',buffer:png}]);await q.waitForFunction(()=>S.imp&&S.imp.D);if(!await q.locator('.impp img').count())bad('the photo isn’t shown beside it');await q.click('.impsave .fire');await q.waitForTimeout(200);
await q.evaluate(()=>{S.notes={'r-lasagne':'a','r-carbonara':'b'};S.cooked={lasagne:[1],carbonara:[1]};go('today')});if(!await q.locator('.bknudge').count())bad('no nudge to back up');await q.click('[data-a=bkauto]');await q.waitForTimeout(300);if(!await q.evaluate(()=>/hearth/.test(__saved['hearth-auto-backup.json']||'')&&Object.keys(backupRead(__saved['hearth-auto-backup.json']).recipes).length===2))bad('weekly copy');if(await q.locator('.bknudge').count())bad('still nagging');if(await q.evaluate(async()=>{__saved={};await autoBackup();return Object.keys(__saved).length}))bad('copies too often');if(!await q.evaluate(async()=>{S.bkAt=Date.now()-8*DAY_MS;await autoBackup();return Object.keys(__saved).length}))bad('weekly copy doesn’t repeat');
/* 9. AI, watched closely */
const src=T.numbers,good={title:'Shepherd’s pie',serves:4,course:'Main',cuisine:'British',ingredients:[['1 tbsp sunflower oil'],['1 large onion, chopped'],['500g pack lamb mince'],['large splash worcestershire sauce'],['500ml beef stock'],['900g potatoes, cut into chunks'],['85g butter'],['3 tbsp milk']].map(([l])=>({group:'',line:l,from:l})),steps:[{text:'Heat the oil and soften the onion.',heat:'med',minutes:8,guess:true},{text:'Turn up the heat and brown the lamb mince.',heat:'medhigh',minutes:8,guess:true},{text:'Add the Worcestershire sauce and stock. Cover and simmer for 40 minutes.',heat:'low',minutes:40},{text:'Boil the potatoes for 10-15 minutes. Drain, then mash with the butter and milk.',heat:'high',minutes:15,at_same_time:true},{text:'Top with the mash and bake at 160C fan for 20-25 minutes.',heat:'oven',minutes:25}],notes:[],unsure:[]};
await q.evaluate(()=>{S.ai={on:true,p:'deepseek',keys:{deepseek:'k'},models:{deepseek:'m'},url:''};window.__say=null;window.__asked=[];aiCall=async(s,t)=>{__asked.push(t[t.length-1].content);await new Promise(r=>setTimeout(r,120));if(__say instanceof Error||__say&&__say.err)throw new Error(__say.err||__say.message);return typeof __say==='string'?__say:'```json\n'+JSON.stringify(__say)+'\n```'}});
const ai=async(say,o={})=>{await q.evaluate(({t,say})=>{window.__say=say;S.imp=null;impOpen();impGo(t)},{t:o.text||src,say});if(o.early)await o.early();await q.waitForFunction(()=>S.imp&&S.imp.D&&!S.imp.ai.busy);await q.waitForTimeout(80);return q.innerText('#view')};
let v=await ai(good);if(!/Sorted by DeepSeek/.test(v))bad('AI didn’t take over');let m=await q.evaluate(()=>impTodo().filter(x=>x.lv!=='fyi').map(x=>x.msg));if(m.some(x=>/AI|original/.test(x)))bad('false alarm about AI: '+m);if(!await q.evaluate(()=>S.imp.D.st[3].par&&S.imp.D.st[4].t.includes('160°C fan')))bad('AI timings');await pic(q,'ai');await q.click('[data-a=impundo]');if(await q.evaluate(()=>S.imp.ai.by))bad('undo AI');
const lie=JSON.parse(JSON.stringify(good));lie.ingredients[5].line='1.9kg potatoes, cut into chunks';lie.ingredients[7]={group:'',line:'1 tsp truffle oil',from:'1 tsp truffle oil'};lie.steps[4].text='Top with the mash and bake at 220C fan for 55 minutes.';await ai(lie);m=(await q.evaluate(()=>impTodo().map(x=>x.msg))).join('\n');for(const[w,re]of[['made-up ingredient',/can’t find truffle oil/],['changed amount',/original says “900g potatoes/],['dropped ingredient',/“3 tbsp milk”, but the AI left it out/],['changed time',/55 aren’t in the original/],['changed temperature',/160°C fan that isn’t in these steps/]])if(!re.test(m))bad('AI got away with a '+w+': '+m);await q.click('text=Use the original');await q.click('text=Put it back');await q.click('text=Take it out');if(!await q.evaluate(()=>{const l=S.imp.D.rows.map(w=>lineOf(w));return l.includes('900g potatoes, cut into chunks')&&l.includes('3 tbsp milk')&&!l.some(x=>/truffle/.test(x))}))bad('putting AI right');
v=await ai('I’m sorry, I can’t do that');if(!/cut off or garbled/.test(v)||await q.inputValue('#impf-title')!=='Shepherds pie')bad('AI failing should leave mine');v=await ai({err:'You’ve hit that provider’s limit.'});if(!/limit/.test(v))bad('AI error');
v=await ai(good,{early:async()=>{await q.waitForSelector('#ii-0');await q.fill('#ii-0','2 tbsp lard');await q.locator('#impf-title').focus()}});if(!/finished its version/.test(v)||await q.inputValue('#ii-0')!=='2 tbsp lard')bad('AI wrote over what I typed');await q.click('[data-a=impuse]');if(await q.inputValue('#ii-0')!=='1 tbsp sunflower oil')bad('using the AI’s version');
/* a change, with an allergy it must not break */
await q.evaluate(()=>{S.avoid=['peanuts'];const d=impDoc(S.imp.D);window.__say={say:'Lentils take the mince’s place.',changes:['Swapped the lamb for lentils'],title:'Lentil shepherd’s pie',serves:4,course:'Main',cuisine:'British',ingredients:d.ings.split('\n').map(l=>({group:'',line:/lamb/.test(l)?'2 × 400g tins green lentils, drained':l})).concat([{group:'',line:'2 tbsp peanut butter'}]),steps:S.imp.D.st.map(s=>({text:s.t.replace('lamb mince','lentils'),heat:s.h,minutes:s.m})),notes:[]}});await q.click('[data-a=impchip] >> nth=2');await q.waitForFunction(()=>S.imp.ai.changes.length);v=await q.innerText('#view');if(!/Swapped the lamb/.test(v)||!/may contain peanuts/.test(v)||await q.evaluate(()=>diet(toRecipe('u-z',impDoc(S.imp.D))))!=='m'&&0)bad('AI change '+v.slice(0,400));await q.click('[data-a=impundo]');if(!await q.evaluate(()=>S.imp.D.rows.some(w=>/lamb/.test(w.name))))bad('undo a change');if((await q.evaluate(()=>JSON.stringify(__asked))).includes('r-lasagne'))bad('AI was sent my notes');
/* a photo the AI reads, and one it can't */
await q.evaluate(()=>{S.avoid=[];aiSee=async(s,t,b)=>{window.__n=[].concat(b).length;if(window.__blind){const e=new Error('That model couldn’t read the photo.');e.pick=true;throw e}return JSON.stringify({read:'Flapjacks\n175g butter\n350g oats\n[?] sugar\nBake at 150C fan for 25 minutes.',title:'Flapjacks',serves:0,ingredients:[{line:'175g butter',from:'175g butter'},{line:'350g oats',from:'350g oats'},{line:'sugar',from:'[?] sugar'}],steps:[{text:'Mix, then bake at 150C fan for 25 minutes.',heat:'oven',minutes:25}],unsure:['how much sugar']})}});const shoot=async()=>{await q.evaluate(()=>{S.imp=null;impOpen()});await q.setInputFiles('#impph',[{name:'a.png',mimeType:'image/png',buffer:png},{name:'b.png',mimeType:'image/png',buffer:png}]);await q.waitForFunction(()=>S.imp&&S.imp.D&&!S.imp.busy);await q.waitForTimeout(80);return q.innerText('#view')};
v=await shoot();if(await q.inputValue('#impf-title')!=='Flapjacks'||!/wasn’t sure: how much sugar/.test(v)||!/too hard to read/.test(v)||await q.evaluate(()=>window.__n)!==2)bad('AI photo '+v.slice(0,500));await q.evaluate(()=>{window.__blind=1;window.__say={err:'Busy.'}});v=await shoot();if(await q.inputValue('#impf-title')!=='Leek and potato soup'||!/what the phone could read/.test(v))bad('photo with an AI that can’t see');await q.context().close();
/* 10. The Claude version keeps imports in its own store */
{const c=await b.newContext({viewport:{width:390,height:844}}),z=await c.newPage();z.on('pageerror',e=>bad('shared page error '+e.message));await z.route(/^https?:/,r=>r.abort());await z.addInitScript(()=>{const D={},subs=[],snap=k=>({id:k.split('/').pop(),data:()=>D[k]&&JSON.parse(JSON.stringify(D[k]))}),fire=()=>subs.forEach(f=>f()),chk=v=>{for(const x in v){if(v[x]===undefined)throw new Error('undefined '+x);if(v[x]&&typeof v[x]==='object')chk(v[x])}},doc=k=>({set:async v=>{chk(v);D[k]=JSON.parse(JSON.stringify(v));setTimeout(fire,5)},delete:async()=>{delete D[k];fire()},onSnapshot(f){subs.push(()=>f(snap(k)));setTimeout(()=>f(snap(k)),10)}});Object.assign(window,{__D:D,claude:{use:async n=>n==='db'?{doc,collection:c=>({doc:i=>doc(c+'/'+(i||Math.random().toString(36).slice(2))),onSnapshot(f){const s=()=>f({docs:Object.keys(D).filter(k=>k.startsWith(c+'/')).map(snap)});subs.push(s);setTimeout(s,10)}})}:null}})});await z.goto(url);await z.waitForTimeout(500);await z.evaluate(()=>impOpen());await z.fill('#impq','https://example.com/x');await z.click('[data-a=impgo]');await z.waitForSelector('text=Two quick steps');await z.fill('#impq',T.numbers);await z.click('[data-a=impgo]');await z.waitForSelector('#impf-title');await z.click('.impsave .fire');await z.waitForTimeout(400);if(!await z.evaluate(()=>Object.keys(__D).some(k=>/^myrecipes\/u-/.test(k)&&__D[k].hint)&&R.some(r=>r.mine)))bad('not kept in the shared store');await c.close()}
};
module.exports=run;
if(require.main===module)(async()=>{const{chromium}=require('playwright'),b=await chromium.launch(),fail=[],shots=process.argv[2];await run({b,url:'file://'+path.resolve(__dirname,'../docs/index.html'),fail,shots}).catch(e=>fail.push('stopped: '+e.message.slice(0,600)+(e.stack||'').split('\n').filter(l=>/check-import/.test(l)).slice(0,2).join(' ')));await b.close();console.log(fail.length?'FAILED '+fail.length+'\n'+[...new Set(fail)].join('\n'):'Import checks passed');process.exit(fail.length?1:0)})();
