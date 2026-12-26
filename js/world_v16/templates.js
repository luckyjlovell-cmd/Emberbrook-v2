// Lanterns of Larkfen v16.3 — Authoritative Reusable World Object Templates (Full World Rollout)
// Single source of truth for visual dimensions, ground-contact anchors, base/trunk-only footprints, shadows & animations.
(function () {
  const OBJECT_TEMPLATES = {
    // === STRUCTURES & LANDMARKS ===
    well: {
      id: 'well',
      name: 'Stone Wishing Well',
      category: 'structure',
      assetKey: 'v16_prop_well',
      w: 138,
      h: 184,
      anchorX: 0.5,
      anchorY: 0.89,
      footprint: { shape: 'circle', ox: 0, oy: -18, r: 44 },
      shadow: { rx: 56, ry: 22, oy: -2, opacity: 0.28 },
      occludes: true,
      light: { ox: 0, oy: -54, r: 120, color: 'rgba(255,222,128,0.34)', flicker: true },
      interact: { id: 'v16_well', r: 86, label: 'Wishing Well', action: 'Examine', type: 'well' }
    },
    cottage: {
      id: 'cottage',
      name: 'Thatched Cottage',
      category: 'structure',
      assetKey: 'v16_prop_cottage',
      w: 228,
      h: 230,
      anchorX: 0.5,
      anchorY: 0.88,
      // Blocks only the lower stone foundation, allowing players to walk behind the thatched roof eaves!
      footprint: { shape: 'rect', ox: -84, oy: -76, w: 168, h: 78 },
      shadow: { rx: 104, ry: 32, oy: 0, opacity: 0.28 },
      occludes: true,
      light: { ox: 22, oy: -48, r: 95, color: 'rgba(255,204,116,0.34)', flicker: true }
    },
    market_stall: {
      id: 'market_stall',
      name: 'Market Stall',
      category: 'structure',
      assetKey: 'v16_prop_market_stall',
      w: 158,
      h: 172,
      anchorX: 0.5,
      anchorY: 0.88,
      // Blocks only the wooden counter base, allowing walk-behind the striped awning!
      footprint: { shape: 'rect', ox: -62, oy: -56, w: 124, h: 58 },
      shadow: { rx: 72, ry: 24, oy: 2, opacity: 0.26 },
      occludes: true,
      light: { ox: 46, oy: -78, r: 78, color: 'rgba(255,212,126,0.30)', flicker: true }
    },
    windmill: {
      id: 'windmill',
      name: 'Highland Windmill',
      category: 'structure',
      assetKey: 'v16_prop_windmill',
      w: 196,
      h: 266,
      anchorX: 0.5,
      anchorY: 0.91,
      footprint: { shape: 'circle', ox: 0, oy: -28, r: 52 },
      shadow: { rx: 72, ry: 24, oy: -2, opacity: 0.30 },
      occludes: true,
      light: { ox: 0, oy: -46, r: 90, color: 'rgba(255,210,124,0.30)', flicker: true }
    },
    lighthouse: {
      id: 'lighthouse',
      name: 'Belfry Lighthouse',
      category: 'structure',
      assetKey: 'v16_prop_lighthouse',
      w: 198,
      h: 304,
      anchorX: 0.5,
      anchorY: 0.90,
      footprint: { shape: 'rect', ox: -76, oy: -68, w: 152, h: 72 },
      shadow: { rx: 92, ry: 28, oy: 2, opacity: 0.32 },
      occludes: true,
      light: { ox: -16, oy: -234, r: 175, color: 'rgba(255,228,142,0.46)', flicker: true }
    },
    ruin_arch: {
      id: 'ruin_arch',
      name: 'Mossy Ruin Arch',
      category: 'structure',
      assetKey: 'v16_prop_ruin_arch',
      w: 186,
      h: 181,
      anchorX: 0.5,
      anchorY: 0.90,
      footprint: { shape: 'rect', ox: -74, oy: -40, w: 148, h: 44 },
      shadow: { rx: 82, ry: 20, oy: 0, opacity: 0.26 },
      occludes: true,
      light: { ox: 0, oy: -54, r: 115, color: 'rgba(138,228,255,0.34)', flicker: true }
    },
    shrine_pedestal: {
      id: 'shrine_pedestal',
      name: 'Highland Shrine Pedestal',
      category: 'structure',
      assetKey: 'v16_prop_shrine_pedestal',
      w: 108,
      h: 146,
      anchorX: 0.5,
      anchorY: 0.88,
      footprint: { shape: 'circle', ox: 0, oy: -16, r: 34 },
      shadow: { rx: 46, ry: 18, oy: 0, opacity: 0.28 },
      occludes: true,
      light: { ox: 4, oy: -82, r: 112, color: 'rgba(255,224,136,0.42)', flicker: true }
    },

    // === OUTDOOR & INFRASTRUCTURE PROPS ===
    lamppost: {
      id: 'lamppost',
      name: 'Village Lamppost',
      category: 'outdoor',
      assetKey: 'v16_prop_lamppost',
      w: 32,
      h: 148,
      anchorX: 0.5,
      anchorY: 0.94,
      footprint: { shape: 'circle', ox: 0, oy: -4, r: 10 },
      shadow: { rx: 16, ry: 7, oy: 0, opacity: 0.30 },
      occludes: true,
      light: { ox: 0, oy: -118, r: 105, color: 'rgba(255,212,122,0.42)', flicker: true }
    },
    bench: {
      id: 'bench',
      name: 'Wooden Plaza Bench',
      category: 'outdoor',
      assetKey: 'v16_prop_bench',
      w: 78,
      h: 76,
      anchorX: 0.5,
      anchorY: 0.86,
      footprint: { shape: 'rect', ox: -32, oy: -18, w: 64, h: 22 },
      shadow: { rx: 38, ry: 12, oy: 2, opacity: 0.26 },
      occludes: true,
      interact: { id: 'v16_bench', r: 62, label: 'Plaza Bench', action: 'Rest', type: 'lore', text: 'Warm cedar planks overlook the valley square. You can hear the brook murmuring nearby.' }
    },
    fence_h: {
      id: 'fence_h',
      name: 'Picket Fence Segment',
      category: 'infrastructure',
      assetKey: 'v16_prop_fence_h',
      w: 116,
      h: 58,
      anchorX: 0.5,
      anchorY: 0.88,
      footprint: { shape: 'rect', ox: -54, oy: -12, w: 108, h: 14 },
      shadow: { rx: 56, ry: 7, oy: 2, opacity: 0.22 },
      occludes: true
    },
    notice_board: {
      id: 'notice_board',
      name: 'Village Notice Board',
      category: 'outdoor',
      assetKey: 'v16_prop_notice_board',
      w: 96,
      h: 91,
      anchorX: 0.5,
      anchorY: 0.90,
      footprint: { shape: 'rect', ox: -36, oy: -14, w: 72, h: 18 },
      shadow: { rx: 42, ry: 10, oy: 0, opacity: 0.26 },
      occludes: true,
      light: { ox: 36, oy: -42, r: 58, color: 'rgba(255,214,130,0.34)', flicker: true }
    },
    beehives: {
      id: 'beehives',
      name: 'Apiary Beehives',
      category: 'outdoor',
      assetKey: 'v16_prop_beehives',
      w: 118,
      h: 108,
      anchorX: 0.5,
      anchorY: 0.88,
      footprint: { shape: 'rect', ox: -48, oy: -32, w: 96, h: 36 },
      shadow: { rx: 54, ry: 18, oy: 2, opacity: 0.26 },
      occludes: true
    },
    barrel_crates: {
      id: 'barrel_crates',
      name: 'Barrels & Apple Crate',
      category: 'outdoor',
      assetKey: 'v16_prop_barrel_crates',
      w: 84,
      h: 92,
      anchorX: 0.5,
      anchorY: 0.88,
      footprint: { shape: 'circle', ox: 0, oy: -14, r: 28 },
      shadow: { rx: 38, ry: 15, oy: 2, opacity: 0.26 },
      occludes: true
    },

    // === VEGETATION (TRUNK-ONLY FOOTPRINTS — WALK FREELY BEHIND CANOPIES!) ===
    cherry_tree: {
      id: 'cherry_tree',
      name: 'Cherry Blossom Tree',
      category: 'vegetation',
      assetKey: 'v16_prop_cherry_tree',
      w: 213,
      h: 210,
      anchorX: 0.5,
      anchorY: 0.90,
      footprint: { shape: 'circle', ox: 0, oy: -8, r: 18 },
      shadow: { rx: 72, ry: 26, oy: -4, opacity: 0.24 },
      occludes: true,
      anim: { type: 'sway', amp: 1.6, speed: 1.3 }
    },
    oak_tree: {
      id: 'oak_tree',
      name: 'Meadow Oak Tree',
      category: 'vegetation',
      assetKey: 'v16_prop_oak_tree',
      w: 216,
      h: 210,
      anchorX: 0.5,
      anchorY: 0.91,
      footprint: { shape: 'circle', ox: 0, oy: -8, r: 20 },
      shadow: { rx: 76, ry: 26, oy: -4, opacity: 0.26 },
      occludes: true,
      anim: { type: 'sway', amp: 1.4, speed: 1.1 }
    },
    pine_tree: {
      id: 'pine_tree',
      name: 'Woodland Pine Tree',
      category: 'vegetation',
      assetKey: 'v16_prop_pine_tree',
      w: 132,
      h: 228,
      anchorX: 0.5,
      anchorY: 0.92,
      footprint: { shape: 'circle', ox: 0, oy: -8, r: 16 },
      shadow: { rx: 52, ry: 18, oy: -2, opacity: 0.26 },
      occludes: true,
      anim: { type: 'sway', amp: 1.2, speed: 1.2 }
    },
    apple_tree: {
      id: 'apple_tree',
      name: 'Orchard Apple Tree',
      category: 'vegetation',
      assetKey: 'v16_prop_apple_tree',
      w: 196,
      h: 205,
      anchorX: 0.5,
      anchorY: 0.91,
      footprint: { shape: 'circle', ox: 0, oy: -8, r: 18 },
      shadow: { rx: 68, ry: 24, oy: -4, opacity: 0.25 },
      occludes: true,
      anim: { type: 'sway', amp: 1.5, speed: 1.25 }
    },
    bush_flowers: {
      id: 'bush_flowers',
      name: 'Wildflower Bush',
      category: 'vegetation',
      assetKey: 'v16_prop_bush_flowers',
      w: 75,
      h: 64,
      anchorX: 0.5,
      anchorY: 0.86,
      footprint: { shape: 'circle', ox: 0, oy: -8, r: 22 },
      shadow: { rx: 32, ry: 12, oy: 0, opacity: 0.24 },
      occludes: true,
      anim: { type: 'sway', amp: 0.9, speed: 1.8 }
    }
  };

  function getObjectCollider(obj) {
    const tpl = OBJECT_TEMPLATES[obj.templateId];
    if (!tpl || !tpl.footprint) return null;
    const fp = tpl.footprint;
    const fx = !!obj.flipX;
    if (fp.shape === 'circle') {
      const ox = fx ? -(fp.ox || 0) : (fp.ox || 0);
      return {
        shape: 'circle',
        x: obj.x + ox,
        y: obj.y + (fp.oy || 0),
        r: fp.r,
        label: obj.label || tpl.name,
        objectId: obj.id
      };
    }
    const ox = fx ? -((fp.ox || 0) + fp.w) : (fp.ox || 0);
    return {
      shape: 'rect',
      x: obj.x + ox,
      y: obj.y + (fp.oy || 0),
      w: fp.w,
      h: fp.h,
      label: obj.label || tpl.name,
      objectId: obj.id
    };
  }

  window.LARKFEN_V16_TEMPLATES = {
    OBJECT_TEMPLATES,
    getObjectCollider
  };
})();


