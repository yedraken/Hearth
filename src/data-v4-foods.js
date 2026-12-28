/* NEW IN 4.0: ingredients for the new recipes, and the short form those recipes are written in. */
Object.assign(F,{
 rocket:['rocket',25,2.6,2,.7,1.2,'veg','v',0,{US:'arugula'}],
 ricePouch:['microwave rice pouch (250g)',150,3.3,30,1.8,.4,'dry','v',['pouch',250,'pouches'],{US:'microwave rice pouch, about 8 oz'}],
 lentilPouch:['cooked lentil pouch (250g)',145,10,20,2,.7,'dry','v',['pouch',250,'pouches'],{US:'vacuum-packed cooked lentils'}],
 cottageCheese:['cottage cheese',80,11,4,2,.45,'dairy','g',0,{}],
 veganCheese:['vegan cheddar-style cheese',300,.5,22,23,1.2,'dairy','v',0,{US:'vegan cheddar shreds'}],
 pitta:['pitta',265,9,53,1.3,.35,'bakery','v',['pitta',60,'pittas'],{US:'pita bread'}],
 bagel:['bagel',265,10,51,1.7,.4,'bakery','v',['bagel',85,'bagels'],{}],
 tortillaChips:['plain tortilla chips',490,6.5,62,23,.6,'dry','v',0,{}],
 pesto:['green pesto (a vegetarian one)',420,4.5,6,42,.8,'sauce','g',0,{}],
 periPeri:['peri-peri sauce',60,.8,6,3.5,.9,'sauce','v',0,{}],
 sweetChilli:['sweet chilli sauce',230,.4,56,.3,.4,'sauce','v',0,{}],
 darkSoy:['dark soy sauce',120,6,24,.1,.5,'sauce','v',0,{LATAM:'salsa de soja oscura'}],
 curryRoux:['Japanese curry roux blocks (check the pack for meat)',510,6.5,45,34,1.3,'sauce','g',0,{ASIA:'curry roux'}],
 riceCakes:['Korean rice cakes (tteok)',230,4,51,.6,.8,'dry','v',0,{UK:'tteok, from Asian supermarkets',US:'tteok, chilled or frozen'}],
 gochugaru:['gochugaru (Korean chilli flakes)',280,12,45,13,2.5,'sauce','v',0,{}],
 dashi:['instant dashi powder',230,24,33,.5,4,'sauce','m',0,{ASIA:'hondashi'}],
 springRollWrap:['spring roll wrappers',290,9,60,1,.7,'frozen','v',['wrapper',20,'wrappers'],{}],
 frozenBerries:['frozen mixed berries',45,1,8,.3,.5,'frozen','v',0,{}],
 palmOil:['red palm oil',880,0,0,100,.8,'sauce','v',0,{UK:'red palm oil, from African shops',US:'unrefined red palm oil'}],
 egusi:['ground egusi (melon seeds)',560,28,15,47,1.6,'dry','v',0,{UK:'ground egusi, from African shops'}],
 yam:['white (puna) yam',118,1.5,28,.2,.4,'veg','v',0,{UK:'puna yam, from African and Caribbean shops',US:'true yam, not sweet potato'}],
 crayfish:['ground dried crayfish',300,63,2,4,4,'sauce','m',0,{UK:'ground crayfish, from African shops',US:'ground dried crayfish or dried shrimp'}],
 dryBlackEyed:['dried black-eyed beans',336,24,48,2,.35,'dry','v',0,{US:'dried black-eyed peas'}],
 oxtail:['oxtail, cut in pieces',260,18,0,21,1.1,'meat','m',0,{LATAM:'rabo de res'}],
 driedChilli:['dried guajillo or ancho chillies',310,11,50,8,3,'sauce','v',['dried chilli',6,'dried chillies'],{UK:'dried guajillo or ancho, online or in big shops'}],
 crab:['cooked crab claws and pieces, in the shell',45,9,0,1,1.8,'meat','m',0,{}],
 chickThighDiced:['diced chicken thigh, skinless',150,19,0,8,.85,'meat','m',0,{}],
 beefStrips:['stir-fry beef strips',150,22,0,6.5,1.3,'meat','m',0,{}],
 lambChops:['lamb loin chops',270,18,0,22,1.6,'meat','m',['lamb chop',110,'lamb chops'],{}],
 pickledJalapeno:['pickled jalapeños',25,.8,4,.3,.7,'sauce','v',0,{}],
 crispOnions:['crisp fried onions',590,6,40,44,.8,'dry','v',0,{US:'French fried onions'}]
});
/* Which of the 14 allergens they usually hold. wing.js adds these to its own list. */
const AL_NEW={curryRoux:'gluten soya celery mustard milk',pesto:'milk nuts',veganCheese:'',cottageCheese:'milk',pitta:'gluten',bagel:'gluten sesame',darkSoy:'gluten soya',dashi:'fish',springRollWrap:'gluten',crayfish:'crustaceans',crab:'crustaceans',crispOnions:'gluten',periPeri:'sulphites',lentilPouch:'celery',egusi:'',tortillaChips:''};
const V4C={M:'Main',L:'Light',S:'Sides',W:'Sweet',B:'Baking',K:'Breakfast'},V4=[],SETS={};
/* [id, course, cuisine, who for, base, heroes, title, summary, why, kit, before you start, ingredients, steps, lean, bulk, tomorrow, drink, signs, fixes, collections] */
function v4(list){const made=list.map(x=>{if(x[19])SETS[x[0]]=x[19].split(' ');return{id:x[0],course:V4C[x[1][0]],cui:x[2],ctx:x[3],base:x[4],hero:x[5]?x[5].split(' '):[],title:x[6],sum:x[7],why:x[8],kit:x[9],mise:x[10],ing:x[11],steps:x[12],lean:{note:x[13][0],...x[13][1]},bulk:{note:x[14][0],...x[14][1]},day2:x[15],drink:x[16],look:x[17],fix:x[18]}});addFull(made);made.forEach(m=>V4.push(m.id))}
PICKS.push(['Rice pouch',3,['ricePouch']],['Lentil pouch',3,['lentilPouch']],['Cottage cheese',2,['cottageCheese']],['Pitta',3,['pitta']],['Bagels',3,['bagel']],['Yam',0,['yam']],['Oxtail',1,['oxtail']],['Black-eyed beans (dried)',3,['dryBlackEyed']],['Rice cakes',3,['riceCakes']]);
/* The air fryer is a heat of its own: it needs no oven, and no ring on the hob */
HEAT.air=['Air fryer',0,'Air'];
