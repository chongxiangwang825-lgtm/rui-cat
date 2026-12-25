/* ==================== STARDEW VALLEY 16-BIT PIXEL COTTAGE ENGINE (v19 FARM GARDEN PACK + v17 ROBUST MAP LOADING + v16 STATE RESET) ==================== */
/* Landscape: 100% preserved v12 complete-scene contain-fit with seamless mirrored woodland/cabin wings.
   Portrait: Native full-bleed 1:1 Stardew portrait maps (ZERO fake extension strips, ZERO floating props,
   ZERO tiled grass or cut-off roads — 100% real Stardew pixel art with every key element visible!) */
(function (global) {
  'use strict';

  const MAP_W = 800;
  const MAP_H = 600;

  const MAP_URLS = {
    interior: './sprites/stardew/map_interior.webp',
    farm: './sprites/stardew/map_farm.webp',
    interior_portrait: './sprites/stardew/map_interior_portrait.webp',
    farm_portrait: './sprites/stardew/map_farm_portrait.webp'
  };

  // Canonical 800x600 world-space rectangles covered by each native portrait map:
  // Every desk, bed, blanket, plot, well, lamp & cat coordinate aligns pixel-for-pixel automatically!
  const PORTRAIT_BOUNDS = {
    interior: { x: 38, y: 34, w: 724, h: 678 },
    farm:     { x: 114, y: -46, w: 664, h: 646 }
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

  const FARM_PLOTS = [
    { x: 446, y: 422, w: 66, h: 56 },
    { x: 527, y: 422, w: 66, h: 56 },
    { x: 608, y: 422, w: 66, h: 56 },
    { x: 446, y: 494, w: 66, h: 56 },
    { x: 527, y: 494, w: 66, h: 56 },
    { x: 608, y: 494, w: 66, h: 56 }
  ];

  const HOTSPOTS = {
    interiorDoor:      { x: 185, y: 524, w: 108, h: 72 },
    interiorBed:       { x: 572, y: 222, w: 168, h: 196 },
    interiorLamp:      { x: 556, y: 170, w: 186, h: 42 }, // strictly above interiorBed (y>=222)
    interiorSill:      { x: 144, y: 182, w: 118, h: 46 }, // windowsill pot row
    interiorTerrarium: { x: 108, y: 204, w: 35,  h: 46 }, // glass terrarium on desk
    interiorPothos:    { x: 278, y: 132, w: 134, h: 98 }, // shelf pothos vines
    interiorMonstera:  { x: 320, y: 236, w: 84,  h: 114 }, // corner monstera between desk & basket
    farmDoor:          { x: 248, y: 288, w: 92,  h: 98 },
    farmWell:          { x: 682, y: 242, w: 96,  h: 112 },
    // v19 院子花园包 hotspots (strictly outside farmDoor, farmWell, and FARM_PLOTS)
    farmSwing:         { x: 164, y: 366, w: 66,  h: 72 },
    farmScarecrow:     { x: 404, y: 426, w: 38,  h: 66 },
    farmBedPorch:      { x: 354, y: 360, w: 46,  h: 28 },
    farmBedPath:       { x: 302, y: 454, w: 64,  h: 30 },
    farmBedGarden:     { x: 506, y: 556, w: 78,  h: 30 },
    farmLamp1:         { x: 278, y: 404, w: 24,  h: 26 },
    farmLamp2:         { x: 446, y: 376, w: 24,  h: 26 },
    farmLamp3:         { x: 556, y: 372, w: 24,  h: 26 },
    farmLamp4:         { x: 594, y: 204, w: 24,  h: 26 }
  };

  const ACT_SPOTS = {
    interior: {
      writing:         { x: 204, y: 396 },
      working:         { x: 256, y: 390 },
      studying:        { x: 146, y: 410 },
      daydream:        { x: 428, y: 446 },
      resting:         { x: 498, y: 454 },
      sleeping:        { x: 646, y: 356 },
      water_sill:      { x: 204, y: 396 },
      water_terrarium: { x: 146, y: 396 },
      water_pothos:    { x: 326, y: 396 },
      water_monstera:  { x: 426, y: 414 }
    },
    farm: {
      writing:          { x: 424, y: 392 },
      working:          { x: 388, y: 472 },
      studying:         { x: 304, y: 266 },
      daydream:         { x: 304, y: 266 },
      resting:          { x: 424, y: 392 },
      sleeping:         { x: 304, y: 266 },
      fishing:          { x: 658, y: 342 },
      swinging:         { x: 196, y: 424 },
      water_bed_porch:  { x: 376, y: 404 },
      water_bed_path:   { x: 334, y: 452 },
      water_bed_garden: { x: 545, y: 554 }
    }
  };

  const CAT_WAYPOINTS = {
    interior: [
      { x: 340, y: 452 }, { x: 520, y: 478 }, { x: 440, y: 394 },
      { x: 148, y: 486 }, { x: 582, y: 492 }, { x: 382, y: 416 }
    ],
    farm: [
      { x: 266, y: 466 }, { x: 356, y: 442 }, { x: 556, y: 384 },
      { x: 626, y: 374 }, { x: 252, y: 264 }, { x: 344, y: 524 }
    ]
  };

  const NIGHT_LIGHTS = {
    farm: [
      { x: 316, y: 134, r: 34 }, { x: 280, y: 198, r: 32 }, { x: 352, y: 198, r: 32 },
      { x: 428, y: 194, r: 30 }, { x: 474, y: 194, r: 30 }, { x: 344, y: 326, r: 42 }
    ],
    interior: [
      { x: 518, y: 238, r: 96 }, { x: 196, y: 158, r: 76 }
    ]
  };

  // ---- v14 室内绿意包 (overlay-only; canonical 800x600 original-map coords) ----
  const DECOR_STAGE_AT = [3, 8]; // waterings needed for growth stage 2 / 3
  const DECOR_IDS = ['sill', 'terrarium', 'pothos', 'monstera'];
  const DECOR_HOTSPOT_KEY = {
    sill: 'interiorSill',
    terrarium: 'interiorTerrarium',
    pothos: 'interiorPothos',
    monstera: 'interiorMonstera'
  };
  const DECOR_CENTER = {
    sill:      { x: 202, y: 208 },
    terrarium: { x: 128, y: 228 },
    pothos:    { x: 344, y: 186 },
    monstera:  { x: 360, y: 288 }
  };
  const CAT_REST_SPOTS = [
    { x: 362, y: 388, id: 'monstera' },   // 龟背竹脚边
    { x: 256, y: 416, id: 'sill' }        // 窗边阳光地板
  ];

  // ---- v19 院子花园包 (overlay-only; canonical 800x600 original-map coords) ----
  const FARM_FLOWER_STAGE_AT = [2, 5]; // waterings needed for lush bloom stage 2 / 3
  const FARM_BED_IDS = ['bed_porch', 'bed_path', 'bed_garden'];
  const FARM_BED_HOTSPOT_KEY = {
    bed_porch:  'farmBedPorch',
    bed_path:   'farmBedPath',
    bed_garden: 'farmBedGarden'
  };
  const FARM_BED_CENTER = {
    bed_porch:  { x: 377, y: 374 },
    bed_path:   { x: 334, y: 469 },
    bed_garden: { x: 545, y: 571 }
  };
  const FARM_LAMPS = [
    { id: 'farmLamp1', x: 290, y: 424 },
    { id: 'farmLamp2', x: 458, y: 396 },
    { id: 'farmLamp3', x: 568, y: 392 },
    { id: 'farmLamp4', x: 606, y: 224 }
  ];
  const FARM_CAT_REST_SPOTS = [
    { x: 258, y: 454, id: 'swing' },      // 秋千旁
    { x: 334, y: 446, id: 'flowerbed' },  // 花坛边
    { x: 688, y: 194, id: 'arch' }        // 拱门下阴凉处
  ];

  const FISH_POOL = [
    { id: 'gold_crucian',   name: '小金鲫鱼',   icon: '🐟', rarity: '常见', color: '#f4a836', fin: '#d6781c', reward: 14, speed: 0.9,  weight: 28, desc: '游得慢悠悠的金橘色小鱼，六六最爱盯着看！' },
    { id: 'mint_minnow',    name: '薄荷青鳉鱼', icon: '🐠', rarity: '常见', color: '#58c994', fin: '#2f966a', reward: 16, speed: 1.0,  weight: 24, desc: '绿莹莹像抹茶糖果一样的小鱼 🌿' },
    { id: 'clover_shrimp',  name: '四叶幸运虾', icon: '🦐', rarity: '精良', color: '#f07b6c', fin: '#ffd166', reward: 22, speed: 1.15, weight: 16, desc: '尾扇像四叶草的小河虾，祝今天六六大顺！' },
    { id: 'chubby_puffer',  name: '鼓鼓河豚鱼', icon: '🐡', rarity: '精良', color: '#f2c96b', fin: '#c49033', reward: 26, speed: 1.25, weight: 14, desc: '圆滚滚像崇宝气鼓鼓的脸颊！' },
    { id: 'lucky_koi',      name: '锦鲤好运鱼', icon: '🎏', rarity: '稀有', color: '#ff6b57', fin: '#fff5e6', reward: 36, speed: 1.4,  weight: 9,  desc: '红白超级锦鲤！祝蕊蕊每天好运常在 ✨' },
    { id: 'star_glassfish', name: '喵星玻璃鱼', icon: '🌟', rarity: '传说', color: '#8fd8ff', fin: '#fff199', reward: 48, speed: 1.5,  weight: 5,  desc: '好像是小满从喵星银河偷偷放进井里的 💫' },
    { id: 'drift_bottle',   name: '漂流瓶情书', icon: '💌', rarity: '惊喜', color: '#a8e6cf', fin: '#ff9eb5', reward: 32, speed: 0.85, weight: 12, isBottle: true, desc: '里面塞着一张崇宝偷偷写的防水小纸条！' },
    { id: 'pearl_clam',     name: '抹茶珍珠贝', icon: '🦪', rarity: '稀有', color: '#b7e4c7', fin: '#fffdf2', reward: 40, speed: 1.1,  weight: 8,  desc: '贝壳里藏着一颗亮晶晶的小珍珠 💚' }
  ];

  const BOTTLE_NOTES = [
    '「纸条 #1」：今天也在木屋想蕊蕊第 66 次啦，愿你永远被温柔包围 💚',
    '「纸条 #2」：不管是男仆装还是绿格睡衣，崇宝永远是蕊蕊专属跟班 🎩✨',
    '「纸条 #3」：六六打呼噜，八宝伸懒腰，小满在云端眨眼，我在喜欢你 🐾',
    '「纸条 #4」：许愿井里装的不是水，是每天想给你的小惊喜 🍀',
    '「纸条 #5」：累了就来像素木屋种菜钓鱼发呆，崇宝永远等你 🌙',
    '「纸条 #6」：阳历阴历生日都带「6」的女孩，理应永远六六大顺！💫'
  ];

  // Deterministic pseudo-random helper for seamless pixel stars & wildflowers
  function hash2(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function createEngine(opts) {
    const canvas = opts.canvas;
    const ctx = canvas.getContext('2d');

    const callbacks = {
      getState: opts.getState,
      getPlotProgress: opts.getPlotProgress,
      isForcedLandscape: opts.isForcedLandscape || function () { return false; },
      isLandscape: opts.isLandscape || function () { return (canvas.clientWidth || 400) > (canvas.clientHeight || 400); },
      onPokeChongbao: opts.onPokeChongbao || function () {},
      onTapCat: opts.onTapCat || function () {},
      onTapFarmPlot: opts.onTapFarmPlot || function () {},
      onTapDoor: opts.onTapDoor || function () {},
      onTapBed: opts.onTapBed || function () {},
      onLiftBlanket: opts.onLiftBlanket || function () {},
      onWakeUp: opts.onWakeUp || function () {},
      onLeaveActivity: opts.onLeaveActivity || function () {},
      onTapWell: opts.onTapWell || function () {},
      onFishingStateChange: opts.onFishingStateChange || function () {},
      onFishingComplete: opts.onFishingComplete || function () {},
      onWaterPlant: opts.onWaterPlant || function () {},
      onToggleLamp: opts.onToggleLamp || function () {},
      onWaterFlowerbed: opts.onWaterFlowerbed || function () {},
      onToggleFarmLamp: opts.onToggleFarmLamp || function () {},
      onSitSwing: opts.onSitSwing || function () {},
      onPushSwing: opts.onPushSwing || function () {},
      onLeaveSwing: opts.onLeaveSwing || function () {},
      onTapScarecrow: opts.onTapScarecrow || function () {},
      playSfx: opts.playSfx || function () {}
    };

    // v17: robust image loader — decode-before-use, retry w/ backoff, self-heal.
    const images = {};      // key -> ready Image (only ever set once decoded OK)
    const imgMeta = {};     // key -> { url, status, tries, timer }
    const REQUIRED_MAPS = ['map_interior', 'map_farm', 'map_interior_portrait', 'map_farm_portrait'];
    function loadImg(key, url) {
      const meta = imgMeta[key] || (imgMeta[key] = { url: url, status: 'idle', tries: 0, timer: null });
      if (meta.status === 'loading') return;
      meta.status = 'loading';
      const im = new Image();
      im.decoding = 'async';
      const fail = function () {
        meta.status = 'failed';
        meta.tries++;
        const delay = Math.min(8000, 600 * Math.pow(2, Math.min(meta.tries - 1, 4)));
        clearTimeout(meta.timer);
        meta.timer = setTimeout(function () { meta.status = 'idle'; loadImg(key, url); }, delay);
      };
      const ok = function () {
        if (!im.naturalWidth) { fail(); return; }
        images[key] = im;           // swap in only after fully decoded
        meta.status = 'ready';
        meta.tries = 0;
        if (running) { try { render(); } catch (e) {} }
      };
      im.onerror = fail;
      im.onload = function () {
        if (typeof im.decode === 'function') {
          im.decode().then(ok, function () { ok(); }); // decode() quirks: fall back to plain load
        } else ok();
      };
      // cache-bust retries so a bad cached/partial response isn't reused
      im.src = meta.tries > 0 ? url + (url.indexOf('?') < 0 ? '?' : '&') + 'r=' + meta.tries + '_' + Date.now() : url;
    }
    function imgOk(key) {
      const im = images[key];
      return !!(im && im.complete && im.naturalWidth > 0);
    }
    // Detect images that became invalid (iOS memory reclaim) and reload them.
    function revalidateImages() {
      Object.keys(imgMeta).forEach(function (key) {
        const m = imgMeta[key];
        if (images[key] && !imgOk(key)) { delete images[key]; m.status = 'idle'; m.tries = 0; }
        if (!images[key] && m.status !== 'loading') { clearTimeout(m.timer); m.status = 'idle'; loadImg(key, m.url); }
      });
    }
    function mapsReady() {
      return REQUIRED_MAPS.every(imgOk) || (imgOk('map_' + currentMap) && imgOk('map_' + currentMap + '_portrait'));
    }
    function whenMapReady(timeoutMs) {
      return new Promise(function (resolve) {
        const t0 = Date.now();
        (function poll() {
          const k = 'map_' + currentMap + (isPortraitView() ? '_portrait' : '');
          if (imgOk(k) || Date.now() - t0 > (timeoutMs || 6000)) return resolve(imgOk(k));
          setTimeout(poll, 80);
        })();
      });
    }
    function drawBgPlaceholder(x, y, w, h) {
      const night = dayTime === 'night';
      const farm = currentMap === 'farm';
      const c1 = farm ? (night ? '#1a2e2a' : '#5d8f48') : (night ? '#2a1f1a' : '#8a6038');
      const c2 = farm ? (night ? '#0e1c19' : '#3f6a34') : (night ? '#1c1411' : '#5e3f24');
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, c1); g.addColorStop(1, c2);
      ctx.fillStyle = g; ctx.fillRect(x - 200, y - 200, w + 400, h + 400);
      ctx.fillStyle = 'rgba(255,246,220,0.85)';
      ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('🌿 场景加载中…', x + w / 2, y + 36);
      ctx.textAlign = 'start';
    }

    loadImg('map_interior', MAP_URLS.interior);
    loadImg('map_farm', MAP_URLS.farm);
    loadImg('map_interior_portrait', MAP_URLS.interior_portrait);
    loadImg('map_farm_portrait', MAP_URLS.farm_portrait);
    Object.keys(OUTFIT_SPRITE_URLS).forEach(k => loadImg('out_' + k, OUTFIT_SPRITE_URLS[k]));
    Object.keys(CAT_SPRITE_URLS).forEach(k => loadImg('cat_' + k, CAT_SPRITE_URLS[k]));

    // Viewport metrics (Landscape: untouched v12 complete-scene contain-fit; Portrait: native 1:1 full-bleed cover!)
    let zoom = 1;
    let offsetX = 0; // pixels in canvas backing resolution
    let offsetY = 0;
    let portraitPanX = 0; // gentle horizontal pan offset (world px) only when portrait pure-view is taller than map
    let lastIsLandscape = false;

    function isPortraitView() {
      return !callbacks.isLandscape();
    }

    function getActiveBounds() {
      if (isPortraitView()) return PORTRAIT_BOUNDS[currentMap] || PORTRAIT_BOUNDS.interior;
      return { x: 0, y: 0, w: MAP_W, h: MAP_H };
    }

    function resizeCanvas() {
      const cw = Math.max(160, canvas.clientWidth || 400);
      const ch = Math.max(160, canvas.clientHeight || 400);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rw = Math.round(cw * dpr);
      const rh = Math.round(ch * dpr);
      if (canvas.width !== rw || canvas.height !== rh) {
        canvas.width = rw;
        canvas.height = rh;
      }

      const inLandscape = !isPortraitView();
      if (inLandscape !== lastIsLandscape) {
        portraitPanX = 0;
        lastIsLandscape = inLandscape;
        // Gently bring any floor-roaming actor/cat back inside canonical interior height when rotating to landscape
        if (inLandscape && currentMap === 'interior') {
          if (actor.y > 532) { actor.y = 516; actor.ty = Math.min(actor.ty, 516); }
          cats.forEach(c => { if (c.zone === 'interior' && c.y > 532) { c.y = 492; c.ty = Math.min(c.ty, 492); } });
        }
      }

      if (inLandscape) {
        // LANDSCAPE (100% preserved v12!): full 800x600 scene contain-fit with seamless mirrored wings
        zoom = Math.min(rw / MAP_W, rh / MAP_H);
        offsetX = Math.round((rw - MAP_W * zoom) * 0.5);
        offsetY = Math.round((rh - MAP_H * zoom) * 0.5);
      } else {
        // PORTRAIT (v13!): full-bleed cover on native portrait map -> ZERO fake strips, ZERO dark borders!
        const b = getActiveBounds();
        zoom = Math.max(rw / b.w, rh / b.h);
        const visW = rw / zoom;
        const visH = rh / zoom;
        const maxPan = Math.max(0, (b.w - visW) * 0.5);
        if (portraitPanX > maxPan) portraitPanX = maxPan;
        if (portraitPanX < -maxPan) portraitPanX = -maxPan;
        const centerX = b.x + b.w * 0.5 + portraitPanX;
        const centerY = b.y + b.h * 0.5;
        offsetX = Math.round(rw * 0.5 - centerX * zoom);
        offsetY = Math.round(rh * 0.5 - centerY * zoom);
      }
    }

    // Runtime state
    let rafId = null;
    let running = false;
    let lastTs = 0;
    let time = 0;
    let currentMap = 'interior';
    let dayTime = 'day';

    const actor = {
      x: ACT_SPOTS.interior.writing.x,
      y: ACT_SPOTS.interior.writing.y,
      tx: ACT_SPOTS.interior.writing.x,
      ty: ACT_SPOTS.interior.writing.y,
      facing: 1,
      moving: false,
      walkPhase: 0,
      reactType: null,
      reactTimer: 0,
      tapRing: null,
      walkElapsed: 0,
      stuckTimer: 0,
      lastX: ACT_SPOTS.interior.writing.x,
      lastY: ACT_SPOTS.interior.writing.y
    };
    const tapRipples = [];
    function spawnTapRipple(x, y, color) {
      tapRipples.push({ x, y, color: color || '#8eeb80', life: 0.48, maxLife: 0.48 });
      if (tapRipples.length > 8) tapRipples.shift();
    }

    const blanket = {
      phase: 'idle',
      pull: 0,
      timer: 0,
      prop: null,
      tuckBounce: 0
    };

    function triggerBlanketLift(variant) {
      pendingWater = null;
      blanket.phase = 'lifting';
      blanket.timer = 0;
      blanket.prop = variant || 'shy';
      actor.reactType = variant === 'smirk' ? 'smirk' : 'shy';
      actor.reactTimer = 1.9;
      spawnParticles(646, 292, 10, variant === 'smirk' ? '#ffe066' : '#ff8db5', 110, -110, -40, 5, 0.8);
      if (variant === 'clover') spawnBurst(646, 260, '🍀 偷偷抱四叶草!', '#3a8c45');
      else if (variant === 'cat_liuliu') spawnBurst(646, 260, '🧡 六六钻被窝啦!', '#d97b1e');
      else if (variant === 'cat_babao') spawnBurst(646, 260, '🐾 八宝也在被窝!', '#6b5344');
      else if (variant === 'smirk') spawnBurst(646, 260, '😏 拉你一起进来!', '#4f8a58');
      else spawnBurst(646, 260, '😳 呀! 别掀被子!', '#e05684');
    }

    const cats = [
      { id: 'liuliu',  label: '六六',   zone: 'interior', x: 340, y: 452, tx: 340, ty: 452, pause: 3.2, hop: 0, facing: 1 },
      { id: 'babao',   label: '八宝',   zone: 'farm',     x: 356, y: 442, tx: 356, ty: 442, pause: 4.5, hop: 0, facing: -1 },
      { id: 'xiaoman', label: '✨小满', zone: 'interior', x: 520, y: 472, tx: 520, ty: 472, pause: 2.8, hop: 0, facing: -1 }
    ];

    const particles = [];
    const butterflies = [
      { x: 180, y: 310, vx: 18, phase: 0, color: '#fff38a', wing: '#ffd659' },
      { x: 520, y: 260, vx: -15, phase: 2.1, color: '#a8f0c6', wing: '#6dd49e' },
      { x: 640, y: 410, vx: -12, phase: 4.2, color: '#ffd1e3', wing: '#f79fbe' }
    ];
    const clouds = [
      { x: 120, y: -145, w: 96, speed: 9 },
      { x: 430, y: -185, w: 124, speed: 6.5 },
      { x: 690, y: -125, w: 84, speed: 11 }
    ];
    const fireflies = [];
    for (let i = 0; i < 22; i++) {
      fireflies.push({
        x: 40 + Math.random() * (MAP_W - 80),
        y: 40 + Math.random() * (MAP_H - 80),
        vx: (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        r: 2 + Math.random() * 1.5
      });
    }

    let smokeTimer = 0;
    let steamTimer = 0;

    const fishing = {
      active: false,
      phase: 'idle',
      timer: 0,
      waitDur: 1.45,
      holding: false,
      barY: 0.56,
      barH: 0.35,
      barVy: 0,
      fishY: 0.56,
      fishTargetY: 0.4,
      fishMoveTimer: 0.7,
      progress: 0.36,
      targetFish: null,
      resultTimer: 0,
      bobberX: 726,
      bobberY: 290,
      catchY: 290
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
      pendingWater = null;
      resetBlanketState();
      setMap('farm', true);
      actor.tx = ACT_SPOTS.farm.fishing.x;
      actor.ty = ACT_SPOTS.farm.fishing.y;
      actor.x = actor.tx; actor.y = actor.ty;
      actor.facing = 1; actor.moving = false;

      fishing.active = true;
      fishing.phase = 'casting';
      fishing.timer = 0;
      fishing.waitDur = 1.1 + Math.random() * 0.9;
      fishing.holding = false;
      fishing.barY = 0.56; fishing.barVy = 0;
      fishing.fishY = 0.56; fishing.fishTargetY = 0.32 + Math.random() * 0.36;
      fishing.fishMoveTimer = 0.6;
      fishing.progress = 0.36;
      fishing.targetFish = pickRandomFish();
      fishing.bobberX = 726; fishing.bobberY = 290;

      spawnSplash(726, 290, '#7ccdf5', 8);
      callbacks.playSfx('cast');
      callbacks.onFishingStateChange({ phase: 'casting', active: true });
    }

    function cancelFishing() {
      if (!fishing.active) return;
      fishing.active = false; fishing.phase = 'idle'; fishing.holding = false;
      callbacks.onFishingStateChange({ phase: 'idle', active: false });
    }

    function setFishingHold(isDown) {
      if (!fishing.active) return;
      if (fishing.phase === 'waiting' && isDown) fishing.timer += 0.25;
      fishing.holding = !!isDown;
    }

    // ==================== v14 INDOOR GREENERY PACK (overlay layers, interior only) ====================
    const decor = {
      water: { sill: 0, terrarium: 0, pothos: 0, monstera: 0 },
      lampOn: true,
      farmWater: { bed_porch: 0, bed_path: 0, bed_garden: 0 },
      farmLampOn: true
    };
    const decorSway = { sill: 0, terrarium: 0, pothos: 0, monstera: 0 };
    let pendingWater = null;
    const decorTimers = [];

    function decorStage(id) {
      const n = decor.water[id] || 0;
      return n >= DECOR_STAGE_AT[1] ? 3 : (n >= DECOR_STAGE_AT[0] ? 2 : 1);
    }
    function hitDecor(pt) {
      if (hitRect(pt, HOTSPOTS.interiorLamp)) return 'lamp';
      for (let i = 0; i < DECOR_IDS.length; i++) {
        const id = DECOR_IDS[i];
        if (hitRect(pt, HOTSPOTS[DECOR_HOTSPOT_KEY[id]])) return id;
      }
      return null;
    }

    function setDecorState(o) {
      if (!o || typeof o !== 'object') return;
      if (o.water && typeof o.water === 'object') {
        DECOR_IDS.forEach(id => {
          const n = Number(o.water[id]);
          if (isFinite(n) && n >= 0) decor.water[id] = Math.floor(n);
        });
      }
      if (typeof o.lampOn === 'boolean') decor.lampOn = o.lampOn;
      if (o.farmWater && typeof o.farmWater === 'object') {
        FARM_BED_IDS.forEach(id => {
          const n = Number(o.farmWater[id]);
          if (isFinite(n) && n >= 0) decor.farmWater[id] = Math.floor(n);
        });
      }
      if (typeof o.farmLampOn === 'boolean') decor.farmLampOn = o.farmLampOn;
    }
    function getDecorState() {
      return {
        water: Object.assign({}, decor.water),
        lampOn: decor.lampOn,
        farmWater: Object.assign({}, decor.farmWater),
        farmLampOn: decor.farmLampOn
      };
    }

    function decorSchedule(delay, fn) { decorTimers.push({ t: delay, fn }); }

    function onDecorTap(id) {
      if (id === 'lamp') {
        decor.lampOn = !decor.lampOn;
        spawnParticles(650, 196, decor.lampOn ? 14 : 6, decor.lampOn ? '#ffe27a' : '#cfc4a2', 150, -90, -20, 4, 0.8);
        spawnBurst(650, 168, decor.lampOn ? '💡 亮啦' : '🌙 晚安', decor.lampOn ? '#c98a10' : '#5a6a96');
        if (callbacks.onToggleLamp) callbacks.onToggleLamp(decor.lampOn);
        return;
      }
      const sp = ACT_SPOTS.interior['water_' + id];
      if (!sp) return;
      startWalkTo(sp.x, sp.y);
      actor.tapRing = { x: sp.x, y: sp.y, life: 0.55 };
      pendingWater = { id, t: 0 };
      callbacks.playSfx('step');
    }

    function performWater(id) {
      const c = DECOR_CENTER[id];
      const before = decorStage(id);
      decor.water[id] = (decor.water[id] || 0) + 1;
      const after = decorStage(id);
      decorSway[id] = 1;
      actor.facing = c.x >= actor.x ? 1 : -1;
      const topY = id === 'monstera' ? 256 : (id === 'sill' ? 196 : (id === 'terrarium' ? 210 : 162));
      const wide = id === 'sill' ? 96 : (id === 'pothos' ? 92 : (id === 'monstera' ? 56 : 28));
      for (let k = 0; k < 3; k++) {
        decorSchedule(k * 0.18, () => {
          spawnParticles(c.x, topY - 4, 6, k % 2 ? '#84d8ff' : '#c4efff', wide, 35, 105, 4, 0.72);
          callbacks.playSfx(k === 0 ? 'water' : 'water_drop');
        });
      }
      const heart = Math.random() < 0.38 || after > before;
      if (heart) decorSchedule(0.5, () => spawnBurst(c.x + (Math.random() - 0.5) * 18, topY - 16, '💚', '#d6577a'));
      if (after > before) {
        decorSchedule(0.75, () => {
          spawnParticles(c.x, topY + 8, 18, '#92db68', 150, -135, -45, 4, 0.9);
          spawnBurst(c.x, topY - 32, '🌱 长大啦!', '#2d7a3e');
        });
      }
      if (callbacks.onWaterPlant) callbacks.onWaterPlant({ id, count: decor.water[id], stage: after, grew: after > before, heart });
    }

    function updateDecor(dt) {
      DECOR_IDS.forEach(id => { if (decorSway[id] > 0) decorSway[id] = Math.max(0, decorSway[id] - dt * 0.75); });
      for (let i = decorTimers.length - 1; i >= 0; i--) {
        decorTimers[i].t -= dt;
        if (decorTimers[i].t <= 0) { const f = decorTimers[i].fn; decorTimers.splice(i, 1); f(); }
      }
      if (pendingWater) {
        pendingWater.t += dt;
        const sp = ACT_SPOTS.interior['water_' + pendingWater.id];
        if (currentMap !== 'interior' || !sp) pendingWater = null;
        else if (Math.hypot(actor.x - sp.x, actor.y - sp.y) < 6) { const id = pendingWater.id; pendingWater = null; performWater(id); }
        else if (pendingWater.t > 7) pendingWater = null;
      }
    }

    // --- Stardew warm pixel-art helpers (matching cabin outline & olive-moss palette) ---
    const OUT_LEAF = '#2a3d1c';
    const OUT_POT  = '#4a2812';
    const PAL_OLIVE = ['#3f6127', '#618a39', '#8cb552', '#b3d474'];
    const PAL_DEEP  = ['#315223', '#4b7832', '#73a349', '#99c466'];
    const PAL_SAGE  = ['#466b38', '#689151', '#91b873', '#b8d99a'];

    function pxEll(cx, cy, rx, ry, color, u) {
      u = u || 2;
      ctx.fillStyle = color;
      for (let j = -ry; j <= ry + 0.01; j += u) {
        const k = 1 - (j / ry) * (j / ry);
        const hw = Math.max(u * 0.5, Math.round(rx * Math.sqrt(Math.max(0, k)) / u) * u);
        ctx.fillRect(Math.round(cx - hw), Math.round(cy + j), Math.round(hw * 2), u);
      }
    }
    function leafBlob(cx, cy, rx, ry, pal) {
      pxEll(cx, cy, rx + 1.5, ry + 1.5, OUT_LEAF, 2);
      pxEll(cx, cy, rx, ry, pal[0], 2);
      pxEll(cx - 0.5, cy - 1, Math.max(2, rx - 2), Math.max(2, ry - 2), pal[1], 2);
      pxEll(cx - rx * 0.25, cy - ry * 0.3, Math.max(1.5, rx * 0.36), Math.max(1.5, ry * 0.32), pal[2], 2);
    }
    function swayOf(id, ph) {
      return Math.sin(time * 1.5 + ph) * 0.65 + (decorSway[id] > 0 ? Math.sin(time * 20 + ph) * decorSway[id] * 2.4 : 0);
    }
    function drawTerraPot(cx, baseY, w, h) {
      const lx = Math.round(cx - w / 2), ty = Math.round(baseY - h);
      // Outer dark brown pixel outline matching existing cabin pots
      drawPixelRect(lx - 2, ty - 1, w + 4, 6, OUT_POT);
      drawPixelRect(lx, ty + 4, w, h - 3, OUT_POT);
      drawPixelRect(lx + 2, baseY - 2, w - 4, 3, OUT_POT);
      // Rim & body fill
      drawPixelRect(lx - 1, ty, w + 2, 4, '#cf7948');
      drawPixelRect(lx, ty, w, 1, '#e69b6c');
      drawPixelRect(lx + 1, ty + 5, w - 2, h - 6, '#b86137');
      // Warm left highlight + right shade
      drawPixelRect(lx + 2, ty + 5, 2, h - 7, '#d98454');
      drawPixelRect(lx + w - 4, ty + 5, 3, h - 6, '#8f4422');
      // Soil rim line
      drawPixelRect(lx + 1, ty + 3, w - 2, 1, '#63371d');
    }

    // --- 1. Windowsill row of terracotta potted plants (grounded cleanly on sill top y=226, clear of laptop y=228) ---
    function drawSillPlants() {
      const st = decorStage('sill');
      const s = [1, 1.15, 1.3][st - 1];
      const xs = [154, 184, 214, 245], baseY = 226, ph = 11;
      drawPixelRect(142, 226, 114, 2, 'rgba(58, 32, 12, 0.28)');
      xs.forEach((cx, i) => {
        const top = baseY - ph;
        const px = cx + swayOf('sill', i * 1.3) * 0.7;
        if (i === 0) {
          // Rosette echeveria succulent
          leafBlob(px - 6 * s, top - 3 * s, 4.5 * s, 3.5 * s, PAL_SAGE);
          leafBlob(px + 6 * s, top - 3 * s, 4.5 * s, 3.5 * s, PAL_SAGE);
          leafBlob(px, top - 6 * s, 5.5 * s, 5 * s, PAL_OLIVE);
          drawPixelRect(px - 2, top - 7 * s, 4, 3, PAL_OLIVE[3]);
          if (st >= 3) { drawPixelRect(px - 2, top - 12 * s - 2, 4, 4, '#f28ca6'); drawPixelRect(px - 1, top - 12 * s - 1, 2, 2, '#ffe07d'); }
        } else if (i === 1) {
          // Bushy jade / small leafy green
          leafBlob(px - 5 * s, top - 6 * s, 4 * s, 5.5 * s, PAL_DEEP);
          leafBlob(px + 5 * s, top - 6 * s, 4 * s, 5.5 * s, PAL_OLIVE);
          leafBlob(px, top - 10 * s, 4.5 * s, 6 * s, PAL_OLIVE);
          if (st >= 2) leafBlob(px + 2, top - 14 * s, 3 * s, 3.5 * s, PAL_OLIVE);
        } else if (i === 2) {
          // Cute pixel saguaro/mini cactus
          const h = Math.round(13 * s), cw = Math.round(7 * s);
          drawPixelRect(px - cw / 2 - 1, top - h - 1, cw + 2, h + 2, OUT_LEAF);
          drawPixelRect(px - cw / 2, top - h, cw, h, PAL_DEEP[1]);
          drawPixelRect(px - cw / 2 + 1, top - h + 1, 2, h - 2, PAL_OLIVE[2]);
          // Tiny side arms
          drawPixelRect(px - cw / 2 - 4, top - h * 0.62 - 5, 5, 8, OUT_LEAF);
          drawPixelRect(px - cw / 2 - 3, top - h * 0.62 - 4, 3, 6, PAL_OLIVE[1]);
          drawPixelRect(px + cw / 2, top - h * 0.45 - 4, 5, 7, OUT_LEAF);
          drawPixelRect(px + cw / 2 + 1, top - h * 0.45 - 3, 3, 5, PAL_OLIVE[1]);
          drawPixelRect(px - 1, top - h + 4, 2, 2, '#f5ecc4');
          if (st >= 2) {
            drawPixelRect(px - 3, top - h - 4, 6, 4, '#e86f8c');
            drawPixelRect(px - 1, top - h - 5, 2, 2, '#ffe07d');
          }
        } else {
          // Plump trailing sedum
          leafBlob(px - 5 * s, top - 4 * s, 4.5 * s, 4 * s, PAL_DEEP);
          leafBlob(px + 5 * s, top - 5 * s, 4.5 * s, 4.5 * s, PAL_OLIVE);
          leafBlob(px, top - 8 * s, 4 * s, 4.5 * s, PAL_SAGE);
          if (st >= 3) {
            drawPixelRect(px - 3, top - 12 * s, 3, 3, '#ffad5c');
            drawPixelRect(px + 2, top - 11 * s, 3, 3, '#f28ca6');
          }
        }
        drawTerraPot(cx, baseY, 14, ph);
      });
    }

    // --- 2. Pothos vines cascading from the wall shelf ---
    function drawPothosVine(x0, y0, len, ph) {
      const n = Math.max(3, Math.floor(len / 9));
      let px = x0, py = y0;
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const x = x0 + Math.sin(i * 1.65 + ph) * 2.8 + (Math.sin(time * 1.35 + ph + i * 0.5) * 1.1 + swayOf('pothos', ph) * 1.1) * t;
        const y = y0 + i * 9;
        drawPixelRect(Math.min(px, x), py, 2, y - py + 2, OUT_LEAF);
        drawPixelRect(Math.min(px, x) + 1, py, 1, y - py + 1, PAL_OLIVE[1]);
        if (i > 0) {
          const lx = x + (i % 2 ? 4.5 : -4.5);
          leafBlob(lx, y, 4.2, 3.6, i % 3 === 0 ? PAL_OLIVE : PAL_DEEP);
        }
        px = x; py = y;
      }
      leafBlob(px, py + 6, 3.8, 4.5, PAL_OLIVE);
    }
    function drawPothos() {
      const st = decorStage('pothos');
      const lenL = [36, 52, 68][st - 1], lenR = [30, 46, 62][st - 1];
      // Leafy crowns resting right along the shelf corners so vines anchor naturally
      leafBlob(286, 148, 6.5, 4.5, PAL_DEEP);
      leafBlob(291, 146, 5, 3.5, PAL_OLIVE);
      leafBlob(402, 148, 6.5, 4.5, PAL_DEEP);
      leafBlob(397, 146, 5, 3.5, PAL_OLIVE);
      drawPothosVine(288, 152, lenL, 0.4);
      drawPothosVine(402, 152, lenR, 2.2);
      if (st >= 2) {
        leafBlob(319, 150, 4.5, 3.2, PAL_OLIVE);
        drawPothosVine(319, 154, st >= 3 ? 34 : 22, 3.6);
      }
      if (st >= 3) {
        drawPothosVine(281, 154, 28, 4.8);
      }
    }

    // --- 3. Big corner Monstera (龟背竹) tucked between desk & wicker basket, depth-sorted at y=344 ---
    const MON_LEAVES = [
      { dx: -16, dy: -22, rx: 12, ry: 11, flip: -1, st: 1 },
      { dx:  17, dy: -26, rx: 12, ry: 11, flip:  1, st: 1 },
      { dx:  -4, dy: -46, rx: 14, ry: 13, flip: -1, st: 1 },
      { dx:  15, dy: -54, rx: 11, ry: 10, flip:  1, st: 1 },
      { dx: -21, dy: -50, rx: 11, ry: 10, flip: -1, st: 2 },
      { dx:   3, dy: -70, rx: 13, ry: 12, flip:  1, st: 2 },
      { dx: -13, dy: -76, rx: 11, ry: 10, flip: -1, st: 3 },
      { dx:  20, dy: -74, rx: 10, ry:  9, flip:  1, st: 3 }
    ];
    // Pixel-art heart-shaped split monstera leaf with REAL side cutouts (wood shows through slits!)
    function drawMonsteraLeaf(lx, ly, rx, ry, pal) {
      const u = 2;
      const fillHeart = (rX, rY, col, cutSlits) => {
        ctx.fillStyle = col;
        for (let j = -rY; j <= rY; j += u) {
          const ny = j / rY; // -1 (top) to +1 (bottom tip)
          // Taper gracefully toward bottom tip, heart-lobed at top
          const taper = ny > 0 ? (1 - ny * 0.42) : (1 + ny * 0.12);
          const k = Math.max(0, 1 - ny * ny);
          const hw = Math.round((rX * Math.sqrt(k) * taper) / u) * u;
          if (hw < u) continue;
          // Top heart notch
          if (ny < -0.58 && hw > 4) {
            const gap = Math.max(2, Math.round(((-ny - 0.52) * rX * 0.55) / u) * u);
            ctx.fillRect(Math.round(lx - hw), Math.round(ly + j), Math.max(2, hw - gap), u);
            ctx.fillRect(Math.round(lx + gap), Math.round(ly + j), Math.max(2, hw - gap), u);
            continue;
          }
          // Authentic Monstera side fenestration slits (leave warm background visible!)
          const isSlit = cutSlits && (Math.abs(ny + 0.16) < 0.13 || Math.abs(ny - 0.34) < 0.12);
          if (isSlit) {
            const inner = Math.max(4, Math.round((hw * 0.46) / u) * u);
            ctx.fillRect(Math.round(lx - inner), Math.round(ly + j), inner * 2, u);
          } else {
            ctx.fillRect(Math.round(lx - hw), Math.round(ly + j), hw * 2, u);
          }
        }
      };
      // Crisp dark outline -> dark leaf body -> mid leaf -> warm top-left highlight -> central midrib
      fillHeart(rx + 2, ry + 2, OUT_LEAF, true);
      fillHeart(rx, ry, pal[0], true);
      fillHeart(Math.max(4, rx - 2), Math.max(4, ry - 2), pal[1], true);
      // Warm sunlit top-left lobe highlight
      drawPixelRect(lx - rx * 0.48, ly - ry * 0.48, Math.max(4, rx * 0.36), Math.max(3, ry * 0.25), pal[2]);
      drawPixelRect(lx + rx * 0.14, ly - ry * 0.44, Math.max(3, rx * 0.24), Math.max(2, ry * 0.2), pal[2]);
      // Central vein
      drawPixelRect(lx - 1, ly - ry * 0.45, 2, Math.round(ry * 1.2), pal[2]);
    }

    function drawMonstera() {
      const st = decorStage('monstera');
      const s = [0.95, 1.08, 1.2][st - 1];
      const cx = 360, baseY = 344;
      const potW = Math.round(30 * Math.min(1.12, s)), potH = Math.round(22 * Math.min(1.12, s));
      const topY = baseY - potH;
      // Ground shadow on wooden floorboards
      ctx.fillStyle = 'rgba(42, 24, 10, 0.32)';
      ctx.beginPath(); ctx.ellipse(cx, baseY + 1, potW * 0.68, 5, 0, 0, Math.PI * 2); ctx.fill();

      const leaves = MON_LEAVES.filter(l => l.st <= st);
      // Draw stems first
      leaves.forEach((l, i) => {
        const lx = cx + l.dx * s + swayOf('monstera', i * 0.9) * (-l.dy / 34);
        const ly = topY + l.dy * s;
        for (let k = 1; k <= 9; k++) {
          const t = k / 9;
          const sx = cx + (lx - cx) * t, sy = topY + 2 + (ly - topY) * t;
          drawPixelRect(sx - 2, sy - 2, 4, 4, OUT_LEAF);
          drawPixelRect(sx - 1, sy - 1, 2, 2, PAL_OLIVE[1]);
        }
      });
      // Draw leaves back-to-front (highest first)
      leaves.slice().sort((a, b) => a.dy - b.dy).forEach((l, i) => {
        const idx = MON_LEAVES.indexOf(l);
        const lx = Math.round(cx + l.dx * s + swayOf('monstera', idx * 0.9) * (-l.dy / 34));
        const ly = Math.round(topY + l.dy * s);
        drawMonsteraLeaf(lx, ly, Math.round(l.rx * s), Math.round(l.ry * s), i % 2 ? PAL_OLIVE : PAL_DEEP);
      });
      // Terracotta floor pot with decorative warm clay stripe
      drawTerraPot(cx, baseY, potW, potH);
      drawPixelRect(cx - potW / 2 + 3, topY + 10, potW - 6, 2, '#e3aa78');
    }

    // --- 4. Bed-head string lights wrapped with vine leaves ---
    const LIGHT_X0 = 566, LIGHT_X1 = 732, LIGHT_Y = 188, LIGHT_SAG = 12, LIGHT_N = 10;
    function lightY(x) { return LIGHT_Y + LIGHT_SAG * Math.sin(Math.PI * (x - LIGHT_X0) / (LIGHT_X1 - LIGHT_X0)); }
    function drawStringLights() {
      // Wall mounting pins anchored cleanly on cabin wood planks
      drawPixelRect(LIGHT_X0 - 4, LIGHT_Y - 3, 5, 6, '#3d220f');
      drawPixelRect(LIGHT_X0 - 3, LIGHT_Y - 2, 3, 4, '#8c5d36');
      drawPixelRect(LIGHT_X1 - 1, LIGHT_Y - 3, 5, 6, '#3d220f');
      drawPixelRect(LIGHT_X1,     LIGHT_Y - 2, 3, 4, '#8c5d36');
      // Cord
      for (let x = LIGHT_X0; x < LIGHT_X1; x += 3) drawPixelRect(x, lightY(x), 3, 2, '#3d2816');
      // Entwined vine leaves along cord
      for (let i = 0; i < LIGHT_N * 2; i++) {
        const x = LIGHT_X0 + 6 + (i + 0.5) * ((LIGHT_X1 - LIGHT_X0 - 12) / (LIGHT_N * 2));
        const y = lightY(x);
        const up = i % 2 === 0;
        leafBlob(Math.round(x), Math.round(y + (up ? -3 : 3)), 3.2, 2.5, i % 3 === 0 ? PAL_OLIVE : PAL_DEEP);
      }
      // Small fairy bulbs
      for (let i = 0; i < LIGHT_N; i++) {
        const x = LIGHT_X0 + 11 + i * ((LIGHT_X1 - LIGHT_X0 - 22) / (LIGHT_N - 1));
        const y = lightY(x);
        const tw = 0.5 + 0.5 * Math.sin(time * 3.1 + i * 1.65);
        drawPixelRect(x - 1, y + 1, 3, 3, '#3a2414');
        if (decor.lampOn) {
          drawPixelRect(x - 3, y + 4, 7, 7, 'rgba(255, 224, 128, 0.35)');
          drawPixelRect(x - 2, y + 4, 5, 6, i % 3 === 0 ? '#fff3b8' : (tw > 0.5 ? '#ffe382' : '#ffcf54'));
          drawPixelRect(x - 1, y + 5, 2, 2, '#ffffff');
        } else {
          drawPixelRect(x - 2, y + 4, 5, 6, '#4a3a2a');
          drawPixelRect(x - 1, y + 5, 3, 4, '#a69a82');
        }
      }
    }

    // --- 5. Glass terrarium (生态瓶) with mini plants & mushrooms grounded on the desk book stack ---
    function drawTerrarium() {
      const cx = 128, base = 247, st = decorStage('terrarium');
      const dx = swayOf('terrarium', 0.5) * 0.45;
      // Soft contact shadow on the green book cover
      ctx.fillStyle = 'rgba(32, 24, 12, 0.34)';
      ctx.fillRect(cx - 13, base - 1, 26, 3);
      // Outer glass bottle pixel outline (warm slate-teal so it blends with Stardew wood)
      pxEll(cx, base - 16, 14, 16, '#435852', 2);
      pxEll(cx, base - 16, 12, 14, 'rgba(178, 220, 212, 0.62)', 2);
      pxEll(cx, base - 16, 10, 12, 'rgba(222, 246, 238, 0.52)', 2);
      // Bottle neck & warm cork stopper
      drawPixelRect(cx - 6, base - 34, 12, 5, '#435852');
      drawPixelRect(cx - 5, base - 33, 10, 3, '#b8ddd4');
      drawPixelRect(cx - 5, base - 38, 10, 6, OUT_POT);
      drawPixelRect(cx - 4, base - 37, 8, 4, '#b8824d');
      drawPixelRect(cx - 4, base - 37, 8, 1, '#d8a670');
      // Layered soil + mossy bed inside jar
      drawPixelRect(cx - 10, base - 9, 20, 7, '#5c3c22');
      drawPixelRect(cx - 10, base - 9, 20, 2, '#4d7332');
      drawPixelRect(cx - 8, base - 5, 4, 2, '#3d2716');
      drawPixelRect(cx + 3, base - 6, 4, 2, '#7d5938');
      drawPixelRect(cx - 11, base - 2, 22, 2, '#435852');
      // Tiny plants inside jar (1 -> 2 -> 3 stems)
      const plants = [[-5, 9], [4, 12], [0, 15]].slice(0, st);
      plants.forEach((p, i) => {
        const px = cx + p[0] + dx * (p[1] / 14);
        drawPixelRect(px, base - 9 - p[1], 2, p[1], OUT_LEAF);
        leafBlob(px - 2.5, base - 10 - p[1], 3, 2.5, PAL_DEEP);
        leafBlob(px + 3, base - 11 - p[1], 3, 2.5, PAL_OLIVE);
        if (i === 2) leafBlob(px, base - 14 - p[1], 2.5, 2.5, PAL_OLIVE);
      });
      // Cute mini red-cap mushrooms (1 -> 2 -> 3 across stages)
      const shrooms = [[-7, 0], [6, 0], [1, 0]].slice(0, st);
      shrooms.forEach((m) => {
        const mx = cx + m[0], my = base - 9;
        drawPixelRect(mx - 1, my - 4, 3, 4, '#f3e8ce');
        drawPixelRect(mx - 4, my - 7, 9, 4, '#5e1e1e');
        drawPixelRect(mx - 3, my - 7, 7, 3, '#d94848');
        drawPixelRect(mx - 2, my - 7, 2, 1, '#fff8eb');
        drawPixelRect(mx + 1, my - 6, 2, 1, '#fff8eb');
      });
      // Crisp pixel glass highlight reflection
      drawPixelRect(cx - 9, base - 25, 2, 9, 'rgba(255, 255, 255, 0.72)');
      drawPixelRect(cx - 9, base - 14, 2, 2, 'rgba(255, 255, 255, 0.55)');
      // Stage 3 twilight firefly sparkle inside terrarium
      if (st >= 3 && dayTime !== 'day') {
        const a = 0.45 + 0.55 * Math.sin(time * 2.6);
        drawPixelRect(cx + Math.sin(time * 1.4) * 4, base - 20 + Math.cos(time * 1.7) * 3, 2, 2, `rgba(255, 246, 158, ${a})`);
      }
    }

    function drawInteriorDecorBack() {
      drawSillPlants();
      drawPothos();
      drawStringLights();
      drawTerrarium();
    }

    function drawDecorGlow() {
      if (currentMap !== 'interior' || !decor.lampOn) return;
      const k = dayTime === 'night' ? 1 : (dayTime === 'sunset' ? 0.65 : 0.24);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      // Broad warm cabin glow around bed-head & upper room (especially cozy at night)
      let gr = ctx.createRadialGradient(649, 224, 12, 649, 224, dayTime === 'night' ? 210 : 155);
      gr.addColorStop(0, `rgba(255, 212, 128, ${0.46 * k})`);
      gr.addColorStop(0.55, `rgba(255, 192, 96, ${0.20 * k})`);
      gr.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.fillStyle = gr;
      ctx.fillRect(420, 40, 380, 380);
      // Individual warm fairy-bulb halos
      for (let i = 0; i < LIGHT_N; i++) {
        const x = LIGHT_X0 + 11 + i * ((LIGHT_X1 - LIGHT_X0 - 22) / (LIGHT_N - 1));
        const y = lightY(x) + 7;
        const tw = 0.86 + 0.14 * Math.sin(time * 3.1 + i * 1.65);
        const r = (15 + 16 * k) * tw;
        gr = ctx.createRadialGradient(x, y, 1, x, y, r);
        gr.addColorStop(0, `rgba(255, 236, 158, ${0.36 + 0.54 * k})`);
        gr.addColorStop(1, 'rgba(255, 198, 96, 0)');
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // ==================== v19 FARM GARDEN PACK (overlay layers, farm only) ====================
    const farmBedSway = { bed_porch: 0, bed_path: 0, bed_garden: 0 };
    let scarecrowWobble = 0;
    const swingState = { sitting: false, phase: 0, amp: 0 };
    let pendingFarm = null; // { kind: 'water_bed'|'swing', id, t }

    function farmBedStage(id) {
      const n = decor.farmWater[id] || 0;
      return n >= FARM_FLOWER_STAGE_AT[1] ? 3 : (n >= FARM_FLOWER_STAGE_AT[0] ? 2 : 1);
    }

    function hitFarmDecor(pt) {
      if (currentMap !== 'farm') return null;
      if (hitRect(pt, HOTSPOTS.farmSwing)) return { kind: 'farm_swing', rx: 196, ry: 404 };
      if (hitRect(pt, HOTSPOTS.farmScarecrow)) return { kind: 'farm_scarecrow', rx: 422, ry: 456 };
      for (let i = 0; i < FARM_BED_IDS.length; i++) {
        const id = FARM_BED_IDS[i];
        if (hitRect(pt, HOTSPOTS[FARM_BED_HOTSPOT_KEY[id]])) {
          const c = FARM_BED_CENTER[id];
          return { kind: 'farm_bed', id, rx: c.x, ry: c.y };
        }
      }
      for (let i = 0; i < FARM_LAMPS.length; i++) {
        const lm = FARM_LAMPS[i];
        if (hitRect(pt, HOTSPOTS[lm.id])) return { kind: 'farm_lamp', id: lm.id, rx: lm.x, ry: lm.y - 8 };
      }
      return null;
    }

    function exitSwing(silent) {
      if (!swingState.sitting && !(pendingFarm && pendingFarm.kind === 'swing')) return;
      const wasSitting = swingState.sitting;
      swingState.sitting = false;
      swingState.amp = 0;
      if (pendingFarm && pendingFarm.kind === 'swing') pendingFarm = null;
      if (wasSitting) {
        if (currentMap === 'farm' && Math.hypot(actor.x - 196, actor.y - 424) < 34) {
          actor.x = 236;
          actor.y = 442;
        }
        actor.reactType = null;
        actor.reactTimer = 0;
        callbacks.onLeaveSwing(!!silent);
      }
    }

    function spawnPetals(x, y, count, colors) {
      const cols = colors || ['#ff9ec4', '#ffe27a', '#fff4f8', '#b8e994'];
      for (let i = 0; i < count; i++) {
        if (particles.length >= 80) particles.shift();
        particles.push({
          kind: 'petal',
          x: x + (Math.random() - 0.5) * 44,
          y: y - 4 - Math.random() * 14,
          vx: (Math.random() - 0.5) * 34,
          vy: -28 - Math.random() * 24,
          g: 42,
          phase: Math.random() * 6.28,
          color: cols[i % cols.length],
          size: 4,
          life: 1.35 + Math.random() * 0.45,
          maxLife: 1.8
        });
      }
    }

    function performFarmWater(id) {
      const c = FARM_BED_CENTER[id];
      if (!c) return;
      const before = farmBedStage(id);
      decor.farmWater[id] = (decor.farmWater[id] || 0) + 1;
      const after = farmBedStage(id);
      farmBedSway[id] = 1.0;
      actor.facing = c.x >= actor.x ? 1 : -1;
      const palette = id === 'bed_porch'
        ? ['#ff9eb8', '#ffd1dc', '#fff6b3', '#ffe6f0']
        : (id === 'bed_path'
          ? ['#caa6ff', '#ffb685', '#ffe875', '#fff8ec']
          : ['#8fd3ff', '#ff928b', '#ffe066', '#c2f0a8']);
      spawnPetals(c.x, c.y, 10, palette);
      decorSchedule(0.16, () => {
        spawnParticles(c.x, c.y - 4, 6, '#84d8ff', 42, -55, -20, 4, 0.65);
        callbacks.playSfx('water');
      });
      decorSchedule(0.42, () => {
        spawnBurst(c.x + (Math.random() - 0.5) * 14, c.y - 18, after > before ? '🌸 开得更盛啦!' : '💗', '#d6577a');
      });
      if (after > before) {
        decorSchedule(0.68, () => {
          spawnPetals(c.x, c.y - 8, 12, palette);
        });
      }
      callbacks.onWaterFlowerbed({ id, count: decor.farmWater[id], stage: after, grew: after > before });
    }

    function onFarmDecorTap(hit) {
      if (!hit) return;
      if (hit.kind === 'farm_lamp') {
        decor.farmLampOn = !decor.farmLampOn;
        spawnParticles(hit.rx, hit.ry, decor.farmLampOn ? 12 : 6, decor.farmLampOn ? '#ffe27a' : '#b8b09c', 90, -75, -20, 4, 0.72);
        spawnBurst(hit.rx, hit.ry - 16, decor.farmLampOn ? '🍄 亮啦' : '🌙 关灯', decor.farmLampOn ? '#c98a10' : '#5a6a96');
        callbacks.onToggleFarmLamp(decor.farmLampOn);
        return;
      }
      if (hit.kind === 'farm_scarecrow') {
        scarecrowWobble = 1.0;
        spawnParticles(422, 444, 10, '#f5d26b', 110, -85, -25, 4, 0.7);
        callbacks.playSfx('step');
        callbacks.onTapScarecrow();
        return;
      }
      if (hit.kind === 'farm_swing') {
        if (fishing.active) cancelFishing();
        pendingFarm = null;
        if (swingState.sitting) {
          swingState.amp = 1.25;
          spawnParticles(196, 404, 8, '#ffe27a', 90, -80, -25, 4, 0.7);
          spawnBurst(196, 356, '🌿 荡高一点~', '#2e7d47');
          callbacks.onPushSwing();
          return;
        }
        const sp = ACT_SPOTS.farm.swinging;
        startWalkTo(sp.x, sp.y);
        actor.tapRing = { x: sp.x, y: sp.y, life: 0.55 };
        pendingFarm = { kind: 'swing', id: 'swing', t: 0 };
        callbacks.playSfx('step');
        return;
      }
      if (hit.kind === 'farm_bed') {
        if (fishing.active) cancelFishing();
        exitSwing(true);
        const sp = ACT_SPOTS.farm['water_' + hit.id];
        if (!sp) return;
        startWalkTo(sp.x, sp.y);
        actor.tapRing = { x: sp.x, y: sp.y, life: 0.55 };
        pendingFarm = { kind: 'water_bed', id: hit.id, t: 0 };
        callbacks.playSfx('step');
      }
    }

    function updateFarmDecor(dt) {
      for (let i = 0; i < FARM_BED_IDS.length; i++) {
        const id = FARM_BED_IDS[i];
        if (farmBedSway[id] > 0) farmBedSway[id] = Math.max(0, farmBedSway[id] - dt * 0.85);
      }
      if (scarecrowWobble > 0) scarecrowWobble = Math.max(0, scarecrowWobble - dt * 1.15);
      if (swingState.sitting) {
        swingState.phase += dt * 2.35;
        swingState.amp += (1.0 - swingState.amp) * Math.min(1, dt * 1.8);
      } else if (swingState.amp > 0.01) {
        swingState.phase += dt * 1.9;
        swingState.amp = Math.max(0, swingState.amp - dt * 0.65);
      }
      if (pendingFarm) {
        pendingFarm.t += dt;
        if (currentMap !== 'farm') {
          pendingFarm = null;
        } else if (pendingFarm.kind === 'swing') {
          const sp = ACT_SPOTS.farm.swinging;
          if (Math.hypot(actor.x - sp.x, actor.y - sp.y) < 8) {
            pendingFarm = null;
            actor.x = sp.x; actor.y = sp.y; actor.tx = sp.x; actor.ty = sp.y; actor.moving = false;
            actor.facing = 1;
            swingState.sitting = true;
            swingState.phase = 0;
            swingState.amp = 1.0;
            spawnBurst(196, 358, '🌿 荡秋千~', '#2e7d47');
            callbacks.onSitSwing();
          } else if (pendingFarm.t > 7) {
            pendingFarm = null;
          }
        } else if (pendingFarm.kind === 'water_bed') {
          const sp = ACT_SPOTS.farm['water_' + pendingFarm.id];
          if (!sp) pendingFarm = null;
          else if (Math.hypot(actor.x - sp.x, actor.y - sp.y) < 8) {
            const bid = pendingFarm.id;
            pendingFarm = null;
            performFarmWater(bid);
          } else if (pendingFarm.t > 7) {
            pendingFarm = null;
          }
        }
      }
    }

    // --- 1. Vine Archway (藤蔓拱门) over upper-right entrance path (x=656..720, y=104..184) ---
    function drawFarmVineArchBack() {
      const lx = 656, rx = 720, by = 184, topY = 114;
      // Soft ground shadows under posts
      ctx.fillStyle = 'rgba(26, 40, 20, 0.30)';
      ctx.fillRect(lx - 5, by - 2, 16, 6);
      ctx.fillRect(rx - 5, by - 2, 16, 6);
      // Warm oak trellis posts
      [lx, rx].forEach(px => {
        drawPixelRect(px - 2, topY, 10, by - topY, '#3d2210');
        drawPixelRect(px, topY + 2, 6, by - topY - 4, '#8c552b');
        drawPixelRect(px + 1, topY + 2, 2, by - topY - 4, '#b87a42');
        // Small trellis rungs
        for (let ry = topY + 14; ry < by - 10; ry += 16) {
          drawPixelRect(px - 3, ry, 12, 3, '#5c3417');
          drawPixelRect(px - 2, ry + 1, 10, 1, '#a66b38');
        }
        // Climbing vines along posts
        for (let vy = by - 12; vy > topY + 4; vy -= 10) {
          const off = ((vy / 10) % 2 === 0) ? -3 : 4;
          drawPixelRect(px + off, vy, 5, 5, OUT_LEAF);
          drawPixelRect(px + off + 1, vy + 1, 3, 3, PAL_OLIVE[2]);
        }
      });
    }

    function drawFarmVineArchTop() {
      const lx = 656, rx = 720, cx = 688, topY = 114;
      // Curved wooden arch beam (pixel segments)
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const ax = Math.round(lx + t * (rx - lx));
        const ay = Math.round(topY - Math.sin(t * Math.PI) * 20);
        drawPixelRect(ax - 3, ay - 3, 8, 9, '#3d2210');
        drawPixelRect(ax - 2, ay - 2, 6, 6, '#965d30');
        drawPixelRect(ax - 1, ay - 2, 4, 2, '#c78c52');
      }
      // Lush leafy vine crown on top of arch
      const canopy = [
        [-30, 0, 9, 6], [-20, -9, 10, 7], [-9, -15, 11, 7], [2, -17, 11, 7],
        [13, -14, 10, 7], [23, -8, 10, 6], [31, 0, 9, 6]
      ];
      for (let i = 0; i < canopy.length; i++) {
        const c = canopy[i];
        const sw = Math.sin(time * 1.4 + i * 0.9) * 0.8;
        leafBlob(cx + c[0] + sw, topY + c[1] - 2, c[2], c[3], i % 2 ? PAL_OLIVE : PAL_DEEP);
      }
      // Gently swaying trailing vines & little blossoms hanging from the arch
      const strands = [
        { x: 664, y: 112, len: 18, col: '#ff9ec4' },
        { x: 676, y: 102, len: 22, col: '#ffe87c' },
        { x: 688, y: 98,  len: 20, col: '#fff5f8' },
        { x: 700, y: 102, len: 23, col: '#ff9ec4' },
        { x: 712, y: 112, len: 17, col: '#ffe87c' }
      ];
      for (let i = 0; i < strands.length; i++) {
        const st = strands[i];
        const sw = Math.sin(time * 1.7 + i * 1.3) * 2.2;
        for (let k = 0; k < st.len; k += 4) {
          const frac = k / st.len;
          const vx = Math.round(st.x + sw * frac * frac);
          const vy = Math.round(st.y + k);
          drawPixelRect(vx - 1, vy, 3, 4, OUT_LEAF);
          drawPixelRect(vx, vy + 1, 2, 2, PAL_OLIVE[2]);
          if (k % 8 === 4) {
            drawPixelRect(vx + (i % 2 ? 2 : -4), vy, 4, 3, PAL_SAGE[2]);
          }
        }
        // Tiny blossom at vine tip
        const fx = Math.round(st.x + sw);
        const fy = Math.round(st.y + st.len);
        drawPixelRect(fx - 2, fy - 1, 5, 5, '#4a2812');
        drawPixelRect(fx - 1, fy, 3, 3, st.col);
        drawPixelRect(fx, fy + 1, 1, 1, '#fff8c4');
      }
      // Crown accent blossoms
      const crownFlowers = [[-22, -10, '#ff9ec4'], [-6, -18, '#fff7d6'], [8, -17, '#ff9ec4'], [22, -9, '#ffe27a']];
      for (let i = 0; i < crownFlowers.length; i++) {
        const cf = crownFlowers[i];
        drawPixelRect(cx + cf[0] - 2, topY + cf[1] - 2, 5, 5, '#3b2414');
        drawPixelRect(cx + cf[0] - 1, topY + cf[1] - 1, 3, 3, cf[2]);
      }
    }

    // --- 5. Lotus Pond (池塘点缀: 荷叶 + 荷花 + 漂浮小灯笼) beside wishing well (cx=638, cy=300) ---
    function drawFarmLotusPond() {
      const cx = 638, cy = 300;
      // Mossy grass halo & stone rim
      pxEll(cx, cy + 1, 39, 22, '#3d6328', 2);
      pxEll(cx, cy, 36, 20, '#5a5a58', 2);
      pxEll(cx, cy, 33, 18, '#8a8c84', 2);
      // Sparkling pixel water
      pxEll(cx, cy + 1, 30, 15, '#256c8a', 2);
      pxEll(cx, cy + 2, 27, 12, '#3c96b8', 2);
      pxEll(cx - 2, cy + 3, 21, 9, '#55b4d1', 2);
      // Gentle water shimmer lines
      const sh = Math.round(Math.sin(time * 2.0) * 2);
      drawPixelRect(cx - 16 + sh, cy - 3, 8, 2, 'rgba(210, 245, 255, 0.65)');
      drawPixelRect(cx + 6 - sh, cy + 6, 9, 2, 'rgba(210, 245, 255, 0.55)');

      // Mossy pebbles around rim
      const pebbles = [[-30, -8], [-22, -16], [0, -18], [24, -14], [32, -4], [26, 12], [-26, 12]];
      for (let i = 0; i < pebbles.length; i++) {
        const px = cx + pebbles[i][0], py = cy + pebbles[i][1];
        drawPixelRect(px - 3, py - 2, 7, 5, '#424744');
        drawPixelRect(px - 2, py - 1, 5, 3, i % 2 ? '#9ea399' : '#7b857a');
        if (i % 2 === 0) drawPixelRect(px - 2, py - 2, 3, 2, '#6fa146');
      }

      // 3 Lotus Pads (荷叶) with tiny notch & gentle drift
      const bob1 = Math.sin(time * 1.6) * 1.1;
      const bob2 = Math.sin(time * 1.5 + 2.1) * 1.1;
      const pads = [
        { x: cx - 14 + bob1 * 0.6, y: cy + 2 + bob1 * 0.4, rx: 10, ry: 6 },
        { x: cx + 2 - bob2 * 0.5,  y: cy - 5 + bob2 * 0.4, rx: 8,  ry: 5 },
        { x: cx + 12 + bob1 * 0.4, y: cy + 5 - bob2 * 0.4, rx: 9,  ry: 5 }
      ];
      for (let i = 0; i < pads.length; i++) {
        const pd = pads[i];
        pxEll(pd.x, pd.y + 1, pd.rx + 1, pd.ry + 1, '#1e4d3a', 2);
        pxEll(pd.x, pd.y, pd.rx, pd.ry, '#458f44', 2);
        pxEll(pd.x - 1, pd.y - 1, Math.max(3, pd.rx - 3), Math.max(2, pd.ry - 2), '#6ebe58', 2);
        // Pad V-notch
        drawPixelRect(Math.round(pd.x + pd.rx * 0.4), Math.round(pd.y - 1), 4, 2, '#3c96b8');
      }

      // 1 Blooming Pink Lotus Flower (一朵荷花) on left-center pad
      const lx = Math.round(pads[0].x + 1), ly = Math.round(pads[0].y - 3);
      drawPixelRect(lx - 6, ly - 2, 12, 6, '#9c3259');
      drawPixelRect(lx - 5, ly - 3, 10, 5, '#f279a6');
      drawPixelRect(lx - 4, ly - 5, 8, 5, '#ffb3cf');
      drawPixelRect(lx - 2, ly - 6, 4, 4, '#ffe4ee');
      drawPixelRect(lx - 1, ly - 4, 2, 2, '#ffe055');

      // 1 Floating Paper Lantern (一盏小灯笼) gently bobbing on right-side water
      const fx = Math.round(cx + 14 + Math.sin(time * 1.2 + 0.8) * 2.2);
      const fy = Math.round(cy - 1 + Math.sin(time * 2.2) * 1.3);
      // Warm reflection ripple under lantern
      drawPixelRect(fx - 6, fy + 5, 12, 3, dayTime === 'day' ? 'rgba(255, 224, 145, 0.35)' : 'rgba(255, 220, 120, 0.72)');
      // Wooden floating tray
      drawPixelRect(fx - 6, fy + 2, 12, 4, '#4a2812');
      drawPixelRect(fx - 5, fy + 2, 10, 2, '#9c6230');
      // Glowing paper lantern body
      drawPixelRect(fx - 5, fy - 7, 10, 9, '#6e3a16');
      drawPixelRect(fx - 4, fy - 6, 8, 7, dayTime === 'day' ? '#fff3cf' : '#ffe082');
      drawPixelRect(fx - 2, fy - 4, 4, 4, '#fffbe0');
      drawPixelRect(fx - 4, fy - 8, 8, 2, '#8c4c22');
    }

    // --- 2. Flowerbeds (花坛 x3 along house wall / fence edges; 3 bloom stages) ---
    function drawSingleFlowerbed(id, rect, flowerColors) {
      const stg = farmBedStage(id);
      const sw = farmBedSway[id] > 0 ? Math.sin(time * 18) * farmBedSway[id] * 2.2 : Math.sin(time * 1.6 + rect.x * 0.05) * 0.5;
      const x = rect.x, y = rect.y, w = rect.w, h = rect.h;
      // Timber/stone border & dark soil
      drawPixelRect(x - 2, y + 6, w + 4, h - 4, '#452814');
      drawPixelRect(x, y + 8, w, h - 8, '#87552d');
      drawPixelRect(x + 2, y + 10, w - 4, h - 12, '#54351c');
      // Rich green foliage cushion (grows fuller with stage!)
      const leafCount = stg === 3 ? Math.floor(w / 7) : (stg === 2 ? Math.floor(w / 9) : Math.floor(w / 11));
      for (let i = 0; i < leafCount; i++) {
        const fx = x + 6 + (i / Math.max(1, leafCount - 1)) * (w - 12);
        const fy = y + 12 + (i % 2) * 3;
        leafBlob(fx + sw * 0.4, fy, stg === 3 ? 6.5 : 5.5, stg === 3 ? 4.5 : 3.8, i % 2 ? PAL_OLIVE : PAL_DEEP);
      }
      // Blossoms — count & size scale cleanly across stages 1 -> 2 -> 3
      const bloomCount = stg === 3 ? Math.max(8, Math.floor(w / 7)) : (stg === 2 ? Math.max(5, Math.floor(w / 10)) : 3);
      for (let i = 0; i < bloomCount; i++) {
        const frac = bloomCount === 1 ? 0.5 : i / (bloomCount - 1);
        const bx = Math.round(x + 6 + frac * (w - 12) + sw);
        const rowOff = (i % 3) * 3;
        const by = Math.round(y + (stg === 3 ? 4 : (stg === 2 ? 6 : 8)) + rowOff);
        const col = flowerColors[i % flowerColors.length];
        // Stem
        drawPixelRect(bx, by + 3, 2, 6, '#3c6e26');
        // Petals
        if (stg >= 2) {
          drawPixelRect(bx - 3, by - 2, 7, 7, '#3a2212');
          drawPixelRect(bx - 2, by - 1, 5, 5, col);
          drawPixelRect(bx - 1, by - 2, 3, 7, col);
          drawPixelRect(bx - 2, by, 7, 3, col);
          drawPixelRect(bx, by, 2, 2, '#fff5a8');
        } else {
          drawPixelRect(bx - 2, by - 1, 5, 5, '#3a2212');
          drawPixelRect(bx - 1, by, 3, 3, col);
          drawPixelRect(bx, by + 1, 1, 1, '#fff5a8');
        }
      }
    }

    function drawFarmFlowerbeds() {
      drawSingleFlowerbed('bed_porch', HOTSPOTS.farmBedPorch, ['#ff8fb8', '#ffe47a', '#fff6fa', '#ff9e7d']);
      drawSingleFlowerbed('bed_path', HOTSPOTS.farmBedPath, ['#c89cff', '#ffaa78', '#fff07c', '#ff8fb8']);
      drawSingleFlowerbed('bed_garden', HOTSPOTS.farmBedGarden, ['#7dc8ff', '#ff8282', '#ffe066', '#ffb6d9']);
    }

    // --- 3. Garden Swing (秋千) at x=166..226, baseY=432 ---
    function drawFarmSwing(st) {
      const cx = 196, topY = 372, baseY = 432, halfW = 28;
      // Ground shadow under A-frame
      ctx.fillStyle = 'rgba(26, 38, 22, 0.30)';
      ctx.beginPath(); ctx.ellipse(cx, baseY + 1, 32, 6, 0, 0, Math.PI * 2); ctx.fill();

      // Back A-frame timber legs
      [cx - halfW, cx + halfW].forEach(lx => {
        ctx.strokeStyle = '#3d2210'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(lx, topY + 2); ctx.lineTo(lx - 4, baseY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(lx, topY + 2); ctx.lineTo(lx + 4, baseY); ctx.stroke();
        ctx.strokeStyle = '#8c552b'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(lx, topY + 2); ctx.lineTo(lx - 4, baseY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(lx, topY + 2); ctx.lineTo(lx + 4, baseY); ctx.stroke();
      });

      // Top beam + flowering green vine
      drawPixelRect(cx - halfW - 6, topY - 3, halfW * 2 + 12, 9, '#3d2210');
      drawPixelRect(cx - halfW - 4, topY - 1, halfW * 2 + 8, 5, '#9e6233');
      drawPixelRect(cx - halfW - 4, topY - 1, halfW * 2 + 8, 2, '#c98c52');
      // Little vine leaves & flowers draped on top beam
      for (let i = -24; i <= 24; i += 10) {
        drawPixelRect(cx + i - 2, topY - 4, 6, 5, OUT_LEAF);
        drawPixelRect(cx + i - 1, topY - 3, 4, 3, i % 20 === 0 ? PAL_OLIVE[2] : PAL_SAGE[2]);
        if (i === -14 || i === 16) {
          drawPixelRect(cx + i, topY - 5, 3, 3, '#ff9ec4');
        }
      }

      // Compute gentle swing oscillation (active sitting vs idle breeze)
      const angle = swingState.sitting
        ? Math.sin(swingState.phase) * 0.22 * swingState.amp
        : Math.sin(time * 1.3) * 0.025;
      const ropeLen = 40;
      const seatOffsetX = Math.sin(angle) * ropeLen * 0.65;
      const seatOffsetY = (1 - Math.cos(angle)) * -8;
      const sx = Math.round(cx + seatOffsetX);
      const sy = Math.round(topY + ropeLen + seatOffsetY);

      // Back ropes
      ctx.strokeStyle = '#d4b47c'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 13, topY + 4); ctx.lineTo(sx - 13, sy);
      ctx.moveTo(cx + 13, topY + 4); ctx.lineTo(sx + 13, sy);
      ctx.stroke();

      // Wooden seat plank
      drawPixelRect(sx - 17, sy - 2, 34, 7, '#3d2210');
      drawPixelRect(sx - 15, sy - 1, 30, 5, '#b8763e');
      drawPixelRect(sx - 14, sy - 1, 28, 2, '#dca064');

      // Seated Chongbao swaying right on the swing!
      if (swingState.sitting) {
        const outfitId = (st && st.outfit) || 'butler';
        const mood = (st && st.mood) || 'happy';
        const sprite = images['out_' + outfitId] || images.out_butler;
        if (sprite && sprite.complete && sprite.naturalWidth) {
          const targetH = 82;
          const sc = targetH / sprite.naturalHeight;
          const dw = Math.round(sprite.naturalWidth * sc);
          const dh = Math.round(targetH);
          ctx.save();
          ctx.translate(sx, sy + 6);
          ctx.rotate(angle * 0.45);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(sprite, Math.round(-dw / 2), Math.round(-dh + 10), dw, dh);
          ctx.restore();
          // Front grip rope accents over hands
          drawPixelRect(sx - 14, sy - 16, 3, 14, '#e6c892');
          drawPixelRect(sx + 11, sy - 16, 3, 14, '#e6c892');
          drawEmoteBubble(sx, sy - dh + 6, mood, 'swinging');
        }
      }
    }

    // --- 6. Cute Scarecrow (稻草人) beside vegetable garden (x=422, baseY=488) ---
    function drawFarmScarecrow() {
      const cx = 422, by = 488;
      // Ground shadow
      ctx.fillStyle = 'rgba(26, 38, 22, 0.32)';
      ctx.beginPath(); ctx.ellipse(cx, by + 1, 13, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      // Wooden post
      drawPixelRect(cx - 3, by - 36, 6, 37, '#3d2210');
      drawPixelRect(cx - 2, by - 35, 4, 35, '#8c562c');
      // Crossbar arms + golden straw tufts
      drawPixelRect(cx - 18, by - 34, 36, 5, '#3d2210');
      drawPixelRect(cx - 16, by - 33, 32, 3, '#a46936');
      drawPixelRect(cx - 21, by - 35, 5, 7, '#e8c45a');
      drawPixelRect(cx + 16, by - 35, 5, 7, '#e8c45a');
      // Cozy plaid garden tunic
      drawPixelRect(cx - 10, by - 36, 20, 21, '#3d2210');
      drawPixelRect(cx - 8, by - 34, 16, 17, '#589452');
      drawPixelRect(cx - 8, by - 27, 16, 3, '#3c6e38');
      drawPixelRect(cx - 2, by - 34, 3, 17, '#3c6e38');
      drawPixelRect(cx + 2, by - 24, 5, 5, '#d98a4a'); // cute patch
      // Straw skirt edge
      drawPixelRect(cx - 9, by - 17, 18, 4, '#e6be50');
      // Burlap head with cute button eyes & rosy cheeks
      drawPixelRect(cx - 8, by - 50, 16, 15, '#4a2e16');
      drawPixelRect(cx - 6, by - 48, 12, 11, '#e8cfa0');
      drawPixelRect(cx - 4, by - 44, 2, 2, '#2d1c10');
      drawPixelRect(cx + 2, by - 44, 2, 2, '#2d1c10');
      drawPixelRect(cx - 6, by - 42, 2, 2, '#f28ca6');
      drawPixelRect(cx + 4, by - 42, 2, 2, '#f28ca6');
      drawPixelRect(cx - 2, by - 40, 4, 1, '#5a351a');
      // Wobbling straw sunhat!
      const tilt = scarecrowWobble > 0 ? Math.sin(time * 24) * scarecrowWobble * 0.28 : Math.sin(time * 1.5) * 0.03;
      const bounceY = scarecrowWobble > 0 ? -Math.abs(Math.sin(time * 18)) * scarecrowWobble * 4 : 0;
      ctx.save();
      ctx.translate(cx, Math.round(by - 50 + bounceY));
      ctx.rotate(tilt);
      // Brim
      drawPixelRect(-15, -3, 30, 6, '#593616');
      drawPixelRect(-13, -2, 26, 4, '#f0cb60');
      // Crown
      drawPixelRect(-9, -11, 18, 9, '#593616');
      drawPixelRect(-7, -10, 14, 7, '#f5d97a');
      // Green ribbon & tiny daisy on hat
      drawPixelRect(-8, -4, 16, 3, '#4c8c42');
      drawPixelRect(4, -8, 4, 4, '#fff8e6');
      drawPixelRect(5, -7, 2, 2, '#ff9ec4');
      ctx.restore();
    }

    // --- 4. Mushroom Lamps (蘑菇灯 x4) along the yard paths ---
    function drawFarmMushroomLamp(lamp) {
      const x = lamp.x, y = lamp.y;
      const lit = decor.farmLampOn;
      const warmNight = lit && (dayTime === 'night' || dayTime === 'sunset');
      // Mossy ground shadow
      ctx.fillStyle = 'rgba(24, 36, 20, 0.30)';
      ctx.beginPath(); ctx.ellipse(x, y + 1, 9, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      // Cream stem
      drawPixelRect(x - 4, y - 10, 8, 11, '#4a2b16');
      drawPixelRect(x - 3, y - 9, 6, 9, warmNight ? '#fff2c9' : '#e8dcc0');
      // Cute domed mushroom cap
      drawPixelRect(x - 10, y - 18, 20, 10, '#4a2314');
      drawPixelRect(x - 8, y - 21, 16, 4, '#4a2314');
      const capCol = lit ? (warmNight ? '#ffad4d' : '#e87846') : '#9c5b4a';
      const capHi  = lit ? (warmNight ? '#ffe999' : '#f7a568') : '#ba7a68';
      drawPixelRect(x - 9, y - 17, 18, 8, capCol);
      drawPixelRect(x - 7, y - 20, 14, 4, capCol);
      drawPixelRect(x - 6, y - 19, 10, 3, capHi);
      // Mushroom spots
      const spotCol = lit ? '#fff8d4' : '#ded2bc';
      drawPixelRect(x - 6, y - 15, 3, 3, spotCol);
      drawPixelRect(x + 2, y - 16, 3, 3, spotCol);
      drawPixelRect(x - 1, y - 19, 2, 2, spotCol);
      // Warm under-gill glow strip when lit
      if (lit) {
        drawPixelRect(x - 7, y - 10, 14, 2, warmNight ? '#fff3a8' : '#ffd98a');
      }
    }

    function drawFarmDecorBack() {
      drawFarmLotusPond();
      drawFarmFlowerbeds();
    }

    function drawFarmDecorGlow() {
      if (currentMap !== 'farm') return;
      const isDark = (dayTime === 'night' || dayTime === 'sunset');
      if (!isDark) return;
      const k = dayTime === 'night' ? 1.0 : 0.55;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      // Mushroom lamp warm pools when switched ON
      if (decor.farmLampOn) {
        for (let i = 0; i < FARM_LAMPS.length; i++) {
          const lm = FARM_LAMPS[i];
          const tw = 0.92 + 0.08 * Math.sin(time * 2.8 + i * 1.7);
          const r = (34 + 16 * k) * tw;
          const gr = ctx.createRadialGradient(lm.x, lm.y - 12, 2, lm.x, lm.y - 12, r);
          gr.addColorStop(0, `rgba(255, 230, 140, ${0.72 * k})`);
          gr.addColorStop(0.5, `rgba(255, 188, 92, ${0.30 * k})`);
          gr.addColorStop(1, 'rgba(255, 170, 70, 0)');
          ctx.fillStyle = gr;
          ctx.beginPath(); ctx.arc(lm.x, lm.y - 12, r, 0, Math.PI * 2); ctx.fill();
        }
      }
      // Floating pond lantern warm reflection halo
      const fx = 652 + Math.sin(time * 1.2 + 0.8) * 2.2;
      const fy = 298 + Math.sin(time * 2.2) * 1.3;
      const lr = 28 * (0.9 + 0.1 * Math.sin(time * 3.1));
      const lgr = ctx.createRadialGradient(fx, fy, 2, fx, fy, lr);
      lgr.addColorStop(0, `rgba(255, 232, 145, ${0.65 * k})`);
      lgr.addColorStop(1, 'rgba(255, 188, 90, 0)');
      ctx.fillStyle = lgr;
      ctx.beginPath(); ctx.arc(fx, fy, lr, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function catRestIndex(c) {
      if (c.zone !== currentMap) return -1;
      if (Math.hypot(c.tx - c.x, c.ty - c.y) > 2.5) return -1;
      const list = currentMap === 'interior' ? CAT_REST_SPOTS : FARM_CAT_REST_SPOTS;
      for (let i = 0; i < list.length; i++) {
        if (Math.hypot(c.x - list[i].x, c.y - list[i].y) < 12) return i;
      }
      return -1;
    }

    // ==================== PARTICLES ====================
    function spawnParticles(x, y, count, color, vxRange, vyMin, vyMax, size, life) {
      for (let i = 0; i < count; i++) {
        if (particles.length >= 80) particles.shift();
        particles.push({
          kind: 'dot',
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * vxRange,
          vy: vyMin + Math.random() * (vyMax - vyMin),
          g: 160,
          color, size: size || 4, life: life || 0.7, maxLife: life || 0.7
        });
      }
    }

    function spawnSplash(x, y, color, count) {
      spawnParticles(x, y, count || 10, color || '#74c7f7', 110, -140, -65, 5, 0.62);
    }

    function spawnBurst(x, y, text, color) {
      particles.push({
        kind: 'text', x, y, vx: 0, vy: -44,
        text, color: color || '#2d6e41', life: 1.2, maxLife: 1.2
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
        spawnBurst(cx, cy - 16, label || '💧 浇水!', '#2b7bb9');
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
      if (text) spawnBurst(actor.x, actor.y - 108, text, color);
      if (type === 'shy') spawnParticles(actor.x, actor.y - 78, 6, '#ff8eb3', 80, -90, -35, 5, 0.75);
      else if (type === 'pout') spawnParticles(actor.x, actor.y - 78, 6, '#75bbf5', 70, -70, -20, 4, 0.75);
      else if (type === 'angry') spawnParticles(actor.x, actor.y - 82, 8, '#f06254', 110, -115, -45, 5, 0.7);
      else if (type === 'happy' || type === 'smirk') spawnParticles(actor.x, actor.y - 82, 8, '#ffe066', 95, -110, -45, 5, 0.75);
    }

    function resetBlanketState() {
      blanket.phase = 'idle';
      blanket.pull = 0;
      blanket.timer = 0;
      blanket.prop = null;
      blanket.tuckBounce = 0;
    }

    function setMap(newMap, instantSnap) {
      if (newMap !== 'interior' && newMap !== 'farm') return;
      const changed = currentMap !== newMap;
      currentMap = newMap;
      if (changed) {
        particles.length = 0;
        portraitPanX = 0;
        pendingWater = null;
        pendingFarm = null;
        scarecrowWobble = 0;
        exitSwing(true);
        if (fishing.active && newMap !== 'farm') cancelFishing();
        if (newMap !== 'interior') {
          resetBlanketState();
          actor.reactType = null;
          actor.reactTimer = 0;
        }
      }
      const st = callbacks.getState();
      const actKey = (st && st.activity) || 'writing';
      const spot = (ACT_SPOTS[currentMap] && ACT_SPOTS[currentMap][actKey]) || ACT_SPOTS[currentMap].writing;
      if (instantSnap || changed) {
        actor.x = spot.x; actor.y = spot.y;
        actor.tx = spot.x; actor.ty = spot.y;
        actor.moving = false;
        actor.walkElapsed = 0; actor.stuckTimer = 0;
      }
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
          cat.x = wp.x; cat.y = wp.y; cat.tx = wp.x; cat.ty = wp.y;
          cat.pause = 2.5 + Math.random() * 4;
        });
      }
    }

    function roamCatsShuffle() {
      const order = cats.slice().sort(() => Math.random() - 0.5);
      order.forEach((cat, idx) => {
        cat.zone = (idx < 2 || Math.random() < 0.55) ? currentMap : (currentMap === 'interior' ? 'farm' : 'interior');
        const wps = CAT_WAYPOINTS[cat.zone];
        const wp = wps[(idx * 2 + Math.floor(Math.random() * wps.length)) % wps.length];
        cat.tx = wp.x; cat.ty = wp.y;
        if (cat.zone !== currentMap) { cat.x = wp.x; cat.y = wp.y; }
      });
    }

    function setDayTime(dt) {
      if (dt === 'day' || dt === 'sunset' || dt === 'night') dayTime = dt;
    }

    function walkToActivity(actKey, instant) {
      const sp = ACT_SPOTS[currentMap] && ACT_SPOTS[currentMap][actKey];
      if (!sp) return;
      pendingWater = null;
      pendingFarm = null;
      if (actKey !== 'swinging') {
        exitSwing(true);
      }
      if (actKey !== 'sleeping') {
        resetBlanketState();
        actor.reactType = null;
        actor.reactTimer = 0;
      }
      actor.tx = sp.x; actor.ty = sp.y;
      actor.walkElapsed = 0; actor.stuckTimer = 0;
      actor.lastX = actor.x; actor.lastY = actor.y;
      if (instant) {
        actor.x = sp.x; actor.y = sp.y; actor.moving = false;
      } else {
        actor.moving = Math.hypot(actor.tx - actor.x, actor.ty - actor.y) > 4;
      }
    }

    function clampWalkPoint(x, y) {
      if (currentMap === 'interior') {
        const maxY = isPortraitView() ? 632 : 532;
        let cx = Math.max(118, Math.min(620, x));
        let cy = Math.max(376, Math.min(maxY, y));
        // Keep floor walk targets outside the bed mattress footprint (x > 552, y < 442)
        if (cx > 552 && cy < 442) {
          if ((cx - 552) <= (442 - cy)) cx = 548;
          else cy = 446;
        }
        return { x: cx, y: cy };
      }
      return { x: Math.max(135, Math.min(675, x)), y: Math.max(366, Math.min(556, y)) };
    }

    // ==================== INPUT (EXACT REMAPPING IN BOTH PORTRAIT & ROTATED LANDSCAPE) ====================
    function mapPointFromEvent(ev) {
      const rect = canvas.getBoundingClientRect();
      const cx = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
      const cy = ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY;

      let lx, ly, scaleX, scaleY;
      if (callbacks.isForcedLandscape()) {
        lx = cy - rect.top;
        ly = rect.right - cx;
        scaleX = canvas.width / Math.max(1, rect.height);
        scaleY = canvas.height / Math.max(1, rect.width);
      } else {
        lx = cx - rect.left;
        ly = cy - rect.top;
        scaleX = canvas.width / Math.max(1, rect.width);
        scaleY = canvas.height / Math.max(1, rect.height);
      }
      return {
        mapX: (lx * scaleX - offsetX) / zoom,
        mapY: (ly * scaleY - offsetY) / zoom
      };
    }

    function hitRect(pt, r) {
      return pt.mapX >= r.x && pt.mapX <= r.x + r.w && pt.mapY >= r.y && pt.mapY <= r.y + r.h;
    }

    function distToRect(pt, r) {
      const dx = Math.max(r.x - pt.mapX, 0, pt.mapX - (r.x + r.w));
      const dy = Math.max(r.y - pt.mapY, 0, pt.mapY - (r.y + r.h));
      return Math.hypot(dx, dy);
    }

    function rectCenter(r) {
      return { x: r.x + r.w * 0.5, y: r.y + r.h * 0.5 };
    }

    function exitBedIfSleeping(isSleepingState, silent) {
      if (!isSleepingState) return;
      resetBlanketState();
      actor.reactType = null;
      actor.reactTimer = 0;
      if (currentMap === 'interior' && actor.x > 552 && actor.y < 442) {
        actor.x = 548;
        actor.y = 398;
      }
      callbacks.onWakeUp(!!silent);
    }

    function startWalkTo(tx, ty) {
      actor.tx = tx;
      actor.ty = ty;
      actor.walkElapsed = 0;
      actor.stuckTimer = 0;
      actor.lastX = actor.x;
      actor.lastY = actor.y;
      actor.moving = Math.hypot(tx - actor.x, ty - actor.y) > 4;
    }

    function getActorRect(tight) {
      const isBalcony = currentMap === 'farm' && actor.y < 290;
      const actorH = currentMap === 'interior' ? 118 : (isBalcony ? 74 : 98);
      const actorW = actorH * 0.68;
      if (tight) {
        return { x: actor.x - 28, y: actor.y - 96, w: 56, h: 104 };
      }
      const hw = actorW * 0.72;
      return { x: actor.x - hw, y: actor.y - actorH - 10, w: hw * 2, h: actorH + 22 };
    }

    function getCatRect(c, tight) {
      if (tight) return { x: c.x - 20, y: c.y - 44, w: 40, h: 48 };
      return { x: c.x - 34, y: c.y - 62, w: 68, h: 76 };
    }

    // Two-stage hotspot resolver: exact hit first, then magnetic snap to nearest hotspot within mobile touch radius
    function resolveTapTarget(pt, isSleepingInBed) {
      const isOnSwing = (currentMap === 'farm' && swingState.sitting);
      // Stage 1: Exact hits (strict priority)
      if (isSleepingInBed && hitRect(pt, HOTSPOTS.interiorBed)) {
        return { kind: 'bed_lift', rx: pt.mapX, ry: pt.mapY };
      }
      if (isOnSwing && hitRect(pt, HOTSPOTS.farmSwing)) {
        return { kind: 'farm_swing', rx: 196, ry: 404 };
      }
      if (currentMap === 'interior' && hitRect(pt, HOTSPOTS.interiorLamp)) {
        return { kind: 'decor', id: 'lamp', rx: pt.mapX, ry: pt.mapY };
      }

      const overDecor = (currentMap === 'interior' && hitDecor(pt)) || (currentMap === 'farm' && hitFarmDecor(pt));
      if (hitRect(pt, getActorRect(!!overDecor))) {
        if (isSleepingInBed) return { kind: 'bed_lift', rx: actor.x, ry: actor.y - 44 };
        if (isOnSwing) return { kind: 'farm_swing', rx: 196, ry: 404 };
        return { kind: 'actor', rx: actor.x, ry: actor.y - 44 };
      }

      for (let i = cats.length - 1; i >= 0; i--) {
        const c = cats[i];
        if (c.zone !== currentMap) continue;
        if (hitRect(pt, getCatRect(c, !!overDecor))) {
          return { kind: 'cat', cat: c, rx: c.x, ry: c.y - 24 };
        }
      }

      if (currentMap === 'interior') {
        const did = hitDecor(pt);
        if (did) {
          const dc = DECOR_CENTER[did] || { x: pt.mapX, y: pt.mapY };
          return { kind: 'decor', id: did, rx: dc.x, ry: dc.y };
        }
        const doorRect = isPortraitView() ? { x: 185, y: 634, w: 108, h: 78 } : HOTSPOTS.interiorDoor;
        if (hitRect(pt, doorRect)) {
          const c = rectCenter(doorRect);
          return { kind: 'door', target: 'farm', rx: c.x, ry: c.y };
        }
        if (hitRect(pt, HOTSPOTS.interiorBed)) {
          return { kind: 'bed', rx: pt.mapX, ry: pt.mapY };
        }
      } else {
        for (let i = 0; i < FARM_PLOTS.length; i++) {
          if (hitRect(pt, FARM_PLOTS[i])) {
            const c = rectCenter(FARM_PLOTS[i]);
            return { kind: 'plot', idx: i, rx: c.x, ry: c.y };
          }
        }
        if (hitRect(pt, HOTSPOTS.farmDoor)) {
          const c = rectCenter(HOTSPOTS.farmDoor);
          return { kind: 'door', target: 'interior', rx: c.x, ry: c.y };
        }
        if (hitRect(pt, HOTSPOTS.farmWell)) {
          const c = rectCenter(HOTSPOTS.farmWell);
          return { kind: 'well', rx: c.x, ry: c.y };
        }
        const fhit = hitFarmDecor(pt);
        if (fhit) return fhit;
      }

      // Stage 2: Magnetic near-hit (generous mobile touch padding; pick strictly nearest target!)
      // Note: interiorBed & seated farmSwing have NO outward snap so tapping nearby ground never traps the user.
      const candidates = [];
      const addCand = (dist, maxPad, prio, payload) => {
        if (dist <= maxPad) candidates.push({ dist, prio, payload });
      };

      if (!isSleepingInBed && !isOnSwing) {
        addCand(distToRect(pt, getActorRect(false)), 16, 2, { kind: 'actor', rx: actor.x, ry: actor.y - 44 });
      }
      cats.forEach(c => {
        if (c.zone !== currentMap) return;
        addCand(distToRect(pt, getCatRect(c)), 20, 1, { kind: 'cat', cat: c, rx: c.x, ry: c.y - 24 });
      });

      if (currentMap === 'interior') {
        if (pt.mapY <= 220) {
          const lc = rectCenter(HOTSPOTS.interiorLamp);
          addCand(distToRect(pt, HOTSPOTS.interiorLamp), 24, 1, { kind: 'decor', id: 'lamp', rx: lc.x, ry: lc.y });
        }
        DECOR_IDS.forEach(id => {
          const r = HOTSPOTS[DECOR_HOTSPOT_KEY[id]];
          const pad = id === 'terrarium' ? 26 : 22;
          const dc = DECOR_CENTER[id] || rectCenter(r);
          addCand(distToRect(pt, r), pad, 1, { kind: 'decor', id, rx: dc.x, ry: dc.y });
        });
        const doorRect = isPortraitView() ? { x: 185, y: 634, w: 108, h: 78 } : HOTSPOTS.interiorDoor;
        const dc = rectCenter(doorRect);
        addCand(distToRect(pt, doorRect), 22, 3, { kind: 'door', target: 'farm', rx: dc.x, ry: dc.y });
      } else {
        FARM_PLOTS.forEach((r, idx) => {
          const c = rectCenter(r);
          addCand(distToRect(pt, r), 14, 1, { kind: 'plot', idx, rx: c.x, ry: c.y });
        });
        const dc = rectCenter(HOTSPOTS.farmDoor);
        addCand(distToRect(pt, HOTSPOTS.farmDoor), 20, 2, { kind: 'door', target: 'interior', rx: dc.x, ry: dc.y });
        const wc = rectCenter(HOTSPOTS.farmWell);
        addCand(distToRect(pt, HOTSPOTS.farmWell), 22, 2, { kind: 'well', rx: wc.x, ry: wc.y });
        if (!isOnSwing) {
          addCand(distToRect(pt, HOTSPOTS.farmSwing), 14, 2, { kind: 'farm_swing', rx: 196, ry: 404 });
        }
        addCand(distToRect(pt, HOTSPOTS.farmScarecrow), 18, 2, { kind: 'farm_scarecrow', rx: 422, ry: 456 });
        FARM_BED_IDS.forEach(id => {
          const r = HOTSPOTS[FARM_BED_HOTSPOT_KEY[id]];
          const bc = FARM_BED_CENTER[id];
          addCand(distToRect(pt, r), 16, 2, { kind: 'farm_bed', id, rx: bc.x, ry: bc.y });
        });
        FARM_LAMPS.forEach(lm => {
          addCand(distToRect(pt, HOTSPOTS[lm.id]), 18, 2, { kind: 'farm_lamp', id: lm.id, rx: lm.x, ry: lm.y - 8 });
        });
      }

      if (candidates.length > 0) {
        candidates.sort((a, b) => (a.dist - b.dist) || (a.prio - b.prio));
        return candidates[0].payload;
      }
      return null;
    }

    let dragState = null;

    function handleTapAt(pt) {
      const st = callbacks.getState() || {};
      const isSleepingState = (st.activity === 'sleeping');
      const isSleepingInBed = (currentMap === 'interior' && isSleepingState && !actor.moving && Math.hypot(actor.x - 646, actor.y - 356) < 28);

      const hit = resolveTapTarget(pt, isSleepingInBed);
      if (hit) {
        spawnTapRipple(hit.rx, hit.ry, '#ffe27a');
        if (hit.kind === 'bed_lift') {
          callbacks.onLiftBlanket();
          return;
        }
        if (hit.kind === 'actor') {
          if (isSleepingState) exitBedIfSleeping(true, true);
          exitSwing(true);
          callbacks.onPokeChongbao();
          return;
        }
        if (hit.kind === 'cat') {
          const c = hit.cat;
          c.hop = 1.0;
          spawnBurst(c.x, c.y - 54, c.id === 'xiaoman' ? '✨ 喵～' : '💚 呼噜~', '#3c8052');
          callbacks.onTapCat(c.id);
          return;
        }
        if (hit.kind === 'decor') {
          if (hit.id !== 'lamp') exitBedIfSleeping(isSleepingState, true);
          onDecorTap(hit.id);
          return;
        }
        if (hit.kind === 'farm_swing' || hit.kind === 'farm_scarecrow' || hit.kind === 'farm_bed' || hit.kind === 'farm_lamp') {
          onFarmDecorTap(hit);
          return;
        }
        if (hit.kind === 'door') {
          exitBedIfSleeping(isSleepingState, true);
          exitSwing(true);
          callbacks.onTapDoor(hit.target);
          return;
        }
        if (hit.kind === 'bed') {
          callbacks.onTapBed();
          return;
        }
        if (hit.kind === 'plot') {
          exitBedIfSleeping(isSleepingState, true);
          exitSwing(true);
          pendingFarm = null;
          const r = FARM_PLOTS[hit.idx];
          actor.facing = 1;
          startWalkTo(396, Math.min(525, Math.max(430, r.y + 24)));
          callbacks.onTapFarmPlot(hit.idx);
          return;
        }
        if (hit.kind === 'well') {
          exitBedIfSleeping(isSleepingState, true);
          exitSwing(true);
          pendingFarm = null;
          callbacks.onTapWell();
          return;
        }
      }

      // Tap-to-walk on floor / yard: cleanly leave bed (if sleeping), swing (if swinging), or any activity!
      if (fishing.active && (fishing.phase === 'caught' || fishing.phase === 'escaped')) {
        cancelFishing();
      }
      if (isSleepingState) {
        exitBedIfSleeping(true, false);
      } else if (swingState.sitting) {
        exitSwing(false);
      } else if (st.activity && st.activity !== 'daydream') {
        actor.reactType = null;
        actor.reactTimer = 0;
        callbacks.onLeaveActivity();
      }
      pendingWater = null;
      pendingFarm = null;
      const cl = clampWalkPoint(pt.mapX, pt.mapY);
      startWalkTo(cl.x, cl.y);
      actor.tapRing = { x: cl.x, y: cl.y, life: 0.55 };
      spawnTapRipple(cl.x, cl.y, '#8eeb80');
      callbacks.playSfx('step');
    }

    function handlePointerDown(ev) {
      if (ev.isPrimary === false) return;
      if (fishing.active && (fishing.phase === 'reeling' || fishing.phase === 'waiting' || fishing.phase === 'bite')) {
        ev.preventDefault();
        setFishingHold(true);
        return;
      }
      const pt = mapPointFromEvent(ev);
      if (isPortraitView()) {
        const b = getActiveBounds();
        const visW = canvas.width / zoom;
        if (b.w - visW > 18) {
          dragState = { id: ev.pointerId, startX: ev.clientX, startY: ev.clientY, startPan: portraitPanX, moved: false, pt };
          return;
        }
      }
      handleTapAt(pt);
    }

    function handlePointerMove(ev) {
      if (!dragState || (dragState.id != null && ev.pointerId !== dragState.id)) return;
      const dx = ev.clientX - dragState.startX;
      const dy = ev.clientY - dragState.startY;
      // Generous 14px drag threshold so natural iPhone finger tap jitter never swallows a tap
      if (!dragState.moved && Math.hypot(dx, dy) > 14 && Math.abs(dx) >= Math.abs(dy) * 0.8) {
        dragState.moved = true;
      }
      if (dragState.moved) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / Math.max(1, rect.width);
        portraitPanX = dragState.startPan - (dx * scaleX) / zoom;
        resizeCanvas();
      }
    }

    function handlePointerUp(ev) {
      if (fishing.holding) setFishingHold(false);
      if (dragState && (dragState.id == null || !ev || ev.pointerId === dragState.id)) {
        const d = dragState;
        dragState = null;
        if (!d.moved) handleTapAt(d.pt);
      }
    }

    function handlePointerCancel() {
      if (fishing.holding) setFishingHold(false);
      dragState = null;
    }

    function handleKeyDown(ev) {
      if (ev.code === 'Space' && fishing.active && (fishing.phase === 'reeling' || fishing.phase === 'waiting' || fishing.phase === 'bite')) {
        ev.preventDefault();
        setFishingHold(true);
      }
    }
    function handleKeyUp(ev) {
      if (ev.code === 'Space' && fishing.holding) setFishingHold(false);
    }

    canvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // ==================== UPDATE LOOP ====================
    function update(dt) {
      time += dt;
      resizeCanvas();

      // 1. Chongbao walk (with anti-stuck watchdog so he never twitches or locks up)
      const dx = actor.tx - actor.x;
      const dy = actor.ty - actor.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 3) {
        actor.walkElapsed += dt;
        const step = Math.min(dist, 160 * dt);
        actor.x += (dx / dist) * step;
        actor.y += (dy / dist) * step;
        if (Math.abs(dx) > 1) actor.facing = dx > 0 ? 1 : -1;
        actor.moving = true;
        actor.walkPhase += dt * 11;
        const moved = Math.hypot(actor.x - actor.lastX, actor.y - actor.lastY);
        actor.lastX = actor.x; actor.lastY = actor.y;
        if (moved < 0.4) actor.stuckTimer += dt;
        else actor.stuckTimer = 0;

        if (actor.walkElapsed > 4.5 || actor.stuckTimer > 0.6) {
          actor.tx = actor.x; actor.ty = actor.y;
          actor.moving = false;
          actor.walkElapsed = 0; actor.stuckTimer = 0;
          pendingWater = null;
          pendingFarm = null;
        } else if (Math.random() < dt * 7) {
          particles.push({
            kind: 'dot', x: actor.x + (Math.random() - 0.5) * 14, y: actor.y - 2,
            vx: -actor.facing * (12 + Math.random() * 14), vy: -14 - Math.random() * 12,
            g: 35, color: currentMap === 'interior' ? '#d9bc91' : '#c9a675', size: 4, life: 0.36, maxLife: 0.36
          });
        }
      } else {
        actor.x = actor.tx; actor.y = actor.ty; actor.moving = false;
        actor.walkElapsed = 0; actor.stuckTimer = 0;
      }

      if (actor.reactTimer > 0) {
        actor.reactTimer = Math.max(0, actor.reactTimer - dt);
        if (actor.reactTimer === 0) actor.reactType = null;
      }
      if (actor.tapRing) {
        actor.tapRing.life -= dt;
        if (actor.tapRing.life <= 0) actor.tapRing = null;
      }
      for (let i = tapRipples.length - 1; i >= 0; i--) {
        tapRipples[i].life -= dt;
        if (tapRipples[i].life <= 0) tapRipples.splice(i, 1);
      }

      // 2. Blanket lift animation
      if (blanket.phase !== 'idle') {
        blanket.timer += dt;
        if (blanket.phase === 'lifting') {
          blanket.pull = Math.min(1, blanket.timer / 0.22);
          if (blanket.timer >= 0.22) { blanket.phase = 'exposed'; blanket.timer = 0; }
        } else if (blanket.phase === 'exposed') {
          blanket.pull = 1;
          if (blanket.timer >= 0.82) { blanket.phase = 'yanking'; blanket.timer = 0; callbacks.playSfx('yank'); }
        } else if (blanket.phase === 'yanking') {
          const t = Math.min(1, blanket.timer / 0.19);
          blanket.pull = 1 - t * t;
          if (blanket.timer >= 0.19) { blanket.pull = 0; blanket.phase = 'snug'; blanket.timer = 0; blanket.tuckBounce = 1.0; }
        } else if (blanket.phase === 'snug') {
          blanket.tuckBounce = Math.max(0, 1 - blanket.timer / 0.45);
          if (blanket.timer >= 0.45) { blanket.phase = 'idle'; blanket.tuckBounce = 0; }
        }
      }

      // 3. Cats roaming
      cats.forEach(c => {
        if (c.hop > 0) c.hop = Math.max(0, c.hop - dt * 2.4);
        if (c.zone !== currentMap) return;
        const cdx = c.tx - c.x, cdy = c.ty - c.y, cd = Math.hypot(cdx, cdy);
        if (cd > 2.5) {
          const sp = c.id === 'xiaoman' ? 58 : 48;
          const s = Math.min(cd, sp * dt);
          c.x += (cdx / cd) * s; c.y += (cdy / cd) * s;
          if (Math.abs(cdx) > 1) c.facing = cdx > 0 ? 1 : -1;
        } else {
          c.pause -= dt;
          if (catRestIndex(c) >= 0) {
            c.zzz = (c.zzz || 0) - dt;
            if (c.zzz <= 0) {
              c.zzz = 1.8;
              particles.push({ kind: 'text', x: c.x + 16, y: c.y - 52, vx: 6, vy: -16, text: c.id === 'xiaoman' ? '✨' : 'z', color: '#6a8fb8', life: 1.6, maxLife: 1.6 });
            }
          }
          if (c.pause <= 0) {
            const wps = CAT_WAYPOINTS[currentMap];
            const restPool = currentMap === 'interior' ? CAT_REST_SPOTS : FARM_CAT_REST_SPOTS;
            const free = restPool.filter(r => !cats.some(o => o !== c && o.zone === currentMap && Math.hypot(o.tx - r.x, o.ty - r.y) < 30));
            if (free.length && Math.random() < 0.34) {
              const r = free[Math.floor(Math.random() * free.length)];
              c.tx = r.x; c.ty = r.y;
              c.pause = 9 + Math.random() * 7;
            } else {
              const wp = wps[Math.floor(Math.random() * wps.length)];
              c.tx = wp.x + (Math.random() - 0.5) * 26;
              c.ty = wp.y + (Math.random() - 0.5) * 16;
              c.pause = 4.2 + Math.random() * 5.2;
            }
          }
        }
      });

      // 4. Clouds, smoke, steam, butterflies, fireflies
      clouds.forEach(cl => {
        cl.x += cl.speed * dt;
        if (cl.x > MAP_W + 180) cl.x = -180;
      });

      if (currentMap === 'farm') {
        smokeTimer += dt;
        if (smokeTimer > 0.42) {
          smokeTimer = 0;
          particles.push({
            kind: 'smoke', x: 370 + (Math.random() - 0.5) * 8, y: 54,
            vx: 10 + Math.random() * 10, vy: -24 - Math.random() * 10,
            size: 8 + Math.random() * 5, life: 2.6, maxLife: 2.6
          });
        }
        butterflies.forEach(b => {
          b.phase += dt * 7;
          b.x += b.vx * dt;
          b.y += Math.sin(b.phase * 0.45) * 22 * dt;
          if (b.x < 30) { b.x = 30; b.vx = Math.abs(b.vx); }
          if (b.x > MAP_W - 30) { b.x = MAP_W - 30; b.vx = -Math.abs(b.vx); }
          if (b.y < 140) b.y = 140;
          if (b.y > 460) b.y = 460;
        });
      } else {
        steamTimer += dt;
        if (steamTimer > 0.55) {
          steamTimer = 0;
          particles.push({
            kind: 'smoke', x: 248 + (Math.random() - 0.5) * 5, y: 254,
            vx: (Math.random() - 0.5) * 6, vy: -18 - Math.random() * 6,
            size: 5 + Math.random() * 3, life: 1.4, maxLife: 1.4
          });
        }
      }

      if (dayTime === 'night' || dayTime === 'sunset') {
        fireflies.forEach(f => {
          f.phase += dt * 2.8;
          f.x += (f.vx + Math.sin(f.phase * 0.7) * 10) * dt;
          f.y += (f.vy + Math.cos(f.phase * 0.6) * 8) * dt;
          if (f.x < 20) f.x = MAP_W - 20;
          if (f.x > MAP_W - 20) f.x = 20;
          if (f.y < 40) f.y = MAP_H - 40;
          if (f.y > MAP_H - 40) f.y = 40;
        });
      }

      if (currentMap === 'interior' || pendingWater || decorTimers.length) updateDecor(dt);
      if (currentMap === 'farm' || pendingFarm) updateFarmDecor(dt);
      if (fishing.active) updateFishing(dt);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        p.x += (p.vx || 0) * dt;
        if (p.kind === 'petal') p.x += Math.sin(time * 4.2 + (p.phase || 0)) * 22 * dt;
        p.y += (p.vy || 0) * dt;
        if (p.g) p.vy += p.g * dt;
      }
    }

    function updateFishing(dt) {
      fishing.timer += dt;
      if (fishing.phase === 'casting') {
        if (fishing.timer >= 0.42) { fishing.phase = 'waiting'; fishing.timer = 0; callbacks.onFishingStateChange({ phase: 'waiting', active: true }); }
      } else if (fishing.phase === 'waiting') {
        if (fishing.timer >= fishing.waitDur) {
          fishing.phase = 'bite'; fishing.timer = 0;
          spawnSplash(fishing.bobberX, fishing.bobberY, '#9ee0ff', 12);
          callbacks.playSfx('bite');
          callbacks.onFishingStateChange({ phase: 'bite', active: true });
        }
      } else if (fishing.phase === 'bite') {
        if (fishing.timer >= 0.5) { fishing.phase = 'reeling'; fishing.timer = 0; callbacks.onFishingStateChange({ phase: 'reeling', active: true, fish: fishing.targetFish }); }
      } else if (fishing.phase === 'reeling') {
        const accel = fishing.holding ? -2.35 : 1.85;
        fishing.barVy += accel * dt;
        fishing.barVy *= 0.92;
        fishing.barVy = Math.max(-1.15, Math.min(1.15, fishing.barVy));
        fishing.barY += fishing.barVy * dt;
        const maxTop = 1 - fishing.barH;
        if (fishing.barY < 0) { fishing.barY = 0; fishing.barVy = Math.max(0, -fishing.barVy * 0.2); }
        else if (fishing.barY > maxTop) { fishing.barY = maxTop; fishing.barVy = Math.min(0, -fishing.barVy * 0.35); }

        const f = fishing.targetFish;
        fishing.fishMoveTimer -= dt;
        if (fishing.fishMoveTimer <= 0) {
          fishing.fishMoveTimer = 0.65 + Math.random() * (1.25 / f.speed);
          fishing.fishTargetY = 0.12 + Math.random() * 0.76;
        }
        fishing.fishY += (fishing.fishTargetY - fishing.fishY) * Math.min(1, dt * 2.1 * f.speed);
        fishing.fishY = Math.max(0.08, Math.min(0.92, fishing.fishY));

        const fishInBar = (fishing.fishY >= fishing.barY - 0.035) && (fishing.fishY <= fishing.barY + fishing.barH + 0.035);
        if (fishInBar) fishing.progress = Math.min(1, fishing.progress + dt * 0.32);
        else fishing.progress = Math.max(0, fishing.progress - dt * 0.14);

        if (fishing.progress >= 1) {
          fishing.phase = 'caught'; fishing.resultTimer = 1.5; fishing.catchY = fishing.bobberY;
          spawnSplash(fishing.bobberX, fishing.bobberY, '#9ee0ff', 16);
          spawnParticles(actor.x + 28, actor.y - 68, 16, '#ffe066', 140, -150, -60, 5, 0.9);
          callbacks.playSfx('catch');
          const note = f.isBottle ? BOTTLE_NOTES[Math.floor(Math.random() * BOTTLE_NOTES.length)] : null;
          callbacks.onFishingComplete({ success: true, fish: f, note });
          callbacks.onFishingStateChange({ phase: 'caught', active: true, fish: f });
        } else if (fishing.progress <= 0) {
          fishing.phase = 'escaped'; fishing.resultTimer = 1.0;
          callbacks.playSfx('escape');
          callbacks.onFishingComplete({ success: false, fish: f });
          callbacks.onFishingStateChange({ phase: 'escaped', active: true });
        }
      } else if (fishing.phase === 'caught' || fishing.phase === 'escaped') {
        fishing.resultTimer -= dt;
        if (fishing.phase === 'caught') fishing.catchY -= dt * 52;
        if (fishing.resultTimer <= 0) cancelFishing();
      }
    }

    // ==================== SEAMLESS HARMONIOUS PIXEL-ART SURROUNDINGS ====================
    function drawPixelRect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawSeamlessSurroundings(visL, visT, visR, visB) {
      const vw = visR - visL;
      const vh = visB - visT;

      if (currentMap === 'interior') {
        // EXACT edge-matched dark-oak cabin surround (#2b201f) -> 100% invisible seam around map_interior.webp!
        drawPixelRect(visL, visT, vw, vh, '#2b201f');
        for (let py = Math.floor(visT / 32) * 32; py < visB; py += 32) {
          drawPixelRect(visL, py, vw, 2, '#241a19');
          drawPixelRect(visL, py + 2, vw, 6, 'rgba(72, 49, 36, 0.16)');
        }

        // Above cabin roof (Portrait): cozy rustic attic beam, mini pixel plant shelf, heart frame, ivy & warm fairy lights!
        if (visT < -18) {
          // Top wooden rafter beam + cozy cabin attic shelf in upper-middle area
          const shelfY = Math.max(visT + 74, -148);
          if (visT < -95) {
            // Subtle warm wooden wall backing strip behind attic shelf
            drawPixelRect(90, shelfY - 58, 620, 68, 'rgba(62, 39, 25, 0.45)');
            // Wooden attic shelf plank
            drawPixelRect(160, shelfY, 480, 10, '#6e4424');
            drawPixelRect(160, shelfY, 480, 3, '#966137');
            drawPixelRect(190, shelfY + 10, 10, 12, '#4d2e17');
            drawPixelRect(600, shelfY + 10, 10, 12, '#4d2e17');

            // Left potted succulent on attic shelf
            drawPixelRect(212, shelfY - 18, 22, 18, '#b5633f');
            drawPixelRect(209, shelfY - 22, 28, 6, '#cf764e');
            drawPixelRect(216, shelfY - 34, 14, 12, '#4b9e4b');
            drawPixelRect(220, shelfY - 40, 6, 8, '#7ad16a');

            // Center cute pixel heart-and-clover keepsake plaque ("66" cozy wall frame!)
            drawPixelRect(366, shelfY - 48, 68, 44, '#593318');
            drawPixelRect(370, shelfY - 44, 60, 36, '#f6e4bc');
            // Tiny pink pixel heart inside frame
            drawPixelRect(388, shelfY - 34, 8, 8, '#e8688c');
            drawPixelRect(404, shelfY - 34, 8, 8, '#e8688c');
            drawPixelRect(392, shelfY - 26, 16, 8, '#e8688c');
            drawPixelRect(396, shelfY - 18, 8, 6, '#e8688c');
            drawPixelRect(390, shelfY - 32, 3, 3, '#ffc7d8');

            // Right stack of pixel books + mini candle jar
            drawPixelRect(492, shelfY - 10, 34, 10, '#4f8a58');
            drawPixelRect(496, shelfY - 18, 28, 8, '#c77a3e');
            drawPixelRect(554, shelfY - 18, 16, 18, '#d9c5a0');
            const cGlow = 0.5 + 0.5 * Math.sin(time * 5.2);
            ctx.fillStyle = `rgba(255, 222, 130, ${0.22 + cGlow * 0.16})`;
            ctx.beginPath(); ctx.arc(562, shelfY - 24, 20, 0, Math.PI * 2); ctx.fill();
            drawPixelRect(560, shelfY - 26, 4, 8, '#ffe680');
          }

          // Trailing lush pixel ivy cascades along left & right eaves
          [56, 118, 680, 742].forEach((ix, idx) => {
            const len = Math.min(-24 - visT, 68 + (idx % 2) * 34);
            for (let dy = 0; dy < len; dy += 12) {
              const iy = visT + 6 + dy;
              const sway = Math.round(Math.sin(dy * 0.12 + idx) * 6);
              drawPixelRect(ix + sway, iy, 12, 9, '#2e6334');
              drawPixelRect(ix + sway + 2, iy + 2, 8, 5, '#59a653');
              if (dy % 24 === 0) drawPixelRect(ix + sway + 10, iy + 4, 6, 5, '#438544');
            }
          });

          // Draping warm fairy string lights gracefully across top of cabin!
          const bulbColors = ['#fff3a8', '#ffd27d', '#c5f7b8', '#ffcad8'];
          const lightBaseY = Math.max(visT + 36, -66);
          for (let i = 0; i < 11; i++) {
            const bx = 46 + i * 70;
            const sag = Math.round(Math.sin((i / 10) * Math.PI) * 26);
            const by = lightBaseY + sag;
            if (i < 10) {
              const nx = 46 + (i + 1) * 70;
              const nsag = Math.round(Math.sin(((i + 1) / 10) * Math.PI) * 26);
              const ny = lightBaseY + nsag;
              ctx.strokeStyle = '#5c3c24';
              ctx.lineWidth = 2;
              ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(nx, ny); ctx.stroke();
            }
            const glow = 0.55 + 0.45 * Math.sin(time * 3.5 + i * 0.9);
            ctx.fillStyle = `rgba(255, 224, 130, ${glow * (dayTime === 'night' ? 0.48 : 0.28)})`;
            ctx.beginPath(); ctx.arc(bx, by + 5, 18, 0, Math.PI * 2); ctx.fill();
            drawPixelRect(bx - 3, by + 2, 6, 7, bulbColors[i % bulbColors.length]);
            drawPixelRect(bx - 1, by, 2, 2, '#5c3c24');
          }
        }

        // Below cabin cutout (Portrait): short 3-step timber entrance stairs -> cozy full-width wooden porch veranda deck!
        if (visB > MAP_H + 10) {
          const deckTop = MAP_H + 58;
          // 1. Cozy full-width wooden cabin porch deck below the 3 steps
          if (visB > deckTop) {
            drawPixelRect(visL, deckTop, vw, visB - deckTop, '#4d301c');
            drawPixelRect(visL, deckTop, vw, 4, '#7d502e');
            for (let py = deckTop + 20; py < visB; py += 22) {
              drawPixelRect(visL, py, vw, 2, '#3a2313');
              drawPixelRect(visL, py + 2, vw, 6, 'rgba(130, 84, 46, 0.22)');
            }
            // Subtle vertical plank seams
            for (let px = 40; px < MAP_W; px += 96) {
              drawPixelRect(px, deckTop + 4, 2, visB - deckTop, 'rgba(42, 24, 12, 0.35)');
            }
          }

          // 2. Crisp 3-step timber threshold stairs aligned cleanly under doorway (x: 184..290)
          drawPixelRect(184, MAP_H, 106, 62, '#543318');
          for (let s = 0; s < 3; s++) {
            const sy = MAP_H + s * 20;
            drawPixelRect(190, sy, 94, 17, s % 2 === 0 ? '#96643a' : '#855630');
            drawPixelRect(190, sy, 94, 3, '#b57e4e');
            drawPixelRect(190, sy + 16, 94, 4, '#472a13');
          }

          // 3. Cozy woven doormat right at the foot of the stairs
          const matY = deckTop + 16;
          if (visB > matY + 34) {
            drawPixelRect(196, matY, 82, 34, '#472812');
            drawPixelRect(200, matY + 4, 74, 26, '#c48f52');
            drawPixelRect(206, matY + 8, 62, 18, '#ddb073');
            // Tiny green pixel clover motif on doormat
            drawPixelRect(233, matY + 13, 4, 4, '#3d7d3d');
            drawPixelRect(238, matY + 13, 4, 4, '#3d7d3d');
            drawPixelRect(233, matY + 18, 4, 4, '#3d7d3d');
            drawPixelRect(238, matY + 18, 4, 4, '#3d7d3d');
          }

          // 4. Flanking cozy potted porch ferns & warm glowing porch lanterns + cute cat bowl!
          if (visB > deckTop + 48) {
            [114, 338].forEach((px) => {
              // Terracotta pot + lush green fern
              drawPixelRect(px - 12, deckTop + 14, 24, 18, '#a65735');
              drawPixelRect(px - 15, deckTop + 10, 30, 6, '#c46c45');
              drawPixelRect(px - 16, deckTop - 4, 32, 14, '#38783a');
              drawPixelRect(px - 10, deckTop - 10, 20, 10, '#5eb555');
            });

            // Warm glowing wooden porch lantern on right side (x=646)
            const lx = 646, ly = deckTop + 18;
            const lGlow = 0.65 + 0.35 * Math.sin(time * 3.8);
            ctx.fillStyle = `rgba(255, 214, 120, ${lGlow * (dayTime === 'night' ? 0.36 : 0.2)})`;
            ctx.beginPath(); ctx.arc(lx, ly, 36, 0, Math.PI * 2); ctx.fill();
            drawPixelRect(lx - 10, ly - 14, 20, 26, '#4a2b14');
            drawPixelRect(lx - 6, ly - 8, 12, 14, '#ffe58f');
            drawPixelRect(lx - 12, ly - 18, 24, 5, '#6e4220');
            drawPixelRect(lx - 12, ly + 12, 24, 5, '#6e4220');

            // Cute pixel cat food bowl on the cozy deck (x=512)
            drawPixelRect(496, deckTop + 26, 32, 14, '#d96c7c');
            drawPixelRect(500, deckTop + 24, 24, 6, '#f7c588');
            drawPixelRect(504, deckTop + 25, 16, 4, '#8f5629');
          }
        }
        return;
      }

      // ===== FARM MAP SURROUNDINGS: LIVING STARDEW SKY + FEATHERED FOREST CANOPY + LUSH MEADOW =====
      // 1. Living Stardew Sky (above y=40)
      const skyGrad = ctx.createLinearGradient(0, visT, 0, 40);
      if (dayTime === 'night') {
        skyGrad.addColorStop(0, '#10193d');
        skyGrad.addColorStop(1, '#23366e');
      } else if (dayTime === 'sunset') {
        skyGrad.addColorStop(0, '#d96f55');
        skyGrad.addColorStop(0.55, '#f5a167');
        skyGrad.addColorStop(1, '#ffcf8f');
      } else {
        skyGrad.addColorStop(0, '#6bbff0');
        skyGrad.addColorStop(0.65, '#a8e0ff');
        skyGrad.addColorStop(1, '#d2f2dc');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(visL, visT, vw, Math.max(0, 40 - visT));

      if (visT < -6) {
        if (dayTime === 'night') {
          for (let s = 0; s < 42; s++) {
            const sx = visL + hash2(s + 1) * vw;
            const sy = visT + 12 + hash2(s + 99) * Math.max(20, -54 - visT);
            const tw = 0.4 + 0.6 * Math.abs(Math.sin(time * 2.2 + s * 1.7));
            ctx.fillStyle = `rgba(255, 249, 204, ${tw})`;
            const sz = (s % 4 === 0) ? 4 : 3;
            ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
          }
          const mx = 665, my = Math.max(visT + 46, -135);
          ctx.fillStyle = 'rgba(255, 240, 160, 0.24)';
          ctx.beginPath(); ctx.arc(mx, my, 38, 0, Math.PI * 2); ctx.fill();
          drawPixelRect(mx - 14, my - 16, 26, 32, '#fff099');
          drawPixelRect(mx - 18, my - 10, 32, 20, '#fff099');
          drawPixelRect(mx - 4, my - 14, 22, 26, '#182557');
        } else {
          const sx = 120, sy = Math.max(visT + 46, -135);
          ctx.fillStyle = dayTime === 'sunset' ? 'rgba(255, 196, 110, 0.35)' : 'rgba(255, 248, 184, 0.35)';
          ctx.beginPath(); ctx.arc(sx, sy, 42, 0, Math.PI * 2); ctx.fill();
          drawPixelRect(sx - 16, sy - 16, 32, 32, dayTime === 'sunset' ? '#ffd178' : '#fff5a8');
          drawPixelRect(sx - 20, sy - 10, 40, 20, dayTime === 'sunset' ? '#ffd178' : '#fff5a8');
          drawPixelRect(sx - 10, sy - 20, 20, 40, dayTime === 'sunset' ? '#ffd178' : '#fff5a8');

          const cloudCol = dayTime === 'sunset' ? '#ffe0c2' : '#ffffff';
          const cloudShade = dayTime === 'sunset' ? '#f2b191' : '#d8effa';
          clouds.forEach(cl => {
            const cy = Math.max(visT + 30, cl.y);
            if (cy > -36) return;
            drawPixelRect(cl.x, cy, cl.w, 16, cloudShade);
            drawPixelRect(cl.x + 8, cy - 10, cl.w - 18, 16, cloudCol);
            drawPixelRect(cl.x + 22, cy - 18, cl.w * 0.45, 12, cloudCol);
          });
        }

        // Distant rolling pixel pine hills
        const hillFar = dayTime === 'night' ? '#1e3545' : (dayTime === 'sunset' ? '#5e6b4c' : '#65a66b');
        const hillNear = dayTime === 'night' ? '#173828' : (dayTime === 'sunset' ? '#3d6336' : '#357834');
        for (let hx = Math.floor(visL / 24) * 24; hx < visR + 24; hx += 24) {
          const h1 = 44 + Math.round(Math.sin(hx * 0.011) * 18 + Math.cos(hx * 0.025) * 10);
          drawPixelRect(hx, -h1, 26, h1 + 10, hillFar);
          const h2 = 22 + Math.round(Math.cos(hx * 0.018 + 1.2) * 10);
          drawPixelRect(hx, -h2, 26, h2 + 12, hillNear);
        }

        // Seamless fluffy 16-bit pixel forest treetop silhouettes melting straight into map_farm.webp top edge!
        const treeDark = dayTime === 'night' ? '#0d261a' : '#184a26';
        const treeMid  = dayTime === 'night' ? '#173d27' : '#2d6e32';
        const treeHi   = dayTime === 'night' ? '#245235' : '#4f9642';
        for (let tx = Math.floor(visL / 38) * 38; tx < visR + 38; tx += 38) {
          const th = 14 + Math.round(hash2(tx * 0.13) * 14);
          drawPixelRect(tx - 6, -th, 44, th + 8, treeDark);
          drawPixelRect(tx, -th - 6, 32, th + 4, treeMid);
          drawPixelRect(tx + 5, -th - 4, 18, 8, treeHi);
        }
      }

      // 2. Lush Seamless Pixel Meadow below & rich forest canopies along landscape left/right wings!
      const meadowBase = '#4b8030';
      drawPixelRect(visL, 0, vw, Math.max(0, visB), meadowBase);

      // Left & right landscape forest-wing seamless ping-pong mirrored foliage continuation from map_farm.webp!
      if (visL < -2 || visR > MAP_W + 2) {
        const bgImg = images.map_farm;
        if (bgImg && bgImg.complete && bgImg.naturalWidth) {
          const nw = bgImg.naturalWidth, nh = bgImg.naturalHeight;
          const sliceSrcW = Math.round(nw * 0.055);
          const sliceMapW = Math.round(MAP_W * 0.055);
          if (visL < -2) {
            ctx.save();
            ctx.beginPath(); ctx.rect(visL, 0, -visL + 2, MAP_H); ctx.clip();
            let step = 0;
            for (let x = 0; x > visL - sliceMapW; x -= sliceMapW, step++) {
              ctx.save();
              if (step % 2 === 0) { ctx.translate(x, 0); ctx.scale(-1, 1); }
              else { ctx.translate(x - sliceMapW, 0); }
              ctx.drawImage(bgImg, 0, 0, sliceSrcW, nh, 0, 0, sliceMapW, MAP_H);
              ctx.restore();
            }
            const lg = ctx.createLinearGradient(visL, 0, 0, 0);
            lg.addColorStop(0, 'rgba(12, 32, 15, 0.52)');
            lg.addColorStop(1, 'rgba(12, 32, 15, 0)');
            ctx.fillStyle = lg;
            ctx.fillRect(visL, 0, -visL, MAP_H);
            ctx.restore();
          }
          if (visR > MAP_W + 2) {
            ctx.save();
            ctx.beginPath(); ctx.rect(MAP_W - 2, 0, visR - MAP_W + 4, MAP_H); ctx.clip();
            let step = 0;
            for (let x = MAP_W; x < visR + sliceMapW; x += sliceMapW, step++) {
              ctx.save();
              if (step % 2 === 0) { ctx.translate(x + sliceMapW, 0); ctx.scale(-1, 1); }
              else { ctx.translate(x, 0); }
              ctx.drawImage(bgImg, nw - sliceSrcW, 0, sliceSrcW, nh, 0, 0, sliceMapW, MAP_H);
              ctx.restore();
            }
            const rg = ctx.createLinearGradient(MAP_W, 0, visR, 0);
            rg.addColorStop(0, 'rgba(12, 32, 15, 0)');
            rg.addColorStop(1, 'rgba(12, 32, 15, 0.52)');
            ctx.fillStyle = rg;
            ctx.fillRect(MAP_W, 0, visR - MAP_W, MAP_H);
            ctx.restore();
          }
        }
      }

      // Lush portrait meadow below farmstead (y >= MAP_H): rich sunlit grass tufts, bushes, wildflowers & aligned path!
      if (visB > MAP_H) {
        // Subtle shade gradient on left matching map_farm.webp's shady bottom-left forest corner
        drawPixelRect(visL, MAP_H, 165, visB - MAP_H, '#2e5e27');
        for (let gy = MAP_H + 4; gy < visB; gy += 28) {
          for (let gx = Math.floor(visL / 36) * 36; gx < visR; gx += 36) {
            if (gx >= 242 && gx <= 332) continue; // keep dirt path clear
            const h = hash2(gx * 0.37 + gy * 0.71);
            drawPixelRect(gx + 4, gy + 6, 14, 6, h > 0.5 ? '#5c963b' : '#3d7029');
            drawPixelRect(gx + 8, gy + 4, 6, 4, '#73ad49');
            if (h > 0.66) {
              // Colorful pixel wildflowers (daisy white, buttercup gold, petal pink)
              const fc = h > 0.88 ? '#ffb8cc' : (h > 0.77 ? '#fff078' : '#ffffff');
              drawPixelRect(gx + 18, gy + 14, 6, 6, fc);
              drawPixelRect(gx + 20, gy + 16, 2, 2, '#f0a630');
            }
          }
        }

        // Cozy pixel bushes framing the bottom corners
        [[56, MAP_H + 34], [136, MAP_H + 74], [430, MAP_H + 42], [690, MAP_H + 54], [748, MAP_H + 108]].forEach(([bx, by]) => {
          if (by > visB - 12) return;
          drawPixelRect(bx - 18, by - 4, 36, 18, '#1e4d23');
          drawPixelRect(bx - 14, by - 12, 28, 16, '#347533');
          drawPixelRect(bx - 8, by - 14, 16, 8, '#58a349');
          drawPixelRect(bx + 4, by - 8, 4, 4, '#ffcad8');
        });

        // Pixel-aligned continuing sandy dirt path (exact match to map_farm bottom exit x: 266..305!)
        drawPixelRect(256, MAP_H - 2, 62, visB - MAP_H + 4, '#bd8c44');
        drawPixelRect(264, MAP_H - 2, 46, visB - MAP_H + 4, '#d9ab5d');
        for (let py = MAP_H + 12; py < visB; py += 26) {
          // Warm pixel stepping stones & pebble texture along the path
          const sx = 272 + ((py / 26) % 2 === 0 ? 0 : 12);
          drawPixelRect(sx, py, 16, 10, '#bfa06e');
          drawPixelRect(sx + 2, py + 2, 12, 6, '#e6cd9e');
        }

        // Cute wooden picket fence posts flanking the garden exit path
        for (let fy = MAP_H + 22; fy < Math.min(visB - 10, MAP_H + 120); fy += 34) {
          [242, 324].forEach((fx) => {
            drawPixelRect(fx, fy, 10, 22, '#5c3618');
            drawPixelRect(fx + 2, fy + 2, 6, 16, '#9c6638');
            drawPixelRect(fx + 2, fy + 2, 6, 4, '#ba814e');
          });
        }
      }
    }

    // ==================== GAMEPLAY RENDERERS ====================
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
          drawPixelRect(box.x + 4, box.y + 6, box.w - 8, box.h - 12, 'rgba(139, 92, 46, 0.34)');
          ctx.strokeStyle = 'rgba(104, 65, 29, 0.65)';
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 4]);
          ctx.strokeRect(box.x + 5, box.y + 7, box.w - 10, box.h - 14);
          ctx.setLineDash([]);
          drawPixelRect(cx - 6, cy - 2, 12, 4, 'rgba(255, 246, 214, 0.78)');
          drawPixelRect(cx - 2, cy - 6, 4, 12, 'rgba(255, 246, 214, 0.78)');
          continue;
        }

        const soilMain = (plot && plot.watered) ? '#6e4323' : '#a8703b';
        const soilDark = (plot && plot.watered) ? '#4f2d14' : '#7d4f25';
        const soilEdge = (plot && plot.watered) ? '#845430' : '#bf844b';

        drawPixelRect(box.x + 2, box.y + 4, box.w - 4, box.h - 8, soilDark);
        drawPixelRect(box.x + 5, box.y + 7, box.w - 10, box.h - 14, soilMain);
        drawPixelRect(box.x + 8, box.y + 14, box.w - 16, 3, soilDark);
        drawPixelRect(box.x + 8, box.y + 26, box.w - 16, 3, soilDark);
        drawPixelRect(box.x + 8, box.y + 38, box.w - 16, 3, soilDark);
        drawPixelRect(box.x + 7, box.y + 8, box.w - 14, 2, soilEdge);

        if (plot && plot.watered && prog.state === 'growing') {
          const dropY = Math.sin(time * 5 + i) * 2;
          drawPixelRect(box.x + box.w - 14, box.y + 10 + dropY, 5, 6, '#7bd5ff');
          drawPixelRect(box.x + box.w - 13, box.y + 8 + dropY, 3, 2, '#d8f4ff');
        }

        if (prog.state === 'growing') {
          if (prog.pct < 0.35) {
            drawPixelRect(cx - 8, cy + 2, 4, 4, '#ead196');
            drawPixelRect(cx + 5, cy + 4, 4, 4, '#ead196');
            drawPixelRect(cx - 2, cy - 4, 4, 8, '#5ab850');
            drawPixelRect(cx - 6, cy - 8, 5, 4, '#7be067');
            drawPixelRect(cx + 1, cy - 8, 5, 4, '#7be067');
          } else if (prog.pct < 0.72) {
            drawPixelRect(cx - 2, cy - 6, 4, 14, '#3a8c3c');
            drawPixelRect(cx - 10, cy - 10, 9, 6, '#5dc454');
            drawPixelRect(cx + 1, cy - 12, 9, 6, '#7be067');
            drawPixelRect(cx - 6, cy - 14, 6, 5, '#9bf285');
          } else {
            drawPixelRect(cx - 12, cy - 8, 24, 14, '#368039');
            drawPixelRect(cx - 10, cy - 14, 20, 12, '#57bf4e');
            drawPixelRect(cx - 6, cy - 18, 12, 8, '#84e874');
            drawPixelRect(cx + 2, cy - 12, 4, 4, '#fff299');
          }
          const barW = box.w - 14, barX = box.x + 7, barY = box.y + box.h - 10;
          drawPixelRect(barX, barY, barW, 6, '#361f0d');
          drawPixelRect(barX + 1, barY + 1, Math.max(2, (barW - 2) * prog.pct), 4, plot.watered ? '#68d5ff' : '#89e86b');
        } else {
          const bob = Math.round(Math.sin(time * 6.5 + i * 0.9) * 3);
          drawRipePixelCrop(prog.crop.id, cx, cy - 2 + bob);
          ctx.strokeStyle = 'rgba(255, 228, 102, 0.92)';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(box.x + 3, box.y + 5, box.w - 6, box.h - 10);
          const spOn = Math.floor(time * 4 + i) % 2 === 0;
          if (spOn) { drawPixelRect(box.x + box.w - 14, box.y + 6, 8, 2, '#fff6a6'); drawPixelRect(box.x + box.w - 11, box.y + 3, 2, 8, '#fff6a6'); }
          else { drawPixelRect(box.x + 8, box.y + 8, 6, 2, '#fff6a6'); drawPixelRect(box.x + 10, box.y + 6, 2, 6, '#fff6a6'); }
        }
      }
    }

    function drawRipePixelCrop(cropId, cx, cy) {
      drawPixelRect(cx - 12, cy + 11, 24, 5, 'rgba(35, 20, 8, 0.45)');
      if (cropId === 'clover') {
        drawPixelRect(cx - 2, cy + 2, 4, 12, '#2d7a36');
        [[-11, -12], [2, -12], [-11, -1], [2, -1]].forEach(([ox, oy]) => {
          drawPixelRect(cx + ox, cy + oy, 10, 10, '#2e8c3e');
          drawPixelRect(cx + ox + 2, cy + oy + 2, 6, 6, '#6ae06a');
          drawPixelRect(cx + ox + 2, cy + oy + 2, 3, 2, '#c8ffc2');
        });
      } else if (cropId === 'catnip') {
        drawPixelRect(cx - 14, cy - 6, 28, 16, '#2f7f4f');
        drawPixelRect(cx - 11, cy - 12, 22, 14, '#56c27b');
        drawPixelRect(cx - 8, cy - 16, 16, 8, '#8be8a4');
        drawPixelRect(cx - 9, cy - 14, 5, 5, '#d6a4ff');
        drawPixelRect(cx + 4, cy - 16, 5, 5, '#e8c4ff');
      } else if (cropId === 'carrot') {
        drawPixelRect(cx - 10, cy - 18, 20, 10, '#44ab49');
        drawPixelRect(cx - 6, cy - 22, 12, 8, '#7ae06d');
        drawPixelRect(cx - 9, cy - 8, 18, 10, '#f27822');
        drawPixelRect(cx - 7, cy + 2, 14, 8, '#e36217');
        drawPixelRect(cx - 4, cy + 10, 8, 4, '#c44b0c');
        drawPixelRect(cx - 5, cy - 6, 4, 5, '#ffad5c');
      } else if (cropId === 'strawberry') {
        drawPixelRect(cx - 14, cy - 10, 28, 18, '#2f7d3a');
        drawPixelRect(cx - 10, cy - 14, 20, 10, '#52ba55');
        [[-10, -4], [2, -6]].forEach(([ox, oy]) => {
          drawPixelRect(cx + ox, cy + oy, 10, 11, '#e8384f');
          drawPixelRect(cx + ox + 2, cy + oy + 2, 6, 7, '#ff5972');
          drawPixelRect(cx + ox + 2, cy + oy + 2, 2, 2, '#ffe899');
          drawPixelRect(cx + ox + 6, cy + oy + 5, 2, 2, '#ffe899');
          drawPixelRect(cx + ox + 2, cy + oy - 2, 6, 3, '#5fd15c');
        });
      } else if (cropId === 'matcha') {
        drawPixelRect(cx - 15, cy - 6, 30, 16, '#296e39');
        drawPixelRect(cx - 12, cy - 14, 24, 14, '#4aa350');
        drawPixelRect(cx - 8, cy - 19, 16, 10, '#8fe36f');
        drawPixelRect(cx - 6, cy - 17, 5, 4, '#d9ff9e');
        drawPixelRect(cx + 3, cy - 13, 5, 4, '#d9ff9e');
      } else {
        drawPixelRect(cx - 2, cy + 2, 4, 12, '#3a8c3c');
        drawPixelRect(cx - 9, cy + 4, 7, 4, '#5dc454');
        drawPixelRect(cx - 13, cy - 19, 26, 22, '#f5b81d');
        drawPixelRect(cx - 11, cy - 21, 22, 26, '#ffd942');
        drawPixelRect(cx - 7, cy - 14, 14, 12, '#693b18');
        drawPixelRect(cx - 4, cy - 11, 5, 4, '#8f5527');
      }
    }

    function drawEmoteBubble(x, y, mood, activity) {
      const bob = Math.round(Math.sin(time * 5.2) * 2);
      const bx = Math.round(x - 18), by = Math.round(y - 42 + bob);
      drawPixelRect(bx, by, 36, 30, '#4a2a14');
      drawPixelRect(bx + 2, by + 2, 32, 26, '#fff8e7');
      drawPixelRect(bx + 14, by + 30, 8, 4, '#4a2a14');
      drawPixelRect(bx + 16, by + 28, 4, 4, '#fff8e7');

      const mx = bx + 18, my = by + 15;
      if (mood === 'shy' || blanket.phase === 'lifting' || blanket.phase === 'exposed') {
        drawPixelRect(mx - 7, my - 5, 6, 6, '#f25c84');
        drawPixelRect(mx + 1, my - 5, 6, 6, '#f25c84');
        drawPixelRect(mx - 5, my, 10, 4, '#f25c84');
        drawPixelRect(mx - 3, my + 4, 6, 3, '#f25c84');
        drawPixelRect(mx - 5, my - 4, 2, 2, '#ffc2d4');
      } else if (mood === 'pout') {
        drawPixelRect(mx - 2, my - 7, 4, 4, '#56aef5');
        drawPixelRect(mx - 5, my - 3, 10, 7, '#56aef5');
        drawPixelRect(mx - 3, my + 4, 6, 3, '#3b8ad1');
        drawPixelRect(mx - 3, my - 2, 2, 3, '#d9f2ff');
      } else if (mood === 'angry') {
        drawPixelRect(mx - 8, my - 7, 6, 3, '#e84338'); drawPixelRect(mx - 5, my - 7, 3, 6, '#e84338');
        drawPixelRect(mx + 2, my - 7, 6, 3, '#e84338'); drawPixelRect(mx + 2, my - 7, 3, 6, '#e84338');
        drawPixelRect(mx - 8, my + 4, 6, 3, '#e84338'); drawPixelRect(mx - 5, my + 1, 3, 6, '#e84338');
        drawPixelRect(mx + 2, my + 4, 6, 3, '#e84338'); drawPixelRect(mx + 2, my + 1, 3, 6, '#e84338');
      } else if (mood === 'smirk') {
        ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('😏', mx, my + 1);
      } else if (activity === 'sleeping') {
        ctx.fillStyle = '#4772b8'; ctx.font = 'bold 16px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(Math.floor(time * 2) % 2 === 0 ? 'Zz' : 'Zzz', mx, my + 1);
      } else {
        const icons = { writing: '✍️', working: '💻', studying: '📖', daydream: '☁️', resting: '🍵', swinging: '🌿' };
        ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(fishing.active ? '🎣' : (icons[activity] || '💚'), mx, my + 1);
      }
    }

    function drawChongbao(st) {
      if (currentMap === 'farm' && swingState.sitting) return;
      const outfitId = (st && st.outfit) || 'butler';
      const mood = (st && st.mood) || 'happy';
      const activity = (st && st.activity) || 'writing';
      const isSleepingInBed = (currentMap === 'interior' && activity === 'sleeping' && !actor.moving && Math.hypot(actor.x - 646, actor.y - 356) < 28);

      const sleepSpriteKey = (isSleepingInBed && blanket.pull > 0.15) ? 'out_pajama' : ('out_' + outfitId);
      const sprite = images[sleepSpriteKey] || images['out_' + outfitId] || images.out_butler;
      if (!sprite || !sprite.complete || !sprite.naturalWidth) return;

      const isBalcony = (currentMap === 'farm' && actor.y < 290);
      const targetH = isSleepingInBed ? 108 : (currentMap === 'interior' ? 118 : (isBalcony ? 74 : 98));
      const scale = targetH / sprite.naturalHeight;
      const drawW = Math.round(sprite.naturalWidth * scale);
      const drawH = Math.round(targetH);

      let ox = 0, oy = 0, rot = 0;
      if (actor.moving) { oy = -Math.abs(Math.sin(actor.walkPhase)) * 7; rot = Math.sin(actor.walkPhase) * 0.055; }
      else if (isSleepingInBed && blanket.pull > 0.2) { ox = Math.sin(time * 28) * 3.5; oy = -Math.abs(Math.sin(time * 16)) * 3; }
      else if (actor.reactType === 'angry') ox = Math.sin(time * 42) * 4;
      else if (actor.reactType === 'shy') rot = Math.sin(time * 16) * 0.08;
      else if (actor.reactType === 'pout') oy = Math.abs(Math.sin(time * 8)) * 4;
      else if (!isSleepingInBed) oy = Math.sin(time * 3.1) * 2;

      if (!isSleepingInBed) {
        ctx.fillStyle = 'rgba(26, 38, 22, 0.34)';
        ctx.beginPath(); ctx.ellipse(actor.x, actor.y - 2, drawW * 0.36, 7, 0, 0, Math.PI * 2); ctx.fill();
      }

      ctx.save();
      ctx.translate(Math.round(actor.x + ox), Math.round(actor.y + oy));
      if (rot !== 0) ctx.rotate(rot);
      if (actor.facing < 0 && !isSleepingInBed) ctx.scale(-1, 1);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sprite, Math.round(-drawW / 2), Math.round(-drawH), drawW, drawH);

      const isFlustered = mood === 'shy' || actor.reactType === 'shy' || (isSleepingInBed && blanket.pull > 0.15);
      if (isFlustered) {
        ctx.fillStyle = (isSleepingInBed && blanket.pull > 0.25) ? 'rgba(255, 84, 132, 0.78)' : 'rgba(255, 110, 150, 0.55)';
        ctx.fillRect(Math.round(-drawW * 0.21), Math.round(-drawH * 0.65), 10, 6);
        ctx.fillRect(Math.round(drawW * 0.08), Math.round(-drawH * 0.65), 10, 6);
      }
      ctx.restore();

      if (isSleepingInBed && blanket.pull > 0.35) {
        if (blanket.prop === 'clover') {
          drawRipePixelCrop('clover', 648, 326);
        } else if (blanket.prop === 'cat_liuliu' || blanket.prop === 'cat_babao') {
          const catImg = images[blanket.prop === 'cat_liuliu' ? 'cat_liuliu' : 'cat_babao'];
          if (catImg && catImg.complete && catImg.naturalWidth) {
            const ch = 40, cw = Math.round(catImg.naturalWidth * (ch / catImg.naturalHeight));
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(catImg, Math.round(672 - cw / 2), Math.round(338 - ch), cw, ch);
          }
        }
      }

      if (isSleepingInBed) {
        const pullPx = Math.round(blanket.pull * 46);
        const snapUp = blanket.tuckBounce > 0 ? Math.round(-Math.sin(blanket.tuckBounce * Math.PI) * 8) : 0;
        const qx = 594, qy = 304 + pullPx + snapUp, qw = 114, qh = Math.max(26, 72 - pullPx - snapUp);

        drawPixelRect(qx - 2, qy - 4, qw + 4, 12, '#3d5a3e');
        drawPixelRect(qx, qy - 2, qw, 9, '#f6efda');
        drawPixelRect(qx + 2, qy, qw - 4, 3, '#fffaf0');
        drawPixelRect(qx, qy + 7, qw, qh - 7, '#7ead7d');
        for (let px = qx + 12; px < qx + qw - 6; px += 22) drawPixelRect(px, qy + 7, 6, qh - 7, '#649264');
        for (let py = qy + 19; py < qy + qh - 4; py += 20) {
          drawPixelRect(qx, py, qw, 5, '#649264');
          drawPixelRect(qx, py + 5, qw, 2, '#b9dbb2');
        }
        drawPixelRect(qx, qy + 7, 5, qh - 7, 'rgba(46, 70, 44, 0.28)');
        drawPixelRect(qx + qw - 5, qy + 7, 5, qh - 7, 'rgba(46, 70, 44, 0.28)');
        drawPixelRect(qx, qy + qh - 5, qw, 5, 'rgba(46, 70, 44, 0.35)');
        if (blanket.phase === 'yanking' || blanket.phase === 'snug') {
          drawPixelRect(qx + 28, qy - 4, 10, 7, '#f7d2b5');
          drawPixelRect(qx + 76, qy - 4, 10, 7, '#f7d2b5');
        }
      }

      if (fishing.active && currentMap === 'farm') {
        const handX = Math.round(actor.x + 18), handY = Math.round(actor.y - 48);
        const tipX = Math.round(actor.x + 56);
        const tipY = Math.round(actor.y - 84 + Math.sin(time * (fishing.phase === 'reeling' ? 18 : 3)) * (fishing.phase === 'reeling' ? 4 : 1.5));

        ctx.strokeStyle = '#6e4219'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(handX, handY); ctx.lineTo(tipX, tipY); ctx.stroke();
        ctx.strokeStyle = '#c48d46'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(handX, handY); ctx.lineTo(tipX, tipY); ctx.stroke();

        const bobY = fishing.bobberY + (fishing.phase === 'bite' ? 6 : Math.sin(time * 4.5) * 2.5);
        ctx.strokeStyle = 'rgba(240, 250, 255, 0.85)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(tipX, tipY);
        ctx.quadraticCurveTo((tipX + fishing.bobberX) * 0.5, tipY + 12, fishing.bobberX, bobY); ctx.stroke();

        const ripR = 6 + ((time * 18) % 14);
        ctx.strokeStyle = `rgba(170, 232, 255, ${Math.max(0, 1 - ripR / 22)})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(fishing.bobberX, fishing.bobberY + 2, ripR, ripR * 0.45, 0, 0, Math.PI * 2); ctx.stroke();

        drawPixelRect(fishing.bobberX - 4, bobY - 4, 8, 5, '#e84338');
        drawPixelRect(fishing.bobberX - 4, bobY + 1, 8, 4, '#ffffff');

        if (fishing.phase === 'bite') {
          drawPixelRect(actor.x - 12, actor.y - drawH - 46, 24, 34, '#4a2a14');
          drawPixelRect(actor.x - 10, actor.y - drawH - 44, 20, 30, '#ffe45e');
          drawPixelRect(actor.x - 3, actor.y - drawH - 39, 6, 14, '#7a2e0d');
          drawPixelRect(actor.x - 3, actor.y - drawH - 22, 6, 5, '#7a2e0d');
        }
      }

      if (!(fishing.active && fishing.phase === 'bite')) {
        drawEmoteBubble(actor.x, actor.y - drawH + (isSleepingInBed ? 12 : -4), mood, activity);
      }
    }

    function drawSingleCat(c) {
      const im = images['cat_' + c.id];
      if (!im || !im.complete || !im.naturalWidth) return;
      const isBalcony = currentMap === 'farm' && c.y < 290;
      const targetH = currentMap === 'interior' ? 56 : (isBalcony ? 42 : 50);
      const scale = targetH / im.naturalHeight;
      const dw = Math.round(im.naturalWidth * scale), dh = Math.round(targetH);

      const floatY = c.id === 'xiaoman' ? (Math.sin(time * 3.4) * 5 - 4) : 0;
      const hopY = c.hop > 0 ? -Math.sin(c.hop * Math.PI) * 18 : 0;
      const walkBob = (Math.hypot(c.tx - c.x, c.ty - c.y) > 3) ? -Math.abs(Math.sin(time * 12)) * 4 : 0;

      ctx.fillStyle = c.id === 'xiaoman' ? 'rgba(255, 224, 120, 0.45)' : 'rgba(26, 38, 22, 0.30)';
      ctx.beginPath(); ctx.ellipse(c.x, c.y - 1, dw * 0.38, 5, 0, 0, Math.PI * 2); ctx.fill();

      if (c.id === 'xiaoman') {
        const sx = c.x + Math.cos(time * 2.5) * 20, sy = c.y - dh * 0.55 + Math.sin(time * 3.2) * 10;
        drawPixelRect(sx - 3, sy, 6, 2, '#fff5a8'); drawPixelRect(sx - 1, sy - 2, 2, 6, '#fff5a8');
      }

      ctx.save();
      const restPose = catRestIndex(c) >= 0 && !(c.hop > 0);
      ctx.translate(Math.round(c.x), Math.round(c.y + floatY + hopY + walkBob));
      if (c.facing < 0) ctx.scale(-1, 1);
      if (restPose) ctx.scale(1.06, 0.86 + Math.sin(time * 1.8) * 0.015);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(im, Math.round(-dw / 2), Math.round(-dh), dw, dh);
      ctx.restore();

      const tagW = c.id === 'xiaoman' ? 44 : 32;
      const tx = Math.round(c.x - tagW / 2), ty = Math.round(c.y + 3);
      drawPixelRect(tx, ty, tagW, 14, 'rgba(66, 38, 17, 0.80)');
      drawPixelRect(tx + 1, ty + 1, tagW - 2, 12, '#fff7e2');
      ctx.fillStyle = '#4a2c14'; ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(c.label, c.x, ty + 7.5);
    }

    function drawDayNightLighting(visL, visT, visR, visB) {
      if (dayTime === 'day') {
        if (currentMap === 'interior') {
          ctx.save();
          ctx.fillStyle = 'rgba(255, 246, 196, 0.11)';
          ctx.beginPath();
          ctx.moveTo(145, 110); ctx.lineTo(255, 110); ctx.lineTo(340, 440); ctx.lineTo(150, 440);
          ctx.closePath(); ctx.fill(); ctx.restore();
        }
        return;
      }

      const washTop = isPortraitView() ? visT : Math.max(0, visT);
      if (dayTime === 'sunset') {
        ctx.fillStyle = 'rgba(255, 134, 58, 0.18)';
        ctx.fillRect(visL, washTop, visR - visL, visB - washTop);
      } else if (dayTime === 'night') {
        ctx.fillStyle = currentMap === 'farm' ? 'rgba(16, 26, 66, 0.44)' : 'rgba(20, 26, 60, 0.32)';
        ctx.fillRect(visL, washTop, visR - visL, visB - washTop);
      }

      const lights = NIGHT_LIGHTS[currentMap] || [];
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      lights.forEach(l => {
        const flicker = 1 + Math.sin(time * 5 + l.x) * 0.04;
        const gr = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.r * flicker);
        gr.addColorStop(0, dayTime === 'night' ? 'rgba(255, 224, 132, 0.72)' : 'rgba(255, 214, 128, 0.38)');
        gr.addColorStop(1, 'rgba(255, 190, 90, 0)');
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(l.x, l.y, l.r * flicker, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();

      if (currentMap === 'farm') {
        fireflies.forEach(f => {
          const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f.phase));
          if (dayTime === 'sunset' && a < 0.65) return;
          ctx.fillStyle = `rgba(255, 240, 120, ${a * 0.32})`;
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 3.2, 0, Math.PI * 2); ctx.fill();
          drawPixelRect(f.x - 2, f.y - 2, 4, 4, `rgba(255, 250, 175, ${a})`);
        });
      }
    }

    function drawFishingMapOverlay() {
      if (!fishing.active) return;

      if (fishing.phase === 'caught' && fishing.targetFish) {
        const cx = actor.x + 28, cy = Math.max(120, fishing.catchY - 40);
        drawPixelRect(cx - 28, cy - 28, 56, 56, '#4f2b11');
        drawPixelRect(cx - 25, cy - 25, 50, 50, '#fff5d1');
        ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(fishing.targetFish.icon, cx, cy + 2);
        return;
      }

      if (fishing.phase !== 'reeling') return;

      // Iconic Stardew vertical gauge cleanly framed right inside the 800x600 complete scene!
      const gx = 524, gy = 114, gw = 88, gh = 348;
      drawPixelRect(gx - 6, gy - 6, gw + 12, gh + 12, '#47240d');
      drawPixelRect(gx - 3, gy - 3, gw + 6, gh + 6, '#c78942');
      drawPixelRect(gx, gy, gw, gh, '#7a471e');

      const wx = gx + 10, wy = gy + 14, ww = 42, wh = gh - 28;
      const grad = ctx.createLinearGradient(0, wy, 0, wy + wh);
      grad.addColorStop(0, '#4bb3e8'); grad.addColorStop(1, '#1d5d96');
      ctx.fillStyle = grad; ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = '#381e0b'; ctx.lineWidth = 3; ctx.strokeRect(wx, wy, ww, wh);

      const by = Math.round(wy + fishing.barY * wh);
      const bh = Math.round(fishing.barH * wh);
      const fishInBar = (fishing.fishY >= fishing.barY - 0.035) && (fishing.fishY <= fishing.barY + fishing.barH + 0.035);
      drawPixelRect(wx + 3, by, ww - 6, bh, fishInBar ? '#4ad44a' : '#7ac97a');
      drawPixelRect(wx + 5, by + 3, ww - 10, bh - 6, fishInBar ? '#8cff66' : '#a8e89e');

      const fy = Math.round(wy + fishing.fishY * wh);
      const f = fishing.targetFish;
      drawPixelRect(wx + 8, fy - 9, 24, 18, '#381e0b');
      drawPixelRect(wx + 10, fy - 7, 20, 14, f.color);
      drawPixelRect(wx + 24, fy - 11, 7, 22, f.fin);
      drawPixelRect(wx + 13, fy - 3, 4, 4, '#ffffff');
      drawPixelRect(wx + 14, fy - 2, 2, 2, '#1f160c');

      const px = gx + 62, py = wy, pw = 16, ph = wh;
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
        } else if (p.kind === 'petal') {
          ctx.translate(Math.round(p.x), Math.round(p.y));
          ctx.rotate(Math.sin(time * 5 + (p.phase || 0)) * 0.7);
          drawPixelRect(-3, -2, 6, 3, p.color);
          drawPixelRect(-1, -1, 2, 1, '#fffdf5');
        } else if (p.kind === 'text') {
          ctx.font = 'bold 17px sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255, 250, 236, 0.96)';
          ctx.strokeText(p.text, p.x, p.y);
          ctx.fillStyle = p.color; ctx.fillText(p.text, p.x, p.y);
        } else {
          drawPixelRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size, p.color);
        }
        ctx.restore();
      });
    }

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const visL = -offsetX / zoom;
      const visT = -offsetY / zoom;
      const visR = (canvas.width - offsetX) / zoom;
      const visB = (canvas.height - offsetY) / zoom;

      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.scale(zoom, zoom);
      ctx.imageSmoothingEnabled = false;

      // 1. Draw Map Background
      // v17: stale/broken image self-heal check (cheap, throttled)
      if (!bgCheckTs || time - bgCheckTs > 1.5) { bgCheckTs = time; revalidateImages(); }
      if (isPortraitView()) {
        const b = getActiveBounds();
        const pBg = images['map_' + currentMap + '_portrait'];
        if (pBg && imgOk('map_' + currentMap + '_portrait')) {
          ctx.drawImage(pBg, b.x, b.y, b.w, b.h);
        } else {
          drawBgPlaceholder(b.x, b.y, b.w, b.h);
        }
      } else {
        drawSeamlessSurroundings(visL, visT, visR, visB);
        const bg = images['map_' + currentMap];
        if (bg && imgOk('map_' + currentMap)) {
          ctx.drawImage(bg, 0, 0, MAP_W, MAP_H);
        } else {
          drawBgPlaceholder(0, 0, MAP_W, MAP_H);
        }
      }

      const st = callbacks.getState() || {};
      if (currentMap === 'interior' && st.activity === 'working') {
        const gAlpha = 0.22 + 0.1 * Math.sin(time * 8);
        drawPixelRect(172, 242, 44, 24, `rgba(148, 245, 198, ${gAlpha})`);
      }

      if (currentMap === 'farm') {
        drawStardewCrops();
        drawFarmDecorBack();
      }
      if (currentMap === 'interior') drawInteriorDecorBack();

      if (actor.tapRing) {
        const a = actor.tapRing.life / 0.55;
        ctx.strokeStyle = `rgba(142, 235, 128, ${a})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(actor.tapRing.x, actor.tapRing.y, 18 * (1.3 - a * 0.4), 8 * (1.3 - a * 0.4), 0, 0, Math.PI * 2); ctx.stroke();
      }

      const drawables = [{ y: actor.y, draw: () => drawChongbao(st) }];
      cats.forEach(c => { if (c.zone === currentMap) drawables.push({ y: c.y, draw: () => drawSingleCat(c) }); });
      if (currentMap === 'interior') {
        drawables.push({ y: 344, draw: drawMonstera });
      } else {
        drawables.push({ y: 184, draw: drawFarmVineArchBack });
        drawables.push({ y: 198, draw: drawFarmVineArchTop });
        drawables.push({ y: 432, draw: () => drawFarmSwing(st) });
        drawables.push({ y: 488, draw: drawFarmScarecrow });
        FARM_LAMPS.forEach(lm => drawables.push({ y: lm.y, draw: () => drawFarmMushroomLamp(lm) }));
      }
      drawables.sort((a, b) => a.y - b.y);
      drawables.forEach(d => d.draw());

      if (currentMap === 'farm' && dayTime !== 'night') {
        butterflies.forEach(b => {
          const flap = Math.sin(b.phase) > 0 ? 4 : 2;
          drawPixelRect(b.x - flap - 1, b.y - 2, flap, 4, b.color);
          drawPixelRect(b.x + 1, b.y - 2, flap, 4, b.wing);
          drawPixelRect(b.x - 1, b.y - 1, 2, 3, '#4a2b12');
        });
      }

      drawDayNightLighting(visL, visT, visR, visB);
      drawDecorGlow();
      drawFarmDecorGlow();
      drawParticles();
      if (tapRipples.length) {
        tapRipples.forEach(rp => {
          const p = 1 - rp.life / rp.maxLife;
          const a = Math.max(0, 1 - p);
          ctx.save();
          ctx.globalAlpha = a * 0.85;
          ctx.strokeStyle = rp.color;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, 6 + p * 18, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = rp.color;
          ctx.globalAlpha = a * 0.45;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, 3.2 * (1 - p * 0.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
      drawFishingMapOverlay();
      ctx.restore();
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

    let bgCheckTs = 0;
    function refresh() {
      revalidateImages();
      resizeCanvas();
      if (running) {
        try { render(); } catch (e) {}
        if (!rafId) rafId = requestAnimationFrame(loop);
      }
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
    global.addEventListener('pageshow', refresh);
    global.addEventListener('resize', refresh);
    global.addEventListener('orientationchange', function () { setTimeout(refresh, 250); });

    function start() {
      if (running) { refresh(); return; }
      running = true; lastTs = 0;
      revalidateImages();
      resizeCanvas();
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      pendingWater = null;
      pendingFarm = null;
      scarecrowWobble = 0;
      exitSwing(true);
      resetBlanketState();
      tapRipples.length = 0;
      cancelFishing();
    }

    return {
      start, stop, resize: resizeCanvas, refresh, whenMapReady, mapsReady, setMap, setDayTime,
      walkToActivity, focusCameraOn: function () {},
      triggerReaction, triggerBlanketLift, spawnPlotFx, spawnBurst,
      setDecorState, getDecorState,
      roamCatsShuffle, startFishing, cancelFishing, setFishingHold,
      isFishing: () => fishing.active, isSwinging: () => swingState.sitting, getMap: () => currentMap, FISH_POOL
    };
  }

  global.StardewCottageEngine = { create: createEngine, FISH_POOL, BOTTLE_NOTES };
})(window);
