/// ARMOR & WEAPONS ///
export const armorTable = [ /* crit = choose weapon type and gain random augmented effect. Augments add +50c value. +1 to all armor while pristine.
1. Light: Replenish one Influence on initiative and after being crit
2. Earth: Gain 1 shield after initiative and after being crit
3. Fire: Take an extra action on your first turn after initiative and immediately after being crit
4. Water: Heal 10% after initiative and after being crit
5. Wind: Gain cover against melee attacks 
6. Dark: Enemies on your tile are considered to be in rubble   */ 
    { roll: 2, text: "Junk armor: +5 def, 60c" },
    { roll: 3, text: "Scrap armor: +6 def, 70c" },
    { roll: 4, text: "Leather armor: +7 def, 80c" },
    { roll: 5, text: "Chain armor: +8 def, 90c" },
    { roll: 6, text: "Metal armor: +9 def, 100c" },
    { roll: 7, text: "Plate armor: +10 def, 110c" },
    { roll: 8, text: "Wasteland armor: +12 def, 120c" },
    { roll: 9, text: "Ranger armor: +14 def, 130c" },
    { roll: 10, text: "Combat armor: +16 def, 140c" },
    { roll: 11, text: "Infantry armor: +18 def, 150c" },
    { roll: 12, text: "Assault armor: +20 def, 160c" },
    { roll: 13, text: "Mutant armor: +22 def, 170c" },
    { roll: 14, text: "Paladin armor: +24 def, 180c" },
    { roll: 15, text: "Dragon armor: +26 def, 190c" },
    { roll: 16, text: "Titan armor: +28 def, 200c" }
];

export /* crit = choose weapon type and gain random augmented effect. Augments add +50c value. +1 damage while pristine.
1. Incendiary: adds burn 
2. Toxic: adds poison 
3. Destructive: converted to explosive splash (or adds +1 splash range)
4. Barbed: adds bleed
5. Cryogenic: adds shock
6. Extended: +1 range */
    const weapons = {
        E1: [[6, "Pistol", "5 P", "small", "mid", "AGI", "30c"],
        [8, "Revolver", "6 P", "small", "mid", "AGI", "40c"],
        [10, "Combat Pistol", "7 P", "small", "mid", "AGI", "50c"],
        [12, "Magnum", "8 P", "small", "mid", "AGI", "60c"],
        [14, "Big Iron", "9 P", "small", "mid", "AGI", "70c"],
        [99, "Deadeye", "10 P", "small", "mid", "AGI", "80c"]],
        E2: [[6, "Taser", "6 N", "cell", "mid", "INT", "40c"],
        [8, "Zap Pistol", "7 N", "cell", "mid", "INT", "50c"],
        [10, "Static Pistol", "8 N", "cell", "mid", "INT", "60c"],
        [12, "Arc Pistol", "9 N", "cell", "mid", "INT", "70c"],
        [14, "Gauss Pistol", "10 N", "cell", "mid", "INT", "80c"],
        [99, "Zeus", "11 N", "cell", "mid", "INT", "90c"]],
        E3: [[6, "Musket", "7 P", "large", "long", "AGI", "50c"],
        [8, "Carbine", "8 P", "large", "long", "AGI", "70c"],
        [10, "Hunting Rifle", "9 P", "large", "long", "AGI", "90c"],
        [12, "Combat Rifle", "10 P", "large", "long", "AGI", "110c"],
        [14, "Assault Rifle", "11 P", "large", "long", "AGI", "130c"],
        [99, "Furiosa", "12 P", "large", "long", "AGI", "150c"]],
        E4: [[6, "Pulse Rifle", "2x5 N", "core", "long", "INT", "60c"],
        [8, "Photon Rifle", "2x6 N", "core", "long", "INT", "80c"],
        [10, "Electron Rifle", "2x7 N", "core", "long", "INT", "100c"],
        [12, "Ion Rifle", "2x8 N", "core", "long", "INT", "120c"],
        [14, "Plasma Rifle", "2x9 N", "core", "long", "INT", "140c"],
        [99, "Neutrino", "2x10 N", "core", "long", "INT", "160c"]],
        E5: [[6, "Boomstick", "3x4 P", "small", "short", "AGI", "50c"],
        [8, "Hunting Shotgun", "3x5 P", "small", "short", "AGI", "60c"],
        [10, "Caravan Shotgun", "3x6 P", "small", "short", "AGI", "70c"],
        [12, "Combat Shotgun", "3x7 P", "small", "short", "AGI", "80c"],
        [14, "Riot Shotgun", "3x8 P", "small", "short", "AGI", "90c"],
        [99, "Invictus", "3x9 P", "small", "short", "AGI", "100c"]],
        E6: [[6, "Laser Cutter", "8 N", "energy", "short", "INT", "60c"],
        [8, "Capacitor Gun", "9 N", "energy", "short", "INT", "70c"],
        [10, "Volt Emitter", "10 N", "energy", "short", "INT", "80c"],
        [12, "Plasma Chamber", "11 N", "energy", "short", "INT", "90c"],
        [14, "Gamma Array", "12 N", "energy", "short", "INT", "100c"],
        [99, "Hyperbeam", "13 N", "energy", "short", "INT", "110c"]],
        O1: [[6, "Catapult", "11 X splash next round", "fuel", "extra long", "AGI", "80c"],
        [8, "Trebuchet", "12 X splash next round", "fuel", "extra long", "AGI", "110c"],
        [10, "Ballista", "13 X splash next round", "fuel", "extra long", "AGI", "140c"],
        [12, "Cannon", "14 X splash next round", "fuel", "extra long", "AGI", "170c"],
        [14, "Howitzer", "15 X splash next round", "fuel", "extra long", "AGI", "200c"],
        [99, "Lightbringer", "16 X splash next round", "fuel", "extra long", "AGI", "230c"]],
        O2: [[6, "Hand Mortar", "10 X splash", "fuel", "mid", "AGI", "70c"],
        [8, "Grenade Launcher", "11 X splash", "fuel", "mid", "AGI", "100c"],
        [10, "Stinger", "12 X splash", "fuel", "mid", "AGI", "130c"],
        [12, "Rocket Launcher", "13 X splash", "fuel", "mid", "AGI", "160c"],
        [14, "Bazooka", "14 X splash", "fuel", "mid", "AGI", "190c"],
        [99, "Judgement", "15 X splash", "fuel", "mid", "AGI", "220c"]],
        O3: [[6, "Weak Melee", "6 P", "-", "melee", "STR", "30c"],
        [8, "Medium Melee", "7 P", "-", "melee", "STR", "50c"],
        [10, "Strong Melee", "8 P", "-", "melee", "STR", "70c"],
        [12, "Powerful Melee", "9 P", "-", "melee", "STR", "90c"],
        [14, "Extreme Melee", "10 P", "-", "melee", "STR", "110c"],
        [99, "Ultimate Melee", "11 P", "-", "melee", "STR", "130c"]],
        O4: [[6, "Brass Knuckles", "2x4 P", "-", "melee", "END", "30c"],
        [8, "Wristblade", "2x5 P", "-", "melee", "END", "50c"],
        [10, "Wolf Jaw", "2x6 P", "-", "melee", "END", "70c"],
        [12, "Piston Glove", "2x7 P", "-", "melee", "END", "90c"],
        [14, "Bear Claw", "2x8 P", "-", "melee", "END", "110c"],
        [99, "Godhand", "2x9 P", "-", "melee", "END", "130c"]],
        O5: [[6, "Jumper Cables", "2x4 X", "-", "melee", "STR", "50c"],
        [8, "Cattle Prod", "2x5 N", "-", "melee", "STR", "70c"],
        [10, "Welding Torch", "2x6 X", "-", "melee", "STR", "90c"],
        [12, "Tesla Coil", "2x7 N", "-", "melee", "STR", "110c"],
        [14, "Lightning Rod", "2x8 X", "-", "melee", "STR", "130c"],
        [99, "Ragnarok", "2x9 N", "-", "melee", "STR", "150c"]],
        O6: [[6, "Shock Glove", "6 N", "-", "melee", "END", "50c"],
        [8, "Whalloper", "7 X", "-", "melee", "END", "70c"],
        [10, "Wire Wraps", "8 N", "-", "melee", "END", "90c"],
        [12, "Kinetic Fist", "9 X", "-", "melee", "END", "110c"],
        [14, "Thermite Glove", "10 N", "-", "melee", "END", "130c"],
        [99, "Firecracker", "11 X", "-", "melee", "END", "150c"]]
    };

export const recipeTable = [ //gain a random magazoine on crit scavenge, unlocking the next recipe from that book in order. 
    { book: "Gunsmith Magazine", recipe: "1 Gun Scrap + gun = auto mod: -1 dmg, 2x hits, +1 ammo" },
    { book: "Gunsmith Magazine", recipe: "1 Gun Scrap + gun = scope mod: Use action to aim down scope. next attack gains +1 dmg and is an aimed shot" },
    { book: "Gunsmith Magazine", recipe: "1 Armor Scrap + melee/fist = hydraulic mod: +1 dmg, 1 turn cooldown" },
    { book: "Gunsmith Magazine", recipe: "1 Tech Scrap + weapon = Underclock mod: -1 dmg, get an aimed shot on a 5." },
    { book: "Gunsmith Magazine", recipe: "1 Tech Scrap + weapon = Overclock mod: +1 dmg, cannot get aimed shots. " },
    { book: "Gunsmith Magazine", recipe: "1 Armor Scrap + gun + melee/fist = gunblade mod: -1 dmg to both, combine weapons, can attack with both weapons in same action" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 Armor Scrap = 1 molatov: 9 X Splash+burn, mid, STR, 25c" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 3 water/rations = 3 cleaner water/rations (irradiated > dirty > clean)" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 animal flesh = 1 stimpak" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 mutant flesh = 1 ambrosia" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 human flesh = 1 adrenaline" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 serum  = 1 panacea: -1 to all statuses, addictive, 30c" },
    { book: "Tinker's Digest", recipe: "Autojacker + 1 of each scrap = Harness: adds 3 item slots, does not take up inventory slot, 50c" },
    { book: "Tinker's Digest", recipe: "Hackerator + 1 of each scrap = Scouter: before initiative, learn weapon+armor of 1 enemy, or search any tile to short range, bulky, 50c"},
    { book: "Tinker's Digest", recipe: "Hammerator + 1 of each scrap = Helmet: +1 all armor, bulky, 50c" },
    { book: "Tinker's Digest", recipe: "Generator + 1 of each scrap = Stabilizer: +10 max HP, bulky, 50c" },
    { book: "Tinker's Digest", recipe: "Breatherator + 1 of each scrap = Regulator: heal 10% HP when sleeping, bulky, 50c" },
    { book: "Tinker's Digest", recipe: "Illuminator + 1 of each scrap = Targeter: +1 dmg with weapons, bulky, 50c" }
];


export const ammoTable = [ // crit = get ammo of your choice (random grenade tier) and find offering bowl in the shape of a mouth: insert up to 10 of any flesh, including your own (+1 injury): converts 5:1 eldritch knife (pointed tooth with a fleshy handle shaped into a knife)
    { type: "Small Rounds", roll: "1d6+6", cost: 5 }, 
    { type: "Energy Cells", roll: "1d6+4", cost: 10 },  
    { type: "Grenades", roll: "1d6", cost: 0 }, 
    { type: "Fuel", roll: "1d6", cost: 20 }, 
    { type: "Large Rounds", roll: "1d6+4", cost: 10 }, 
    { type: "Energy Cores", roll: "1d6+2", cost: 15 } 
];
export const grenadeTable = [ 
    { max: 6, name: "Scrap Grenade", dmg: "10 X splash", cost: "20c" },
    { max: 8, name: "Gas Grenade", dmg: "11 X splash", cost: "25c" },
    { max: 10, name: "Frag Grenade", dmg: "12 X splash", cost: "30c" },
    { max: 12, name: "Chem Grenade", dmg: "13 X splash", cost: "35c" },
    { max: 14, name: "Nuclear Grenade", dmg: "14 X splash", cost: "40c" },
    { max: 99, name: "Fusion Grenade", dmg: "15 X splash", cost: "45c" }
];

// ---------- PERK DATA ----------

export const perkData = {
    STRENGTH: [
        { name: "Big Back", desc: "Gain +1 heavy limit and you cannot be shoved or grappled." },
        { name: "Berserker", desc: "Gain an extra action by skipping your next turn or after slaying an enemy." },
        { name: "Blacksmith", desc: "Repairing costs 1 fewer scrap." },
        { name: "Healing Factor", desc: "Remove 1 Injury when you sleep while at full HP." },
        { name: "Zero Waste", desc: "Harvesting a slain creature has a 50% chance to yield an additional scrap/flesh." },
        { name: "Carnivore", desc: "Consuming flesh gives an extra -1 Hunger and heals 10% HP." },
        { name: "Boomer", desc: "Explosive splash damage splashes to short range with -2 damage." },
        { name: "Hidden Gem", desc: "When you scavenge you also find a heavy junk item with a 1d6x10c value." },
        { name: "Chiropractor", desc: "When you cripple an enemy limb, you can cripple another different limb." },
        { name: "Iron Man", desc: "Your limbs cannot be crippled." },
        { name: "Saboteur", desc: "Your attacks always detonate explosive tiles and you automatially disarm traps you trigger." },
        { name: "Heavy Metal", desc: "Gain +1 energy armor for each heavy weapon you have." }
    ],

    AGILITY: [
        { name: "Specialist", desc: "Deal +1 damage with all attacks using a chosen weapon type." },
        { name: "Cardio Bunny", desc: "Sprint costs no action but moves -1 distance and the save requires a 6 to succeed." },
        { name: "Adrenaline Rush", desc: "When you use Resist on a roll and take a result below a 4, regain Resist. " },
        { name: "Gotta Go Fast", desc: "Sprint moves +1 distance and if you do not attack it also grants you Defend." },
        { name: "Ninja", desc: "You can move while sneaking and can attempt to sneak on any terrain." },
        { name: "Guerrilla", desc: "Rubble is instead treated as cover for you." },
        { name: "Sniper", desc: "Attacks ignore cover and weapons with long or extra long range gain +1 range." },
        { name: "Perfectionist", desc: "Restore Luck and heal 10% HP when you roll a critical success." },
        { name: "Jack of All Trades", desc: "Gain another Background and another Skill with different stats from your first Skill." },
        { name: "Quantum Clip", desc: "Each turn a random ammo type will not be consumed by your weapon attacks." },
        { name: "Secret Technique", desc: "Aimed shots with a chosen damage type apply its associated ailment." },
        { name: "Gun Fu", desc: "Gain +1 physical armor for each enemy in melee range." }
    ],

    ENDURANCE: [
        { name: "Mirror Force", desc: "When you lose HP while Defending or from a crit, the attacker loses the same amount." },
        { name: "Fast Metabolism", desc: "Gain +10 max HP and immunity to ailments." },
        { name: "Acquired Taste", desc: "Treat irradiated food and drink as dirty instead." },
        { name: "Second Wind", desc: "Status removal effects are twice as effective when the affected status is above 5." },
        { name: "All-nighter", desc: "You can scavenge a settlement instead of sleeping." },
        { name: "Glorious Evolution", desc: "Serum lasts two days and suppresses the effects of statuses above 5." },
        { name: "Radiotherapy", desc: "Heal 10% HP each time you gain one or more Mutation." },
        { name: "Hoarder", desc: "Stackables can now stack to 20 before becoming heavy." },
        { name: "Perseverance", desc: "After rolling a stat at 0 or 1, restore Skill." },
        { name: "Stand By Me", desc: "You can bring an ally when you move and can intercept non aimed shots against allies." },
        { name: "Divine Intervention", desc: "Influenced saving throws can still refresh Influence when choosing the gold die." },
        { name: "Autophagy", desc: "Remove 1 Mutation when you sleep if you did not eat or drink that day." }
    ],

    INTELLIGENCE: [
        { name: "Artisan", desc: "Pristine items have +30% sell value." },
        { name: "Substance Enthusiast", desc: "Heal 10% HP when you use an addictive item." },
        { name: "Trash to Treasure", desc: "You can use broken items, applying the reversed bonus of their pristine versions." },
        { name: "Discerning Eye", desc: "You can reroll the type of scavenging complication you get once." },
        { name: "Gifted", desc: "You can replace two rolled 1s with a 6." }, 
        { name: "Green Thumb", desc: "Plants gain +2 yield but are destroyed if removed from your inventory." },
        { name: "Cyberpunk", desc: "Using technology when scavenging gives an additional +1 dice to the roll." },
        { name: "Mastermind", desc: "All Influence effects can be used in place of one another." },
        { name: "Rare Hunter", desc: "Gain +1 reroll for scavenged loot or +3 rerolls if it was a critical success." },
        { name: "Chip and Shatter", desc: "Aimed shots with guns can cripple armor, reducing the associated armor value by 1." },
        { name: "Alchemist", desc: "When you repair an artifact or mutate a weapon, generate 2 dirty water." },
        { name: "Magnetic Field", desc: "Gain +1 radiation armor for every 2 Tech items you have." }
    ],

    CHARISMA: [
        { name: "Exalted Flesh", desc: "Gain +1 Injury to harvest your own flesh, generating 2 human flesh." },
        { name: "Do Not Go Gently", desc: "Luck gives 2 dice to rolls using a stat at 0 or 1." },
        { name: "VIP Member", desc: "Sleeping in a settlement is free and twice as effective." },
        { name: "True Grit", desc: "Resist causes the roll to be a minimum of 3 dice and can be used on other players." },
        { name: "Good Karma", desc: "Gain an additional gold stat. Critical fails now count as regular fails." },
        { name: "Esper", desc: "You can spend HP instead of ammo equal to 40% the ammo's value when attacking with guns." },
        { name: "Vampire", desc: "You can drink the blood of recently slain creatures." },
        { name: "Sane in the Membrane", desc: "Gain immunity to madness and addiction withdrawl only lasts 1 day." },
        { name: "Technophile", desc: "Heal 10% HP when you use or repair a technology." },
        { name: "Art of the Deal", desc: "Haggling gives items a 10% better buy or sell value." },                                                                                                                                                                                     
        { name: "Oh Baby a Triple", desc: "You can replace any rolled triples with a 6." },
        { name: "Cool Guys Don't Look at Explosions", desc: "Gain +3 explosive armor." }
    ]
};

export const backgroundData = [
    { name: "Technician", desc: "Repairing weapons takes 1 fewer scrap and does not require a roll." },
    { name: "Mechanic", desc: "Repairing armor takes 1 fewer scrap and does not require a roll." },
    { name: "Farmer", desc: "You can purify rations 3:2 (irradiated → dirty → clean)." },
    { name: "Chef", desc: "You can convert any 2 flesh into 1 Fuel." },
    { name: "Doctor", desc: "You can convert 2 Armor Scraps into 1 Bandage." },
    { name: "Soldier", desc: "You can convert Gun Scraps into Small Rounds and 3 Small Rounds ↔ 2 Large Rounds." },
    { name: "Plumber", desc: "You can purify water 3:2 (irradiated → dirty → clean)." },
    { name: "Chemist", desc: "You can convert any 3 Medicine into 2 of another Medicine." },
    { name: "Scientist", desc: "You can convert any 3 irradiated items into 1 Serum." },
    { name: "Engineer", desc: "Repairing technology takes 1 fewer scrap and does not require a roll." },
    { name: "Tailor", desc: "You can convert any 3 scrap into 2 of another scrap." },
    { name: "Electrician", desc: "You can convert Tech Scraps into Energy Cells and 3 Energy Cells ↔ 2 Energy Cores." }
];

// === Ruins Table ===
export const RuinsTable = { // abundant = +1 to roll, +1 reroll, and no multi-scavenge penalty
    11: "Office: Scavenges contain a vending machine with hidden 1d6 healthy water for 10c each. Autojacker to open.",
    12: "Mall: Can use illuminator to scavenge again instead of sleeping.",
    13: "Bunker: Scavenged items are pristine.",
    14: "Campground: Contains a map to buried treasure 3 random hexes away containing a treasure chest with 3d6*20c.",
    15: "University: Gain a random perk book. Read instead of sleeping/scavenging 3 times to gain that perk, bulky, 100c. ",
    16: "Factory: Contains a random heavy multitech (functions as two techs combined)",
    21: "Museum: Contains a random artifact you don't have.",
    22: "Armory: Scavenging armor is abundant.",
    23: "Park: Contains a random large plant. (heavy, +2 yield).",
    24: "Railyard: Generates another Railyard on a corner hex. You can fast travel between cleared Railyards.",
    25: "Library: Order a magazine that arrives on level up",
    26: "Warehouse: Scavenging scrap is abundant.",
    31: "Casino: Scavenges contain slot machines. Spend 30c to make 1d6×10c, can Luck/Resist. Crit = 100c + break, 1 = break. use hackerator to make roll a crit",
    32: "Graveyard: Contains one of each offering vessel",
    33: "Workshop: Scavenging tech is abundant.",
    34: "Missile Silo: Spend 10 of each scrap to fire a nuclear missile at any hex (annihilates towns for -1 morale)",
    35: "Fuel Station: Scavenging here contains pumps with 1d6 fuel each, costs 25c per fuel. Use generator to drain pump",
    36: "Bank: Deposit cash, grows 20% on level up. Withdraw at any bank.",
    41: "Army Base: Scavenging weapons is abundant.",
    42: "Restaurant: Scavenging rations is abundant",
    43: "Quarry: Scavenges contain a heavy ore deposit worth 1d6×20c, can be excavated with a grenade or hammerator.",
    44: "Crashed Ship: Contains an elite max tier aberration that attacks after combat. flees below half hp. 1/6 to attack after any combat with +1 dmg and all armor. harvest for augmented biogel (make item augmented)",
    45: "Outpost: Scavenging ammo is abundant.",
    46: "Foundry: Can upgrade one Tinker's Digest crafted item to heavy with doubled effect",
    51: "Stadium: Generates a settlement 3 hexes away from one of three random factions.",
    52: "Observatory: Generates a Ruins from 5 choices 3 hexes away.",
    53: "Airport: Pay 10c per player to fast travel to any cleared hex.",
    54: "Resort: Generates adjacent irradiated lake (+1 Mutation each way) with uninhabited island (+3 to scavenging). use breatherator to avoid Mutation.",
    55: "Subway: Generates another Subway 5 hexes away. You can fast travel between cleared Subways.",
    56: "Laboratory: Contains a random Serum roll.",
    61: "Hospital: Scavenging meds is abundant.",
    62: "Supermarket: Gain +3 rerolls when scavenging.",
    63: "Hotel: Sleeping here grants 'Well Rested' and refreshes all Influence.",
    64: "Construction Yard: Copies the effect of any ruins you have encountered.",
    65: "Brewery: Scavenging water is abundant.",
    66: "Church: No battle. Friendly cultist merchant with 2 max tier cultist guards sells 3 of each eldritch item."
};

// === Monster Data ===
export const monsterData = { //flies = ignores rubble and has cover vs melee attacks. elite = 2x HP and +1 dmg. madness = CHA save or -5 HP, excess becomes Fatigue. Boss: 3x HP, +2 dmg and gain boss action
    E1: { //boss action: alternate: mid range firebomb X trap damage + burns, mid range bear trap that applies on target immediately
        label: "Cannibals", notes: "special: hidden bear traps. Shove on 6. Loot: weapons, armor, human flesh", subs: [ 
            { name: "Raider", hp: 14, def: 8, notes: "scaled armor, scaled melee, 11 P trap + 2x cripple legs" }, // 1-6
            { name: "Savage", hp: 16, def: 13, notes: "scaled armor, scaled melee, 12 P trap + 2x cripple legs" }, // 7-8
            { name: "Barbarian", hp: 18, def: 18, notes: "scaled armor -1, scaled melee +1 dmg, 13 P trap + 2x cripple legs" }, // 9-10
            { name: "Berserker", hp: 20, def: 23, notes: "scaled armor -1, scaled melee +1 dmg, 14 P trap + 2x cripple legs" }, // 11-12
            { name: "Juggernaut", hp: 22, def: 28, notes: "scaled armor -2, scaled melee +2 dmg, 15 P trap + 2x cripple legs" }, // 13-14
            { name: "Chieftain", hp: 24, def: 33, notes: "scaled armor -2, scaled melee +2 dmg, 16 P trap + 2x cripple legs" } // 15+
        ]
    },
    E2: { //boss action: Leap strike: short range move+slam 10+tier P short splash other. cooldown 1. 
        label: "Beasts", notes: "special: lair (beast has defend and +2 dmg in lair) Loot: animal flesh", subs: [ 
            { name: "Kappa", hp: 8, def: 14, notes: "5 X + madness, mid" }, //Sea creatures that spit volatile fluids and scream, resembles a lobster
            { name: "Wildcat", hp: 10, def: 19, notes: "7 P melee+bld, +1 spd" }, //wild cats, unchaged by evolution
            { name: "Raptor", hp: 12, def: 24, notes: " 8 P melee, grapple on 6, +1 spd" }, //lab grown dinosaurs
            { name: "Wendigo", hp: 14, def: 29, notes: "10 P melee, shove on 6" }, //Bipedal bears with antlers and long talons
            { name: "Manticore", hp: 16, def: 34, notes: "2x9 P melee + psn, shove on 6, +1 spd" }, //giant animal that resembles a wolf but with all scorpion appendeges and covered in carapace plates
            { name: "Dragon", hp: 18, def: 39, notes: "11 X+R splash + poison + burn, short, flies" } //Giant winged lizards that spew toxic ash.
        ]
    },
    E3: { //boss action: Spawn 4 eggs in short range around self. cooldown 1.
        label: "Nesters", notes: "special: eggs, Loot: animal flesh", subs: [ // eggs have 50% to hatch into swarmer each round, swarmers have 0 armor, 1 HP, -1 dmg, no loot. standing on or attacking eggs breaks them
            { name: "Gator", hp: 10, def: 12, notes: "6 P melee + bleed, grapple on 6" },
            { name: "Bubbler", hp: 12, def: 17, notes: "7 N short, regen 2: disabled 1 round by E dmg" }, //giant aggressive lobsters that spew high pressure bubbles
            { name: "Salamander", hp: 14, def: 22, notes: "8 X + burn, short" }, //Giant reptiles that spew fire
            { name: "Basilisk", hp: 16, def: 27, notes: "9 N + shock, mid" }, //Giant Snakes that fire a psychic beam with their eyes
            { name: "Gryphon", hp: 18, def: 32, notes: "11 P melee, flies, +1 spd" }, //giant animal with the body of an eagle but head of a lion
            { name: "Myrmidon", hp: 20, def: 37, notes: "2x12 P melee, grapples on 6" } //Giant bipedal ants that fight with weapons
        ]
    },
    E4: { //boss action: Spawn burrow in melee and immediately enter and exit elsewhere. cooldown 1. 
        label: "Burrowers", notes: "special: burrow, Loot: animal flesh", subs: [//burrowers can enter or exit a burrow once per turn as a free action, all burrows are connected.
            { name: "Silverfish", hp: 10, def: 12, notes: "5 P+R, melee, flies (cover vs melee)" },//Giant silverfish that fly
            { name: "Wolpertinger", hp: 12, def: 17, notes: "6 P+psn, melee, grapples on 6" }, //rodents of unusual size
            { name: "Ninetails", hp: 14, def: 22, notes: "3x7 N, melee, +1 spd" }, //foxes with electrified tails
            { name: "Cerberus", hp: 16, def: 27, notes: "9 X splash + burn, short" }, //multiheaded burrowint mammals that spit fireballs
            { name: "Widow", hp: 18, def: 32, notes: "11 P+psn, melee, +1 spd, grapples on 6" }, //giant spider 
            { name: "Hydra", hp: 20, def: 37, notes: "3x11 P melee + poison," } //Giant snake with many heads
        ]
    },
    E5: { //boss action: fires 10+tier X XLong artillery weapon. only loses 25% on full cripple. 
        label: "Robots", notes: "special: explosive tile, loses 25% hp when crippled. Loot: Armor Scraps", subs: [
            { name: "Police Bot", hp: 12, def: 16, notes: "7 N short" },
            { name: "Watchdog", hp: 16, def: 21, notes: "8 P melee + bleed, +1 spd" },//robotic home security dog
            { name: "Medical Bot", hp: 20, def: 26, notes: "9 N + shock, short" }, //robot with 4 arms attached with several medical tools and coolant tanks, used in hospitals.
            { name: "Patriot", hp: 24, def: 31, notes: "2x9 X splash, long" }, //a mobile autonomous missile battery used for defense
            { name: "War Bot", hp: 28, def: 36, notes: "11 P+N mid" }, // armored robot with weaponized arms, each outfitted with rifles and lasers
            { name: "Annihilator", hp: 32, def: 41, notes: "13 N+R, long, recharge 1" } //robot with a giant radar dish on its torso that emits high energy beams
        ]
    },
    E6: { //boss action: designate row or column to fire piercing lasers next round for mines damage. 
        label: "Androids", notes: "special: hidden pulse mines. Loot: Tech Scrap", subs: [ // humanoid robots built for war and espionage, weapons are part of their bodies
            { name: "Sentry", hp: 10, def: 12, notes: "scaled energy weapons, 11N mines" },
            { name: "Patroller", hp: 12, def: 17, notes: "scaled energy weapons, 12N mines" },
            { name: "Trooper", hp: 14, def: 22, notes: "scaled energy weapons +1 dmg, 13N mines" },
            { name: "Eradicator", hp: 16, def: 27, notes: "scaled energy weapons +1 dmg, 14N mines" },
            { name: "Assassin", hp: 18, def: 32, notes: "scaled energy weapons +2 dmg, 15N mines" },
            { name: "Terminator", hp: 20, def: 37, notes: "scaled energy weapons +2 dmg, 16N mines" }
        ]
    },
    O1: { //boss action: apply effects of any two artifacts to long range. 
        label: "Cultists", notes: "special: madness tile, uses mutated weapons, 1 also has random artifact. Loot: weapons, artifact, human flesh", subs: [ // mutated weapons = uses CHA to attack, damage converted to radiation
            { name: "Initiate", hp: 10, def: 8, notes: "scaled mutated weapons" },
            { name: "Acolyte", hp: 12, def: 13, notes: "scaled mutated weapons" },
            { name: "Disciple", hp: 14, def: 18, notes: "scaled mutated weapons +1 dmg" },
            { name: "Priest", hp: 16, def: 23, notes: "scaled mutated weapons +1 dmg" },
            { name: "Fanatic", hp: 18, def: 28, notes: "scaled mutated weapons +2 dmg" },
            { name: "Elder", hp: 20, def: 33, notes: "scaled mutated weapons +2 dmg" }
        ]
    },
    O2: { //boss action: create cover on self and regenerate 1 shield (up to 3). 
        label: "Drones", notes: "special: rubble, flies, have 3 shield (ignores first 3 damaging hits), Loot: Gun Scraps", subs: [ //robots deployed by aliens that look like biblically accurate angels
            { name: "Observer", hp: 10, def: 6,  notes: "2x5 N, mid" },
            { name: "Excavator", hp: 12, def: 11, notes: "2x6 X, mid" },
            { name: "Assimilator", hp: 14, def: 16, notes: "7 R+madness, short" },
            { name: "Destroyer", hp: 16, def: 21, notes: "11 X splash, mid" },
            { name: "Suppressor", hp: 18, def: 26, notes: "2x10 N + shock, mid" },
            { name: "Invader", hp: 20, def: 31, notes: "13 R splash+burn, long" }
        ]
    },
    O3: { //boss action: create toxic zone on self and 1 adjacent tile that applies +2 dmg taken and -2 dmg dealt for players
        label: "Revenants", notes: "special: cover, +1 spd, can't lose more than 3 HP per hit,  Loot: mutant flesh", subs: [ //dead humans that were reanimated into eldritch horrors
            { name: "Lifemarked", hp: 10, def: 6, notes: "5 P+R melee, grapples on 6" },
            { name: "Chaosmarked", hp: 12, def: 11, notes: "8 P + madness, melee" },
            { name: "Toxinmarked", hp: 14, def: 16, notes: "9 R splash+poison other, melee" },
            { name: "Bloodmarked", hp: 16, def: 21, notes: "10 P splash+bleed other, melee " },
            { name: "Firemarked", hp: 18, def: 26, notes: "11 X splash+burn other, melee" },
            { name: "Voltmarked", hp: 20, def: 31, notes: "12 N splash+shock other, melee" }
        ]
    },
    O4: { //boss action: create madness tile within short range 
        label: "Aberrations", notes: "special: madness tile. regenerate 2 hp per round, Loot: mutant flesh", subs: [ //madness tile = start of each round, make madness roll if in area
            { name: "Fleshling", hp: 6, def: 12, notes: "7 P melee, grapples on 6" }, //a ball of slimy tentacles 
            { name: "Crawler", hp: 8, def: 17, notes: "8 R melee, ignores rubble, +1 spd" }, //giant centipede made out of human arms 
            { name: "Chimaera", hp: 10, def: 22, notes: "9 N/R+shock short, flies" }, //giant flying amalgamation of mouths that spits chemicals
            { name: "Blinker", hp: 12, def: 27, notes: "10 P melee, on death: mid splash madness" }, //giant walking mound of flesh covered in eyes that open on death, causing madness
            { name: "Angler", hp: 16, def: 32, notes: "10 R + shock + madness short splash, melee, flies" }, // giant mutated flying anglerfish that manipulates corpses on the end of its lure
            { name: "Metalmorph", hp: 16, def: 37, notes: "12 N+shock/P+bleed/R+poison/X+burn, very long, scans players" } //weapons and machinery fused with mutated flesh
        ]
    },
    O5: { //boss action: grows random secondary gun every other turn. can shoot all weapons while moving. cripple secondary weapon twice to break it
        label: "Mutants", notes: "special: madness tile. Revives as a swarmer on death. Loot: mutant flesh", subs: [ //overly mutated humans that are disfigured and insane with their weapons melded into their flesh. 
            { name: "Reject", hp: 8, def: 14, notes: "scaled physical weapons" },
            { name: "Outcast", hp: 10, def: 19, notes: "scaled physical weapons" },
            { name: "Exile", hp: 12, def: 24,  notes: "scaled physical weapons +1 dmg" },
            { name: "Forsaken", hp: 14, def: 29, notes: "scaled physical weapons +1 dmg" },
            { name: "Relinquished", hp: 16, def: 34, notes: "scaled physical weapons +2 dmg" },
            { name: "Abomination", hp: 18, def: 39, notes: "scaled physical weapons +2 dmg" }
        ]
    },
    O6: { //boss action: throw firebomb to short range that explodes to deal mine damage short splash + burns 
        label: "Scavengers", notes: "special: hidden land mines, CHA to skip fight but -1 to scavenging. Loot: weapons, armor, human flesh", subs: [
            { name: "Wanderer", hp: 12, def: 8, notes: "scaled armor, scaled guns, 11X mines" }, // 1-6
            { name: "Vagabond", hp: 14, def: 13, notes: "scaled armor, scaled guns, 12X mines" }, // 7-8
            { name: "Traveler", hp: 16, def: 18, notes: "scaled armor -1, scaled guns +1 dmg, 13 X mines" }, // 9-10
            { name: "Wastelander", hp: 18, def: 23, notes: "scaled armor -1, scaled guns +1 dmg, 14 X miness" }, // 11-12
            { name: "Survivor", hp: 20, def: 28, notes: "scaled armor -2, scaled guns +2 dmg, 15 X mines" }, // 13-14
            { name: "Ranger", hp: 22, def: 33, notes: "scaled armor -2, scaled guns +2 dmg, 16 X mines" } // 15+
        ]
    }
};

export const rationTypes = ["Armor/Clean", "Gun/Dirty", "Tech/Irradiated"];
//crit workbench: scraps of your choice and a plant. 
//crit water: all waters upgraded 1 tier: irradiated->dirty->clean->healthy, also find offering bowl covered in eyes. insert up to 10 of any flesh, including your own (+1 injury): converts 2:1 eldritch coin (fleshy coin made from a flattened eyeball)
//crit food: all food upgraded 1 tier: irradiated->dirty->clean->healthy, also find sculpted from several dismembered hands. insert up to 9 flesh, including your own (+1 injury): converts 3:1 to eldritch candle (candle made from a fleshy finger)
//artifacts look like fleshy geometric shapes covered in eyes, mouths, and being cradled by a pair of hands. Assemble all 6 pristine relics to create a ritual circle that consumes them to manifest a messenger who will imbue each player with any perk ignoring stat limits. 
export const artifacts = [ // "action to use, reduce cost equal to roll. While pristine, -1 HP cost. Crit = trigger twice. Can spend 20 HP to repair, or to mutate a weapon into a CHA rad damage weapon. 
    {name: "Red Artifact", effect: "Cripple a creature, 6 HP, mid, 100c"},
    {name: "Orange Artifact", effect: "Generate a rubble tile, 6 HP, mid, 100c"},
    {name: "Yellow Artifact", effect: "Give a player defend, 6 HP, mid, 100c"},
    {name: "Green Artifact", effect: "Clear a tile, 6 HP, mid, 100c"},
    {name: "Blue Artifact", effect: "Move a creature 1 space, 6 HP, mid, 100c"},
    {name: "Purple Artifact", effect: "Generate a cover tile, 6 HP, mid, 100c"}     
];

export const plants = [ // "Generates a resource every time you level up",
    {name: "Sludgeflower", effect: "Generates 3 fuel on level up, bulky, 100c"},
    {name: "Fleshroom", effect: "Generates 3 clean flesh on level up, bulky, 100c"},
    {name: "Meloconut", effect: "Generates 3 clean water on level up, bulky, 100c"},
    {name: "Radovera", effect: "Generates 3 bandage on level up, bulky, 100c"},
    {name: "Agaroot", effect: "Generates 3 resin on level up, bulky, 100c"},
    {name: "Tobacoca", effect: "Generates 3 adrenaline on level up, bulky, 100c"}
    ];

export const medTable = [ //crit = find chosen med and also find 2d3 Serum (+1 to all rolls for 1 day, addictive, 30c)
    { name: "Bandage", effect: "-1 Injury, +10% HP, 10c" }, //a medicated bandage that promotes healing of minor injuries
    { name: "Resin", effect: "-1 Mutation, +10% HP, 10c" }, //a black sap gathered from mutated trees that emit this substance to fight the mutation
    { name: "Adrenaline", effect: "-1 Fatigue, +10% HP, 10c" }, // a stimulant that reenergizes the body
    { name: "Stimpak", effect: "-2 Injury, +20% HP (Addictive), 10c" }, //an injected concoction that rapidly regenerates damaged cells
    { name: "Ambrosia", effect: "-2 Mutation, +20% HP (Addictive), 10c" }, //the fruit of mutated trees that is much more potent than the resin 
    { name: "Ketamine", effect: "Removes addiction, +10% HP, 10c" } //a psychoactive drug that instantly breaks the hold of any addictions
];

export const techTable = [ //crit = find chosen tech and also find random alien artifact that you do not have
    { name: "Generator", effect: "portable generator that provides power for electronics, 50c" },
    { name: "Autojacker", effect: "Hydraulic jack for moving heavy and jammed objects, 50c" },
    { name: "Hammerator", effect: "Hand jackhammer for expanding openings or clearing rubble, 50c" },
    { name: "Breatherator", effect: "breathing device For low oxygen or underwater areas, 50c" },
    { name: "Illuminator", effect: "powerful light emitter For dark or foggy areas, 50c" },
    { name: "Hackerator", effect: "hacking device that opens electronic locks and hacks computers, 50c" }
];


// Shop types and their corresponding services offered
export const shopTypes = [
    { name: "Weapons" }, // sells random associated ammo/grenades and will repair weapon for 50c, upgrade: weapons are augmented
    { name: "Armor" }, // will repair armor for 50c, upgrade: armor is augmented
    { name: "Meds" }, // will remove any status, addiction, or heal 10% for 10c, upgrade: also sells 2d3 serum 
    { name: "Tech" }, // sells random scrap roll and will repair tech for 50c, upgrade: also sells an artifact
    { name: "Rations" }, // will purify any ration 1 stage for 5c, upgrade: +1 tier of all rations
    { name: "Water" } // will purify any water 1 stage for 5c, upgrade: +1 tier of all water
];

export const complications = [ //When rolling complications, if the bracketed technology is held by the player, they can use it to add +1 to the scavenge roll, or +2 if pristine. 
    ["+1/2 Thirst", "END", "Sweating from hot area with no cooling (generator)"],
    ["+1/2 Hunger", "CHA", "Puking from terrible smell (breatherator)"],
    ["+1/2 Thirst", "INT", "Diarrhea from unidentified environmental toxins (illuminator)"],
    ["+1/2 Hunger", "STR", "Burning calories from prolonged heavy lifting (autojacker)"],
    ["+1/2 Thirst", "AGI", "Overly dehumidified area with no air flow (hammerator)"],
    ["+1/2 Hunger", "END", "Burning calories breaking through obstacles (hammerator)"],
    ["Lose 5/10 HP", "CHA", "Witnesses horrific creatures moving in the shadows (illuminator)"],
    ["Lose 5/10 HP", "INT", "Chemicals cause hallucination (breatherator)"],
    ["Lose 5/10 HP", "CHA", "path is blocked while being chased (hammerator)"],
    ["Lose 5/10 HP", "AGI", "have to navigate electrified area (hackerator)"],
    ["Lose 5/10 HP", "INT", "Get buried under collapsed rubble (autojacker)"],
    ["Lose 5/10 HP", "CHA", "Have to scare off nearby deadly animals (autojacker)"],
    ["+1/2 Fatigue", "STR", "Overexertion from opening unpowered doors (generator)"],
    ["+1/2 Fatigue", "AGI", "Running from defenses in the dark (illuminator)"],
    ["+1/2 Fatigue", "INT", "Getting lost in confusing area (illuminator)"],
    ["+1/2 Fatigue", "END", "Exposure to extreme cold (generator)"],
    ["+1/2 Fatigue", "END", "Low oxygen area (breatherator)"],
    ["+1/2 Fatigue", "STR", "Exhaustion from climbing elevator shafts (generator)"],
    ["+1/2 Mutation", "STR", "Scavenge through heavy toxic waste barrel dump (autojacker)"],
    ["+1/2 Mutation", "END", "Treks through irradiated water (breatherator)"],
    ["+1/2 Mutation", "AGI", "Navigating large area full of radiation (illuminator)"],
    ["+1/2 Mutation", "CHA", "encounter Wandering radiation cleanup bots (hackerator)"],
    ["+1/2 Mutation", "END", "Loot is buried in an irradiated area (hammerator)"],
    ["+1/2 Mutation", "INT", "activate radiation filtration system (generator)"],
    ["+1/2 Injury", "INT", "Able to hack and disable a security turret (hackerator)"],
    ["+1/2 Injury", "AGI", "Have to squeeze through tight gap (hammerator)"],
    ["+1/2 Injury", "STR", "Have to move heavy objects under water (breatherator)"],
    ["+1/2 Injury", "STR", "A muscle is strained moving something heavy (autojacker)"],
    ["+1/2 Injury", "CHA", "Attacked by roaming security robots (hackerator)"],
    ["+1/2 Injury", "AGI", "Avoid gunfire from defenses (hackerator)"]
];

export const townDescriptors = [ 
    { roll: 11, name: "Old Fort", desc: "A pre-war military fort repurposed by settlers for defense and shelter, complete with makeshift barracks and watchtowers." },
    { roll: 12, name: "Treehouse settlement", desc: "A settlement of forest dwellers living in houses built high into the trees connected by bridges and ladders." },
    { roll: 13, name: "Mining Camp", desc: "A community built around an old mine, extracting valuable minerals and using them to trade for other necessities." },
    { roll: 14, name: "Train Station", desc: "An old train station turned into a central hub for a small settlement, with train cars repurposed as homes." },
    { roll: 15, name: "Undercity Dwelling", desc: "Settlers have established a community within an abandoned sewer network, growing their own fleshrooms for food." },
    { roll: 16, name: "Abandoned Airport", desc: "The terminal and hangars have been turned into living spaces and workshops by a group of settlers." },
    { roll: 21, name: "Deserted Factory Town", desc: "An old factory complex repurposed into a settlement, with the factory buildings serving as homes and workshops." },
    { roll: 22, name: "Ruined Hotel", desc: "A large, partially collapsed hotel now houses a community, with rooms turned into living quarters." },
    { roll: 23, name: "River Village", desc: "Fishing village built upon steep stilts on the shores of a river, connected by suspernsion bridges." },
    { roll: 24, name: "Cliffside Dwellings", desc: "Homes built into the sides of cliffs, offering natural defense and a unique living environment." },
    { roll: 25, name: "Mountain Monastery", desc: "A settlment built atop a mountain around old abandoned religious structures." },
    { roll: 26, name: "Abandoned Theme Park", desc: "The remains of an old amusement park now house a quirky community that has repurposed the attractions." },
    { roll: 31, name: "Scrap Yard", desc: "A large junkyard turned settlement, with homes and workshops built from scavenged materials." },
    { roll: 32, name: "Subway Station", desc: "A small community has formed within the remains of a subway station and its collapsed subway tunnels." },
    { roll: 33, name: "Island Town", desc: "A settlement built on a small island in a lake that connects to the mainland by a narrow land bridge." },
    { roll: 34, name: "Deserted Prison", desc: "The cells and facilities of an old prison now house a community, providing a secure and fortified location." },
    { roll: 35, name: "Abandoned Mall", desc: "The remains of a shopping mall now serve as a large, communal living space for settlers." },
    { roll: 36, name: "Purifier Town", desc: "A settlement has formed around a water purification facility, with homes and farms benefiting from the clean water." },
    { roll: 41, name: "Canyon Settlement", desc: "A community built within a canyon, using the natural formations for defense and shelter." },
    { roll: 42, name: "Deserted School Campus", desc: "An old school repurposed into a settlement, with classrooms and gyms turned into living spaces." },
    { roll: 43, name: "Oil Rig Community", desc: "An old, once ocean-based oil rig now houses a small, industrious settlement." },
    { roll: 44, name: "Ruined Cathedral", desc: "The remains of a large church now serve as a communal living space and meeting hall for settlers." },
    { roll: 45, name: "Refinery Settlement", desc: "A settlement has formed around an old oil refinery, using its infrastructure for trade and repair." },
    { roll: 46, name: "Oasis Town", desc: "A town built around a central oasis that provides clean water and food for the community." },
    { roll: 51, name: "Interchange Camp", desc: "A settlement has formed beneath the remains of a large highway interchange, using the structure for shelter." },
    { roll: 52, name: "Theater Village", desc: "The concession stands and theatre rooms have been repurposed into homes and shops for a small community." },
    { roll: 53, name: "Airplane Graveyard", desc: "Settlers have turned old, grounded planes into homes and workshops in a sprawling community." },
    { roll: 54, name: "Shipping Container Village", desc: "A settlement made from repurposed shipping containers, providing sturdy and modular living spaces." },
    { roll: 55, name: "Ruined Observatory", desc: "An old observatory turned into a fortified settlement, using the high ground for defense." },
    { roll: 56, name: "Garden Sanctuary", desc: "A community built around a community garden that treat the flowers as their children." },
    { roll: 61, name: "Forest Compound", desc: "An abandoned campground in the middle of the forest has been settled due to its proximity to natural food and defenses." },
    { roll: 62, name: "Shanty Town", desc: "A collection of makeshift homes built from scrap metal and other scavenged materials crammed together into a monolithic structure." },
    { roll: 63, name: "Cruise Ship Shelter", desc: "A bustling community built upon an abandoned Cruise Ship." },
    { roll: 64, name: "Ranch", desc: "A larger-scale farm with fields and animal pens, providing food and supplies for a small settlement." },
    { roll: 65, name: "Ruined Suburb", desc: "An old suburban neighborhood being repurposed by settlers, with houses turned into communal living spaces." },
    { roll: 66, name: "Bomb Shelter", desc: "A deep underground bomb shelter that allows visitors and trades with outsiders." }
];

export const townQuests = [ //main quest rewards = 2d6 x 10c
    { roll: 11, text: `"Rot from Within" – A trusted town member is secretly poisoning the townsfolk to 'cull the weak'. Expose them, join them, or take their place.` },
    { roll: 12, text: `"Pilgrim Dreams" – Pilgrims have been arriving in town for weeks, drawn by dreams none of them can describe. They don't leave or sleep, just gather in a circle, waiting...` },
    { roll: 13, text: `Wishing Well – Mysterious gifts appear in the bucket when retrieving water from the town well, and the town has made a religion out of it.` },
    { roll: 14, text: `Investigate the Sabotage – Someone is sabotaging the town's equipment; find and stop them.` },
    { roll: 15, text: `Secure the Power Source – The town's power source is failing; find a new one or repair the existing one involving X faction.` },
    { roll: 16, text: `"The Price of Safety" – A settlement wants a massive wall built, but the only materials are sacred to a nearby X faction settlement.` },
    { roll: 21, text: `Help the Farmers – Nearby river fueling agriculture has completely dried up. Determine the cause and fix it.` },
    { roll: 22, text: `Recruit New Settlers – The town needs more people and is willing to give a signing bonus. recruit from nearby X faction town or convince locals to jump ship.` },
    { roll: 23, text: `The Bad Doctor – A maddened scientist is performing experiments on the citizens, turning them into grotesque mutants. Join, stop, or improve the experiments. ` },
    { roll: 24, text: `Feed the Hunger – The town hides a secret: they are reluctant cannibals suffering withdrawal.` },
    { roll: 25, text: `"Little House on the Wasteland" – The town has a creepy reclusive family that doesnt seem to age. Always cheerful and wanting to invite visitors to their home. ` },
    { roll: 26, text: `The Hunger – The town secretly practices cannibalism to survive — they want you to either join, forget what you saw, or help them stop.` },
    { roll: 31, text: `Uprising – The impoverished workers of the town are rebelling against the wealthy elites. Choose a side.` },
    { roll: 32, text: `The Dark Spire – A mysterious spire has burst from the ground in the middle of town. Find a way to the top to learn its secrets.` },
    { roll: 33, text: `Recover Lost Technology – Rumors say a nearby X faction settlement has valuable tech buried under their town. help retrieve it or activate it for the others.` },
    { roll: 34, text: `Stolen resources" – Raiders from X faction stole resources needed to establish a thriving colony. Infiltrate and recover, or help them create a new life` },
    { roll: 35, text: `Investigate the Crime – A returning scavenger brought back an alien device that is causing problems. disable it, bury it, or take it for yourself. `},
    { roll: 36, text: `"The Betrayer" – A spy from nearby X faction settlement is has inflitrated the town. Help them sabotage, sell them out, or use them as leverage.` },
    { roll: 41, text: `Convince the Skeptics – Some townsfolk doubt an important discovery; win them over.` },
    { roll: 42, text: `Ghost in the Shell – A faulty AI controls the town's infrastructure and has started locking people in for "safety violations".` },
    { roll: 43, text: `"The Guilty Innocent" – A beloved hero is secretly guilty; expose or protect them.` },
    { roll: 44, text: `"Minor Miner" – An old mine nearby collapsed years ago but sounds of children can be heard coming from within.` },
    { roll: 45, text: `"The Arena" – A Group of youngsters built a combat arena in town, attracting riffraff. shut it down, bet on the winner, or join in the fun.` },
    { roll: 46, text: `The Long Penance – A town elder is starving the people as a form of religious penance.  Expose them, help them, or take their place..` },
    { roll: 51, text: `"The Trade" – Town has captives from a nearby X faction settlement they are at war with. Need to broker an exchange for their own captives back.` },
    { roll: 52, text: `Investigate the Ruins – Strange activity reported in nearby ruins, it is currently being looted by X faction who do not want to share.` },
    { roll: 53, text: `"AI Overlord" – An AI controls a town and won't let workers take breaks or leave. Find a way to stop the AI from ruining the town.` },
    { roll: 54, text: `Quell the Rebellion – A group of townsfolk plan a rebellion; some want to stay with the current leaders and some want to splinter to X faction. Choose a side.` },
    { roll: 55, text: `The Disappearing – Many townsfolk exploring near X faction settlement nearby never come back. find out why. ` },
    { roll: 56, text: `Heal the Injured – Several citizens need medical supplies urgently. There is a nearby settlement of X faction that may be able to help` },
    { roll: 61, text: `Protect the Scavengers – Escort a scavenger party to a nearby ruins inhabited by a difficult enemy.` },
    { roll: 62, text: `"New Gods of the Old World" – The town worships a nuclear bomb that sits unexploded and unstable in the middle of town. It may not be completely dormant...` },
    { roll: 63, text: `New Sherrif in Town – A group of mercenaries are offering suspicious "protection". Investigate whether it's a shakedown, a genuine threat, or a trap.` },
    { roll: 64, text: `Hostile Neighbors – A nearby X faction settlement terrorizes the town; eliminate or negotiate.` },
    { roll: 65, text: `Refugee Crisis - Several refugees have come to the town but are not being accepted in due to lack of resources. resolve the conflict. ` },
    { roll: 66, text: `Find the Missing Civilian – A key figure has gone missing in a maze-like network of sewer tunnels under the town. Find them without getting lost or learn the truth.` }
];

export const professionQuests = { // prof quest rewards = 2d6 x 5c
    Technician: [
        "Wire & Will – Restore a militia’s failing weapons to better prepare their defenses.",
        "Too Intact – Repair or destroy a pre‑war weapon that steals something undefinable from anyone who touches it.",
        "Locked Stock – Diagnose why a guard's entire arsenal jammed up while they were on duty."
    ],

    Mechanic: [
        "Fused & Failing – Separate armor fused to a soldier’s skin before infection spreads.",
        "Hollow Guest – Investigate armor containing something alive that has reshaped the metal around itself.",
        "Silent Impact – Restore armor ruined from the inside out after an attack that left no exterior marks."
    ],

    Farmer: [
        "Poison Harvest – Purify irradiated grain before the next generation mutates beyond recovery.",
        "Dependency Plot – Cross breed mutated plants with clean ones to produce a higher yield plant.",
        "Forest Slump – Track down what’s killing the local mutated trees the town uses for medicine."
    ],

    Chef: [
        "Cold Burn – Convert flesh into fuel to keep a starving noise generator keep the shadows at bay.",
        "Sacred Cuts – Triage the towns infected meat supply into fuel before the town’s generator collapses.",
        "Unquiet Flesh – Harvest meat from a creature that shouldn’t exist but could feed the town."
    ],

    Exterminator: [
        "Mercy Hunter – Track a creature killing only the vulnerable and end its unnatural pattern.",
        "Below the Boards – Clear a nest beneath the settlement before anyone learns how deep it goes.",
        "Should’ve Killed It – Execute a captured threat that is moments from breaking containment."
    ],

    Guard: [
        "Wrong Caliber – Convert ammunition so the militia can face an imminent threat.",
        "Mismatch Cache – Make a weapons cache useful despite none of the ammo matching the guns.",
        "On the Move – Convert Large Rounds to small mid‑journey to keep a convoy armed and moving."
    ],

    Plumber: [
        "Pipeborn – Purify a town’s water after something crawled up through the pipes and fouled it.",
        "Shared Poison – Clean enough water for three settlements caught in a faction’s power play.",
        "Ghost Filter – Repair a half‑living filtration system producing clean but unsettlingly luminescent water."
    ],

    Doctor: [
        "Shifting Symptoms – Synthesize a treatment for an illness that manifests differently in every patient.",
        "Broken Dependency – Convert meds to undermine a faction’s monopoly without harming dependent patients.",
        "Triage Alchemy – Turn a field hospital’s surplus into what’s desperately needed before patients die waiting."
    ],

    Scientist: [
        "Airborne Error – Create an antidote for a mutagen spreading through contact rather than use.",
        "Last Formula – Combine a dying researcher’s raw chems into the breakthrough they couldn’t finish.",
        "Chemical Leverage – Create a pesticide to protect crops from a rampant blight."
    ],

    Engineer: [
        "Old War, New Targets – Disable a reactivated defense system still fighting a decades‑old conflict.",
        "Becoming – Stabilize self‑repairing alien tech that keeps rebuilding itself into something new.",
        "Coordinated Collapse – Restore a settlement’s power grid after a storm damaged important infrastructure."
    ],

    Tailor: [
        "Wrong Materials – Convert scrap into the right components to seal a breach before nightfall.",
        "Improvised Mod – Produce a rare scrap type needed for a weapon upgrade using only local junk.",
        "Break the Monopoly – Publicly convert scrap to undermine a faction’s stranglehold on supply."
    ],

    Electrician: [
        "Grid Hunger – Manage cell conversions before a half‑active pre‑war grid drains the town dry.",
        "Unknown Charge – Convert Cells to power an alien device and decide whether it should be used.",
        "Drain Below – Identify what’s consuming electrical charge through walls and distance—and whether stopping it is wise."
    ]
};


// ===== FACTIONS =====
export const factions = [ // towns have 1d3 guards per player, rolled when generating the town. total population is 6d6. 
    {
        name: "The Metallion", //Militaristic faction that vows to retake the wasteland by building the ultimate machine to assert control over the commoners. Strong dislike of mutated creatures and the weak. government runs on promotion through contribution towards the goal. secretly lead by a leader who wishes to become a metalmorph and uses the party to help them achieve this.  
        tag: "Armor",
        desc: "Militaristic, hate the weak and tickers (mutants), meritocracy, hateful, max tier scavenger guards" 
    },
    {
        name: "Terra Nova", //Demoractic society that uses aptitude testing to allow citizens to contribute the most optimal way towards the revival of society, use historical best practice to improve efficincy and minimize corruption.  Strongly leverage technology and reliance on science. Low emphasis on military, easily manipulated. 
        tag: "Meds",
        desc: "Trying to rebuild society with hostorical best practice and science, democracy, weary, max tier android guards"
    },
    {
        name: "The Listeners", //Faction that belives the aliens are benevolent and accept mutation as a gift from the divine, society mostly consists of friendly mutated creatures and those who want to help them. Often require indoctrination/baptism to join, and rules to follow. 
        tag: "Water",
        desc: "Simple-life, rescue dregs of society/mutants, worship the aliens, theocracy, friendly, max tier cultist guards" 
    },
    {
        name: "The Sundered Republic", //Faction that attempts to rebuild society as it was before.  Uses traditional representative government, beaurocratic processes, generally civilized and not violent. Slow to adapt, technologically stunted.
        tag: "Weapons",
        desc: "Bureaucratic progressive society, republic, weary, max tier scavenger guards"
    },
    {
        name: "The Golden Empire",  //A warmongering civilization that uses antiquated brutal diplomacy and enacts a caste system, provides minimal due process for disagreeables. Believe technology is the cause of their downfall and outlaws it.  Strive to conquer the wasteland through force. Strong faction pride, share all resources with eachother. strong pride towards their emperor. 
        tag: "Technology",
        desc: "Communist monarchy, caste system, hateful, max tier cannibal guards"
    },
    {
        name: "The Alliance", //This faction is splintered groups of settlements that rely on eachother for trade but do not officially unite.  Most unogranized faction, but also most welcoming with no requirements of its members. Every man for himself. Have a strong army. Believe too large a society becomes an easy target for otherworldly Influences, prefer to keep small towns.
        tag: "Rations",
        desc: "Small town commune, anarchy, friendly, max tier scavenger guards"
    }
];

export const npcTable = [
  { roll: 11, name: "Bitter War Veteran", desc: "Gruff, injured, tells long stories of battles, distrusts outsiders." },
  { roll: 12, name: "Cheerful Elder", desc: "Overly optimistic, belives in leaving a better future for their people." },
  { roll: 13, name: "Paranoid Scavenger", desc: "Constantly scanning the horizon, mutters about being followed." },
  { roll: 14, name: "Wandering Bard", desc: "Plays a battered insturment, trades songs for information and goods." },
  { roll: 15, name: "Traumatized Medic", desc: "Skilled healer suffering from the trauma of wasteland brutaility." },
  { roll: 16, name: "Soft-Spoken Farmer", desc: "Avoids conflict, loves talking about soil and crops." },
  { roll: 21, name: "Aspiring Artist", desc: "Young and keen amateur artist trying to make a living through their craft." },
  { roll: 22, name: "Nervous Introvert", desc: "Says little, stutters words, has hidden Skills." },
  { roll: 23, name: "Pessimistic Elder", desc: "Believes there is no hope for the future, blames the current generation." },
  { roll: 24, name: "Outcast Mutant", desc: "Mistrustful but surprisingly gentle; hides disfigurements." },
  { roll: 25, name: "Disgraced Officer", desc: "Still wears a faded uniform, insists on strict protocol." },
  { roll: 26, name: "Gambling Addict", desc: "Always shuffling a deck, willing to bet on anything." },
  { roll: 31, name: "Recovering Addict", desc: "Skittish and dirty, struggling with withdrawl but motivated to recover." },
  { roll: 32, name: "Smooth-Talking Swindler", desc: "Can make junk sound valuable and lies sound sweet." },
  { roll: 33, name: "Inventive Tinkerer", desc: "Constantly fiddling with devices, absent-minded in conversation." },
  { roll: 34, name: "Secret Cultist", desc: "Subtly attempts to recruit into the cult, views radiation as a gift" },
  { roll: 35, name: "Grumpy Retiree", desc: "Complains about everything, believes the new generation is weak." },
  { roll: 36, name: "Foerign Nomad", desc: "Settled after visiting from a distand land with strange customs." },
  { roll: 41, name: "Doomsday Prepper", desc: "A recluse that hoards resources and distrusts others, expects impending apocalypse.'" },
  { roll: 42, name: "Overzealous Guard", desc: "Takes rules way too seriously, even in casual conversation." },
  { roll: 43, name: "Scarred Pit Fighter", desc: "Proud of every scar, constantly seeks challenges, loves to duel." },
  { roll: 44, name: "Injured Veteran", desc: "Always talking about their battles, drinks to remember, and to forget." },
  { roll: 45, name: "Animal Whisperer", desc: "Has a pet, talks to animals as if they respond." },
  { roll: 46, name: "Irradiated Prophet", desc: "Speaks in riddles, claims radiation gives him true visions." },
  { roll: 51, name: "Hoarder", desc: "Collects all manner of junk, claims it has value and use." },
  { roll: 52, name: "Traveling Preacher", desc: "Member of the cult that rambles about aliens being real." },
  { roll: 53, name: "Retired Raider", desc: "Heavily scarred. Calm now, but still jittery, misses the savage life." },
  { roll: 54, name: "Wanderlust Explorer", desc: "Curious about the world, constantly seeks 'what's over that hill.'" },
  { roll: 55, name: "Charismatic Charlatan", desc: "Always trying to charm, cowardly but will manipulate for gain." },
  { roll: 56, name: "Grinning Bodyguard", desc: "Enjoys their work a little too much, looks forward to a fight." },
  { roll: 61, name: "Genius Inventor", desc: "Always building and fixing robots, knows a lot about science and tech." },
  { roll: 62, name: "Bitter Widow/Widower", desc: "Blames the wasteland for everything lost." },
  { roll: 63, name: "Scavenger Kid", desc: "Tiny, bold, and far too street-smart for their age." },
  { roll: 64, name: "Flamboyant Trader", desc: "Dresses extravagantly, announces every sale dramatically." },
  { roll: 65, name: "Fortune Teller", desc: "Uses cards, bones, or bottle caps to 'see' the future." },
  { roll: 66, name: "Sleepless Night Watchman", desc: "Paranoid about being watched, constantly on edge." }
];

export const statNames = ["STR", "AGI", "END", "INT", "CHA"];

export const armorTypes = [
    ["Physical", "p"],
    ["Energy", "n"],
    ["Explosive", "x"],
    ["Radiation", "r"] 
];

export const statAbbrev = {
    STRENGTH: "STR",
    AGILITY: "AGI",
    ENDURANCE: "END",
    INTELLIGENCE: "INT",
    CHARISMA: "CHA"
};

export const negNames = ["Hunger", "Thirst", "Fatigue", "Mutation", "Injury"];

export const tileTypes = [
    { name: "Explosive", symbol: "💣", color: "#e25822" },
    { name: "Cover", symbol: "🧱", color: "#888888" },
    { name: "Ruins", symbol: "🪨", color: "#6b4f3a" },
    { name: "Obstruction", symbol: "❌", color: "#4a148c" },
    { name: "Special", symbol: "⭐", color: "#e6c200" },
    { name: "Blank", symbol: "", color: "#2b2b2b" }
];

export const rowLabels = ["A", "B", "C", "D", "E"];
export const colLabels = ["1", "2", "3", "4", "5"];
export const fixedWeights = [1, 2, 2, 1, 3, 6];

export const miscTable = [
  { name: "Armor Scrap",  effect: "Repair melee weapons or armor, 5c" },
  { name: "Weapon Scrap",  effect: "Repair guns, 5c" }, 
  { name: "Tech Scrap",  effect: "Repair tech, 5c" },
  { name: "Clean Flesh",  effect: "-1 Hunger, 5c" },    
  { name: "Animal Flesh",  effect: "-1 Hunger, dirty, 5c" },
  { name: "Mutant Flesh",  effect: "-1 Hunger, -1 Injury, irradiated, 5c" },
  { name: "Human Flesh",   effect: "-1 Hunger, addictive, 5c" },
  { name: "Eldritch Coin",   effect: "Reroll 1 die from ANY roll except critical successes, 20c" },
  { name: "Eldritch Candle",  effect: "Make a stat roll result a 6 instead of rolling, 30c" },
  { name: "Eldritch Knife",  effect: "Duplicate any item, both copies are blessed and cannot be duplicated, 50c" },
  { name: "Serum",   effect: "Gain +1 to all stat rolls for 1 day, addictive, 20c" },  
    
];

export const rationWaterTable = [
  { name: "Irradiated Water",  effect: "-1 Thirst, +1 Mutation, 5c" },
  { name: "Dirty Water",       effect: "-1 Thirst, END save or +1 Mutation, 5c" },
  { name: "Clean Water",       effect: "-1 Thirst, 5c" },
  { name: "Healthy Water",     effect: "-1 Thirst, -1 Fatigue, +10% HP, 10c" },
  { name: "Irradiated Ration", effect: "-1 Hunger, +1 Mutation, 5c" },
  { name: "Dirty Ration",      effect: "-1 Hunger, END save or +1 Mutation, 5c" },
  { name: "Clean Ration",      effect: "-1 Hunger, 5c" },
  { name: "Healthy Ration",    effect: "-1 Hunger, -1 Mutation, +10% HP, 10c" },
  
];

export const moraleTable = [ //gain 1 morale by completing the main quest for a town.  Lose 1 morale by completing the quest for a rival town for contested quests, or by destroying the town. 
  { value: "+5", effect: "unlock quest to join faction (must defeat tier 6 boss battle)" },
  { value: "+4", effect: "40% discount" },
  { value: "+3", effect: "upgrade faction shop" },
  { value: "+2", effect: "20% discount" },
  { value: "+1", effect: "unlock faction shop" },
  { value: "-1", effect: "-1 shop" },
  { value: "-2", effect: "+50% prices" },
  { value: "-3", effect: "+100% prices" },
  { value: "-4", effect: "faction collapses and can no longer be rolled" },
];

