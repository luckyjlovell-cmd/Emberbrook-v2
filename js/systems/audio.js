// Emberbrook: The Quiet Tide v1.0.3 — Multi-Voice Cozy RPG Soundtrack Engine
// 5 Acoustic Instruments (Flute/Ocarina, Harp/Lute Pluck, Celesta, Upright Bass, Folk Percussion)
// + Warm Stereo Echo/Reverb Bus + 9 Multi-Section 64-Step Compositions + Dynamic Night & Weather
(function () {
  const _ = null; // musical rest

  // Helper: scale degree (semitones from root) -> Hz
  function midiFreq(rootHz, semi) {
    return rootHz * Math.pow(2, semi / 12);
  }

  // 9 Rich Multi-Section 64-Step Compositions (8 bars of 8 eighth-notes each: A-Section [0..31] + B-Section [32..63])
  // Chords: 16 entries (1 per half-bar = 4 steps) -> [rootSemi, thirdSemi, fifthSemi, seventhOrOctSemi]
  const THEMES = {
    // 1. Title Screen — Nostalgic Coastal Waltz in C Major (Warm Flute + Flowing Harp)
    title: {
      root: 261.63, bpm: 94, leadInst: 'flute', harmInst: 'celesta', arpInst: 'harp', perc: 'none',
      chords: [
        [0,4,7,12], [0,4,7,11], [9,12,16,21], [9,12,16,19],
        [5,9,12,17], [5,9,12,16], [7,11,14,19], [7,11,14,17],
        [4,7,11,16], [9,12,16,19], [2,5,9,14], [7,11,14,19],
        [5,9,12,16], [4,7,12,16], [2,7,11,14], [0,4,7,12]
      ],
      melody: [
        12,_,14,16, 19,_,16,14, 12,_,16,14, 12,_,9,_,
        9,_,12,14, 16,_,14,12, 14,_,_,_, 11,_,7,_,
        16,_,19,16, 14,_,12,9, 14,_,16,14, 11,_,7,_,
        12,_,16,19, 21,_,19,16, 14,_,12,11, 12,_,_,_
      ],
      counter: [
        _,_,7,_, _,12,_,_, _,_,9,_, _,7,_,_,
        _,_,5,_, _,9,_,_, _,_,7,_, _,4,_,_,
        _,_,11,_, _,9,_,_, _,_,9,_, _,7,_,_,
        _,_,9,_, _,12,_,_, _,_,7,_, _,4,_,_
      ]
    },

    // 2. Emberbrook Square — Bright, Cozy Stardew-Style Morning Theme in G Major (114 BPM + Light Shaker & Drum)
    village: {
      root: 196.00, bpm: 114, leadInst: 'flute', harmInst: 'harp', arpInst: 'harp', perc: 'folk',
      chords: [
        [0,4,7,12], [7,11,14,19], [9,12,16,21], [4,7,11,16],
        [5,9,12,17], [0,4,7,12], [2,5,9,14], [7,11,14,19],
        [5,9,12,17], [7,11,14,19], [4,7,11,16], [9,12,16,19],
        [2,5,9,14], [5,9,12,16], [7,11,14,19], [0,4,7,12]
      ],
      melody: [
        12,14,16,_, 19,_,16,14, 12,_,9,12, 11,_,7,_,
        9,12,14,_, 16,_,12,_, 14,_,12,9, 14,_,_,_,
        17,_,16,14, 19,_,16,14, 16,_,14,12, 16,_,12,_,
        14,16,17,14, 16,_,12,9, 11,_,14,11, 12,_,_,_
      ],
      counter: [
        _,7,_,12, _,14,_,11, _,9,_,12, _,7,_,_,
        _,5,_,9, _,7,_,12, _,9,_,14, _,11,_,7,
        _,9,_,12, _,11,_,14, _,7,_,11, _,9,_,12,
        _,9,_,14, _,9,_,12, _,7,_,11, _,4,_,_
      ]
    },

    // 3. Briarwood Orchard — Bouncy Pastoral Folk Jig in D Major (122 BPM + Lively Pluck & Hand Drum)
    orchard: {
      root: 293.66, bpm: 122, leadInst: 'harp', harmInst: 'flute', arpInst: 'harp', perc: 'jig',
      chords: [
        [0,4,7,12], [0,4,7,12], [5,9,12,17], [7,11,14,19],
        [9,12,16,21], [5,9,12,16], [7,11,14,19], [0,4,7,12],
        [5,9,12,17], [0,4,7,12], [2,5,9,14], [7,11,14,19],
        [9,12,16,19], [5,9,12,17], [7,11,14,16], [0,4,7,12]
      ],
      melody: [
        12,_,14,16, 12,_,7,_, 9,12,14,12, 11,_,7,_,
        12,14,16,19, 17,_,14,12, 14,_,11,14, 12,_,_,_,
        17,_,16,14, 16,_,12,_, 14,12,9,12, 14,_,11,_,
        16,_,19,16, 17,_,14,12, 14,16,14,11, 12,_,_,_
      ],
      counter: [
        _,4,_,7, _,4,_,7, _,5,_,9, _,7,_,11,
        _,9,_,12, _,9,_,5, _,7,_,11, _,4,_,7,
        _,9,_,12, _,7,_,12, _,5,_,9, _,7,_,11,
        _,12,_,9, _,9,_,5, _,7,_,11, _,4,_,_
      ]
    },

    // 4. Mossveil Woods — Enchanting Mysterious Forest in A Dorian (96 BPM + Celesta Sparkles & Flute)
    woods: {
      root: 220.00, bpm: 96, leadInst: 'flute', harmInst: 'celesta', arpInst: 'harp', perc: 'soft',
      chords: [
        [0,3,7,12], [0,3,7,10], [5,9,12,17], [5,9,12,14],
        [3,7,10,15], [7,10,14,19], [2,5,9,14], [0,3,7,12],
        [5,9,12,16], [3,7,10,14], [2,5,9,12], [7,10,14,17],
        [0,3,7,10], [5,9,12,14], [7,10,14,19], [0,3,7,12]
      ],
      melody: [
        12,_,15,14, 12,_,7,_, 9,_,12,14, 12,_,9,_,
        15,_,14,12, 14,_,10,7, 9,_,12,10, 7,_,_,_,
        16,_,14,12, 15,_,14,10, 12,_,9,5, 10,_,7,_,
        12,14,15,_, 14,_,12,9, 10,_,14,10, 12,_,_,_
      ],
      counter: [
        _,_,19,_, _,_,15,_, _,_,17,_, _,_,14,_,
        _,_,19,_, _,_,17,_, _,_,14,_, _,_,15,_,
        _,_,21,_, _,_,19,_, _,_,17,_, _,_,14,_,
        _,_,19,_, _,_,17,_, _,_,14,_, _,_,12,_
      ]
    },

    // 5. Saltcrest Point — Sweeping Coastal Headland & Lighthouse Theme in E Minor / G Major (104 BPM)
    belfry: {
      root: 246.94, bpm: 104, leadInst: 'flute', harmInst: 'celesta', arpInst: 'harp', perc: 'folk',
      chords: [
        [0,3,7,12], [8,12,15,20], [3,7,10,15], [10,14,17,22],
        [5,8,12,17], [0,3,7,12], [2,5,10,14], [7,11,14,19],
        [3,7,10,15], [10,14,17,22], [8,12,15,19], [3,7,10,14],
        [5,8,12,15], [0,3,7,12], [7,10,14,17], [0,3,7,12]
      ],
      melody: [
        12,_,14,15, 19,_,15,14, 15,_,19,17, 14,_,10,_,
        12,_,15,17, 15,_,12,7, 10,_,14,12, 11,_,_,_,
        15,_,17,19, 22,_,19,17, 15,_,14,12, 15,_,10,_,
        12,14,15,17, 15,_,12,7, 10,_,14,10, 12,_,_,_
      ],
      counter: [
        _,7,_,12, _,12,_,15, _,10,_,15, _,10,_,14,
        _,8,_,12, _,7,_,12, _,10,_,14, _,7,_,11,
        _,10,_,15, _,14,_,17, _,12,_,15, _,10,_,14,
        _,8,_,12, _,7,_,12, _,10,_,14, _,7,_,_
      ]
    },

    // 6. Tide-Walker Sanctuary & Astral Vault — Ethereal Ancient Ruins in D Minor (82 BPM)
    ruins: {
      root: 196.00, bpm: 82, leadInst: 'celesta', harmInst: 'flute', arpInst: 'harp', perc: 'none',
      chords: [
        [0,3,7,12], [0,3,7,14], [8,12,15,19], [7,10,14,19],
        [5,8,12,17], [3,7,10,15], [2,5,9,14], [0,3,7,12],
        [10,14,17,22], [8,12,15,19], [7,10,14,17], [5,8,12,15],
        [3,7,10,14], [2,5,9,12], [7,11,14,19], [0,3,7,12]
      ],
      melody: [
        12,_,_,14, 15,_,14,12, 19,_,_,15, 14,_,_,_,
        12,_,15,17, 15,_,14,10, 12,_,9,_, 7,_,_,_,
        17,_,_,19, 15,_,14,12, 14,_,_,10, 12,_,8,_,
        10,_,14,15, 12,_,9,_, 11,_,14,11, 12,_,_,_
      ],
      counter: [
        _,7,_,12, _,7,_,14, _,12,_,15, _,10,_,14,
        _,8,_,12, _,7,_,10, _,5,_,9, _,3,_,7,
        _,14,_,17, _,12,_,15, _,10,_,14, _,8,_,12,
        _,7,_,10, _,5,_,9, _,7,_,11, _,3,_,_
      ]
    },

    // 7. Creekside Fishing — Sunny, Syncopated Relaxed Groove in F Major (104 BPM)
    fishing: {
      root: 261.63, bpm: 104, leadInst: 'harp', harmInst: 'flute', arpInst: 'harp', perc: 'folk',
      chords: [
        [0,4,7,11], [9,12,16,19], [2,5,9,12], [7,11,14,17],
        [0,4,7,11], [5,9,12,16], [2,5,9,12], [7,11,14,19],
        [5,9,12,16], [4,7,11,14], [2,5,9,12], [0,4,7,11],
        [5,9,12,16], [7,11,14,17], [0,4,7,11], [0,4,7,12]
      ],
      melody: [
        _,12,14,16, _,19,16,_, 14,_,12,9, 11,_,7,_,
        _,12,14,16, 17,_,16,12, 14,_,12,9, 14,_,_,_,
        16,_,17,16, 14,_,11,_, 12,_,14,12, 11,_,7,_,
        12,14,16,_, 19,_,17,14, 16,_,14,11, 12,_,_,_
      ],
      counter: [
        7,_,_,11, 9,_,_,12, 5,_,_,9, 7,_,_,11,
        7,_,_,11, 9,_,_,12, 5,_,_,9, 7,_,_,11,
        9,_,_,12, 7,_,_,11, 5,_,_,9, 4,_,_,7,
        9,_,_,12, 7,_,_,11, 4,_,_,7, 4,_,_,_
      ]
    },

    // 8. Tide-Chime Memory Vision — Warm Emotional Harp & Celesta in A Major (86 BPM)
    memory: {
      root: 329.63, bpm: 86, leadInst: 'celesta', harmInst: 'flute', arpInst: 'harp', perc: 'none',
      chords: [
        [0,4,7,11], [9,12,16,19], [5,9,12,16], [7,11,14,19],
        [4,7,11,16], [9,12,16,21], [2,5,9,14], [7,11,14,17],
        [5,9,12,16], [7,11,14,19], [0,4,7,12], [9,12,16,19],
        [2,5,9,12], [5,9,12,16], [7,11,14,19], [0,4,7,12]
      ],
      melody: [
        16,_,14,12, 16,_,12,_, 14,_,16,19, 14,_,_,_,
        16,_,19,21, 19,_,16,12, 14,_,12,9, 11,_,_,_,
        12,_,14,16, 19,_,16,14, 16,_,12,_, 14,_,12,9,
        12,_,14,16, 17,_,16,14, 14,_,12,11, 12,_,_,_
      ],
      counter: [
        _,_,7,_, _,_,9,_, _,_,9,_, _,_,11,_,
        _,_,11,_, _,_,12,_, _,_,9,_, _,_,7,_,
        _,_,9,_, _,_,11,_, _,_,7,_, _,_,9,_,
        _,_,9,_, _,_,12,_, _,_,11,_, _,_,7,_
      ]
    },

    // 9. Well-Spring Awakening & Finale — Triumphant Coastal Anthem in D Major (108 BPM)
    revelation: {
      root: 293.66, bpm: 108, leadInst: 'flute', harmInst: 'celesta', arpInst: 'harp', perc: 'folk',
      chords: [
        [0,4,7,12], [7,11,14,19], [9,12,16,21], [5,9,12,17],
        [0,4,7,12], [5,9,12,16], [2,5,9,14], [7,11,14,19],
        [5,9,12,17], [7,11,14,19], [9,12,16,21], [4,7,11,16],
        [5,9,12,17], [7,11,14,19], [0,4,7,12], [0,4,7,12]
      ],
      melody: [
        12,_,16,19, 21,_,19,16, 19,_,16,14, 17,_,16,14,
        16,_,12,16, 17,_,16,12, 14,_,16,14, 19,_,_,_,
        21,_,19,17, 19,_,16,14, 16,_,19,21, 19,_,16,_,
        17,_,19,21, 23,_,21,19, 24,_,_,_, 24,_,_,_
      ],
      counter: [
        _,7,_,12, _,11,_,14, _,12,_,16, _,9,_,12,
        _,7,_,12, _,9,_,12, _,9,_,14, _,11,_,14,
        _,12,_,17, _,14,_,19, _,12,_,16, _,11,_,16,
        _,12,_,17, _,14,_,19, _,12,_,16, _,12,_,_
      ]
    }
  };

  class AudioSystem {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.theme = 'village';
      this.isNight = false;
      this.weather = 'Clear';
      this.step = 0;
      this.nextNoteTime = 0;
      this.schedTimer = null;
      this.ambTimer = null;
      this.vols = { music: 0.48, sfx: 0.65, ambience: 0.50 };

      // Master & Effects Buses
      this.masterBus = null;
      this.musicBus = null;
      this.reverbSend = null;
      this.noiseBuf = null;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.enabled = true;

      // Build shared reusable white-noise buffer (1.5s) for percussion, rain & footsteps
      const sr = this.ctx.sampleRate;
      this.noiseBuf = this.ctx.createBuffer(1, Math.floor(sr * 1.5), sr);
      const nd = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

      // Master Compressor -> Destination (warm, cohesive mix, zero clipping!)
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 4;
      comp.attack.value = 0.008;
      comp.release.value = 0.22;
      comp.connect(this.ctx.destination);
      this.masterBus = comp;

      // Music Gain Bus
      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = this.vols.music;
      this.musicBus.connect(this.masterBus);

      // Warm Stereo Echo / Reverb Bus (dual cross-fed delays through 1800 Hz lowpass)
      const revIn = this.ctx.createGain();
      revIn.gain.value = 0.34;
      const d1 = this.ctx.createDelay(1.0); d1.delayTime.value = 0.24;
      const d2 = this.ctx.createDelay(1.0); d2.delayTime.value = 0.37;
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1750;
      const fb = this.ctx.createGain(); fb.gain.value = 0.32;
      revIn.connect(d1);
      d1.connect(lp);
      lp.connect(d2);
      d2.connect(fb);
      fb.connect(d1);
      lp.connect(this.musicBus);
      d2.connect(this.musicBus);
      this.reverbSend = revIn;

      this.nextNoteTime = this.ctx.currentTime + 0.08;
      this._startLoops();
    }

    setVolumes({ musicVol, sfxVol, ambienceVol }) {
      if (typeof musicVol === 'number') {
        this.vols.music = musicVol;
        if (this.musicBus && this.ctx) {
          this.musicBus.gain.setTargetAtTime(musicVol, this.ctx.currentTime, 0.05);
        }
      }
      if (typeof sfxVol === 'number') this.vols.sfx = sfxVol;
      if (typeof ambienceVol === 'number') this.vols.ambience = ambienceVol;
    }

    setTheme(themeName, isNight = false, weather = 'Clear') {
      const next = THEMES[themeName] ? themeName : 'village';
      if (this.theme !== next) {
        this.theme = next;
        this.step = 0;
      }
      this.isNight = isNight;
      this.weather = weather;
    }

    toggle() {
      if (!this.ctx) { this.init(); return true; }
      this.enabled = !this.enabled;
      if (this.enabled && this.ctx) this.nextNoteTime = this.ctx.currentTime + 0.06;
      return this.enabled;
    }

    _startLoops() {
      if (this.schedTimer) clearInterval(this.schedTimer);
      if (this.ambTimer) clearInterval(this.ambTimer);
      // High-precision lookahead scheduler (ticks every 50ms, schedules 160ms ahead)
      this.schedTimer = setInterval(() => this._scheduleMusic(), 50);
      this.ambTimer = setInterval(() => this._tickAmbience(), 1900);
    }

    // ====== 5 SYNTHESIZED ACOUSTIC INSTRUMENTS ======

    // 1. Warm Flute / Ocarina (gentle breath attack + soft 2nd harmonic + vibrato)
    _playFlute(freq, t, dur, vel = 0.14) {
      const ctx = this.ctx;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc1.type = 'sine'; osc1.frequency.setValueAtTime(freq, t);
      osc2.type = 'triangle'; osc2.frequency.setValueAtTime(freq * 2, t);
      const h2g = ctx.createGain(); h2g.gain.value = 0.14;

      // Subtle expressive vibrato on longer notes
      lfo.frequency.value = 5.2;
      lfoGain.gain.setValueAtTime(0, t);
      lfoGain.gain.linearRampToValueAtTime(freq * 0.006, t + Math.min(0.25, dur * 0.5));
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);

      flt.type = 'lowpass'; flt.frequency.value = 2400;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vel, t + 0.045);
      g.gain.setValueAtTime(vel * 0.88, t + Math.max(0.06, dur * 0.65));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.12);

      osc1.connect(flt);
      osc2.connect(h2g); h2g.connect(flt);
      flt.connect(g);
      g.connect(this.musicBus);
      g.connect(this.reverbSend);

      osc1.start(t); osc2.start(t); lfo.start(t);
      const end = t + dur + 0.15;
      osc1.stop(end); osc2.stop(end); lfo.stop(end);
    }

    // 2. Acoustic Harp / Lute Pluck (crisp transient + warm wooden decay)
    _playHarp(freq, t, dur, vel = 0.12) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(Math.min(4800, freq * 5.5), t);
      flt.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.6), t + dur);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vel, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.18);

      osc.connect(flt); flt.connect(g);
      g.connect(this.musicBus);
      g.connect(this.reverbSend);
      osc.start(t); osc.stop(t + dur + 0.22);
    }

    // 3. Crystalline Celesta / Music Box (pure bell shimmer for ruins, woods, night)
    _playCelesta(freq, t, dur, vel = 0.10) {
      const ctx = this.ctx;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g = ctx.createGain();
      const g2 = ctx.createGain();

      osc1.type = 'sine'; osc1.frequency.setValueAtTime(freq, t);
      osc2.type = 'sine'; osc2.frequency.setValueAtTime(freq * 3.0, t);
      g2.gain.setValueAtTime(vel * 0.22, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.25, dur * 0.45));

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vel, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.35);

      osc1.connect(g);
      osc2.connect(g2); g2.connect(this.musicBus);
      g.connect(this.musicBus);
      g.connect(this.reverbSend);
      osc1.start(t); osc2.start(t);
      osc1.stop(t + dur + 0.38); osc2.stop(t + dur + 0.38);
    }

    // 4. Warm Upright Acoustic Bass (filtered triangle + sub-sine)
    _playBass(freq, t, dur, vel = 0.18) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      flt.type = 'lowpass'; flt.frequency.value = 380;

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vel, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.1);

      osc.connect(flt); flt.connect(g);
      g.connect(this.musicBus);
      osc.start(t); osc.stop(t + dur + 0.14);
    }

    // 5. Soft Folk Percussion (warm hand drum + brushed shaker + woodblock)
    _playPerc(kind, t, vel = 0.08) {
      const ctx = this.ctx;
      if (kind === 'drum') {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(118, t);
        osc.frequency.exponentialRampToValueAtTime(52, t + 0.11);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vel, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
        osc.connect(g); g.connect(this.musicBus);
        osc.start(t); osc.stop(t + 0.16);
      } else if (kind === 'shaker' && this.noiseBuf) {
        const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 5200; hp.Q.value = 1.6;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vel * 0.45, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
        src.connect(hp); hp.connect(g); g.connect(this.musicBus);
        src.start(t, Math.random() * 0.8, 0.07);
      } else if (kind === 'wood') {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(680, t);
        osc.frequency.exponentialRampToValueAtTime(420, t + 0.035);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vel * 0.55, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        osc.connect(g); g.connect(this.musicBus);
        osc.start(t); osc.stop(t + 0.06);
      }
    }

    _playInst(name, freq, t, dur, vel) {
      if (name === 'flute') this._playFlute(freq, t, dur, vel);
      else if (name === 'celesta') this._playCelesta(freq, t, dur, vel);
      else this._playHarp(freq, t, dur, vel);
    }

    // ====== LOOKAHEAD MULTI-VOICE MUSIC SCHEDULER ======
    _scheduleMusic() {
      if (!this.ctx || !this.enabled || this.vols.music <= 0.01) return;
      if (this.ctx.state === 'suspended') return;
      const now = this.ctx.currentTime;
      if (this.nextNoteTime < now - 0.1) this.nextNoteTime = now + 0.04;

      const th = THEMES[this.theme] || THEMES.village;
      const lullaby = this.isNight && this.theme !== 'revelation' && this.theme !== 'memory';
      const effBpm = lullaby ? th.bpm * 0.82 : th.bpm;
      const eighthDur = 30 / effBpm; // seconds per 8th note

      while (this.nextNoteTime < now + 0.16) {
        const idx = this.step % 64;
        const barStep = idx % 8;
        const chordIdx = (idx >> 2) % th.chords.length;
        const chord = th.chords[chordIdx];
        const t = this.nextNoteTime;

        // Subtle cozy swing on off-beats
        const swingOffset = (idx % 2 === 1 && th.perc !== 'none') ? eighthDur * 0.08 : 0;
        const ts = t + swingOffset;

        // 1. Lead Melody (check how many rests follow to sustain cleanly!)
        const mNote = th.melody[idx];
        if (mNote !== null && mNote !== undefined) {
          let span = 1;
          while (span < 4 && th.melody[(idx + span) % 64] === null) span++;
          const leadInst = lullaby ? 'celesta' : th.leadInst;
          const leadVol = lullaby ? 0.10 : 0.135;
          this._playInst(leadInst, midiFreq(th.root, mNote), ts, eighthDur * span * 0.92, leadVol);
        }

        // 2. Counter-Melody / Harmony
        const cNote = th.counter[idx];
        if (cNote !== null && cNote !== undefined) {
          const hInst = lullaby ? 'harp' : th.harmInst;
          this._playInst(hInst, midiFreq(th.root, cNote), ts, eighthDur * 1.7, lullaby ? 0.055 : 0.075);
        }

        // 3. Flowing Harp Arpeggio (breathes across the 4 notes of the active chord)
        const arpSemi = chord[idx % chord.length];
        const arpVol = (idx % 4 === 0) ? 0.072 : 0.048;
        this._playInst(th.arpInst, midiFreq(th.root, arpSemi), ts, eighthDur * 1.45, lullaby ? arpVol * 0.78 : arpVol);

        // 4. Warm Upright Bass (root on beat 1, fifth on beat 3)
        if (barStep === 0 || barStep === 4) {
          const bassSemi = barStep === 0 ? chord[0] : chord[2];
          this._playBass(midiFreq(th.root * 0.5, bassSemi), t, eighthDur * 3.4, lullaby ? 0.12 : 0.17);
        }

        // 5. Soft Acoustic Folk Percussion (daytime only)
        if (!lullaby && th.perc !== 'none') {
          if (th.perc === 'folk') {
            if (barStep === 0 || barStep === 5) this._playPerc('drum', t, 0.09);
            if (barStep === 2 || barStep === 6) this._playPerc('shaker', ts, 0.07);
            if (barStep === 4) this._playPerc('wood', t, 0.06);
          } else if (th.perc === 'jig') {
            if (barStep === 0 || barStep === 3 || barStep === 6) this._playPerc('drum', t, 0.095);
            if (barStep === 2 || barStep === 4 || barStep === 7) this._playPerc('shaker', ts, 0.075);
          } else if (th.perc === 'soft') {
            if (barStep === 0) this._playPerc('drum', t, 0.055);
            if (barStep === 4) this._playPerc('shaker', ts, 0.045);
          }
        }

        this.step = (this.step + 1) % 64;
        this.nextNoteTime += eighthDur;
      }
    }

    // ====== LIVING ENVIRONMENTAL AMBIENCE ======
    _tickAmbience() {
      if (!this.ctx || !this.enabled || this.vols.ambience <= 0.01) return;
      const v = this.vols.ambience;
      const now = this.ctx.currentTime;
      if (this.weather === 'Rain') {
        this._playNoise(1.2, 0.026 * v, 980);
      } else if (this.theme === 'belfry') {
        // Gentle ocean surf wash + occasional distant harbor chime
        this._playNoise(1.1, 0.016 * v, 520);
        if (Math.random() < 0.28) this._playTone(587.33, 1.5, 0.022 * v, 'sine', 0.02);
      } else if (this.isNight) {
        // Soft summer crickets
        const base = 3650 + Math.random() * 350;
        this._playTone(base, 0.055, 0.010 * v, 'sine', 0.005);
        setTimeout(() => this._playTone(base + 110, 0.055, 0.008 * v, 'sine', 0.005), 85);
      } else if (Math.random() < 0.38) {
        // Warm morning songbird chirp
        const base = 1480 + Math.random() * 480;
        this._playTone(base, 0.08, 0.012 * v, 'sine', 0.01);
        setTimeout(() => this._playTone(base * 1.18, 0.1, 0.010 * v, 'sine', 0.01), 110);
      }
    }

    _playTone(freq, dur, vol, type = 'triangle', attack = 0.018) {
      if (!this.ctx || !this.enabled || vol <= 0.002) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol, now + attack);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g); g.connect(this.masterBus || this.ctx.destination);
        osc.start(now); osc.stop(now + dur + 0.04);
      } catch {}
    }

    _playNoise(dur, vol, cutoff = 1200) {
      if (!this.ctx || !this.enabled || vol <= 0.002 || !this.noiseBuf) return;
      try {
        const now = this.ctx.currentTime;
        const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const flt = this.ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = cutoff;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol, now + Math.min(0.08, dur * 0.25));
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(flt); flt.connect(g); g.connect(this.masterBus || this.ctx.destination);
        src.start(now, Math.random() * 0.2, dur + 0.04);
      } catch {}
    }

    footstep(surface = 'grass') {
      if (!this.ctx || !this.enabled || this.vols.sfx <= 0.01) return;
      const v = this.vols.sfx;
      if (surface === 'wood' || surface === 'interior') {
        this._playTone(135 + Math.random() * 25, 0.055, 0.042 * v, 'triangle', 0.003);
      } else if (surface === 'stone') {
        this._playNoise(0.032, 0.030 * v, 1900);
        this._playTone(280 + Math.random() * 40, 0.03, 0.020 * v, 'triangle', 0.002);
      } else if (surface === 'dirt') {
        this._playNoise(0.045, 0.026 * v, 720);
      } else if (surface === 'shallow_water') {
        this._playNoise(0.08, 0.038 * v, 1400);
      } else {
        this._playNoise(0.04, 0.018 * v, 480);
      }
    }

    sfx(type) {
      if (!this.ctx || !this.enabled || this.vols.sfx <= 0.01) return;
      const v = this.vols.sfx;
      if (type === 'click') this._playTone(640, 0.055, 0.068 * v, 'triangle', 0.004);
      else if (type === 'gate') this._playTone(210, 0.12, 0.08 * v, 'triangle', 0.006);
      else if (type === 'echo') [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => setTimeout(() => this._playTone(f, 0.58, 0.095 * v, 'sine', 0.01), i * 80));
      else if (type === 'puzzle') [392, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => setTimeout(() => this._playTone(f, 0.44, 0.095 * v, 'triangle', 0.01), i * 72));
      else if (type === 'lantern') [329.63, 440, 554.37, 659.25, 880].forEach((f, i) => setTimeout(() => this._playTone(f, 0.55, 0.09 * v, 'sine', 0.015), i * 88));
      else if (type === 'chest') [440, 554.37, 659.25, 880].forEach((f, i) => setTimeout(() => this._playTone(f, 0.42, 0.10 * v, 'triangle', 0.01), i * 70));
      else if (type === 'revelation') [293.66, 440, 587.33, 739.99, 880, 1174.66].forEach((f, i) => setTimeout(() => this._playTone(f, 0.72, 0.10 * v, 'sine', 0.015), i * 90));
      else if (type === 'splash') { this._playNoise(0.22, 0.11 * v, 1400); this._playTone(260, 0.14, 0.075 * v, 'sine', 0.005); }
      else if (type === 'bite') { this._playTone(740, 0.12, 0.13 * v, 'triangle', 0.004); setTimeout(() => this._playTone(980, 0.18, 0.13 * v, 'triangle', 0.004), 95); }
      else if (type === 'catch') [587.33, 739.99, 880, 1174.66].forEach((f, i) => setTimeout(() => this._playTone(f, 0.38, 0.11 * v, 'triangle', 0.01), i * 68));
      else if (type === 'fail') { this._playTone(240, 0.24, 0.08 * v, 'sawtooth', 0.01); setTimeout(() => this._playTone(185, 0.3, 0.08 * v, 'sawtooth', 0.01), 140); }
      else if (type === 'gather') { this._playNoise(0.14, 0.075 * v, 2100); setTimeout(() => this._playTone(520, 0.09, 0.055 * v, 'triangle', 0.006), 75); }
      else if (type === 'sit') { this._playTone(170, 0.09, 0.055 * v, 'sine', 0.005); setTimeout(() => this._playTone(220, 0.07, 0.04 * v, 'triangle', 0.005), 55); }
    }
  }

  window.AudioSystem = AudioSystem;
})();


