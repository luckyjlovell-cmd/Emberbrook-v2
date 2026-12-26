// Emberbrook: The Quiet Tide v1.0 — Persistent Save System (3 Slots, Rolling Backups, Export/Import)
(function () {
  const SCHEMA_VERSION = 2;
  const PREFIX = 'emberbrook_v1_';
  const META_KEY = PREFIX + 'meta';
  const SLOTS = ['slot_1', 'slot_2', 'slot_3'];

  const SURVEYOR_PERKS = [
    { level: 2, id: 'brisk_step',     icon: '👢', name: 'Brisk Step',     desc: '+8% permanent walking & sprint speed.' },
    { level: 3, id: 'keen_ear',       icon: '🔔', name: 'Keen Ear',       desc: '+25% Tide-Chime & interaction detection range.' },
    { level: 4, id: 'green_thumb',    icon: '🌱', name: 'Green Thumb',    desc: 'Cottage herb planters yield +1 bonus harvest.' },
    { level: 5, id: 'steady_reel',    icon: '🎣', name: 'Steady Reel',    desc: '+15% fishing reel power & calmer line tension.' },
    { level: 6, id: 'master_forager', icon: '🌿', name: 'Master Forager', desc: '25% chance to gather double forage & extra coins.' },
    { level: 8, id: 'tide_walker',    icon: '🌊', name: 'Tide Walker',    desc: '+12% extra sprint speed & +10% rare fish odds.' }
  ];

  function checksum(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function createDefaultState(slotName = 'Emberbrook Journey', playerName = 'Cael') {
    return {
      schemaVersion: SCHEMA_VERSION,
      slotName,
      savedAt: Date.now(),
      playTimeSec: 0,
      player: {
        name: playerName,
        cloakTint: 'default',
        hatStyle: 'surveyor',
        region: 'home',
        x: 448, y: 318,
        facing: 'down',
      },
      coins: 30,
      rank: { level: 1, xp: 0 },
      buffs: {}, // { speed: { rem, label }, angler: { rem, label }, forager: { rem, label } }
      dailyBounties: [], // Generated on start & each morning
      inventory: [
        { id: 'surveyor_lamp', qty: 1 },
        { id: 'maren_deed', qty: 1 },
        { id: 'bamboo_rod', qty: 1 },
        { id: 'traveler_boots', qty: 1 },
        { id: 'worm_bait', qty: 5 },
        { id: 'herb_seeds', qty: 3 },
      ],
      equipment: {
        rod: 'bamboo_rod',
        lure: 'worm_bait',
        boots: 'traveler_boots',
        charm: null,
      },
      echoes: [],         // Awakened Tide-Chime IDs (max 8)
      chests: [],         // Opened Chest IDs
      foragePicked: [],   // Legacy mirror for backward compat
      resourceStates: {}, // Per-node persistent regeneration { [id]: { depletedUntilDay, searches, lastDay } }
      discoveredRegions: ['home', 'village'],
      restoredLanterns: ['village'],
      unlockedRecipes: ['grilled_trout', 'honey_cake', 'herbal_remedy', 'firefly_lure', 'tide_charm'],
      worldFlags: {
        chapter1Settled: false,
        day1Planted: false,
        day1Fished: false,
        day1Foraged: false,
        day1MetToby: false,
        crossingChimeLit: false,
        wellAwakened: false,
        ruinChamberOpen: false,
        lighthouseStudyOpen: false,
        villageMemoryUnlocked: false,
        catAdopted: false,
        catFollowing: false,
        dorianOutcome: null, // 'diplomatic' | 'compromise' | 'deceptive' | 'duel_won'
        storyEnding: null,
        hearthSconcesLit: false,
        ciderPressFixed: false,
        ruinInscriptionSolved: false,
        ruinVaultOpen: false,
        hiddenKeyTrailSolved: false,
        dorianMetEarly: false,
        dorianNotesFound: false,
        harborCompassFound: false,
        chapterSixComplete: false,
      },
      story: {
        act: 1,
        introSeen: false,
        beats: {},
        decisions: {
          orchardLedger: null,     // 'coop' | 'guild' | 'private'
          vaultInscription: null,  // 'public' | 'guild' | 'dorian'
          dorianResolution: null,  // 'diplomatic' | 'compromise' | 'deceptive' | 'duel_won'
        },
        puzzles: {
          hearthstone_lanterns: false,
          ruin_inscription: false,
          ruin_prism: false,
          hidden_key_trail: false,
        },
        discoveries: [],
        echoNotes: {},
        seenTutorials: [],
      },
      quests: {
        active: ['ch1_morning', 'main_chimes', 'q_act2_beach', 'q_act2_cave', 'q_act2_meadow', 'q_act2_greenhouse'],
        completed: [],
        tracked: 'ch1_morning',
        progress: {},
        stages: {},
      },
      npcs: {
        clara:  { hearts: 1, talked: 0, memories: [], giftedToday: false },
        toby:   { hearts: 0, talked: 0, memories: [], giftedToday: false },
        gideon: { hearts: 0, talked: 0, memories: [], giftedToday: false },
        sylvie: { hearts: 0, talked: 0, memories: [], giftedToday: false },
        vance:  { hearts: 0, talked: 0, memories: [], giftedToday: false },
        dorian: { hearts: 0, talked: 0, memories: [], giftedToday: false },
        mirelle: { hearts: 0, talked: 0, memories: [], giftedToday: false },
        garrick: { hearts: 0, talked: 0, memories: [], giftedToday: false },
        fern:    { hearts: 0, talked: 0, memories: [], giftedToday: false },
        lina:    { hearts: 0, talked: 0, memories: [], giftedToday: false },
      },
      personality: {
        compassion: 1, courage: 1, honesty: 1, wit: 1, generosity: 1, pragmatism: 1, diplomacy: 1
      },
      skills: {
        exploration: { xp: 0, level: 1 },
        fishing:     { xp: 0, level: 1 },
        gathering:   { xp: 0, level: 1 },
        crafting:    { xp: 0, level: 1 },
        diplomacy:   { xp: 0, level: 1 },
      },
      fishing: {
        totalCaught: 0,
        records: {},
        trophyFish: null,
      },
      home: {
        level: 1,
        garden: [
          { id: 0, crop: null, plantedDay: 0, ready: false },
          { id: 1, crop: null, plantedDay: 0, ready: false },
          { id: 2, crop: null, plantedDay: 0, ready: false },
        ],
        displayedKeepsakes: [],
      },
      time: {
        day: 1,
        seasonIdx: 0,
        minutes: 8 * 60, // 08:00 AM
        weather: 'Clear',
      },
      achievements: [],
      dialogueHistory: [],
      settings: {
        musicVol: 0.45,
        sfxVol: 0.65,
        ambienceVol: 0.50,
        joySize: 1.0,
        joySensitivity: 1.0,
        joyOpacity: 0.82,
        floatingJoy: false,
        leftHanded: false,
        haptics: true,
        cameraZoom: 1.35,
        textSize: 'normal',
        dialogueSpeed: 'normal',
        reducedMotion: false,
        simplifiedFishing: false,
        showTreasureMarkers: true,
        tutorialsEnabled: true,
        questGuidance: true,
        minimapCollapsed: false,
        objectiveCollapsed: false,
        joyDeadzone: 0.14,
        toggleSprint: false,
        tapToWalk: true,
        cameraLookahead: true,
        devCollisionOverlay: false,
        keybinds: { up: 'w', down: 's', left: 'a', right: 'd', interact: 'e', sprint: 'shift', menu: 'escape' },
      },
    };
  }

  function migrateState(raw) {
    const base = createDefaultState(raw?.slotName || 'Emberbrook Journey', raw?.player?.name || 'Cael');
    if (!raw || typeof raw !== 'object') return base;
    const merged = {
      ...base, ...raw,
      rank:        { ...base.rank, ...(raw.rank || {}) },
      buffs:       { ...(raw.buffs || {}) },
      resourceStates: { ...(raw.resourceStates || {}) },
      dailyBounties: Array.isArray(raw.dailyBounties) ? raw.dailyBounties : [],
      player:      { ...base.player, ...(raw.player || {}) },
      equipment:   { ...base.equipment, ...(raw.equipment || {}) },
      worldFlags:  { ...base.worldFlags, ...(raw.worldFlags || {}) },
      story: {
        ...base.story, ...(raw.story || {}),
        beats: { ...base.story.beats, ...((raw.story && raw.story.beats) || {}) },
        decisions: { ...base.story.decisions, ...((raw.story && raw.story.decisions) || {}) },
        puzzles: { ...base.story.puzzles, ...((raw.story && raw.story.puzzles) || {}) },
        discoveries: Array.isArray(raw.story?.discoveries) ? [...new Set(raw.story.discoveries)] : [],
        echoNotes: { ...base.story.echoNotes, ...((raw.story && raw.story.echoNotes) || {}) },
      },
      quests: {
        ...base.quests, ...(raw.quests || {}),
        active: Array.isArray(raw.quests?.active) ? [...new Set(raw.quests.active)] : base.quests.active.slice(),
        completed: Array.isArray(raw.quests?.completed) ? [...new Set(raw.quests.completed)] : [],
        progress: { ...((raw.quests && raw.quests.progress) || {}) },
      },
      personality: { ...base.personality, ...(raw.personality || {}) },
      skills:      { ...base.skills, ...(raw.skills || {}) },
      fishing:     { ...base.fishing, ...(raw.fishing || {}), records: { ...((raw.fishing && raw.fishing.records) || {}) } },
      home:        { ...base.home, ...(raw.home || {}) },
      time:        { ...base.time, ...(raw.time || {}) },
      settings:    { ...base.settings, ...(raw.settings || {}) },
      npcs:        { ...base.npcs },
    };
    for (const k of Object.keys(base.npcs)) {
      merged.npcs[k] = { ...base.npcs[k], ...((raw.npcs && raw.npcs[k]) || {}) };
    }
    if (window.LARKFEN_STORY && typeof window.LARKFEN_STORY.computeCurrentAct === 'function') {
      merged.story.act = window.LARKFEN_STORY.computeCurrentAct(merged);
    }
    merged.schemaVersion = SCHEMA_VERSION;
        for (const qid of ['q_act2_beach', 'q_act2_cave', 'q_act2_meadow', 'q_act2_greenhouse']) {
      if (!merged.quests.completed.includes(qid) && !merged.quests.active.includes(qid)) merged.quests.active.push(qid);
    }
    return merged;
  }

  function safeStorageGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function safeStorageSet(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }
  function safeStorageDel(k) { try { localStorage.removeItem(k); } catch {} }

  function packPayload(state) {
    const dataStr = JSON.stringify(state);
    return JSON.stringify({ v: SCHEMA_VERSION, cs: checksum(dataStr), data: dataStr });
  }

  function unpackPayload(rawStr) {
    if (!rawStr) return null;
    try {
      const env = JSON.parse(rawStr);
      if (env && typeof env.data === 'string' && env.cs) {
        if (checksum(env.data) !== env.cs) return { corrupted: true };
        return { ok: true, state: migrateState(JSON.parse(env.data)) };
      }
      if (env && typeof env === 'object') return { ok: true, state: migrateState(env) };
    } catch {}
    return { corrupted: true };
  }

  const SaveManager = {
    SCHEMA_VERSION,
    SLOTS,
    SURVEYOR_PERKS,
    createDefaultState,
    migrateState,
    getMeta() {
      const raw = safeStorageGet(META_KEY);
      try { return raw ? JSON.parse(raw) : { lastSlot: null }; } catch { return { lastSlot: null }; }
    },
    setMeta(meta) { safeStorageSet(META_KEY, JSON.stringify(meta)); },

    save(slotId, state, { isBackup = false } = {}) {
      if (!SLOTS.includes(slotId)) slotId = 'slot_1';
      state.savedAt = Date.now();
      state.schemaVersion = SCHEMA_VERSION;
      const key = PREFIX + slotId;
      if (!isBackup) {
        const prev = safeStorageGet(key);
        if (prev && unpackPayload(prev)?.ok) safeStorageSet(key + '_backup', prev);
      }
      const ok = safeStorageSet(key, packPayload(state));
      if (ok) {
        const meta = this.getMeta();
        meta.lastSlot = slotId;
        this.setMeta(meta);
        window.GameEvents?.emit('save:written', { slotId, savedAt: state.savedAt });
      }
      return ok;
    },

    load(slotId) {
      const key = PREFIX + slotId;
      const primary = unpackPayload(safeStorageGet(key));
      if (primary?.ok) return { ok: true, state: primary.state, recovered: false };
      if (primary?.corrupted) {
        const bak = unpackPayload(safeStorageGet(key + '_backup'));
        if (bak?.ok) {
          safeStorageSet(key, packPayload(bak.state));
          return { ok: true, state: bak.state, recovered: true };
        }
        return { ok: false, corrupted: true };
      }
      return { ok: false, empty: true };
    },

    listSlots() {
      return SLOTS.map(id => {
        const res = this.load(id);
        if (!res.ok) return { id, empty: !res.corrupted, corrupted: !!res.corrupted };
        const s = res.state;
        return {
          id, empty: false, recovered: res.recovered,
          slotName: s.slotName || id,
          playerName: s.player.name,
          region: s.player.region,
          day: s.time.day,
          act: s.story?.act || 1,
          rank: s.rank?.level || 1,
          echoes: s.echoes.length,
          chests: s.chests.length,
          coins: s.coins,
          savedAt: s.savedAt,
          playTimeSec: s.playTimeSec || 0,
        };
      });
    },

    deleteSlot(slotId) {
      safeStorageDel(PREFIX + slotId);
      safeStorageDel(PREFIX + slotId + '_backup');
    },

    exportSlot(slotId) {
      const res = this.load(slotId);
      if (!res.ok) return null;
      return JSON.stringify(res.state, null, 2);
    },

    importJSON(slotId, jsonStr) {
      const parsed = unpackPayload(jsonStr);
      if (!parsed || !parsed.ok) return { ok: false, error: 'Invalid or corrupted save file.' };
      this.save(slotId, parsed.state);
      return { ok: true, state: parsed.state };
    },

    hasAnySave() {
      return this.listSlots().some(s => !s.empty && !s.corrupted);
    },

    getMostRecentSlot() {
      const meta = this.getMeta();
      if (meta.lastSlot && this.load(meta.lastSlot).ok) return meta.lastSlot;
      const valid = this.listSlots().filter(s => !s.empty && !s.corrupted).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
      return valid[0]?.id || null;
    }
  };

  window.SaveManager = SaveManager;
})();


