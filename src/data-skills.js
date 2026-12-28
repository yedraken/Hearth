/* WHICH DISH TEACHES WHAT. Written by hand for built-in recipes, because matching words gets it wrong:
   it once credited a steak with cooking eggs gently. Imported recipes still use the word matching.
   Each skill's dishes run from the easiest to the hardest. */
const SKILL_SET={
 season:'mezze-plate tuna-white-bean-salad white-bean-artichoke-wraps greek-salad caprese panzanella nicoise fattoush',
 sweatveg:'pea-mint-soup leek-potato-soup cream-mushroom-soup minestrone butternut-soup mushroom-risotto chicken-leek-pie cottage-pie',
 pasta:'aglio-olio lemon-ricotta-spaghetti tomato-bean-orzo pasta-limone cacio-e-pepe courgette-pasta carbonara',
 eggs:'creamy-scrambled-eggs breakfast-tacos poached-eggs french-omelette turkish-eggs menemen chinese-steamed-egg tamagoyaki eggs-benedict',
 brown:'miso-mushroom-udon mushroom-pasta smash-burger hispi-glaze pork-chop chicken-pan-sauce oyster-mushroom-gyros beef-stew-dumplings',
 rest:'steak-flip chimichurri-steak air-lamb-chops pork-chop roast-chicken rack-of-lamb reverse-sear-steak',
 roast:'potato-wedges roast-roots smashed-potatoes balsamic-cabbage-wedges bicarb-roasties roast-chicken spatchcock-chicken',
 deglaze:'chicken-piccata chicken-pan-sauce pork-chop sear-bake-thighs steak-beurre-manie coq-au-vin venison-blackberry',
 mount:'prawn-scampi pasta-limone chicken-piccata sear-bake-thighs hollandaise bream-beurre-blanc',
 roux:'welsh-rarebit mac-cheese croque-monsieur delia-cauliflower-cheese chicken-leek-pie fish-pie cheese-souffle lasagne',
 caramelise:'mujaddara ultimate-smash-sauce koshari french-onion-soup musakhan chicken-yassa kasespatzle',
 braise:'lu-rou-fan beef-stew-dumplings goulash pulled-pork pot-roast oxtail-butter-beans birria-tacos beef-cheeks-red-wine',
 bloom:'cumin-chickpea-couscous black-bean-tacos cabbage-potato-curry keema-matar shakshuka aloo-gobi chana-masala misir-wat',
 tarka:'red-dal microwave-dal mercimek-corbasi',
 friedbase:'beans-and-dodo thai-red-curry obe-ata chicken-karahi red-red jollof efo-riro ayamase-ofada',
 ricecook:'perfect-rice rice-and-peas kedgeree egg-fried-rice waakye jollof hainanese-chicken-rice',
 wok:'prawn-egg-fried-rice tofu-broccoli-stirfry noodle-stir-fry-formula pad-krapow black-bean-beef nagi-chow-mein pad-see-ew',
 velvet:'velvet-chicken black-bean-beef',
 crispfat:'chorizo-chickpeas carbonara duck-render pork-belly lu-rou-fan air-pork-belly',
 hotfat:'crispy-fried-egg fishcakes chicken-schnitzel katsu-curry akara puff-puff korean-fried-chicken',
 pickle:'quick-pickles black-bean-tacos chicken-kofta bun-noodle-salad banh-mi',
 rub:'apple-crumble classic-scones cheese-scones shortbread mince-pies nigerian-meat-pies rough-puff',
 cream:'choc-chip-cookies victoria-sponge lemon-drizzle',
 bread:'easy-flatbreads no-knead-bread focaccia garlic-naan pizza-dough white-loaf biang-biang-noodles',
 pastry:'quiche-lorraine lemon-tart',
 caramel:'bananas-foster salted-caramel caramel-salmon flan-cubano tarte-tatin',
 slowfat:'slow-roast-salmon garlic-confit duck-confit',
 brine:'steak-flip sear-bake-thighs spatchcock-chicken buttermilk-roast-chicken gravadlax air-pork-belly'};
/* Techniques the words miss, and ones they wrongly find */
const TECH_ADD={'creamy-scrambled-eggs':'softscramble','breakfast-tacos':'softscramble','french-omelette':'softscramble carryover','breakfast-quesadillas':'softscramble','quiche-lorraine':'blindbake','lemon-tart':'blindbake','compound-butter':'compound','clarified-butter':'clarify','salmon-papillote':'papillote','frozen-steak':'frozensteak','pasta-al-salto':'saltopasta','crisper-fritters':'batterbind','sourdough-pudding':'strata restsoak','panzanella':'restsoak','pad-see-ew':'wokhei wok','nagi-chow-mein':'wokhei','sheetpan-meal-prep-chicken':'gridchar','butter-chicken':'gridchar','smash-burger':'crustscrape','ultimate-smash-sauce':'crustscrape','green-goddess-soup':'blendfat','avgolemono':'liaison tempering','creme-brulee':'tempering','vanilla-ice-cream':'tempering','hollandaise':'emulsify mount','gravadlax':'quickcure','red-dal':'tarka','microwave-dal':'tarka bloom','mercimek-corbasi':'tarka','quick-pickles':'quickpickle','perfect-rice':'ricecool','biang-biang-noodles':'kneading','roti-canai':'kneading','fermented-chilli-sauce':'lacto','obe-ata':'friedbase reduce','ayamase-ofada':'friedbase','beans-and-dodo':'friedbase','oxtail-butter-beans':'collagen','birria-tacos':'collagen','lu-rou-fan':'collagen coldrender','fridge-raid-ramen':'fortifybroth','caldo-verde':'wiltstarch','fridge-frittata':'blistersoft','quick-pickles ':'','aglio-olio':'alliinase'};
const TECH_DROP={affogato:'bloom toast',kheer:'deglaze bloom','smash-burger':'smash','ultimate-smash-sauce':'smash','chocolate-truffles':'mount','chocolate-pots':'mount','stick-blender-mayo':'mount','tomato-egg':'mount','poached-pears':'deglaze','oyakodon':'deglaze','kedgeree':'','fattoush':'ricecool','harissa-carrots':'ricecool','whole-roast-bream':'ricecool','garlic-rice-egg':'coldrender','quiche-lorraine':'coldrender','pao-de-queijo':'kneading','bananas-foster':'maillard','efo-riro':''};
delete TECH_ADD['quick-pickles '];
const techSet=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,new Set(v.split(' ').filter(Boolean))])),TADD=techSet(TECH_ADD),TDROP=techSet(TECH_DROP);
/* The dishes to practise a technique on: the hand-picked ones first */
const practiseOn=t=>{const l=R.filter(r=>techOf(r).includes(t));return l.sort((a,b)=>(TADD[b.id]&&TADD[b.id].has(t.id)?1:0)-(TADD[a.id]&&TADD[a.id].has(t.id)?1:0)||totalOf(a)-totalOf(b))};
