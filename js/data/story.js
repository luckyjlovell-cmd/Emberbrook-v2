// Emberbrook: The Quiet Tide v1.0 — 6-Chapter Story, 8 Tide-Chime Sequences, 4 Puzzles, 5 Discoveries & Multi-Ending Finale
(function () {
  const OPENING_SEQUENCE = [
    {
      backdrop: 'belfry',
      eyebrow: 'Prologue · Leaving Saltmarch',
      title: 'The Deed in the Rain',
      accent: '#7ec9c7',
      text: name => `After five noisy years in the port city of Saltmarch, ${name} receives a wax-sealed envelope from Great-Aunt Maren: the deed to her timber cottage in Emberbrook Valley, along with a single brass Surveyor’s Lamp.`
    },
    {
      backdrop: 'woods',
      eyebrow: 'Prologue · The Coastal Road',
      title: 'A Valley Wrapped in Quiet',
      accent: '#f2c46d',
      text: name => `The coastal road winds down through pines and apple hills into a peaceful seaside valley. For three winters, Emberbrook’s ancient Tide-Chimes have gone silent, keeping the bay fog thick and the mainland ferry away—yet the townsfolk still keep their hearths warm.`
    },
    {
      backdrop: 'home',
      eyebrow: 'Chapter 1 · Morning in Emberbrook',
      title: 'First Morning at the Cottage',
      accent: '#e8b65c',
      text: name => `Morning sunlight spills across your new wooden floor. There’s no rush here: stretch your legs, tend the indoor herb planters, step outside to meet Clara and Toby, or cast a line off the brook pier. Welcome home, ${name}.`
    }
  ];

  const CHAPTER_ACTS = [
    { act: 1, title: 'Chapter 1 — Morning in Emberbrook', summary: 'Settle into Emberbrook Cottage, meet Clara and Toby, and try two cozy Day-1 activities before the valley roads open.' },
    { act: 2, title: 'Chapter 2 — Roots & Cider', summary: 'Explore Briarwood Orchard, help Gideon repair his Cider Press, settle the Trade Ledger Dispute, and awaken your first Tide-Chimes.' },
    { act: 3, title: 'Chapter 3 — The Whispering Canopy', summary: 'Venture into Mossveil Woods, assist Sylvie with bioluminescent spores, and recover the Starstone Key.' },
    { act: 4, title: 'Chapter 4 — Beneath the Moss', summary: 'Unseal the Tide-Walker Sanctuary, decode the Ancient Tide-Tablet, align the Harmonic Prism, and enter the Astral Vault.' },
    { act: 5, title: 'Chapter 5 — The Surveyor on the Cliffs', summary: 'Climb to Saltcrest Point, meet Captain Vance, investigate Dr. Dorian’s survey log, and resolve his dampener array.' },
    { act: 6, title: 'Chapter 6 — The Quiet Tide', summary: 'Awaken the Emberbrook Well-Spring, clear the fog from Saltcrest Bay, and welcome the mainland ferry home.' }
  ];

  function computeCurrentAct(st) {
    if (!st) return 1;
    const wf = st.worldFlags || {};
    const dec = st.story?.decisions || {};
    const chimes = (st.echoes || []).length;
    if (wf.wellAwakened || (wf.dorianOutcome && chimes >= 4)) return 6;
    if (wf.dorianOutcome || wf.dorianNotesFound || dec.vaultInscription || chimes >= 5) return 5;
    if (wf.ruinVaultOpen || wf.ruinChamberOpen || (st.discoveredRegions || []).includes('ruin_chamber') || chimes >= 3) return 4;
    if ((st.discoveredRegions || []).includes('woods') || wf.ciderPressFixed || chimes >= 2) return 3;
    if (wf.chapter1Settled || wf.crossingChimeLit || chimes >= 1) return 2;
    return 1;
  }

  const ECHO_SEQUENCES = {
    echo_bridge: {
      id: 'echo_bridge', backdrop: 'village', villager: 'Clara', era: 'Founding Summer · 98 Years Ago',
      title: 'Chime of the South Crossing',
      beats: [
        { speaker: 'Bridgewright', mood: 'warm', line: '“Hang the bronze chime right under the cedar rail. When spring runoff rises, its hum tells every traveler the planks are dry.”' },
        { speaker: 'Young Fisher', mood: 'grateful', line: '“And when the sea fog rolls up the creek, we’ll follow the chime straight back to the square.”' }
      ],
      clue: 'Reveals how Emberbrook’s bridges were tuned as acoustic beacons.',
      choices: [
        { label: '“They designed the whole valley to guide people home safely.”', stat: 'compassion', note: 'Aunt Maren’s lamp warms steadily in your hand.' },
        { label: '“Clever coastal engineering—sound carries farther than light in fog.”', stat: 'pragmatism', note: 'You note the bronze tuning frequency in your journal.' }
      ]
    },
    echo_hay: {
      id: 'echo_hay', backdrop: 'village', villager: 'Gideon', era: 'Third Harvest Fair',
      title: 'Chime of the Brookside Square',
      beats: [
        { speaker: 'Town Baker', mood: 'cheerful', line: '“Ring the market chime twice! The Briarwood apple wagons are coming down the ridge—every hearth is baking tonight!”' },
        { speaker: 'Orchard Hand', mood: 'moved', line: '“Half the town came up to help us beat the early frost. Next autumn’s cider is on the orchard!”' }
      ],
      clue: 'Recalls the close bond between Emberbrook Square and Briarwood Orchard.',
      choices: [
        { label: '“Good neighbors are worth more than any ferry shipment.”', stat: 'generosity', note: 'A warm chord echoes across the cobblestones.' },
        { label: '“Sounds like a promise worth checking in Gideon’s barn ledger.”', stat: 'honesty', note: 'You make a note to visit Briarwood Orchard.' }
      ]
    },
    echo_windmill: {
      id: 'echo_windmill', backdrop: 'orchard', villager: 'Gideon', era: 'The Autumn Gale',
      title: 'Chime of the Mill Sails',
      beats: [
        { speaker: 'Millwright', mood: 'determined', line: '“Tie the brake-spar with braided cider twine! If we keep the sails steady till the squall passes, the whole harvest survives!”' },
        { speaker: 'Orchard Elder', mood: 'proud', line: '“Listen—the ridge chime is answering the wind! Hold fast, and the mill stands another fifty years!”' }
      ],
      clue: 'Records how Briarwood’s windmill vane harmonized with the coastal winds.',
      choices: [
        { label: '“Standing firm in the storm saved the whole orchard.”', stat: 'courage', note: 'A brisk breeze rattles the wooden sails overhead.' },
        { label: '“Using the windmill itself as a wind-harp—brilliant.”', stat: 'wit', note: 'You sketch the vane’s acoustic louvers.' }
      ]
    },
    echo_gate: {
      id: 'echo_gate', backdrop: 'orchard', villager: 'Gideon', era: 'Forty Years Ago',
      title: 'Chime of the Blossom Co-op',
      beats: [
        { speaker: 'Orchard Founder', mood: 'calm', line: '“Set both ledgers under the cherry tree. We’ve wasted three harvests arguing over who pays for the road bridge.”' },
        { speaker: 'Town Steward', mood: 'hopeful', line: '“Then let’s sign one shared Co-op Charter—open roads, fair shares, and a chime to mark the truce.”' }
      ],
      clue: 'Explains the original Briarwood Co-op agreement.',
      choices: [
        { label: '“Shared roots always outlast fences.”', stat: 'diplomacy', note: 'This memory will help Gideon settle the ledger dispute.' },
        { label: '“They chose community over pride.”', stat: 'compassion', note: 'Pink petals drift past your lamp.' }
      ]
    },
    echo_ruin: {
      id: 'echo_ruin', backdrop: 'woods', villager: 'Sylvie', era: 'Before the Harbor',
      title: 'Chime of the Mossy Arch',
      beats: [
        { speaker: 'Tide-Walker', mood: 'serene', line: '“The underground spring breathes with the moon. When all eight valley chimes answer in balance, the coastal fog parts like silk.”' },
        { speaker: 'Apprentice', mood: 'curious', line: '“What if someone tries to silence the spring out of fear?”' },
        { speaker: 'Tide-Walker', mood: 'solemn', line: '“Then the harbor sleeps in mist until a gentle hand restores the chord.”' }
      ],
      clue: 'Confirms the Starstone Key opens the Tide-Walker Sanctuary.',
      choices: [
        { label: '“That’s the exact opposite of what Saltmarch’s surveyor believes.”', stat: 'honesty', note: 'Your brass lamp glows cool sea-cyan.' },
        { label: '“A natural harmonic pressure valve—not a flood hazard at all.”', stat: 'wit', note: 'Sylvie’s spore readings make sudden sense.' }
      ]
    },
    echo_pier: {
      id: 'echo_pier', backdrop: 'woods', villager: 'Captain Vance', era: 'Twenty Winters Ago',
      title: 'Chime of the Lantern Pier',
      beats: [
        { speaker: 'Young Angler', mood: 'awed', line: '“Captain! Something huge just glided under my float—its fins lit up like glowing sea-glass!”' },
        { speaker: 'Captain Vance', mood: 'hushed', line: '“Easy on the reel, kid. That’s the Tide-Singer Leviathan. Only rises when dusk or rain softens the pond.”' }
      ],
      clue: 'First sighting of the legendary Tide-Singer Leviathan.',
      choices: [
        { label: '“One rainy dusk, I’m going to reel in that Leviathan.”', stat: 'courage', note: 'A deep golden ripple widens under the lily pads.' },
        { label: '“Even the pond’s oldest creature waits for the quiet tide.”', stat: 'compassion', note: 'The pier water reflects your lamp warmly.' }
      ]
    },
    echo_shrine: {
      id: 'echo_shrine', backdrop: 'belfry', villager: 'Captain Vance', era: 'The Golden Ferry Years',
      title: 'Chime of Saltcrest Circle',
      beats: [
        { speaker: 'Harbormaster', mood: 'peaceful', line: '“Ring the cliffside stone circle as the afternoon ferry rounds the headland. The echo carries right down into Emberbrook Well.”' },
        { speaker: 'Lighthouse Mate', mood: 'warm', line: '“Every captain on the coast knows that note—it means calm water and a hot supper ashore.”' }
      ],
      clue: 'Connects Saltcrest Point’s stone circle directly to Emberbrook’s Well-Spring.',
      choices: [
        { label: '“Every part of this valley sings to the others.”', stat: 'diplomacy', note: 'A clear bronze note drifts across the cliffs.' },
        { label: '“Direct acoustic coupling between cliff and well—no wonder dampeners choked the whole bay.”', stat: 'pragmatism', note: 'You map the harmonic circuit in your notebook.' }
      ]
    },
    echo_light: {
      id: 'echo_light', backdrop: 'belfry', villager: 'Captain Vance', era: 'The Night of the Fog-Squall',
      title: 'Chime of the Deep Pier',
      beats: [
        { speaker: 'Lighthouse Keeper', mood: 'resolved', line: '“Oil’s low and two fishing skiffs are still outside the headland! Set the Amber Sunstone into the Fresnel cradle!”' },
        { speaker: 'Pier Watch', mood: 'relieved', line: '“There it is! A golden beam straight through the mist—the boats are turning home!”' }
      ],
      clue: 'Reveals why Saltcrest Lighthouse answers whenever the Well-Spring awakens.',
      choices: [
        { label: '“They gave their rarest keepsake to bring strangers home.”', stat: 'generosity', note: 'Your Surveyor’s Lamp gleams like a miniature lighthouse.' },
        { label: '“Once we clear the fog, that ferry horn will echo again.”', stat: 'courage', note: 'Far across Saltcrest Bay, the clouds thin slightly.' }
      ]
    }
  };

  const PUZZLES = {
    hearthstone_lanterns: {
      id: 'hearthstone_lanterns',
      title: 'Guild Hall Sconce Sequence',
      location: 'Hearthstone Guild Hall',
      intro: 'Three brass wall sconces flank the stone hearth: **Dawn Amber**, **Dusk Rose**, and **Starlight Blue**. An inscription beneath the mantel reads: *“First the morning road, then the evening table, last the harbor watch.”*',
      options: [
        { id: 'dawn', label: '🌅 Dawn Amber Sconce' },
        { id: 'dusk', label: '🌇 Dusk Rose Sconce' },
        { id: 'star', label: '✨ Starlight Blue Sconce' }
      ],
      solution: ['dawn', 'dusk', 'star'],
      hint: 'Follow the rhythm of a coastal day: Morning (Dawn Amber) → Evening (Dusk Rose) → Night Watch (Starlight Blue).',
      rewardText: 'A hidden mantel latch clicks open! You recover Aunt Maren’s Guild Note and a Tidal Quartz Shard, and the Guild Hall sconces glow warmly forever.'
    },
    ruin_inscription: {
      id: 'ruin_inscription',
      title: 'Ancient Tide-Tablet Inscription',
      location: 'Tide-Walker Sanctuary',
      intro: 'Three weathered quartz tablets sit beside the mossy mural. Sylvie’s cottage notes translate them: *“The spring rises (1), the chimes balance (2), and the harbor clears (3).”* Select the three glyphs in order:',
      options: [
        { id: 'spring', label: '💧 Glyph of the Spring (What Rises)' },
        { id: 'chime',  label: '🔔 Glyph of the Chime (What Balances)' },
        { id: 'harbor', label: '⛵ Glyph of the Harbor (What Clears)' }
      ],
      solution: ['spring', 'chime', 'harbor'],
      hint: 'Match Sylvie’s translation line by line: Spring (1) → Chime (2) → Harbor (3).',
      rewardText: 'The quartz tablets hum in chord! The ancient inscription illuminates: “Balance calms the tide; silence traps the mist.” The Harmonic Prism Pedestal unlocks!'
    },
    ruin_prism: {
      id: 'ruin_prism',
      title: 'Harmonic Prism Alignment',
      location: 'Tide-Walker Sanctuary',
      intro: 'Three rotating quartz mirrors surround the Harmonic Pedestal. Aim the beam from the **North Skylight** → **Center Pedestal** → **Astral Vault Seal** to open the inner chamber.',
      dials: [
        { name: 'West Mirror', target: 'North', choices: ['East', 'North', 'South'] },
        { name: 'Center Prism', target: 'Center', choices: ['West', 'Center', 'East'] },
        { name: 'East Mirror', target: 'Altar', choices: ['Door', 'Floor', 'Altar'] }
      ],
      hint: 'Set West Mirror to North, Center Prism to Center, and East Mirror to Altar.',
      rewardText: 'A beam of sea-gold light strikes the northern archway! Mossy stone slides aside, revealing the hidden Astral Vault!'
    },
    hidden_key_trail: {
      id: 'hidden_key_trail',
      title: 'Captain Vance’s Key Riddle',
      location: 'Saltcrest Point',
      intro: 'Captain Vance’s brass plaque hides a clue to his spare Lighthouse Key: *“Stand by the wind-chimes, salute the deep pier, and look where the upper garden stones catch the first morning sun.”* Where is the key hidden?',
      choices: [
        { id: 'wrong1', label: 'Tucked under the Tackle Table nets', correct: false },
        { id: 'right', label: 'Resting on the sunlit Upper East Garden Terrace above the Lighthouse', correct: true },
        { id: 'wrong2', label: 'Wedged beside the Waterfall Cove rocks', correct: false }
      ],
      hint: 'Look for “where the upper garden stones catch the first morning sun” — the east terrace above the lighthouse!',
      rewardText: 'Spot on! The iron chest on the Upper East Garden Terrace holds the Brass Lighthouse Key (+1 Honesty & +35 XP)!'
    }
  };

  const DISCOVERIES = {
    disc_maren_letter: {
      id: 'disc_maren_letter', region: 'hearthstone_hall', location: 'Hearthstone Guild Hall', author: 'Great-Aunt Maren · Former Town Surveyor',
      title: 'Aunt Maren’s Guild Note',
      text: '“Clara — My knees say it’s time to retire inland, so I’ve left the cottage to my favorite relative. Don’t rush them with town troubles on Day One. Let them fish the brook and settle in. When they’re ready, my brass lamp will lead them straight to why the Tide-Chimes went quiet. — Maren”'
    },
    disc_orchard_ledger: {
      id: 'disc_orchard_ledger', region: 'cider_barn', location: 'Gideon’s Cider Barn', author: 'Old Briarwood Co-op Ledger',
      title: 'The Briarwood Co-op Margin Note',
      text: '“Gideon, remember why our grandparents planted the cherry border without a tollgate. The orchard thrives when Emberbrook thrives. Keep the press oiled, share the harvest charter, and don’t let outside speculators divide the valley.”'
    },
    disc_sylvie_spores: {
      id: 'disc_sylvie_spores', region: 'herbalist_cottage', location: 'Sylvie’s Apothecary', author: 'Sylvie · Valley Botanist',
      title: 'Sylvie’s Bioluminescent Field Notes',
      text: '“Botanical Log #42: Glowcap spores only dim when exposed to high-frequency dampener quartz. Someone from Saltmarch has been planting acoustic pins along the brook. Ruin Sanctuary notes: Spring → Chime → Harbor; mirrors North → Center → Altar.”'
    },
    disc_vance_log: {
      id: 'disc_vance_log', region: 'lighthouse_room', location: 'Saltcrest Lighthouse Study', author: 'Captain Vance · Retired Harbormaster',
      title: 'Captain Vance’s Last Ferry Chart',
      text: '“Bearing 042° across Saltcrest Bay: Mainland Ferry Lane. The last steam-ferry sounded its horn three winters ago—the very week that Royal Hydrographer Dr. Dorian arrived with crates of brass survey pins. Still polishing the Fresnel lens every dusk for the day the fog lifts.”'
    },
    disc_dorian_equation: {
      id: 'disc_dorian_equation', region: 'ruin_vault', location: 'Astral Vault', author: 'Tide-Walker Harmonic Stele',
      title: 'The Harmonic Tide Proof',
      text: '“Carved into the Astral Vault’s stone compass: ‘The coastal spring does not surge—it breathes. Eight resonant chimes vent tidal pressure safely into open air, dispersing harbor fog. Blocking the chimes traps the mist and chokes the bay.’ Someone misread the ancient tide tables…”'
    }
  };

  function getWellFinaleBeats(st) {
    const name = st.player?.name || 'Cael';
    const fullEight = (st.echoes || []).length >= 12;
    const dOut = st.worldFlags?.dorianOutcome || 'diplomatic';
    const dorianLine = dOut === 'diplomatic'
      ? 'Up on Saltcrest Point, Dr. Dorian lowers his brass spyglass with a relieved smile—already sketching plans to help Emberbrook maintain its chimes.'
      : dOut === 'compromise'
      ? 'At the Guild Hall steps, Dr. Dorian and Clara sign the Joint Tide-Monitoring Accord—bringing Saltmarch funding while keeping Emberbrook independent.'
      : dOut === 'deceptive'
      ? 'Out on the ridge road, Dr. Dorian’s swapped quartz rig blinks harmlessly as Emberbrook’s true Tide-Chimes ring clear across the valley.'
      : 'Across the cliffs, the lingering chord of your Tide-Chime Duel answers in triumph—shattering the last trace of dampener static.';
    return [
      {
        backdrop: 'village',
        eyebrow: 'Chapter 6 · The Quiet Tide',
        title: 'The Well-Spring Answers',
        text: `${name} lowers Aunt Maren’s brass Surveyor Lamp to the rim of Emberbrook Well. A deep, warm bronze chord rises from the spring—rippling outward across every bridge, orchard terrace, and woodland glade.`
      },
      {
        backdrop: 'woods',
        eyebrow: fullEight ? 'Complete Harmony · All 12 Tide-Chimes' : 'Awakened Valley',
        title: 'The Fog Rolls Off the Bay',
        text: `One by one, the valley’s Tide-Chimes answer in chorus. ${fullEight ? 'All eight chimes sing in flawless harmony, turning the brook water clear as sea-glass.' : 'The valley’s rhythm is restored, and any remaining chimes still await whenever you wish to wander.'} ${dorianLine}`
      },
      {
        backdrop: 'belfry',
        eyebrow: 'Emberbrook: The Quiet Tide · Finale',
        title: 'The Mainland Ferry Returns',
        text: `Atop Saltcrest Point, Captain Vance’s lighthouse beam sweeps cleanly through clear blue air—and far across the bay, a deep, joyful ferry horn echoes home. Captain Vance presents ${name} with the Harbor Master’s Compass. Emberbrook is wide open for cozy freeplay—fish, craft, complete daily bounties, and enjoy your valley home!`
      }
    ];
  }

  const OVERHEARD_LINES = {
    clara:  ['“Doesn’t the morning air feel lighter today?”', '“Aunt Maren knew you’d love it here.”'],
    toby:   ['“Bet Marmalade beats me to the South Bridge!”', '“Check the Notice Board—new jobs every morning!”'],
    gideon: ['“Briarwood apples are sweetest right after spring rain.”', '“Good bees know when a valley’s at peace.”'],
    sylvie: ['“Listen to the glowcaps humming near the moss…”', '“Every leaf remembers the tide.”'],
    vance:  ['“Fair winds off Saltcrest Bay today.”', '“Cast at dusk if you want the big ones!”'],
    dorian: ['“Fascinating acoustic stability… my model missed a sign.”', '“Perhaps this valley knew what it was doing all along.”']
  };

  const TUTORIAL_TIPS = [
    { id: 'move', text: 'Use WASD / Arrows, tap-to-walk, or the mobile joystick to explore Emberbrook.' },
    { id: 'interact', text: 'Press E / Space or tap the golden Act button to talk, fish, garden, or inspect.' },
    { id: 'journal', text: 'Open the ☰ Menu anytime for Quests, Fast Travel Map, Perks, Crafting, and Saves.' }
  ];

  window.LARKFEN_STORY = {
    OPENING_SEQUENCE,
    CHAPTER_ACTS,
    computeCurrentAct,
    ECHO_SEQUENCES,
    PUZZLES,
    DISCOVERIES,
    getWellFinaleBeats,
    OVERHEARD_LINES,
    TUTORIAL_TIPS
  };
})();


