/* IMPORTING RECIPES: what units, cups and foreign names mean.
   Numbers per 100g are typical UK label or composition values, rounded, the same as the main food table. */

/* Foods recipes from elsewhere use that aren't in the main table.
   names (first is the usual one) | kcal protein carbs fat | £ per 100g | aisle | diet | grams for one, if you count them
   or: names | =id (the same thing to buy) or ~id (counts as this, but buy what it says) */
const IMP_FOODS=`
penne,rigatoni,fusilli,farfalle,conchiglie,shell pasta,pasta shell,bow tie pasta,pasta bow,ziti,orecchiette,cavatappi,rotini,pasta shape,short pasta,ditalini,casarecce,paccheri|~shortPasta
linguine,fettuccine,fettucine,pappardelle,bucatini,angel hair pasta,capellini,vermicelli pasta|~pasta
spaghetti,tagliatelle,pasta|~pasta
wholewheat pasta,whole wheat pasta,brown pasta|~wholewheat
elbow macaroni,elbow pasta,macaroni pasta,mac pasta|=macaroni
lasagna noodle,lasagne sheet,lasagna sheet,lasagna,lasagne|=lasagneSheets
ravioli,tortellini,filled pasta|230 10 30 7|.6|dairy|g
egg noodle,medium egg noodle,chow mein noodle,noodle|~noodles
rice noodle,flat rice noodle,pad thai noodle,rice stick,rice vermicelli,vermicelli noodle,vermicelli|~riceNoodles
soba noodle,soba|345 14 70 1.5|.7|dry|v
glass noodle,cellophane noodle,bean thread noodle|350 0 86 0|.6|dry|v
ramen noodle,instant noodle,instant ramen|~ramen
udon noodle|=udon
basmati rice,long grain rice,long grain white rice,white rice,rice,uncooked rice,uncooked white rice|=rice
jasmine rice,thai jasmine rice|~rice
brown rice,brown basmati rice,wholegrain rice|357 7.5 74 2.8|.25|dry|v
wild rice|357 14 75 1|1|dry|v
arborio rice,arborio,carnaroli rice,risotto rice|=risottoRice
cooked rice,leftover rice,cooked white rice,cold cooked rice,day old rice|130 2.7 28 .3|.3|dry|v
quinoa|368 14 64 6|.6|dry|v
bulgur wheat,bulgur,bulghur|342 12 76 1.3|.3|dry|v
polenta,cornmeal,yellow cornmeal,corn meal,grits|360 8 77 2|.25|dry|v
semolina|360 12 73 1|.2|dry|v
pearl barley,barley|350 10 77 1.2|.2|dry|v
freekeh|350 13 72 2.5|.6|dry|v
farro,spelt|340 14 67 2.4|.5|dry|v
rolled oat,porridge oat,old fashioned oat,quick oat,jumbo oat,oatmeal,oat|=oats
breadcrumb,dried breadcrumb,dry breadcrumb,bread crumb,fresh breadcrumb,italian breadcrumb|370 12 72 3|.3|dry|v
panko|=panko
stuffing mix,sage and onion stuffing|360 10 70 4|.5|dry|v
crouton|440 11 62 17|.8|dry|v
brioche bun,brioche|360 9 50 13|.7|dry|g|60
pitta bread,pita bread,pitta,pita|=pitta
naan bread,naan|300 9 48 8|.5|dry|g|130
bagel|=bagel
english muffin|230 9 44 2|.35|dry|v|65
croissant|410 8 45 22|.7|dry|g|55
crumpet|190 6 38 1|.25|dry|v|55
hot dog bun,hotdog bun,hot dog roll|270 9 48 4.5|.4|dry|v|55
burger bun,hamburger bun,bread roll,dinner roll,ciabatta roll,slider bun|=bun
white bread,bread slice,sandwich bread,bread,stale bread,day old bread,sliced bread,toast|=whiteBread
french bread,french stick,baguette|=baguette
sourdough bread,crusty bread,rustic bread,sourdough|=sourdough
flour tortilla,tortilla wrap,wrap,large flour tortilla|=wraps
corn tortilla,tortilla,small tortilla,taco shell,taco|=tortillas
tortilla chip,nacho chip,nacho,corn chip|490 7 60 24|.5|dry|v
potato chip,crisp|530 6 52 33|.8|dry|v
flatbread|=flatbread
cracker,ritz cracker,saltine,saltine cracker,cream cracker|460 9 66 17|.6|dry|v
digestive biscuit,graham cracker,graham cracker crumb,digestive|480 7 63 21|.3|dry|g|15
ginger biscuit,ginger nut,gingersnap|460 6 74 15|.3|dry|g|10
oreo,oreo cookie,sandwich cookie|480 5 69 21|.5|dry|v|11
cornflake,corn flake,rice krispie,rice krispies,puffed rice,cereal|380 7 84 .9|.4|dry|v
marshmallow,mini marshmallow|330 3 80 0|.7|dry|m
popcorn,popping corn|380 12 74 4.5|.4|dry|v
all purpose flour,plain flour,ap flour,flour,white flour,cake flour,sponge flour|=flour
self raising flour,self rising flour|=selfRaising
bread flour,strong white flour,strong flour,strong white bread flour,strong bread flour|=strongFlour
whole wheat flour,wholemeal flour,wholewheat flour,wholemeal bread flour|=wholemeal
rye flour|335 9 69 1.7|.25|dry|v
spelt flour|345 14 67 2.4|.25|dry|v
buckwheat flour|340 12 70 3|.4|dry|v
almond flour,ground almond,almond meal|~almonds
coconut flour|440 18 24 14|.7|dry|v
cornflour,cornstarch,corn starch,corn flour|=cornflour
potato starch,potato flour,arrowroot,arrowroot powder|~cornflour
tapioca flour,tapioca starch,cassava flour|=tapioca
chickpea flour,gram flour,besan|=gramFlour
custard powder|350 .5 86 .5|.5|dry|v
baking powder|=bakingPowder
baking soda,bicarbonate of soda,bicarb,bicarb soda,sodium bicarbonate|=bicarb
dried yeast,active dry yeast,active dried yeast,instant yeast,fast action yeast,fast action dried yeast,easy bake yeast,dry yeast,yeast,fresh yeast|=yeast
cream of tartar|258 0 62 0|2|dry|v
xanthan gum|330 0 80 0|5|dry|v
gelatin,gelatine,powdered gelatin,unflavored gelatin,gelatine leaf|=gelatine
granulated sugar,caster sugar,white sugar,sugar,superfine sugar,golden caster sugar,cane sugar|=sugar
brown sugar,light brown sugar,dark brown sugar,light soft brown sugar,dark soft brown sugar,soft brown sugar,muscovado sugar,demerara sugar,light muscovado sugar,dark muscovado sugar,coconut sugar,palm sugar,jaggery|=brownSugar
icing sugar,powdered sugar,confectioners sugar,confectioner sugar|=icing
honey,runny honey,clear honey|=honey
maple syrup|=maple
golden syrup,light corn syrup,corn syrup|~syrup
agave syrup,agave nectar,agave,rice syrup,date syrup|~syrup
molasses,black treacle,treacle,blackstrap molasses|=treacle
sweetener,stevia,erythritol,swerve|20 0 5 0|2|dry|v
vanilla extract,vanilla essence,vanilla,pure vanilla extract,vanilla bean paste,vanilla paste|=vanilla
vanilla pod,vanilla bean|~vanilla
almond extract,peppermint extract,orange extract,rum extract|~vanilla
food colouring,food coloring,gel food colouring|0 0 0 0|2|dry|v
sprinkle,hundreds and thousand|450 0 90 8|1.2|dry|v
cocoa powder,unsweetened cocoa powder,cocoa,cacao powder,dutch process cocoa|=cocoa
dark chocolate,plain chocolate,bittersweet chocolate,semisweet chocolate,semi sweet chocolate,baking chocolate,chocolate|=darkChoc
chocolate chip,dark chocolate chip,semi sweet chocolate chip,semisweet chocolate chip,chocolate chunk,milk chocolate,milk chocolate chip|520 6 60 29|.9|dry|g
white chocolate,white chocolate chip|540 6 59 31|.9|dry|g
chocolate spread,nutella,hazelnut spread|540 6 57 31|.7|sauce|g
butter,unsalted butter,salted butter,melted butter,softened butter|=butter
margarine,baking spread,stork,dairy free spread,dairy free butter,vegan butter,plant butter|~vbutter
vegetable shortening,shortening,crisco,trex,vegetable fat,white vegetable fat|900 0 0 100|.35|dairy|v
lard,dripping,beef dripping,suet|890 0 0 99|.3|dairy|m
vegetable suet,suet|820 1 15 87|.5|dry|v
ghee,clarified butter|890 0 0 99|1|dairy|g
double cream,heavy cream,heavy whipping cream,whipping cream,thickened cream|=cream
single cream,light cream,half and half,pouring cream,table cream,coffee cream|190 3 4 19|.45|dairy|g
soured cream,sour cream|190 3 4 18|.4|dairy|g
creme fraiche,crème fraîche|=creme
clotted cream|585 2 2 63|1|dairy|g
squirty cream,whipped cream,cool whip,whipped topping|300 2 12 27|.8|dairy|g
milk,whole milk,full fat milk,full cream milk|=milk
semi skimmed milk,2% milk,skimmed milk,skim milk,low fat milk,1% milk|=milkSemi
buttermilk|=buttermilk
evaporated milk|135 7 10 7.5|.35|tins|g|410
condensed milk,sweetened condensed milk|=condensed
milk powder,powdered milk,dry milk,dried milk|360 35 52 1|1|dry|g
oat milk,almond milk,soy milk,soya milk,plant milk,plant based milk,dairy free milk,cashew milk,rice milk|45 1 6 1.5|.17|dairy|v
greek yoghurt,greek yogurt,yoghurt,yogurt,natural yoghurt,plain yogurt,plain yoghurt,natural yogurt,plain greek yogurt|=yogFull
fat free yoghurt,nonfat greek yogurt,0% yogurt,skyr,quark,low fat yogurt|=yog
coconut yoghurt,coconut yogurt,soya yoghurt,soy yogurt,vegan yoghurt,dairy free yogurt|~yogPlant
coconut milk,canned coconut milk,full fat coconut milk|=coconut
light coconut milk,lite coconut milk|=coconutLight
coconut cream,creamed coconut|330 3 6 33|.6|tins|v
coconut water|19 0 4 0|.2|tins|v
desiccated coconut,shredded coconut,flaked coconut,coconut flake,sweetened shredded coconut|=desiccated
cheddar cheese,cheddar,mature cheddar,sharp cheddar,sharp cheddar cheese,grated cheese,shredded cheese,cheese|=cheddar
red leicester,double gloucester,monterey jack,monterey jack cheese,colby jack,colby jack cheese,pepper jack,pepper jack cheese,mexican blend cheese,shredded mexican cheese,provolone,provolone cheese,gouda,edam,american cheese,cheese slice,manchego,emmental,comte,fontina,raclette,havarti|~cheddar
swiss cheese,gruyere cheese,gruyere|=gruyere
parmesan cheese,parmesan,parmigiano reggiano,parmigiano,parm,grana padano|=parm
pecorino romano,pecorino|=pecorinoCheese
mozzarella cheese,mozzarella,shredded mozzarella,shredded mozzarella cheese,fresh mozzarella,buffalo mozzarella,burrata|=mozzarella
feta cheese,feta|=feta
goat cheese,goats cheese,goat s cheese|=goats
cream cheese,soft cheese,philadelphia,full fat soft cheese|=creamCheese
ricotta cheese,ricotta|=ricotta
mascarpone cheese|=mascarpone
cottage cheese|=cottageCheese
blue cheese,stilton,gorgonzola,roquefort,danish blue,dolcelatte|380 21 .5 33|1.2|dairy|m
brie,camembert|330 19 .5 28|1|dairy|m
halloumi cheese,haloumi|=halloumi
cotija,cotija cheese,queso fresco|~feta
egg,large egg,free range egg,medium egg,beaten egg,whole egg|=egg
egg yolk,yolk|320 16 1 27|.5|dairy|g|18
egg white|=eggWhite
boneless skinless chicken thigh,skinless boneless chicken thigh,skinless chicken thigh,boneless chicken thigh,chicken thigh fillet|=chickThighSkinless
chicken thigh,bone in chicken thigh,skin on chicken thigh,chicken piece|=chickThigh
chicken breast,chicken breast fillet,boneless skinless chicken breast,skinless chicken breast,chicken cutlet,chicken fillet,chicken tender,chicken mini fillet,chicken tenderloin|=chickBreast
chicken|~chickThighSkinless
chicken drumstick,drumstick|=chickLeg
chicken leg,chicken leg quarter,chicken quarter|~chickLeg
chicken wing|=wings
whole chicken,roasting chicken|=chickenWhole
cooked chicken,rotisserie chicken,shredded chicken,leftover chicken,shredded cooked chicken,roast chicken|165 28 0 6|1|meat|m
chicken mince,ground chicken,minced chicken|=chickMince
turkey mince,ground turkey,minced turkey|=turkeyMince
turkey breast,turkey steak,turkey escalope|115 25 0 1.5|.9|meat|m
whole turkey,turkey|160 21 0 8|.6|meat|m|5000
beef mince,ground beef,minced beef,lean ground beef,hamburger meat,ground chuck,mince|=mince20
lean beef mince,lean mince,extra lean ground beef,5% beef mince,lean minced beef|=mince5
lamb mince,ground lamb,minced lamb|=lambMince
pork mince,ground pork,minced pork|=porkMince
sausage meat,sausagemeat,italian sausage,ground sausage,breakfast sausage,bulk sausage|~sausage
stewing beef,braising steak,stewing steak,beef chuck,chuck roast,chuck steak,beef stew meat,stew meat,diced beef,braising beef,short rib,beef short rib|~stewBeef
beef cheek,ox cheek,beef cheeks,ox cheeks,beef shin,shin of beef|=beefCheek
beef brisket,brisket,beef joint,topside,silverside,roasting joint,beef roast,roast beef,rump roast,corned beef|210 21 0 14|1|meat|m
flank steak,skirt steak,bavette,sirloin steak,sirloin,rump steak,steak,beef steak,flat iron steak,top sirloin,beef strip,beef|~rump
rib eye steak,ribeye steak,rib eye,ribeye|=ribeye
beef tenderloin,fillet steak,filet mignon,beef fillet|~beefFillet
pork tenderloin,pork fillet|115 21 0 3.5|.9|meat|m|450
pork chop,pork loin steak,pork steak,pork loin,pork loin chop,pork|~porkLoin
pork shoulder,pork butt,boston butt,pulled pork|=porkShoulder
pork belly,pork belly slice|=porkBelly
pork rib,spare rib,baby back rib,rib rack,rack of rib|=ribs
bacon,streaky bacon,smoked bacon,bacon rasher,back bacon,bacon slice,bacon strip,bacon lardon,lardon,smoked bacon lardon|=bacon
pancetta,diced pancetta,guanciale|=pancetta
ham,cooked ham,deli ham|=ham
gammon joint,ham joint,bone in ham|=gammon
prosciutto,parma ham,serrano ham|=prosciutto
chorizo,cooking chorizo,chorizo sausage|=chorizo
salami,pepperoni,nduja|430 21 1 38|1.4|meat|m
sausage,pork sausage,chipolata,sausage link,bratwurst|=sausage
hot dog,frankfurter,hotdog|290 12 3 26|.6|meat|m|50
black pudding|300 12 18 20|.7|meat|m
lamb shoulder,shoulder of lamb,leg of lamb,lamb leg,lamb joint,lamb shank|~lamb
lamb chop,lamb cutlet,rack of lamb,lamb rack|~lambRack
diced lamb,lamb neck,lamb stewing meat,lamb|~lambDiced
duck breast|=duck
duck,whole duck|~duckLeg
venison|=venison
salmon fillet,salmon,skinless salmon fillet|=salmon
smoked salmon,lox|=smokedSalmon
cod fillet,cod,haddock fillet,haddock,white fish fillet,white fish,tilapia,halibut,pollock,hake,monkfish,firm white fish,fish fillet,basa,coley,plaice,sole|~cod
sea bass fillet,sea bass,sea bream fillet,bream fillet,snapper|~breamFillet
trout,trout fillet|~salmon
tuna steak,fresh tuna,ahi tuna|130 28 0 1.5|2.2|meat|m|140
tuna,tinned tuna,canned tuna|=tuna
mackerel fillet,fresh mackerel|230 19 0 17|1.1|meat|m|90
smoked mackerel|=mackerel
sardine|=sardines
anchovy,anchovy fillet|=anchovy
prawn,shrimp,raw prawn,raw shrimp,large shrimp,king prawn,raw king prawn,jumbo shrimp|=prawns
cooked prawn,cooked shrimp|=cookedPrawns
crab,crab meat,crabmeat,lump crab meat|90 19 0 1|3|meat|m
lobster,lobster tail|90 19 0 1|4|meat|m
clam,cockle,mussel|=mussels
squid,calamari,octopus|=squid
scallop|=scallops
crab stick,surimi|100 7 15 1|.7|meat|m
firm tofu,extra firm tofu,tofu|=tofu
silken tofu,soft tofu|=silkenTofu
tempeh|190 19 9 11|1.2|meat|v
seitan|140 25 5 2|1.3|meat|v
veggie mince,plant based mince,vegan mince,quorn mince,soya mince,tvp|110 14 6 2.5|.7|frozen|v
veggie sausage,vegan sausage|180 10 12 9|.8|frozen|v|50
paneer cheese|=paneer
onion,brown onion,yellow onion,white onion,sweet onion,spanish onion,vidalia onion|=onion
red onion|=redOnion
shallot,banana shallot|=shallot
spring onion,green onion,scallion,salad onion|=springOnion
garlic,garlic clove,clove garlic,minced garlic,fresh garlic,garlic puree,garlic paste|=garlic
ginger,fresh ginger,root ginger,ginger root,fresh root ginger,grated ginger,ginger paste,ginger puree|=ginger
garlic and ginger paste,ginger garlic paste,garlic ginger paste|~ginger
leek|=leek
carrot|=carrot
baby carrot,chantenay carrot|~carrot
celery,celery stick,celery stalk,celery rib|=celery
red pepper,green pepper,yellow pepper,orange pepper,bell pepper,red bell pepper,green bell pepper,yellow bell pepper,sweet pepper,romano pepper,capsicum,pepper|=pepper
roasted red pepper,roasted pepper,jarred roasted pepper|30 1 5 .5|.7|tins|v
red chilli,chilli,chili,red chili,green chilli,green chili,jalapeno,jalapeño,serrano pepper,serrano chile,jalapeno pepper,chile,chili pepper,chilli pepper,birds eye chilli,bird s eye chilli,bird eye chilli,thai chili,fresno chili,habanero|=chilli
scotch bonnet,scotch bonnet chilli,scotch bonnet pepper|=scotch
tomato,ripe tomato,cherry tomato,plum tomato,vine tomato,roma tomato,grape tomato,beef tomato,fresh tomato,salad tomato,baby plum tomato|=tomato
chopped tomato,tinned tomato,tin tomato,canned tomato,diced tomato,canned diced tomato,crushed tomato,tinned chopped tomato,whole peeled tomato,peeled plum tomato,tinned plum tomato,san marzano tomato,stewed tomato,fire roasted tomato|=toms
passata,tomato passata,tomato sauce,strained tomato|30 1.4 5 .2|.12|tins|v
marinara sauce,pasta sauce,tomato pasta sauce,spaghetti sauce,pizza sauce,arrabbiata sauce|55 1.5 7 2|.4|tins|v
tomato puree,tomato paste,tomato purée,concentrated tomato puree|=puree
sun dried tomato,sundried tomato|210 5 20 12|1.2|tins|v
potato,floury potato,maris piper potato,king edward potato,russet potato,baking potato,yukon gold potato,white potato,mashing potato,waxy potato,red potato,mashed potato|=potato
new potato,baby potato,fingerling potato,salad potato,charlotte potato|=potatoNew
sweet potato,yam|=sweetPotato
parsnip|=parsnip
turnip|28 1 6 .1|.2|veg|v|120
swede,rutabaga|=swede
beetroot,beet|=beetroot
cooked beetroot,vacuum packed beetroot|~beetroot
butternut squash,squash,pumpkin,acorn squash,kabocha squash,spaghetti squash|=squash
pumpkin puree,tinned pumpkin,canned pumpkin,pumpkin purée|34 1.1 6 .3|.5|tins|v
courgette,zucchini,summer squash|=courgette
aubergine,eggplant,brinjal|=aubergine
cucumber,english cucumber,persian cucumber|=cucumber
broccoli,broccoli floret,broccoli head|=broccoli
tenderstem broccoli,tenderstem,broccolini,purple sprouting broccoli|=tender
cauliflower,cauliflower floret|=cauli
cauliflower rice|~cauli
white cabbage,cabbage,green cabbage,savoy cabbage,napa cabbage,chinese cabbage,chinese leaf,shredded cabbage,coleslaw mix|=whiteCabbage
red cabbage|=redCabbage
hispi cabbage,sweetheart cabbage,pointed cabbage|=hispi
brussels sprout,brussel sprout,sprout|=sprouts
kale,curly kale,cavolo nero,lacinato kale|=kale
spring green,collard green,swiss chard,chard,rainbow chard,mustard green|=springGreens
spinach,baby spinach,fresh spinach,spinach leaf,baby leaf spinach|=spinach
frozen spinach|~spinach
pak choi,bok choy,baby bok choy,pak choy|=pakChoi
lettuce,romaine lettuce,romaine,iceberg lettuce,cos lettuce,little gem lettuce,little gem,butter lettuce,gem lettuce|=lettuce
salad leaf,mixed salad leaf,mixed leaf,mixed green,salad green,spring mix,mesclun|18 1.5 2 .3|.9|veg|v
rocket,arugula,wild rocket|=rocket
watercress|22 3 .4 1|1.3|veg|v
radicchio,chicory,endive|20 1.3 3.5 .2|.8|veg|v
mushroom,chestnut mushroom,button mushroom,cremini mushroom,white mushroom,baby bella mushroom,portobello mushroom,cremini,closed cup mushroom,flat mushroom,sliced mushroom|=mushrooms
shiitake mushroom,shiitake|~mushrooms
dried mushroom,porcini mushroom,dried porcini mushroom,porcini,dried shiitake mushroom|300 20 40 3|8|dry|v
oyster mushroom|=oysterMush
green bean,fine green bean,french bean,runner bean,haricots vert,haricot vert,string bean|=greenBeans
mangetout,snow pea,sugar snap pea,sugar snap|=mangetout
pea,frozen pea,petit pois,garden pea,green pea|=peas
sweetcorn,corn kernel,frozen corn,corn,tinned sweetcorn,canned corn,whole kernel corn|=sweetcorn
corn cob,corn on the cob,ear corn,ear of corn,cob corn|=corn
baby corn,babycorn|~sweetcorn
broad bean,fava bean|=favaBeans
edamame,edamame bean|=edamame
asparagus,asparagus spear|=asparagus
fennel,fennel bulb|=fennel
artichoke heart,artichoke|=artichoke
avocado,ripe avocado|=avocado
okra|=okra
radish|=radish
daikon,mooli|18 .6 3.4 .1|.3|veg|v|400
beansprout,bean sprout,mung bean sprout|=beansprouts
bamboo shoot,water chestnut|30 1.5 5 .2|.8|tins|v
olive,black olive,green olive,kalamata olive,pitted olive|=olives
caper|=capers
gherkin,cornichon,dill pickle,pickle,pickled cucumber|=gherkin
pickled jalapeno,pickled red onion,pickled onion|25 1 4 .3|.8|tins|v
sauerkraut|20 1 3 .1|.5|tins|v
kimchi|=kimchi
mixed vegetable,frozen mixed vegetable,stir fry vegetable,frozen vegetable,stir fry veg|50 2.5 8 .6|.2|frozen|v
lemon,lemon wedge,lemon slice|=lemon
lime,lime wedge|=lime
lemon juice,fresh lemon juice,freshly squeezed lemon juice,lime juice,fresh lime juice|22 .4 7 .2|.6|veg|v
lemon zest,lime zest,orange zest|~lemon
orange,clementine,satsuma,tangerine,mandarin|=orange
orange juice,fresh orange juice|45 .7 10 .2|.2|veg|v
apple juice,pineapple juice,fruit juice,cranberry juice|45 .2 11 .1|.15|sauce|v
apple,bramley apple,cooking apple,granny smith apple,eating apple|=apple
apple sauce,applesauce|50 .2 12 .1|.4|tins|v
pear|=pear
banana,ripe banana,overripe banana|=banana
strawberry|=strawberries
raspberry,frozen raspberry|=raspberries
blueberry,frozen blueberry|=blueberries
blackberry|=blackberries
mixed berry,frozen berry,frozen mixed berry,berry|40 1 8 .3|.6|frozen|v
cherry,frozen cherry,glace cherry,maraschino cherry|63 1 15 .2|.8|veg|v
peach,nectarine,plum,apricot half,fresh apricot|42 1 10 .2|.35|veg|v|130
grape|69 .7 17 .2|.5|veg|v
melon,watermelon,cantaloupe,honeydew melon|32 .6 7.5 .2|.2|veg|v
kiwi,kiwi fruit|61 1.1 12 .5|.4|veg|v|75
mango|=mango
pineapple,pineapple chunk,crushed pineapple,fresh pineapple|=pineapple
pomegranate seed,pomegranate|83 1.7 15 1.2|1.2|veg|v
rhubarb|21 .9 2 .2|.5|veg|v
fig,fresh fig,dried fig|=dates
raisin,sultana,currant,golden raisin,dried currant|=sultanas
dried cranberry,craisin|310 .2 79 1|1|dry|v
dried apricot|=apricot
date,medjool date,pitted date|=dates
prune|=prunes
mixed dried fruit,dried fruit,mixed peel,candied peel|=driedFruit
cannellini bean,white bean,great northern bean,haricot bean,navy bean|=cannellini
butter bean,lima bean,giant bean|=butterBeans
chickpea,garbanzo bean,garbanzo,tinned chickpea|=chickpeas
dried chickpea|=dryChickpeas
kidney bean,red kidney bean|=kidneyBeans
black bean|=blackBeans
pinto bean,borlotti bean,mixed bean,refried bean,black eyed pea,black eyed bean|~blackEyed
baked bean|=bakedBeans
red lentil,split red lentil,red split lentil|=lentils
puy lentil,green lentil,brown lentil,dried green lentil,dried lentil,lentil,french lentil|345 24 50 1.5|.35|dry|v
cooked lentil,tinned lentil,ready cooked lentil,lentil pouch|=brownLentils
split pea,yellow split pea,green split pea,chana dal,toor dal,moong dal,mung bean|=splitPeas
almond,flaked almond,slivered almond,sliced almond,whole almond,blanched almond|=almonds
walnut,walnut half|=walnuts
pecan,pecan half,pecan nut|~walnuts
hazelnut|~walnuts
cashew,cashew nut,raw cashew|~pistachios
pistachio|=pistachios
pine nut,pine kernel|690 14 9 68|4|dry|v
mixed nut,nut,chopped nut,brazil nut,macadamia,macadamia nut|~walnuts
peanut,roasted peanut,salted peanut|=peanuts
peanut butter,smooth peanut butter,crunchy peanut butter|=peanut
almond butter,cashew butter,nut butter|620 20 9 54|1.6|sauce|v
sesame seed,toasted sesame seed,white sesame seed,black sesame seed|=seeds
sunflower seed,pumpkin seed,pepita,mixed seed|580 24 13 47|.8|dry|v
chia seed,flaxseed,flax seed,linseed,ground flaxseed,hemp seed,poppy seed|490 18 6 34|.9|dry|v
tahini|=tahini
olive oil,extra virgin olive oil,light olive oil,evoo|=olive
vegetable oil,sunflower oil,rapeseed oil,canola oil,neutral oil,oil,groundnut oil,peanut oil,avocado oil,corn oil,cooking oil,flavourless oil,frying oil,grapeseed oil|=oil
coconut oil|890 0 0 99|.9|sauce|v
cooking spray,oil spray,non stick spray,nonstick cooking spray,spray oil,low calorie cooking spray|~oil
sesame oil,toasted sesame oil|=sesame
chilli oil,chili oil,chilli crisp,crispy chilli oil,chili crisp|=chilliCrisp
truffle oil|~olive
goose fat,duck fat,duck or goose fat,goose or duck fat|=gooseFat
soy sauce,soy,light soy sauce,low sodium soy sauce,reduced sodium soy sauce,reduced salt soy sauce,tamari,soya sauce,coconut aminos,liquid aminos|=soy
fish sauce,nam pla|=fishSauce
oyster sauce|=oysterSauce
hoisin,hoisin sauce|=hoisin
teriyaki sauce,teriyaki|90 6 16 0|.8|sauce|v
sweet chilli sauce,sweet chili sauce|=sweetChilli
sriracha,sriracha sauce|=sriracha
hot sauce,tabasco,tabasco sauce,frank s red hot,buffalo sauce,cholula|=hotSauce
worcestershire sauce,worcester sauce,lea and perrins|=worcs
bbq sauce,barbecue sauce|=bbq
ketchup,tomato ketchup|=ketchup
brown sauce,hp sauce|120 1 28 0|.5|sauce|v
mayonnaise,mayo,kewpie mayonnaise,kewpie mayo,light mayonnaise|=mayo
vegan mayo,vegan mayonnaise|=veganMayo
dijon mustard,wholegrain mustard,whole grain mustard,mustard,grainy mustard,honey mustard|=dijon
english mustard,yellow mustard,mustard powder,dry mustard,american mustard|=mustardYellow
horseradish,horseradish sauce,creamed horseradish,wasabi,wasabi paste|150 2 13 9|.9|sauce|v
ranch dressing,caesar dressing,salad dressing,italian dressing|400 1.5 5 41|.7|sauce|g
hummus,houmous|280 7 11 23|.6|dairy|v
guacamole|150 2 3 14|1|dairy|v
salsa,tomato salsa|35 1.3 6 .3|.6|tins|v
pesto,basil pesto,red pesto|430 5 6 43|.9|tins|m
green pesto,vegetarian pesto|=pesto
peri peri sauce,piri piri sauce,peri peri|=periPeri
frozen mixed berries,frozen berries,frozen berry,mixed frozen berries|=frozenBerries
oxtail|=oxtail
spring roll wrapper,spring roll wrappers,lumpia wrapper|=springRollWrap
red palm oil,palm oil|=palmOil
egusi,ground egusi|=egusi
rice cake,korean rice cake,tteok|=riceCakes
curry roux,japanese curry roux,curry roux block,japanese curry roux block|=curryRoux
mango chutney,chutney|230 .5 57 .1|.6|sauce|v
cranberry sauce|=swedeJam
jam,raspberry jam,strawberry jam,apricot jam,strawberry preserve,jelly,redcurrant jelly,preserve|=jam
marmalade|=marmalade
marmite,vegemite,yeast extract|=marmite
miso paste,white miso,miso,white miso paste,red miso,red miso paste|=miso
gochujang|=gochujang
gochugaru,korean chilli flake,korean chili flake|=gochugaru
dark soy sauce,dark soy|=darkSoy
harissa,harissa paste,rose harissa|=harissa
sambal oelek,sambal,chilli paste,chili garlic sauce,chilli garlic sauce,chili paste|~chilliCrisp
curry paste,tikka masala paste,tikka paste,korma paste,madras paste,balti paste,madras curry paste,massaman curry paste|180 3 11 13|1|sauce|v
red curry paste,thai red curry paste|=curryPaste
green curry paste,thai green curry paste|=greenPaste
tamarind paste,tamarind,tamarind concentrate|=tamarind
chipotle paste,chipotle in adobo,chipotle pepper in adobo,chipotle chili in adobo,chipotle|=chipotle
tomato soup,condensed tomato soup|60 .9 9 2|.3|tins|v|400
cream of mushroom soup,cream of chicken soup,condensed soup,condensed cream of chicken soup,condensed cream of mushroom soup,cream of celery soup|110 1.5 8 8|.4|tins|m|295
white wine vinegar,cider vinegar,apple cider vinegar,red wine vinegar,malt vinegar,sherry vinegar,champagne vinegar,distilled white vinegar,white vinegar,vinegar|=vinegar
rice vinegar,rice wine vinegar,seasoned rice vinegar|=riceVinegar
balsamic vinegar,balsamic glaze,balsamic|=balsamic
white wine,dry white wine|=wine
red wine,dry red wine|=redWine
marsala,marsala wine,port,sherry,dry sherry,cooking wine,vermouth,madeira|=sherry
shaoxing wine,shaohsing wine,chinese cooking wine,chinese rice wine,rice wine,sake|=shaoxing
mirin|=mirin
brandy,rum,dark rum,bourbon,whisky,whiskey,cognac,amaretto,kahlua,triple sec,tequila,gin|=brandy
vodka|=vodka
beer,lager,ale,pale ale|40 .4 3 0|.25|sauce|v
stout,guinness|40 .4 3.5 0|.3|sauce|v
cider,dry cider|45 0 3.5 0|.2|sauce|v
cola,coke,lemonade,ginger ale,soda water,sparkling water,club soda|30 0 8 0|.1|sauce|v
chicken stock,chicken broth,low sodium chicken broth,hot chicken stock,bone broth,turkey stock|=stockChicken
vegetable stock,vegetable broth,veg stock,hot vegetable stock,stock,broth|=stockVeg
beef stock,beef broth,hot beef stock,beef consomme,lamb stock|=stockBeef
fish stock,dashi,seafood stock|8 1.5 .3 .1|.1|sauce|m
stock cube,chicken stock cube,beef stock cube,vegetable stock cube,bouillon cube,chicken bouillon cube,oxo cube,stock pot,chicken stock pot|230 12 25 9|1.2|sauce|m|10
bouillon powder,chicken bouillon,stock powder,vegetable bouillon,vegetable bouillon powder,chicken bouillon powder,better than bouillon|230 12 25 9|1.2|sauce|m
gravy granule,gravy powder,bisto,gravy mix|430 4 55 21|.6|sauce|v
gravy|35 1 4 1.8|.4|sauce|m
salt,sea salt,table salt,fine salt,flaky sea salt,sea salt flake,kosher salt,fine sea salt,coarse salt,seasoning,coarse sea salt|0 0 0 0|.1|none|v
black pepper,ground black pepper,freshly ground black pepper,black peppercorn,peppercorn,white pepper,ground white pepper,cracked black pepper,ground pepper,freshly ground pepper|=pepperBlack
salt and pepper,salt and black pepper,salt and freshly ground black pepper,salt pepper,sea salt and freshly ground black pepper,sea salt and black pepper|=pepperBlack
smoked paprika,paprika,sweet smoked paprika,sweet paprika,hungarian paprika|=paprika
ground cumin,cumin,cumin seed|=cumin
ground coriander,coriander seed,coriander powder|=groundCoriander
turmeric,ground turmeric|=turmeric
ground ginger,ginger powder|335 9 60 4|3|sauce|v
ground cinnamon,cinnamon,cinnamon stick|=cinnamon
ground nutmeg,nutmeg,mace|=nutmeg
allspice,ground allspice,mixed spice,pumpkin pie spice,apple pie spice,pumpkin spice|=allspice
whole clove,ground clove|=clove
cardamom,cardamom pod,green cardamom pod,ground cardamom|=cardamom
star anise|=starAnise
chinese five spice,five spice,chinese five spice powder,five spice powder|=fiveSpice
garam masala|=garam
curry powder,mild curry powder,madras curry powder,medium curry powder|=curryPowder
chilli powder,hot chilli powder,chili powder,mild chilli powder,cayenne pepper,cayenne,ancho chile powder,kashmiri chilli powder,kashmiri chili powder|=chilliPowder
chilli flake,red pepper flake,crushed red pepper,chili flake,dried chilli flake,crushed red pepper flake,crushed chilli,dried chilli,dried red chilli,aleppo pepper|~chilliPowder
garlic powder,garlic granule,garlic salt,onion powder,onion granule|330 14 65 .8|2|sauce|v
mustard seed|=mustardSeed
fennel seed,caraway seed,celery seed,nigella seed,fenugreek seed,ajwain|345 16 45 15|3|sauce|v
sumac|=sumac
zaatar,za atar,dukkah|~sumac
ras el hanout,baharat|=rasEl
saffron,saffron thread,saffron strand|=saffron
dried oregano,oregano,dried mixed herb,italian seasoning,mixed herb,herbes de provence,italian herb,dried basil,dried parsley,dried dill,dried mint,dried marjoram,marjoram,dried herb|=oregano
taco seasoning,fajita seasoning,cajun seasoning,cajun spice,old bay,old bay seasoning,jerk seasoning,creole seasoning,steak seasoning,everything bagel seasoning,seasoning mix,fajita spice mix|280 9 50 6|2|sauce|v
bay leaf,dried bay leaf,bay leave,bay|=bay
fresh thyme,thyme,thyme leaf,thyme sprig,dried thyme,rosemary,fresh rosemary,rosemary sprig,dried rosemary|=rosemary
fresh parsley,parsley,flat leaf parsley,italian parsley,curly parsley,parsley leaf|=parsley
fresh coriander,coriander,cilantro,fresh cilantro,coriander leaf,cilantro leaf|=coriander
fresh basil,basil,basil leaf,thai basil,fresh basil leaf|=basil
fresh mint,mint,mint leaf|=mint
fresh dill,dill|=dill
chive,fresh chive|=chives
fresh sage,sage,sage leaf,dried sage|=sage
tarragon,fresh tarragon,dried tarragon|=tarragon
fresh oregano,fresh herb,herb,soft herb,mixed fresh herb|~parsley
lemongrass,lemon grass,lemongrass stalk|=lemongrass
curry leaf|=curryLeaves
lime leaf,kaffir lime leaf,makrut lime leaf|~curryLeaves
galangal|~ginger
nori,nori sheet,seaweed,wakame|=nori
puff pastry,puff pastry sheet,ready rolled puff pastry,frozen puff pastry|=puff
shortcrust pastry,pie crust,pie dough,ready rolled shortcrust pastry,pie shell,pastry case,refrigerated pie crust|=pieCrust
filo pastry,phyllo dough,phyllo,phyllo pastry,filo|=filo
pizza dough,pizza base|250 8 50 2|.4|dairy|v
crescent roll dough,croissant dough,biscuit dough|330 6 38 17|.7|dairy|v
wonton wrapper,gyoza wrapper,dumpling wrapper,wonton skin|=gyozaWrap
rice paper,rice paper wrapper|=ricePaper
gnocchi,potato gnocchi|=gnocchi
oven chip,french fry,frozen fry,frozen chip,tater tot,hash brown|160 2.3 25 5.5|.25|frozen|v
fish finger|=fishFingers
ice cream,vanilla ice cream|=iceCream
custard,ready made custard|105 3 16 3|.25|dairy|g
caramel,caramel sauce,dulce de leche|=dulce
coffee,espresso,instant coffee,espresso powder,instant espresso powder,brewed coffee|=coffee
tea,tea bag,green tea,matcha,matcha powder|1 0 .3 0|2|dry|v
protein powder,whey protein,vanilla protein powder|380 75 8 6|2|dry|g
nutritional yeast|=nooch
water,cold water,warm water,hot water,boiling water,lukewarm water,ice water,tap water,ice,ice cube,pasta water,reserved pasta water,pasta cooking water,cooking water|=water`;

/* How much a level American cup of something weighs, in grams. First match wins, so narrow things come first.
   'ml' means it pours. A cup is taken as 240ml. */
const IMP_CUPS=[
 [/\b(?:water|stock|broth|milk|juice|wine|vinegar|oil|buttermilk|passata|soup|beer|stout)$/,'ml'],
 [/\b(?:nutritional yeast)\b/,60],[/\b(?:almond|coconut) flour|ground almonds?|almond meal/,96],[/\bcornflour|corn ?starch|arrowroot|tapioca (?:flour|starch)|potato starch/,125],[/\bcake flour\b/,115],[/\bflour\b/,125],
 [/\bicing sugar|powdered sugar|confectioner/,120],[/\b(?:brown|muscovado|demerara) sugar/,215],[/\bsugar\b|sweetener/,200],[/\bcocoa|cacao/,85],[/\b(?:honey|syrup|treacle|molasses|agave)\b/,335],
 [/\b(?:peanut|almond|cashew|nut) butter|nutella|chocolate spread|tahini/,255],[/\bbutter(?!milk| ?beans?|nut)\b|margarine|shortening|vegetable fat|lard/,227],[/\bcream cheese|mascarpone/,230],[/\bricotta|cottage cheese/,245],[/\bcrème fraîche|creme fraiche|soured? cream|yogh?urt/,240],
 [/\bparmesan|pecorino|parm\b/,100],[/\bfeta|goat|blue cheese|crumbled/,130],[/\bcheese|cheddar|mozzarella|gruy|gouda|monterey|halloumi/,113],
 [/\bpanko/,55],[/\bbreadcrumbs?|bread crumbs?/,110],[/\bcracker crumbs?|biscuit crumbs?|crushed/,100],[/\boats?|oatmeal/,90],[/\bgranola|cornflakes|cereal|krispies/,40],
 [/\bcooked (?:\w+ )?(?:rice|quinoa|couscous|lentils|barley|farro)|leftover rice|(?:rice|quinoa),? cooked/,175],[/\b(?:rice|quinoa|couscous|bulgur|barley|farro|freekeh)\b/,185],[/\bpolenta|cornmeal|semolina|grits/,160],[/\blentils?|split peas?|dal\b/,195],[/\bcooked (?:\w+ )?beans/,170],[/\bbeans?\b|chickpeas/,175],
 [/\bcooked (?:\w+ )?pasta/,140],[/\borzo/,200],[/\bpasta|macaroni|penne|fusilli|shells|noodles/,100],
 [/\bchocolate chips?|chocolate chunks?|chocolate/,170],[/\bdesiccated coconut|shredded coconut|flaked coconut|coconut flakes/,85],[/\bpeanuts|almonds|cashews|pistachios|hazelnuts|pine nuts|nuts\b/,130],[/\bwalnuts|pecans/,110],[/\bseeds?\b/,140],
 [/\braisins|sultanas|currants|dried (?:cranberr|fruit|apricot|cherr)|dates|cranberries/,150],[/\b(?:blue|rasp|black)berr|mixed berries|berries|cherries/,145],[/\bstrawberr/,150],[/\bgrapes/,150],[/\bpineapple|mango|melon|peach|apple/,165],[/\bpumpkin pur|applesauce|apple sauce|mashed banana|banana/,245],
 [/\b(?:baby )?spinach|rocket|arugula|salad leaves|mixed greens|watercress/,30],[/\bkale|chard|lettuce|spring greens|collard/,50],[/\bcabbage|coleslaw|beansprouts|bean sprouts/,85],[/\b(?:basil|parsley|coriander|cilantro|mint|dill|chives|herbs?)\b/,25],
 [/\bpeas\b|sweetcorn|corn\b/,150],[/\bbroccoli|cauliflower/,90],[/\bmushrooms?/,80],[/\bonions?|shallots?/,150],[/\bspring onions?|scallions?|green onions?/,80],[/\bcarrots?/,125],[/\bcelery/,110],[/\bpeppers?\b/,150],[/\btomato(?:es)?\b(?! (?:sauce|pur|paste|soup|passata))/,180],[/\bcourgettes?|zucchinis?|cucumber|aubergine|eggplant/,130],[/\bsquash|pumpkin|sweet potato(?:es)?|potato(?:es)?/,145],[/\bgreen beans|asparagus|mangetout|snow peas/,120],[/\bolives/,150],[/\bkimchi|sauerkraut/,150],
 [/\b(?:chicken|turkey|beef|pork|ham|prawns|shrimp|crab)\b(?! (?:stock|broth|bouillon))/,140],[/\bsalt\b/,280],
 [/\b(?:milk|water|stock|broth|cream|buttermilk|wine|juice|oil|vinegar|beer|stout|cider|coffee|passata|sauce|coconut milk|half-and-half|tequila|rum|vodka|brandy|whisky|soup|salsa|ketchup|mayonnaise|mayo|marinade|dressing|pur[eé]e|tea)\b/,'ml']];

/* Things you count, with a rough weight for the sums. 'of' means people say "a pinch of salt". */
const IMP_COUNT={clove:[4],slice:[30],rasher:[20],stalk:[40],sprig:[1,1],leaf:[.5],head:[350,1],bulb:[50,1],bunch:[25,1],handful:[30,1],pinch:[.4,1],dash:[2,1],splash:[10,1],drizzle:[8,1],glug:[15,1],knob:[15,1],dollop:[25,1],squeeze:[5,1],sheet:[50],fillet:[130],piece:[60,1],cube:[10],ball:[125,1],wedge:[20],strip:[15],scoop:[60,1],nest:[62],punnet:[250,1],block:[250,1],loaf:[600,1],tin:[400],jar:[300,1],packet:[200,1],pouch:[250,1],sachet:[7,1],bag:[200,1],box:[300,1],carton:[400,1],bottle:[330,1],tub:[250,1],stick:[40],ear:[250,1],can:[400],cup:[240],cutlet:[120],round:[60],thumb:[15,1],link:[60],bar:[100,1],pot:[150,1]};
/* What one of these weighs, for foods the main table only sells by weight */
const IMP_ONE={potato:180,potatoNew:40,sweetPotato:250,parsnip:120,beetroot:100,tomato:90,mushrooms:15,radish:10,cucumber:350,whiteCabbage:900,redCabbage:900,asparagus:15,greenBeans:6,strawberries:15,ciabatta:250,mozzarella:125,halloumi:225,feta:200,tofu:280,olives:4,dates:20,prunes:8,sprouts:20,lamb:180,ginger:30,chickThigh:150,sourdough:55,blueberries:2,apricot:8,mussels:15,prawns:12,wings:90,ribs:500,tender:20,rump:225,ribeye:225,chickenWhole:1600,puff:320};
const IMP_UNIT=[
 ['kg','kgs?|kilos?|kilogrammes?|kilograms?'],['mg','mg|milligrams?'],['g','g|gr|gms?|grammes?|grams?'],['cl','cl|centilit(?:re|er)s?'],['dl','dl|decilit(?:re|er)s?'],['ml','mls?|millilit(?:re|er)s?|cc'],['l','l|lit(?:re|er)s?|ltrs?'],
 ['tbsp','tbsps?|tbs|tbls?|tblsps?|table ?spoons?(?:fuls?)?|T(?![a-z])'],['tsp','tsps?|teas?poons?(?:fuls?)?|t(?![a-z])'],['dsp','dsps?|dessert ?spoons?(?:fuls?)?'],
 ['floz','fl\\.? ?oz\\.?|fluid ounces?'],['oz','oz\\.?|ounces?'],['lb','lbs?\\.?|pounds?'],['cup','cups?|c(?![a-z])'],['pint','pints?|pts?'],['quart','quarts?|qts?'],['gallon','gallons?'],
 ['tin','tins?|cans?'],['jar','jars?'],['packet','packets?|packs?|packages?|pkgs?|pkts?'],['pouch','pouch(?:es)?'],['sachet','sachets?|envelopes?'],['bag','bags?'],['box','box(?:es)?'],['carton','cartons?'],['bottle','bottles?'],['tub','tubs?|containers?'],['pot','pots?'],
 ['bunch','bunch(?:es)?'],['handful','handfuls?'],['pinch','pinch(?:es)?'],['dash','dash(?:es)?'],['splash','splash(?:es)?'],['drizzle','drizzles?'],['glug','glugs?'],['knob','knobs?|pats?'],['dollop','dollops?'],['squeeze','squeezes?'],
 ['clove','cloves?'],['slice','slices?'],['rasher','rashers?'],['stalk','stalks?|ribs?(?= (?:of )?celery)'],['sprig','sprigs?'],['leaf','leaf|leaves'],['head','heads?'],['bulb','bulbs?'],['sheet','sheets?'],['cube','cubes?'],['nest','nests?'],['punnet','punnets?|pints?(?= (?:of )?(?:cherry|grape) tomato)'],['block','blocks?'],['loaf','loaf|loaves'],['ear','ears?'],['wedge','wedges?'],['strip','strips?'],['scoop','scoops?'],['ball','balls?'],['bar','bars?'],['piece','pieces?|knuckles?|chunks?'],['fillet','fillets?(?= of)'],['stick','sticks?'],['round','rounds?']];
const IMP_WORDN={half:.5,'a half':.5,'half a':.5,'half an':.5,quarter:.25,'a quarter':.25,'a quarter of a':.25,'three quarters':.75,a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,dozen:12,'a dozen':12,'half a dozen':6,'a couple of':2,'a couple':2,'couple of':2,'a few':3,few:3,several:4};

/* American and other names, for people who shop in the UK. Order matters. */
const IMP_UK=[
 [/\bground (beef|pork|lamb|turkey|chicken|veal|chuck|bison)\b/gi,(m,a)=>(a.toLowerCase()==='chuck'?'beef':a)+' mince'],[/\bground meat\b/gi,'mince'],[/\bhamburger meat\b/gi,'beef mince'],
 [/\bfresh cilantro\b/gi,'fresh coriander'],[/\bcilantro\b/gi,'coriander'],[/\b(?:scallion|green onion)(s?)\b/gi,'spring onion$1'],[/\begg ?plant(s?)\b/gi,'aubergine$1'],[/\bzucchinis?\b/gi,m=>/s$/i.test(m)?'courgettes':'courgette'],[/\barugula\b/gi,'rocket'],[/\b(red |green |yellow |orange )?bell pepper(s?)\b/gi,(m,c,s)=>(c||'')+'pepper'+s],[/\bcrushed red pepper(?: flakes)?\b|\bred pepper flakes\b/gi,'chilli flakes'],[/\b(?:garbanzo beans?|garbanzos)\b/gi,'chickpeas'],[/\bnavy beans\b/gi,'haricot beans'],[/\bfava beans\b/gi,'broad beans'],[/\blima beans\b/gi,'butter beans'],[/\brutabagas?\b/gi,'swede'],[/\bbeets\b/gi,'beetroot'],[/\bsnow peas\b/gi,'mangetout'],[/\bcollard greens\b/gi,'spring greens'],[/\bbok choy\b/gi,'pak choi'],[/\bshrimps?\b/gi,'prawns'],
 [/\b(?:unbleached )?all[- ]purpose flour\b|\bAP flour\b/gi,'plain flour'],[/\bself[- ]rising flour\b/gi,'self-raising flour'],[/\bbread flour\b/gi,'strong white bread flour'],[/\bwhole[- ]wheat flour\b/gi,'wholemeal flour'],[/\bcorn ?starch\b/gi,'cornflour'],[/\bbaking soda\b/gi,'bicarbonate of soda'],[/\b(?:confectioners?[’']?s?[’']?|powdered) sugar\b/gi,'icing sugar'],[/\bsuperfine sugar\b/gi,'caster sugar'],[/(?<!(?:pomegranate|grape|date|carob|apple) )\bmolasses\b/gi,'black treacle'],[/\bgraham crackers?\b/gi,'digestive biscuits'],[/\b(?:light )?corn syrup\b/gi,'golden syrup'],[/\bvegetable shortening\b|\bshortening\b|\bcrisco\b/gi,'white vegetable fat'],
 [/\bheavy (?:whipping )?cream\b/gi,'double cream'],[/\bwhipping cream\b/gi,'double cream'],[/\blight cream\b/gi,'single cream'],[/\bhalf[- ]and[- ]half\b/gi,'single cream'],[/\bsour cream\b/gi,'soured cream'],[/\b(?:2%|1%|low[- ]fat|reduced[- ]fat) milk\b/gi,'semi-skimmed milk'],[/\bskim milk\b/gi,'skimmed milk'],
 [/\btomato paste\b/gi,'tomato purée'],[/\b(low[- ]sodium )?(chicken|beef|vegetable|veg|turkey) broth\b/gi,(m,a,b)=>(a?'low-salt ':'')+b+' stock'],[/\bbouillon cubes?\b/gi,m=>/s$/i.test(m)?'stock cubes':'stock cube'],[/\bbouillon\b/gi,'stock powder'],[/\bgelatin\b/gi,'gelatine'],[/\byogurt\b/gi,'yoghurt'],[/\bchili(?:es|s)?\b(?= (?:flakes?|powder|oil|paste|sauce|pepper|crisp))/gi,'chilli'],[/\bkosher salt\b/gi,'flaky sea salt'],[/\blow[- ]sodium\b/gi,'low-salt'],
 [/\bcanned\b/gi,'tinned'],[/\b(\d+) (?:cans|can)\b/gi,(m,a)=>a+(+a===1?' tin':' tins')],[/\bcans? of\b/gi,m=>/s of/i.test(m)?'tins of':'tin of'],
 [/\bworcestershire\b/gi,'Worcestershire'],[/\bcolor(ed|ing|s)?\b/gi,'colour$1'],[/\bflavor(s|ed|ful|ing)?\b/gi,'flavour$1'],[/\bcaramelize/gi,'caramelise'],[/\bpureed\b/gi,'puréed'],[/\bgray\b/gi,'grey'],[/\bcenter\b/gi,'centre'],[/\bfiber\b/gi,'fibre'],
 [/\bbroiler\b/gi,'grill'],[/\bbroiled\b/gi,'grilled'],[/\bbroiling\b/gi,'grilling'],[/\bbroil\b/gi,m=>m[0]==='B'?'Grill':'grill'],[/\b(cast[- ]iron )?skillet(s?)\b/gi,(m,c,s)=>(c?'cast-iron ':'')+'frying pan'+s],[/\bdutch oven\b/gi,'casserole pot'],[/\bstove ?tops?\b|\bstove\b/gi,'hob'],[/\b(?:cookie|baking) sheet(s?)\b/gi,'baking tray$1'],[/\bsheet pan(s?)\b/gi,'baking tray$1'],[/\bplastic wrap\b|\bsaran wrap\b/gi,'cling film'],[/\bparchment(?: paper)?\b/gi,'baking paper'],[/\b(?:aluminum|tin) foil\b|\baluminum\b/gi,'foil'],[/\bpaper towels?\b/gi,'kitchen paper'],[/\bmuffin tin\b/gi,'muffin tin'],[/\bpowdered milk\b/gi,'milk powder']];

/* Which cooking a dish comes from, by its name. Only used when the recipe doesn't say. */
const IMP_CUISINE=[['Indian',/\b(?:curry|masala|tikka|korma|dal|dhal|daal|biryani|paneer|bhaji|naan|vindaloo|rogan|saag|aloo|chana|jalfrezi|madras|tandoori|samosa|raita|butter chicken)\b/],['Thai',/\b(?:thai|pad (?:thai|kra|see)|tom (?:yum|kha)|massaman|larb|satay)\b/],['Chinese',/\b(?:chow mein|kung pao|szechuan|sichuan|stir[- ]?fry|egg fried rice|fried rice|dim sum|char siu|mapo|hoisin|sweet and sour|wonton|general tso|lo mein|dan ?dan)\b/],['Japanese',/\b(?:ramen|teriyaki|katsu|sushi|udon|miso|tempura|gyoza|donburi|okonomiyaki|yakitori|soba|onigiri)\b/],['Korean',/\b(?:korean|kimchi|bulgogi|bibimbap|gochujang|tteokbokki|japchae)\b/],['Vietnamese',/\b(?:pho|banh mi|bún|vietnamese|summer rolls?)\b/],['Mexican',/\b(?:tacos?|enchiladas?|burritos?|fajitas?|quesadillas?|salsa|guacamole|mexican|tostadas?|chilaquiles|carnitas|pozole|tamales?|nachos|barbacoa|birria|elote|al pastor)\b/],['Italian',/\b(?:pasta|spaghetti|lasagn[ea]|risotto|carbonara|bolognese|pesto|gnocchi|pizza|penne|rigatoni|ragu|ragù|minestrone|tiramisu|focaccia|parmigiana|linguine|tagliatelle|italian|cacio|orzo|marsala|piccata|bruschetta|panna cotta|macaroni)\b/],['French',/\b(?:french|bourguignon|coq au vin|ratatouille|quiche|gratin|dauphinois|cassoulet|crepes?|béarnaise|provençal|croque|soufflé|confit|bouillabaisse|tartiflette|nicoise|niçoise)\b/],['Spanish',/\b(?:paella|tortilla española|spanish|gazpacho|patatas bravas|albondigas|churros|croquetas)\b/],['Greek',/\b(?:greek|moussaka|souvlaki|tzatziki|gyros?|spanakopita|pastitsio|stifado)\b/],['Middle Eastern',/\b(?:shawarma|falafel|hummus|kofta|shakshuka|tabbouleh|middle eastern|lebanese|persian|tagine|fattoush|kibbeh|baba ganoush|za.?atar|turkish|kebabs?)\b/],['British',/\b(?:shepherd.?s pie|cottage pie|toad in the hole|yorkshire|bangers|sunday roast|fish and chips|cornish|scones?|crumble|trifle|victoria sponge|bubble and squeak|ploughman|welsh|scotch|bread and butter pudding|sticky toffee|flapjacks?|crumpets?|mince pies?|roast (?:beef|chicken|potatoes|lamb|pork|dinner))\b/],['American',/\b(?:mac (?:and|&|n) cheese|sloppy joe|cornbread|pulled pork|buffalo|bbq|barbecue|clam chowder|meatloaf|brownies|pancakes|burgers?|smash|gumbo|jambalaya|chili con carne|biscuits and gravy|cobbler|coleslaw|casserole)\b/]];
const IMP_COURSE=[['Baking',/\b(?:cakes?|cookies?|brownies?|muffins?|cupcakes?|scones?|bread|loaf|focaccia|biscuits?|pastry|pastries|buns?(?! ?cha)|rolls?(?= ?(?:$|with|and))|shortbread|flapjacks?|blondies|bagels?|sourdough|croissants?|doughnuts?|donuts?|tart|traybake|gingerbread|pizza dough)\b/],['Sweet',/\b(?:desserts?|puddings?|ice cream|cheesecake|crumble|trifle|mousse|tiramisu|panna cotta|custard|sorbet|fudge|truffles|fool|pavlova|meringue|sundae|cobbler|sweet)\b/],['Breakfast',/\b(?:breakfast|porridge|oatmeal|granola|pancakes?|waffles?|omelettes?|smoothie|overnight oats|french toast|shakshuka|brunch|hash|scrambled)\b/],['Sides',/\b(?:side dish|sides?|mash(?:ed potatoes)?|roast potatoes|slaw|coleslaw|wedges|chips|fries|gravy|stuffing|garlic bread|dips?|chutney|pickles?|sauce|dressing|relish)\b/],['Light',/\b(?:soup|salad|sandwich|wrap|toastie|toast|lunch|starter|appetizer|snack|canapes?)\b/]];
