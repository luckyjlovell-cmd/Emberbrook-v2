# Changelog — Emberbrook: The Quiet Tide

## v2.1.1 — Version & Presentation Cleanup
- Added the missing site favicon and removed a browser-level 404 request.
- Synchronized the project version metadata with the live v2.1.1 game build.
- Updated initial HUD totals for the twelve discoverable Tide-Chime memories.
- Improved title-screen and save-card presentation guidance for desktop and compact screens.

## v1.2.0 — World Refinement, Immersion & Playability Overhaul
- **Physical Environmental Resource Sources (Zero Floating Emojis):** Replaced all loose emoji forage icons with grounded physical resource patches (berry bushes, herb clusters, fallen cedar logs, mineral crystal deposits, mushroom colonies, meadow beehives, harvest baskets) featuring ripe vs. harvested states, leaf-rustle feedback, and fair loot tables.
- **Per-Node Ecological Regeneration (`save.js` Schema v2):** Replaced universal overnight forage resets with persistent per-node regeneration timers (1–3 days by species, with rain accelerating mushroom and herb regrowth), fully backward-compatible with v1.0/v1.1 saves.
- **Authoritative Camera & Exact Click-to-Move Targeting:** Unified `_getCameraView()` across `_render()` and `_screenToWorld()` to eliminate edge-clamp and HiDPI pointer drift; click-to-move now targets forage patches and benches directly and retains the exact selected target on arrival.
- **Functional Benches & Living Environment:** Every bench across all 4 regions is now interactable (`Sit` / `Rest` 30m with custom SFX), and asynchronous daytime butterflies now drift over flower bushes.
- **Fishing Journal & Seasonal Rules:** Enforced strict seasonal species filtering, added region-specific fishing treasure pools, and added an individual **Trophy & Record Catch Log** inside the Angler's Journal.

v1.1.0
- **Dynamic Time-of-Day Projected Silhouette Shadows (`LARKFEN_SHADOWS`):** Replaced all flat oval/circle ground shadows with cached sprite-silhouette projections for props, chests, NPCs, animals, cat follower, and Cael, dynamically adjusting angle, length, and opacity by the in-game sun hour.
- **Pixel-Verified World Alignment:** Audited all 4 exterior regions (Emberbrook Square, Briarwood Orchard, Whispering Woods, Saltcrest Point) to eliminate every footprint overlap and off-grass prop placement (0 overlaps, 0 road/stone/water misplacements).
- **Object-Anchored Ambient Effects:** Anchored chimney smoke, rotating Briarwood Windmill sails, Orchard beehive bees, and lamppost flame flickers directly to live `reg.objects` coordinates.
- **Movement & UI Polish:** Added sprint dust puffs on dry terrain, condensed top-docked Tide-Chime popups (`#top-popup`) with keyboard shortcuts (`1`/`2`, `Enter`/`Space`/`Esc`), and full save compatibility with v1.0 saves.

v1.0.1 — Bottom-Docked Back-and-Forth RPG Dialogue
- Replaced centered dialogue popups with a classic RuneScape / Pokémon-style bottom-docked dialogue box so the game world stays visible during conversations.
- Added animated portrait pop-ups that alternate back and forth: NPC pops up on the left, then your character (with your custom cloak tint) pops up on the right with your chosen response, and back to the NPC for their reply.
- Added keyboard quick-select (`1`–`6`), `Space`/`E`/`Enter` to advance, `Esc` to close, automatic long-text beat splitting, and a `Keep Talking` option.

# Changelog — Emberbrook: The Quiet Tide

## v1.0.0 — Initial Release
- Ground-up narrative reboot: 6-chapter slow-burn story, 6 new townsfolk (Clara, Toby, Gideon, Sylvie, Captain Vance, Dr. Dorian), nameable protagonist (default Cael), 8 Tide-Chime memories, 4 puzzles, and 5 hidden historical letters.
- Freshly palette-shifted character sprites and 4-direction sprite sheets.
- Cozy Day 1 start inside Emberbrook Cottage with guided onboarding.
- Daily rotating Notice Board bounties (3 fresh commissions each morning).
- Surveyor Rank (Lv. 1–10) with permanent passive perks.
- Active timed food & drink buffs displayed live on the HUD.
- Floating canvas feedback popups and tactical 4-move Tide-Chime Resonance Duel.
- Clean `emberbrook_v1_` save namespace with 3 slots, auto-backups, and JSON export/import.
