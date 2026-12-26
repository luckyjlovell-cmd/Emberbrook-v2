// Emberbrook: The Quiet Tide v1.0 — Items, Active Buffs, 14 Fish Species, Recipes & Shops
(function () {
  const RARITY = {
    common:    { label: 'Common',    color: '#d8e3d6' },
    uncommon:  { label: 'Uncommon',  color: '#7be098' },
    rare:      { label: 'Rare',      color: '#6ec6ff' },
    epic:      { label: 'Epic',      color: '#c98aff' },
    legendary: { label: 'Legendary', color: '#ffd166' },
  };

  const ITEMS = {
    // ===== 8 FUNCTIONAL VALLEY KEEPSAKES =====
    river_pearl:          { id: 'river_pearl', name: 'Brook Pearl', icon: '🫧', category: 'keepsake', rarity: 'rare', stackable: false, value: 85, equipSlot: 'charm', bonus: { rareFishBonus: 0.22 }, desc: 'An iridescent pearl from Emberbrook Creek. Improves rare fishing odds by +22%.' },
    copper_bell_token:    { id: 'copper_bell_token', name: 'Harbor Bell Token', icon: '🔔', category: 'keepsake', rarity: 'rare', stackable: false, value: 75, desc: 'Stamped with the original Emberbrook Harbor crest. Clara treasures this piece of town history.' },
    old_cider_recipe:     { id: 'old_cider_recipe', name: 'Heirloom Cider Formula', icon: '📜', category: 'keepsake', rarity: 'uncommon', stackable: false, value: 60, unlocksRecipe: 'spiced_cider', desc: 'Gideon’s family autumn cider formula. Unlocks Spiced Briarwood Cider crafting.' },
    honeycomb_charm:      { id: 'honeycomb_charm', name: 'Golden Honeycomb Charm', icon: '🍯', category: 'keepsake', rarity: 'rare', stackable: false, value: 90, equipSlot: 'charm', bonus: { forageBonus: 0.5 }, desc: 'Warm amber resin shaped like a honeycomb. Boosts gathering yields by 50%.' },
    starstone_key:        { id: 'starstone_key', name: 'Starstone Key', icon: '✴️', category: 'keepsake', rarity: 'epic', stackable: false, value: 140, desc: 'A carved stone key etched with tidal constellations. Opens the Tide-Walker Sanctuary in Mossveil Woods.' },
    cedar_whistle:        { id: 'cedar_whistle', name: 'Cedar Whistle', icon: '🪶', category: 'keepsake', rarity: 'rare', stackable: false, value: 80, usable: true, effect: 'summon_cat', desc: 'Hand-carved from fragrant cedar. Show it to Toby to befriend Marmalade the ginger cat.' },
    amber_sunstone:       { id: 'amber_sunstone', name: 'Amber Sunstone', icon: '🔶', category: 'keepsake', rarity: 'epic', stackable: false, value: 150, equipSlot: 'charm', bonus: { lanternRadius: 1.65, rareFishBonus: 0.12 }, desc: 'Glows with captured midday sunlight. Expands your lamp glow at night and boosts rare fish.' },
    brass_lighthouse_key: { id: 'brass_lighthouse_key', name: 'Brass Lighthouse Key', icon: '🗝️', category: 'keepsake', rarity: 'epic', stackable: false, value: 145, desc: 'Captain Vance’s spare tower key. Unlocks the Saltcrest Lighthouse Study.' },

    // ===== STORY HEIRLOOMS & EVIDENCE =====
    surveyor_lamp:       { id: 'surveyor_lamp', name: 'Aunt Maren’s Surveyor Lamp', icon: '🏮', category: 'keepsake', rarity: 'legendary', stackable: false, value: 0, desc: 'A sturdy brass harbor lamp left on your cottage table. Its tuning glass hums softly whenever a silent Tide-Chime is nearby.' },
    maren_deed:          { id: 'maren_deed', name: 'Emberbrook Cottage Deed', icon: '✉️', category: 'keepsake', rarity: 'rare', stackable: false, value: 0, desc: 'Signed by Great-Aunt Maren: “Take your time settling in. Fish the brook, plant some herbs, and when you hear the tide hum—listen closely.”' },
    brass_drive_gear:    { id: 'brass_drive_gear', name: 'Brass Drive-Gear', icon: '⚙️', category: 'keepsake', rarity: 'uncommon', stackable: false, value: 45, desc: 'A precision-cast replacement gear for Gideon’s stalled heirloom cider press.' },
    moonpetal:           { id: 'moonpetal', name: 'Silver Moonpetal', icon: '🌙', category: 'forage', rarity: 'rare', stackable: true, value: 38, desc: 'A pale blossom from Mossveil Woods. Sylvie uses it to distill a harmonic clarifying tonic.' },
    harbor_logbook:      { id: 'harbor_logbook', name: 'Vance’s Harbor Logbook', icon: '📘', category: 'keepsake', rarity: 'rare', stackable: false, value: 0, desc: 'Salt-wrinkled ledger recording thirty years of ferry crossings—and the winter the Tide-Chimes went quiet.' },
    dorian_survey_notes: { id: 'dorian_survey_notes', name: 'Dr. Dorian’s Survey Log', icon: '📓', category: 'keepsake', rarity: 'rare', stackable: false, value: 0, desc: 'Detailed hydrographic equations showing why Dr. Dorian fears the tidal spring will flood Saltcrest Bay—and a subtle sign error in his model.' },
    blank_quartz_core:   { id: 'blank_quartz_core', name: 'Blank Quartz Core', icon: '🔹', category: 'material', rarity: 'uncommon', stackable: true, value: 30, desc: 'An uncalibrated quartz core identical to Dr. Dorian’s acoustic dampeners.' },
    harbor_compass:      { id: 'harbor_compass', name: 'Harbor Master’s Compass', icon: '🧭', category: 'keepsake', rarity: 'legendary', stackable: false, value: 0, desc: 'Awarded by Captain Vance when the Quiet Tide awakens. Its brass needle gleams warmly with coastal dawn.' },
    emberbrook_charter:  { id: 'emberbrook_charter', name: 'Emberbrook Co-op Charter', icon: '📜', category: 'keepsake', rarity: 'rare', stackable: false, value: 0, desc: 'An original valley agreement uniting Emberbrook Square and Briarwood Orchard.' },

    // ===== FISHING GEAR =====
    bamboo_rod:     { id: 'bamboo_rod', name: 'Bamboo Rod', icon: '🎣', category: 'equipment', rarity: 'common', stackable: false, value: 20, buyPrice: 0, equipSlot: 'rod', bonus: { reelPower: 1.0, tensionResist: 1.0, rareFishBonus: 0 }, desc: 'A dependable hand-tied bamboo rod. Steady and forgiving for relaxed creek fishing.' },
    riverglass_rod: { id: 'riverglass_rod', name: 'Tideglass Rod', icon: '✨', category: 'equipment', rarity: 'rare', stackable: false, value: 90, buyPrice: 120, equipSlot: 'rod', bonus: { reelPower: 1.28, tensionResist: 1.25, rareFishBonus: 0.12 }, desc: 'Flexible coastal fiberglass rod. Reels stronger fish cleanly with reduced tension.' },
    starlight_rod:  { id: 'starlight_rod', name: 'Saltcrest Master Rod', icon: '🌟', category: 'equipment', rarity: 'legendary', stackable: false, value: 210, buyPrice: 280, equipSlot: 'rod', bonus: { reelPower: 1.55, tensionResist: 1.45, rareFishBonus: 0.28 }, desc: 'Captain Vance’s prize custom rod. Built for deep-pier catches and mythic fish.' },
    worm_bait:      { id: 'worm_bait', name: 'Garden Bait', icon: '🪱', category: 'bait', rarity: 'common', stackable: true, value: 3, buyPrice: 8, equipSlot: 'lure', bonus: { biteSpeed: 1.25, rareFishBonus: 0.05 }, desc: 'Fresh earthworms. Speeds up fish bites by 25%.' },
    firefly_lure:   { id: 'firefly_lure', name: 'Glowbug Lure', icon: '💡', category: 'bait', rarity: 'rare', stackable: true, value: 18, buyPrice: 45, equipSlot: 'lure', bonus: { biteSpeed: 1.35, rareFishBonus: 0.2 }, desc: 'A softly glowing coastal lure that attracts nocturnal and rare species.' },
    starlight_lure: { id: 'starlight_lure', name: 'Harmonic Lure', icon: '🔮', category: 'bait', rarity: 'epic', stackable: true, value: 45, buyPrice: 95, equipSlot: 'lure', bonus: { biteSpeed: 1.45, rareFishBonus: 0.35 }, desc: 'Resonant quartz lure that dramatically boosts Epic and Legendary catches.' },

    // ===== BOOTS & ACCESSORIES =====
    traveler_boots:  { id: 'traveler_boots', name: 'Leather Boots', icon: '🥾', category: 'equipment', rarity: 'common', stackable: false, value: 15, equipSlot: 'boots', bonus: { speedMult: 1.0 }, desc: 'Comfortable worn-in boots ready for coastal trails.' },
    wayfinder_boots: { id: 'wayfinder_boots', name: 'Surveyor Boots', icon: '👢', category: 'equipment', rarity: 'rare', stackable: false, value: 75, buyPrice: 110, equipSlot: 'boots', bonus: { speedMult: 1.18 }, desc: 'Supple waterproof coastal boots that increase walking and sprint speed by 18%.' },
    harmonic_lens:   { id: 'harmonic_lens', name: 'Harmonic Lens', icon: '🔎', category: 'equipment', rarity: 'epic', stackable: false, value: 120, buyPrice: 180, equipSlot: 'charm', bonus: { revealSecrets: true, rareFishBonus: 0.1 }, desc: 'Reveals hidden shimmer trails and boosts rare fishing odds by 10%.' },

    // ===== FORAGEABLES & MATERIALS =====
    sunberry:       { id: 'sunberry', name: 'Sunberry Sprig', icon: '🍓', category: 'forage', rarity: 'common', stackable: true, value: 6, buyPrice: 14, useEffect: { type: 'speed', duration: 35, label: 'Berry Pep' }, desc: 'Sweet coastal berries warmed by spring sun. Eat for a brief speed boost.' },
    cherry_leaf:    { id: 'cherry_leaf', name: 'Blossom Tea Leaf', icon: '🌸', category: 'forage', rarity: 'common', stackable: true, value: 7, buyPrice: 16, desc: 'Fragrant orchard leaves prized for soothing valley tea.' },
    clover_blossom: { id: 'clover_blossom', name: 'Clover Blossom', icon: '🍀', category: 'forage', rarity: 'common', stackable: true, value: 6, desc: 'Four-petaled lucky meadow clover.' },
    honeycrisp:     { id: 'honeycrisp', name: 'Briarwood Apple', icon: '🍎', category: 'forage', rarity: 'common', stackable: true, value: 8, buyPrice: 18, useEffect: { type: 'speed', duration: 35, label: 'Crisp Step' }, desc: 'Crisp ruby apple from Briarwood Orchard.' },
    wild_honey:     { id: 'wild_honey', name: 'Golden Honeycomb', icon: '🍯', category: 'forage', rarity: 'uncommon', stackable: true, value: 14, buyPrice: 30, useEffect: { type: 'forager', duration: 45, label: 'Sweet Focus' }, desc: 'Rich orchard honey harvested near Gideon’s hives.' },
    glowcap:        { id: 'glowcap', name: 'Glowcap Mushroom', icon: '🍄', category: 'forage', rarity: 'uncommon', stackable: true, value: 15, buyPrice: 34, desc: 'Luminous woodland fungus that hums softly when Tide-Chimes resonate.' },
    mossy_fern:     { id: 'mossy_fern', name: 'Mossy Fern', icon: '🌿', category: 'forage', rarity: 'common', stackable: true, value: 8, desc: 'Tender woodland frond used in cooking and tonics.' },
    ridge_lavender: { id: 'ridge_lavender', name: 'Saltcrest Lavender', icon: '🪻', category: 'forage', rarity: 'uncommon', stackable: true, value: 14, buyPrice: 30, desc: 'Aromatic coastal lavender from Saltcrest Point.' },
    seamist_mint:   { id: 'seamist_mint', name: 'Sea-Mist Mint', icon: '🌱', category: 'forage', rarity: 'uncommon', stackable: true, value: 13, desc: 'Cool breezy herb growing near the lighthouse cliffs.' },
    cedar_wood:     { id: 'cedar_wood', name: 'Seasoned Cedar', icon: '🪵', category: 'material', rarity: 'common', stackable: true, value: 10, buyPrice: 22, desc: 'Fragrant timber ideal for woodworking and lures.' },
    quartz_shard:   { id: 'quartz_shard', name: 'Tidal Quartz Shard', icon: '💎', category: 'material', rarity: 'rare', stackable: true, value: 32, desc: 'A translucent crystal shard that rings faintly like a miniature bell.' },
    herb_seeds:     { id: 'herb_seeds', name: 'Valley Herb Seeds', icon: '🌰', category: 'seed', rarity: 'common', stackable: true, value: 5, buyPrice: 12, desc: 'Plant these in your Emberbrook Cottage planters to grow fresh herbs overnight.' },

    // ===== CONSUMABLES & CRAFTED GOODS (ACTIVE TIMED BUFFS!) =====
    spiced_cider:   { id: 'spiced_cider', name: 'Spiced Briarwood Cider', icon: '🍺', category: 'crafted', rarity: 'uncommon', stackable: true, value: 36, buyPrice: 55, useEffect: { type: 'speed', duration: 90, label: 'Swift Stride' }, desc: 'Warm spiced orchard cider. Grants Swift Stride (+28% speed for 90s) and makes a great gift.' },
    grilled_trout:  { id: 'grilled_trout', name: 'Herb-Grilled Fish', icon: '🍳', category: 'crafted', rarity: 'uncommon', stackable: true, value: 32, buyPrice: 50, useEffect: { type: 'angler', duration: 120, label: 'Angler’s Luck' }, desc: 'Crispy pan-seared valley fish. Grants Angler’s Luck (+25% rare fish odds for 120s).' },
    herbal_remedy:  { id: 'herbal_remedy', name: 'Sylvie’s Clarifying Tonic', icon: '🧪', category: 'crafted', rarity: 'rare', stackable: true, value: 45, buyPrice: 68, useEffect: { type: 'forager', duration: 120, label: 'Forager’s Eye' }, desc: 'Crisp botanical brew. Grants Forager’s Eye (guaranteed 2× forage drops for 120s).' },
    honey_cake:     { id: 'honey_cake', name: 'Golden Honey Cake', icon: '🍰', category: 'crafted', rarity: 'rare', stackable: true, value: 48, buyPrice: 72, useEffect: { type: 'speed', duration: 120, label: 'Swift Stride' }, desc: 'Fragrant orchard pastry adored by everyone in Emberbrook. Grants Swift Stride for 120s.' },
    tide_charm:     { id: 'tide_charm', name: 'Tuned Tide-Charm', icon: '🔔', category: 'equipment', rarity: 'epic', stackable: false, value: 160, equipSlot: 'charm', bonus: { lanternRadius: 1.5, rareFishBonus: 0.15, forageBonus: 0.35 }, desc: 'Hand-crafted resonant charm combining warmth, insight, and coastal luck.' },

    // ===== FISHING TREASURE DROPS =====
    sealed_bottle:  { id: 'sealed_bottle', name: 'Sealed Drift Bottle', icon: '🍾', category: 'keepsake', rarity: 'rare', stackable: true, value: 55, desc: 'A wax-sealed bottle fished from deep water. Merchants and collectors prize it.' },
    sunken_locket:  { id: 'sunken_locket', name: 'Sunken Silver Locket', icon: '📿', category: 'keepsake', rarity: 'epic', stackable: true, value: 95, desc: 'An engraved silver locket recovered from the tide. Worth a handsome sum or cherished as a gift.' },
  };

  // ===== 14 COASTAL & VALLEY FISH SPECIES =====
  const FISH_SPECIES = [
    { id: 'amber_minnow',    name: 'Amber Minnow',       regions: ['village','orchard'], rarity: 'common',    weight: 34, minCm: 8,  maxCm: 18,  minKg: 0.05, maxKg: 0.22, value: 10, diff: 0.22, color: '#f4b956', fin: '#d97b29', desc: 'A bright little minnow darting in golden sunlight along Emberbrook Creek.' },
    { id: 'starling_trout',  name: 'Briarwood Trout',    regions: ['village','orchard'], rarity: 'uncommon',  weight: 24, minCm: 24, maxCm: 48,  minKg: 0.45, maxKg: 1.9,  value: 24, diff: 0.40, color: '#6ba8c9', fin: '#e89566', desc: 'Speckled silver trout swimming beneath the orchard bridges.' },
    { id: 'golden_koi',      name: 'Golden Koi',         regions: ['village'],           rarity: 'rare',      weight: 12, minCm: 36, maxCm: 68,  minKg: 1.2,  maxKg: 4.5,  value: 52, diff: 0.58, color: '#ffca45', fin: '#ff6f3c', desc: 'Beloved symbol of good fortune beneath Emberbrook’s wooden dock.' },
    { id: 'creek_loach',     name: 'Banded Creek Loach', regions: ['village','orchard'], rarity: 'common',    weight: 28, minCm: 10, maxCm: 22,  minKg: 0.08, maxKg: 0.35, value: 12, diff: 0.26, color: '#a89268', fin: '#6e5c3e', desc: 'Bottom-dwelling whisker fish that loves mossy bridge pilings.' },
    { id: 'blossom_koi',     name: 'Blossom Koi',        regions: ['village','orchard'], rarity: 'epic',      weight: 6,  minCm: 44, maxCm: 76,  minKg: 1.8,  maxKg: 5.4,  value: 88, diff: 0.72, season: 'Spring', color: '#ff9ec2', fin: '#fff1f6', desc: 'Petal-patterned koi spotted when cherry blossoms drift across the brook.' },
    { id: 'lotus_koi',       name: 'Mossveil Koi',       regions: ['woods'],             rarity: 'rare',      weight: 14, minCm: 34, maxCm: 66,  minKg: 1.1,  maxKg: 4.1,  value: 54, diff: 0.56, color: '#ff8da1', fin: '#ffd166', desc: 'Glides calmly beneath pink lotus blossoms in Mossveil Woods.' },
    { id: 'jade_perch',      name: 'Jade Perch',         regions: ['woods'],             rarity: 'common',    weight: 30, minCm: 18, maxCm: 36,  minKg: 0.3,  maxKg: 1.2,  value: 16, diff: 0.30, color: '#4cb888', fin: '#276b4c', desc: 'Emerald-scaled woodland perch with a crisp, lively tug.' },
    { id: 'moonlit_carp',    name: 'Moonlit Carp',       regions: ['woods'],             rarity: 'rare',      weight: 13, minCm: 40, maxCm: 74,  minKg: 1.6,  maxKg: 5.8,  value: 62, diff: 0.62, time: 'night', color: '#8db8f2', fin: '#d9ecff', desc: 'Shimmers like pale moonlight on calm night waters.' },
    { id: 'storm_pike',      name: 'Squall Pike',        regions: ['woods','village'],   rarity: 'epic',      weight: 7,  minCm: 56, maxCm: 98,  minKg: 2.8,  maxKg: 8.6,  value: 96, diff: 0.76, weather: 'Rain', color: '#58728a', fin: '#9bd4f5', desc: 'A fierce darting hunter that rises eagerly during coastal rainstorms.' },
    { id: 'glassfin_ghost',  name: 'Tideglass Ghost',    regions: ['woods','belfry'],    rarity: 'epic',      weight: 6,  minCm: 28, maxCm: 52,  minKg: 0.6,  maxKg: 1.9,  value: 92, diff: 0.70, time: 'night', color: '#a5e8f5', fin: '#e8d4ff', desc: 'Nearly transparent nocturnal fish drawn to harmonic currents.' },
    { id: 'crimson_dace',    name: 'Crimson Dace',       regions: ['orchard','belfry'],  rarity: 'common',    weight: 28, minCm: 12, maxCm: 25,  minKg: 0.1,  maxKg: 0.4,  value: 14, diff: 0.28, color: '#e05a4f', fin: '#f7b267', desc: 'Swift red-striped creek fish flashing near coastal waterfalls.' },
    { id: 'belfry_eel',      name: 'Saltcrest Eel',      regions: ['belfry'],            rarity: 'uncommon',  weight: 20, minCm: 48, maxCm: 92,  minKg: 0.9,  maxKg: 3.2,  value: 34, diff: 0.48, color: '#8fa3b5', fin: '#c4d8e8', desc: 'Slender coastal eel that curls beneath the cove stepping stones.' },
    { id: 'sunlit_sturgeon', name: 'Harbor Sturgeon',    regions: ['belfry','village'],  rarity: 'epic',      weight: 5,  minCm: 85, maxCm: 148, minKg: 6.5,  maxKg: 19.0, value: 115, diff: 0.78, color: '#c4a86b', fin: '#f0d890', desc: 'Armored ancient swimmer that tests both rod and patience.' },
    { id: 'lantern_leviathan', name: 'Tide-Singer Leviathan', regions: ['village','woods','belfry'], rarity: 'legendary', weight: 2.5, minCm: 120, maxCm: 195, minKg: 14.0, maxKg: 34.0, value: 240, diff: 0.88, color: '#ffcf56', fin: '#5ce1e6', desc: 'Mythic golden-cyan sea dragon whispered of by Captain Vance. Its scales glow like an awakened harbor beacon.' },
  ];

  for (const f of FISH_SPECIES) {
    ITEMS['fish_' + f.id] = {
      id: 'fish_' + f.id, fishId: f.id, name: f.name, icon: '🐟', category: 'fish',
      rarity: f.rarity, stackable: true, value: f.value, desc: f.desc, color: f.color
    };
  }

  const RECIPES = [
    { id: 'grilled_trout', name: 'Herb-Grilled Fish', out: 'grilled_trout', qty: 1, station: 'hearth', unlocked: true,  ingredients: [{ id: 'fish_amber_minnow', qty: 1 }, { id: 'mossy_fern', qty: 1 }], desc: 'Pan-sear fresh fish with fern. Grants Angler’s Luck (+25% rare fish).' },
    { id: 'spiced_cider',  name: 'Spiced Briarwood Cider', out: 'spiced_cider', qty: 2, station: 'cider', unlocked: false, ingredients: [{ id: 'honeycrisp', qty: 2 }, { id: 'cherry_leaf', qty: 1 }], desc: 'Press Briarwood apples with blossom leaf. Grants Swift Stride.' },
    { id: 'honey_cake',    name: 'Golden Honey Cake', out: 'honey_cake', qty: 1, station: 'hearth', unlocked: true,  ingredients: [{ id: 'wild_honey', qty: 1 }, { id: 'sunberry', qty: 1 }], desc: 'Sweet golden cake adored by townsfolk. Grants Swift Stride.' },
    { id: 'herbal_remedy', name: 'Sylvie’s Clarifying Tonic', out: 'herbal_remedy', qty: 1, station: 'hearth', unlocked: true,  ingredients: [{ id: 'glowcap', qty: 1 }, { id: 'ridge_lavender', qty: 1 }], desc: 'Soothing brew granting Forager’s Eye (2× forage drops).' },
    { id: 'firefly_lure',  name: 'Glowbug Lure', out: 'firefly_lure', qty: 2, station: 'hearth', unlocked: true,  ingredients: [{ id: 'cedar_wood', qty: 1 }, { id: 'glowcap', qty: 1 }], desc: 'Luminous handcrafted fishing lure.' },
    { id: 'tide_charm',    name: 'Tuned Tide-Charm', out: 'tide_charm', qty: 1, station: 'hearth', unlocked: true,  ingredients: [{ id: 'quartz_shard', qty: 2 }, { id: 'wild_honey', qty: 1 }], desc: 'Harmonic quartz talisman boosting light, fishing, and gathering.' },
  ];

  const SHOPS = {
    market: {
      id: 'market', name: 'Emberbrook Market Stall', keeper: 'Toby', hours: [6, 21],
      greeting: 'Fresh valley goods, herb seeds, and coastal boots! Sell your fish or forage anytime.',
      stock: ['sunberry', 'honeycrisp', 'herb_seeds', 'cedar_wood', 'worm_bait', 'wayfinder_boots', 'harmonic_lens']
    },
    orchard_shop: {
      id: 'orchard_shop', name: 'Gideon’s Apiary & Cider Stand', keeper: 'Gideon', hours: [7, 20],
      greeting: 'Golden honey, crisp Briarwood apples, and warm cider straight from the press.',
      stock: ['wild_honey', 'honeycrisp', 'spiced_cider', 'herb_seeds']
    },
    tackle_shop: {
      id: 'tackle_shop', name: 'Captain Vance’s Tackle Table', keeper: 'Captain Vance', hours: [6, 22],
      greeting: 'Steady knots and the right lure—that’s how you land the Tide-Singer Leviathan.',
      stock: ['worm_bait', 'firefly_lure', 'starlight_lure', 'riverglass_rod', 'starlight_rod']
    },
    herbal_shop: {
      id: 'herbal_shop', name: 'Sylvie’s Woodland Apothecary', keeper: 'Sylvie', hours: [7, 21],
      greeting: 'Botanical tonics, luminous glowcaps, and highland lavender gathered fresh.',
      stock: ['glowcap', 'ridge_lavender', 'herbal_remedy', 'herb_seeds']
    }
  };

  
  // === Emberbrook v2.0 New Forageables, Minerals & Coastal/Cave Fish ===
  Object.assign(ITEMS, {
    seamist_mint:   { id: 'seamist_mint',   name: 'Seamist Mint',   icon: '🌱', category: 'forage',   rarity: 'common',   stackable: true, value: 14, desc: 'Cool salt-kissed mint growing along the dunes of Harbor Beach.' },
    quartz_shard:   { id: 'quartz_shard',   name: 'Quartz Shard',   icon: '💎', category: 'material', rarity: 'uncommon', stackable: true, value: 28, desc: 'A glowing cyan quartz crystal chipped from the Echoing Cave seams.' },
    wild_honey:     { id: 'wild_honey',     name: 'Meadow Honey',   icon: '🍯', category: 'forage',   rarity: 'uncommon', stackable: true, value: 22, desc: 'Golden wildflower honey tended by Fern in Amber Meadows.' },
    clover_blossom: { id: 'clover_blossom', name: 'Clover Blossom', icon: '🌼', category: 'forage',   rarity: 'common',   stackable: true, value: 12, desc: 'Sweet-scented clover gathered from sunlit meadow stone walls.' },
    ridge_lavender: { id: 'ridge_lavender', name: 'Ridge Lavender', icon: '🪻', category: 'forage',   rarity: 'uncommon', stackable: true, value: 18, desc: 'Fragrant purple lavender prized for restorative travel tonics.' },
    moonpetal:      { id: 'moonpetal',      name: 'Moonpetal',      icon: '🌸', category: 'forage',   rarity: 'rare',     stackable: true, value: 36, desc: 'Luminous silver-petaled bloom thriving beside the Sunken Greenhouse fountain.' },
    mossy_fern:     { id: 'mossy_fern',     name: 'Ancient Fern',   icon: '🌿', category: 'forage',   rarity: 'common',   stackable: true, value: 15, desc: 'Velvety emerald frond from the overgrown conservatory beds.' }
  });
  FISH_SPECIES.push(
    { id: 'silver_mackerel',  name: 'Harbor Mackerel',  regions: ['beach'], rarity: 'common',   weight: 30, minCm: 22, maxCm: 42, minKg: 0.4, maxKg: 1.4, value: 20, diff: 0.34, color: '#6ec6e6', fin: '#2b6a8c', desc: 'Fast-swimming coastal mackerel caught off the Harbor Beach ocean dock.' },
    { id: 'coral_snapper',    name: 'Coral Snapper',    regions: ['beach'], rarity: 'rare',     weight: 14, minCm: 30, maxCm: 58, minKg: 0.9, maxKg: 3.2, value: 44, diff: 0.56, color: '#f2826b', fin: '#ffd166', desc: 'Sunlit reef-runner patrolling the turquoise drop-off past the pier.' },
    { id: 'blind_cave_tetra', name: 'Quartz Cave Tetra',regions: ['cave'],  rarity: 'rare',     weight: 16, minCm: 10, maxCm: 22, minKg: 0.08,maxKg: 0.35,value: 42, diff: 0.52, color: '#8ef5ff', fin: '#4bb8d9', desc: 'Translucent subterranean fish shimmering under Echoing Cave crystals.' }
  );

  window.LARKFEN_DB = { RARITY, ITEMS, FISH_SPECIES, RECIPES, SHOPS };
})();


