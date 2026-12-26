// Emberbrook: The Quiet Tide v1.0 — 6 Townsfolk, Cozy Ch.1 Onboarding, 3 Major Decisions & 4 Dorian Resolutions
(function () {
  const NPCS = [
    {
      id: 'clara', name: 'Clara', role: 'Town Steward & Archivist', region: 'village', sprite: 'mira',
      portraitColor: '#5fa89c', portraitIcon: '🏮',
      favorites: ['sunberry', 'honey_cake', 'river_pearl', 'copper_bell_token'],
      bio: 'Warm, organized steward of Emberbrook Square and lifelong friend of your Great-Aunt Maren. She quietly hopes the mainland ferry will return once the Tide-Chimes sing again.',
      route: [[560, 444], [560, 306], [786, 306], [786, 444]],
      schedule: {
        morning:   { region: 'village', label: 'Tending the Well-Spring square' },
        afternoon: { region: 'village', label: 'Sorting town archives near Guild Hall' },
        evening:   { region: 'village', label: 'Checking the bridge lamps at dusk' },
        rain:      { region: 'village', label: 'Sheltering beneath the Guild Hall eaves' }
      },
      speed: 24,
      getDialogue(api) {
        const st = api.state;
        const ec = st.echoes.length;
        const hasBell = api.hasItem('copper_bell_token');
        const hasLetter = (st.story?.discoveries || []).includes('disc_maren_letter');
        const day1Count = [st.worldFlags.day1Planted, st.worldFlags.day1Fished, st.worldFlags.day1Foraged, st.worldFlags.day1MetToby].filter(Boolean).length;

        // Chapter 6 Post-Finale Dialogue
        if (st.worldFlags.wellAwakened) {
          const dorianNote = st.worldFlags.dorianOutcome === 'diplomatic'
            ? 'Dr. Dorian was actually in the Guild Hall this morning, sharing tea and helping chart the Tide-Chimes properly. What a turnaround!'
            : st.worldFlags.dorianOutcome === 'compromise'
            ? 'Our Joint Tide-Monitoring Accord with Saltmarch is already bringing repair timber to the pier—on Emberbrook’s terms.'
            : st.worldFlags.dorianOutcome === 'deceptive'
            ? 'Dr. Dorian packed up his quartz rig looking utterly baffled—clever work, though I hope he visits again when he’s ready to listen.'
            : 'Everyone in the square is still talking about your Tide-Chime Duel on Saltcrest Point! Best acoustic chord this bay has heard in decades.';
          return {
            mood: 'Radiant',
            greeting: `Listen to that distant ferry horn, ${st.player.name}! The fog rolled clean off Saltcrest Bay, and every lantern from the brook to the lighthouse is gleaming.`,
            choices: [
              {
                label: '“You kept this town’s spirits up through three quiet winters, Clara.”',
                axis: 'compassion', delta: 2, heart: 1,
                reply: 'Aunt Maren always said Emberbrook just needed a fresh pair of eyes and a steady hand. I’m so glad you decided to stay.'
              },
              {
                label: 'Ask how the townsfolk and Dr. Dorian are settling in.',
                axis: 'wit', delta: 1,
                reply: dorianNote
              },
              { label: 'Give a gift from my satchel.', action: 'gift' },
              { label: 'See you around the square, Clara.', action: 'close' }
            ]
          };
        }

        // Chapter 1 Slow Cozy Onboarding
        if (!st.worldFlags.chapter1Settled) {
          if (day1Count >= 2) {
            return {
              mood: 'Delighted',
              greeting: `Look at you, ${st.player.name}—already settling right into Emberbrook’s rhythm! Since you’ve got your bearings, I’ve marked the Eastern Road to Briarwood Orchard and the South Trail to Mossveil Woods open on your map.`,
              choices: [
                {
                  label: '🌿 “I’m ready to explore the wider valley—and check on those quiet Tide-Chimes!”',
                  axis: 'courage', delta: 1, heart: 1,
                  onSelect: () => {
                    st.worldFlags.chapter1Settled = true;
                    api.completeQuest('ch1_morning');
                    api.startQuest('char_clara_guild');
                    api.addCoins(20);
                    api.toast('🗺️ Chapter 1 Complete! Briarwood Orchard & Mossveil Woods are now open!');
                  },
                  reply: 'Wonderful! Check the South Crossing Chime by the bridge whenever you like, and don’t forget Toby’s Notice Board—folks post three fresh paid jobs there every morning!'
                },
                {
                  label: '☕ “Thank you for letting me start slow, Clara. What should I look for first?”',
                  axis: 'compassion', delta: 1, heart: 1,
                  onSelect: () => {
                    st.worldFlags.chapter1Settled = true;
                    api.completeQuest('ch1_morning');
                    api.startQuest('char_clara_guild');
                    api.addCoins(20);
                    api.toast('🗺️ Chapter 1 Complete! Valley roads are now open!');
                  },
                  reply: 'Head east to Briarwood Orchard to meet Gideon, or step inside Hearthstone Guild Hall right behind me. Whenever your brass lamp hums near a glowing chime, give it a listen!'
                }
              ]
            };
          }
          return {
            mood: 'Warm',
            greeting: `Good morning, ${st.player.name}! I’m Clara, Emberbrook’s town steward. Aunt Maren told me you were moving in! No rush at all today—try any two cozy things around the square (${day1Count}/2 done: say hi to Toby, plant seeds in your cottage, fish off the East Brook Pier, or forage a wildflower), then come chat again before heading out to the wider valley.`,
            choices: [
              {
                label: '“Aunt Maren’s cottage is wonderful. How long has the town been quiet?”',
                axis: 'compassion', delta: 1, heart: 1,
                reply: 'About three winters now. The eight old bronze Tide-Chimes around the valley stopped ringing, and thick fog settled over Saltcrest Bay so the mainland ferry stopped docking. We manage fine—though we all miss the harbor bustle.'
              },
              {
                label: '“What’s the best way to earn coins and gear here?”',
                axis: 'pragmatism', delta: 1,
                reply: 'Fish off the Brook Pier, forage berries and herbs, cook meals at your cottage hearth for helpful buffs, and check the Notice Board every morning for three fresh villager commissions!'
              },
              { label: 'I’ll wander the square and settle in first.', action: 'close' }
            ]
          };
        }

        // Chapters 2–5 Dialogue
        const choices = [];
        if ((hasBell || hasLetter) && !st.worldFlags.villageMemoryUnlocked) {
          choices.push({
            label: hasLetter
              ? '📜 Show Clara Aunt Maren’s Guild Note'
              : '🔔 Show Clara the Harbor Bell Token',
            axis: 'honesty', delta: 2, heart: 2,
            onSelect: () => {
              st.worldFlags.villageMemoryUnlocked = true;
              api.addCoins(30);
              api.addXp('diplomacy', 25);
              if (st.worldFlags.hearthSconcesLit) api.completeQuest('char_clara_guild');
              api.toast('🔔 Clara’s Guild archive restored! +30 coins');
            },
            reply: hasLetter
              ? 'Oh, Maren… she always knew how to leave the right clue at the right time. Thank you for bringing this to me.'
              : 'The original Harbor Bell Token! Listen to that clear bronze ring—just like the old ferry mornings. I’ve logged it in our town chronicle!'
          });
        }
        if (!st.worldFlags.hearthSconcesLit) {
          choices.push({
            label: 'Ask about Hearthstone Guild Hall’s cold sconces.',
            axis: 'wit', delta: 1,
            onSelect: () => api.startQuest('char_clara_guild'),
            reply: 'The three brass sconces above the Guild Hall hearth haven’t been lit in a year. Check the almanac inside and light them in the order of a coastal day!'
          });
        }
        choices.push(
          {
            label: ec >= 4 && st.worldFlags.dorianOutcome
              ? '“We’re ready to awaken the Emberbrook Well-Spring!”'
              : `Ask about the Tide-Chimes (${ec}/12) & Saltcrest Point.`,
            axis: 'courage', delta: 1,
            reply: ec >= 4 && st.worldFlags.dorianOutcome
              ? 'Step right up to the central Well-Spring beside me and hold up Aunt Maren’s lamp—the whole valley is ready to sing!'
              : 'Two Tide-Chimes rest in each region: Emberbrook Square, Briarwood Orchard, Mossveil Woods, and Saltcrest Point. Once at least 4 chimes are humming and Dr. Dorian’s dampener is settled, the Well-Spring will answer!'
          },
          { label: 'Give a gift from my satchel.', action: 'gift' },
          { label: 'See you soon, Clara.', action: 'close' }
        );
        return {
          mood: ec >= 4 ? 'Hopeful' : 'Warm',
          greeting: `Good to see you, ${st.player.name}! You’ve awakened ${ec} of 8 Tide-Chimes so far. Remember to check the Notice Board each morning for fresh bounties!`,
          choices
        };
      }
    },

    {
      id: 'toby', name: 'Toby', role: 'Town Courier & Market Runner', region: 'village', sprite: 'npc_pip',
      portraitColor: '#e0a94f', portraitIcon: '🧭',
      favorites: ['honeycrisp', 'grilled_trout', 'cedar_whistle', 'clover_blossom'],
      bio: 'Energetic young courier who knows every trail shortcut, manages the daily Notice Board, and dreams of fixing up his old rowboat.',
      route: [[418, 676], [516, 696], [434, 696]],
      schedule: {
        morning:   { region: 'village', label: 'Posting fresh bounties at the Notice Board' },
        afternoon: { region: 'village', label: 'Tending the Market Stall' },
        evening:   { region: 'village', label: 'Watching fireflies by the South Bridge' },
        rain:      { region: 'village', label: 'Sheltering under the Market Stall awning' }
      },
      speed: 27,
      getDialogue(api) {
        const st = api.state;
        if (!st.worldFlags.day1MetToby) {
          st.worldFlags.day1MetToby = true;
          api.addFloatingText('✓ Met Toby!', '#9cf5b5');
        }
        const hasWhistle = api.hasItem('cedar_whistle');
        const regCount = ['village','orchard','woods','belfry'].filter(r => st.discoveredRegions.includes(r)).length;
        const choices = [];
        if (hasWhistle && !st.worldFlags.catAdopted) {
          choices.push({
            label: '🪈 Show Toby the Cedar Whistle for Marmalade',
            axis: 'compassion', delta: 2, heart: 2,
            onSelect: () => {
              st.worldFlags.catAdopted = true;
              st.worldFlags.catFollowing = true;
              api.completeQuest('side_toby_cat');
              api.startQuest('char_toby_atlas');
              api.toast('🐱 Marmalade the ginger cat now follows you everywhere!');
            },
            reply: 'No way—you found the Cedar Whistle! Look at Marmalade’s ears perk up! He’ll trot right behind you all over Emberbrook now!'
          });
        }
        if (!st.quests.completed.includes('char_toby_atlas') && regCount >= 4 && st.chests.length >= 4) {
          choices.push({
            label: '🗺️ Share your trail notes for Toby’s Valley Courier Atlas',
            axis: 'generosity', delta: 2, heart: 2,
            onSelect: () => {
              api.completeQuest('char_toby_atlas');
              api.addItem('tide_charm', 1);
              api.toast('🗺️ Toby finished his Courier Atlas! Received Tuned Tide-Charm!');
            },
            reply: 'You mapped all four regions AND opened four chests?! Here—take this Tuned Tide-Charm I traded for at the market. Best neighbor ever!'
          });
        }
        choices.push(
          { label: 'Browse the Market Stall', action: 'shop', shopId: 'market' },
          {
            label: '“Notice anything unusual around the bridges lately?”',
            axis: 'wit', delta: 1,
            onSelect: () => { if (!st.worldFlags.catAdopted) api.startQuest('side_toby_cat'); },
            reply: 'Totally! A fancy city scientist in a burgundy coat—Dr. Dorian—walked straight through town with a brass tripod and headed toward Mossveil Woods and Saltcrest Point!'
          },
          {
            label: `Ask for hidden chest hints (${8 - st.chests.length} left).`,
            axis: 'pragmatism', delta: 1,
            reply: st.chests.length >= 12
              ? 'You found ALL EIGHT chests?! You’ve officially out-scouted me!'
              : `There are still ${8 - st.chests.length} unopened chests out there! Check the windmill terrace in Briarwood Orchard, near the mossy arch in Mossveil Woods, and the upper garden terrace on Saltcrest Point.`
          },
          { label: 'Give a gift from my satchel.', action: 'gift' },
          { label: 'Catch you later, Toby!', action: 'close' }
        );
        return {
          mood: st.worldFlags.wellAwakened ? 'Thrilled' : 'Cheerful',
          greeting: st.worldFlags.wellAwakened
            ? 'Did you hear the ferry horn?! My skiff’s gonna be busy running deliveries all summer!'
            : `Hey ${st.player.name}! Welcome to Emberbrook! I run the Market Stall and pin 3 fresh paid bounties on the Notice Board every morning. Also—if you ever find a Cedar Whistle in Mossveil Woods, Marmalade the cat loves it!`,
          choices
        };
      }
    },

    {
      id: 'gideon', name: 'Gideon', role: 'Orchardist & Beekeeper', region: 'orchard', sprite: 'npc_bram',
      portraitColor: '#c9823c', portraitIcon: '🍎',
      favorites: ['wild_honey', 'old_cider_recipe', 'honeycomb_charm', 'spiced_cider'],
      bio: 'Gruff, big-hearted keeper of Briarwood Orchard and its heirloom cider press. Torn between keeping the orchard independent or reviving the old Town Co-op.',
      route: [[492, 422], [364, 520], [612, 388], [520, 488]],
      schedule: {
        morning:   { region: 'orchard', label: 'Tending the sunflower beehives' },
        afternoon: { region: 'orchard', label: 'Running the Apiary & Cider Stand' },
        evening:   { region: 'orchard', label: 'Checking the Cider Barn doors' },
        rain:      { region: 'orchard', label: 'Working under the Cider Barn awning' }
      },
      speed: 23,
      getDialogue(api) {
        const st = api.state;
        const hasRecipe = api.hasItem('old_cider_recipe');
        const hasGear = api.hasItem('brass_drive_gear');
        const hasLedger = (st.story?.discoveries || []).includes('disc_orchard_ledger');
        const choices = [];

        if (hasRecipe && !st.unlockedRecipes.includes('spiced_cider')) {
          choices.push({
            label: '📜 Share the Heirloom Cider Formula with Gideon',
            axis: 'generosity', delta: 2, heart: 2,
            onSelect: () => {
              st.unlockedRecipes.push('spiced_cider');
              api.addCoins(30);
              api.startQuest('side_cider');
              api.toast('🍺 Unlocked Spiced Briarwood Cider recipe & +30 coins!');
            },
            reply: 'Well I’ll be—my grandfather’s spiced cider formula! You can brew it at your cottage hearth now for a real spring in your step. Check the ledger desk inside my Cider Barn too—I could use an honest second opinion.'
          });
        }

        // Major Decision #1: Briarwood Trade Ledger Dispute
        if ((hasLedger || st.unlockedRecipes.includes('spiced_cider')) && !st.story?.decisions?.orchardLedger) {
          choices.push(
            {
              label: '⚖️ Revive the Town Co-op Charter so Emberbrook & Briarwood share the harvest',
              axis: 'honesty', delta: 2, heart: 1,
              onSelect: () => {
                st.story.decisions.orchardLedger = 'coop';
                api.completeQuest('side_cider');
                api.addXp('diplomacy', 30);
                api.toast('⚖️ Decision recorded: Briarwood Town Co-op revived!');
              },
              reply: 'You’re right—no more worrying about outside buyers dividing us. I’ll sign the Co-op Charter with Clara this week. Feels good to set that weight down.'
            },
            {
              label: '🍎 Protect the Orchard Guild so Gideon’s family keeps full stewardship',
              axis: 'compassion', delta: 2, heart: 2,
              onSelect: () => {
                st.story.decisions.orchardLedger = 'guild';
                api.completeQuest('side_cider');
                api.addCoins(25);
                api.toast('🍎 Decision recorded: Orchard Guild stewardship protected!');
              },
              reply: 'Appreciate you respecting what my family built on these hills. We’ll still share our cider freely with Emberbrook—on our own proud terms.'
            },
            {
              label: '🤫 Keep the old Trade Ledger private until the ferry returns',
              axis: 'pragmatism', delta: 2,
              onSelect: () => {
                st.story.decisions.orchardLedger = 'private';
                api.completeQuest('side_cider');
                api.addCoins(35);
                api.toast('🤫 Decision recorded: Trade Ledger kept private for now.');
              },
              reply: 'Smart thinking. No sense stirring up town politics before the harbor fog even clears.'
            }
          );
        }

        if (!st.worldFlags.ciderPressFixed && !hasGear) {
          choices.push({
            label: '⚙️ Offer to repair the stalled Cider Press inside the barn',
            axis: 'generosity', delta: 1, heart: 1,
            onSelect: () => {
              api.addItem('brass_drive_gear', 1);
              api.startQuest('char_gideon_press');
              api.toast('⚙️ Received Brass Drive-Gear! Fit it onto the press inside Gideon’s Cider Barn.');
            },
            reply: 'Would you? My back’s not thrilled about crawling under that oak beam! Take this Brass Drive-Gear right inside the Cider Barn and fit it onto the press.'
          });
        }

        choices.push(
          { label: 'Browse Gideon’s Apiary & Cider Stand', action: 'shop', shopId: 'orchard_shop' },
          {
            label: 'Ask if anyone from Saltmarch visited the orchard.',
            axis: 'wit', delta: 1,
            onSelect: () => { st.worldFlags.dorianMetEarly = true; },
            reply: 'Aye—Dr. Dorian from the Royal Hydrography Office! Offered to buy my windmill chimes so he could “dampen harmonic feedback.” Told him to take his brass gadgets down to the cliffs.'
          },
          { label: 'Give a gift from my satchel.', action: 'gift' },
          { label: 'Take it easy, Gideon.', action: 'close' }
        );
        return {
          mood: st.worldFlags.ciderPressFixed ? 'Proud' : 'Warm',
          greeting: st.worldFlags.ciderPressFixed
            ? 'Hear that smooth wooden creak from the barn? Best cider pressing in ten years, thanks to you!'
            : 'Welcome up to Briarwood Orchard! Feel free to pick apples, check the windmill chime, or step inside my Cider Barn.',
          choices
        };
      }
    },

    {
      id: 'sylvie', name: 'Sylvie', role: 'Woods Apothecary & Botanist', region: 'woods', sprite: 'npc_tessa',
      portraitColor: '#9b5f8f', portraitIcon: '🌿',
      favorites: ['glowcap', 'mossy_fern', 'starstone_key', 'moonpetal'],
      bio: 'Sharp-witted botanist living in Mossveil Woods who first noticed the forest’s bioluminescent spores dimming whenever Dr. Dorian’s dampener pins hum.',
      route: [[572, 316], [712, 316], [564, 412]],
      schedule: {
        morning:   { region: 'woods', label: 'Harvesting luminous herbs by her cottage' },
        afternoon: { region: 'woods', label: 'Inspecting the Tide-Walker Ruin Arch' },
        evening:   { region: 'woods', label: 'Studying glowcap spores by Lantern Pond' },
        rain:      { region: 'woods', label: 'Brewing tonics outside her Apothecary' }
      },
      speed: 24,
      getDialogue(api) {
        const st = api.state;
        const hasKey = api.hasItem('starstone_key');
        const hasPetal = api.hasItem('moonpetal');
        const choices = [];

        if (hasKey && !st.worldFlags.ruinChamberOpen) {
          choices.push({
            label: '✴️ Show Sylvie the Starstone Key',
            axis: 'honesty', delta: 1, heart: 1,
            onSelect: () => {
              st.worldFlags.ruinChamberOpen = true;
              api.startQuest('ch3_canopy');
              api.addXp('exploration', 25);
              api.toast('✴️ Sylvie confirms the Starstone Key opens the Tide-Walker Sanctuary!');
            },
            reply: 'A genuine Tide-Walker Starstone Key! Fit it into the mossy archway northeast of here—and read my botanical field notes inside my Apothecary if you want the glyph translation for the inner vault.'
          });
        }

        if (hasPetal && !st.quests.completed.includes('char_sylvie_moonpetal')) {
          choices.push({
            label: '🌙 Bring Sylvie the Silver Moonpetal for her Clarifying Tonic',
            axis: 'compassion', delta: 2, heart: 2,
            onSelect: () => {
              api.removeItem('moonpetal', 1);
              api.completeQuest('char_sylvie_moonpetal');
              api.addItem('herbal_remedy', 2);
              api.toast('🌙 Received 2× Sylvie’s Clarifying Tonic (grants Forager’s Eye buff)!');
            },
            reply: 'Fresh Silver Moonpetal! Watch how the spores brighten again when it dissolves—someone HAS been burying acoustic dampener pins in the woods. Check east of the ruins; Dr. Dorian dropped a field case there.'
          });
        } else if (!st.quests.completed.includes('char_sylvie_moonpetal')) {
          choices.push({
            label: 'Ask why the woodland glowcaps are dimming.',
            axis: 'wit', delta: 1,
            onSelect: () => api.startQuest('char_sylvie_moonpetal'),
            reply: 'Good eye. The forest spores react to the valley’s Tide-Chimes—and lately something’s muffling the frequency. Bring me a Silver Moonpetal from near Lantern Pond and I’ll brew a tonic that proves it.'
          });
        }

        choices.push(
          { label: 'Browse Sylvie’s Apothecary Remedies', action: 'shop', shopId: 'herbal_shop' },
          { label: 'Give a gift from my satchel.', action: 'gift' },
          { label: 'Stay well in the woods, Sylvie.', action: 'close' }
        );
        return {
          mood: st.worldFlags.ruinVaultOpen ? 'Amazed' : 'Observant',
          greeting: st.worldFlags.ruinVaultOpen
            ? 'You unsealed the Astral Vault! Every glowcap in Mossveil Woods pulsed sea-blue when that prism aligned.'
            : 'Welcome to Mossveil Woods. Listen closely—the ferns and glowcaps hum whenever a Tide-Chime wakes up. My Apothecary door is always open.',
          choices
        };
      }
    },

    {
      id: 'vance', name: 'Captain Vance', role: 'Retired Harbormaster & Angler', region: 'belfry', sprite: 'npc_finnegan',
      portraitColor: '#567896', portraitIcon: '⚓',
      favorites: ['fish_golden_koi', 'fish_moonlit_carp', 'brass_lighthouse_key', 'amber_sunstone'],
      bio: 'Gruff, warm-hearted retired harbormaster who still polishes the Saltcrest Lighthouse Fresnel lens every evening, waiting for the mainland ferry to return.',
      route: [[666, 396], [744, 436], [566, 412], [732, 344]],
      schedule: {
        morning:   { region: 'belfry', label: 'Mending fishing lines at the Tackle Table' },
        afternoon: { region: 'belfry', label: 'Watching Saltcrest Bay from Deep Pier' },
        evening:   { region: 'belfry', label: 'Polishing the Saltcrest Lighthouse beam' },
        rain:      { region: 'belfry', label: 'Securing storm-ropes by the Tackle Table' }
      },
      speed: 22,
      getDialogue(api) {
        const st = api.state;
        const caught = Object.keys(st.fishing.records || {}).length;
        const hasLeviathan = !!(st.fishing.records && st.fishing.records.lantern_leviathan);
        const choices = [
          { label: 'Browse Captain Vance’s Tackle & Rods', action: 'shop', shopId: 'tackle_shop' },
          {
            label: '“When did the mainland ferry stop calling at Saltcrest Bay?”',
            axis: 'honesty', delta: 1, heart: 1,
            onSelect: () => api.startQuest('side_belfry_study'),
            reply: 'Three winters back—the same week Dr. Dorian started planting those humming brass pins along the cliffs. Solve my Chime-Stone riddle west of here to find my spare Brass Lighthouse Key; my Ferry Chart is still inside the study.'
          },
          {
            label: hasLeviathan
              ? '🐉 Show Captain Vance your Tide-Singer Leviathan!'
              : '“Any tips for hooking the Tide-Singer Leviathan?”',
            axis: 'courage', delta: 2, heart: hasLeviathan ? 2 : 0,
            reply: hasLeviathan
              ? 'By the salt-winds—you actually landed the Tide-Singer Leviathan?! Mount it on your cottage trophy wall! Best cast in Emberbrook history!'
              : 'Cook yourself some Herb-Grilled Fish for Angler’s Luck, equip a Glowbug or Harmonic Lure, and cast at dusk or in rain off Mossveil Pier or Saltcrest Deep Pier!'
          },
          {
            label: `Show Captain Vance my Fishing Log (${caught}/14 species)`,
            axis: 'pragmatism', delta: 1, heart: caught >= 6 ? 1 : 0,
            onSelect: () => { if (caught >= 6) api.completeQuest('side_angler'); },
            reply: caught >= 6
              ? `Fine work—${caught} unique species logged! You’ve earned the title of Master Coastal Angler!`
              : `${caught} species logged so far. Try casting in all four regions—and check the water at night or in rain for rare catches!`
          },
          { label: 'Give a gift from my satchel.', action: 'gift' },
          { label: 'Fair winds, Captain.', action: 'close' }
        ];
        return {
          mood: hasLeviathan ? 'Awestruck' : 'Gruff-Warm',
          greeting: st.worldFlags.wellAwakened
            ? 'Look at that clear horizon, kid! The mainland ferry’s docking tomorrow morning—best sight these old eyes have seen in years.'
            : 'Salt breeze and a steady line—that’s Saltcrest Point for you. Brought your rod?',
          choices
        };
      }
    },

    {
      id: 'dorian', name: 'Dr. Dorian', role: 'Royal Hydrographer from Saltmarch', region: 'belfry', sprite: 'npc_vesper',
      portraitColor: '#a63e52', portraitIcon: '🔭',
      favorites: ['quartz_shard', 'amber_sunstone', 'sealed_bottle', 'sunken_locket'],
      bio: 'Brilliant, anxious hydrographer sent from Saltmarch. He installed acoustic dampeners because his math convinced him Emberbrook’s awakening tide-spring would flood the harbor.',
      route: [[818, 346], [912, 352], [852, 396]],
      schedule: {
        morning:   { region: 'belfry', label: 'Calibrating tide gauges on the east ridge' },
        afternoon: { region: 'belfry', label: 'Measuring bay mist density' },
        evening:   { region: 'belfry', label: 'Checking acoustic dampener frequencies' },
        rain:      { region: 'belfry', label: 'Shielding survey instruments on the ridge' }
      },
      speed: 24,
      getDialogue(api) {
        const st = api.state;
        const outcome = st.worldFlags.dorianOutcome;
        if (outcome) {
          const outcomeText = outcome === 'diplomatic'
            ? 'A minus sign in my pressure integral… I nearly kept an entire valley fogbound over a sign error. Thank you for showing me the Astral Vault proof. I’m staying to help Clara maintain the Tide-Chimes properly.'
            : outcome === 'duel_won'
            ? 'Your brass lamp overwhelmed my entire dampener array cleanly—and the bay didn’t flood an inch. Consider this hydrographer thoroughly humbled.'
            : outcome === 'deceptive'
            ? '…Hold on. That quartz core you handed me is completely uncalibrated! Clever move—though seeing the bay fog thin without a single surge, I suppose you saved me from my own mistake.'
            : 'Our Joint Tide-Monitoring Accord is already drafted. Saltmarch gets accurate coastal telemetry, and Emberbrook keeps its chimes ringing freely.';
          return {
            mood: outcome === 'deceptive' ? 'Wry' : 'Reflective',
            greeting: outcomeText,
            choices: [
              {
                label: '“You were only trying to protect the harbor, Dorian. Glad you’re on our side now.”',
                axis: 'compassion', delta: 1, heart: 1,
                reply: 'Kind of you to say. Next time, I’ll listen to the people who actually live by the water before planting dampener pins.'
              },
              { label: 'Give Dr. Dorian a gift.', action: 'gift' },
              { label: 'See you on the cliffs, Doctor.', action: 'close' }
            ]
          };
        }

        const hasEvidence = !!st.worldFlags.dorianNotesFound || (st.story?.discoveries || []).includes('disc_dorian_equation') || st.story?.decisions?.vaultInscription === 'dorian';
        const canPersuade = (st.personality.diplomacy + st.personality.compassion) >= 4 || st.echoes.length >= 4 || hasEvidence;
        const canOutsmart = (st.personality.wit + st.personality.pragmatism) >= 3 || api.hasItem('quartz_shard') || api.hasItem('blank_quartz_core');

        const choices = [
          {
            label: canPersuade
              ? (hasEvidence
                ? '“Your survey math flipped a sign! The Astral Vault proves the chimes VENT pressure and clear the fog.”'
                : '“The Tide-Chimes calm the harbor, Dorian—they don’t flood it. Let’s test it together.”')
              : '[Persuasion — Needs 4 Tide-Chimes, Survey/Vault Evidence, or higher Diplomacy]',
            axis: 'diplomacy', delta: 2, heart: 2,
            disabled: !canPersuade,
            onSelect: () => {
              st.worldFlags.dorianOutcome = 'diplomatic';
              st.story.decisions.dorianResolution = 'diplomatic';
              api.addItem('starlight_lure', 1);
              api.addXp('diplomacy', 50);
              api.completeQuest('main_dorian');
              api.toast('✨ Persuaded Dr. Dorian! Dampeners shut down + Harmonic Lure!');
            },
            reply: hasEvidence
              ? 'Wait—let me see that Vault equation beside my log… By the tides, it’s a negative feedback loop! The chimes stabilize the bay! I’m shutting down the dampeners immediately—please take this Harmonic Lure as an apology.'
              : '…You’ve actually measured the valley’s resonance firsthand. Very well—I’ll shut off my dampener rig and watch the Well-Spring with you. Take this Harmonic Lure.'
          },
          {
            label: 'Propose a Saltmarch–Emberbrook Tide-Monitoring Accord.',
            axis: 'pragmatism', delta: 2, heart: 1,
            onSelect: () => {
              st.worldFlags.dorianOutcome = 'compromise';
              st.story.decisions.dorianResolution = 'compromise';
              api.addCoins(65);
              api.addXp('diplomacy', 40);
              api.completeQuest('main_dorian');
              api.toast('🤝 Joint Tide-Monitoring Accord signed! +65 coins');
            },
            reply: 'A joint monitoring charter—open chimes for Emberbrook, verified tide telemetry for Saltmarch. Practical and fair. I’ll switch off the dampeners right now.'
          },
          {
            label: canOutsmart
              ? 'Swap Dorian’s dampener crystal with a Blank Quartz Core.'
              : '[Outsmart — Needs higher Wit/Pragmatism or a Tidal Quartz Shard]',
            axis: 'wit', delta: 2,
            disabled: !canOutsmart,
            onSelect: () => {
              if (api.hasItem('quartz_shard')) api.removeItem('quartz_shard', 1);
              st.worldFlags.dorianOutcome = 'deceptive';
              st.story.decisions.dorianResolution = 'deceptive';
              api.addCoins(50);
              api.addXp('exploration', 40);
              api.completeQuest('main_dorian');
              api.toast('🎭 Outsmarted Dr. Dorian! His dampener rig fizzled harmlessly.');
            },
            reply: 'Ah, a fresh quartz calibration crystal? Don’t mind if I slot that in—wait, why did the static just drop to zero?! Hmph… well, carry on then!'
          },
          {
            label: 'Challenge Dr. Dorian to a 4-Move Tactical Resonance Duel!',
            axis: 'courage', delta: 2,
            action: 'lantern_duel'
          },
          { label: 'I’ll gather more evidence first.', action: 'close' }
        ];
        return {
          mood: hasEvidence ? 'Anxious' : 'Focused',
          greeting: hasEvidence
            ? `Ah, the new owner of Maren’s cottage—${st.player.name}. Please understand: I’m not here to ruin your valley. My Saltmarch hydrographs show that awakening Emberbrook’s spring could flood the entire bay!`
            : `Step back from the ridge array, ${st.player.name}. As Royal Hydrographer, I’m keeping these acoustic dampeners active until I’m certain Emberbrook’s tidal spring won’t swamp the harbor.`,
          choices
        };
      }
    }
  ];

  
  // === Emberbrook v2.0 New Characters ===
  NPCS.push(
    {
      id: 'mirelle', name: 'Captain Mirelle', role: 'Tide-Watcher', region: 'beach', sprite: 'mira',
      portraitColor: '#2b7a8c', portraitIcon: '⚓',
      favorites: ['seamist_mint', 'river_pearl', 'sunberry'],
      bio: 'Retired tide-watcher at Harbor Beach who repairs old skiffs, tracks seasonal migrations, and guards the coastal drift-charts.',
      route: [[560, 420], [740, 420]],
      schedule: { morning: { region: 'beach', label: 'Checking tide lines' }, afternoon: { region: 'beach', label: 'Mending nets by the dock' }, evening: { region: 'beach', label: 'Watching the horizon' }, rain: { region: 'beach', label: 'Sheltering by the boathouse' } },
      speed: 20,
      getDialogue(api) {
        const done = api.state.quests.completed.includes('q_act2_beach');
        return {
          mood: done ? 'Warm' : 'Breezy',
          greeting: done
            ? 'Fair winds to you! The coastal tide-chart is safely logged, and the ocean dock is always open for deep casting.'
            : 'Salt in the air and a fair tide rolling in! Welcome to Harbor Beach. Cast off the end of the dock if you want true coastal catches.',
          choices: [
            {
              label: done ? 'Ask about coastal fishing' : 'Log the Eastward Tide chart for Act II',
              axis: 'curiosity', delta: 2, heart: 1,
              reply: done
                ? 'Harbor Mackerel bite steady all day, and Coral Snapper love the turquoise drop-off past the pier.'
                : 'Splendid! That marks the eastern compass point of the valley. Take these coins for the road—and check the Echoing Cave south of Mossveil Woods next.',
              onSelect(a) { a.completeQuest('q_act2_beach'); }
            },
            { label: 'Head back along the shore', reply: 'Mind the tide pools—sea glass washes up every afternoon.' }
          ]
        };
      }
    },
    {
      id: 'garrick', name: 'Garrick', role: 'Stonemason', region: 'cave', sprite: 'npc_bram',
      portraitColor: '#5c6b73', portraitIcon: '⛏️',
      favorites: ['quartz_shard', 'cedar_wood'],
      bio: 'Quiet stonemason working the entrance chamber of the Echoing Cave network, keeping the minecart rails and lanterns sound.',
      route: [[690, 355], [840, 355]],
      schedule: { morning: { region: 'cave', label: 'Inspecting quartz seams' }, afternoon: { region: 'cave', label: 'Checking minecart tracks' }, evening: { region: 'cave', label: 'Trimming hanging lanterns' }, rain: { region: 'cave', label: 'Dry and steady underground' } },
      speed: 18,
      getDialogue(api) {
        const done = api.state.quests.completed.includes('q_act2_cave');
        return {
          mood: done ? 'Steady' : 'Focused',
          greeting: done
            ? 'Lanterns are trimmed and the quartz seams are quiet. Good work charting the southern threshold.'
            : 'Watch your step near the rails—these quartz seams have been humming ever since the tide turned. This chamber is just the beginning of the Echoing Cave network.',
          choices: [
            {
              label: done ? 'Ask about the deeper tunnels' : 'Survey the Echoing Cave threshold for Act II',
              axis: 'resolve', delta: 2, heart: 1,
              reply: done
                ? 'The old stone archway opens deeper into the ridge. When we shore up the second line, there will be plenty more to explore.'
                : 'Good eye. I’ve marked the cave keystone on your compass log. Try casting in the underground stream if you spot a glowing tetra.',
              onSelect(a) { a.completeQuest('q_act2_cave'); }
            },
            { label: 'Step back toward the archway', reply: 'Keep your lantern high down here.' }
          ]
        };
      }
    },
    {
      id: 'fern', name: 'Fern', role: 'Apothecary & Beekeeper', region: 'meadow', sprite: 'npc_tessa',
      portraitColor: '#6b8e3d', portraitIcon: '🍯',
      favorites: ['wild_honey', 'clover_blossom', 'ridge_lavender'],
      bio: 'Tends the sunlit beehives and wildflower beds across Amber Meadows, brewing rain-resistant travel tonics.',
      route: [[460, 340], [640, 380]],
      schedule: { morning: { region: 'meadow', label: 'Tending the hives' }, afternoon: { region: 'meadow', label: 'Gathering clover blossoms' }, evening: { region: 'meadow', label: 'Closing the meadow gate' }, rain: { region: 'meadow', label: 'Checking hive roofs' } },
      speed: 21,
      getDialogue(api) {
        const done = api.state.quests.completed.includes('q_act2_meadow');
        return {
          mood: 'Sunny',
          greeting: done
            ? 'The hives are humming happily! Feel free to gather clover or lavender whenever you pass through.'
            : 'Easy around the hives—the meadow bees are lively today! Amber Meadows connects Emberbrook Square right up to the Sunken Greenhouse to the north.',
          choices: [
            {
              label: done ? 'Ask about the Sunken Greenhouse' : 'Help Fern tend the meadow hives',
              axis: 'compassion', delta: 2, heart: 1,
              reply: done
                ? 'Follow the north path past the stone wall—Lina is restoring the old glass conservatory up there.'
                : 'Thank you! The bees settled right down. Here’s a thank-you purse—stop by Lina in the Sunken Greenhouse just north of here.',
              onSelect(a) { a.completeQuest('q_act2_meadow'); }
            },
            { label: 'Enjoy the wildflowers', reply: 'Smell that clover? Best afternoon breeze in the valley.' }
          ]
        };
      }
    },
    {
      id: 'lina', name: 'Lina', role: 'Botanist', region: 'greenhouse', sprite: 'mira',
      portraitColor: '#3b8c6e', portraitIcon: '🌿',
      favorites: ['moonpetal', 'mossy_fern', 'clover_blossom'],
      bio: 'Young botanist cataloging forgotten valley flora and restoring the ancient sunlit conservatory fountain.',
      route: [[520, 290], [810, 290]],
      schedule: { morning: { region: 'greenhouse', label: 'Sketching rare ferns' }, afternoon: { region: 'greenhouse', label: 'Tending the fountain lilies' }, evening: { region: 'greenhouse', label: 'Cataloging moonpetals' }, rain: { region: 'greenhouse', label: 'Listening to rain on glass' } },
      speed: 19,
      getDialogue(api) {
        const done = api.state.quests.completed.includes('q_act2_greenhouse');
        return {
          mood: 'Inspired',
          greeting: done
            ? 'The moonpetals around the fountain are already opening! Thank you for helping catalog the conservatory.'
            : 'Sunbeams still fall straight into the fountain, even through the shattered glass! Moonpetals grow best right inside these mossy beds.',
          choices: [
            {
              label: done ? 'Ask about rare valley flora' : 'Assist Lina with the Conservatory catalog',
              axis: 'curiosity', delta: 2, heart: 1,
              reply: done
                ? 'Between Fern’s meadow herbs and these glasshouse beds, Emberbrook has more rare species than any coastal town.'
                : 'Wonderful! That completes the conservatory notes. Take this reward—you’re always welcome by the fountain.',
              onSelect(a) { a.completeQuest('q_act2_greenhouse'); }
            },
            { label: 'Admire the sunlit fountain', reply: 'Isn’t the light through those arches something?' }
          ]
        };
      }
    }
  );

  window.LARKFEN_NPCS = { NPCS };
})();


