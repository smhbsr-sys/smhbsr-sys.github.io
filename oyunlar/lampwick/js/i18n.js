/* Lampwick — dil seçimi (Türkçe / English). data.js'ten önce yüklenir. */
var TD = (typeof window !== 'undefined' ? (window.TD = window.TD || {}) : (globalThis.TD = globalThis.TD || {}));
(function (TD) {
let lang = 'tr';
if (typeof window !== 'undefined') {
  let saved = null;
  try { const s = JSON.parse(localStorage.getItem('sonfener3') || 'null'); if (s && s.set && (s.set.lang === 'tr' || s.set.lang === 'en')) saved = s.set.lang; } catch (e) {}
  const dev = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  lang = saved || (/^tr\b/i.test(dev) ? 'tr' : 'en');
  try { document.documentElement.lang = lang; } catch (e) {}
}
TD.lang = lang;
TD.T = (tr, en) => lang === 'en' ? en : tr;

/* İngilizce oyun verisi: data.js sonunda TD.applyLang() ile uygulanır */
const EN = {
  biomes: [
    ['Mossy Woods', 'Mist seeps between the roots.'],
    ['Crimson Sands', 'The sandstorm carries shadows.'],
    ['Frost Hills', 'A frozen lake, waking fangs.'],
    ['Ash Mountain', 'Veins of lava, smoldering shells.'],
    ['Shadow Realm', 'The last lantern burns here.']
  ],
  towers: {
    thorn: ['Thorn Tower', 'Thorn', 'Fast and cheap. Hits flyers too.', [['Sniper', 'Huge range, 25% chance of a triple critical hit.'], ['Thorn Rain', 'Fires at 3 different enemies at once.']]],
    mortar: ['Mortar', 'Mortar', 'Area damage that pierces armor. Cannot hit flyers.', [['Doom Cannon', 'Huge blast that burns the ground for 3 seconds.'], ['Shrapnel', 'Every shot rains 3 small bombs.']]],
    frost: ['Frost Crystal', 'Frost', 'Slows the small area it hits.', [['Glacier Heart', 'Every 4th shot freezes enemies for 1.5 s.'], ['Rime Mist', 'Constantly slows everyone in range and melts 15% of their armor.']]],
    storm: ['Storm Spire', 'Storm', 'Lightning jumps from enemy to enemy.', [['Thunder Clap', 'Stuns what it hits for 0.6 s.'], ['Plasma Coil', 'Jumps to 9 targets with almost no damage loss.']]],
    totem: ['Lantern Totem', 'Totem', 'Boosts the damage of nearby towers and reveals invisible enemies.', [['Golden Lamp', '+3 gold for each enemy that dies in range, +30 gold each wave.'], ['War Drum', 'Nearby towers fire 25% faster.']]],
    sun: ['Sun Mirror', 'Sun', 'Its beam grows up to 3× while it stays focused. A boss hunter.', [['Prism', 'Splits the beam across 3 targets.'], ['Searing Mirror', 'Grows up to 4×, ignores armor and burns.']]],
    poison: ['Venom Hive', 'Venom', 'Area poison. Strong against healers and shielded enemies.', [['Plague Hive', 'A poisoned enemy that dies spreads the poison around it.'], ['Acid Hive', 'Poison melts 30% of armor.']]]
  },
  targetModes: ['First', 'Last', 'Strong', 'Close'],
  enemies: {
    crawl: ['Crawler', 'An ordinary shadow creature.'],
    runner: ['Sprinter', 'Runs very fast.'],
    shell: ['Shellback', '40% armor. Mortar and Searing Mirror pierce armor.'],
    bat: ['Night Wing', 'Flies. Mortar and hero blocking do not work on it.'],
    healer: ['Healer', 'Heals those nearby. Hit it first.'],
    split: ['Splitter', 'Splits into three young when it dies.'],
    ghost: ['Ghost', 'Invisible. Shows up near a Totem or the hero, or when it takes damage.'],
    shield: ['Warded', 'A magic shield absorbs damage first and regrows if not hit. Poison skips the shield.'],
    burrow: ['Digger', 'Burrows into the ground now and then and cannot be hit while buried.'],
    giant: ['Giant', 'Very tough. Hits the hero hard.'],
    summon: ['Summoner', 'Calls two Crawlers every 6 seconds.'],
    douse: ['Douser', 'When it dies, it silences nearby towers for 3 seconds.'],
    mini: ['Spawnling', ''],
    shade: ['Shade', ''],
    rootking: ['Root Giant', 'Keeps calling Crawlers with its roots.'],
    sandworm: ['Sandworm', 'Dives into the sand and surges forward fast.'],
    icemother: ['Ice Mother', 'Freezes the two closest towers.'],
    magmalord: ['Magma Lord', 'At half health it flies into a rage, speeds up and calls its Sprinters.'],
    shadowking: ['Shadow King', 'Turns untouchable twice, calls shades and teleports forward.']
  },
  hero: 'Warden Nur',
  spells: {meteor: 'Meteor', freeze: 'Frost Seal', forget: 'Bell of Forgetting'},
  upgrades: {
    dmg: ['Tower Master', 'All towers +4% damage'],
    mem: ['Sharp Memory', 'Towers learn 12% faster'],
    fog: ['Shadow Fog', 'Each Shadow adaptation level protects 1% less'],
    legacy: ['Legacy', '+10% more of a sold tower\'s memory passes to its sibling'],
    gold: ['Treasure', '+30 starting gold'],
    loot: ['Loot', 'Enemies drop +5% gold'],
    lives: ['Strong Flame', 'Lantern +2 light'],
    cost: ['Merchant', 'Towers and upgrades 3% cheaper'],
    sell: ['Haggler', '+5% refund when selling'],
    spell: ['Spellcaster', 'Spells recharge 8% faster, Meteor +10%'],
    hero: ['Warden Training', 'Hero +8% health and damage']
  },
  elements: {pierce: ['Pierce', 'Thorn'], blast: ['Blast', 'Mortar'], frost: ['Frost', 'Frost'], bolt: ['Bolt', 'Storm'], light: ['Light', 'Sun'], venom: ['Venom', 'Venom']},
  families: {
    swarm: ['Swarm', 'Reaper', '30% of the damage splashes around the Swarm enemy it hits.'],
    armor: ['Armored', 'Piercing Gaze', 'Completely ignores the armor of Armored enemies.'],
    wing: ['Winged', 'Sky Eye', '+25% range against flyers. Even a Mortar can hit flyers.'],
    spirit: ['Spirit', 'True Sight', 'Reveals invisible enemies in range and breaks shields twice as fast.'],
    mystic: ['Mystic', 'Silencer', 'Silences the Mystics it hits for 2 s: no healing, summoning or dousing.']
  },
  memNames: ['Learning', 'Familiar', 'Expert', 'Master Hunter'],
  mods: {
    fog: ['Fog', 'Tower range is 7% shorter, enemies drop 10% more gold.'],
    scarce: ['Scarcity', 'Enemies drop 20% less gold, starting gold is 60% higher.'],
    rush: ['Restless Shadows', 'Enemies are 15% faster but drop 15% more gold.'],
    quick: ['Quick-Learning Shadow', 'The Shadow adapts two levels each wave. The Bell of Forgetting rings more often.'],
    cramped: ['Narrow Valley', '6 extra obstacles and 1 extra chest on the map.'],
    wings: ['Wing Storm', 'Flyers dominate the waves and drop 10% more gold.'],
    iron: ['Iron Night', 'Armored enemies dominate the waves.'],
    bounty: ['Plenty', 'Chests give double gold, enemies are 10% tougher.'],
    arsenal: ['Limited Arsenal', 'Only 4 attack tower types can be used, starting gold is 30% higher.'],
    veteran: ['Veteran Shadow', 'The Shadow knows two elements from the start, starting gold is 15% higher.'],
    amnesia: ['Forgetful Towers', 'Towers learn at half speed, and the Shadow adapts more slowly too.']
  },
  missions: {
    master: ['Master Hunter', 'Make one tower a Master Hunter in any family.'],
    veteran3: ['Veterans', 'Make three towers Expert, in any family.'],
    diverse: ['Many Colors', 'Have towers of 4 different elements at the same time.'],
    cap: ['Keep Your Secret', 'Do not let the Shadow reach level 3 in any element.'],
    streak5: ['Flawless Run', 'Get 5 flawless waves in a row.'],
    lean: ['Less Is More', 'Win with at most 9 towers.'],
    nosell: ['Loyalty', 'Win without selling a tower.'],
    nospell: ['No Magic', 'Win without using a spell.']
  },
  names: [
    [['Misty', 'Mossy', 'Whispering', 'Hidden', 'Old', 'Blooming', 'Root', 'Mushroom', 'Deep', 'Silent', 'Green', 'Sleepy'], ['Path', 'Grove', 'Meadow', 'Bridge', 'Valley', 'Spring', 'Pass', 'Nest', 'Hill', 'Garden', 'Brook', 'Woods']],
    [['Crimson', 'Scorched', 'Windy', 'Bone', 'Golden', 'Lonely', 'Hot', 'Forgotten', 'Salt', 'Shaded', 'Lost', 'Mirage'], ['Pass', 'Oasis', 'Canyon', 'Hourglass', 'Caravan Road', 'Well', 'Hill', 'Hollow', 'Plain', 'Fort', 'Bazaar', 'Arch']],
    [['Frozen', 'Frost', 'Crystal', 'White', 'Silent', 'Icy', 'Cold', 'Snowy', 'Blue', 'Bright', 'Sleeping', 'Windy'], ['Lake', 'Ridge', 'Cave', 'Peak', 'Valley', 'Falls', 'Pass', 'Woods', 'Hill', 'Bridge', 'Cove', 'Plain']],
    [['Ash', 'Blazing', 'Ember', 'Burnt', 'Black', 'Molten', 'Smoke', 'Flaming', 'Hot', 'Crimson', 'Cracked', 'Smoldering'], ['Plain', 'River', 'Anvil', 'Heart', 'Crater', 'Slope', 'Pass', 'Forge', 'Hill', 'Valley', 'Bridge', 'Well']],
    [['Forgotten', 'Echoing', 'Broken', 'Violet', 'Dream', 'Shadow', 'Ghost', 'Endless', 'Whispering', 'Moon', 'Starry', 'Last'], ['Gate', 'Garden', 'Moon', 'Palace', 'Hall', 'Mirror', 'Tower', 'Lake', 'Court', 'Stair', 'Bridge', 'Lantern']]
  ],
  bossLevels: ['Root Giant\'s Den', 'Worm Pit', 'Ice Mother\'s Throne', 'Magma Lord\'s Heart', 'The Last Lantern'],
  midLevels: ['Root Gate', 'Sandstorm', 'Ice Tower', 'Ember Gate', 'Shadow Gate']
};

TD.applyLang = function () {
  if (lang !== 'en') return;
  TD.BIOMES.forEach((b, i) => { b.name = EN.biomes[i][0]; b.blurb = EN.biomes[i][1]; });
  for (const k in EN.towers) { const D = TD.TOWERS[k], e = EN.towers[k]; D.name = e[0]; D.short = e[1]; D.desc = e[2]; e[3].forEach((b, i) => { D.br[i].name = b[0]; D.br[i].desc = b[1]; }); }
  TD.TARGET_MODES = EN.targetModes.slice();
  for (const k in EN.enemies) { const d = TD.ENEMIES[k]; d.name = EN.enemies[k][0]; if (d.info) d.info = EN.enemies[k][1]; }
  TD.HERO.name = EN.hero;
  for (const k in EN.spells) TD.SPELLS[k].name = EN.spells[k];
  TD.UPGRADES.forEach(u => { u.name = EN.upgrades[u.id][0]; u.desc = EN.upgrades[u.id][1]; });
  for (const k in EN.elements) { TD.ELEMENTS[k].name = EN.elements[k][0]; TD.ELEMENTS[k].of = EN.elements[k][1]; }
  for (const k in EN.families) { const f = TD.FAMILIES[k], e = EN.families[k]; f.name = e[0]; f.perk = e[1]; f.desc = e[2]; }
  TD.MEM_NAMES = EN.memNames.slice();
  for (const k in EN.mods) { TD.MODS[k].name = EN.mods[k][0]; TD.MODS[k].desc = EN.mods[k][1]; }
  for (const k in EN.missions) { TD.MISSIONS[k].name = EN.missions[k][0]; TD.MISSIONS[k].desc = EN.missions[k][1]; }
  TD.LEVELS.forEach((lv, i) => {
    const L = i + 1, nk = lv.nk;
    if (L % 20 === 0) lv.name = EN.bossLevels[lv.w];
    else if (L % 20 === 10) lv.name = EN.midLevels[lv.w];
    else if (nk) lv.name = EN.names[lv.w][0][nk[0]] + ' ' + EN.names[lv.w][1][nk[1]] + (nk[2] ? ' ' + nk[2] : '');
  });
};
})(TD);
