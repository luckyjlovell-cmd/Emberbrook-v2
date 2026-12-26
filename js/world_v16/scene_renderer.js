// Dynamic Time-of-Day Projected Sprite-Silhouette Shadow Engine (v10 Master Polish)
(function () {
  const _silCache = new Map();
  let _sunState = { skewX: -0.52, scaleY: 0.34, skewY: 0.05, alphaMul: 1.0 };

  function getSilhouette(img, key) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return null;
    const k = key || img.src || img;
    let c = _silCache.get(k);
    if (c) return c;
    c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const sctx = c.getContext('2d');
    sctx.drawImage(img, 0, 0);
    sctx.globalCompositeOperation = 'source-in';
    sctx.fillStyle = '#0d1613';
    sctx.fillRect(0, 0, c.width, c.height);
    _silCache.set(k, c);
    return c;
  }

  window.LARKFEN_SHADOWS = {
    setSunFromHour(hr) {
      const h = ((hr % 24) + 24) % 24;
      if (h >= 6 && h <= 19) {
        const t = (h - 12.5) / 6.5;
        const absT = Math.abs(t);
        _sunState.skewX = -t * 0.72;
        _sunState.scaleY = 0.27 + absT * 0.16;
        _sunState.skewY = 0.04 + absT * 0.03;
        _sunState.alphaMul = 1.05 - absT * 0.28;
      } else {
        _sunState.skewX = -0.18;
        _sunState.scaleY = 0.24;
        _sunState.skewY = 0.03;
        _sunState.alphaMul = 0.52;
      }
    },

    drawSprite(ctx, img, x, y, drawX, drawY, w, h, opts = {}) {
      const sil = getSilhouette(img, opts.key);
      if (!sil) return;
      const fx = opts.flipX ? -1 : 1;
      const sway = opts.sway || 0;
      const baseAlpha = opts.alpha !== undefined ? opts.alpha : 0.30;
      const alpha = Math.max(0.08, Math.min(0.42, baseAlpha * _sunState.alphaMul));
      const tallScale = opts.isTall ? 0.84 : 1.0;
      const skewX = (opts.skewX !== undefined ? opts.skewX : _sunState.skewX) * tallScale;
      const scaleY = (opts.scaleY !== undefined ? opts.scaleY : _sunState.scaleY) * tallScale;
      const skewY = opts.skewY !== undefined ? opts.skewY : _sunState.skewY;
      const ox = opts.ox !== undefined ? opts.ox : 2;
      const oy = opts.oy !== undefined ? opts.oy : 2;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x + ox, y + oy);
      ctx.transform(1, skewY, skewX + sway * 0.008, scaleY, 0, 0);
      if (fx === -1) ctx.scale(-1, 1);
      ctx.drawImage(sil, drawX, drawY, w, h);
      ctx.restore();
    },

    drawSheetFrame(ctx, sheet, sx, sy, sw, sh, x, y, drawX, drawY, drawW, drawH, opts = {}) {
      const sil = getSilhouette(sheet, opts.key);
      if (!sil) return;
      const fx = opts.flipX ? -1 : 1;
      const baseAlpha = opts.alpha !== undefined ? opts.alpha : 0.30;
      const alpha = Math.max(0.08, Math.min(0.40, baseAlpha * _sunState.alphaMul));
      const skewX = opts.skewX !== undefined ? opts.skewX : _sunState.skewX;
      const scaleY = opts.scaleY !== undefined ? opts.scaleY : _sunState.scaleY;
      const skewY = opts.skewY !== undefined ? opts.skewY : _sunState.skewY;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x + 2, y + 2);
      ctx.transform(1, skewY, skewX, scaleY, 0, 0);
      if (fx === -1) ctx.scale(-1, 1);
      ctx.drawImage(sil, sx, sy, sw, sh, drawX, drawY, drawW, drawH);
      ctx.restore();
    }
  };
})();

// Emberbrook: The Quiet Tide v1.0 — Full-World 12-Layer Y-Sorted Renderer
// Dynamically depth-sorts ALL independent objects (with natural flipX orientation), chests, echoes,
// forageables, animals, NPCs & player by ground-contact Y, with direct object/door/sprite highlighting.
(function () {
  class V16SceneRenderer {
    constructor(game) {
      this.game = game;
    }

    _drawDoorHighlight(ctx, obj, pulse) {
      const fx = obj.flipX ? -1 : 1;
      let cx, cy, dw, dh, skewY = 0;
      if (obj.templateId === 'cottage') {
        // Exact arched wooden door on the angled front wall of cottage.png (mirrored when flipX=true)
        cx = obj.x + 44 * fx;
        cy = obj.y - 34;
        dw = 26;
        dh = 40;
        skewY = -0.34 * fx;
      } else if (obj.templateId === 'lighthouse') {
        // Exact arched wooden door at the base of the keeper's cottage on lighthouse.png
        cx = obj.x - 58 * fx;
        cy = obj.y - 16;
        dw = 22;
        dh = 34;
        skewY = 0.24 * fx;
      } else if (obj.templateId === 'ruin_arch') {
        // Exact open stone archway center of ruin_arch.png
        cx = obj.x - 2 * fx;
        cy = obj.y - 54;
        dw = 54;
        dh = 80;
        skewY = 0;
      } else {
        cx = obj.x;
        cy = obj.y - 36;
        dw = 30;
        dh = 42;
      }

      ctx.save();
      ctx.translate(cx, cy);
      if (skewY) ctx.transform(1, skewY, 0, 1, 0, 0);

      // Warm golden interior light spilling through the doorway
      const rad = Math.max(dw, dh) * 0.82;
      const grad = ctx.createRadialGradient(0, 0, 3, 0, 0, rad);
      grad.addColorStop(0, `rgba(255, 238, 156, ${0.44 + pulse * 0.16})`);
      grad.addColorStop(0.55, `rgba(255, 208, 96, ${0.20 + pulse * 0.08})`);
      grad.addColorStop(1, 'rgba(255, 208, 96, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fill();

      // Crisp arched golden highlight hugging the exact doorway frame
      ctx.strokeStyle = `rgba(255, 236, 142, ${0.82 + pulse * 0.18})`;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = 'rgba(255, 214, 96, 0.95)';
      ctx.shadowBlur = 9 + pulse * 4;
      const x0 = -dw / 2, y0 = -dh / 2, r = dw / 2;
      ctx.beginPath();
      ctx.moveTo(x0, y0 + dh);
      ctx.lineTo(x0, y0 + r);
      ctx.arc(0, y0 + r, r, Math.PI, 0, false);
      ctx.lineTo(x0 + dw, y0 + dh);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    render(ctx, scene, timeSec) {
      const g = this.game;
      const st = g.state;
      const p = st.player;
      const images = g.images;
      const T = window.LARKFEN_V16_TEMPLATES.OBJECT_TEMPLATES;
      const nt = g.nearbyTarget;
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 5.2);

      // Identify which specific world object (if any) is currently targeted
      let highlightedObjId = null;
      let doorObjId = null;
      if (nt && nt.kind === 'landmark' && nt.data) {
        const oid = nt.data.objectId || null;
        if (nt.data.type === 'interior_door' && oid) {
          doorObjId = oid;
        } else if (oid) {
          highlightedObjId = oid;
        } else {
          let bestD = 70;
          for (const obj of (scene.objects || [])) {
            const d = Math.hypot(obj.x - nt.x, obj.y - nt.y);
            if (d < bestD) { bestD = d; highlightedObjId = obj.id; }
          }
        }
      }

      // LAYER 1: Clean bare base terrain
      const bg = images['map_' + scene.id];
      if (bg && bg.naturalWidth) {
        ctx.drawImage(bg, 0, 0, scene.w, scene.h);
      } else {
        ctx.fillStyle = '#4e7844';
        ctx.fillRect(0, 0, scene.w, scene.h);
      }

      // LAYER 1b: Authoritative visible routes. Every exit shown on the map
      // is backed by a real dirt trail, never a decorative path that ends nowhere.
      if (scene.routes && scene.routes.length) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const route of scene.routes) {
          if (!route.points || route.points.length < 2) continue;
          const width = route.width || 46;
          ctx.beginPath();
          ctx.moveTo(route.points[0].x, route.points[0].y);
          for (let i = 1; i < route.points.length; i++) ctx.lineTo(route.points[i].x, route.points[i].y);
          ctx.strokeStyle = 'rgba(58, 45, 30, 0.22)';
          ctx.lineWidth = width + 8;
          ctx.stroke();
          ctx.strokeStyle = route.color || '#b7a16f';
          ctx.lineWidth = width;
          ctx.stroke();
          ctx.strokeStyle = 'rgba(238, 217, 164, 0.34)';
          ctx.lineWidth = Math.max(8, width * 0.28);
          ctx.setLineDash([10, 14]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }

      // LAYER 2: Animated water surface strictly clipped to waterZones minus bridges/docks
      if (scene.waterZones && scene.waterZones.length && g.environment && typeof g.environment.drawAnimatedWater === 'function') {
        g.environment.drawAnimatedWater(ctx, scene, timeSec, st.time.weather, st.settings.reducedMotion, g.animals, null);
      } else if (scene.id === 'v16_plaza') {
        ctx.save();
        ctx.strokeStyle = 'rgba(215, 248, 255, 0.28)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 16; i++) {
          const rx = ((i * 94 + timeSec * 14) % (scene.w - 40)) + 20;
          const ry = 696 + (i % 3) * 18 + Math.sin(timeSec * 1.8 + i) * 2;
          const rw = 26 + (i % 4) * 8;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx + rw, ry);
          ctx.stroke();
        }
        ctx.restore();
      }

      // LAYER 3: Active A* path subtle breadcrumbs
      if (g.pathQueue && g.pathQueue.length) {
        ctx.fillStyle = 'rgba(255, 224, 130, 0.55)';
        for (const wp of g.pathQueue) {
          ctx.beginPath(); ctx.arc(wp.x, wp.y, 3, 0, Math.PI * 2); ctx.fill();
        }
      }

      // LAYER 4: Dynamic Time-of-Day Projected Silhouette Shadows + Sprint Dust Puffs
      if (window.LARKFEN_SHADOWS) {
        const sunHr = ((st.time?.minutes ?? 480) / 60) % 24;
        window.LARKFEN_SHADOWS.setSunFromHour(sunHr);
        for (const obj of (scene.objects || [])) {
          const tpl = T[obj.templateId];
          if (!tpl) continue;
          const img = images[tpl.assetKey];
          if (!img || !img.naturalWidth) continue;
          const sway = (tpl.anim && tpl.anim.type === 'sway' && !st.settings.reducedMotion)
            ? Math.sin(timeSec * tpl.anim.speed + obj.x * 0.02) * tpl.anim.amp
            : 0;
          const isTall = tpl.h >= 190;
          window.LARKFEN_SHADOWS.drawSprite(
            ctx, img, obj.x, obj.y,
            Math.round(-tpl.w * tpl.anchorX), Math.round(-tpl.h * tpl.anchorY),
            tpl.w, tpl.h,
            {
              key: tpl.assetKey,
              flipX: !!obj.flipX,
              sway,
              isTall,
              alpha: isTall ? 0.28 : 0.31,
              oy: 2
            }
          );
        }
      }
      if (g.dustPuffs && g.dustPuffs.length && !st.settings.reducedMotion) {
        ctx.save();
        for (const dp of g.dustPuffs) {
          const a = Math.max(0, (1 - dp.age / dp.life) * 0.36);
          ctx.fillStyle = `rgba(222, 204, 168, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(dp.x, dp.y, dp.r + dp.age * 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // LAYERS 6–8: Dynamic Y-Sorted Queue
      const drawQueue = [];

      // 6a. Independent transparent PNG objects (supports flipX + direct object/door highlighting!)
      for (const obj of (scene.objects || [])) {
        const tpl = T[obj.templateId];
        if (!tpl) continue;
        const isObjHl = (highlightedObjId === obj.id);
        const isDoorHl = (doorObjId === obj.id);
        drawQueue.push({
          sortY: obj.y,
          kind: 'object',
          draw: () => {
            const img = images[tpl.assetKey];
            if (!img || !img.naturalWidth) return;
            const fx = obj.flipX ? -1 : 1;
            const sway = (tpl.anim && tpl.anim.type === 'sway' && !st.settings.reducedMotion)
              ? Math.sin(timeSec * tpl.anim.speed + obj.x * 0.02) * tpl.anim.amp
              : 0;

            const drawSprite = () => {
              ctx.save();
              ctx.translate(obj.x, obj.y);
              if (sway) ctx.transform(1, 0, sway * 0.008, 1, 0, 0);
              if (fx === -1) ctx.scale(-1, 1);
              ctx.drawImage(img, Math.round(-tpl.w * tpl.anchorX), Math.round(-tpl.h * tpl.anchorY), tpl.w, tpl.h);
              ctx.restore();
            };

            if (isObjHl) {
              ctx.save();
              ctx.shadowColor = `rgba(255, 224, 112, ${0.85 + pulse * 0.15})`;
              ctx.shadowBlur = 14 + pulse * 6;
              drawSprite();
              ctx.shadowBlur = 6;
              drawSprite();
              ctx.restore();
            } else {
              drawSprite();
            }

            if (isDoorHl) {
              this._drawDoorHighlight(ctx, obj, pulse);
            }
          }
        });
      }

      // 6b. Uncollected Echoes (pure glowing orb — no ground circle!)
      for (const eid of (scene.echoes || [])) {
        if (st.echoes.includes(eid)) continue;
        const m = window.LARKFEN_WORLD.ECHO_MEMORIES[eid];
        if (!m) continue;
        const isHl = nt && nt.kind === 'echo' && nt.data && nt.data.id === m.id;
        drawQueue.push({
          sortY: m.y,
          kind: 'echo',
          draw: () => {
            const bob = st.settings.reducedMotion ? 0 : Math.sin(timeSec * 3.0 + m.x) * 3.2;
            const rad = isHl ? (25 + pulse * 5) : 19;
            const grad = ctx.createRadialGradient(m.x, m.y - 12 + bob, 2, m.x, m.y - 12 + bob, rad);
            grad.addColorStop(0, 'rgba(255,250,210,0.98)');
            grad.addColorStop(0.5, isHl ? 'rgba(255,220,110,0.72)' : 'rgba(255,206,104,0.45)');
            grad.addColorStop(1, 'rgba(255,206,104,0)');
            ctx.fillStyle = grad;
            ctx.beginPath(); ctx.arc(m.x, m.y - 12 + bob, rad, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fffef0';
            ctx.beginPath(); ctx.arc(m.x, m.y - 12 + bob, isHl ? 6 : 4.6, 0, Math.PI * 2); ctx.fill();
          }
        });
      }

      // 6c. Illustrated Chests (direct silhouette glow when targeted!)
      for (const ch of (scene.chests || [])) {
        const isOpen = st.chests.includes(ch.id);
        const style = ch.style || 'wood';
        const sprKey = `chest_${style}_${isOpen ? 'open' : 'closed'}`;
        const isHl = nt && nt.kind === 'chest' && nt.data && nt.data.id === ch.id;
        drawQueue.push({
          sortY: ch.y,
          kind: 'chest',
          draw: () => {
            const spr = images[sprKey] || images.chest_wood_closed || images.chest;
            if (!spr) return;
            if (window.LARKFEN_SHADOWS) {
              window.LARKFEN_SHADOWS.drawSprite(ctx, spr, ch.x, ch.y + 2, -18, -32, 36, 36, { key: sprKey, alpha: 0.32, scaleY: 0.36 });
            }
            if (isHl) {
              ctx.save();
              ctx.shadowColor = `rgba(255, 224, 112, ${0.9 + pulse * 0.1})`;
              ctx.shadowBlur = 12 + pulse * 5;
              ctx.drawImage(spr, ch.x - 18, ch.y - 30, 36, 36);
              ctx.shadowBlur = 5;
              ctx.drawImage(spr, ch.x - 18, ch.y - 30, 36, 36);
              ctx.restore();
            } else {
              ctx.drawImage(spr, ch.x - 18, ch.y - 30, 36, 36);
            }
          }
        });
      }

      // 6d. Physical Environmental Resource Sources (clean sprites, natural mossy log, zero road clutter)
      for (const fg of (scene.forageables || [])) {
        const rs = st.resourceStates?.[fg.id];
        const depleted = rs ? ((st.time?.day || 1) < (rs.depletedUntilDay || 0)) : st.foragePicked.includes(fg.id);
        const isHl = !depleted && nt && nt.kind === 'forage' && nt.data && nt.data.id === fg.id;
        const rustle = (g.rustleNodeId === fg.id && g.rustleTimer > 0) ? Math.sin(timeSec * 36) * 2.5 : 0;
        drawQueue.push({
          sortY: fg.y,
          kind: 'forage',
          draw: () => {
            const item = fg.item || '';
            const bushImg = g.images?.v16_bush_flowers;
            const hiveImg = g.images?.v16_beehives;
            const crateImg = g.images?.v16_barrel_crates;

            ctx.save();
            if (depleted) {
              ctx.globalAlpha = 0.62;
              ctx.filter = 'saturate(0.45) brightness(0.9)';
            } else if (isHl) {
              ctx.shadowColor = 'rgba(255, 232, 128, 0.96)';
              ctx.shadowBlur = 10 + pulse * 4;
            }

            if (item === 'wild_honey' && hiveImg && hiveImg.complete && hiveImg.naturalWidth) {
              const dw = 48, dh = Math.round(hiveImg.naturalHeight * (48 / hiveImg.naturalWidth));
              if (window.LARKFEN_SHADOWS) window.LARKFEN_SHADOWS.drawSprite(ctx, hiveImg, fg.x + rustle, fg.y, dw, dh, false, 0, depleted ? 0.5 : 0.78);
              ctx.drawImage(hiveImg, Math.round(fg.x - dw / 2 + rustle), Math.round(fg.y - dh + 4), dw, dh);
            } else if (item === 'honeycrisp' && crateImg && crateImg.complete && crateImg.naturalWidth) {
              const dw = 44, dh = Math.round(crateImg.naturalHeight * (44 / crateImg.naturalWidth));
              if (window.LARKFEN_SHADOWS) window.LARKFEN_SHADOWS.drawSprite(ctx, crateImg, fg.x + rustle, fg.y, dw, dh, false, 0, depleted ? 0.5 : 0.78);
              ctx.drawImage(crateImg, Math.round(fg.x - dw / 2 + rustle), Math.round(fg.y - dh + 4), dw, dh);
            } else if (item === 'cedar_wood') {
              const x = Math.round(fg.x + rustle), y = Math.round(fg.y);
              ctx.fillStyle = 'rgba(16, 26, 14, 0.34)';
              ctx.beginPath(); ctx.ellipse(x + 2, y + 3, 25, 6.5, 0.08, 0, Math.PI * 2); ctx.fill();
              ctx.translate(x, y);
              ctx.rotate(0.08);
              ctx.beginPath();
              ctx.moveTo(-23, -4);
              ctx.quadraticCurveTo(-6, -13, 18, -10);
              ctx.quadraticCurveTo(23, -4, 18, 3);
              ctx.quadraticCurveTo(-5, 6, -23, 1);
              ctx.closePath();
              ctx.fillStyle = '#382315'; ctx.fill();
              ctx.lineWidth = 1.6; ctx.strokeStyle = '#24150c'; ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(-21, -3);
              ctx.quadraticCurveTo(-5, -11, 16, -8.5);
              ctx.quadraticCurveTo(19, -4, 16, 1.5);
              ctx.quadraticCurveTo(-5, 4, -21, 0);
              ctx.closePath();
              ctx.fillStyle = '#855736'; ctx.fill();
              ctx.fillStyle = '#b07b4f';
              ctx.beginPath(); ctx.ellipse(-2, -6, 15, 3, -0.06, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#d4a676'; ctx.beginPath(); ctx.ellipse(17.5, -3.5, 3.2, 5.2, 0, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#9c6c42'; ctx.beginPath(); ctx.ellipse(17.5, -3.5, 1.4, 2.4, 0, 0, Math.PI * 2); ctx.fill();
              if (!depleted) {
                ctx.fillStyle = '#5a8f38';
                ctx.beginPath(); ctx.arc(-11, -7, 5.2, 0, Math.PI * 2); ctx.arc(4, -9, 4.5, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#82b84c';
                ctx.beginPath(); ctx.arc(-12, -8.5, 3.2, 0, Math.PI * 2); ctx.arc(3, -10.2, 2.6, 0, Math.PI * 2); ctx.fill();
              }
            } else if (item === 'quartz_shard') {
              const x = Math.round(fg.x + rustle), y = Math.round(fg.y);
              ctx.fillStyle = 'rgba(18, 28, 22, 0.34)';
              ctx.beginPath(); ctx.ellipse(x + 2, y + 2, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
              ctx.translate(x, y);
              ctx.fillStyle = '#363b42'; ctx.beginPath(); ctx.ellipse(0, -5, 15, 8, 0, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#757d87'; ctx.beginPath(); ctx.ellipse(0, -6, 13, 6.5, 0, 0, Math.PI * 2); ctx.fill();
              if (!depleted) {
                ctx.fillStyle = '#7ce0ff'; ctx.beginPath(); ctx.moveTo(-6, -7); ctx.lineTo(-2, -19); ctx.lineTo(2, -7); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#c9f6ff'; ctx.beginPath(); ctx.moveTo(3, -6); ctx.lineTo(8, -16); ctx.lineTo(11, -6); ctx.closePath(); ctx.fill();
              }
            } else if (item === 'glowcap') {
              const x = Math.round(fg.x + rustle), y = Math.round(fg.y);
              ctx.fillStyle = 'rgba(16, 26, 20, 0.32)';
              ctx.beginPath(); ctx.ellipse(x + 1, y + 2, 16, 5.5, 0, 0, Math.PI * 2); ctx.fill();
              ctx.translate(x, y);
              const caps = depleted ? [[-5, 0, 5]] : [[-8, 0, 6], [1, -3, 8], [9, 1, 5]];
              for (const [mx, my, mr] of caps) {
                ctx.fillStyle = '#dfd5c0'; ctx.fillRect(mx - 1.5, my - 6, 3.5, 6);
                ctx.fillStyle = depleted ? '#5d7c85' : '#4ad6cf';
                ctx.beginPath(); ctx.arc(mx, my - 6, mr, Math.PI, 0); ctx.fill();
              }
            } else if (bushImg && bushImg.complete && bushImg.naturalWidth) {
              const dw = 46, dh = Math.round(bushImg.naturalHeight * (46 / bushImg.naturalWidth));
              const bx = Math.round(fg.x - dw / 2 + rustle), by = Math.round(fg.y - dh + 4);
              if (window.LARKFEN_SHADOWS) window.LARKFEN_SHADOWS.drawSprite(ctx, bushImg, fg.x + rustle, fg.y, dw, dh, false, 0, depleted ? 0.5 : 0.78);
              ctx.drawImage(bushImg, bx, by, dw, dh);
              if (!depleted && item === 'sunberry') {
                for (const [rx, ry] of [[-10, -16], [-2, -22], [8, -15], [-6, -9], [4, -10], [11, -20]]) {
                  ctx.fillStyle = '#5c1414'; ctx.fillRect(fg.x + rustle + rx - 1, fg.y + ry - 1, 5, 5);
                  ctx.fillStyle = '#e03a32'; ctx.fillRect(fg.x + rustle + rx, fg.y + ry, 3, 3);
                }
              }
            }
            ctx.restore();
          }
        });
      }

      // 6d-2. Emberbrook v2.0 Directional Wooden Road Signposts
      for (const sg of (scene.signs || [])) {
        drawQueue.push({
          sortY: sg.y,
          kind: 'sign',
          draw: () => {
            const x = Math.round(sg.x), y = Math.round(sg.y);
            ctx.save();
            ctx.fillStyle = 'rgba(14, 22, 14, 0.38)';
            ctx.beginPath(); ctx.ellipse(x + 1, y + 2, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#3d2514'; ctx.fillRect(x - 3, y - 30, 6, 31);
            ctx.fillStyle = '#7c4f2b'; ctx.fillRect(x - 2, y - 29, 4, 29);
            ctx.fillStyle = '#2a180c';
            ctx.fillRect(x - 21, y - 31, 42, 4);
            ctx.fillStyle = '#2d1a0d';
            ctx.beginPath(); ctx.moveTo(x - 1, y - 26); ctx.lineTo(x + 14, y - 26); ctx.lineTo(x + 19, y - 22); ctx.lineTo(x + 14, y - 18); ctx.lineTo(x - 1, y - 18); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#b9834c';
            ctx.beginPath(); ctx.moveTo(x, y - 25); ctx.lineTo(x + 13, y - 25); ctx.lineTo(x + 17, y - 22); ctx.lineTo(x + 13, y - 19); ctx.lineTo(x, y - 19); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#2d1a0d';
            ctx.beginPath(); ctx.moveTo(x + 1, y - 16); ctx.lineTo(x - 14, y - 16); ctx.lineTo(x - 19, y - 12); ctx.lineTo(x - 14, y - 8); ctx.lineTo(x + 1, y - 8); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#a6713f';
            ctx.beginPath(); ctx.moveTo(x, y - 15); ctx.lineTo(x - 13, y - 15); ctx.lineTo(x - 17, y - 12); ctx.lineTo(x - 13, y - 9); ctx.lineTo(x, y - 9); ctx.closePath(); ctx.fill();
            const p = st.player;
            if (p && Math.hypot(p.x - sg.x, p.y - sg.y) < 130) {
              ctx.font = 'bold 10px system-ui, sans-serif';
              ctx.textAlign = 'center';
              const tw = ctx.measureText(sg.title || 'Sign').width + 10;
              ctx.fillStyle = 'rgba(18, 28, 34, 0.92)';
              ctx.fillRect(x - tw / 2, y - 48, tw, 15);
              ctx.strokeStyle = '#c9a15d'; ctx.lineWidth = 1;
              ctx.strokeRect(x - tw / 2, y - 48, tw, 15);
              ctx.fillStyle = '#ffe7a8';
              ctx.fillText(sg.title || 'Sign', x, y - 37);
            }
            ctx.restore();
          }
        });
      }

      // 6e. Animals & Cat Follower (direct golden glow when pettable target!)
      for (const a of (g.animals || [])) {
        if (a.region !== scene.id) continue;
        if (a.id === 'cat_pippin' && st.worldFlags.catFollowing) continue;
        const isHl = nt && nt.kind === 'animal' && nt.data && nt.data.id === a.id;
        drawQueue.push({
          sortY: a.y,
          kind: 'animal',
          draw: () => {
            if (isHl) {
              ctx.save();
              ctx.shadowColor = 'rgba(255, 224, 116, 0.95)';
              ctx.shadowBlur = 12 + pulse * 4;
              g.anim.drawAnimal(ctx, images, a, st.settings.reducedMotion);
              ctx.restore();
            } else {
              g.anim.drawAnimal(ctx, images, a, st.settings.reducedMotion);
            }
          }
        });
      }
      if (st.worldFlags.catFollowing && images.cat) {
        drawQueue.push({
          sortY: g.catFollower.y,
          kind: 'cat',
          draw: () => {
            if (window.LARKFEN_SHADOWS) {
              window.LARKFEN_SHADOWS.drawSprite(ctx, images.cat, g.catFollower.x, g.catFollower.y + 1, -13, -22, 26, 24, { key: 'cat', flipX: g.catFollower.facing === 'left', alpha: 0.28 });
            }
            ctx.save();
            ctx.translate(g.catFollower.x, g.catFollower.y);
            if (g.catFollower.facing === 'left') ctx.scale(-1, 1);
            ctx.drawImage(images.cat, -13, -22, 26, 24);
            ctx.restore();
          }
        });
      }

      // 6f. v16.3 4-Direction Sprite-Sheet NPCs (direct golden sprite glow when targeted!)
      const coveredNpcIds = new Set();
      if (g.v16Npcs) {
        const regV16Npcs = g.v16Npcs.getRegionNpcs(scene.id);
        for (const npc of regV16Npcs) {
          coveredNpcIds.add(npc.npcId);
          const isHl = nt && nt.kind === 'npc' && nt.data && nt.data.id === npc.npcId;
          drawQueue.push({
            sortY: npc.y,
            kind: 'npc',
            draw: () => {
              if (isHl) {
                ctx.save();
                ctx.shadowColor = 'rgba(255, 226, 120, 0.95)';
                ctx.shadowBlur = 12 + pulse * 5;
                g.v16Npcs.drawNpc(ctx, npc, images);
                ctx.restore();
              } else {
                g.v16Npcs.drawNpc(ctx, npc, images);
              }
            }
          });
        }
      }

      // 6g. Standard region NPCs (direct golden sprite glow when targeted!)
      for (const n of (g.npcs || [])) {
        if (n.region !== scene.id || coveredNpcIds.has(n.id)) continue;
        const isHl = nt && nt.kind === 'npc' && nt.data && nt.data.id === n.id;
        drawQueue.push({
          sortY: n.y,
          kind: 'npc',
          draw: () => {
            if (isHl) {
              ctx.save();
              ctx.shadowColor = 'rgba(255, 226, 120, 0.95)';
              ctx.shadowBlur = 12 + pulse * 5;
              g.anim.drawNPC(ctx, images, n, Math.hypot(p.x - n.x, p.y - n.y), st.settings.reducedMotion);
              ctx.restore();
            } else {
              g.anim.drawNPC(ctx, images, n, Math.hypot(p.x - n.x, p.y - n.y), st.settings.reducedMotion);
            }
          }
        });
      }

      // 6h. Player
      drawQueue.push({
        sortY: p.y,
        kind: 'player',
        draw: () => {
          const isMoving = g.walkPhase > 0;
          const isSpr = g.sprinting || g.sprintToggled || g.sprintBuffTimer > 0;
          ctx.save();
          g.anim.drawPlayer(ctx, images, p, g.walkPhase, isMoving, isSpr, st.settings.reducedMotion);
          ctx.restore();
        }
      });

      // Strict ground-contact depth sort
      drawQueue.sort((a, b) => a.sortY - b.sortY);
      for (const item of drawQueue) item.draw();

      // LAYER 9: Non-object landmarks (e.g. Fishing Dock water shimmer or Lore/Note sparkle — NO yellow ground circle!)
      if (nt && nt.kind === 'landmark' && !highlightedObjId && !doorObjId) {
        ctx.save();
        const grad = ctx.createRadialGradient(nt.x, nt.y - 10, 2, nt.x, nt.y - 10, 22 + pulse * 5);
        grad.addColorStop(0, `rgba(255, 240, 168, ${0.65 + pulse * 0.25})`);
        grad.addColorStop(0.55, `rgba(255, 210, 108, ${0.28 + pulse * 0.12})`);
        grad.addColorStop(1, 'rgba(255, 210, 108, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(nt.x, nt.y - 10, 22 + pulse * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff9d6';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(nt.data?.type === 'fish' ? '🎣' : '✦', nt.x, nt.y - 6 - pulse * 2);
        ctx.restore();
      }

      // LAYER 10: Subtle evening/night lantern halos (mirrored ox when flipX is true!)
      const hrNow = ((st.time?.minutes ?? 480) / 60) % 24;
      let nightFactor = 0;
      if (hrNow >= 19.5 || hrNow < 5.5) nightFactor = 1.0;
      else if (hrNow >= 17.5 && hrNow < 19.5) nightFactor = (hrNow - 17.5) / 2.0;
      else if (hrNow >= 5.5 && hrNow < 7.2) nightFactor = 1.0 - (hrNow - 5.5) / 1.7;

      if (nightFactor > 0.04) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = nightFactor * 0.42;
        for (const obj of (scene.objects || [])) {
          const tpl = T[obj.templateId];
          if (!tpl || !tpl.light) continue;
          const lt = tpl.light;
          const flick = lt.flicker ? (0.92 + Math.sin(timeSec * 4.8 + obj.x * 0.13) * 0.08) : 1;
          const lx = obj.x + (obj.flipX ? -(lt.ox || 0) : (lt.ox || 0));
          const ly = obj.y + (lt.oy || 0);
          const rad = lt.r * 0.72 * flick;
          const grad = ctx.createRadialGradient(lx, ly, 2, lx, ly, rad);
          grad.addColorStop(0, lt.color);
          grad.addColorStop(1, 'rgba(255,200,110,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(lx, ly, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // LAYER 10b: Ambient particles
      if (!st.settings.reducedMotion && scene.type === 'exterior') {
        const night = g.isNight();
        for (const pt of (g.particles || [])) {
          if (st.time.weather === 'Rain') {
            ctx.strokeStyle = 'rgba(180,220,255,0.45)';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(pt.x - 4, pt.y + 12); ctx.stroke();
          } else if (night && pt.kind === 'firefly') {
            ctx.fillStyle = `rgba(255,235,130,${0.4 + 0.5 * Math.sin(pt.phase * 2)})`;
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2); ctx.fill();
          } else if (!night && pt.kind === 'butterfly') {
            ctx.fillStyle = 'rgba(255,220,165,0.75)';
            ctx.fillRect(pt.x, pt.y, 3, 2);
          }
        }
      }

      // LAYER 10c: Dynamic Day-Night Cycle & Mist Lighting
      if (scene.id !== 'v16_plaza' && typeof g._drawLighting === 'function') {
        g._drawLighting(ctx, scene);
      }

      // LAYER 11: Exit label pills
      for (const ex of (scene.exits || [])) {
        if (scene.id !== 'v16_plaza' && Math.hypot(p.x - ex.x, p.y - ex.y) > 150) continue;
        ctx.save();
        ctx.font = '600 12px system-ui, -apple-system, sans-serif';
        const tw = ctx.measureText(ex.label).width;
        const ey = Math.max(20, Math.min(scene.h - 20, ex.y - (ex.y > scene.h - 40 ? 22 : 0)));
        const exX = Math.max(tw / 2 + 16, Math.min(scene.w - tw / 2 - 16, ex.x));
        ctx.fillStyle = 'rgba(18, 25, 22, 0.82)';
        ctx.beginPath();
        ctx.roundRect(exX - tw / 2 - 10, ey - 12, tw + 20, 24, 10);
        ctx.fill();
        ctx.strokeStyle = 'rgba(244, 201, 107, 0.55)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#ffe9b0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ex.label, exX, ey);
        ctx.restore();
      }

      // LAYER 12: Optional F8 Scene Editor overlay
      if (g.v16Editor && g.v16Editor.active) {
        g.v16Editor.drawOverlay(ctx);
      }
    }
  }

  window.LARKFEN_V16_RENDERER = { V16SceneRenderer };
})();
