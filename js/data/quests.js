// Emberbrook: The Quiet Tide v1.0 — 6-Chapter Quests, Character Arcs, Daily Rotating Bounties & Achievements
(function () {
  const QUESTS = {
    // ====== 6-CHAPTER MAIN STORYLINE ======
    ch1_morning: {
      id: 'ch1_morning', type: 'main', act: 1, title: 'Ch. 1: Morning in Emberbrook',
      giver: 'Clara', locationHint: 'Emberbrook Cottage → Emberbrook Square',
      desc: 'Take your time settling into your new valley home. Step outside to meet Clara by the well, then enjoy any 2 cozy Day-1 activities (meet Toby, plant herb seeds in your cottage, fish off the Brook Pier, or forage a wildflower) before the outer valley roads open.',
      rewardCoins: 35, rewardXp: 40,
      getStatus(st) {
        if (st.worldFlags.chapter1Settled) return 'Settled into Emberbrook! Briarwood Orchard & Mossveil Woods are now open!';
        const metClara = (st.npcs.clara?.talked || 0) > 0;
        const done = [st.worldFlags.day1Planted, st.worldFlags.day1Fished, st.worldFlags.day1Foraged, st.worldFlags.day1MetToby].filter(Boolean).length;
        if (!metClara) return 'Step outside Emberbrook Cottage and speak with Clara beside the well.';
        if (done < 2) return `Try cozy Day-1 activities (${done}/2): meet Toby, plant seeds, fish the pier, or forage.`;
        return 'Return to Clara by the well to open the valley roads!';
      }
    },
    main_chimes: {
      id: 'main_chimes', type: 'main', act: 2, title: 'The Quiet Tide (8 Tide-Chimes)',
      giver: 'Clara', locationHint: 'All 4 Regions → Emberbrook Well-Spring',
      desc: 'Awaken the silent Tide-Chimes across Emberbrook Square, Briarwood Orchard, Mossveil Woods, and Saltcrest Point, resolve Dr. Dorian’s dampener array, and restore the Well-Spring.',
      rewardCoins: 110, rewardXp: 90,
      getStatus(st) {
        if (st.worldFlags.wellAwakened) return 'Emberbrook Well-Spring awakened — the mainland ferry has returned!';
        if (st.echoes.length >= 4 && st.worldFlags.dorianOutcome) {
          return st.echoes.length >= 8
            ? 'All 8 Tide-Chimes singing & Dorian resolved! Awaken the Well-Spring in Emberbrook Square.'
            : `${st.echoes.length}/8 Tide-Chimes singing & Dorian resolved! Awaken the Well-Spring now, or find all 8 for Complete Harmony.`;
        }
        if (st.echoes.length >= 4 && !st.worldFlags.dorianOutcome) {
          return `${st.echoes.length}/8 Tide-Chimes singing! Resolve Dr. Dorian’s dampeners on Saltcrest Point.`;
        }
        return `Awaken Tide-Chimes across the valley (${st.echoes.length}/8; at least 4 needed for the Well-Spring).`;
      }
    },
    ch3_canopy: {
      id: 'ch3_canopy', type: 'main', act: 4, title: 'Ch. 4: Beneath the Moss',
      giver: 'Sylvie', locationHint: 'Mossveil Woods → Tide-Walker Sanctuary → Astral Vault',
      desc: 'Enter the Tide-Walker Sanctuary with the Starstone Key, decode the Ancient Tide-Tablet, align the Harmonic Prism, and commune with the Sunken Compass Altar in the Astral Vault.',
      rewardCoins: 65, rewardXp: 65,
      getStatus(st) {
        if (st.story?.decisions?.vaultInscription) return 'Communed with the Astral Vault — the truth of the Quiet Tide revealed!';
        if (st.worldFlags.ruinVaultOpen) return 'Enter the newly unsealed Astral Vault and inspect the Sunken Compass Altar.';
        if (st.worldFlags.ruinInscriptionSolved) return 'Align the Harmonic Prism Pedestal inside the Tide-Walker Sanctuary.';
        if (st.discoveredRegions.includes('ruin_chamber')) return 'Decode the West Tide-Tablet inside the Tide-Walker Sanctuary.';
        return 'Find the Starstone Key chest in Mossveil Woods and enter the Ruin Archway.';
      }
    },
    main_dorian: {
      id: 'main_dorian', type: 'main', act: 5, title: 'Ch. 5: The Surveyor on the Cliffs',
      giver: 'Dr. Dorian', locationHint: 'Mossveil Woods (Survey Case) → Saltcrest Point (Dr. Dorian)',
      desc: 'Inspect Dr. Dorian’s dropped Survey Case in Mossveil Woods (optional evidence), then confront Dr. Dorian on Saltcrest Point. Resolve the standoff via Persuasion, Joint Charter, Outsmarting, or a Tide-Chime Duel.',
      rewardCoins: 70, rewardXp: 70,
      getStatus(st) {
        if (st.worldFlags.dorianOutcome) return `Resolved with Dr. Dorian (${st.worldFlags.dorianOutcome}).`;
        if (st.worldFlags.dorianNotesFound) return 'You found Dr. Dorian’s Survey Log! Confront him on Saltcrest Point.';
        return 'Find Dr. Dorian’s Survey Case in Mossveil Woods or meet him on Saltcrest Point.';
      }
    },
    ch6_tide: {
      id: 'ch6_tide', type: 'main', act: 6, title: 'Ch. 6: The Quiet Tide',
      giver: 'Clara', locationHint: 'Emberbrook Square · Central Well-Spring',
      desc: 'With Dr. Dorian’s dampener resolved and the valley’s Tide-Chimes singing, return to Emberbrook Well-Spring to clear the harbor fog.',
      rewardCoins: 100, rewardXp: 100,
      getStatus(st) {
        if (st.worldFlags.wellAwakened) return 'Harbor Master’s Compass earned — Emberbrook shines clear and bright!';
        return 'Step up to the Well-Spring in Emberbrook Square to awaken the Quiet Tide.';
      }
    },

    // ====== 6 PERSONAL CHARACTER ARCS ======
    char_clara_guild: {
      id: 'char_clara_guild', type: 'character', act: 2, title: 'Clara: Embers of the Guild Hall',
      giver: 'Clara', locationHint: 'Emberbrook Square → Hearthstone Guild Hall',
      desc: 'Enter Hearthstone Guild Hall, solve the Brass Sconce Sequence, and bring Clara the Harbor Bell Token or Aunt Maren’s Guild Note.',
      rewardCoins: 45, rewardXp: 40,
      getStatus(st) {
        if (st.worldFlags.hearthSconcesLit && st.worldFlags.villageMemoryUnlocked) return 'Hearthstone Guild Hall’s sconces burn bright and Clara’s archive is restored!';
        if (st.worldFlags.hearthSconcesLit) return 'Sconces lit! Return to Clara in Emberbrook Square.';
        return 'Enter Hearthstone Guild Hall in northeast Emberbrook Square and light the three brass sconces in order.';
      }
    },
    side_toby_cat: {
      id: 'side_toby_cat', type: 'character', act: 2, title: 'Toby: Whistle for Marmalade',
      giver: 'Toby', locationHint: 'Mossveil Woods → Emberbrook Square (Toby)',
      desc: 'Toby’s favorite stray ginger cat, Marmalade, trusts the carved Cedar Whistle lost in Mossveil Woods. Find it and bring it to Toby.',
      rewardCoins: 30, rewardXp: 30,
      getStatus(st) {
        return st.worldFlags.catAdopted ? 'Marmalade is now your loyal companion!' : 'Find the Cedar Whistle chest in southeast Mossveil Woods and show Toby.';
      }
    },
    char_toby_atlas: {
      id: 'char_toby_atlas', type: 'character', act: 2, title: 'Toby: The Courier’s Valley Atlas',
      giver: 'Toby', locationHint: 'All 4 Exterior Regions → Emberbrook Square (Toby)',
      desc: 'Toby wants to map every shortcut in the valley. Explore all 4 exterior regions and open at least 4 keepsake chests, then report back to Toby.',
      rewardCoins: 45, rewardXp: 40,
      getStatus(st) {
        const regCount = ['village','orchard','woods','belfry'].filter(r => st.discoveredRegions.includes(r)).length;
        if (st.quests.completed.includes('char_toby_atlas')) return 'Toby finished his Valley Courier Atlas!';
        return `Explore regions (${regCount}/4) & open keepsake chests (${Math.min(st.chests.length, 4)}/4), then tell Toby.`;
      }
    },
    side_cider: {
      id: 'side_cider', type: 'character', act: 2, title: 'Gideon: The Briarwood Ledger',
      giver: 'Gideon', locationHint: 'Briarwood Orchard → Gideon’s Cider Barn',
      desc: 'Find the Heirloom Cider Formula in Briarwood Orchard, read the Co-op ledger inside Gideon’s Cider Barn, and help Gideon settle the Trade Ledger Dispute.',
      rewardCoins: 45, rewardXp: 40,
      getStatus(st) {
        if (st.story?.decisions?.orchardLedger) return `Briarwood Ledger resolved (${st.story.decisions.orchardLedger}) & Spiced Cider unlocked!`;
        if (st.unlockedRecipes.includes('spiced_cider')) return 'Spiced Cider unlocked! Speak with Gideon about the Trade Ledger.';
        return 'Find the Heirloom Cider Formula on Windmill Terrace and speak with Gideon.';
      }
    },
    char_gideon_press: {
      id: 'char_gideon_press', type: 'character', act: 2, title: 'Gideon: Gears of the Cider Press',
      giver: 'Gideon', locationHint: 'Gideon’s Cider Barn · Center Press',
      desc: 'Gideon’s heirloom Cider Press has a cracked drive-gear. Get the Brass Drive-Gear from Gideon and repair the press inside his barn.',
      rewardCoins: 45, rewardXp: 40,
      getStatus(st) {
        return st.worldFlags.ciderPressFixed
          ? 'The Heirloom Cider Press is humming again — Gideon’s stand stocks fresh Spiced Cider!'
          : 'Speak with Gideon for the spare Brass Drive-Gear, then repair the press inside his Cider Barn.';
      }
    },
    side_ruin_seal: {
      id: 'side_ruin_seal', type: 'character', act: 3, title: 'Sylvie: The Tide-Walker Archway',
      giver: 'Sylvie', locationHint: 'Mossveil Woods · Ruin Archway',
      desc: 'Use the Starstone Key to unlock and explore the Tide-Walker Sanctuary in northeast Mossveil Woods.',
      rewardCoins: 45, rewardXp: 40,
      getStatus(st) {
        return st.discoveredRegions.includes('ruin_chamber')
          ? 'Explored the Tide-Walker Sanctuary!'
          : 'Find the Starstone Key chest in Mossveil Woods and enter the Ruin Archway.';
      }
    },
    char_sylvie_moonpetal: {
      id: 'char_sylvie_moonpetal', type: 'character', act: 3, title: 'Sylvie: Moonpetals & Spores',
      giver: 'Sylvie', locationHint: 'Mossveil Woods (Pond) → Sylvie',
      desc: 'Sylvie noticed the forest glowcaps dimming near dampener pins. Gather a Silver Moonpetal beside Lantern Pond and bring it to Sylvie.',
      rewardCoins: 50, rewardXp: 45,
      getStatus(st) {
        if (st.quests.completed.includes('char_sylvie_moonpetal')) return 'Sylvie brewed her Clarifying Tonic and shared her ruin translation!';
        return 'Forage a Silver Moonpetal near Lantern Pond in Mossveil Woods and bring it to Sylvie.';
      }
    },
    side_belfry_study: {
      id: 'side_belfry_study', type: 'character', act: 4, title: 'Vance: The Lighthouse Study',
      giver: 'Captain Vance', locationHint: 'Saltcrest Point · Chime-Stone → Lighthouse Study',
      desc: 'Solve Captain Vance’s key riddle on Saltcrest Point, grab his spare Brass Lighthouse Key on the Upper East Terrace, and enter the Lighthouse Study.',
      rewardCoins: 50, rewardXp: 45,
      getStatus(st) {
        return st.discoveredRegions.includes('lighthouse_room')
          ? 'Unlocked Saltcrest Lighthouse Study!'
          : 'Inspect the Chime-Stone Marker on Saltcrest Point, find the Brass Lighthouse Key, and enter the Lighthouse.';
      }
    },
    side_angler: {
      id: 'side_angler', type: 'character', act: 2, title: 'Vance: Waters of the Leviathan',
      giver: 'Captain Vance', locationHint: 'All 4 Fishing Piers → Captain Vance',
      desc: 'Prove your angler’s eye to Captain Vance by logging at least 6 unique fish species across Emberbrook’s four waterways.',
      rewardCoins: 65, rewardXp: 55,
      getStatus(st) {
        const n = Object.keys(st.fishing?.records || {}).length;
        return n >= 6 ? `Logged ${n}/14 species — Captain Vance salutes you!` : `Catch unique fish species across Emberbrook (${n}/6).`;
      }
    },

    // ====== EXPLORATION & MYSTERY SIDE QUESTS ======
    side_discoveries: {
      id: 'side_discoveries', type: 'hidden', act: 2, title: 'Chronicles of Emberbrook',
      giver: 'Aunt Maren’s Deed', locationHint: '5 Interiors across Emberbrook',
      desc: 'Recover all 5 hidden historical letters and charts tucked inside the Guild Hall, Cider Barn, Apothecary, Lighthouse Study, and Astral Vault.',
      rewardCoins: 80, rewardXp: 65,
      getStatus(st) {
        const n = (st.story?.discoveries || []).length;
        return n >= 5 ? 'All 5 historical documents archived in your Journal!' : `Hidden documents found (${n}/5).`;
      }
    },
    side_dorian_truth: {
      id: 'side_dorian_truth', type: 'hidden', act: 5, title: 'The Sign Error in Saltmarch',
      giver: 'Dr. Dorian’s Survey Case', locationHint: 'Mossveil Woods & Astral Vault',
      desc: 'Piece together why Dr. Dorian installed dampeners by inspecting his dropped Survey Case in Mossveil Woods and the Harmonic Proof in the Astral Vault.',
      rewardCoins: 50, rewardXp: 50,
      getStatus(st) {
        const hasCase = !!st.worldFlags.dorianNotesFound;
        const hasProof = (st.story?.discoveries || []).includes('disc_dorian_equation');
        if (hasCase && hasProof) return 'You found both pieces of proof — Dorian’s math can be overturned peacefully!';
        return `Clues found: Survey Case (${hasCase ? '✓' : '—'}), Astral Vault Proof (${hasProof ? '✓' : '—'}).`;
      }
    },
    side_relic_hunter: {
      id: 'side_relic_hunter', type: 'side', act: 3, title: 'Keepsakes of the Four Trails',
      giver: 'Notice Board', locationHint: 'All 4 Exterior Regions',
      desc: 'Track down all 8 keepsake chests hidden across Emberbrook Square, Briarwood Orchard, Mossveil Woods, and Saltcrest Point.',
      rewardCoins: 75, rewardXp: 60,
      getStatus(st) {
        const n = st.chests.length;
        return n >= 8 ? 'All 8 valley keepsake chests recovered!' : `Keepsake chests opened (${n}/8).`;
      }
    }
  };

  // ====== DAILY ROTATING NOTICE BOARD BOUNTY POOL (3 FRESH EVERY MORNING!) ======
  const DAILY_BOUNTY_POOL = [
    { id: 'b_sunberry', title: 'Fresh Sunberries for Guild Tea', requester: 'Clara', npcId: 'clara', needItem: 'sunberry', needQty: 2, rewardCoins: 32, rewardXp: 25, desc: 'Bring 2 Sunberry Sprigs for afternoon tea at the Guild Hall.' },
    { id: 'b_fish',     title: 'Fresh Catch for Harbor Chowder', requester: 'Toby', npcId: 'toby', needCategory: 'fish', needQty: 2, rewardCoins: 40, rewardXp: 30, desc: 'Deliver any 2 freshly caught fish to the market stall.' },
    { id: 'b_apple',    title: 'Crisp Briarwood Apples', requester: 'Gideon', npcId: 'gideon', needItem: 'honeycrisp', needQty: 2, rewardCoins: 34, rewardXp: 25, desc: 'Gather 2 Briarwood Apples for a fresh press batch.' },
    { id: 'b_glowcap',  title: 'Luminous Caps for Tonics', requester: 'Sylvie', npcId: 'sylvie', needItem: 'glowcap', needQty: 2, rewardCoins: 46, rewardXp: 32, desc: 'Collect 2 Glowcap Mushrooms from Mossveil Woods.' },
    { id: 'b_lavender', title: 'Saltcrest Lavender Bundle', requester: 'Sylvie', npcId: 'sylvie', needItem: 'ridge_lavender', needQty: 2, rewardCoins: 48, rewardXp: 35, desc: 'Gather 2 sprigs of Saltcrest Lavender from the cliffs.' },
    { id: 'b_clover',   title: 'Lucky Meadow Clovers', requester: 'Toby', npcId: 'toby', needItem: 'clover_blossom', needQty: 2, rewardCoins: 28, rewardXp: 22, desc: 'Pick 2 Clover Blossoms from Emberbrook Square.' },
    { id: 'b_cedar',    title: 'Seasoned Cedar Planks', requester: 'Captain Vance', npcId: 'vance', needItem: 'cedar_wood', needQty: 2, rewardCoins: 38, rewardXp: 28, desc: 'Bring 2 bundles of Seasoned Cedar for pier repairs.' },
    { id: 'b_honey',    title: 'Golden Honeycomb Jar', requester: 'Clara', npcId: 'clara', needItem: 'wild_honey', needQty: 1, rewardCoins: 36, rewardXp: 28, desc: 'Deliver 1 Golden Honeycomb from Briarwood Orchard.' },
    { id: 'b_mint',     title: 'Sea-Mist Mint Leaves', requester: 'Captain Vance', npcId: 'vance', needItem: 'seamist_mint', needQty: 2, rewardCoins: 44, rewardXp: 32, desc: 'Collect 2 Sea-Mist Mint sprigs for lighthouse tea.' }
  ];

  function rollDailyBounties(day = 1) {
    const pool = DAILY_BOUNTY_POOL.slice();
    // Deterministic-ish shuffle seeded by day + slight variety
    const picked = [];
    for (let i = 0; i < 3 && pool.length; i++) {
      const idx = (day * 7 + i * 3 + Math.floor(Math.random() * pool.length)) % pool.length;
      const b = pool.splice(idx, 1)[0];
      picked.push({ ...b, day, done: false });
    }
    return picked;
  }

  const ACHIEVEMENTS = [
    { id: 'ach_settled',   title: 'Home Sweet Cottage', icon: '🏡', desc: 'Complete Chapter 1 and settle into Emberbrook.', check: st => !!st.worldFlags.chapter1Settled },
    { id: 'ach_first_chime', title: 'First Resonance', icon: '🔔', desc: 'Awaken your first Tide-Chime.', check: st => st.echoes.length >= 1 },
    { id: 'ach_all_chimes', title: 'Complete Harmony', icon: '🌟', desc: 'Awaken all 8 valley Tide-Chimes.', check: st => st.echoes.length >= 8 },
    { id: 'ach_well',      title: 'The Quiet Tide', icon: '🌊', desc: 'Awaken the Well-Spring and welcome the ferry.', check: st => !!st.worldFlags.wellAwakened },
    { id: 'ach_vault',     title: 'Beneath the Moss', icon: '💎', desc: 'Unlock and enter the Astral Vault.', check: st => st.discoveredRegions.includes('ruin_vault') },
    { id: 'ach_puzzles',   title: 'Valley Sleuth', icon: '🧩', desc: 'Solve all 4 environmental puzzles.', check: st => st.story?.puzzles && Object.values(st.story.puzzles).every(Boolean) },
    { id: 'ach_letters',   title: 'Emberbrook Archivist', icon: '📜', desc: 'Recover all 5 historical documents.', check: st => (st.story?.discoveries || []).length >= 5 },
    { id: 'ach_first_fish', title: 'First Tug', icon: '🐟', desc: 'Reel in your first fish.', check: st => (st.fishing.totalCaught || 0) >= 1 },
    { id: 'ach_angler_6',  title: 'Coastal Angler', icon: '🎣', desc: 'Log 6 different fish species.', check: st => Object.keys(st.fishing.records || {}).length >= 6 },
    { id: 'ach_leviathan', title: 'Tide-Singer Myth', icon: '🐉', desc: 'Catch the legendary Tide-Singer Leviathan.', check: st => !!(st.fishing.records && st.fishing.records.lantern_leviathan) },
    { id: 'ach_all_chests', title: 'Keepsake Seeker', icon: '🧰', desc: 'Open all 8 hidden keepsake chests.', check: st => st.chests.length >= 8 },
    { id: 'ach_cat',       title: 'Whiskered Friend', icon: '🐱', desc: 'Befriend Marmalade with the Cedar Whistle.', check: st => !!st.worldFlags.catAdopted },
    { id: 'ach_dorian',    title: 'Cleared Horizons', icon: '🔭', desc: 'Resolve the standoff with Dr. Dorian.', check: st => !!st.worldFlags.dorianOutcome },
    { id: 'ach_rank5',     title: 'Seasoned Surveyor', icon: '★', desc: 'Reach Surveyor Rank 5.', check: st => (st.rank?.level || 1) >= 5 },
    { id: 'ach_explorer',  title: 'Valley Cartographer', icon: '🗺️', desc: 'Discover all 4 exterior regions.', check: st => ['village','orchard','woods','belfry'].every(r => st.discoveredRegions.includes(r)) },
    { id: 'ach_crafter',   title: 'Hearth & Kettle', icon: '🍲', desc: 'Reach Crafting Level 2.', check: st => (st.skills.crafting?.level || 1) >= 2 },
    { id: 'ach_coins',     title: 'Prosperous Harbor', icon: '🪙', desc: 'Hold at least 150 coins.', check: st => st.coins >= 150 }
  ];

  
  // === Emberbrook v2.0 Act II: The Four Compass Points ===
  QUESTS.q_act2_beach = {
    id: 'q_act2_beach', type: 'main', act: 2, title: 'Act II: Eastward Tide (Harbor Beach)',
    giver: 'Captain Mirelle', locationHint: 'Briarwood Orchard → East → Harbor Beach',
    desc: 'Follow the Coastal Path east from Briarwood Orchard to Harbor Beach and speak with Captain Mirelle at the ocean dock.',
    rewardCoins: 75, rewardXp: 60,
    getStatus(st) { return (st.quests?.completed || []).includes('q_act2_beach') ? 'Completed! Coastal chart logged with Captain Mirelle.' : 'Travel east from Briarwood Orchard to Harbor Beach and meet Captain Mirelle.'; }
  };
  QUESTS.q_act2_cave = {
    id: 'q_act2_cave', type: 'main', act: 2, title: 'Act II: Echoes Beneath (Echoing Cave)',
    giver: 'Garrick', locationHint: 'Mossveil Woods → South → Echoing Cave',
    desc: 'Venture south from Mossveil Woods into the Echoing Cave entrance and meet Garrick by the quartz minecart line.',
    rewardCoins: 85, rewardXp: 75,
    getStatus(st) { return (st.quests?.completed || []).includes('q_act2_cave') ? 'Completed! Cave threshold surveyed with Garrick.' : 'Head south from Mossveil Woods into Echoing Cave and meet Garrick.'; }
  };
  QUESTS.q_act2_meadow = {
    id: 'q_act2_meadow', type: 'side', act: 2, title: 'Act II: Amber Hives (Amber Meadows)',
    giver: 'Fern', locationHint: 'Emberbrook Square → West → Amber Meadows',
    desc: 'Head west from Emberbrook Square to Amber Meadows and help Fern check the wildflower beehives.',
    rewardCoins: 60, rewardXp: 50,
    getStatus(st) { return (st.quests?.completed || []).includes('q_act2_meadow') ? 'Completed! Meadow hives tended with Fern.' : 'Go west from Emberbrook Square to Amber Meadows and speak with Fern.'; }
  };
  QUESTS.q_act2_greenhouse = {
    id: 'q_act2_greenhouse', type: 'side', act: 2, title: 'Act II: Sunlit Glass (Sunken Greenhouse)',
    giver: 'Lina', locationHint: 'Amber Meadows → North → Sunken Greenhouse',
    desc: 'Travel north from Amber Meadows to the Sunken Greenhouse and assist Lina by the sunlit fountain.',
    rewardCoins: 90, rewardXp: 80,
    getStatus(st) { return (st.quests?.completed || []).includes('q_act2_greenhouse') ? 'Completed! Conservatory cataloged with Lina.' : 'Travel north from Amber Meadows to Sunken Greenhouse and meet Lina.'; }
  };

  window.LARKFEN_QUESTS = { QUESTS, DAILY_BOUNTY_POOL, rollDailyBounties, ACHIEVEMENTS };
})();


