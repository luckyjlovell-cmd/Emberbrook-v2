// Emberbrook: The Quiet Tide v1.0 — Purposeful Velocity-Driven 4-Direction NPC Controller (Full World Rollout)
// Supports 4x4 directional sprite sheets (Row 0: South, Row 1: North, Row 2: East, Row 3: West; Col 0: Idle, Cols 1-3: Walk).
(function () {
  const DIR_ROW = { south: 0, north: 1, east: 2, west: 3 };
  const WALK_SEQ = [1, 2, 3, 2];

  class V16NpcController {
    constructor(physics, pathfinder) {
      this.physics = physics;
      this.pathfinder = pathfinder;
      this.allNpcs = this._createInitialNpcs();
      this.activeRegion = 'village';
    }

    _createInitialNpcs() {
      return [
        // === VILLAGE (Main World) — 4-Direction Mira & Pip ===
        {
          id: 'mira_village_v16',
          npcId: 'clara',
          region: 'village',
          name: 'Clara',
          role: 'Town Steward & Archivist',
          sheetKey: 'v16_sheet_mira',
          cellW: 64,
          cellH: 80,
          footY: 76,
          x: 618,
          y: 386,
          dir: 'east',
          moving: false,
          animDist: 0,
          speed: 56,
          pauseTimer: 1.5,
          waypointIdx: 0,
          routine: [
            { x: 672, y: 416, pause: 1.8, face: 'north', activity: 'Tending the Well-Spring' },
            { x: 778, y: 392, pause: 1.4, face: 'east',  activity: 'Checking SE Cobblestones' },
            { x: 778, y: 242, pause: 1.5, face: 'north', activity: 'Inspecting NE Lanterns' },
            { x: 566, y: 242, pause: 1.4, face: 'west',  activity: 'Reading the Notice Board' },
            { x: 566, y: 392, pause: 1.3, face: 'south', activity: 'Greeting Travelers' }
          ],
          path: []
        },
        {
          id: 'pip_village_v16',
          npcId: 'toby',
          region: 'village',
          name: 'Toby',
          role: 'Town Courier & Market Runner',
          sheetKey: 'v16_sheet_pip',
          cellW: 64,
          cellH: 80,
          footY: 76,
          x: 472,
          y: 312,
          dir: 'east',
          moving: false,
          animDist: 0,
          speed: 72,
          pauseTimer: 1.0,
          waypointIdx: 0,
          routine: [
            { x: 472, y: 312, pause: 1.2, face: 'east',  activity: 'Scouting the West Road' },
            { x: 874, y: 312, pause: 1.3, face: 'east',  activity: 'Checking Orchard Trail' },
            { x: 874, y: 432, pause: 1.1, face: 'south', activity: 'Watching the Brook' },
            { x: 472, y: 432, pause: 1.2, face: 'north', activity: 'Resting near West Bench' }
          ],
          path: []
        },

        // === WISHING WELL PLAZA PROTOTYPE (v16_plaza) ===
        {
          id: 'mira_v16',
          npcId: 'clara',
          region: 'v16_plaza',
          name: 'Clara',
          role: 'Town Steward',
          sheetKey: 'v16_sheet_mira',
          cellW: 64,
          cellH: 80,
          footY: 76,
          x: 672,
          y: 472,
          dir: 'north',
          moving: false,
          animDist: 0,
          speed: 58,
          pauseTimer: 1.4,
          waypointIdx: 0,
          routine: [
            { x: 672, y: 472, pause: 1.6, face: 'north', activity: 'Tending the Well-Spring' },
            { x: 778, y: 472, pause: 1.2, face: 'east',  activity: 'Checking SE Lamppost' },
            { x: 778, y: 312, pause: 1.4, face: 'north', activity: 'Inspecting NE Cobblestones' },
            { x: 564, y: 312, pause: 1.3, face: 'west',  activity: 'Checking NW Lamppost' },
            { x: 564, y: 472, pause: 1.2, face: 'south', activity: 'Greeting Travelers' }
          ],
          path: []
        },
        {
          id: 'pip_v16',
          npcId: 'toby',
          region: 'v16_plaza',
          name: 'Toby',
          role: 'Town Courier',
          sheetKey: 'v16_sheet_pip',
          cellW: 64,
          cellH: 80,
          footY: 76,
          x: 444,
          y: 432,
          dir: 'east',
          moving: false,
          animDist: 0,
          speed: 74,
          pauseTimer: 0.9,
          waypointIdx: 0,
          routine: [
            { x: 444, y: 432, pause: 1.1, face: 'south', activity: 'Resting near West Bench' },
            { x: 444, y: 368, pause: 0.8, face: 'east',  activity: 'Scouting West Path' },
            { x: 900, y: 368, pause: 1.2, face: 'east',  activity: 'Checking East Orchard Trail' },
            { x: 900, y: 558, pause: 1.3, face: 'south', activity: 'Watching the Brook' },
            { x: 444, y: 558, pause: 1.0, face: 'north', activity: 'Returning around Plaza' }
          ],
          path: []
        }
,
        // === HARBOR BEACH — Captain Mirelle (4-Dir Animated) ===
        {
          id: 'mirelle_beach_v16',
          npcId: 'mirelle',
          region: 'beach',
          name: 'Captain Mirelle',
          role: 'Tide-Watcher',
          sheetKey: 'v16_sheet_mira',
          cellW: 64,
          cellH: 80,
          footY: 76,
          x: 560,
          y: 415,
          dir: 'east',
          moving: false,
          animDist: 0,
          speed: 52,
          pauseTimer: 1.5,
          waypointIdx: 0,
          routine: [
            { x: 560, y: 415, pause: 2.5, face: 'east', activity: 'Checking the ocean dock' },
            { x: 740, y: 415, pause: 2.8, face: 'east', activity: 'Watching the tide line' },
            { x: 620, y: 360, pause: 2.2, face: 'south', activity: 'Mending coastal nets' }
          ],
          path: []
        },
        // === ECHOING CAVE — Garrick (4-Dir Animated) ===
        {
          id: 'garrick_cave_v16',
          npcId: 'garrick',
          region: 'cave',
          name: 'Garrick',
          role: 'Stonemason',
          sheetKey: 'v16_sheet_pip',
          cellW: 64,
          cellH: 80,
          footY: 76,
          x: 690,
          y: 355,
          dir: 'south',
          moving: false,
          animDist: 0,
          speed: 48,
          pauseTimer: 1.4,
          waypointIdx: 0,
          routine: [
            { x: 690, y: 355, pause: 2.6, face: 'south', activity: 'Inspecting quartz seams' },
            { x: 830, y: 355, pause: 2.4, face: 'east', activity: 'Checking minecart rails' },
            { x: 750, y: 430, pause: 2.2, face: 'west', activity: 'Trimming hanging lanterns' }
          ],
          path: []
        },
        // === AMBER MEADOWS — Fern (4-Dir Animated) ===
        {
          id: 'fern_meadow_v16',
          npcId: 'fern',
          region: 'meadow',
          name: 'Fern',
          role: 'Apothecary & Beekeeper',
          sheetKey: 'v16_sheet_mira',
          cellW: 64,
          cellH: 80,
          footY: 76,
          x: 470,
          y: 350,
          dir: 'west',
          moving: false,
          animDist: 0,
          speed: 52,
          pauseTimer: 1.2,
          waypointIdx: 0,
          routine: [
            { x: 470, y: 350, pause: 2.5, face: 'west', activity: 'Tending meadow beehives' },
            { x: 640, y: 390, pause: 2.4, face: 'south', activity: 'Gathering clover blossoms' },
            { x: 560, y: 470, pause: 2.6, face: 'east', activity: 'Checking wildflower beds' }
          ],
          path: []
        },
        // === SUNKEN GREENHOUSE — Lina (4-Dir Animated) ===
        {
          id: 'lina_greenhouse_v16',
          npcId: 'lina',
          region: 'greenhouse',
          name: 'Lina',
          role: 'Botanist',
          sheetKey: 'v16_sheet_mira',
          cellW: 64,
          cellH: 80,
          footY: 76,
          x: 520,
          y: 295,
          dir: 'south',
          moving: false,
          animDist: 0,
          speed: 50,
          pauseTimer: 1.3,
          waypointIdx: 0,
          routine: [
            { x: 520, y: 295, pause: 2.5, face: 'south', activity: 'Sketching rare ferns' },
            { x: 800, y: 295, pause: 2.6, face: 'south', activity: 'Cataloging moonpetals' },
            { x: 672, y: 540, pause: 2.2, face: 'north', activity: 'Tending fountain lilies' }
          ],
          path: []
        }
      ];
    }

    get npcs() {
      return this.allNpcs.filter(n => n.region === this.activeRegion);
    }

    getRegionNpcs(regionId) {
      if (regionId) this.activeRegion = regionId;
      return this.allNpcs.filter(n => n.region === regionId);
    }

    reset(regionId) {
      const fresh = this._createInitialNpcs();
      if (!regionId) {
        this.allNpcs = fresh;
      } else {
        this.activeRegion = regionId;
        this.allNpcs = this.allNpcs.filter(n => n.region !== regionId).concat(fresh.filter(n => n.region === regionId));
      }
    }

    facePoint(npc, tx, ty) {
      const dx = tx - npc.x, dy = ty - npc.y;
      if (Math.abs(dx) > Math.abs(dy)) npc.dir = dx >= 0 ? 'east' : 'west';
      else npc.dir = dy >= 0 ? 'south' : 'north';
    }

    update(scene, dt, player, dialogueOpen) {
      if (!scene || !scene.isV16Layered) return;
      const activeNpcs = this.getRegionNpcs(scene.id);
      for (const npc of activeNpcs) {
        if (dialogueOpen && Math.hypot(player.x - npc.x, player.y - npc.y) < 120) {
          npc.moving = false;
          this.facePoint(npc, player.x, player.y);
          continue;
        }

        if (npc.pauseTimer > 0) {
          npc.pauseTimer -= dt;
          npc.moving = false;
          if (npc.pauseTimer <= 0) {
            npc.waypointIdx = (npc.waypointIdx + 1) % npc.routine.length;
            const goal = npc.routine[npc.waypointIdx];
            const res = this.pathfinder.findPath(scene, npc.x, npc.y, goal.x, goal.y);
            npc.path = (res && res.ok && res.path.length) ? res.path : [{ x: goal.x, y: goal.y }];
          }
          continue;
        }

        if (!npc.path || !npc.path.length) {
          const goal = npc.routine[npc.waypointIdx];
          npc.pauseTimer = goal.pause || 1.2;
          npc.moving = false;
          if (goal.face) npc.dir = goal.face;
          continue;
        }

        const wp = npc.path[0];
        const dx = wp.x - npc.x, dy = wp.y - npc.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 6) {
          npc.path.shift();
          if (!npc.path.length) {
            const goal = npc.routine[npc.waypointIdx];
            npc.pauseTimer = goal.pause || 1.2;
            npc.moving = false;
            if (goal.face) npc.dir = goal.face;
          }
          continue;
        }

        const step = Math.min(npc.speed * dt, dist);
        const vx = (dx / dist) * step;
        const vy = (dy / dist) * step;
        const moved = this.physics.moveCircle(scene, npc.x, npc.y, vx, vy, 8);
        const actualDx = moved.x - npc.x;
        const actualDy = moved.y - npc.y;
        const actualStep = Math.hypot(actualDx, actualDy);

        npc.x = moved.x;
        npc.y = moved.y;

        if (actualStep > 0.15) {
          npc.moving = true;
          if (Math.abs(actualDx) > Math.abs(actualDy)) {
            npc.dir = actualDx >= 0 ? 'east' : 'west';
          } else {
            npc.dir = actualDy >= 0 ? 'south' : 'north';
          }
          npc.animDist += actualStep;
        } else {
          npc.moving = false;
          const goal = npc.routine[npc.waypointIdx];
          const res = this.pathfinder.findPath(scene, npc.x, npc.y, goal.x, goal.y);
          npc.path = (res && res.ok && res.path.length) ? res.path : [];
          if (!npc.path.length) npc.pauseTimer = 0.8;
        }
      }
    }

    drawNpc(ctx, npc, images) {
      const sheet = images[npc.sheetKey];
      if (!sheet || !sheet.naturalWidth) return;
      const row = DIR_ROW[npc.dir] ?? 0;
      const col = npc.moving ? WALK_SEQ[Math.floor(npc.animDist / 16) % WALK_SEQ.length] : 0;
      const sx = col * npc.cellW;
      const sy = row * npc.cellH;
      const drawW = 54;
      const drawH = 68;
      const anchorYRatio = npc.footY / npc.cellH;
      const dx = Math.round(npc.x - drawW / 2);
      const dy = Math.round(npc.y - drawH * anchorYRatio);

      ctx.save();
      if (window.LARKFEN_SHADOWS) {
        window.LARKFEN_SHADOWS.drawSheetFrame(ctx, sheet, sx, sy, npc.cellW, npc.cellH, npc.x, npc.y, dx - npc.x, dy - npc.y, drawW, drawH, { key: npc.sheetKey, alpha: 0.28 });
      }
      ctx.drawImage(sheet, sx, sy, npc.cellW, npc.cellH, dx, dy, drawW, drawH);

      ctx.font = '600 11px system-ui, -apple-system, sans-serif';
      const tw = ctx.measureText(npc.name).width;
      const px = Math.round(npc.x - tw / 2 - 6);
      const py = dy - 16;
      ctx.fillStyle = 'rgba(18, 24, 22, 0.72)';
      ctx.beginPath();
      ctx.roundRect(px, py, tw + 12, 16, 6);
      ctx.fill();
      ctx.fillStyle = '#f6e7c1';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(npc.name, npc.x, py + 8);
      ctx.restore();
    }
  }

  window.LARKFEN_V16_NPC = { V16NpcController, DIR_ROW };
})();


