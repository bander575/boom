export const WEAPONS={
 pistol:{name:'Viper Pistol',icon:'\u25c6',type:'Ranged',damage:18,rate:.48,range:480,speed:850,spread:.03,shots:1,color:'#ffe17a',price:42},
 smg:{name:'Riot SMG',icon:'\u2261',type:'Ranged',damage:8,rate:.11,range:400,speed:780,spread:.16,shots:1,color:'#58e8c1',price:58},
 shotgun:{name:'Scattergun',icon:'\u2731',type:'Ranged',damage:10,rate:.8,range:300,speed:700,spread:.42,shots:6,color:'#ff9d3f',price:65},
 sniper:{name:'Longshot',icon:'\u2578',type:'Ranged',damage:72,rate:1.5,range:850,speed:1400,spread:0,shots:1,pierce:3,color:'#b9efff',price:82},
 rocket:{name:'RPG-9',icon:'\u25b6',type:'Heavy',damage:55,rate:1.8,range:600,speed:420,spread:.04,shots:1,blast:105,color:'#ff6a48',price:100},
 bow:{name:'Recurve Bow',icon:'\u27b6',type:'Ranged',damage:32,rate:.7,range:620,speed:900,spread:.02,shots:1,pierce:1,color:'#9bed78',price:55},
 sword:{name:'Phase Blade',icon:'\u2020',type:'Melee',damage:45,rate:.65,range:92,speed:0,spread:1.2,shots:1,melee:true,color:'#8bf7ff',price:60},
 hammer:{name:'Grav Hammer',icon:'\u22a5',type:'Melee',damage:82,rate:1.35,range:110,speed:0,spread:1.5,shots:1,melee:true,blast:70,color:'#ffb04c',price:78},
 laser:{name:'Helix Laser',icon:'\u223f',type:'Energy',damage:14,rate:.19,range:560,speed:1250,spread:.01,shots:1,pierce:1,color:'#e66cff',price:92}
};
export const CHARACTERS=[
 {id:'rook',name:'ROOK',tag:'Adaptable scavenger',glyph:'R',color:'#b5f23d',weapon:'pistol',unlock:0,ability:'Balanced doctrine',mods:{}},
 {id:'vex',name:'VEX',tag:'Velocity specialist',glyph:'V',color:'#42e8c5',weapon:'smg',unlock:150,ability:'Dash cooldown -35%',mods:{speed:1.18,dodge:.08,dash:1.35,maxHp:.85}},
 {id:'brute',name:'BRUTE',tag:'Close-range juggernaut',glyph:'B',color:'#ff9d3f',weapon:'hammer',unlock:300,ability:'Impact shockwaves',mods:{maxHp:1.35,armor:5,speed:.88,damage:1.12}},
 {id:'nyx',name:'NYX',tag:'Critical marksman',glyph:'N',color:'#d28cff',weapon:'sniper',unlock:500,ability:'Critical kills chain',mods:{crit:.18,damage:1.18,attackSpeed:.88,maxHp:.78}},
 {id:'sol',name:'SOL',tag:'Experimental weapons',glyph:'S',color:'#ff607d',weapon:'laser',unlock:750,ability:'Energy overload',mods:{attackSpeed:1.22,lifeSteal:.04,armor:-2}}
];
export const UPGRADES=[
 {name:'Hollow Points',desc:'Weapon damage increased.',stat:'damage',amount:.12,display:'+12% Damage'},
 {name:'Overclock',desc:'Weapons cycle faster.',stat:'attackSpeed',amount:.13,display:'+13% Attack Speed'},
 {name:'Titanium Weave',desc:'Reinforce your combat shell.',stat:'armor',amount:2,display:'+2 Armor'},
 {name:'Kinetic Boots',desc:'Cross the wasteland faster.',stat:'speed',amount:.1,display:'+10% Move Speed'},
 {name:'Vampiric Rounds',desc:'Damage can restore vitality.',stat:'lifeSteal',amount:.025,display:'+2.5% Life Steal'},
 {name:'Targeting Suite',desc:'Raise critical hit probability.',stat:'crit',amount:.08,display:'+8% Critical Chance'},
 {name:'Reflex Mesh',desc:'Chance to ignore incoming hits.',stat:'dodge',amount:.06,display:'+6% Dodge'},
 {name:'Field Medicine',desc:'Increase maximum health and heal.',stat:'maxHp',amount:18,display:'+18 Max Health'},
 {name:'Fortune Cache',desc:'More scrap and better shop offers.',stat:'luck',amount:12,display:'+12 Luck'},
 {name:'Magnetic Core',desc:'Collect energy from farther away.',stat:'pickup',amount:45,display:'+45 Pickup Range'}
];
export const META=[
 {id:'vitality',name:'Vitality Archive',desc:'+5 starting health per rank',cost:60,max:10},
 {id:'power',name:'Ballistics Archive',desc:'+3% starting damage per rank',cost:75,max:10},
 {id:'fortune',name:'Salvage Archive',desc:'+4 starting luck per rank',cost:65,max:10},
 {id:'mobility',name:'Mobility Archive',desc:'+2% movement speed per rank',cost:70,max:10}
];
export const ENEMY_TYPES={
 crawler:{color:'#d95648',r:13,hp:28,speed:82,damage:8,xp:5,scrap:1},
 runner:{color:'#f29254',r:10,hp:18,speed:145,damage:7,xp:5,scrap:1},
 brute:{color:'#a94c69',r:22,hp:110,speed:52,damage:16,xp:13,scrap:3},
 spitter:{color:'#80b34f',r:15,hp:52,speed:65,damage:9,xp:9,scrap:2,ranged:true},
 splitter:{color:'#8a62d5',r:17,hp:75,speed:78,damage:11,xp:11,scrap:2,split:true},
 elite:{color:'#ffd45a',r:25,hp:280,speed:72,damage:21,xp:30,scrap:10,elite:true}
};
