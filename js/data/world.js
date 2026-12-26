// Emberbrook: The Quiet Tide v1.0 — Full-World Bare-Terrain + Independent Layered Object Architecture
(function () {
  const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];

  const ECHO_MEMORIES = {
    echo_bridge: {
      id: 'echo_bridge', region: 'village', x: 672, y: 616,
      title: 'The Crossing of First Lanterns', era: 'Founding Year · 112 Summers Ago',
      subtitle: 'South Bridge Memory',
      text: 'Two travelers met over the flooded brook with only one tallow lamp between them. They hammered four cedar planks from a fallen willow and swore no stranger would cross Emberbrook in the dark again.',
      insight: 'Unlocks the origin of the Valley Lantern Pact in your Lore Encyclopedia.'
    },
    echo_hay: {
      id: 'echo_hay', region: 'village', x: 856, y: 424,
      title: 'Harvest Song of the Hay Yard', era: 'Third Autumn Festival',
      subtitle: 'Brookside Plaza Memory',
      text: 'Laughter rings from rafters stacked with golden timothy. When the early frost threatened the orchard, every villager carried armfuls of straw up the hill to wrap the young saplings through the night.',
      insight: 'Reveals how the village and orchard became sister settlements.'
    },
    echo_windmill: {
      id: 'echo_windmill', region: 'orchard', x: 332, y: 158,
      title: 'Sails Against the Silver Squall', era: 'The Great Gale',
      subtitle: 'Windmill Ridge Memory',
      text: 'When the eastern gale tore loose the windmill brake, an apprentice climbed the spar with a belt of woven cider-twine. She held the sails until the bells tolled calm, earning the Orchard’s brass emblem.',
      insight: 'Records the old Millwright’s Oath etched into the windmill beam.'
    },
    echo_gate: {
      id: 'echo_gate', region: 'orchard', x: 1094, y: 374,
      title: 'The Pink-Blossom Truce', era: 'Forty Years Ago',
      subtitle: 'Orchard Grove Memory',
      text: 'Two rival cider houses laid their ledgers beneath the oldest cherry tree. Rather than fence the brook, they grafted one shared tree whose fruit tastes faintly of wild honey and river rain.',
      insight: 'Explains why Briarwood Orchard has no tollgate on its eastern road.'
    },
    echo_ruin: {
      id: 'echo_ruin', region: 'woods', x: 964, y: 288,
      title: 'Vow of the Mossy Arch', era: 'Before the Village',
      subtitle: 'Ruin Arch Memory',
      text: 'Long before cottages stood by the brook, Glass-Weavers sang memories into quartz shards so grief and joy would not vanish with the mist. They sealed their sanctuary behind a star-shaped stone.',
      insight: 'Hints that the Starstone Key can open the Tide-Walker Sanctuary.'
    },
    echo_pier: {
      id: 'echo_pier', region: 'woods', x: 554, y: 608,
      title: 'The Quiet Fisherman’s Lantern', era: 'Twenty Winters Ago',
      subtitle: 'Lantern Pier Memory',
      text: 'A child who could not sleep sat on the damp cedar planks beside a single glowing bobber. A colossal silver-finned shadow circled below, leaving a ripple of warm amber light across the lily pads.',
      insight: 'First recorded sighting of the legendary Tide-Singer Leviathan.'
    },
    echo_shrine: {
      id: 'echo_shrine', region: 'belfry', x: 326, y: 218,
      title: 'Chime of the Ridge Shrine', era: 'The Quiet Century',
      subtitle: 'Belfry Shrine Memory',
      text: 'Pilgrims hung copper bells along the cliff cedars so the wind itself would remember their names. Each chime carried down to the valley well, keeping the water clear even in drought.',
      insight: 'Connects Saltcrest Point’s wind chimes directly to Emberbrook’s Emberbrook Well-Spring.'
    },
    echo_light: {
      id: 'echo_light', region: 'belfry', x: 486, y: 612,
      title: 'Beam Over the Saltcrest Bay', era: 'The Night of Returning Boats',
      subtitle: 'Lighthouse Pier Memory',
      text: 'When thick valley mist swallowed the highland road, the lighthouse keeper burned her own treasured amber sunstone in the mirror-lens. The warm beam guided every lost traveler safely home.',
      insight: 'Reveals why the Belfry Beacon still answers to an awakened Well.'
    }
  };

  function buildRoundLighthouseBoundsPoly() {
    const cx = 448, cy = 286, rx = 278, ry = 114;
    const pts = [];
    const startDeg = 78;
    const endDeg = -258;
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const deg = startDeg + (endDeg - startDeg) * (i / steps);
      const rad = (deg * Math.PI) / 180;
      pts.push([Math.round(cx + Math.cos(rad) * rx), Math.round(cy + Math.sin(rad) * ry)]);
    }
    pts.push([414, 396]);
    pts.push([414, 444]);
    pts.push([482, 444]);
    pts.push([482, 396]);
    return pts;
  }

  const REGIONS = {
    village: {
      id: 'village', name: 'Emberbrook Square', subtitle: 'Brookside Settlement & Market Square',
      type: 'exterior', w: 1344, h: 756,
      isV16Layered: true,
      useExplicitColliders: true,
      defaultSurface: 'grass',
      musicTheme: 'village',
      ambientType: 'village',
      mapDesc: 'Warm thatched cottages, the central cobblestone Emberbrook Well-Spring plaza, Hearthstone Guild Hall, and your Emberbrook Cottage.',
      fastTravel: { x: 672, y: 446 },
      spawn: { x: 672, y: 446 },
      bounds: { minX: 18, maxX: 1326, minY: 22, maxY: 740 },
      // Independent transparent PNG world objects (dynamic base/trunk-only footprints + Y-sorted occlusion!)
      objects: [
        { id: 'vil_well',         templateId: 'well',         x: 672,  y: 323, label: 'Emberbrook Well-Spring' },
        { id: 'vil_cottage',      templateId: 'cottage',      x: 226,  y: 234, label: 'Emberbrook Cottage' },
        { id: 'vil_hall',         templateId: 'cottage',      x: 1084, y: 234, flipX: true, label: 'Hearthstone Guild Hall' },
        { id: 'vil_notice',       templateId: 'notice_board', x: 392,  y: 234, label: 'Village Notice Board' },
        { id: 'vil_stall',        templateId: 'market_stall', x: 392,  y: 696, label: 'Village Market Stall' },
        { id: 'vil_barrels',      templateId: 'barrel_crates',x: 952,  y: 234, flipX: true, label: 'Hall Cider Barrels' },
        { id: 'vil_lamp_nw',      templateId: 'lamppost',     x: 546,  y: 190, label: 'NW Plaza Lamppost' },
        { id: 'vil_lamp_ne',      templateId: 'lamppost',     x: 798,  y: 190, label: 'NE Plaza Lamppost' },
        { id: 'vil_lamp_sw',      templateId: 'lamppost',     x: 506,  y: 442, label: 'SW Plaza Lamppost' },
        { id: 'vil_lamp_se',      templateId: 'lamppost',     x: 838,  y: 442, label: 'SE Plaza Lamppost' },
        { id: 'vil_lamp_bw',      templateId: 'lamppost',     x: 594,  y: 522, label: 'South Crossing Chime West' },
        { id: 'vil_lamp_be',      templateId: 'lamppost',     x: 750,  y: 522, label: 'South Crossing Chime East' },
        { id: 'vil_bench_w',      templateId: 'bench',        x: 484,  y: 224, label: 'West Plaza Bench' },
        { id: 'vil_bench_e',      templateId: 'bench',        x: 860,  y: 224, flipX: true, label: 'East Plaza Bench' },
        { id: 'vil_fence_w',      templateId: 'fence_h',      x: 88,   y: 244, label: 'West Yard Fence' },
        { id: 'vil_fence_e',      templateId: 'fence_h',      x: 1230, y: 244, flipX: true, label: 'East Yard Fence' },
        { id: 'vil_cherry_nw',    templateId: 'cherry_tree',  x: 422,  y: 146, label: 'NW Cherry Blossom' },
        { id: 'vil_cherry_ne',    templateId: 'cherry_tree',  x: 918,  y: 148, flipX: true, label: 'NE Cherry Blossom' },
        { id: 'vil_cherry_s',     templateId: 'cherry_tree',  x: 916,  y: 726, flipX: true, label: 'South Brook Cherry' },
        { id: 'vil_oak_nw',       templateId: 'oak_tree',     x: 74,   y: 152, label: 'NW Meadow Oak' },
        { id: 'vil_oak_ne',       templateId: 'oak_tree',     x: 1254, y: 156, flipX: true, label: 'NE Meadow Oak' },
        { id: 'vil_oak_sw',       templateId: 'oak_tree',     x: 76,   y: 706, label: 'SW Meadow Oak' },
        { id: 'vil_oak_se',       templateId: 'oak_tree',     x: 1268, y: 706, flipX: true, label: 'SE Meadow Oak' },
        { id: 'vil_bush_1',       templateId: 'bush_flowers', x: 112,  y: 190, label: 'Cottage Wildflowers' },
        { id: 'vil_bush_2',       templateId: 'bush_flowers', x: 1202, y: 190, flipX: true, label: 'Hall Wildflowers' },
        { id: 'vil_bush_3',       templateId: 'bush_flowers', x: 476,  y: 466, label: 'Brookside Bush' },
        { id: 'vil_bush_4',       templateId: 'bush_flowers', x: 868,  y: 466, flipX: true, label: 'East Brook Bush' }
      ],
      // Bridge railings only — all objects derive live footprints from templates!
      colliders: [
        { shape: 'rect', x: 166, y: 432, w: 14, h: 148, label: 'West Bridge Left Rail' },
        { shape: 'rect', x: 266, y: 432, w: 14, h: 148, label: 'West Bridge Right Rail' },
        { shape: 'rect', x: 612, y: 542, w: 16, h: 146, label: 'South Bridge Left Rail' },
        { shape: 'rect', x: 716, y: 542, w: 16, h: 146, label: 'South Bridge Right Rail' }
      ],
      waterZones: [
        { shape: 'poly', pts: [[0, 492], [175, 480], [345, 474], [485, 535], [595, 560], [745, 560], [920, 520], [1085, 470], [1235, 495], [1344, 492], [1344, 650], [1160, 645], [960, 690], [800, 695], [580, 665], [400, 655], [260, 588], [115, 594], [0, 596]], label: 'Emberbrook Creek' }
      ],
      bridges: [
        { shape: 'rect', x: 182, y: 424, w: 84, h: 214, label: 'West Wooden Bridge' },
        { shape: 'rect', x: 622, y: 534, w: 100, h: 180, label: 'South Wooden Bridge' }
      ],
      docks: [
        { shape: 'rect', x: 1072, y: 548, w: 80, h: 124, label: 'Brookside Fishing Dock' }
      ],
      elevatedZones: [],
      stairZones: [],
      cliffZones: [],
      stoneZones: [
        { shape: 'circle', x: 672, y: 310, r: 165 }
      ],
      routes: [
        { points: [{x:672,y:446},{x:960,y:390},{x:1318,y:304}], width: 54, color: '#b8a477' },
        { points: [{x:672,y:446},{x:672,y:734}], width: 52, color: '#b8a477' },
        { points: [{x:672,y:446},{x:350,y:404},{x:34,y:392}], width: 50, color: '#b8a477' }
      ],
      exits: [
        { x: 1318, y: 304, r: 44, to: 'orchard', tx: 88,  ty: 422, facing: 'right', label: 'Briarwood Orchard →' },
        { x: 672,  y: 734, r: 44, to: 'woods',   tx: 688, ty: 88,  facing: 'down',  label: 'Mossveil Woods ↓' }
      ],
      echoes: ['echo_bridge', 'echo_hay'],
      chests: [
        { id: 'ch_v1', style: 'wood', x: 118,  y: 604, item: 'river_pearl',       coins: 15, desc: 'Tucked beside the western brook stones.' },
        { id: 'ch_v2', style: 'iron', x: 1184, y: 386, item: 'copper_bell_token', coins: 20, desc: 'Hidden along the eastern orchard trail.' }
      ],
      forageables: [
        { id: 'fg_v1', x: 382, y: 362, item: 'sunberry',       label: 'Sunberry Bush' },
        { id: 'fg_v2', x: 975, y: 387, item: 'clover_blossom', label: 'Clover Patch' },
        { id: 'fg_v3', x: 237, y: 683, item: 'cedar_wood',     label: 'Fallen Cedar' }
      ],
      landmarks: [
        { id: 'well', objectId: 'vil_well', x: 672, y: 364, r: 78, label: 'Emberbrook Well-Spring', action: 'Examine', type: 'well' },
        { id: 'crossing_lantern', objectId: 'vil_lamp_bw', x: 594, y: 522, r: 64, label: 'South Crossing Chime', action: 'Inspect', type: 'crossing_lantern' },
        { id: 'cottage_door', objectId: 'vil_cottage', x: 272, y: 252, r: 60, label: 'Emberbrook Cottage', action: 'Enter', type: 'interior_door', to: 'home', tx: 448, ty: 372, facing: 'up' },
        { id: 'tavern_hall', objectId: 'vil_hall', x: 1038, y: 252, r: 62, label: 'Hearthstone Guild Hall', action: 'Enter', type: 'interior_door', to: 'hearthstone_hall', tx: 448, ty: 404, facing: 'up' },
        { id: 'market_stall', objectId: 'vil_stall', x: 392, y: 704, r: 78, label: 'Village Market Stall', action: 'Shop', type: 'shop', shopId: 'market' },
        { id: 'notice_board', objectId: 'vil_notice', x: 392, y: 248, r: 58, label: 'Village Notice Board', action: 'Read', type: 'notice_board' },
        { id: 'village_pier', x: 1112, y: 598, r: 68, label: 'Brookside Dock', action: 'Fish', type: 'fish' }
      ],
      animals: [
        { id: 'cat_pippin', type: 'cat', sprite: 'cat', name: 'Marmalade the Ginger Cat', x: 758, y: 268, bx: 758, by: 268, r: 22, patrolRadius: 24, water: false, pettable: true },
        { id: 'duck_v1', type: 'duck', sprite: 'duck', name: 'Brook Duck', x: 448, y: 588, bx: 448, by: 588, r: 22, water: true },
        { id: 'chick_v1', type: 'chicken', sprite: 'chicken', name: 'Speckled Hen', x: 1126, y: 344, bx: 1126, by: 344, r: 22, patrolRadius: 24, water: false, pettable: true }
      ],
      lights: [
        { x: 252, y: 204, r: 95, color: 'rgba(255,204,112,0.42)', nightOnly: true },
        { x: 1082, y: 204, r: 110, color: 'rgba(255,196,104,0.45)', nightOnly: true },
        { x: 672, y: 316, r: 120, color: 'rgba(255,222,128,0.50)', wellBoost: true }
      ]
    },

    orchard: {
      id: 'orchard', name: 'Briarwood Orchard', subtitle: 'Blossom Groves & Windmill Terraces',
      type: 'exterior', w: 1344, h: 756,
      isV16Layered: true,
      useExplicitColliders: true,
      defaultSurface: 'dirt',
      musicTheme: 'orchard',
      ambientType: 'orchard',
      mapDesc: 'Apple terraces, pink cherry blossoms, Gideon’s Cider Barn & apiary, and the hilltop windmill.',
      fastTravel: { x: 564, y: 376 },
      spawn: { x: 564, y: 376 },
      bounds: { minX: 18, maxX: 1326, minY: 22, maxY: 740 },
      objects: [
        { id: 'orc_windmill',     templateId: 'windmill',     x: 232,  y: 172, label: 'Briarwood Windmill' },
        { id: 'orc_barn',         templateId: 'cottage',      x: 176,  y: 614, label: 'Gideon’s Cider Barn' },
        { id: 'orc_beehives',     templateId: 'beehives',     x: 452,  y: 578, label: 'Apiary Beehives' },
        { id: 'orc_barrels',      templateId: 'barrel_crates',x: 316,  y: 594, flipX: true, label: 'Cider Barrels & Apples' },
        { id: 'orc_bench',        templateId: 'bench',        x: 612,  y: 226, label: 'Stream View Bench' },
        { id: 'orc_lamp_1',       templateId: 'lamppost',     x: 580,  y: 292, label: 'Stair Approach Lantern' },
        { id: 'orc_lamp_2',       templateId: 'lamppost',     x: 766,  y: 334, label: 'Center Bridge West Lamp' },
        { id: 'orc_lamp_3',       templateId: 'lamppost',     x: 1004, y: 334, label: 'Center Bridge East Lamp' },
        { id: 'orc_lamp_4',       templateId: 'lamppost',     x: 604,  y: 594, label: 'South Bridge West Lamp' },
        { id: 'orc_lamp_5',       templateId: 'lamppost',     x: 874,  y: 594, label: 'South Bridge East Lamp' },
        { id: 'orc_apple_1',      templateId: 'apple_tree',   x: 1068, y: 92,  label: 'North Apple Tree' },
        { id: 'orc_apple_2',      templateId: 'apple_tree',   x: 1198, y: 142, flipX: true, label: 'NE Apple Tree' },
        { id: 'orc_apple_3',      templateId: 'apple_tree',   x: 1122, y: 232, label: 'Grove Apple Tree' },
        { id: 'orc_apple_4',      templateId: 'apple_tree',   x: 1268, y: 224, flipX: true, label: 'East Ridge Apple Tree' },
        { id: 'orc_apple_5',      templateId: 'apple_tree',   x: 1094, y: 526, label: 'South Grove Apple Tree' },
        { id: 'orc_apple_6',      templateId: 'apple_tree',   x: 1236, y: 546, flipX: true, label: 'SE Apple Tree' },
        { id: 'orc_apple_7',      templateId: 'apple_tree',   x: 1184, y: 676, label: 'Lower Grove Apple Tree' },
        { id: 'orc_apple_8',      templateId: 'apple_tree',   x: 82,   y: 364, flipX: true, label: 'West Road Apple Tree' },
        { id: 'orc_apple_9',      templateId: 'apple_tree',   x: 92,   y: 132, label: 'Terrace Apple Tree' },
        { id: 'orc_cherry_1',     templateId: 'cherry_tree',  x: 944,  y: 136, label: 'North Cherry Blossom' },
        { id: 'orc_cherry_2',     templateId: 'cherry_tree',  x: 984,  y: 514, flipX: true, label: 'South Cherry Blossom' },
        { id: 'orc_fence_1',      templateId: 'fence_h',      x: 101,   y: 216, label: 'Terrace Fence' },
        { id: 'orc_fence_2',      templateId: 'fence_h',      x: 334,  y: 676, label: 'Barn Meadow Fence' },
        { id: 'orc_fence_3',      templateId: 'fence_h',      x: 1036, y: 444, label: 'Blossom Grove Fence' },
        { id: 'orc_bush_1',       templateId: 'bush_flowers', x: 380,  y: 102, label: 'Terrace Wildflowers' },
        { id: 'orc_bush_2',       templateId: 'bush_flowers', x: 526,  y: 486, flipX: true, label: 'Meadow Flowers' },
        { id: 'orc_bush_3',       templateId: 'bush_flowers', x: 996,  y: 266, label: 'East Bank Flowers' }
      ],
      colliders: [
        { shape: 'rect', x: 786, y: 326, w: 198, h: 14, label: 'Center Bridge North Rail' },
        { shape: 'rect', x: 786, y: 402, w: 198, h: 14, label: 'Center Bridge South Rail' },
        { shape: 'rect', x: 628, y: 598, w: 218, h: 14, label: 'South Bridge North Rail' },
        { shape: 'rect', x: 628, y: 672, w: 218, h: 14, label: 'South Bridge South Rail' }
      ],
      waterZones: [
        { shape: 'poly', pts: [[585, 0], [720, 0], [790, 110], [885, 175], [955, 295], [955, 445], [880, 535], [820, 615], [835, 756], [655, 756], [648, 600], [730, 505], [795, 415], [785, 305], [725, 220], [640, 145]], label: 'Orchard Stream' }
      ],
      bridges: [
        { shape: 'rect', x: 784, y: 340, w: 202, h: 62, label: 'Center Orchard Bridge' },
        { shape: 'rect', x: 626, y: 612, w: 222, h: 60, label: 'South Orchard Bridge' }
      ],
      docks: [],
      elevatedZones: [
        { shape: 'poly', level: 1, pts: [[0, 0], [496, 0], [516, 152], [448, 176], [362, 224], [0, 224]], label: 'Windmill Upper Terrace' }
      ],
      stairZones: [
        { shape: 'poly', pts: [[352, 200], [462, 136], [568, 296], [462, 352]], label: 'Windmill Wooden Stairs' }
      ],
      cliffZones: [
        { shape: 'poly', pts: [[0, 206], [388, 206], [404, 314], [0, 314]], label: 'Windmill South Cliff' },
        { shape: 'poly', pts: [[470, 54], [546, 54], [546, 206], [470, 206]], label: 'Windmill East Cliff' }
      ],
      routes: [
        { points: [{x:26,y:422},{x:564,y:376},{x:1318,y:400}], width: 48, color: '#b39a66' },
        { points: [{x:564,y:376},{x:780,y:520},{x:996,y:734}], width: 46, color: '#b39a66' }
      ],
      exits: [
        { x: 26,  y: 422, r: 44, to: 'village', tx: 1248, ty: 304, facing: 'left', label: '← Emberbrook Square' },
        { x: 996, y: 734, r: 44, to: 'belfry',  tx: 666,  ty: 88,  facing: 'down', label: 'Saltcrest Point ↓' }
      ],
      echoes: ['echo_windmill', 'echo_gate'],
      chests: [
        { id: 'ch_o1', style: 'wood',   x: 150,  y: 168, item: 'old_cider_recipe', coins: 20, desc: 'Nestled on the windmill terrace.' },
        { id: 'ch_o2', style: 'ornate', x: 1138, y: 378, item: 'honeycomb_charm',  coins: 25, desc: 'Resting beside the sunlit blossom trail.' }
      ],
      forageables: [
        { id: 'fg_o1', x: 702, y: 450, item: 'honeycrisp',  label: 'Honeycrisp Basket' },
        { id: 'fg_o2', x: 1064, y: 316, item: 'cherry_leaf', label: 'Cherry Blossom Bough' },
        { id: 'fg_o3', x: 605, y: 514, item: 'wild_honey',  label: 'Meadow Beehive' }
      ],
      landmarks: [
        { id: 'cider_barn_door', objectId: 'orc_barn', x: 220, y: 628, r: 60, label: 'Gideon’s Cider Barn', action: 'Enter', type: 'interior_door', to: 'cider_barn', tx: 448, ty: 404, facing: 'up' },
        { id: 'orchard_fish', x: 874, y: 372, r: 64, label: 'Orchard Stream', action: 'Fish', type: 'fish' },
        { id: 'apiary_stall', objectId: 'orc_beehives', x: 452, y: 604, r: 68, label: 'Gideon’s Apiary & Cider Stand', action: 'Shop', type: 'shop', shopId: 'orchard_shop' },
        { id: 'windmill', objectId: 'orc_windmill', x: 232, y: 204, r: 68, label: 'Briarwood Windmill', action: 'Examine', type: 'lore', text: 'The great wooden sails creak steadily in the highland breeze. Carved into the oak brake-post: “Aunt Maren tuned this lantern-vane in the Year of Silver Rain.”' },
        { id: 'disc_windmill_log', x: 320, y: 202, r: 56, label: 'Weathered Windmill Letter', action: 'Read', type: 'lore', text: 'Carved beside the windmill ledger: “When Aunt Maren passed through Briarwood Orchard, he left a margin note inside Gideon’s Cider Barn.”' }
      ],
      animals: [
        { id: 'cow_o1', type: 'cow', sprite: 'cow', name: 'Clover the Dairy Cow', x: 432, y: 684, bx: 432, by: 684, r: 22, patrolRadius: 28, water: false, pettable: true },
        { id: 'chick_o1', type: 'chicken', sprite: 'chicken', name: 'Orchard Hen', x: 382, y: 456, bx: 382, by: 456, r: 22, patrolRadius: 22, water: false, pettable: true }
      ],
      lights: [
        { x: 232, y: 150, r: 105, color: 'rgba(255,212,130,0.42)', nightOnly: true },
        { x: 188, y: 580, r: 90, color: 'rgba(255,198,110,0.38)', nightOnly: true }
      ]
    },

    woods: {
      id: 'woods', name: 'Mossveil Woods', subtitle: 'Lantern Pond, Mossy Ruins & Herbal Glade',
      type: 'exterior', w: 1344, h: 756,
      isV16Layered: true,
      useExplicitColliders: true,
      defaultSurface: 'grass',
      musicTheme: 'woods',
      ambientType: 'woods',
      mapDesc: 'Luminous forest trails, lily-pad Lantern Pond, Sylvie’s Apothecary, and the ancient Ruin Sanctuary.',
      fastTravel: { x: 672, y: 316 },
      spawn: { x: 672, y: 316 },
      bounds: { minX: 18, maxX: 1326, minY: 22, maxY: 740 },
      objects: [
        { id: 'wds_cottage',      templateId: 'cottage',      x: 242,  y: 248, label: 'Sylvie’s Apothecary' },
        { id: 'wds_ruin',         templateId: 'ruin_arch',    x: 1026, y: 232, label: 'Ancient Ruin Archway' },
        { id: 'wds_barrels',      templateId: 'barrel_crates',x: 388,  y: 252, label: 'Herbalist Supply Crates' },
        { id: 'wds_bench',        templateId: 'bench',        x: 456,  y: 496, label: 'Lantern Pond Bench' },
        { id: 'wds_lamp_pier',    templateId: 'lamppost',     x: 628,  y: 498, label: 'Lantern Pier Lamp' },
        { id: 'wds_lamp_ruin',    templateId: 'lamppost',     x: 878,  y: 242, label: 'Ruin Approach Lamp' },
        { id: 'wds_lamp_herb',    templateId: 'lamppost',     x: 434,  y: 242, label: 'Herbalist Trail Lamp' },
        { id: 'wds_lamp_stair',   templateId: 'lamppost',     x: 958,  y: 440, label: 'Woodland Stair Lamp' },
        { id: 'wds_pine_1',       templateId: 'pine_tree',    x: 84,   y: 176, label: 'NW Woodland Pine' },
        { id: 'wds_pine_2',       templateId: 'pine_tree',    x: 152,  y: 364, flipX: true, label: 'West Shore Pine' },
        { id: 'wds_pine_3',       templateId: 'pine_tree',    x: 526,  y: 128, label: 'North Trail Pine' },
        { id: 'wds_pine_4',       templateId: 'pine_tree',    x: 844,  y: 134, flipX: true, label: 'Ruin West Pine' },
        { id: 'wds_pine_5',       templateId: 'pine_tree',    x: 1246, y: 196, label: 'NE Woodland Pine' },
        { id: 'wds_pine_6',       templateId: 'pine_tree',    x: 1268, y: 422, flipX: true, label: 'East Cliff Pine' },
        { id: 'wds_pine_7',       templateId: 'pine_tree',    x: 856,  y: 704, label: 'South Glade Pine' },
        { id: 'wds_pine_8',       templateId: 'pine_tree',    x: 1244, y: 706, flipX: true, label: 'SE Glade Pine' },
        { id: 'wds_oak_1',        templateId: 'oak_tree',     x: 396,  y: 132, label: 'North Glade Oak' },
        { id: 'wds_oak_2',        templateId: 'oak_tree',     x: 1166, y: 152, flipX: true, label: 'Ruin East Oak' },
        { id: 'wds_oak_3',        templateId: 'oak_tree',     x: 78,   y: 326, label: 'West Meadow Oak' },
        { id: 'wds_oak_4',        templateId: 'oak_tree',     x: 942,  y: 722, flipX: true, label: 'Lower Glade Oak' },
        { id: 'wds_bush_1',       templateId: 'bush_flowers', x: 324,  y: 344, label: 'Herbalist Wildflowers' },
        { id: 'wds_bush_2',       templateId: 'bush_flowers', x: 772,  y: 384, flipX: true, label: 'Mossy Clearing Bush' },
        { id: 'wds_bush_3',       templateId: 'bush_flowers', x: 1158, y: 392, label: 'East Trail Flowers' },
        { id: 'wds_bush_4',       templateId: 'bush_flowers', x: 894,  y: 650, flipX: true, label: 'Lower Glade Flowers' }
      ],
      colliders: [
        { shape: 'rect', x: 992, y: 472, w: 14, h: 146, label: 'Woodland Stair Left Rail' },
        { shape: 'rect', x: 1140, y: 472, w: 14, h: 146, label: 'Woodland Stair Right Rail' }
      ],
      waterZones: [
        { shape: 'poly', pts: [[0, 448], [160, 434], [310, 438], [385, 488], [440, 560], [670, 578], [755, 650], [770, 756], [0, 756]], label: 'Lantern Pond' }
      ],
      bridges: [],
      docks: [
        { shape: 'rect', x: 498, y: 528, w: 112, h: 158, label: 'Lantern Pier' }
      ],
      elevatedZones: [],
      stairZones: [
        { shape: 'rect', x: 998, y: 460, w: 150, h: 165, label: 'Woodland Stairs' }
      ],
      cliffZones: [
        { shape: 'rect', x: 642, y: 462, w: 350, h: 118, label: 'Mid-East Cliff' },
        { shape: 'rect', x: 1154, y: 468, w: 190, h: 116, label: 'East Cliff' }
      ],
      routes: [
        { points: [{x:688,y:26},{x:672,y:316},{x:672,y:696}], width: 50, color: '#9b9766' },
        { points: [{x:672,y:316},{x:960,y:314},{x:1318,y:314}], width: 46, color: '#9b9766' }
      ],
      exits: [
        { x: 688,  y: 26,  r: 44, to: 'village', tx: 672, ty: 696, facing: 'up',    label: '↑ Emberbrook Square' },
        { x: 1318, y: 314, r: 44, to: 'belfry',  tx: 88,  ty: 314, facing: 'right', label: 'Saltcrest Point →' }
      ],
      echoes: ['echo_ruin', 'echo_pier'],
      chests: [
        { id: 'ch_w1', style: 'moss', x: 912,  y: 266, item: 'starstone_key', coins: 30, desc: 'Half-buried near the ancient mossy masonry.' },
        { id: 'ch_w2', style: 'wood', x: 1074, y: 668, item: 'cedar_whistle',   coins: 25, desc: 'Tucked in the southeast wildflower glade.' }
      ],
      forageables: [
        { id: 'fg_w1', x: 444, y: 422, item: 'glowcap',       label: 'Glowcap Ring' },
        { id: 'fg_w2', x: 943, y: 211, item: 'mossy_fern',    label: 'Silver-Tipped Fern' },
        { id: 'fg_w3', x: 1126, y: 292, item: 'quartz_shard',  label: 'Weathered Tidal Quartz' },
        { id: 'fg_w4', x: 691, y: 504, item: 'moonpetal', label: 'Silver Moonpetal' }
      ],
      landmarks: [
        { id: 'herbalist_door', objectId: 'wds_cottage', x: 286, y: 262, r: 60, label: 'Sylvie’s Apothecary', action: 'Enter', type: 'interior_door', to: 'herbalist_cottage', tx: 448, ty: 404, facing: 'up' },
        { id: 'woods_pier', x: 554, y: 636, r: 72, label: 'Lantern Pier', action: 'Fish', type: 'fish' },
        { id: 'herbal_camp', objectId: 'wds_barrels', x: 378, y: 288, r: 64, label: 'Sylvie’s Apothecary Satchel', action: 'Shop', type: 'shop', shopId: 'herbal_shop' },
        { id: 'ruin_door', objectId: 'wds_ruin', x: 1026, y: 248, r: 68, label: 'Ancient Ruin Archway', action: 'Enter', type: 'interior_door', to: 'ruin_chamber', tx: 448, ty: 372, facing: 'up', requiresItem: 'starstone_key', lockedText: 'A star-shaped recess is carved into the mossy arch. It looks like a matching Starstone Key would unlock the sanctuary inside.' },
        { id: 'vesper_camp_notes', x: 1086, y: 314, r: 54, label: 'Dr. Dorian’s Survey Case', action: 'Inspect', type: 'vesper_notes', grantItem: 'dorian_survey_notes', setFlag: 'dorianNotesFound' }
      ],
      animals: [
        { id: 'duck_w1', type: 'duck', sprite: 'duck', name: 'Lily Pond Duck', x: 274, y: 586, bx: 274, by: 586, r: 24, water: true }
      ],
      lights: [
        { x: 628, y: 456, r: 115, color: 'rgba(255,222,126,0.48)', always: true },
        { x: 1026, y: 214, r: 110, color: 'rgba(148,224,255,0.34)', always: true }
      ]
    },

    belfry: {
      id: 'belfry', name: 'Saltcrest Point', subtitle: 'Highland Shrine, Tackle Pier & Lighthouse Point',
      type: 'exterior', w: 1344, h: 756,
      isV16Layered: true,
      useExplicitColliders: true,
      defaultSurface: 'dirt',
      musicTheme: 'belfry',
      ambientType: 'belfry',
      mapDesc: 'Wind-swept cliffs, Captain Vance’s lighthouse, the highland bell shrine, and deep coastal waters.',
      fastTravel: { x: 666, y: 366 },
      spawn: { x: 666, y: 366 },
      bounds: { minX: 18, maxX: 1326, minY: 22, maxY: 740 },
      objects: [
        { id: 'bel_shrine',       templateId: 'shrine_pedestal', x: 326,  y: 168, label: 'Highland Bell Shrine' },
        { id: 'bel_lighthouse',   templateId: 'lighthouse',      x: 1166, y: 464, label: 'Saltcrest Lighthouse' },
        { id: 'bel_tackle',       templateId: 'market_stall',    x: 816,  y: 456, label: 'Vance’s Tackle Stall' },
        { id: 'bel_barrels',      templateId: 'barrel_crates',   x: 924,  y: 434, flipX: true, label: 'Harbor Supply Barrels' },
        { id: 'bel_bench',        templateId: 'bench',           x: 472,  y: 412, label: 'Cove Overlook Bench' },
        { id: 'bel_lamp_sw',      templateId: 'lamppost',        x: 174,  y: 128, label: 'Shrine West Lantern' },
        { id: 'bel_lamp_se',      templateId: 'lamppost',        x: 492,  y: 158, label: 'Shrine East Lantern' },
        { id: 'bel_lamp_pw',      templateId: 'lamppost',        x: 528,  y: 476, label: 'Pier West Lantern' },
        { id: 'bel_lamp_pe',      templateId: 'lamppost',        x: 658,  y: 516, label: 'Pier East Lantern' },
        { id: 'bel_lamp_lh',      templateId: 'lamppost',        x: 1038, y: 436, label: 'Lighthouse Approach Lamp' },
        { id: 'bel_pine_1',       templateId: 'pine_tree',       x: 76,   y: 164, label: 'NW Highland Pine' },
        { id: 'bel_pine_2',       templateId: 'pine_tree',       x: 526,  y: 128, flipX: true, label: 'North Ridge Pine' },
        { id: 'bel_pine_3',       templateId: 'pine_tree',       x: 772,  y: 134, label: 'NE Ridge Pine' },
        { id: 'bel_pine_4',       templateId: 'pine_tree',       x: 1264, y: 118, flipX: true, label: 'Upper Terrace Pine' },
        { id: 'bel_pine_5',       templateId: 'pine_tree',       x: 1286, y: 374, label: 'East Cliff Pine' },
        { id: 'bel_oak_1',        templateId: 'oak_tree',        x: 106,  y: 228, label: 'West Road Oak' },
        { id: 'bel_oak_2',        templateId: 'oak_tree',        x: 1217, y: 235, flipX: true, label: 'Mid Terrace Oak' },
        { id: 'bel_bush_1',       templateId: 'bush_flowers',    x: 238,  y: 256, label: 'Shrine SW Flowers' },
        { id: 'bel_bush_2',       templateId: 'bush_flowers',    x: 454,  y: 266, flipX: true, label: 'Shrine SE Flowers' },
        { id: 'bel_bush_3',       templateId: 'bush_flowers',    x: 868,  y: 230, label: 'Terrace Wildflowers' },
        { id: 'bel_bush_4',       templateId: 'bush_flowers',    x: 1122, y: 143, flipX: true, label: 'Upper Ridge Flowers' }
      ],
      colliders: [
        { shape: 'rect', x: 180, y: 398, w: 266, h: 78, label: 'Cove North Cliff' }
      ],
      waterZones: [
        { shape: 'poly', pts: [[0, 388], [150, 425], [190, 505], [355, 515], [510, 535], [750, 578], [975, 570], [1135, 540], [1344, 535], [1344, 756], [0, 756]], label: 'Waterfall Cove & Southern Sea' }
      ],
      bridges: [
        { shape: 'poly', pts: [[128, 538], [344, 520], [348, 588], [132, 608]], label: 'Cove Stepping Stones' }
      ],
      docks: [
        { shape: 'poly', pts: [[556, 496], [622, 532], [438, 708], [362, 668]], label: 'Saltcrest Deep Pier' }
      ],
      elevatedZones: [],
      stairZones: [
        { shape: 'poly', pts: [[996, 304], [1055, 250], [1106, 286], [1048, 346]], label: 'Lower Terrace Stairs' },
        { shape: 'poly', pts: [[974, 124], [1036, 70], [1088, 108], [1026, 166]], label: 'Upper Terrace Stairs' }
      ],
      cliffZones: [
        { shape: 'poly', pts: [[856, 198], [996, 266], [982, 330], [856, 268]], label: 'Mid Terrace South Cliff' },
        { shape: 'poly', pts: [[1096, 288], [1344, 302], [1344, 368], [1096, 348]], label: 'East Terrace Cliff' },
        { shape: 'poly', pts: [[806, 48], [976, 124], [964, 176], [806, 102]], label: 'Upper Terrace West Cliff' },
        { shape: 'poly', pts: [[1076, 114], [1344, 196], [1344, 250], [1068, 176]], label: 'Upper Terrace East Cliff' }
      ],
      stoneZones: [
        { shape: 'circle', x: 326, y: 158, r: 145 }
      ],
      routes: [
        { points: [{x:666,y:26},{x:666,y:366},{x:666,y:684}], width: 50, color: '#b39a66' },
        { points: [{x:666,y:366},{x:320,y:340},{x:26,y:314}], width: 46, color: '#b39a66' }
      ],
      exits: [
        { x: 666, y: 26,  r: 44, to: 'orchard', tx: 996,  ty: 684, facing: 'up',   label: '↑ Briarwood Orchard' },
        { x: 26,  y: 314, r: 44, to: 'woods',   tx: 1248, ty: 314, facing: 'left', label: '← Mossveil Woods' }
      ],
      echoes: ['echo_shrine', 'echo_light'],
      chests: [
        { id: 'ch_b1', style: 'ornate', x: 256,  y: 196, item: 'amber_sunstone',    coins: 35, desc: 'Warm to the touch inside the stone Shrine Circle.' },
        { id: 'ch_b2', style: 'iron',   x: 1122, y: 66,  item: 'brass_lighthouse_key', coins: 40, desc: 'Gleaming on the upper east garden terrace.' }
      ],
      forageables: [
        { id: 'fg_b1', x: 517, y: 256, item: 'ridge_lavender', label: 'Ridge Lavender' },
        { id: 'fg_b2', x: 744, y: 526, item: 'seamist_mint',   label: 'Seamist Mint' },
        { id: 'fg_b3', x: 950, y: 318, item: 'quartz_shard',    label: 'Prism Shard' }
      ],
      landmarks: [
        { id: 'belfry_fish', x: 478, y: 616, r: 72, label: 'Saltcrest Deep Pier', action: 'Fish', type: 'fish' },
        { id: 'tackle_box', objectId: 'bel_tackle', x: 816, y: 486, r: 68, label: 'Vance’s Tackle Table', action: 'Shop', type: 'shop', shopId: 'tackle_shop' },
        { id: 'hidden_key_clues', objectId: 'bel_shrine', x: 386, y: 198, r: 58, label: 'Chime-Stone Marker', action: 'Inspect', type: 'puzzle', puzzleId: 'hidden_key_trail' },
        { id: 'disc_elias_ridge', x: 974, y: 204, r: 56, label: 'Brass-Pinned Ridge Letter', action: 'Read', type: 'lore', text: 'A salt-worn note pinned beneath a brass brad: “The Chime-Stone riddle points east toward the morning sun. Captain Vance’s Star-Chart desk holds my oldest tide map. — E.”' },
        { id: 'lighthouse_door', objectId: 'bel_lighthouse', x: 1108, y: 478, r: 66, label: 'Saltcrest Lighthouse Study', action: 'Enter', type: 'interior_door', to: 'lighthouse_room', tx: 448, ty: 372, facing: 'up', requiresItem: 'brass_lighthouse_key', lockedText: 'The heavy oak lighthouse door is bolted with a brass lantern lock. Follow Captain Vance’s Chime-Stone riddle or find his spare Brass Lighthouse Key on the upper terrace.' }
      ],
      animals: [
        { id: 'duck_b1', type: 'duck', sprite: 'duck', name: 'Harbor Gull-Duck', x: 642, y: 662, bx: 642, by: 662, r: 22, water: true }
      ],
      lights: [
        { x: 1150, y: 230, r: 160, color: 'rgba(255,226,138,0.52)', always: true },
        { x: 326, y: 146, r: 95, color: 'rgba(180,234,255,0.34)', nightOnly: true }
      ]
    },

    // ====== ALL 7 FULLY ILLUSTRATED ENTERABLE INTERIORS (896x504 Hand-Painted RPG Maps) ======
    hearthstone_hall: {
      id: 'hearthstone_hall', name: 'Hearthstone Guild Hall', subtitle: 'Emberbrook’s Gathering Hall & Valley Library',
      type: 'interior', illustratedInterior: true, useExplicitColliders: true,
      w: 896, h: 504,
      musicTheme: 'village',
      ambientType: 'interior',
      defaultSurface: 'wood',
      bounds: { minX: 74, maxX: 822, minY: 164, maxY: 454 },
      colliders: [
        { shape: 'rect', x: 334, y: 132, w: 228, h: 72, label: 'Stone Fireplace' },
        { shape: 'rect', x: 76, y: 140, w: 210, h: 86, label: 'West Archive Shelves' },
        { shape: 'rect', x: 604, y: 140, w: 216, h: 86, label: 'East Archive Shelves' },
        { shape: 'rect', x: 296, y: 206, w: 304, h: 86, label: 'Community Banquet Table' }
      ],
      exits: [
        { x: 448, y: 454, r: 44, to: 'village', tx: 1082, ty: 266, facing: 'down', label: 'Exit to Emberbrook Square ↓' }
      ],
      landmarks: [
        { id: 'hearth_sconces', x: 448, y: 214, r: 66, label: 'Four Brass Hearth Sconces', action: 'Inspect', type: 'puzzle', puzzleId: 'hearthstone_lanterns' },
        { id: 'hall_charter_desk', x: 708, y: 244, r: 64, label: 'Valley Charter Archive Shelf', action: 'Read', type: 'discovery', discoveryId: 'disc_maren_letter', grantItem: 'emberbrook_charter' },
        { id: 'hall_table_ledger', x: 448, y: 306, r: 66, label: 'Emberbrook Community Guestbook', action: 'Read', type: 'lore', text: 'Dozens of travelers signed this oak-bound ledger over a century. Near the back, in familiar slanted ink: “Aunt Maren — Leaving my spare brass lantern with Clara’s ward if the fog ever thickens again. — Spring, 7 years ago.”' },
        { id: 'hall_bookshelf_w', x: 180, y: 244, r: 58, label: 'Founders’ Lantern Almanac', action: 'Read', type: 'lore', text: '“Three sconces keep the hall warm in the order a day unfolds: First the Dawn Amber road, then the Dusk Rose table, and last the Starlight Blue watch.”' }
      ],
      lights: [
        { x: 448, y: 176, r: 220, color: 'rgba(255,196,104,0.48)', always: true },
        { x: 214, y: 220, r: 120, color: 'rgba(255,214,132,0.34)', always: true },
        { x: 684, y: 220, r: 120, color: 'rgba(255,214,132,0.34)', always: true }
      ]
    },

    cider_barn: {
      id: 'cider_barn', name: 'Gideon’s Cider Barn', subtitle: 'Heirloom Press & Family Ledger Loft',
      type: 'interior', illustratedInterior: true, useExplicitColliders: true,
      w: 896, h: 504,
      musicTheme: 'orchard',
      ambientType: 'interior',
      defaultSurface: 'wood',
      bounds: { minX: 74, maxX: 822, minY: 162, maxY: 454 },
      colliders: [
        { shape: 'rect', x: 348, y: 172, w: 200, h: 124, label: 'Heirloom Cider Press' },
        { shape: 'rect', x: 76, y: 150, w: 184, h: 118, label: 'North Cider Barrels' },
        { shape: 'rect', x: 644, y: 154, w: 174, h: 100, label: 'Apple Crates' },
        { shape: 'rect', x: 752, y: 248, w: 86, h: 120, label: 'Orchard Ledger Desk' },
        { shape: 'rect', x: 56, y: 266, w: 196, h: 162, label: 'Cider Barrels & Wheelbarrow' }
      ],
      exits: [
        { x: 448, y: 454, r: 44, to: 'orchard', tx: 188, ty: 644, facing: 'down', label: 'Exit to Briarwood Orchard ↓' }
      ],
      landmarks: [
        { id: 'cider_press', x: 448, y: 312, r: 68, label: 'Heirloom Wooden Cider Press', action: 'Inspect', type: 'cider_press' },
        { id: 'barn_ledger_desk', x: 736, y: 316, r: 66, label: 'Briarwood Orchard Boundary Ledger', action: 'Read', type: 'discovery', discoveryId: 'disc_orchard_ledger' },
        { id: 'barn_barrels', x: 274, y: 278, r: 58, label: 'Spiced Autumn Casks', action: 'Examine', type: 'lore', text: 'Rows of oak casks smell of honeycrisp apples, clove, and warm cedar. One dusty cask is chalk-marked: “Reserved for Aunt Maren’s return.”' }
      ],
      lights: [
        { x: 448, y: 214, r: 210, color: 'rgba(255,214,132,0.44)', always: true }
      ]
    },

    herbalist_cottage: {
      id: 'herbalist_cottage', name: 'Sylvie’s Apothecary', subtitle: 'Botanical Apothecary & Ruin Study',
      type: 'interior', illustratedInterior: true, useExplicitColliders: true,
      w: 896, h: 504,
      musicTheme: 'woods',
      ambientType: 'interior',
      defaultSurface: 'wood',
      bounds: { minX: 74, maxX: 822, minY: 164, maxY: 454 },
      colliders: [
        { shape: 'rect', x: 316, y: 154, w: 256, h: 98, label: 'Alchemy Workbench' },
        { shape: 'rect', x: 76, y: 148, w: 176, h: 108, label: 'Herb Drying Racks' },
        { shape: 'rect', x: 646, y: 154, w: 172, h: 102, label: 'Botanical Bookshelves' },
        { shape: 'rect', x: 668, y: 256, w: 168, h: 164, label: 'Botanical Writing Desk' },
        { shape: 'rect', x: 64, y: 386, w: 224, h: 68, label: 'Glowing Mushroom Planters' },
        { shape: 'rect', x: 64, y: 326, w: 54, h: 64, label: 'West Mushroom Box' }
      ],
      exits: [
        { x: 448, y: 454, r: 44, to: 'woods', tx: 254, ty: 276, facing: 'down', label: 'Exit to Mossveil Woods ↓' }
      ],
      landmarks: [
        { id: 'herbal_workbench', x: 448, y: 270, r: 66, label: 'Apothecary Brewing Bench', action: 'Craft', type: 'craft' },
        { id: 'tessa_ruin_desk', x: 652, y: 336, r: 66, label: 'Sylvie’s Bioluminescent Field Notes', action: 'Read', type: 'discovery', discoveryId: 'disc_sylvie_spores' },
        { id: 'herbal_shelves', x: 248, y: 278, r: 62, label: 'Sylvie’s Apothecary Counter', action: 'Shop', type: 'shop', shopId: 'herbal_shop' }
      ],
      lights: [
        { x: 448, y: 204, r: 190, color: 'rgba(156,238,214,0.38)', always: true },
        { x: 690, y: 214, r: 130, color: 'rgba(255,214,132,0.38)', always: true }
      ]
    },

    ruin_vault: {
      id: 'ruin_vault', name: 'Astral Vault', subtitle: 'Inner Chamber of the Forgotten Promise',
      type: 'interior', illustratedInterior: true, useExplicitColliders: true,
      w: 896, h: 504,
      musicTheme: 'ruins',
      ambientType: 'ruins',
      defaultSurface: 'stone',
      bounds: { minX: 74, maxX: 822, minY: 164, maxY: 454 },
      colliders: [
        { shape: 'rect', x: 354, y: 158, w: 188, h: 108, label: 'Promise Altar' },
        { shape: 'rect', x: 104, y: 166, w: 96, h: 66, label: 'West Memory Stele' },
        { shape: 'rect', x: 696, y: 166, w: 96, h: 66, label: 'East Memory Stele' }
      ],
      exits: [
        { x: 448, y: 454, r: 44, to: 'ruin_chamber', tx: 448, ty: 218, facing: 'down', label: 'Return to Ruin Sanctuary ↓' }
      ],
      landmarks: [
        { id: 'vault_promise_altar', x: 448, y: 288, r: 72, label: 'Sunken Compass Altar', action: 'Commune', type: 'vault_altar' },
        { id: 'vault_stele_w', x: 176, y: 248, r: 64, label: 'The Harmonic Tide Proof Stele', action: 'Read', type: 'discovery', discoveryId: 'disc_dorian_equation' },
        { id: 'vault_stele_e', x: 720, y: 248, r: 64, label: 'Stele of the Tide-Walkers', action: 'Read', type: 'lore', text: 'Freshly etched beneath ancient runes: “I crossed the Saltcrest Bay to trace why Saltmarch went dark. If my compass returns to Emberbrook before I do, tell my child: keep the Well open, never caged. — Aunt Maren.”' }
      ],
      lights: [
        { x: 448, y: 216, r: 230, color: 'rgba(130,236,245,0.48)', always: true },
        { x: 448, y: 200, r: 130, color: 'rgba(255,216,130,0.40)', always: true }
      ]
    },

    home: {
      id: 'home', name: 'Emberbrook Cottage', subtitle: 'Your Cozy Valley Home',
      type: 'interior', illustratedInterior: true, useExplicitColliders: true,
      w: 896, h: 504,
      musicTheme: 'village',
      ambientType: 'interior',
      defaultSurface: 'wood',
      bounds: { minX: 158, maxX: 742, minY: 186, maxY: 438 },
      colliders: [
        { shape: 'rect', x: 194, y: 170, w: 96, h: 98, label: 'Quilted Bed' },
        { shape: 'rect', x: 296, y: 170, w: 46, h: 46, label: 'Nightstand' },
        { shape: 'rect', x: 344, y: 168, w: 104, h: 56, label: 'Stone Cooking Hearth' },
        { shape: 'rect', x: 472, y: 170, w: 106, h: 52, label: 'Crafting Workbench' },
        { shape: 'rect', x: 594, y: 168, w: 86, h: 48, label: 'Keepsake Display Shelf' },
        { shape: 'rect', x: 154, y: 274, w: 72, h: 106, label: 'Indoor Herb Planters' },
        { shape: 'rect', x: 678, y: 296, w: 66, h: 84, label: 'Travel Chest & Tackle' },
        { shape: 'rect', x: 148, y: 384, w: 256, h: 58, label: 'South-West Cottage Wall' },
        { shape: 'rect', x: 492, y: 384, w: 256, h: 58, label: 'South-East Cottage Wall' }
      ],
      exits: [
        { x: 448, y: 428, r: 38, to: 'village', tx: 252, ty: 268, facing: 'down', label: 'Exit to Emberbrook Square ↓' }
      ],
      landmarks: [
        { id: 'home_bed', x: 258, y: 282, r: 62, label: 'Quilted Bed (Rest to Morning)', action: 'Rest', type: 'bed' },
        { id: 'home_hearth', x: 456, y: 236, r: 74, label: 'Cooking Hearth & Workbench', action: 'Craft', type: 'craft' },
        { id: 'home_garden', x: 242, y: 336, r: 64, label: 'Indoor Herb Planters', action: 'Tend', type: 'garden' },
        { id: 'home_keepsakes', x: 636, y: 236, r: 64, label: 'Keepsake Display Shelf', action: 'Examine', type: 'keepsake_shelf' },
        { id: 'home_trophy', x: 668, y: 326, r: 66, label: 'Angler’s Trophy Wall', action: 'Examine', type: 'trophy_wall' }
      ],
      lights: [
        { x: 396, y: 186, r: 210, color: 'rgba(255,196,104,0.48)', always: true },
        { x: 634, y: 156, r: 120, color: 'rgba(255,222,128,0.34)', always: true }
      ]
    },

    ruin_chamber: {
      id: 'ruin_chamber', name: 'Tide-Walker Sanctuary', subtitle: 'Hall of the Glass-Weavers',
      type: 'interior', illustratedInterior: true, useExplicitColliders: true,
      w: 896, h: 504,
      musicTheme: 'ruins',
      ambientType: 'ruins',
      defaultSurface: 'stone',
      bounds: { minX: 162, maxX: 742, minY: 196, maxY: 438 },
      colliders: [
        { shape: 'rect', x: 412, y: 230, w: 72, h: 68, label: 'Harmonic Prism Pedestal' },
        { shape: 'rect', x: 150, y: 190, w: 56, h: 126, label: 'Glass-Weaver Inscription Stele' },
        { shape: 'rect', x: 694, y: 190, w: 56, h: 126, label: 'Great Fish Mural Wall' },
        { shape: 'rect', x: 706, y: 332, w: 54, h: 54, label: 'Ancient Amphorae' },
        { shape: 'rect', x: 148, y: 382, w: 256, h: 60, label: 'South-West Ruin Wall' },
        { shape: 'rect', x: 492, y: 382, w: 256, h: 60, label: 'South-East Ruin Wall' }
      ],
      exits: [
        { x: 448, y: 428, r: 38, to: 'woods', tx: 1026, ty: 262, facing: 'down', label: 'Exit to Mossveil Woods ↓' }
      ],
      landmarks: [
        { id: 'ruin_pedestal', x: 448, y: 314, r: 68, label: 'Harmonic Prism Pedestal', action: 'Align', type: 'puzzle', puzzleId: 'ruin_prism' },
        { id: 'ruin_mural_w', x: 224, y: 266, r: 66, label: 'Ancient Tide-Tablet', action: 'Decode', type: 'puzzle', puzzleId: 'ruin_inscription' },
        { id: 'ruin_mural_e', x: 676, y: 266, r: 66, label: 'Mural of the Great Fish', action: 'Read', type: 'lore', text: 'A gilded carving shows a colossal Tide-Singer Leviathan swimming beneath Mossveil Woods whenever dusk or rain touches the lily pads.' },
        { id: 'ruin_vault_door', x: 448, y: 206, r: 58, label: 'Astral Vault', action: 'Enter', type: 'interior_door', to: 'ruin_vault', tx: 448, ty: 404, facing: 'up', requiresFlag: 'ruinVaultOpen', lockedText: 'A shimmering stone seal bars the inner vault. Decode the West Tablet and align the Harmonic Prism Pedestal to unseal the Astral Vault.' }
      ],
      lights: [
        { x: 448, y: 220, r: 220, color: 'rgba(130,236,245,0.46)', always: true },
        { x: 304, y: 120, r: 100, color: 'rgba(255,212,130,0.34)', always: true },
        { x: 594, y: 120, r: 100, color: 'rgba(255,212,130,0.34)', always: true }
      ]
    },

    lighthouse_room: {
      id: 'lighthouse_room', name: 'Saltcrest Lighthouse Study', subtitle: 'Captain Vance’s Chart Room',
      type: 'interior', illustratedInterior: true, useExplicitColliders: true,
      w: 896, h: 504,
      musicTheme: 'belfry',
      ambientType: 'interior',
      defaultSurface: 'wood',
      bounds: { minX: 164, maxX: 736, minY: 164, maxY: 444 },
      boundsPoly: buildRoundLighthouseBoundsPoly(),
      colliders: [
        { shape: 'rect', x: 256, y: 166, w: 108, h: 90, label: 'Spiral Staircase Base' },
        { shape: 'rect', x: 392, y: 174, w: 112, h: 90, label: 'Fresnel Mirror-Lens Pedestal' },
        { shape: 'rect', x: 176, y: 234, w: 118, h: 106, label: 'Navigation Desk & Stool' },
        { shape: 'rect', x: 552, y: 168, w: 94, h: 66, label: 'Keeper Bookshelf' },
        { shape: 'rect', x: 616, y: 204, w: 90, h: 80, label: 'Logbook Table' },
        { shape: 'rect', x: 664, y: 266, w: 66, h: 60, label: 'East Sea Chest' },
        { shape: 'rect', x: 622, y: 326, w: 72, h: 50, label: 'South-East Sea Chest' }
      ],
      exits: [
        { x: 448, y: 428, r: 38, to: 'belfry', tx: 1144, ty: 496, facing: 'down', label: 'Exit to Saltcrest Point ↓' }
      ],
      landmarks: [
        { id: 'lh_lens', x: 448, y: 282, r: 64, label: 'Saltcrest Mirror-Lens', action: 'Examine', type: 'lighthouse_lens' },
        { id: 'lh_desk', x: 306, y: 294, r: 62, label: 'Captain Vance’s Last Ferry Chart', action: 'Read', type: 'discovery', discoveryId: 'disc_vance_log' },
        { id: 'lh_log', x: 604, y: 276, r: 64, label: 'Keeper’s Angler Log', action: 'Read', type: 'lore', text: '“Caught a Starlight Sturgeon at midnight during spring drizzle off Saltcrest Deep Pier. And on Lantern Pond, the Leviathan rises only for those who respect the dusk.”' }
      ],
      lights: [
        { x: 448, y: 156, r: 240, color: 'rgba(255,222,126,0.52)', always: true },
        { x: 238, y: 224, r: 100, color: 'rgba(255,204,116,0.34)', always: true }
      ]
    },

    art_demo: {
      id: 'art_demo', name: 'Village Square Showcase', subtitle: 'Original Approved Concept Plaza',
      type: 'exterior', w: 1344, h: 756,
      useExplicitColliders: true,
      defaultSurface: 'stone',
      musicTheme: 'village',
      ambientType: 'village',
      mapDesc: 'The original approved Village Square art-direction concept plaza.',
      fastTravel: { x: 672, y: 540 },
      spawn: { x: 672, y: 540 },
      bounds: { minX: 24, maxX: 1320, minY: 28, maxY: 732 },
      colliders: [
        { shape: 'rect', x: 84, y: 138, w: 300, h: 170, label: 'North-West Cottage' },
        { shape: 'rect', x: 486, y: 202, w: 72, h: 66, label: 'Notice Board' },
        { shape: 'rect', x: 892, y: 102, w: 358, h: 210, label: 'Hearthstone Guild Hall' },
        { shape: 'circle', x: 672, y: 386, r: 62, label: 'Emberbrook Well-Spring' },
        { shape: 'circle', x: 672, y: 274, r: 12, label: 'North Lantern Post' },
        { shape: 'circle', x: 470, y: 404, r: 12, label: 'West Lantern Post' },
        { shape: 'circle', x: 868, y: 404, r: 12, label: 'East Lantern Post' },
        { shape: 'rect', x: 204, y: 552, w: 174, h: 112, label: 'Market Stall' },
        { shape: 'rect', x: 1038, y: 492, w: 112, h: 120, label: 'East Gazebo' },
        { shape: 'circle', x: 46, y: 120, r: 44, label: 'NW Oak' },
        { shape: 'circle', x: 1280, y: 132, r: 48, label: 'NE Oak' },
        { shape: 'circle', x: 64, y: 664, r: 54, label: 'SW Oak' },
        { shape: 'circle', x: 1268, y: 658, r: 56, label: 'SE Oak' }
      ],
      waterZones: [
        { shape: 'rect', x: 88, y: 424, w: 116, h: 108, label: 'West Stream' },
        { shape: 'rect', x: 0, y: 492, w: 158, h: 136, label: 'SW Stream' },
        { shape: 'rect', x: 750, y: 556, w: 288, h: 196, label: 'SE Pond' },
        { shape: 'rect', x: 966, y: 460, w: 238, h: 296, label: 'East Pond' }
      ],
      bridges: [
        { shape: 'rect', x: 564, y: 590, w: 190, h: 146, label: 'South Stone Bridge' }
      ],
      docks: [],
      stoneZones: [{ shape: 'circle', x: 672, y: 416, r: 240 }],
      exits: [
        { x: 672, y: 734, r: 44, to: 'village', tx: 672, ty: 422, facing: 'up', label: 'Return to Emberbrook Square ↓' }
      ],
      echoes: [], chests: [], forageables: [],
      landmarks: [
        { id: 'demo_well', x: 672, y: 386, r: 80, label: 'Art Direction Showcase Well', action: 'Examine', type: 'lore', text: 'Original concept square that established Emberbrook’s modern hand-painted indie RPG art direction.' }
      ],
      animals: [],
      lights: [
        { x: 672, y: 386, r: 140, color: 'rgba(255,222,128,0.48)', always: true }
      ]
    }
  };

  
  // === Emberbrook v2.1 World Expansion: 4 Full-Featured Layered Regions + Echoes + Signs ===
  Object.assign(ECHO_MEMORIES, {
    echo_beach: {
      id: 'echo_beach', region: 'beach', x: 660, y: 225,
      title: 'The Salt-Glass Tide Chart', era: 'Founding Decade · Harbor Beach',
      subtitle: 'North Tide Pool Memory',
      text: 'Before the lighthouse was raised, Emberbrook sailors read the harbor bar by dropping sea-glass into the north tide pool at low water. Where the glass settled, the channel ran deep.',
      insight: 'Unlocks the Harbor Beach Tide-Chart entry in your Lore Encyclopedia.'
    },
    echo_cave: {
      id: 'echo_cave', region: 'cave', x: 350, y: 295,
      title: 'The First Quartz Seam', era: 'Forty Winters Ago · Echoing Cave',
      subtitle: 'Crystal Alcove Memory',
      text: 'Miners digging for hearthstone struck a singing vein of cyan quartz. Rather than blast the cavern, they hung iron lanterns and left the crystal choir intact to guide lost travelers.',
      insight: 'Records the Masons’ Covenant of Echoing Cave.'
    },
    echo_meadow: {
      id: 'echo_meadow', region: 'meadow', x: 380, y: 310,
      title: 'The Golden Swarm', era: 'Twelfth Summer · Amber Meadows',
      subtitle: 'Apiary Wall Memory',
      text: 'When a late frost silenced the valley orchards, a single swarm of meadow bees crossed the dry-stone wall and pollinated every blossom before dusk—earning the apiary its place of honor.',
      insight: 'Reveals the pact between Amber Meadows and Briarwood Orchard.'
    },
    echo_greenhouse: {
      id: 'echo_greenhouse', region: 'greenhouse', x: 672, y: 415,
      title: 'The Last Moonpetal Bloom', era: 'Twenty Springs Ago · Sunken Greenhouse',
      subtitle: 'Sunlit Fountain Memory',
      text: 'Even after the winter gale cracked the conservatory glass, a single moonpetal rooted in the fountain moss kept blooming every dusk, proving the valley’s warmth never truly left.',
      insight: 'Unlocks the Conservatory Moonpetal chronicle.'
    }
  });

  if (REGIONS.village) {
    REGIONS.village.exits = REGIONS.village.exits || [];
    REGIONS.village.exits.push({ x: 34, y: 392, r: 44, to: 'meadow', tx: 1230, ty: 392, facing: 'left', label: '← Amber Meadows' });
    REGIONS.village.signs = [
      { id: 'sg_v_hub', x: 632, y: 324, title: 'Emberbrook Crossroads', lines: ['↑ North: Saltcrest Ridge & Belfry', '→ East: Briarwood Orchard → Harbor Beach', '↓ South: Mossveil Woods → Echoing Cave', '← West: Amber Meadows → Sunken Greenhouse'] },
      { id: 'sg_v_west', x: 108, y: 356, title: 'West Meadow Trail', lines: ['← West: Amber Meadows', '↑ Beyond: Sunken Greenhouse'] }
    ];
  }
  if (REGIONS.orchard) {
    REGIONS.orchard.exits = REGIONS.orchard.exits || [];
    REGIONS.orchard.exits.push({ x: 1308, y: 400, r: 48, to: 'beach', tx: 118, ty: 400, facing: 'right', label: 'Harbor Beach →' });
    REGIONS.orchard.signs = [
      { id: 'sg_o_east', x: 1190, y: 365, title: 'Coastal Path Sign', lines: ['→ East: Harbor Beach (Ocean Dock)', '← West: Emberbrook Square', '↓ South: Saltcrest Point'] }
    ];
  }
  if (REGIONS.woods) {
    REGIONS.woods.exits = REGIONS.woods.exits || [];
    REGIONS.woods.exits.push({ x: 672, y: 726, r: 48, to: 'cave', tx: 672, ty: 192, facing: 'down', label: 'Echoing Cave ↓' });
    REGIONS.woods.signs = [
      { id: 'sg_w_south', x: 604, y: 650, title: 'Cave Trail Sign', lines: ['↓ South: Echoing Cave Entrance', '↑ North: Emberbrook Square', '→ East: Saltcrest Point'] }
    ];
  }
  if (REGIONS.belfry) {
    REGIONS.belfry.signs = [
      { id: 'sg_b_south', x: 616, y: 660, title: 'Ridge Descent Sign', lines: ['↑ North: Briarwood Orchard', '← West: Mossveil Woods'] }
    ];
  }

  REGIONS.beach = {
    id: 'beach', name: 'Harbor Beach', subtitle: 'Turquoise Shore, Tide Pools & Ocean Pier',
    type: 'exterior', w: 1344, h: 756,
    isV16Layered: true, useExplicitColliders: true, defaultSurface: 'dirt',
    musicTheme: 'belfry', ambientType: 'belfry',
    mapDesc: 'Sunlit ocean beach with turquoise waves, tide pools, coastal tackle stall, and a weathered fishing dock.',
    fastTravel: { x: 420, y: 405 }, spawn: { x: 140, y: 400 },
    bounds: { minX: 20, maxX: 1120, minY: 30, maxY: 730 },
    routes: [
      { points: [{x:34,y:400},{x:420,y:405},{x:960,y:420}], width: 56, color: '#c9b47a' }
    ],
    objects: [
      { id: 'bc_boathouse',  templateId: 'cottage',       x: 240, y: 555, label: 'Harbor Boathouse' },
      { id: 'bc_stall',      templateId: 'market_stall',  x: 420, y: 170, label: 'Coastal Tackle Stall' },
      { id: 'bc_barrels',    templateId: 'barrel_crates', x: 355, y: 590, label: 'Salted Fish Barrels' },
      { id: 'bc_bench_1',    templateId: 'bench',         x: 520, y: 340, label: 'Harbor View Bench' },
      { id: 'bc_lamp_1',     templateId: 'lamppost',      x: 530, y: 465, label: 'Pier Lantern' },
      { id: 'bc_lamp_2',     templateId: 'lamppost',      x: 190, y: 365, label: 'Boardwalk Lamp' },
      { id: 'bc_pine_1',     templateId: 'pine_tree',     x: 120, y: 160, label: 'Coastal Pine' },
      { id: 'bc_bush_1',     templateId: 'bush_flowers',  x: 340, y: 300, label: 'Dune Blossoms' },
      { id: 'bc_board',      templateId: 'notice_board',  x: 290, y: 340, label: 'Harbor Tide Board' }
    ],
    colliders: [
      { shape: 'rect', x: 185, y: 475, w: 165, h: 130, label: 'Boathouse' }
    ],
    waterZones: [{ shape: 'rect', x: 960, y: 0, w: 384, h: 756, label: 'Open Ocean' }],
    bridges: [],
    docks: [{ shape: 'rect', x: 540, y: 375, w: 560, h: 95, label: 'Ocean Fishing Dock' }],
    stoneZones: [],
    exits: [
      { x: 34, y: 400, r: 48, to: 'orchard', tx: 1215, ty: 400, facing: 'left', label: '← Briarwood Orchard' }
    ],
    signs: [
      { id: 'sg_beach_west', x: 165, y: 360, title: 'Harbor Boardwalk Sign', lines: ['← West: Briarwood Orchard', '→ East: Ocean Dock (Coastal Fishing)'] }
    ],
    echoes: ['echo_beach'],
    chests: [{ id: 'ch_beach_1', x: 315, y: 645, coins: 45, item: 'seamist_mint', label: 'Weathered Tide Chest' }],
    forageables: [
      { id: 'fg_bc1', x: 445, y: 245, item: 'cedar_wood', label: 'Salt-Bleached Driftwood' },
      { id: 'fg_bc2', x: 425, y: 545, item: 'seamist_mint', label: 'Seamist Mint' },
      { id: 'fg_bc3', x: 610, y: 635, item: 'seamist_mint', label: 'Shoreline Mint' },
      { id: 'fg_bc4', x: 515, y: 195, item: 'cedar_wood', label: 'Washed-Up Timber' }
    ],
    landmarks: [
      { id: 'lm_beach_dock', x: 965, y: 420, r: 85, label: 'Ocean Fishing Dock', action: 'Fish', type: 'fish' },
      { id: 'lm_beach_board', x: 290, y: 350, r: 58, label: 'Harbor Tide Board', action: 'Check Bounties', type: 'notice_board' },
      { id: 'lm_beach_tide', x: 660, y: 220, r: 62, label: 'North Tide Pool', action: 'Examine', type: 'lore', text: 'Glittering tide pools brim with sea glass and salt-crusted shells carried in from the outer bay.' }
    ],
    animals: [
      { id: 'an_bc_duck1', type: 'duck', name: 'Pippin the Gull-Duck', x: 620, y: 510, pettable: true, route: [[590, 500], [720, 535]] },
      { id: 'an_bc_duck2', type: 'duck', name: 'Salty', x: 710, y: 265, pettable: true, route: [[680, 255], [780, 290]] }
    ],
    lights: [{ x: 265, y: 510, r: 125, color: 'rgba(255,222,128,0.42)', always: false }]
  };

  REGIONS.cave = {
    id: 'cave', name: 'Echoing Cave', subtitle: 'Subterranean Threshold, Quartz Seams & Minecart Line',
    type: 'exterior', w: 1344, h: 756,
    isV16Layered: true, useExplicitColliders: true, defaultSurface: 'stone',
    musicTheme: 'woods', ambientType: 'woods',
    mapDesc: 'Lantern-lit entrance chamber of an underground cave network with glowing cyan quartz and a subterranean stream.',
    fastTravel: { x: 650, y: 280 }, spawn: { x: 672, y: 192 },
    bounds: { minX: 110, maxX: 1220, minY: 115, maxY: 705 },
    routes: [
      { points: [{x:672,y:135},{x:672,y:380},{x:672,y:705}], width: 52, color: '#9a9a72' }
    ],
    objects: [
      { id: 'cv_arch',      templateId: 'ruin_arch',       x: 672, y: 160, label: 'Cave Threshold Arch' },
      { id: 'cv_shrine',    templateId: 'shrine_pedestal', x: 870, y: 265, label: 'Quartz Resonance Pedestal' },
      { id: 'cv_crates_1',  templateId: 'barrel_crates',   x: 960, y: 310, label: 'Mining Supply Crates' },
      { id: 'cv_crates_2',  templateId: 'barrel_crates',   x: 280, y: 420, flipX: true, label: 'Lantern Oil Barrels' },
      { id: 'cv_lamp_1',    templateId: 'lamppost',        x: 420, y: 340, label: 'Cave Iron Lantern' },
      { id: 'cv_lamp_2',    templateId: 'lamppost',        x: 820, y: 530, label: 'Stream Lantern' },
      { id: 'cv_bench_1',   templateId: 'bench',           x: 615, y: 430, label: 'Miner’s Rest Bench' }
    ],
    colliders: [],
    waterZones: [{ shape: 'rect', x: 240, y: 550, w: 340, h: 120, label: 'Underground Stream' }],
    bridges: [{ shape: 'rect', x: 495, y: 535, w: 145, h: 105, label: 'Cave Footbridge' }],
    docks: [],
    stoneZones: [{ shape: 'circle', x: 672, y: 380, r: 340 }],
    exits: [
      { x: 672, y: 135, r: 52, to: 'woods', tx: 672, ty: 635, facing: 'up', label: '↑ Mossveil Woods' }
    ],
    signs: [
      { id: 'sg_cave_exit', x: 555, y: 225, title: 'Cave Marker Sign', lines: ['↑ North: Mossveil Woods', '→ East: Quartz Minecart Line', '↓ South: Underground Stream'] }
    ],
    echoes: ['echo_cave'],
    chests: [{ id: 'ch_cave_1', x: 1030, y: 270, coins: 60, item: 'quartz_shard', label: "Miner's Supply Chest" }],
    forageables: [
      { id: 'fg_cv1', x: 350, y: 295, item: 'quartz_shard', label: 'Glowing Quartz Seam' },
      { id: 'fg_cv2', x: 1090, y: 585, item: 'glowcap', label: 'Cave Glowcap Cluster' },
      { id: 'fg_cv3', x: 245, y: 515, item: 'glowcap', label: 'Damp Stream Glowcaps' },
      { id: 'fg_cv4', x: 1050, y: 420, item: 'quartz_shard', label: 'East Rail Crystal Vein' }
    ],
    landmarks: [
      { id: 'lm_cave_stream', x: 455, y: 590, r: 76, label: 'Underground Stream', action: 'Fish', type: 'fish' },
      { id: 'lm_cave_shrine', x: 870, y: 280, r: 65, label: 'Quartz Resonance Pedestal', action: 'Examine', type: 'lore', text: 'Touching the carved stone sends a low silver hum echoing down the minecart tunnels.' }
    ],
    animals: [],
    lights: [
      { x: 350, y: 295, r: 135, color: 'rgba(110,235,255,0.42)', always: true },
      { x: 1030, y: 270, r: 135, color: 'rgba(255,208,120,0.48)', always: true },
      { x: 672, y: 420, r: 120, color: 'rgba(110,235,255,0.34)', always: true }
    ]
  };

  REGIONS.meadow = {
    id: 'meadow', name: 'Amber Meadows', subtitle: 'Wildflower Fields, Dry-Stone Walls & Beehives',
    type: 'exterior', w: 1344, h: 756,
    isV16Layered: true, useExplicitColliders: true, defaultSurface: 'grass',
    musicTheme: 'orchard', ambientType: 'orchard',
    mapDesc: 'Rolling golden wildflowers, sunlit wooden beehives, and mossy stone walls leading north to the Sunken Greenhouse.',
    fastTravel: { x: 672, y: 392 }, spawn: { x: 1210, y: 392 },
    bounds: { minX: 24, maxX: 1320, minY: 26, maxY: 730 },
    routes: [
      { points: [{x:1308,y:392},{x:870,y:392},{x:672,y:392},{x:672,y:42}], width: 50, color: '#b8a477' }
    ],
    objects: [
      { id: 'md_hives_1',   templateId: 'beehives',      x: 340, y: 295, label: 'Meadow Beehives' },
      { id: 'md_oak_1',     templateId: 'oak_tree',      x: 520, y: 195, label: 'Sunlit Meadow Oak' },
      { id: 'md_oak_2',     templateId: 'oak_tree',      x: 1110, y: 485, label: 'East Wall Oak' },
      { id: 'md_apple_1',   templateId: 'apple_tree',    x: 390, y: 600, label: 'Wild Apple Tree' },
      { id: 'md_cherry_1',  templateId: 'cherry_tree',   x: 880, y: 215, label: 'Blossom Tree' },
      { id: 'md_crates_1',  templateId: 'barrel_crates', x: 965, y: 250, label: 'Apiary Honey Crates' },
      { id: 'md_bench_1',   templateId: 'bench',         x: 720, y: 445, label: 'Wildflower Bench' },
      { id: 'md_bush_1',    templateId: 'bush_flowers',  x: 615, y: 525, label: 'Clover Patch' },
      { id: 'md_bush_2',    templateId: 'bush_flowers',  x: 960, y: 560, label: 'Lavender Bed' },
      { id: 'md_lamp_1',    templateId: 'lamppost',      x: 785, y: 365, label: 'Meadow Path Lamp' }
    ],
    colliders: [],
    waterZones: [], bridges: [], docks: [], stoneZones: [],
    exits: [
      { x: 1308, y: 392, r: 48, to: 'village', tx: 118, ty: 392, facing: 'right', label: 'Emberbrook Square →' },
      { x: 672, y: 42, r: 52, to: 'greenhouse', tx: 672, ty: 642, facing: 'up', label: '↑ Sunken Greenhouse' }
    ],
    signs: [
      { id: 'sg_meadow_hub', x: 760, y: 365, title: 'Meadow Crossroads Sign', lines: ['→ East: Emberbrook Square', '↑ North: Sunken Greenhouse'] }
    ],
    echoes: ['echo_meadow'],
    chests: [{ id: 'ch_meadow_1', x: 1085, y: 205, coins: 40, item: 'wild_honey', label: 'Apiary Stash Chest' }],
    forageables: [
      { id: 'fg_md1', x: 340, y: 340, item: 'wild_honey', label: 'Meadow Beehives' },
      { id: 'fg_md2', x: 615, y: 545, item: 'clover_blossom', label: 'Clover Blossom Patch' },
      { id: 'fg_md3', x: 960, y: 580, item: 'ridge_lavender', label: 'Wild Lavender' },
      { id: 'fg_md4', x: 245, y: 510, item: 'clover_blossom', label: 'West Clover Hollow' }
    ],
    landmarks: [
      { id: 'lm_meadow_hives', x: 380, y: 310, r: 62, label: 'Meadow Apiary', action: 'Examine', type: 'lore', text: 'Warm cedar beehives hum softly beside the mossy dry-stone wall.' }
    ],
    animals: [
      { id: 'an_md_cow1', type: 'cow', name: 'Buttercup', x: 840, y: 520, pettable: true, route: [[790, 510], [920, 540]] },
      { id: 'an_md_chk1', type: 'chicken', name: 'Clover', x: 470, y: 455, pettable: true, route: [[440, 445], [535, 480]] }
    ],
    lights: [{ x: 785, y: 365, r: 120, color: 'rgba(255,222,128,0.40)', always: false }]
  };

  REGIONS.greenhouse = {
    id: 'greenhouse', name: 'Sunken Greenhouse', subtitle: 'Overgrown Glass Conservatory & Sunlit Fountain',
    type: 'exterior', w: 1344, h: 756,
    isV16Layered: true, useExplicitColliders: true, defaultSurface: 'stone',
    musicTheme: 'village', ambientType: 'orchard',
    mapDesc: 'Shattered glass conservatory ruins bathed in sunbeams, with mossy stone paths, rare moonpetals, and a central fountain.',
    fastTravel: { x: 672, y: 560 }, spawn: { x: 672, y: 642 },
    bounds: { minX: 70, maxX: 1274, minY: 85, maxY: 725 },
    routes: [
      { points: [{x:672,y:716},{x:672,y:560},{x:672,y:85}], width: 48, color: '#aaa27a' }
    ],
    objects: [
      { id: 'gh_bush_1',   templateId: 'bush_flowers',    x: 390, y: 325, label: 'Moonpetal Planter' },
      { id: 'gh_bush_2',   templateId: 'bush_flowers',    x: 945, y: 330, label: 'Ancient Fern Bed' },
      { id: 'gh_bush_3',   templateId: 'bush_flowers',    x: 420, y: 545, label: 'Mossy Planter' },
      { id: 'gh_bush_4',   templateId: 'bush_flowers',    x: 920, y: 545, label: 'Sunlit Flowerbed' },
      { id: 'gh_bench_1',  templateId: 'bench',           x: 895, y: 195, label: 'Conservatory Bench' },
      { id: 'gh_crates_1', templateId: 'barrel_crates',   x: 245, y: 545, label: 'Terracotta Pots & Soil' },
      { id: 'gh_lamp_1',   templateId: 'lamppost',        x: 540, y: 575, label: 'Conservatory Lamp' },
      { id: 'gh_lamp_2',   templateId: 'lamppost',        x: 805, y: 575, label: 'Conservatory Lamp' }
    ],
    colliders: [
      { shape: 'rect', x: 585, y: 355, w: 174, h: 118, label: 'Central Fountain' }
    ],
    waterZones: [], bridges: [], docks: [],
    stoneZones: [{ shape: 'circle', x: 672, y: 410, r: 320 }],
    exits: [
      { x: 672, y: 716, r: 52, to: 'meadow', tx: 672, ty: 148, facing: 'down', label: 'Amber Meadows ↓' }
    ],
    signs: [
      { id: 'sg_gh_south', x: 565, y: 625, title: 'Conservatory Gate Sign', lines: ['↓ South: Amber Meadows', '↑ Center: Ancient Sunlit Fountain'] }
    ],
    echoes: ['echo_greenhouse'],
    chests: [{ id: 'ch_gh_1', x: 1090, y: 565, coins: 55, item: 'moonpetal', label: "Botanist's Crate" }],
    forageables: [
      { id: 'fg_gh1', x: 390, y: 355, item: 'moonpetal', label: 'Moonpetal Planter' },
      { id: 'fg_gh2', x: 945, y: 360, item: 'mossy_fern', label: 'Ancient Fern Bed' },
      { id: 'fg_gh3', x: 420, y: 570, item: 'mossy_fern', label: 'South Fern Bed' },
      { id: 'fg_gh4', x: 920, y: 570, item: 'moonpetal', label: 'Sunlit Moonpetal' }
    ],
    landmarks: [
      { id: 'lm_gh_fountain', x: 672, y: 415, r: 120, label: 'Sunlit Conservatory Fountain', action: 'Examine', type: 'lore', text: 'Sunbeams pour straight through the shattered glass roof onto mossy stone lilies.' }
    ],
    animals: [
      { id: 'an_gh_duck1', type: 'duck', name: 'Dewdrop', x: 515, y: 430, pettable: true, route: [[485, 420], [545, 470]] }
    ],
    lights: [{ x: 672, y: 410, r: 175, color: 'rgba(255,245,190,0.38)', always: true }]
  };

  window.LARKFEN_WORLD = { SEASONS, ECHO_MEMORIES, REGIONS };
})();
