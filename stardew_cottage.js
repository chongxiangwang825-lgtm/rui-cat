/* ==================== STARDEW VALLEY 16-BIT PIXEL COTTAGE ENGINE ==================== */
/* Lazy-loaded exclusively when opening 「崇宝的像素木屋」 so homepage cold-start stays ~100ms */
(function (global) {
  'use strict';

  const W = 800;
  const H = 600;

  const MAP_URLS = {
    interior: './sprites/stardew/map_interior.webp',
    farm: './sprites/stardew/map_farm.webp'
  };

  const OUTFIT_SPRITE_URLS = {
    butler: './sprites/stardew/px_butler.webp',
    maid: './sprites/stardew/px_maid.webp',
    default: './sprites/stardew/px_default.webp',
    pajama: './sprites/stardew/px_pajama.webp',
    sweater: './sprites/stardew/px_sweater.webp',
    farmer: './sprites/stardew/px_farmer.webp'
  };

  const CAT_SPRITE_URLS = {
    liuliu: './sprites/stardew/px_liuliu.webp',
    babao: './sprites/stardew/px_babao.webp',
    xiaoman: './sprites/stardew/px_xiaoman.webp'
  };

  // Exact 6 interactive Stardew farm plots on the cleaned lower-right fenced yard (800x600)
  const FARM_PLOTS = [
    { x: 446, y: 422, w: 66, h: 56 },
    { x: 527, y: 422, w: 66, h: 56 },
    { x: 608, y: 422, w: 66, h: 56 },
    { x: 446, y: 494, w: 66, h: 56 },
    { x: 527, y: 494, w: 66, h: 56 },
    { x: 608, y: 494, w: 66, h: 56 }
  ];

  // Interactive scene hotspots (800x600 logical coordinates)
  const HOTSPOTS = {
    interiorDoor: { x: 185, y: 524, w: 108, h: 72 },
    interiorBed: { x: 562, y: 218, w: 180, h: 212 },
    farmDoor: { x: 248, y: 288, w: 92, h: 98 },
    farmWell: { x: 682, y: 242, w: 96, h: 112 }
  };

  // Activity home targets for Chongbao (feet anchor x, y)
  const ACT_SPOTS = {
    interior: {
      writing: { x: 204, y: 396 },
      working: { x: 256, y: 390 },
      studying: { x: 146, y: 410 },
      daydream: { x: 428, y: 446 },
      resting: { x: 498, y: 454 },
      sleeping: { x: 646, y: 356 }
    },
    farm: {
      writing: { x: 424, y: 392 },
      working: { x: 388, y: 472 },
      studying: { x: 304, y: 266 },
      daydream: { x: 304, y: 266 },
      resting: { x: 424, y: 392 },
      sleeping: { x: 304, y: 266 },
      fishing: { x: 658, y: 342 }
    }
  };

  // Cat roaming waypoints per map
  const CAT_WAYPOINTS = {
    interior: [
      { x: 340, y: 452 },
      { x: 520, y: 478 },
      { x: 440, y: 394 },
      { x: 148, y: 486 },
      { x: 582, y: 492 },
      { x: 382, y: 416 }
    ],
    farm: [
      { x: 226, y: 458 },
      { x: 356, y: 442 },
      { x: 556, y: 384 },
      { x: 626, y: 374 },
      { x: 252, y: 264 },
      { x: 344, y: 524 }
    ]
  };

  // Glowing window & lamp coordinates for Sunset & Night modes
  const NIGHT_LIGHTS = {
    farm: [
      { x: 316, y: 134, r: 34 },
      { x: 280, y: 198, r: 32 },
      { x: 352, y: 198, r: 32 },
      { x: 428, y: 194, r: 30 },
      { x: 474, y: 194, r: 30 },
      { x: 344, y: 326, r: 42 }
    ],
    interior: [
      { x: 518, y: 238, r: 96 },
      { x: 196, y: 158, r: 76 }
    ]
  };

  // 8 cozy Stardew catches (including romantic drift bottle!)
  const FISH_POOL = [
    { id: 'gold_crucian', name: '小金鲫鱼', icon: '🐟', rarity: '常见', color: '#f4a836', fin: '#d6781c', reward: 14, speed: 0.9, weight: 28, desc: '游得慢悠悠的金橘色小鱼，六六最爱凑过来盯着看！' },
    { id: 'mint_minnow', name: '薄荷青鳉鱼', icon: '🐠', rarity: '常见', color: '#58c994', fin: '#2f966a', reward: 16, speed: 1.0, weight: 24, desc: '绿莹莹像抹茶糖果一样的小鱼，在水里一闪一闪的 🌿' },
    { id: 'clover_shrimp', name: '四叶幸运虾', icon: '🦐', rarity: '精良', color: '#f07b6c', fin: '#ffd166', reward: 22, speed: 1.15, weight: 16, desc: '尾扇像幸运四叶草的小河虾，钓到它今天肯定六六大顺！' },
    { id: 'chubby_puffer', name: '鼓鼓河豚鱼', icon: '🐡', rarity: '精良', color: '#f2c96b', fin: '#c49033', reward: 26, speed: 1.25, weight: 14, desc: '气鼓鼓圆滚滚的，跟崇宝被打断生气时的脸颊一模一样哈哈！' },
    { id: 'lucky_koi', name: '锦鲤好运鱼', icon: '🎏', rarity: '稀有', color: '#ff6b57', fin: '#fff5e6', reward: 36, speed: 1.4, weight: 9, desc: '红白相间的超级锦鲤！祝蕊蕊每天都开开心心、好运常在 ✨' },
    { id: 'star_glassfish', name: '喵星玻璃鱼', icon: '🌟', rarity: '传说', color: '#8fd8ff', fin: '#fff199', reward: 48, speed: 1.5, weight: 5, desc: '半透明闪着星光的小鱼，好像是小满从喵星银河偷偷放进井里的 💫' },
    { id: 'drift_bottle', name: '漂流瓶小情书', icon: '💌', rarity: '惊喜', color: '#a8e6cf', fin: '#ff9eb5', reward: 32, speed: 0.85, weight: 12, isBottle: true, desc: '叮咚！里面塞着一张崇宝偷偷写给蕊蕊的防水小纸条！' },
    { id: 'pearl_clam', name: '抹茶珍珠贝', icon: '🦪', rarity: '稀有', color: '#b7e4c7', fin: '#fffdf2', reward: 40, speed: 1.1, weight: 8, desc: '贝壳里藏着一颗亮晶晶的小珍珠，正好送给我的宝贝蕊蕊 💚' }
  ];

  const BOTTLE_NOTES = [
    '「小纸条 #1」：今天也在木屋里想蕊蕊第 66 次啦，希望你永远被绿意和温柔包围 💚',
    '「小纸条 #2」：不管是男仆装还是绿格睡衣，崇宝永远是蕊蕊专属的 24 小时贴身小跟班 🎩✨',
    '「小纸条 #3」：六六在打呼噜，八宝在伸懒腰，小满在云端眨眼睛，而我在认真喜欢你 🐾',
    '「小纸条 #4」：偷偷告诉你一个秘密——这口许愿井里装的不是水，是每天想给你的小惊喜 🍀',
    '「小纸条 #5」：如果哪天累了就来像素木屋种菜钓鱼发呆，崇宝永远在这里等你靠岸 🌙',
    '「小纸条 #6」：阳历与阴历生日都带「6」的女孩，理应拥有全世界最顺遂的六六大顺！💫'
  ];

  function createEngine(opts) {
    const canvas = opts.canvas;
    const ctx = canvas.getContext('2d');
    canvas.width = W;
    canvas.height = H;

    const callbacks = {
      getState: opts.getState,
      getPlotProgress: opts.getPlotProgress,
      onPokeChongbao: opts.onPokeChongbao || function () {},
      onTapCat: opts.onTapCat || function () {},
      onTapFarmPlot: opts.onTapFarmPlot || function () {},
      onTapDoor: opts.onTapDoor || function () {},
      onTapBed: opts.onTapBed || function () {},
      onTapWell: opts.onTapWell || function () {},
      onFishingStateChange: opts.onFishingStateChange || function () {},
      onFishingComplete: opts.onFishingComplete || function () {},
      playSfx: opts.playSfx || function () {}
    };

    const images = {};
    let loadedCount = 0;
    let totalImages = 0;

    function loadImg(key, url) {
      totalImages++;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => { loadedCount++; };
      im.src = url;
      images[key] = im;
    }

    loadImg('map_interior', MAP_URLS.interior);
    loadImg('map_farm', MAP_URLS.farm);
    Object.keys(OUTFIT_SPRITE_URLS).forEach(k => loadImg('out_' + k, OUTFIT_SPRITE_URLS[k]));
    Object.keys(CAT_SPRITE_URLS).forEach(k => loadImg('cat_' + k, CAT_SPRITE_URLS[k]));

    // Runtime state
    let rafId = null;
    let running = false;
    let lastTs = 0;
    let time = 0;
    let currentMap = 'interior'; // 'interior' | 'farm'
    let dayTime = 'day'; // 'day' | 'sunset' | 'night'

    // Chongbao actor physics
    const actor = {
      x: ACT_SPOTS.interior.writing.x,
      y: ACT_SPOTS.interior.writing.y,
      tx: ACT_SPOTS.interior.writing.x,
      ty: ACT_SPOTS.interior.writing.y,
      facing: 1, // 1 right, -1 left
      moving: false,
      walkPhase: 0,
      reactType: null, // 'shy' | 'pout' | 'angry' | 'happy' | 'smirk'
      reactTimer: 0,
      tapRing: null // { x, y, life }
    };

    // 3 pixel cats with autonomous strolling!
    const cats = [
      { id: 'liuliu', label: '六六', zone: 'interior', x: 340, y: 452, tx: 340, ty: 452, pause: 3.2, hop: 0, facing: 1 },
      { id: 'babao', label: '八宝', zone: 'farm', x: 356, y: 442, tx: 356, ty: 442, pause: 4.5, hop: 0, facing: -1 },
      { id: 'xiaoman', label: '✨小满', zone: 'interior', x: 520, y: 472, tx: 520, ty: 472, pause: 2.8, hop: 0, facing: -1 }
    ];

    // Environmental ambient pools
    const particles = []; // dust, water, hearts, sparkles, floating texts, smoke
    const butterflies = [
      { x: 180, y: 310, vx: 18, phase: 0, color: '#fff38a', wing: '#ffd659' },
      { x: 520, y: 260, vx: -15, phase: 2.1, color: '#a8f0c6', wing: '#6dd49e' },
      { x: 640, y: 410, vx: -12, phase: 4.2, color: '#ffd1e3', wing: '#f79fbe' }
    ];
    const fireflies = [];
    for (let i = 0; i < 18; i++) {
      fireflies.push({
        x: 60 + Math.random() * (W - 120),
        y: 80 + Math.random() * (H - 140),
        vx: (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        r: 2 + Math.random() * 1.5
      });
    }

    let smokeTimer = 0;
    let steamTimer = 0;

    // ==================== STARDEW FISHING MINI-GAME STATE ====================
    const fishing = {
      active: false,
      phase: 'idle', // 'idle' | 'casting' | 'waiting' | 'bite' | 'reeling' | 'caught' | 'escaped'
      timer: 0,
      waitDur: 1.6,
      holding: false,
      barY: 0.65,      // 0 (top) .. 1 (bottom) of bar top
      barH: 0.34,      // generous cozy green catch bar height (34% of track!)
      barVy: 0,
      fishY: 0.55,     // 0.06 .. 0.94
      fishTargetY: 0.4,
      fishMoveTimer: 0.8,
      progress: 0.34,  // 0 .. 1
      targetFish: null,
      resultTimer: 0,
      bobberX: 726,
      bobberY: 294,
      catchY: 294
    };

    function pickRandomFish() {
      const totalW = FISH_POOL.reduce((s, f) => s + f.weight, 0);
      let r = Math.random() * totalW;
      for (let i = 0; i < FISH_POOL.length; i++) {
        r -= FISH_POOL[i].weight;
        if (r <= 0) return FISH_POOL[i];
      }
      return FISH_POOL[0];
    }

    function startFishing() {
      if (fishing.active && fishing.phase !== 'idle') return;
      setMap('farm', true);
      actor.tx = ACT_SPOTS.farm.fishing.x;
      actor.ty = ACT_SPOTS.farm.fishing.y;
      actor.x = actor.tx;
      actor.y = actor.ty;
      actor.facing = 1;
      actor.moving = false;

      fishing.active = true;
      fishing.phase = 'casting';
      fishing.timer = 0;
      fishing.waitDur = 1.15 + Math.random() * 0.95;
      fishing.holding = false;
      fishing.barY = 0.56;
      fishing.barVy = 0;
      fishing.fishY = 0.58;
      fishing.fishTargetY = 0.35 + Math.random() * 0.35;
      fishing.fishMoveTimer = 0.6;
      fishing.progress = 0.35;
      fishing.targetFish = pickRandomFish();
      fishing.bobberX = 726;
      fishing.bobberY = 290;

      spawnSplash(726, 290, '#7ccdf5', 8);
      callbacks.playSfx('cast');
      callbacks.onFishingStateChange({ phase: 'casting', active: true });
    }

    function cancelFishing() {
      if (!fishing.active) return;
      fishing.active = false;
      fishing.phase = 'idle';
      fishing.holding = false;
      callbacks.onFishingStateChange({ phase: 'idle', active: false });
    }

    function setFishingHold(isDown) {
      if (!fishing.active) return;
      if (fishing.phase === 'waiting' && isDown) {
        // Eager tap during waiting speeds up the bite slightly!
        fishing.timer += 0.25;
      }
      fishing.holding = !!isDown;
    }

    // ==================== PARTICLE SPAWNERS ====================
    function spawnParticles(x, y, count, color, vxRange, vyMin, vyMax, size, life) {
      for (let i = 0; i < count; i++) {
        particles.push({
          kind: 'dot',
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * vxRange,
          vy: vyMin + Math.random() * (vyMax - vyMin),
          g: 160,
          color,
          size: size || 4,
          life: life || 0.7,
          maxLife: life || 0.7
        });
      }
    }

    function spawnSplash(x, y, color, count) {
      spawnParticles(x, y, count || 10, color || '#74c7f7', 110, -140, -65, 5, 0.62);
    }

    function spawnBurst(x, y, text, color) {
      particles.push({
        kind: 'text',
        x, y,
        vx: 0, vy: -46,
        text,
        color: color || '#2d6e41',
        life: 1.15,
        maxLife: 1.15
      });
      spawnParticles(x, y, 8, '#ffe066', 100, -110, -40, 4, 0.65);
    }

    function spawnPlotFx(plotIdx, kind, label) {
      const p = FARM_PLOTS[plotIdx];
      if (!p) return;
      const cx = p.x + p.w * 0.5;
      const cy = p.y + p.h * 0.4;
      if (kind === 'water') {
        spawnSplash(cx, cy, '#67c2f5', 14);
        spawnBurst(cx, cy - 16, label || '💧 浇水加速!', '#2b7bb9');
      } else if (kind === 'harvest') {
        spawnParticles(cx, cy, 16, '#ffe066', 145, -165, -70, 5, 0.85);
        spawnParticles(cx, cy, 8, '#8be88d', 110, -135, -55, 4, 0.75);
        spawnBurst(cx, cy - 18, label || '✨ 丰收!', '#d4860b');
      } else if (kind === 'plant') {
        spawnParticles(cx, cy + 6, 10, '#8d5d33', 90, -100, -45, 4, 0.55);
        spawnBurst(cx, cy - 16, label || '🌱 播种!', '#3a7d44');
      }
    }

    function triggerReaction(type, text, color) {
      actor.reactType = type;
      actor.reactTimer = 1.65;
      if (text) {
        spawnBurst(actor.x, actor.y - 108, text, color);
      }
      if (type === 'shy') spawnParticles(actor.x, actor.y - 78, 6, '#ff8eb3', 80, -90, -35, 5, 0.75);
      else if (type === 'pout') spawnParticles(actor.x, actor.y - 78, 6, '#75bbf5', 70, -70, -20, 4, 0.75);
      else if (type === 'angry') spawnParticles(actor.x, actor.y - 82, 8, '#f06254', 110, -115, -45, 5, 0.7);
      else if (type === 'happy' || type === 'smirk') spawnParticles(actor.x, actor.y - 82, 8, '#ffe066', 95, -110, -45, 5, 0.75);
    }

    function setMap(newMap, instantSnap) {
      if (newMap !== 'interior' && newMap !== 'farm') return;
      const changed = currentMap !== newMap;
      currentMap = newMap;
      if (changed && fishing.active && newMap !== 'farm') {
        cancelFishing();
      }
      const st = callbacks.getState();
      const actKey = (st && st.activity) || 'writing';
      const spot = (ACT_SPOTS[currentMap] && ACT_SPOTS[currentMap][actKey]) || ACT_SPOTS[currentMap].writing;
      if (instantSnap || changed) {
        actor.x = spot.x;
        actor.y = spot.y;
        actor.tx = spot.x;
        actor.ty = spot.y;
        actor.moving = false;
      }
      // Make sure at least 2 cats hang out visibly in the active map so it feels lively & full of life!
      syncCatsForMap(currentMap);
    }

    function syncCatsForMap(mapName) {
      const wps = CAT_WAYPOINTS[mapName];
      const inZone = cats.filter(c => c.zone === mapName);
      if (inZone.length < 2) {
        const order = cats.slice().sort(() => Math.random() - 0.5);
        order.forEach((cat, idx) => {
          cat.zone = idx < 2 ? mapName : (Math.random() < 0.65 ? mapName : (mapName === 'interior' ? 'farm' : 'interior'));
          const targetWps = CAT_WAYPOINTS[cat.zone];
          const wp = targetWps[(idx * 2 + Math.floor(Math.random() * 2)) % targetWps.length];
          cat.x = wp.x;
          cat.y = wp.y;
          cat.tx = wp.x;
          cat.ty = wp.y;
          cat.pause = 2.5 + Math.random() * 4;
        });
      }
    }

    function roamCatsShuffle() {
      const order = cats.slice().sort(() => Math.random() - 0.5);
      order.forEach((cat, idx) => {
        // Keep 2 or all 3 visible in current map most of the time!
        cat.zone = (idx < 2 || Math.random() < 0.55) ? currentMap : (currentMap === 'interior' ? 'farm' : 'interior');
        const wps = CAT_WAYPOINTS[cat.zone];
        const wp = wps[(idx * 2 + Math.floor(Math.random() * wps.length)) % wps.length];
        cat.tx = wp.x;
        cat.ty = wp.y;
        if (cat.zone !== currentMap) {
          cat.x = wp.x;
          cat.y = wp.y;
        }
      });
    }

    function setDayTime(dt) {
      if (dt === 'day' || dt === 'sunset' || dt === 'night') {
        dayTime = dt;
      }
    }

    function walkToActivity(actKey, instant) {
      const sp = ACT_SPOTS[currentMap] && ACT_SPOTS[currentMap][actKey];
      if (!sp) return;
      actor.tx = sp.x;
      actor.ty = sp.y;
      if (instant) {
        actor.x = sp.x;
        actor.y = sp.y;
        actor.moving = false;
      } else {
        actor.moving = Math.hypot(actor.tx - actor.x, actor.ty - actor.y) > 4;
      }
    }

    function clampWalkPoint(x, y) {
      if (currentMap === 'interior') {
        return {
          x: Math.max(118, Math.min(548, x)),
          y: Math.max(376, Math.min(532, y))
        };
      }
      // Outdoor yard walkable area (stay clear of roof & fence edges)
      return {
        x: Math.max(135, Math.min(675, x)),
        y: Math.max(366, Math.min(556, y))
      };
    }

    // ==================== INPUT HANDLING (CLICK / TAP / HOLD FISHING) ====================
    function canvasPointFromEvent(ev) {
      const rect = canvas.getBoundingClientRect();
      const clientX = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
      const clientY = ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * W,
        y: ((clientY - rect.top) / rect.height) * H
      };
    }

    function hitRect(pt, r) {
      return pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h;
    }

    function handlePointerDown(ev) {
      if (fishing.active && (fishing.phase === 'reeling' || fishing.phase === 'waiting' || fishing.phase === 'bite')) {
        ev.preventDefault();
        setFishingHold(true);
        return;
      }
      const pt = canvasPointFromEvent(ev);

      // 1. Tap Chongbao?
      const st = callbacks.getState();
      const isBalcony = currentMap === 'farm' && actor.y < 290;
      const actorH = currentMap === 'interior' ? 116 : (isBalcony ? 72 : 98);
      const actorW = actorH * 0.68;
      if (Math.abs(pt.x - actor.x) <= actorW * 0.7 && pt.y >= actor.y - actorH - 12 && pt.y <= actor.y + 12) {
        callbacks.onPokeChongbao();
        return;
      }

      // 2. Tap any visible pixel cat?
      for (let i = cats.length - 1; i >= 0; i--) {
        const c = cats[i];
        if (c.zone !== currentMap) continue;
        if (Math.abs(pt.x - c.x) <= 34 && pt.y >= c.y - 62 && pt.y <= c.y + 14) {
          c.hop = 1.0;
          spawnBurst(c.x, c.y - 54, c.id === 'xiaoman' ? '✨ 喵～' : '💚 呼噜~', '#3c8052');
          callbacks.onTapCat(c.id, (c.x / W) * 100, (c.y / H) * 100);
          return;
        }
      }

      // 3. Map-specific interactive objects!
      if (currentMap === 'interior') {
        if (hitRect(pt, HOTSPOTS.interiorDoor)) {
          callbacks.onTapDoor('farm');
          return;
        }
        if (hitRect(pt, HOTSPOTS.interiorBed)) {
          callbacks.onTapBed();
          return;
        }
      } else {
        // Check 6 farm plots first!
        for (let i = 0; i < FARM_PLOTS.length; i++) {
          if (hitRect(pt, FARM_PLOTS[i])) {
            // Walk Chongbao near fence/plots cheerfully!
            actor.tx = 396;
            actor.ty = Math.min(525, Math.max(430, FARM_PLOTS[i].y + 24));
            actor.facing = 1;
            actor.moving = Math.hypot(actor.tx - actor.x, actor.ty - actor.y) > 6;
            callbacks.onTapFarmPlot(i);
            return;
          }
        }
        if (hitRect(pt, HOTSPOTS.farmDoor)) {
          callbacks.onTapDoor('interior');
          return;
        }
        if (hitRect(pt, HOTSPOTS.farmWell)) {
          callbacks.onTapWell();
          return;
        }
      }

      // 4. Tap-to-walk on wooden floor or garden dirt paths!
      if (st && st.activity === 'sleeping' && currentMap === 'interior') {
        // Waking up gently if she taps the floor while he's in bed
        callbacks.onPokeChongbao();
        return;
      }
      const cl = clampWalkPoint(pt.x, pt.y);
      actor.tx = cl.x;
      actor.ty = cl.y;
      actor.moving = true;
      actor.tapRing = { x: cl.x, y: cl.y, life: 0.55 };
      callbacks.playSfx('step');
    }

    function handlePointerUp() {
      if (fishing.holding) setFishingHold(false);
    }

    function handleKeyDown(ev) {
      if (ev.code === 'Space' && fishing.active && (fishing.phase === 'reeling' || fishing.phase === 'waiting' || fishing.phase === 'bite')) {
        ev.preventDefault();
        setFishingHold(true);
      }
    }
    function handleKeyUp(ev) {
      if (ev.code === 'Space' && fishing.holding) {
        setFishingHold(false);
      }
    }

    canvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // ==================== UPDATE LOOP (60fps) ====================
    function update(dt) {
      time += dt;

      // 1. Chongbao walk movement
      const dx = actor.tx - actor.x;
      const dy = actor.ty - actor.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 3) {
        const speed = 155;
        const step = Math.min(dist, speed * dt);
        actor.x += (dx / dist) * step;
        actor.y += (dy / dist) * step;
        if (Math.abs(dx) > 1) actor.facing = dx > 0 ? 1 : -1;
        actor.moving = true;
        actor.walkPhase += dt * 11;
        // Tiny pixel footstep dust
        if (Math.random() < dt * 7) {
          particles.push({
            kind: 'dot',
            x: actor.x + (Math.random() - 0.5) * 14,
            y: actor.y - 2,
            vx: -actor.facing * (12 + Math.random() * 14),
            vy: -14 - Math.random() * 12,
            g: 35,
            color: currentMap === 'interior' ? '#d9bc91' : '#c9a675',
            size: 4,
            life: 0.36,
            maxLife: 0.36
          });
        }
      } else {
        actor.x = actor.tx;
        actor.y = actor.ty;
        actor.moving = false;
      }

      if (actor.reactTimer > 0) {
        actor.reactTimer = Math.max(0, actor.reactTimer - dt);
        if (actor.reactTimer === 0) actor.reactType = null;
      }
      if (actor.tapRing) {
        actor.tapRing.life -= dt;
        if (actor.tapRing.life <= 0) actor.tapRing = null;
      }

      // 2. Cats strolling & hopping
      cats.forEach(c => {
        if (c.hop > 0) c.hop = Math.max(0, c.hop - dt * 2.4);
        if (c.zone !== currentMap) return;
        const cdx = c.tx - c.x;
        const cdy = c.ty - c.y;
        const cd = Math.hypot(cdx, cdy);
        if (cd > 2.5) {
          const sp = c.id === 'xiaoman' ? 58 : 48;
          const s = Math.min(cd, sp * dt);
          c.x += (cdx / cd) * s;
          c.y += (cdy / cd) * s;
          if (Math.abs(cdx) > 1) c.facing = cdx > 0 ? 1 : -1;
        } else {
          c.pause -= dt;
          if (c.pause <= 0) {
            const wps = CAT_WAYPOINTS[currentMap];
            const wp = wps[Math.floor(Math.random() * wps.length)];
            c.tx = wp.x + (Math.random() - 0.5) * 26;
            c.ty = wp.y + (Math.random() - 0.5) * 16;
            c.pause = 4.2 + Math.random() * 5.2;
          }
        }
      });

      // 3. Chimney smoke & matcha mug steam
      if (currentMap === 'farm') {
        smokeTimer += dt;
        if (smokeTimer > 0.42) {
          smokeTimer = 0;
          particles.push({
            kind: 'smoke',
            x: 370 + (Math.random() - 0.5) * 8,
            y: 54,
            vx: 10 + Math.random() * 10,
            vy: -24 - Math.random() * 10,
            size: 8 + Math.random() * 5,
            life: 2.3,
            maxLife: 2.3
          });
        }
        // Butterflies (day/sunset)
        butterflies.forEach(b => {
          b.phase += dt * 7;
          b.x += b.vx * dt;
          b.y += Math.sin(b.phase * 0.45) * 22 * dt;
          if (b.x < 30) { b.x = 30; b.vx = Math.abs(b.vx); }
          if (b.x > W - 30) { b.x = W - 30; b.vx = -Math.abs(b.vx); }
          if (b.y < 140) b.y = 140;
          if (b.y > 460) b.y = 460;
        });
      } else {
        steamTimer += dt;
        if (steamTimer > 0.55) {
          steamTimer = 0;
          particles.push({
            kind: 'smoke',
            x: 248 + (Math.random() - 0.5) * 5,
            y: 254,
            vx: (Math.random() - 0.5) * 6,
            vy: -18 - Math.random() * 6,
            size: 5 + Math.random() * 3,
            life: 1.4,
            maxLife: 1.4
          });
        }
      }

      // Fireflies
      if (dayTime === 'night' || dayTime === 'sunset') {
        fireflies.forEach(f => {
          f.phase += dt * 2.8;
          f.x += (f.vx + Math.sin(f.phase * 0.7) * 10) * dt;
          f.y += (f.vy + Math.cos(f.phase * 0.6) * 8) * dt;
          if (f.x < 30) f.x = W - 30;
          if (f.x > W - 30) f.x = 30;
          if (f.y < 60) f.y = H - 60;
          if (f.y > H - 60) f.y = 60;
        });
      }

      // 4. Fishing mini-game physics
      if (fishing.active) {
        updateFishing(dt);
      }

      // 5. Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        p.x += (p.vx || 0) * dt;
        p.y += (p.vy || 0) * dt;
        if (p.g) p.vy += p.g * dt;
      }
    }

    function updateFishing(dt) {
      fishing.timer += dt;
      if (fishing.phase === 'casting') {
        if (fishing.timer >= 0.45) {
          fishing.phase = 'waiting';
          fishing.timer = 0;
          callbacks.onFishingStateChange({ phase: 'waiting', active: true });
        }
      } else if (fishing.phase === 'waiting') {
        if (fishing.timer >= fishing.waitDur) {
          fishing.phase = 'bite';
          fishing.timer = 0;
          spawnSplash(fishing.bobberX, fishing.bobberY, '#9ee0ff', 12);
          callbacks.playSfx('bite');
          callbacks.onFishingStateChange({ phase: 'bite', active: true });
        }
      } else if (fishing.phase === 'bite') {
        if (fishing.timer >= 0.55) {
          fishing.phase = 'reeling';
          fishing.timer = 0;
          callbacks.onFishingStateChange({ phase: 'reeling', active: true, fish: fishing.targetFish });
        }
      } else if (fishing.phase === 'reeling') {
        // Green catch bar physics (super smooth & forgiving Stardew feel!)
        const accel = fishing.holding ? -2.35 : 1.85;
        fishing.barVy += accel * dt;
        fishing.barVy *= 0.92;
        fishing.barVy = Math.max(-1.15, Math.min(1.15, fishing.barVy));
        fishing.barY += fishing.barVy * dt;
        const maxTop = 1 - fishing.barH;
        if (fishing.barY < 0) {
          fishing.barY = 0;
          fishing.barVy = Math.max(0, -fishing.barVy * 0.2);
        } else if (fishing.barY > maxTop) {
          fishing.barY = maxTop;
          fishing.barVy = Math.min(0, -fishing.barVy * 0.35);
        }

        // Bobbing fish AI
        const f = fishing.targetFish;
        fishing.fishMoveTimer -= dt;
        if (fishing.fishMoveTimer <= 0) {
          fishing.fishMoveTimer = 0.65 + Math.random() * (1.25 / f.speed);
          fishing.fishTargetY = 0.12 + Math.random() * 0.76;
        }
        const fDiff = fishing.fishTargetY - fishing.fishY;
        fishing.fishY += fDiff * Math.min(1, dt * 2.1 * f.speed);
        fishing.fishY = Math.max(0.08, Math.min(0.92, fishing.fishY));

        // Overlap check
        const fishInBar = (fishing.fishY >= fishing.barY - 0.035) && (fishing.fishY <= fishing.barY + fishing.barH + 0.035);
        if (fishInBar) {
          fishing.progress = Math.min(1, fishing.progress + dt * 0.31);
          if (Math.random() < dt * 8) {
            spawnParticles(600, 110 + fishing.fishY * 320, 1, '#fff176', 45, -45, -10, 4, 0.4);
          }
        } else {
          fishing.progress = Math.max(0, fishing.progress - dt * 0.14);
        }

        if (fishing.progress >= 1) {
          fishing.phase = 'caught';
          fishing.resultTimer = 1.65;
          fishing.catchY = fishing.bobberY;
          spawnSplash(fishing.bobberX, fishing.bobberY, '#9ee0ff', 16);
          spawnParticles(actor.x + 28, actor.y - 68, 16, '#ffe066', 140, -150, -60, 5, 0.9);
          callbacks.playSfx('catch');
          const note = f.isBottle ? BOTTLE_NOTES[Math.floor(Math.random() * BOTTLE_NOTES.length)] : null;
          callbacks.onFishingComplete({ success: true, fish: f, note });
          callbacks.onFishingStateChange({ phase: 'caught', active: true, fish: f });
        } else if (fishing.progress <= 0) {
          fishing.phase = 'escaped';
          fishing.resultTimer = 1.1;
          callbacks.playSfx('escape');
          callbacks.onFishingComplete({ success: false, fish: f });
          callbacks.onFishingStateChange({ phase: 'escaped', active: true });
        }
      } else if (fishing.phase === 'caught' || fishing.phase === 'escaped') {
        fishing.resultTimer -= dt;
        if (fishing.phase === 'caught') {
          fishing.catchY -= dt * 52;
        }
        if (fishing.resultTimer <= 0) {
          cancelFishing();
        }
      }
    }

    // ==================== RENDER HELPERS ====================
    function drawPixelRect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawStardewCrops() {
      const st = callbacks.getState();
      if (!st || !st.plots) return;
      const now = Date.now();

      for (let i = 0; i < FARM_PLOTS.length; i++) {
        const box = FARM_PLOTS[i];
        const plot = st.plots[i];
        const prog = callbacks.getPlotProgress(plot, now);
        const cx = Math.round(box.x + box.w / 2);
        const cy = Math.round(box.y + box.h / 2);

        if (prog.state === 'empty') {
          // Subtle neat Stardew tilled soil slot
          drawPixelRect(box.x + 4, box.y + 6, box.w - 8, box.h - 12, 'rgba(139, 92, 46, 0.34)');
          ctx.strokeStyle = 'rgba(104, 65, 29, 0.65)';
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 4]);
          ctx.strokeRect(box.x + 5, box.y + 7, box.w - 10, box.h - 14);
          ctx.setLineDash([]);
          // Tiny pixel "+" seed cue
          drawPixelRect(cx - 6, cy - 2, 12, 4, 'rgba(255, 246, 214, 0.78)');
          drawPixelRect(cx - 2, cy - 6, 4, 12, 'rgba(255, 246, 214, 0.78)');
          continue;
        }

        // Tilled soil bed (dark rich moist brown if watered!)
        const soilMain = (plot && plot.watered) ? '#6e4323' : '#a8703b';
        const soilDark = (plot && plot.watered) ? '#4f2d14' : '#7d4f25';
        const soilEdge = (plot && plot.watered) ? '#845430' : '#bf844b';

        drawPixelRect(box.x + 2, box.y + 4, box.w - 4, box.h - 8, soilDark);
        drawPixelRect(box.x + 5, box.y + 7, box.w - 10, box.h - 14, soilMain);
        // Horizontal pixel soil furrows
        drawPixelRect(box.x + 8, box.y + 14, box.w - 16, 3, soilDark);
        drawPixelRect(box.x + 8, box.y + 26, box.w - 16, 3, soilDark);
        drawPixelRect(box.x + 8, box.y + 38, box.w - 16, 3, soilDark);
        drawPixelRect(box.x + 7, box.y + 8, box.w - 14, 2, soilEdge);

        // Watered shimmering droplets
        if (plot && plot.watered && prog.state === 'growing') {
          const dropY = Math.sin(time * 5 + i) * 2;
          drawPixelRect(box.x + box.w - 14, box.y + 10 + dropY, 5, 6, '#7bd5ff');
          drawPixelRect(box.x + box.w - 13, box.y + 8 + dropY, 3, 2, '#d8f4ff');
        }

        // Draw crisp 16-bit pixel crop sprite!
        if (prog.state === 'growing') {
          if (prog.pct < 0.35) {
            // Seeds + tiny tender sprout
            drawPixelRect(cx - 8, cy + 2, 4, 4, '#ead196');
            drawPixelRect(cx + 5, cy + 4, 4, 4, '#ead196');
            drawPixelRect(cx - 2, cy - 4, 4, 8, '#5ab850');
            drawPixelRect(cx - 6, cy - 8, 5, 4, '#7be067');
            drawPixelRect(cx + 1, cy - 8, 5, 4, '#7be067');
          } else if (prog.pct < 0.72) {
            // Medium lush pixel sprout
            drawPixelRect(cx - 2, cy - 6, 4, 14, '#3a8c3c');
            drawPixelRect(cx - 10, cy - 10, 9, 6, '#5dc454');
            drawPixelRect(cx + 1, cy - 12, 9, 6, '#7be067');
            drawPixelRect(cx - 6, cy - 14, 6, 5, '#9bf285');
          } else {
            // Almost ripe leafy bush
            drawPixelRect(cx - 12, cy - 8, 24, 14, '#368039');
            drawPixelRect(cx - 10, cy - 14, 20, 12, '#57bf4e');
            drawPixelRect(cx - 6, cy - 18, 12, 8, '#84e874');
            drawPixelRect(cx + 2, cy - 12, 4, 4, '#fff299');
          }

          // Crisp tiny Stardew growth progress bar
          const barW = box.w - 14;
          const barX = box.x + 7;
          const barY = box.y + box.h - 10;
          drawPixelRect(barX, barY, barW, 6, '#361f0d');
          drawPixelRect(barX + 1, barY + 1, Math.max(2, (barW - 2) * prog.pct), 4, plot.watered ? '#68d5ff' : '#89e86b');
        } else {
          // RIPE! Bouncing full vibrant 16-bit pixel crop + golden harvest sparkles!
          const bob = Math.round(Math.sin(time * 6.5 + i * 0.9) * 3);
          const cropId = prog.crop.id;
          drawRipePixelCrop(cropId, cx, cy - 2 + bob);

          // Golden ripe border pulse & twinkling star
          ctx.strokeStyle = 'rgba(255, 228, 102, 0.92)';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(box.x + 3, box.y + 5, box.w - 6, box.h - 10);

          const spOn = Math.floor(time * 4 + i) % 2 === 0;
          if (spOn) {
            drawPixelRect(box.x + box.w - 14, box.y + 6, 8, 2, '#fff6a6');
            drawPixelRect(box.x + box.w - 11, box.y + 3, 2, 8, '#fff6a6');
          } else {
            drawPixelRect(box.x + 8, box.y + 8, 6, 2, '#fff6a6');
            drawPixelRect(box.x + 10, box.y + 6, 2, 6, '#fff6a6');
          }
        }
      }
    }

    function drawRipePixelCrop(cropId, cx, cy) {
      // Drop shadow
      drawPixelRect(cx - 12, cy + 11, 24, 5, 'rgba(35, 20, 8, 0.45)');
      if (cropId === 'clover') {
        // Lush lucky 4-leaf pixel clover
        drawPixelRect(cx - 2, cy + 2, 4, 12, '#2d7a36');
        const leaves = [[-11, -12], [2, -12], [-11, -1], [2, -1]];
        leaves.forEach(([ox, oy]) => {
          drawPixelRect(cx + ox, cy + oy, 10, 10, '#2e8c3e');
          drawPixelRect(cx + ox + 2, cy + oy + 2, 6, 6, '#6ae06a');
          drawPixelRect(cx + ox + 2, cy + oy + 2, 3, 2, '#c8ffc2');
        });
      } else if (cropId === 'catnip') {
        // Minty catnip bush + cute lavender blooms
        drawPixelRect(cx - 14, cy - 6, 28, 16, '#2f7f4f');
        drawPixelRect(cx - 11, cy - 12, 22, 14, '#56c27b');
        drawPixelRect(cx - 8, cy - 16, 16, 8, '#8be8a4');
        drawPixelRect(cx - 9, cy - 14, 5, 5, '#d6a4ff');
        drawPixelRect(cx + 4, cy - 16, 5, 5, '#e8c4ff');
        drawPixelRect(cx - 1, cy - 8, 4, 4, '#d6a4ff');
      } else if (cropId === 'carrot') {
        // Juicy orange pixel carrots with feathery green tops
        drawPixelRect(cx - 10, cy - 18, 20, 10, '#44ab49');
        drawPixelRect(cx - 6, cy - 22, 12, 8, '#7ae06d');
        drawPixelRect(cx - 9, cy - 8, 18, 10, '#f27822');
        drawPixelRect(cx - 7, cy + 2, 14, 8, '#e36217');
        drawPixelRect(cx - 4, cy + 10, 8, 4, '#c44b0c');
        drawPixelRect(cx - 5, cy - 6, 4, 5, '#ffad5c');
      } else if (cropId === 'strawberry') {
        // Bush + plump ruby strawberries
        drawPixelRect(cx - 14, cy - 10, 28, 18, '#2f7d3a');
        drawPixelRect(cx - 10, cy - 14, 20, 10, '#52ba55');
        // 2 big pixel berries
        const berries = [[-10, -4], [2, -6]];
        berries.forEach(([ox, oy]) => {
          drawPixelRect(cx + ox, cy + oy, 10, 11, '#e8384f');
          drawPixelRect(cx + ox + 2, cy + oy + 2, 6, 7, '#ff5972');
          drawPixelRect(cx + ox + 2, cy + oy + 2, 2, 2, '#ffe899');
          drawPixelRect(cx + ox + 6, cy + oy + 5, 2, 2, '#ffe899');
          drawPixelRect(cx + ox + 2, cy + oy - 2, 6, 3, '#5fd15c');
        });
      } else if (cropId === 'matcha') {
        // Jade matcha tea bush with glowing shoots
        drawPixelRect(cx - 15, cy - 6, 30, 16, '#296e39');
        drawPixelRect(cx - 12, cy - 14, 24, 14, '#4aa350');
        drawPixelRect(cx - 8, cy - 19, 16, 10, '#8fe36f');
        drawPixelRect(cx - 6, cy - 17, 5, 4, '#d9ff9e');
        drawPixelRect(cx + 3, cy - 13, 5, 4, '#d9ff9e');
      } else {
        // Golden pixel sunflower
        drawPixelRect(cx - 2, cy + 2, 4, 12, '#3a8c3c');
        drawPixelRect(cx - 9, cy + 4, 7, 4, '#5dc454');
        drawPixelRect(cx - 13, cy - 19, 26, 22, '#f5b81d');
        drawPixelRect(cx - 11, cy - 21, 22, 26, '#ffd942');
        drawPixelRect(cx - 7, cy - 14, 14, 12, '#693b18');
        drawPixelRect(cx - 4, cy - 11, 5, 4, '#8f5527');
      }
    }

    function drawEmoteBubble(x, y, mood, activity) {
      // Classic Stardew white-cream pixel speech emote bubble above head!
      const bob = Math.round(Math.sin(time * 5.2) * 2);
      const bx = Math.round(x - 18);
      const by = Math.round(y - 42 + bob);

      // Outer dark wood pixel outline
      drawPixelRect(bx, by, 36, 30, '#4a2a14');
      drawPixelRect(bx + 2, by + 2, 32, 26, '#fff8e7');
      // Speech tail
      drawPixelRect(bx + 14, by + 30, 8, 4, '#4a2a14');
      drawPixelRect(bx + 16, by + 28, 4, 4, '#fff8e7');

      const mx = bx + 18;
      const my = by + 15;
      if (mood === 'shy') {
        // Cute pulsing pixel heart
        drawPixelRect(mx - 7, my - 5, 6, 6, '#f25c84');
        drawPixelRect(mx + 1, my - 5, 6, 6, '#f25c84');
        drawPixelRect(mx - 5, my, 10, 4, '#f25c84');
        drawPixelRect(mx - 3, my + 4, 6, 3, '#f25c84');
        drawPixelRect(mx - 5, my - 4, 2, 2, '#ffc2d4');
      } else if (mood === 'pout') {
        // Pixel sweat/teardrop
        drawPixelRect(mx - 2, my - 7, 4, 4, '#56aef5');
        drawPixelRect(mx - 5, my - 3, 10, 7, '#56aef5');
        drawPixelRect(mx - 3, my + 4, 6, 3, '#3b8ad1');
        drawPixelRect(mx - 3, my - 2, 2, 3, '#d9f2ff');
      } else if (mood === 'angry') {
        // Classic pixel anger cross!
        drawPixelRect(mx - 8, my - 7, 6, 3, '#e84338');
        drawPixelRect(mx - 5, my - 7, 3, 6, '#e84338');
        drawPixelRect(mx + 2, my - 7, 6, 3, '#e84338');
        drawPixelRect(mx + 2, my - 7, 3, 6, '#e84338');
        drawPixelRect(mx - 8, my + 4, 6, 3, '#e84338');
        drawPixelRect(mx - 5, my + 1, 3, 6, '#e84338');
        drawPixelRect(mx + 2, my + 4, 6, 3, '#e84338');
        drawPixelRect(mx + 2, my + 1, 3, 6, '#e84338');
      } else if (mood === 'smirk') {
        // Cheeky golden sparkle + smile
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('😏', mx, my + 1);
      } else if (activity === 'sleeping') {
        ctx.fillStyle = '#4772b8';
        ctx.font = 'bold 16px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(Math.floor(time * 2) % 2 === 0 ? 'Zz' : 'Zzz', mx, my + 1);
      } else {
        const icons = { writing: '✍️', working: '💻', studying: '📖', daydream: '☁️', resting: '🍵' };
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(fishing.active ? '🎣' : (icons[activity] || '💚'), mx, my + 1);
      }
    }

    function drawChongbao(st) {
      const outfitId = (st && st.outfit) || 'butler';
      const mood = (st && st.mood) || 'happy';
      const activity = (st && st.activity) || 'writing';
      const sprite = images['out_' + outfitId] || images.out_butler;
      if (!sprite || !sprite.complete || !sprite.naturalWidth) return;

      const isSleepingInBed = (currentMap === 'interior' && activity === 'sleeping' && !actor.moving && Math.hypot(actor.x - 646, actor.y - 356) < 25);
      const isBalcony = (currentMap === 'farm' && actor.y < 290);
      const targetH = isSleepingInBed ? 104 : (currentMap === 'interior' ? 116 : (isBalcony ? 74 : 98));
      const scale = targetH / sprite.naturalHeight;
      const drawW = Math.round(sprite.naturalWidth * scale);
      const drawH = Math.round(targetH);

      let ox = 0;
      let oy = 0;
      let rot = 0;

      if (actor.moving) {
        oy = -Math.abs(Math.sin(actor.walkPhase)) * 7;
        rot = Math.sin(actor.walkPhase) * 0.055;
      } else if (actor.reactType === 'angry') {
        ox = Math.sin(time * 42) * 4;
      } else if (actor.reactType === 'shy') {
        rot = Math.sin(time * 16) * 0.08;
      } else if (actor.reactType === 'pout') {
        oy = Math.abs(Math.sin(time * 8)) * 4;
      } else if (!isSleepingInBed) {
        oy = Math.sin(time * 3.1) * 2;
      }

      // Soft ground shadow (skip when tucked inside bed)
      if (!isSleepingInBed) {
        ctx.fillStyle = 'rgba(26, 38, 22, 0.34)';
        ctx.beginPath();
        ctx.ellipse(actor.x, actor.y - 2, drawW * 0.36, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(Math.round(actor.x + ox), Math.round(actor.y + oy));
      if (rot !== 0) ctx.rotate(rot);
      if (actor.facing < 0 && !isSleepingInBed) ctx.scale(-1, 1);

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sprite, Math.round(-drawW / 2), Math.round(-drawH), drawW, drawH);

      // Pixel blush cheek tint when shy!
      if (mood === 'shy' || actor.reactType === 'shy') {
        ctx.fillStyle = 'rgba(255, 110, 150, 0.55)';
        ctx.fillRect(Math.round(-drawW * 0.18), Math.round(-drawH * 0.65), 8, 5);
        ctx.fillRect(Math.round(drawW * 0.08), Math.round(-drawH * 0.65), 8, 5);
      }
      ctx.restore();

      // If tucked into bed indoors, draw a warmly shaded pixel sage-green plaid quilt tucked inside the wooden bed frame!
      if (isSleepingInBed) {
        const qx = 594;
        const qy = 304;
        const qw = 114;
        const qh = 72;
        // Soft shadow under folded cream trim
        drawPixelRect(qx - 2, qy - 4, qw + 4, 12, '#3d5a3e');
        drawPixelRect(qx, qy - 2, qw, 9, '#f6efda');
        drawPixelRect(qx + 2, qy, qw - 4, 3, '#fffaf0');
        // Sage-green plaid blanket matching the original map bed palette
        drawPixelRect(qx, qy + 7, qw, qh - 7, '#7ead7d');
        for (let px = qx + 12; px < qx + qw - 6; px += 22) {
          drawPixelRect(px, qy + 7, 6, qh - 7, '#649264');
        }
        for (let py = qy + 19; py < qy + qh - 4; py += 20) {
          drawPixelRect(qx, py, qw, 5, '#649264');
          drawPixelRect(qx, py + 5, qw, 2, '#b9dbb2');
        }
        // Warm side & bottom shading so quilt blends organically into the pixel bed posts
        drawPixelRect(qx, qy + 7, 5, qh - 7, 'rgba(46, 70, 44, 0.28)');
        drawPixelRect(qx + qw - 5, qy + 7, 5, qh - 7, 'rgba(46, 70, 44, 0.28)');
        drawPixelRect(qx, qy + qh - 5, qw, 5, 'rgba(46, 70, 44, 0.35)');
      }

      // Draw pixel bamboo fishing rod + sparkling water bobber when fishing!
      if (fishing.active && currentMap === 'farm') {
        const handX = Math.round(actor.x + 18);
        const handY = Math.round(actor.y - 48);
        const tipX = Math.round(actor.x + 56);
        const tipY = Math.round(actor.y - 84 + Math.sin(time * (fishing.phase === 'reeling' ? 18 : 3)) * (fishing.phase === 'reeling' ? 4 : 1.5));

        // Bamboo rod
        ctx.strokeStyle = '#6e4219';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(handX, handY);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();
        ctx.strokeStyle = '#c48d46';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(handX, handY);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();

        // Fishing line down into the wishing well!
        const bobY = fishing.bobberY + (fishing.phase === 'bite' ? 6 : Math.sin(time * 4.5) * 2.5);
        ctx.strokeStyle = 'rgba(240, 250, 255, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.quadraticCurveTo((tipX + fishing.bobberX) * 0.5, tipY + 12, fishing.bobberX, bobY);
        ctx.stroke();

        // Water ripples inside stone well
        const ripR = 6 + ((time * 18) % 14);
        ctx.strokeStyle = `rgba(170, 232, 255, ${Math.max(0, 1 - ripR / 22)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(fishing.bobberX, fishing.bobberY + 2, ripR, ripR * 0.45, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Pixel red-white bobber
        drawPixelRect(fishing.bobberX - 4, bobY - 4, 8, 5, '#e84338');
        drawPixelRect(fishing.bobberX - 4, bobY + 1, 8, 4, '#ffffff');

        // Classic golden "!" alert on bite!
        if (fishing.phase === 'bite') {
          drawPixelRect(actor.x - 12, actor.y - drawH - 46, 24, 34, '#4a2a14');
          drawPixelRect(actor.x - 10, actor.y - drawH - 44, 20, 30, '#ffe45e');
          drawPixelRect(actor.x - 3, actor.y - drawH - 39, 6, 14, '#7a2e0d');
          drawPixelRect(actor.x - 3, actor.y - drawH - 22, 6, 5, '#7a2e0d');
        }
      }

      // Emote bubble above Chongbao (when not showing bite "!")
      if (!(fishing.active && fishing.phase === 'bite')) {
        drawEmoteBubble(actor.x, actor.y - drawH + (isSleepingInBed ? 12 : -4), mood, activity);
      }
    }

    function drawSceneHints() {
      const st = callbacks.getState() || {};
      const pulse = Math.sin(time * 4) * 2;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      function drawWoodSign(cx, cy, label) {
        const tw = ctx.measureText(label).width + 18;
        const x = Math.round(cx - tw / 2);
        const y = Math.round(cy - 12 + pulse);
        drawPixelRect(x, y, tw, 24, '#4f2b11');
        drawPixelRect(x + 2, y + 2, tw - 4, 20, '#fce6b8');
        drawPixelRect(x + 2, y + 2, tw - 4, 3, '#fff4d6');
        ctx.fillStyle = '#4f2b11';
        ctx.fillText(label, cx, y + 13);
      }

      if (currentMap === 'interior') {
        drawWoodSign(238, 566, '🚪 去院子种菜');
        if (st.activity !== 'sleeping') {
          drawWoodSign(652, 232, '🛏️ 点床睡觉');
        }
      } else if (!fishing.active) {
        drawWoodSign(294, 286, '🚪 进木屋');
        drawWoodSign(724, 238, '🎣 许愿井钓鱼');
      }
    }

    function drawDayNightLighting() {
      if (dayTime === 'day') {
        // Gentle sunlit shaft through arched window indoors
        if (currentMap === 'interior') {
          ctx.save();
          ctx.fillStyle = 'rgba(255, 246, 196, 0.11)';
          ctx.beginPath();
          ctx.moveTo(145, 110);
          ctx.lineTo(255, 110);
          ctx.lineTo(340, 440);
          ctx.lineTo(150, 440);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        return;
      }

      if (dayTime === 'sunset') {
        ctx.fillStyle = 'rgba(255, 134, 58, 0.21)';
        ctx.fillRect(0, 0, W, H);
      } else if (dayTime === 'night') {
        ctx.fillStyle = currentMap === 'farm' ? 'rgba(18, 28, 68, 0.46)' : 'rgba(22, 28, 64, 0.34)';
        ctx.fillRect(0, 0, W, H);
      }

      // Warm amber window & lamp glows
      const lights = NIGHT_LIGHTS[currentMap] || [];
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      lights.forEach(l => {
        const flicker = 1 + Math.sin(time * 5 + l.x) * 0.04;
        const gr = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.r * flicker);
        gr.addColorStop(0, dayTime === 'night' ? 'rgba(255, 224, 132, 0.72)' : 'rgba(255, 214, 128, 0.38)');
        gr.addColorStop(1, 'rgba(255, 190, 90, 0)');
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(l.x, l.y, l.r * flicker, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Glowing golden pixel fireflies in night/sunset outdoor yard!
      if (currentMap === 'farm') {
        fireflies.forEach(f => {
          const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f.phase));
          if (dayTime === 'sunset' && a < 0.65) return;
          ctx.fillStyle = `rgba(255, 240, 120, ${a * 0.32})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
          drawPixelRect(f.x - 2, f.y - 2, 4, 4, `rgba(255, 250, 175, ${a})`);
        });
      }
    }

    function drawFishingOverlay() {
      if (!fishing.active) return;

      if (fishing.phase === 'caught' && fishing.targetFish) {
        // Jubilant pixel fish pop!
        const cx = actor.x + 28;
        const cy = Math.max(120, fishing.catchY - 40);
        drawPixelRect(cx - 28, cy - 28, 56, 56, '#4f2b11');
        drawPixelRect(cx - 25, cy - 25, 50, 50, '#fff5d1');
        ctx.font = '32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(fishing.targetFish.icon, cx, cy + 2);
        return;
      }

      if (fishing.phase !== 'reeling') return;

      // Iconic Stardew Valley Vertical Wooden Catch-Bar Gauge (positioned cleanly below top HUD pills!)
      const gx = 528;
      const gy = 132;
      const gw = 88;
      const gh = 336;

      // Top instruction banner above gauge
      drawPixelRect(gx - 18, gy - 38, gw + 36, 26, '#47240d');
      drawPixelRect(gx - 15, gy - 35, gw + 30, 20, '#fce6b8');
      ctx.fillStyle = '#5a2f10';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(fishing.holding ? '⬆️ 拉起中！' : '👇 按住拉杆', gx + gw / 2, gy - 25);

      // Outer wooden pixel frame
      drawPixelRect(gx - 6, gy - 6, gw + 12, gh + 12, '#47240d');
      drawPixelRect(gx - 3, gy - 3, gw + 6, gh + 6, '#c78942');
      drawPixelRect(gx, gy, gw, gh, '#7a471e');

      // Water column (left side of gauge)
      const wx = gx + 10;
      const wy = gy + 14;
      const ww = 42;
      const wh = gh - 28;
      const grad = ctx.createLinearGradient(0, wy, 0, wy + wh);
      grad.addColorStop(0, '#4bb3e8');
      grad.addColorStop(1, '#1d5d96');
      ctx.fillStyle = grad;
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = '#381e0b';
      ctx.lineWidth = 3;
      ctx.strokeRect(wx, wy, ww, wh);

      // Green catch bar
      const by = Math.round(wy + fishing.barY * wh);
      const bh = Math.round(fishing.barH * wh);
      const fishInBar = (fishing.fishY >= fishing.barY - 0.035) && (fishing.fishY <= fishing.barY + fishing.barH + 0.035);
      drawPixelRect(wx + 3, by, ww - 6, bh, fishInBar ? '#4ad44a' : '#7ac97a');
      drawPixelRect(wx + 5, by + 3, ww - 10, bh - 6, fishInBar ? '#8cff66' : '#a8e89e');
      drawPixelRect(wx + 7, by + 5, 4, bh - 10, '#d8ffcc');

      // Bobbing pixel fish inside water column
      const fy = Math.round(wy + fishing.fishY * wh);
      const f = fishing.targetFish;
      drawPixelRect(wx + 8, fy - 9, 24, 18, '#381e0b');
      drawPixelRect(wx + 10, fy - 7, 20, 14, f.color);
      drawPixelRect(wx + 24, fy - 11, 7, 22, f.fin);
      drawPixelRect(wx + 13, fy - 3, 4, 4, '#ffffff');
      drawPixelRect(wx + 14, fy - 2, 2, 2, '#1f160c');

      // Progress meter (right side of gauge)
      const px = gx + 62;
      const py = wy;
      const pw = 16;
      const ph = wh;
      drawPixelRect(px, py, pw, ph, '#29170b');
      const fillH = Math.round((ph - 4) * fishing.progress);
      const progColor = fishing.progress > 0.72 ? '#ffe047' : (fishing.progress > 0.35 ? '#75e657' : '#f28c38');
      drawPixelRect(px + 2, py + ph - 2 - fillH, pw - 4, fillH, progColor);
    }

    function drawParticles() {
      particles.forEach(p => {
        const a = Math.max(0, Math.min(1, p.life / p.maxLife));
        ctx.save();
        ctx.globalAlpha = a;
        if (p.kind === 'smoke') {
          const sz = p.size * (1 + (1 - a) * 0.9);
          drawPixelRect(p.x - sz / 2, p.y - sz / 2, sz, sz, 'rgba(255, 252, 244, 0.72)');
        } else if (p.kind === 'text') {
          ctx.font = 'bold 17px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 4;
          ctx.strokeStyle = 'rgba(255, 250, 236, 0.96)';
          ctx.strokeText(p.text, p.x, p.y);
          ctx.fillStyle = p.color;
          ctx.fillText(p.text, p.x, p.y);
        } else {
          drawPixelRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size, p.color);
        }
        ctx.restore();
      });
    }

    function render() {
      ctx.clearRect(0, 0, W, H);
      ctx.imageSmoothingEnabled = false;

      // 1. Pixel Map Background
      const bg = images['map_' + currentMap];
      if (bg && bg.complete && bg.naturalWidth) {
        ctx.drawImage(bg, 0, 0, W, H);
      } else {
        ctx.fillStyle = '#6da365';
        ctx.fillRect(0, 0, W, H);
      }

      // 2. Laptop subtle screen glow when working indoors
      const st = callbacks.getState() || {};
      if (currentMap === 'interior' && st.activity === 'working') {
        const gAlpha = 0.22 + 0.1 * Math.sin(time * 8);
        drawPixelRect(172, 242, 44, 24, `rgba(148, 245, 198, ${gAlpha})`);
      }

      // 3. Outdoor 6-plot Stardew pixel crops!
      if (currentMap === 'farm') {
        drawStardewCrops();
      }

      // 4. Tap-to-walk target ring
      if (actor.tapRing) {
        const a = actor.tapRing.life / 0.55;
        ctx.strokeStyle = `rgba(142, 235, 128, ${a})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(actor.tapRing.x, actor.tapRing.y, 18 * (1.3 - a * 0.4), 8 * (1.3 - a * 0.4), 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Depth-sorted actors (Cats + Chongbao) by Y!
      const drawables = [];
      drawables.push({ y: actor.y, draw: () => drawChongbao(st) });
      cats.forEach(c => {
        if (c.zone === currentMap) {
          drawables.push({ y: c.y, draw: () => drawSingleCat(c) });
        }
      });
      drawables.sort((a, b) => a.y - b.y);
      drawables.forEach(d => d.draw());

      // 6. Outdoor butterflies (day & sunset)
      if (currentMap === 'farm' && dayTime !== 'night') {
        butterflies.forEach(b => {
          const flap = Math.sin(b.phase) > 0 ? 4 : 2;
          drawPixelRect(b.x - flap - 1, b.y - 2, flap, 4, b.color);
          drawPixelRect(b.x + 1, b.y - 2, flap, 4, b.wing);
          drawPixelRect(b.x - 1, b.y - 1, 2, 3, '#4a2b12');
        });
      }

      // 7. Interactive wooden signpost hints
      drawSceneHints();

      // 8. Day / Sunset / Firefly Night atmospheric lighting!
      drawDayNightLighting();

      // 9. Particles & floating rewards
      drawParticles();

      // 10. Stardew Fishing vertical catch-bar UI
      drawFishingOverlay();
    }

    function drawSingleCat(c) {
      const im = images['cat_' + c.id];
      if (!im || !im.complete || !im.naturalWidth) return;
      const isBalcony = currentMap === 'farm' && c.y < 290;
      const targetH = currentMap === 'interior' ? 56 : (isBalcony ? 42 : 50);
      const scale = targetH / im.naturalHeight;
      const dw = Math.round(im.naturalWidth * scale);
      const dh = Math.round(targetH);

      const floatY = c.id === 'xiaoman' ? (Math.sin(time * 3.4) * 5 - 4) : 0;
      const hopY = c.hop > 0 ? -Math.sin(c.hop * Math.PI) * 18 : 0;
      const walkBob = (Math.hypot(c.tx - c.x, c.ty - c.y) > 3) ? -Math.abs(Math.sin(time * 12)) * 4 : 0;

      ctx.fillStyle = c.id === 'xiaoman' ? 'rgba(255, 224, 120, 0.45)' : 'rgba(26, 38, 22, 0.30)';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y - 1, dw * 0.38, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (c.id === 'xiaoman') {
        const sx = c.x + Math.cos(time * 2.5) * 20;
        const sy = c.y - dh * 0.55 + Math.sin(time * 3.2) * 10;
        drawPixelRect(sx - 3, sy, 6, 2, '#fff5a8');
        drawPixelRect(sx - 1, sy - 2, 2, 6, '#fff5a8');
      }

      ctx.save();
      ctx.translate(Math.round(c.x), Math.round(c.y + floatY + hopY + walkBob));
      if (c.facing < 0) ctx.scale(-1, 1);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(im, Math.round(-dw / 2), Math.round(-dh), dw, dh);
      ctx.restore();

      const tagW = c.id === 'xiaoman' ? 46 : 34;
      const tx = Math.round(c.x - tagW / 2);
      const ty = Math.round(c.y + 3);
      drawPixelRect(tx, ty, tagW, 15, 'rgba(66, 38, 17, 0.84)');
      drawPixelRect(tx + 1, ty + 1, tagW - 2, 13, '#fff7e2');
      ctx.fillStyle = '#4a2c14';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.label, c.x, ty + 8);
    }

    function loop(ts) {
      if (!running) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      update(dt);
      render();
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      cancelFishing();
    }

    return {
      start,
      stop,
      setMap,
      setDayTime,
      walkToActivity,
      triggerReaction,
      spawnPlotFx,
      spawnBurst,
      roamCatsShuffle,
      startFishing,
      cancelFishing,
      setFishingHold,
      isFishing: () => fishing.active,
      getMap: () => currentMap,
      FISH_POOL
    };
  }

  global.StardewCottageEngine = {
    create: createEngine,
    FISH_POOL,
    BOTTLE_NOTES
  };
})(window);
