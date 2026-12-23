/* INGREDIENT HEROES, BASKET, SAUCES, TECHNIQUE GUIDES */
const H = [
{id:'chicken',name:'Chicken thighs & breast',cat:'Poultry',note:'Bone-in thighs are usually the best-value protein in the chiller. Breast suits lean cooking, if you stop it drying out.',reg:{US:'Bone-in thighs, or boneless breast.',EU:'Haut de cuisse, filet de poulet.',ASIA:'Whole leg, deboned with skin on.',LATAM:'Contramuslo con hueso, pechuga.'},
 rules:[['Cold pan, skin down','Start thighs in a cold, dry pan on medium-low for about 14 minutes. Fat melts out before the skin colours.'],['Thighs want more heat than breast','Collagen softens at higher temperatures, so thigh is better near 80°C. Breast toughens if left there.'],['Velvet lean meat','A short bicarbonate soak, rinsed off, holds water in sliced breast.']],
 elev:[['French Cooking Academy','Deglaze with wine, add stock, take off the heat, then whisk in Dijon and cold butter.'],['Andy Cooks','Glaze the crisp skin with sriracha, honey and soy for the last minute.']]},
{id:'mince',name:'Beef & pork mince',cat:'Meat chiller',note:'Buy 15–20% fat for flavour, or 5% for lean meals. Lean mince benefits from a little oil and a hard sear.',reg:{US:'80/20 ground chuck.',EU:'Viande hachée 15–20% MG.',ASIA:'Coarse-ground pork or beef.',LATAM:'Carne molida especial.'},
 rules:[['Sear it like a slab','Press the whole pack flat into a very hot pan and leave it for 4 minutes. Break it up once it has a crust.'],['Water is the enemy','Stirring early lets water pool and boil the meat. Crowded pans do the same.']],
 elev:[['Andy Cooks','Crisp the mince like bacon bits, then bloom garlic, ginger and chilli in the fat.'],['Adam Byatt','Brown hard in a wide casserole for depth, then cook long and gently.']]},
{id:'steak',name:'Rump & ribeye steak',cat:'Meat chiller',note:'Rump gives more beefiness, ribeye gives more fat. Own-label matured steaks are good value.',reg:{US:'USDA Choice ribeye, strip or top sirloin.',EU:'Entrecôte or rumsteck.',ASIA:'Australian ribeye or sirloin.',LATAM:'Bife de chorizo or ojo de bife.'},
 rules:[['Flip often','Turning every 30 seconds gives an even interior and a thinner grey band. It also cooks faster.'],['Butter goes in late','Milk solids scorch at searing temperatures. Sear in oil first, then baste for the last minute.'],['Slice across the grain','Short fibres chew tender. On rump, check the grain direction before you slice.']],
 elev:[['Andy Cooks','Whisk sriracha, lime and soy into the brown butter left in the pan.'],['French Cooking Academy','Build a peppercorn sauce on the fond with brandy, stock and double cream.']]},
{id:'duck',name:'Duck breast',cat:'Poultry',note:'Twin packs are often good value. Save the fat, which is excellent on potatoes.',reg:{US:'Pekin or Moulard (magret).',EU:'Magret de canard.',ASIA:'Fresh duck breast fillets.',LATAM:'Magret de pato.'},
 rules:[['Score, then start cold','A 5mm grid through the fat only, then skin-down in a cold, dry pan for 10–12 minutes.'],['Cook it through unless you choose otherwise','FSA guidance is to cook duck through, so 70°C for 2 minutes is our default.']],
 elev:[['French Cooking Academy','Deglaze with orange juice and stock, then finish with a little cold butter.']]},
{id:'pork',name:'Pork belly & loin',cat:'Meat chiller',note:'Sliced belly is cheap and forgiving. Loin steaks need care not to dry out.',reg:{US:'Sliced pork belly, thick chops.',EU:'Poitrine de porc, côte de porc.',ASIA:'Samgyeopsal.',LATAM:'Panceta, chuleta.'},
 rules:[['Render belly with water','Start in 100ml cold water. It boils away and the pork fries in its own fat.'],['Stand chops on their fat','Tongs, fat edge down, for 90 seconds, then sear flat.'],['Pork is cooked through','FSA guidance is no pink. Salting ahead and resting help keep it juicy.']],
 elev:[['French Cooking Academy','Make a charcutière sauce from cornichons, Dijon, white wine and butter.']]},
{id:'salmon',name:'Salmon & white fish',cat:'Fish',note:'Standard twin packs work well. Frozen fillets thawed in the fridge are fine.',reg:{US:'Skin-on Atlantic or Coho.',EU:'Pavé de saumon.',ASIA:'Skin-on salmon, or mackerel.',LATAM:'Salmón con piel.'},
 rules:[['Do most of it on the skin','Press flat for 15 seconds, then leave until the pale line climbs three-quarters of the way.'],['White curds mean overcooked','That’s albumin pushed out as muscle fibres tighten. Take it off sooner next time.']],
 elev:[['Fallow','Rest fish skin-up, and use every trim. Fallow turned a discarded cod’s head into one of its best sellers.']]},
{id:'tofu',name:'Tofu',cat:'Chilled, plant protein',note:'Extra-firm blocks are now in most big supermarkets. Silken tofu is a different product for sauces.',reg:{US:'Extra-firm tofu.',EU:'Tofu nature ferme.',ASIA:'Momen tofu.',LATAM:'Tofu firme.'},
 rules:[['Dry the surface','Press for at least 10 minutes, or use the extra-firm kind that needs less. Water stops browning.'],['Tear, don’t cube','Rough edges give more surface to crisp. A dusting of cornflour dries the outside further.'],['Season hard','Tofu is mild. Salt it, then sauce it after it’s crisp.']],
 elev:[['Alfie Cooks','Treat vegetables and tofu with the same care as meat: real browning, big sauces, no apologies.']]},
{id:'chickpeas',name:'Chickpeas, tinned & dried',cat:'Tins & pulses',note:'A 400g tin holds about 240g drained, roughly what 100g of dried gives you.',reg:{US:'Canned or dried chickpeas.',EU:'Pois chiches.',ASIA:'Tinned chickpeas, or chana.',LATAM:'Garbanzos.'},
 rules:[['Tinned is already cooked','It only needs 5–10 minutes to take on flavour. Long simmering just turns it soft.'],['Dried needs a soak','Salted water overnight, then 60–90 minutes’ gentle simmer.'],['Keep the liquid','It thickens stews and can be whipped like egg white.']],
 elev:[['Alfie Cooks','Fry paste and spices before the tomatoes for a stew that tastes long-cooked.']]},
{id:'beans',name:'Cannellini & butter beans',cat:'Tins & pulses',note:'Tins are in every convenience store. Jarred Spanish beans are a nice upgrade.',reg:{US:'Cannellini or Great Northern.',EU:'Haricots blancs, ceci.',ASIA:'Tinned white beans.',LATAM:'Porotos blancos.'},
 rules:[['Keep half the tin liquid','Boil it with fat and a spoon of crushed beans, and it thickens to a creamy sauce in 4 minutes.']],
 elev:[['Adam Byatt','Simmer beans in rendered smoked pancetta fat with rosemary and crushed garlic.']]},
{id:'lentils',name:'Lentils',cat:'Tins & pulses',note:'Red lentils collapse. Green, brown and Puy lentils hold shape.',reg:{US:'Red, brown or French green lentils.',EU:'Lentilles corail, lentilles vertes.',ASIA:'Masoor dal.',LATAM:'Lentejas.'},
 rules:[['No soak needed','Red lentils cook in about 20 minutes. Rinse off dusty starch first.'],['Finish with hot fat','A tarka added at the end keeps the spices bright.']],
 elev:[['Alfie Cooks','Stack umami with miso, soy and tomato to give lentils the depth of a meat ragù.']]},
{id:'eggs',name:'Eggs',cat:'Dairy & chilled',note:'Buy Lion-stamped eggs in the UK if you’re serving runny yolks to anyone pregnant or vulnerable.',reg:{US:'Pasteurised eggs for runny yolks.',EU:'Œufs frais.',ASIA:'Fresh eggs.',LATAM:'Huevos frescos.'},
 rules:[['Low and short','Whites set around 62–65°C, and yolks thicken just above. Gentle heat keeps both tender.']],
 elev:[['Kenji López-Alt','Sieve eggs before poaching to lose the loose white that causes wisps.']]},
{id:'cabbage',name:'Hispi cabbage & Tenderstem',cat:'Fruit & veg',note:'Pointed hispi is sweeter than round cabbage and in most supermarkets.',reg:{US:'Conehead or Savoy cabbage; broccolini.',EU:'Chou pointu; Spitzkohl.',ASIA:'Taiwanese flat cabbage; gai lan.',LATAM:'Repollo tierno.'},
 rules:[['Char first, then steam-glaze','Keep the root on. Hard colour on a dry cut face, then add butter and stock to finish.']],
 elev:[['Fallow','Fallow’s approach is to use the whole plant and build umami. Try a savoury butter of Marmite and soy over charred wedges.']]},
{id:'mushrooms',name:'Chestnut mushrooms',cat:'Fruit & veg',note:'Brown chestnut mushrooms have a firmer texture and more flavour than white cup.',reg:{US:'Cremini.',EU:'Champignons bruns.',ASIA:'Shimeji or king oyster.',LATAM:'Champiñones portobello.'},
 rules:[['Fry dry, then add fat','No oil for the first 4–5 minutes. Water leaves, then butter can brown.'],['Crowding means steaming','Use a wide pan, or cook in batches.']],
 elev:[['Fallow','Its signature parfait caramelises mushrooms in butter until almost dry, then seasons with soy and mirin.'],['Kitchen shortcut','½ tsp Marmite with 1 tsp soy and foaming butter glazes any seared mushroom.']]},
{id:'cauliflower',name:'Cauliflower',cat:'Fruit & veg',note:'Don’t bin the leaves. They roast into crisps.',reg:{US:'Cauliflower.',EU:'Chou-fleur.',ASIA:'Cauliflower.',LATAM:'Coliflor.'},
 rules:[['Steam, then roast','A whole head needs a head start in steam, or the outside burns first.']],
 elev:[['Alfie Cooks','Make it the centrepiece with a bold sauce and something crunchy.']]},
{id:'aubergine',name:'Aubergine',cat:'Fruit & veg',note:'Modern varieties don’t need salting for bitterness.',reg:{US:'Eggplant.',EU:'Aubergine.',ASIA:'Japanese or Chinese eggplant.',LATAM:'Berenjena.'},
 rules:[['Cook until collapsed','Undercooked aubergine is squeaky. It should almost lose its shape.'],['Roast rather than fry','Dry heat collapses the sponge, so it needs less oil.']],
 elev:[['Alfie Cooks','Glaze with miso and maple under a hot grill.']]},
{id:'potatoes',name:'Maris Piper potatoes',cat:'Fruit & veg',note:'The British all-rounder. Floury enough to roast, sturdy enough to slice.',reg:{US:'Yukon Gold or Russet.',EU:'Bintje or Agria.',ASIA:'Dutch Cream.',LATAM:'Papa blanca.'},
 rules:[['Bicarb in the water','Alkaline water breaks down surface pectin. Shake to make a starchy paste, and it roasts into a crust.']],
 elev:[['Adam Byatt','Layer unrinsed slices under slow-roasting meat, boulangère style, to catch the fat.']]},
{id:'halloumi',name:'Halloumi',cat:'Dairy & chilled',note:'225g blocks are everywhere. Reduced-fat versions fry well too.',reg:{US:'Halloumi or queso para freír.',EU:'Halloumi.',ASIA:'Paneer, or pressed tofu.',LATAM:'Queso coalho.'},
 rules:[['Soak off salt','10 minutes in warm water reduces the saltiness. Dry it well before frying.'],['Eat it hot','It turns rubbery as it cools.']],
 elev:[['Andy Cooks','Add honey, sriracha and lemon to the pan for the last 30 seconds.']]},
{id:'sauces',name:'Bottled sauces',cat:'Sauces & condiments',note:'Sriracha, soy, hoisin, mayo, chilli crisp and pesto are all easily found.',reg:{US:'Sriracha, chili crisp, Kewpie or Duke’s mayo.',EU:'Sriracha, harissa, Dijon.',ASIA:'Gochujang, sambal, oyster sauce.',LATAM:'Sriracha, ají amarillo, chimichurri.'},
 rules:[['Bloom before serving','Warming a sauce in the pan with resting juices softens harsh vinegar and rounds the chilli.'],['Whisk in cold butter off the heat','Many bottled hot sauces contain xanthan gum, which helps hold a butter glaze together.']],
 elev:[['Fallow','Fallow makes its own sriracha, brining cod’s heads in it and finishing with sriracha butter. Bottled sauce and butter is a fair home version.']]}
];

const BASKET = {
 protein:[
 ['chicken','Chicken thighs','Skin-down in a cold, dry pan on medium-low for 14 minutes. Flip for 5 more, to at least 75°C near the bone.'],
 ['steak','Rump or ribeye','Very hot pan, flip every 30 seconds for 3 minutes, butter for the last minute. Pull at 52°C and rest for 5 minutes.'],
 ['salmon','Salmon','Press skin-down in hot oil for 15 seconds, cook for 5 minutes, flip until opaque and flaking.'],
 ['mince','Mince','Press flat into a very hot pan and leave for 4 minutes. Break up and fry until no pink remains.'],
 ['duck','Duck breast','Score, then skin-down in a cold, dry pan for 12 minutes. Flip and cook to 70°C for 2 minutes.'],
 ['pork','Pork belly or chop','Belly: boil in 100ml water for 8 minutes, then crisp. Chop: render the fat edge, then sear to 70°C.'],
 ['tofu','Tofu','Press, tear, dust with cornflour, fry in plenty of hot oil for 8 minutes.'],
 ['chickpeas','Chickpeas','Fry drained, dried chickpeas in oil for 6–8 minutes until they crackle, or simmer in the sauce with their liquid.'],
 ['beans','White beans','Keep half the liquid. Crush a spoonful in the pan with fat, and boil for 3 minutes.'],
 ['halloumi','Halloumi','Soak slices in warm water for 10 minutes, dry, then sear for 2 minutes per side.'],
 ['eggs','Eggs','Fry in plenty of hot fat until lacy, or poach gently for 3 minutes.']],
 veg:[
 ['cabbage','Hispi or Tenderstem','Keep the root on. Char cut-side down for 3 minutes in the protein’s fat, then add a splash of stock and cover for 1 minute.'],
 ['mushrooms','Chestnut mushrooms','Dry-fry for 4 minutes until they squeak, then add fat and garlic.'],
 ['potatoes','Maris Pipers','Boil chunks with ½ tsp bicarb for 8 minutes, shake, and roast at 200°C fan for 40 minutes.'],
 ['noodles','Noodles or pasta','Cook in a small pan of salted water. Keep 80ml starchy water for the sauce.'],
 ['peas','Frozen peas','Add to the deglazed pan for 90 seconds. Crush a third to thicken.'],
 ['cauliflower','Cauliflower','Cut into florets. Roast with oil and salt at 210°C fan for 25 minutes.'],
 ['aubergine','Aubergine','Cut into chunks, oil and roast at 200°C fan for 25 minutes until collapsed.']],
 sauce:[
 ['sriracha','Sriracha, honey, lime','Off the heat, whisk 1 tbsp sriracha, 1 tbsp honey, 2 tbsp water, lime juice and 25g cold butter.','Use maple and 1 tbsp oil instead of honey and butter.'],
 ['chilli','Chilli crisp, soy, peanut','Whisk 1 tbsp peanut butter, 1 tbsp soy, 1 tbsp chilli crisp and 50ml hot starchy water.','Already vegan.'],
 ['charcutiere','Dijon and cornichon','Soften onion in the fond, deglaze with wine and brine, add stock. Off the heat, add Dijon, butter and gherkins.','Use vegetable stock and vegan butter.'],
 ['marmite','Marmite butter','Bubble 100ml stock with ½ tsp Marmite and 1 tsp soy, then swirl in 35g cold butter.','Use olive oil and a little miso for the butter.'],
 ['hoisin','Hoisin and ginger','Fry ginger and garlic for 30 seconds. Add 1½ tbsp hoisin, 1 tbsp soy, vinegar and 50ml water. Reduce until sticky.','Already vegan, if your hoisin is. Check the label.'],
 ['pesto','Pesto and cream','Off the heat, stir 2 tbsp pesto with 60ml starchy water and 2 tbsp double cream.','Use a vegan pesto and oat cream.'],
 ['tahini','Tahini lemon','Whisk 2 tbsp tahini, lemon juice, grated garlic and cold water until it pours.','Already vegan.']]
};

const SAUCES = [
 {id:'beurre',name:'Sriracha beurre monté',src:'Bottled-sauce shortcut',best:'Steak, chicken, salmon, halloumi, charred greens',s:['1 crushed garlic clove in the resting juices, 20 seconds','2 tbsp water or stock with the juice of ½ lime','1½ tbsp sriracha, 1 tsp soy, 1 tsp honey','Off the heat, whisk in 30g cold cubed butter'],plant:'Finish with 1 tbsp tahini or olive oil.'},
 {id:'charcutiere',name:'Sauce charcutière',src:'French Cooking Academy',best:'Pork chops, sausages, chicken',s:['1 small onion or shallot, finely sliced','60ml dry white wine, or 50ml water with 1 tbsp gherkin brine','100ml chicken stock and 1½ tsp Dijon','Off the heat, 20g cold butter, 5 cornichons in matchsticks, parsley'],plant:'Vegetable stock and vegan butter, over roast cauliflower.'},
 {id:'persillade',name:'Garlic, lemon and parsley pan sauce',src:'French bistro',best:'Chicken, white fish, steak, cauliflower',s:['2 grated garlic cloves and ½ diced onion','50ml white wine or the juice of ½ lemon','100ml stock and 1 tsp Dijon','25g cold butter or 2 tbsp double cream, and lots of parsley'],plant:'Vegetable stock and olive oil, with a spoon of bean liquid to thicken.'},
 {id:'poivre',name:'Steak au poivre',src:'French Cooking Academy',best:'Rump, ribeye, seared mushrooms',s:['1 diced shallot, 1½ tsp crushed peppercorns, toasted 30 seconds','40ml brandy or whisky, away from the flame','100ml beef stock, reduced by half','50ml double cream and 15g cold butter, off the heat'],plant:'Oat cream and vegetable stock over seared mushrooms.'},
 {id:'diane',name:'High-umami Diane',src:'After Fallow’s waste-nothing thinking',best:'Steak, chicken, pork, charred hispi',s:['1 diced shallot, 60g chopped mushrooms and 1 garlic clove','1 tbsp Worcestershire sauce with 1 tsp soy','100ml stock, 1 tsp Dijon, ½ tsp Marmite','40ml double cream, 15g cold butter, parsley'],plant:'Soy for Worcestershire (which contains anchovies), and oat cream.'},
 {id:'misomaple',name:'Miso-maple glaze',src:'Alfie Cooks-style plant cooking',best:'Aubergine, tofu, cauliflower, carrots',s:['1 grated garlic clove, or none','1 tsp vinegar and 1 tsp soy','2 tbsp white miso and 1 tbsp maple syrup','Brush on and grill until bubbling'],plant:'Already vegan.'}
];

const FORMULAS = [
 {tag:'Pan sauce',title:'The sauce formula',ratio:'Fond + aromatic + 60ml acid + 100ml stock + 20g cold fat',body:'Every sauce above follows this order. Reduce each liquid before adding the next, and finish off the heat.'},
 {tag:'Umami',title:'No-miso savoury glaze',ratio:'½ tsp Marmite + 1 tsp soy + 30g butter + 60ml stock',body:'Yeast extract and soy are both high in glutamates. Bubble with butter and starchy water to glaze greens, mushrooms or noodles.'},
 {tag:'Tinned beans',title:'Bean-liquid cream',ratio:'1 tin + half its liquid + 20g fat',body:'Boil hard for 3 minutes with a spoon of crushed beans. Finish with lemon and pepper.'},
 {tag:'Mayo',title:'Aioli from a jar',ratio:'3 tbsp mayo + 1 grated garlic clove + ½ tsp acid',body:'Mayo is already an emulsion, so it takes flavour quickly. Try sriracha and lime, or Dijon and capers.'},
 {tag:'Pickle',title:'3-2-1 fast pickle',ratio:'3 parts water : 2 parts vinegar : 1 part sugar',body:'Boil, add salt, pour over sliced onion, chilli or cucumber. Ready in 30 minutes, and keeps for a week in the fridge in a clean jar.'},
 {tag:'Herb stems',title:'Herb-stem green oil',ratio:'Stems + neutral oil + pinch of salt',body:'Blitz parsley or coriander stems with oil, strain, and use within 2 days. Keep it in the fridge.'}
];

const HEAT = {
 none:['Prep',0,'—'],off:['Off',0,'0'],low:['Low',1,'2–3'],medlow:['Medium-low',2,'4'],med:['Medium',3,'5–6'],medhigh:['Medium-high',4,'7'],high:['High',5,'8–9'],oven:['Oven',0,'Oven']
};

const TEMPS = [
 ['Steak (beef, lamb)','52°C, rest 5 min','Rests to about 55°C','Surface sealed: FSA allows pink in whole cuts','Check the temperature. The finger test is unreliable.'],
 ['Chicken thigh','78°C','80°C+','70°C for 2 min','Juices clear, meat pulls from the bone.'],
 ['Chicken breast','70°C','Holds 70°C+','70°C for 2 min','Firm, juices clear, no pink.'],
 ['Duck breast','Chef: 54°C, rest 8 min','Chef: about 58°C','70°C for 2 min. FSA says cook duck through','Juices clear, no pink, for cooked through.'],
 ['Pork chop','Chef: 62°C, rest 4 min','Chef: about 65°C','70°C for 2 min. FSA says no pink','Juices clear, firm.'],
 ['Mince, burgers, sausages','72°C','72°C+','70°C for 2 min, no pink','Brown throughout, juices clear.'],
 ['Salmon','Chef: 50°C, rest 2 min','Chef: about 53°C','70°C for 2 min standard advice','Opaque, flakes under gentle pressure.'],
 ['Rolled joints, offal','72°C','72°C+','70°C for 2 min','Steaming hot throughout.'],
 ['Reheated food','Steaming throughout','—','Reheat only once','Steam from the centre, stir halfway.']
];

const RESCUE = [
 ['My butter sauce has split','Take the pan off the heat. Add 1 tbsp cold water and ½ tsp Dijon, then whisk hard for 20 seconds. Water and mustard help the fat disperse again.'],
 ['My fond burned black','Don’t deglaze. Wipe the pan with kitchen paper held in tongs. Add 15g butter and 1 tsp soy or ½ tsp Marmite, bubble for 20 seconds, then carry on.'],
 ['Mince or mushrooms are boiling in water','Tilt the pan and spoon the liquid into a mug. Turn up the heat, add 1 tsp oil, and fry until dry. Boil the liquid down and add it back.'],
 ['It’s too spicy','Capsaicin dissolves in fat. Stir in double cream, peanut butter or yoghurt. A little sugar helps.'],
 ['It’s too salty','You can’t remove salt, so dilute it. Add unsalted liquid, more beans or potato, then a little acid. Lemon helps balance what remains.'],
 ['I overcooked the meat','Slice thin across the grain. Spoon warm butter, resting juices and lemon over the cut surfaces.'],
 ['My sauce is thin','Boil it down, or off the heat whisk in a cornflour slurry: 1 tsp in 1 tbsp cold water, then bring back to a simmer.'],
 ['My sauce is too thick','Add a splash of water or pasta water, and warm through.'],
 ['My stew tastes flat','Before more salt, try a squeeze of lemon, a dash of vinegar, or a little soy.'],
 ['It stuck to the pan','Stop stirring the stuck bit into the food. Move the food to a clean pan, then deglaze the old one only if it isn’t burnt.']
];

const CHEFS = [
 ['Harold McGee','The science. On Food and Cooking is the reference behind browning, emulsions and heat.'],
 ['J. Kenji López-Alt','Tested technique. Bicarb potatoes, flipping steak, velveting.'],
 ['Fallow','Waste nothing, amplify umami. Fish heads, roots and by-products become signature dishes.'],
 ['French Cooking Academy','Classical sauces and pan work for home cooks.'],
 ['Adam Byatt','Generous, big-table cooking with confident roasting.'],
 ['Andy Cooks','Punchy, fast weekday flavour.'],
 ['Alfie Cooks','Alfie Steiner’s bold plant-based cooking: tofu mince, garlicky yoghurt, proper salads and miso-rich soups. 29 dishes here start from his kind of idea.']
];

const CRAFT = {
 heat:[['Low','2–3 of 9','Sweating, chocolate, slow eggs','A few lazy bubbles. Onions soften with no colour.'],['Medium-low','4 of 9','Rendering duck and chicken skin','A gentle, steady sizzle.'],['Medium','5–6 of 9','Softening onions, finishing sauces','An even sizzle, with slow colour.'],['Medium-high','7 of 9','Reducing, fish skin, fried tofu','Loud sizzle. Oil shimmers.'],['High','8–9 of 9','Searing, stir-frying, boiling water','Oil just smoking. A water drop skates across the pan.']],
 simmer:[['Bare simmer','about 85°C','Eggs, dal, ragù, chickpeas','A bubble every second or two at the edge.'],['Simmer','about 90–95°C','Stews, tomato sauces','Small bubbles across the surface.'],['Boil','100°C','Pasta, reducing sauces, bicarb potatoes','Big rolling bubbles. Pulses go soft and split at this level.']],
 pulse:[['Chickpeas','Tin: heat for 5–10 min','Dried: soak 8–12 hours, simmer 60–90 min','Pressure cooker from soaked: 20 min'],['Cannellini, butter beans','Tin: heat for 3–5 min','Dried: soak 8–12 hours, simmer 45–75 min','Pressure cooker from soaked: 10–15 min'],['Red kidney beans','Tin: heat for 3–5 min. Safe as is','Dried: soak at least 5 hours, then boil hard in fresh water for at least 10 min, then simmer about 60 min','Never slow-cook from raw. Low heat doesn’t destroy the toxin'],['Red lentils','Not sold tinned, usually','No soak. Simmer 15–20 min','Pressure cooker: 3–5 min'],['Green, brown or Puy lentils','Tin: heat for 3–5 min','No soak. Simmer 20–30 min','Pressure cooker: 8–10 min']],
 kit:[['Digital probe thermometer','The biggest upgrade for under £20. Every temperature in this app needs one to be accurate.'],['Heavy 26–28cm stainless or cast-iron pan','Stores heat for searing and leaves fond for sauces. Heat it before adding oil.'],['Non-stick pan','Best for eggs, fish skin, tofu and sticky glazes. Don’t preheat it empty on high.'],['Carbon-steel wok','Fast heat for stir-fries. Seasons over time.'],['Wide casserole','More surface gives more browning and faster reduction.'],['Air fryer','A small fan oven. Great for skin, tofu and chickpeas, less so for sauces.'],['Microplane','Fine garlic, ginger, zest and hard cheese.'],['Digital scales','Needed for 1% salting and fair calorie counts.'],['Pressure cooker','Turns dried pulses into a weeknight option.']],
 salt:[['Fine table salt','about 6g per tsp','Measure carefully. It’s the densest.'],['Fine sea salt','about 5g per tsp','Similar to table salt.'],['Coarse kosher salt','about 3–5g per tsp','Varies by brand. Weigh it for brining.'],['Maldon-style flakes','about 2–3g per tsp','Use for finishing. Roughly half as salty by the spoon.']],
 garlic:[['Grated or microplaned','Fiercest flavour. Best raw, or cooked for seconds. Burns quickly.'],['Finely chopped','Strong and quick to colour. Add towards the end of softening onions.'],['Sliced','Sweeter. Fries to gold, then bitter within seconds.'],['Crushed, skin on','Gentlest. Infuses butter without burning.']],
 terms:[['Fond','The browned bits left in a pan after searing. They’re the base of a sauce.'],['Deglaze','Add liquid to a hot pan and scrape up the fond.'],['Bloom','Fry spices or paste in fat to release flavour.'],['Nappe','A sauce thick enough to coat a spoon. Draw a finger through: the line holds.'],['Mount','Whisk cold butter into a sauce off the heat.'],['Render','Melt fat out of meat or skin slowly.'],['Shimmer','Oil moves like heat haze. It’s hot enough to fry.'],['Squeak','Sound of dry mushrooms in a pan. The water has gone.'],['Rest','Let meat sit off the heat, so juices thicken and carry-over finishes the cooking.'],['Tarka','Spices fried in hot fat and poured over a dish.'],['Velvet','Treat sliced meat with bicarbonate or starch to keep it tender.']],
 yellow:[['Yellow-sticker meat or fish','Cook it or freeze it before the use-by date. Salt doesn’t extend the use-by date.'],['Yellow-sticker mushrooms','Turn into freezer mushroom butter tonight.'],['Soft herbs and greens','Blitz into oil or pesto. Wilt spinach and freeze in balls.'],['Thawing','Thaw in the fridge overnight, on a plate on the bottom shelf. Don’t refreeze thawed raw food unless you cook it first.']]
};
