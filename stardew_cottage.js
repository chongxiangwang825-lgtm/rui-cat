/* ==================== STARDEW VALLEY 16-BIT PIXEL COTTAGE ENGINE (v23 COZY KITCHEN + INTERACTIVE CURTAINS + WARM TIMBER-VINE BORDERS) ==================== */
/* Landscape: 100% preserved v12 complete-scene contain-fit when expanded; zoomed full-height framing with warm timber-vine wings when collapsed.
   Portrait: Full-width unclipped room in both expanded & collapsed views with warm wood beams & trailing greenery! */
(function (global) {
  'use strict';

  const MAP_W = 800;
  const MAP_H = 600;

  const MAP_URLS = {
    interior: './sprites/stardew/map_interior.webp',
    farm: './sprites/stardew/map_farm.webp',
    interior_portrait: './sprites/stardew/map_interior_portrait.webp',
    farm_portrait: './sprites/stardew/map_farm_portrait.webp',
    nezha_yard_spring: './sprites/stardew/map_nezha_yard_spring.webp?v=32',
    nezha_yard_summer: './sprites/stardew/map_nezha_yard_summer.webp?v=32',
    nezha_yard_autumn: './sprites/stardew/map_nezha_yard_autumn.webp?v=32',
    nezha_yard_winter: './sprites/stardew/map_nezha_yard_winter.webp?v=32',
    kitchen: './sprites/stardew/map_kitchen.webp?v=33',
    kitchen_dining_chairs: './sprites/stardew/kitchen_dining_chairs.webp?v=33',
    kitchen_dining_table: './sprites/stardew/kitchen_dining_table.webp?v=33',
    park_spring: './sprites/stardew/map_park_spring.webp?v=34',
    park_summer: './sprites/stardew/map_park_summer.webp?v=34',
    park_autumn: './sprites/stardew/map_park_autumn.webp?v=34',
    park_winter: './sprites/stardew/map_park_winter.webp?v=34',
    snack_spring: './sprites/stardew/map_snack_spring.webp?v=36',
    snack_summer: './sprites/stardew/map_snack_summer.webp?v=36',
    snack_autumn: './sprites/stardew/map_snack_autumn.webp?v=36',
    snack_winter: './sprites/stardew/map_snack_winter.webp?v=36'
  };

  // Canonical 800x600 world-space rectangles covered by each native portrait map:
  // Every desk, bed, blanket, plot, well, lamp & cat coordinate aligns pixel-for-pixel automatically!
  const PORTRAIT_BOUNDS = {
    interior:     { x: 38, y: 34, w: 724, h: 678 },
    farm:         { x: 114, y: -46, w: 664, h: 646 },
    balcony:      { x: 80, y: 0, w: 640, h: 600 },
    kitchen:      { x: 44, y: 0, w: 712, h: 600 },
    pond:         { x: 80, y: 0, w: 640, h: 600 },
    nezha_yard:   { x: 64, y: 0, w: 672, h: 600 },
    nezha_home:   { x: 80, y: 0, w: 640, h: 600 },
    park:         { x: 64, y: 0, w: 672, h: 600 },
    snack_street: { x: 64, y: 0, w: 672, h: 600 }
  };

  // v23 Portrait expanded camera framing (full room width visible, zero side clipping, all bottom doorways clean!)
  const PORTRAIT_CAMERA_BOUNDS = {
    interior:     { x: 46, y: 50, w: 708, h: 660 },
    farm:         { x: 114, y: -46, w: 664, h: 646 },
    balcony:      { x: 80, y: 0, w: 640, h: 600 },
    kitchen:      { x: 44, y: 0, w: 712, h: 600 },
    pond:         { x: 80, y: 0, w: 640, h: 600 },
    nezha_yard:   { x: 64, y: 0, w: 672, h: 600 },
    nezha_home:   { x: 80, y: 0, w: 640, h: 600 },
    park:         { x: 64, y: 0, w: 672, h: 600 },
    snack_street: { x: 64, y: 0, w: 672, h: 600 }
  };

  const OUTFIT_SPRITE_URLS = {
    butler: './sprites/stardew/px_butler.webp',
    maid: './sprites/stardew/px_maid.webp',
    default: './sprites/stardew/px_default.webp',
    pajama: './sprites/stardew/px_pajama.webp',
    sweater: './sprites/stardew/px_sweater.webp',
    farmer: './sprites/stardew/px_farmer.webp'
  };

  const RUI_OUTFIT_SPRITE_URLS = {
    butler: './sprites/stardew/px_rui_butler.webp?v=27',
    maid: './sprites/stardew/px_rui_maid.webp?v=27',
    default: './sprites/stardew/px_rui_default.webp?v=27',
    pajama: './sprites/stardew/px_rui_pajama.webp?v=27',
    sweater: './sprites/stardew/px_rui_sweater.webp?v=27',
    farmer: './sprites/stardew/px_rui_farmer.webp?v=27'
  };

  const CAT_SPRITE_URLS = {
    liuliu: './sprites/stardew/px_liuliu.webp',
    babao: './sprites/stardew/px_babao.webp',
    xiaoman: './sprites/stardew/px_xiaoman.webp'
  };

  // v30 The Legend of Hei 2 — Nezha's Home Cast (crisp 16-bit pixel sprites matching Chongbao & Rui)
  const NEZHA_CHAR_SPRITE_URLS = {
    luye: './sprites/stardew/px_luye.webp?v=30',
    xiaohei_boy: './sprites/stardew/px_xiaohei_boy.webp?v=30',
    xiaohei_cat: './sprites/stardew/px_xiaohei_cat.webp?v=30',
    xiaohei_beast: './sprites/stardew/px_xiaohei_beast.webp?v=30',
    nezha: './sprites/stardew/px_nezha.webp?v=30',
    wuxian: './sprites/stardew/px_wuxian.webp?v=30'
  };

  // v35 Park Permanent Resident Cats (Cow Cat & Orange Tabby — fine 16-bit pixel sprites matching home cats!)
  const PARK_CAT_SPRITE_URLS = {
    cow_walk: './sprites/stardew/px_park_cow_walk.webp?v=35',
    cow_sit: './sprites/stardew/px_park_cow_sit.webp?v=35',
    cow_nap: './sprites/stardew/px_park_cow_nap.webp?v=35',
    cow_arch: './sprites/stardew/px_park_cow_arch.webp?v=35',
    orange_walk: './sprites/stardew/px_park_orange_walk.webp?v=35',
    orange_sit: './sprites/stardew/px_park_orange_sit.webp?v=35',
    orange_nap: './sprites/stardew/px_park_orange_nap.webp?v=35',
    orange_arch: './sprites/stardew/px_park_orange_arch.webp?v=35'
  };

  // v38 Harmonized v36 Snack Street Shopkeepers & Official Pixel Brand Logos
  const SNACK_SPRITE_URLS = {
    beagle: './sprites/stardew/px_shop_beagle.webp?v=38',
    beagle_walk: './sprites/stardew/px_shop_beagle_walk.webp?v=38',
    hajimi: './sprites/stardew/px_shop_hajimi.webp?v=38',
    spongebob: './sprites/stardew/px_shop_spongebob.webp?v=38',
    patrick: './sprites/stardew/px_shop_patrick.webp?v=38',
    logo_mcdonalds: './sprites/stardew/logo_mcdonalds.webp?v=36',
    logo_mixue: './sprites/stardew/logo_mixue.webp?v=36'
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
    interiorDoor:        { x: 185, y: 524, w: 108, h: 72 },
    interiorKitchenDoor: { x: 346, y: 524, w: 108, h: 72 }, // v23 cozy kitchen archway partition
    interiorYardDoor:    { x: 507, y: 524, w: 108, h: 72 }, // v21 symmetrical garden doorway
    interiorBed:         { x: 572, y: 222, w: 168, h: 196 },
    interiorLamp:        { x: 556, y: 170, w: 186, h: 42 }, // strictly above interiorBed (y>=222)
    interiorWinLamp:     { x: 126, y: 72,  w: 152, h: 38 }, // v21 window fairy lights (strictly above curtains y>=112)
    interiorCurtains:    { x: 136, y: 112, w: 130, h: 68 }, // v23 interactive cream-linen & sage-trim curtains
    interiorSill:        { x: 144, y: 182, w: 118, h: 46 }, // windowsill pot row
    interiorTerrarium:   { x: 108, y: 204, w: 35,  h: 46 }, // glass terrarium on desk
    interiorFrame:       { x: 376, y: 108, w: 46,  h: 46 }, // v25 subtle small bookshelf keepsake frame
    interiorPothos:      { x: 278, y: 152, w: 134, h: 78 }, // shelf pothos vines hanging below plank
    interiorMonstera:    { x: 320, y: 236, w: 84,  h: 114 }, // corner monstera between desk & basket
    farmDoor:            { x: 248, y: 288, w: 92,  h: 98 },
    farmWell:            { x: 656, y: 232, w: 122, h: 122 }, // v29 pond & well fishing signpost entry
    farmPortal:          { x: 158, y: 486, w: 116, h: 96 },  // v30 glowing teleportation rune circle to Nezha's home
    farmParkExit:        { x: 630, y: 0,   w: 100, h: 174 }, // v34 upper-right town road leading to the Park
    // v19 院子花园包 hotspots (strictly outside farmDoor, farmWell, and FARM_PLOTS)
    farmSwing:           { x: 164, y: 366, w: 66,  h: 72 },
    farmScarecrow:       { x: 404, y: 426, w: 38,  h: 66 },
    farmBedPorch:        { x: 354, y: 360, w: 46,  h: 28 },
    farmBedPath:         { x: 302, y: 454, w: 64,  h: 30 },
    farmBedGarden:       { x: 506, y: 556, w: 78,  h: 30 },
    farmLamp1:           { x: 278, y: 404, w: 24,  h: 26 },
    farmLamp2:           { x: 446, y: 376, w: 24,  h: 26 },
    farmLamp3:           { x: 556, y: 372, w: 24,  h: 26 },
    farmLamp4:           { x: 594, y: 204, w: 24,  h: 26 },
    // v20 二楼阳台独立空间 hotspots (well-separated; door strictly at bottom y>=526)
    balconyDoor:         { x: 212, y: 526, w: 120, h: 72 },
    balconyChair:        { x: 148, y: 344, w: 88,  h: 108 },
    balconyTea:          { x: 332, y: 382, w: 124, h: 80 },
    balconyBoxLeft:      { x: 218, y: 266, w: 98,  h: 48 },
    balconyBoxRight:     { x: 444, y: 266, w: 98,  h: 48 },
    balconyTelescope:    { x: 556, y: 318, w: 74,  h: 86 },
    balconyLights:       { x: 118, y: 254, w: 564, h: 42 },
    balconyAquarium:     { x: 534, y: 444, w: 110, h: 72 }, // v28 sunlit balcony pixel fish tank
    // v23 独立小厨房 hotspots (door strictly at bottom y>=526; stove & dining table well-separated)
    kitchenDoor:         { x: 212, y: 526, w: 120, h: 72 },
    kitchenStove:        { x: 398, y: 214, w: 148, h: 118 },
    kitchenTable:        { x: 472, y: 372, w: 172, h: 102 },
    // v29 独立钓鱼小池塘 hotspots (return signpost on left mossy bank; wide open pond water on right!)
    pondExit:            { x: 88,  y: 454, w: 112, h: 86 },
    pondWater:           { x: 336, y: 212, w: 460, h: 376 },
    // v30 哪吒的家 — 古风庭院 (nezha_yard)
    nezhaYardPortal:       { x: 108, y: 472, w: 114, h: 98 },
    nezhaYardDoor:         { x: 320, y: 172, w: 80,  h: 112 },
    nezhaLuye:             { x: 386, y: 262, w: 66,  h: 126 },
    nezhaXiaohei:          { x: 482, y: 292, w: 96,  h: 104 },
    nezhaTrainingPost:     { x: 644, y: 356, w: 56,  h: 92 },
    nezhaKoiPond:          { x: 124, y: 316, w: 168, h: 104 },
    // v30 哪吒的家 — 超现代屋内 (nezha_home)
    nezhaHomeDoor:         { x: 96,  y: 474, w: 116, h: 92 },
    nezhaHomeTV:           { x: 102, y: 112, w: 170, h: 136 },
    nezhaHomeCurtains:     { x: 294, y: 80,  w: 212, h: 176 },
    nezhaHomeShelf:        { x: 518, y: 86,  w: 112, h: 170 },
    nezhaHomeFridge:       { x: 632, y: 122, w: 64,  h: 142 },
    nezhaHomeLightSwitch:  { x: 650, y: 274, w: 56,  h: 56 },
    nezhaHomeNezha:        { x: 224, y: 296, w: 102, h: 112 },
    nezhaHomeWuxian:       { x: 356, y: 292, w: 102, h: 114 },
    nezhaHomeGuestSofa:    { x: 488, y: 344, w: 114, h: 96 },
    // v34 小镇公园 (park) — 4 town roads + lake + playground + fitness + picnic + bench + Lao Wu corner
    parkExitHome:          { x: 348, y: 522, w: 104, h: 78 },
    parkRoadNorth:         { x: 348, y: 0,   w: 104, h: 74 },
    parkRoadWest:          { x: 64,  y: 254, w: 112, h: 78 },
    parkRoadEast:          { x: 624, y: 254, w: 112, h: 78 },
    parkLake:              { x: 128, y: 118, w: 170, h: 118 },
    parkSwing:             { x: 506, y: 98,  w: 76,  h: 68 },
    parkFitness:           { x: 524, y: 192, w: 164, h: 70 },
    parkPicnic:            { x: 144, y: 364, w: 108, h: 62 },
    parkBench:             { x: 320, y: 348, w: 72,  h: 54 },
    parkLaoWuBench:        { x: 552, y: 368, w: 96,  h: 52 },
    parkLaoWuCats:         { x: 550, y: 422, w: 100, h: 66 },
    // v36 小吃街美食城 (snack_street) — 4 flagship shops + 4 vacant booths + 3 town road exits
    snackExitPark:         { x: 642, y: 266, w: 158, h: 88 },
    snackRoadWest:         { x: 0,   y: 266, w: 156, h: 88 },
    snackRoadSouth:        { x: 348, y: 522, w: 104, h: 78 },
    snackShopBeagle:       { x: 92,  y: 86,  w: 138, h: 150 },
    snackShopHajimi:       { x: 250, y: 86,  w: 138, h: 150 },
    snackShopSpongeBob:    { x: 410, y: 86,  w: 138, h: 150 },
    snackShopPatrick:      { x: 570, y: 86,  w: 138, h: 150 },
    snackVacant1:          { x: 88,  y: 418, w: 122, h: 112 },
    snackVacant2:          { x: 222, y: 418, w: 124, h: 112 },
    snackVacant3:          { x: 454, y: 418, w: 124, h: 112 },
    snackVacant4:          { x: 588, y: 418, w: 122, h: 112 }
  };

  const ACT_SPOTS = {
    interior: {
      writing:         { x: 204, y: 396 },
      working:         { x: 256, y: 390 },
      studying:        { x: 146, y: 410 },
      daydream:        { x: 428, y: 446 },
      resting:         { x: 498, y: 454 },
      sleeping:        { x: 646, y: 356 },
      from_balcony:    { x: 244, y: 506 },
      from_kitchen:    { x: 400, y: 506 },
      from_farm:       { x: 558, y: 506 },
      water_sill:      { x: 204, y: 396 },
      water_terrarium: { x: 146, y: 396 },
      water_pothos:    { x: 326, y: 396 },
      water_monstera:  { x: 426, y: 414 }
    },
    farm: {
      writing:          { x: 424, y: 392 },
      working:          { x: 388, y: 472 },
      studying:         { x: 338, y: 396 },
      daydream:         { x: 360, y: 422 },
      resting:          { x: 424, y: 392 },
      sleeping:         { x: 338, y: 396 },
      from_interior:    { x: 356, y: 422 },
      from_pond:        { x: 642, y: 352 },
      from_nezha:       { x: 286, y: 522 },
      from_park:        { x: 676, y: 206 },
      fishing:          { x: 658, y: 342 },
      swinging:         { x: 196, y: 424 },
      water_bed_porch:  { x: 376, y: 404 },
      water_bed_path:   { x: 334, y: 452 },
      water_bed_garden: { x: 545, y: 554 }
    },
    balcony: {
      writing:          { x: 316, y: 486 },
      working:          { x: 316, y: 486 },
      studying:         { x: 316, y: 486 },
      daydream:         { x: 294, y: 488 },
      resting:          { x: 354, y: 444 },
      sleeping:         { x: 294, y: 488 },
      from_interior:    { x: 276, y: 492 },
      balcony_chair:    { x: 192, y: 432 },
      balcony_tea:      { x: 354, y: 444 },
      water_box_left:   { x: 216, y: 364 },
      water_box_right:  { x: 542, y: 364 },
      telescope:        { x: 564, y: 396 },
      aquarium:         { x: 506, y: 486 }
    },
    kitchen: {
      writing:          { x: 334, y: 430 },
      working:          { x: 472, y: 358 },
      studying:         { x: 334, y: 430 },
      daydream:         { x: 344, y: 448 },
      resting:          { x: 506, y: 444 },
      sleeping:         { x: 344, y: 448 },
      from_interior:    { x: 280, y: 486 },
      stove:            { x: 472, y: 354 },
      dining:           { x: 506, y: 444 }
    },
    pond: {
      writing:          { x: 312, y: 418 },
      working:          { x: 312, y: 418 },
      studying:         { x: 312, y: 418 },
      daydream:         { x: 312, y: 418 },
      resting:          { x: 312, y: 418 },
      sleeping:         { x: 312, y: 418 },
      from_farm:        { x: 312, y: 418 },
      fishing:          { x: 312, y: 418 }
    },
    nezha_yard: {
      writing:          { x: 312, y: 486 },
      working:          { x: 312, y: 486 },
      studying:         { x: 312, y: 486 },
      daydream:         { x: 312, y: 486 },
      resting:          { x: 312, y: 486 },
      sleeping:         { x: 312, y: 486 },
      from_farm:        { x: 274, y: 508 },
      from_home:        { x: 354, y: 326 },
      pet_xiaohei:      { x: 468, y: 418 }
    },
    nezha_home: {
      writing:          { x: 294, y: 496 },
      working:          { x: 294, y: 496 },
      studying:         { x: 294, y: 496 },
      daydream:         { x: 294, y: 496 },
      resting:          { x: 534, y: 422 },
      sleeping:         { x: 294, y: 496 },
      from_yard:        { x: 254, y: 528 },
      nezha_sofa:       { x: 524, y: 420 },
      fridge:           { x: 616, y: 328 }
    },
    park: {
      writing:          { x: 400, y: 448 },
      working:          { x: 400, y: 448 },
      studying:         { x: 400, y: 448 },
      daydream:         { x: 400, y: 448 },
      resting:          { x: 356, y: 396 },
      sleeping:         { x: 400, y: 448 },
      from_farm:        { x: 400, y: 494 },
      park_lake:        { x: 266, y: 204 },
      park_bench:       { x: 356, y: 396 },
      park_picnic:      { x: 196, y: 404 },
      park_swing:       { x: 546, y: 168 },
      park_fitness:     { x: 600, y: 252 },
      park_laowu:       { x: 598, y: 410 },
      from_snack:       { x: 168, y: 294 }
    },
    snack_street: {
      writing:          { x: 400, y: 318 },
      working:          { x: 400, y: 318 },
      studying:         { x: 400, y: 318 },
      daydream:         { x: 400, y: 318 },
      resting:          { x: 400, y: 318 },
      sleeping:         { x: 400, y: 318 },
      from_park:        { x: 642, y: 314 },
      shop_beagle:      { x: 160, y: 254 },
      shop_hajimi:      { x: 320, y: 254 },
      shop_spongebob:   { x: 480, y: 254 },
      shop_patrick:     { x: 640, y: 254 }
    }
  };

  const CAT_WAYPOINTS = {
    interior: [
      { x: 340, y: 452 }, { x: 520, y: 478 }, { x: 440, y: 394 },
      { x: 216, y: 468 }, { x: 582, y: 492 }, { x: 382, y: 416 }
    ],
    farm: [
      { x: 266, y: 466 }, { x: 356, y: 442 }, { x: 556, y: 384 },
      { x: 626, y: 374 }, { x: 252, y: 264 }, { x: 344, y: 524 }
    ],
    balcony: [
      { x: 282, y: 488 }, { x: 418, y: 500 }, { x: 502, y: 474 },
      { x: 320, y: 368 }, { x: 462, y: 360 }, { x: 522, y: 432 }
    ],
    kitchen: [
      { x: 352, y: 476 }, { x: 446, y: 468 }, { x: 642, y: 372 },
      { x: 222, y: 406 }, { x: 558, y: 496 }, { x: 646, y: 464 }
    ],
    pond: [
      { x: 204, y: 448 }, { x: 274, y: 452 }, { x: 162, y: 392 },
      { x: 186, y: 518 }, { x: 236, y: 452 }, { x: 146, y: 432 }
    ],
    nezha_yard: [
      { x: 326, y: 448 }, { x: 446, y: 498 }, { x: 584, y: 476 },
      { x: 298, y: 386 }, { x: 616, y: 518 }, { x: 378, y: 526 }
    ],
    nezha_home: [
      { x: 274, y: 486 }, { x: 422, y: 498 }, { x: 576, y: 486 },
      { x: 342, y: 468 }, { x: 622, y: 442 }, { x: 212, y: 438 }
    ],
    park: [
      { x: 400, y: 448 }, { x: 306, y: 302 }, { x: 494, y: 302 }
    ],
    snack_street: [
      { x: 400, y: 318 }, { x: 240, y: 318 }, { x: 560, y: 318 }
    ]
  };

  const NIGHT_LIGHTS = {
    farm: [
      { x: 316, y: 134, r: 34 }, { x: 280, y: 198, r: 32 }, { x: 352, y: 198, r: 32 },
      { x: 428, y: 194, r: 30 }, { x: 474, y: 194, r: 30 }, { x: 344, y: 326, r: 42 }
    ],
    interior: [
      { x: 518, y: 238, r: 126 }, { x: 196, y: 158, r: 84 }
    ],
    balcony: [],
    kitchen: [
      { x: 392, y: 112, r: 92 }, { x: 556, y: 112, r: 92 }
    ],
    pond: [
      { x: 194, y: 350, r: 78 }, { x: 316, y: 384, r: 62 }
    ],
    nezha_yard: [
      { x: 282, y: 214, r: 58 }, { x: 468, y: 214, r: 76 }, { x: 144, y: 310, r: 54 }, { x: 296, y: 392, r: 48 }
    ],
    nezha_home: [
      { x: 186, y: 176, r: 124 }, { x: 400, y: 92, r: 140 }, { x: 660, y: 188, r: 72 }
    ],
    park: [
      { x: 300, y: 198, r: 96 }, { x: 500, y: 198, r: 96 },
      { x: 300, y: 382, r: 96 }, { x: 500, y: 382, r: 96 }
    ],
    snack_street: [
      { x: 238, y: 182, r: 108 }, { x: 560, y: 182, r: 108 },
      { x: 72,  y: 316, r: 110 }, { x: 728, y: 316, r: 110 },
      { x: 160, y: 188, r: 76 },  { x: 320, y: 188, r: 76 },
      { x: 480, y: 188, r: 76 },  { x: 640, y: 188, r: 76 }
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
    { x: 256, y: 416, id: 'sill' },       // 窗边阳光地板
    { x: 138, y: 416, id: 'cat_tree' },   // v22 左侧立体猫爬架顶层软窝
    { x: 548, y: 418, id: 'bed_lights' }  // v28 床头暖串灯下地毯边
  ];
  const FARM_RAIN_SHELTER_SPOTS = [
    { x: 306, y: 368, id: 'eaves_left' },
    { x: 344, y: 372, id: 'eaves_right' },
    { x: 274, y: 366, id: 'eaves_porch' }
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

  // ---- v20 二楼阳台独立空间 (overlay-only; canonical 800x600 world coords) ----
  const BALCONY_BOX_STAGE_AT = [2, 5];
  const BALCONY_BOX_IDS = ['box_left', 'box_right'];
  const BALCONY_BOX_HOTSPOT_KEY = {
    box_left:  'balconyBoxLeft',
    box_right: 'balconyBoxRight'
  };
  const BALCONY_BOX_CENTER = {
    box_left:  { x: 267, y: 288 },
    box_right: { x: 493, y: 288 }
  };
  const BALCONY_CAT_REST_SPOTS = [
    { x: 256, y: 458, id: 'balcony_chair' },     // 吊椅旁
    { x: 492, y: 348, id: 'balcony_planter' },   // 栏杆花箱下
    { x: 470, y: 432, id: 'balcony_tea' },       // 茶桌边
    { x: 514, y: 494, id: 'balcony_aquarium' }   // v28 阳台鱼缸旁看鱼发呆
  ];

  // ---- v23 独立小厨房 (overlay-only; canonical 800x600 world coords) ----
  const KITCHEN_CAT_REST_SPOTS = [
    { x: 642, y: 358, id: 'kitchen_window' },  // 厨房窗台下晒太阳
    { x: 468, y: 466, id: 'kitchen_table' },   // 小餐桌旁等开饭
    { x: 640, y: 468, id: 'kitchen_chair' }    // 餐桌另一侧
  ];

  // ---- v29 独立钓鱼小池塘 (wooden pier, bait system, 3 water zones, underwater fish shadows!) ----
  const POND_CAT_REST_SPOTS = [
    { x: 278, y: 446, id: 'pond_pier_edge' },   // 蹲在木码头边缘盯水面鱼影
    { x: 204, y: 448, id: 'pond_pier_stool' },  // 蹲在蕊小板凳旁边陪钓
    { x: 164, y: 392, id: 'pond_moss_bank' }    // 趴在岸边草丛看蝴蝶/萤火虫
  ];
  const POND_RAIN_SHELTER_SPOTS = [
    { x: 158, y: 374, id: 'pond_willow_left' },
    { x: 192, y: 382, id: 'pond_willow_mid' },
    { x: 136, y: 392, id: 'pond_willow_right' }
  ];
  const BAIT_DEFS = [
    { id: 'worm',    name: '蚯蚓',       icon: '🪱', desc: '菜园浇水/收获可得 · 咬钩更快，吸引清晨/雨天及底层鱼', waitMult: 0.84, sizeBonus: 0.04, rareMult: 1.15, bonusMult: 1.0 },
    { id: 'corn',    name: '玉米粒',     icon: '🌽', desc: '菜园种甜玉米收获 · 吸引锦鲤/鲈鱼/中水大鱼，尺寸+10%', waitMult: 0.94, sizeBonus: 0.11, rareMult: 1.32, bonusMult: 1.05 },
    { id: 'bread',   name: '面包屑',     icon: '🍞', desc: '小厨房做菜可得 · 吸引圆滚滚/晚霞鱼，宝箱漂流瓶概率↑', waitMult: 0.92, sizeBonus: 0.06, rareMult: 1.22, bonusMult: 1.45 },
    { id: 'sparkle', name: '闪光特制饵', icon: '✨', desc: '宝箱/成就奖励 · 强力吸引稀有与传说大鱼，尺寸+18%！', waitMult: 0.86, sizeBonus: 0.18, rareMult: 2.25, bonusMult: 1.35 }
  ];
  const CAST_ZONES = {
    shallow: { id: 'shallow', label: '近岸浅水', short: '浅水', xMin: 356, xMax: 432, yMin: 368, yMax: 446, waitMult: 0.82, sizeBonus: -0.02, rareMult: 0.85 },
    mid:     { id: 'mid',     label: '中水荷叶', short: '中水', xMin: 448, xMax: 544, yMin: 320, yMax: 422, waitMult: 0.96, sizeBonus: 0.06,  rareMult: 1.22 },
    deep:    { id: 'deep',    label: '远水深水', short: '深水', xMin: 556, xMax: 664, yMin: 286, yMax: 396, waitMult: 1.08, sizeBonus: 0.15,  rareMult: 1.65 }
  };

  // ---- v28 FISHING 2.0: 24 SPECIES (7 legacy preserved + 17 brand-new across Morning/Day/Sunset/Night & Rain, incl. 3 Legendaries!) ----
  const FISH_POOL = [
    // === 7 Legacy Species (IDs 100% preserved for seamless old-save migration!) ===
    { id: 'gold_crucian',   name: '小金鲫鱼',   icon: '🐟', rarity: '常见', stars: 1, times: ['morning','day','sunset','night'], weather: 'any',   timeHint: '全天 · 晴雨皆可', minCm: 12, maxCm: 28, color: '#f4a836', fin: '#d6781c', accent: '#ffe794', pattern: 'plain',   reward: 14, speed: 0.90, weight: 24, dish: '金酥香煎鲫鱼',       desc: '游得慢悠悠的金橘色小鱼，六六最爱盯着看！' },
    { id: 'mint_minnow',    name: '薄荷青鳉鱼', icon: '🐠', rarity: '常见', stars: 1, times: ['morning','day','sunset','night'], weather: 'any',   timeHint: '全天 · 晴雨皆可', minCm: 6,  maxCm: 15, color: '#58c994', fin: '#2f966a', accent: '#c9ffe4', pattern: 'stripe',  reward: 16, speed: 0.96, weight: 22, dish: '清新薄荷鲜鱼汤',     desc: '绿莹莹像抹茶糖果一样的小鱼 🌿' },
    { id: 'clover_shrimp',  name: '四叶幸运虾', icon: '🦐', rarity: '精良', stars: 2, times: ['morning','day','sunset','night'], weather: 'any',   timeHint: '全天 · 晴雨皆可', minCm: 8,  maxCm: 18, color: '#f07b6c', fin: '#ffd166', accent: '#ffe8d6', pattern: 'shrimp',  reward: 22, speed: 1.08, weight: 16, dish: '四叶草奶油虾意面',   desc: '尾扇像四叶草的小河虾，祝今天六六大顺！' },
    { id: 'chubby_puffer',  name: '鼓鼓河豚鱼', icon: '🐡', rarity: '精良', stars: 2, times: ['morning','day','sunset'],         weather: 'any',   timeHint: '清晨 / 白天 / 黄昏', minCm: 14, maxCm: 32, color: '#f2c96b', fin: '#c49033', accent: '#fff4cc', pattern: 'round',   reward: 26, speed: 1.15, weight: 14, dish: '暖呼呼河豚小火锅',   desc: '圆滚滚像崇宝气鼓鼓的脸颊！' },
    { id: 'pearl_clam',     name: '抹茶珍珠贝', icon: '🦪', rarity: '稀有', stars: 3, times: ['morning','night'],                weather: 'any',   timeHint: '清晨 / 夜晚',     minCm: 10, maxCm: 22, color: '#9cd9b3', fin: '#5b9e76', accent: '#fffdf2', pattern: 'clam',    reward: 40, speed: 1.18, weight: 10, dish: '抹茶珍珠海鲜炖饭',   desc: '贝壳里藏着一颗亮晶晶的小珍珠 💚' },
    { id: 'lucky_koi',      name: '锦鲤好运鱼', icon: '🎏', rarity: '稀有', stars: 3, times: ['morning','day','sunset'],         weather: 'any',   timeHint: '清晨 / 白天 / 黄昏', minCm: 28, maxCm: 56, color: '#ff6b57', fin: '#fff5e6', accent: '#fffaf0', pattern: 'koi',     reward: 38, speed: 1.28, weight: 10, dish: '鸿运锦鲤茶泡饭',     desc: '红白超级锦鲤！祝蕊蕊每天好运常在 ✨' },
    { id: 'star_glassfish', name: '喵星玻璃鱼', icon: '🌟', rarity: '传说', stars: 4, times: ['night'],                          weather: 'any',   timeHint: '🌙 夜晚限定 · 传说', minCm: 24, maxCm: 48, color: '#8fd8ff', fin: '#fff199', accent: '#ffffff', pattern: 'crystal', reward: 66, speed: 1.44, weight: 5,  dish: '星光银河鱼冻茶点',   desc: '好像是小满从喵星银河偷偷放进池塘的透明星光鱼 💫' },

    // === 17 Brand-New Species ===
    // Morning & Daytime Meadow Fish (5)
    { id: 'dew_loach',      name: '朝露小泥鳅', icon: '🐟', rarity: '常见', stars: 1, times: ['morning','day'],                  weather: 'any',   timeHint: '清晨 / 白天',     minCm: 10, maxCm: 24, color: '#8da66f', fin: '#5c7545', accent: '#dce8b5', pattern: 'long',    reward: 15, speed: 0.92, weight: 20, dish: '朝露葱香滑鱼煲',     desc: '清晨荷叶露珠滑进水面时最爱探头吐泡泡的小泥鳅 🌱' },
    { id: 'sakura_dace',    name: '樱瓣溪哥鱼', icon: '🌸', rarity: '常见', stars: 1, times: ['morning','day'],                  weather: 'any',   timeHint: '清晨 / 白天',     minCm: 11, maxCm: 26, color: '#f7a8be', fin: '#e87696', accent: '#fff0f5', pattern: 'stripe',  reward: 18, speed: 0.98, weight: 18, dish: '樱花盐烤春溪鱼',     desc: '鳞片泛着浅粉春光的溪流小鱼，游过像飘落的花瓣 🌸' },
    { id: 'sunbeam_perch',  name: '暖阳黄金鲈', icon: '🐠', rarity: '精良', stars: 2, times: ['day'],                            weather: 'sunny', timeHint: '☀️ 白天晴天',     minCm: 18, maxCm: 38, color: '#f2b84b', fin: '#c97e1c', accent: '#fff2b2', pattern: 'stripe',  reward: 24, speed: 1.12, weight: 15, dish: '香草黄油煎金鲈排',   desc: '喜欢在午后阳光照进水面时晒背的金纹小鲈鱼 ☀️' },
    { id: 'matcha_catfish', name: '抹茶胡须鲶', icon: '🐱', rarity: '精良', stars: 2, times: ['morning','day'],                  weather: 'any',   timeHint: '清晨 / 白天',     minCm: 24, maxCm: 48, color: '#6ea86a', fin: '#427042', accent: '#cde8b5', pattern: 'spot',    reward: 28, speed: 1.16, weight: 14, dish: '抹茶味噌鲜鱼砂锅',   desc: '长着两根翘胡须的憨憨绿鲶鱼，呆萌得有点像八宝！' },
    { id: 'lotus_betta',    name: '荷露斗鱼仙', icon: '🪷', rarity: '稀有', stars: 3, times: ['morning','day'],                  weather: 'any',   timeHint: '清晨 / 白天',     minCm: 10, maxCm: 20, color: '#f26d9b', fin: '#91e0b8', accent: '#ffe0ec', pattern: 'wing',    reward: 42, speed: 1.26, weight: 9,  dish: '荷香花瓣清蒸鱼',     desc: '尾鳍像池塘粉荷花一样飘逸的小仙女鱼，蕊蕊一定喜欢 🪷' },

    // Sunset Warm-Glow Fish (4)
    { id: 'sunset_guppy',   name: '晚霞孔雀鱼', icon: '🐠', rarity: '常见', stars: 1, times: ['sunset'],                         weather: 'any',   timeHint: '🌅 黄昏限定',     minCm: 7,  maxCm: 16, color: '#ff965a', fin: '#ff5e84', accent: '#ffe69e', pattern: 'wing',    reward: 19, speed: 0.98, weight: 20, dish: '橘子汽水柠香鱼片',   desc: '尾巴晕染着橘子汽水晚霞渐变的小孔雀鱼 🌅' },
    { id: 'amber_trout',    name: '琥珀枫叶鳟', icon: '🐟', rarity: '精良', stars: 2, times: ['morning','sunset'],               weather: 'any',   timeHint: '清晨 / 黄昏',     minCm: 22, maxCm: 44, color: '#d97836', fin: '#9e471b', accent: '#ffd394', pattern: 'spot',    reward: 27, speed: 1.15, weight: 15, dish: '枫糖香烤琥珀鳟',     desc: '落日余晖下像一块透亮暖琥珀的优雅小鳟鱼 🍁' },
    { id: 'honey_eel',      name: '蜂蜜丝带鳗', icon: '🐍', rarity: '精良', stars: 2, times: ['sunset','night'],                 weather: 'any',   timeHint: '黄昏 / 夜晚',     minCm: 32, maxCm: 65, color: '#eab044', fin: '#b57219', accent: '#fff4c2', pattern: 'long',    reward: 30, speed: 1.22, weight: 13, dish: '蜂蜜蒲烧鳗鱼饭',     desc: '细长柔软像金色丝带，总在黄昏水面跳波浪舞 🍯' },
    { id: 'rosy_goldfish',  name: '云霞琉金鱼', icon: '🐡', rarity: '稀有', stars: 3, times: ['sunset'],                         weather: 'any',   timeHint: '🌅 黄昏限定',     minCm: 16, maxCm: 34, color: '#ff7a6b', fin: '#ffd085', accent: '#fff0e6', pattern: 'round',   reward: 44, speed: 1.28, weight: 9,  dish: '云霞甜椒焖鲜鱼',     desc: '拖着云朵般蓬松双尾的橘粉琉金，只在晚霞漫天时现身 ☁️' },

    // Night Starlight Fish (3)
    { id: 'moon_lanternfish', name: '月光灯笼鱼', icon: '🏮', rarity: '精良', stars: 2, times: ['night'],                        weather: 'any',   timeHint: '🌙 夜晚限定',     minCm: 14, maxCm: 30, color: '#4c75b8', fin: '#ffe875', accent: '#fff8c4', pattern: 'crystal', reward: 29, speed: 1.16, weight: 16, dish: '月光芝士焗鱼卷',     desc: '头顶挂着一盏小暖灯，像和院子蘑菇灯互相打招呼 🏮' },
    { id: 'firefly_tetra',    name: '萤火霓虹鱼', icon: '✨', rarity: '精良', stars: 2, times: ['sunset','night'],               weather: 'any',   timeHint: '黄昏 / 夜晚',     minCm: 6,  maxCm: 14, color: '#58b8c9', fin: '#c4ff6b', accent: '#f6ffb8', pattern: 'stripe',  reward: 25, speed: 1.12, weight: 16, dish: '萤火青柠鱼露凉面',   desc: '身体自带微弱萤火光带，夜晚在池塘里像游动的小星星 ✨' },
    { id: 'velvet_stingray',  name: '夜绒团子鳐', icon: '🛸', rarity: '稀有', stars: 3, times: ['night'],                        weather: 'any',   timeHint: '🌙 夜晚限定',     minCm: 34, maxCm: 68, color: '#617a9c', fin: '#9ad6c0', accent: '#e8f5ff', pattern: 'wing',    reward: 46, speed: 1.30, weight: 9,  dish: '夜色奶油煎嫩鱼',     desc: '扁扁软软像一片会飞的抹茶夜空小团子，笑起来超治愈！' },

    // Rain-Exclusive Species (4, including Legendary #2!)
    { id: 'raindrop_frogfish',   name: '雨滴泡泡鱼', icon: '💧', rarity: '常见', stars: 1, times: ['morning','day','sunset','night'], weather: 'rainy', timeHint: '🌧️ 雨天限定',        minCm: 9,  maxCm: 20, color: '#64c2f0', fin: '#3a8ec4', accent: '#e0f7ff', pattern: 'round',   reward: 22, speed: 0.96, weight: 24, dish: '雨露清甜鱼丸汤',     desc: '下雨时爱追着水洼涟漪吐泡泡的圆嘟嘟小雨鱼 💧' },
    { id: 'mist_silver_carp',    name: '烟雨银丝鲤', icon: '🌧️', rarity: '精良', stars: 2, times: ['morning','day','sunset','night'], weather: 'rainy', timeHint: '🌧️ 雨天限定',        minCm: 26, maxCm: 52, color: '#b8d8e8', fin: '#78a8c7', accent: '#ffffff', pattern: 'koi',     reward: 34, speed: 1.18, weight: 18, dish: '细雨清蒸银丝鲤',     desc: '细雨蒙蒙时才肯浮出水面的银白雅致鲤鱼 🌧️' },
    { id: 'umbrella_jelly',      name: '小伞水晶母', icon: '☂️', rarity: '稀有', stars: 3, times: ['morning','day','sunset','night'], weather: 'rainy', timeHint: '🌧️ 雨天限定',        minCm: 12, maxCm: 28, color: '#8ee6cf', fin: '#d6a8ff', accent: '#ffffff', pattern: 'jelly',   reward: 48, speed: 1.26, weight: 12, dish: '水晶鲜鱼凉冻羹',     desc: '撑着半透明薄荷色小伞在水里一开一合，陪崇宝和蕊一起打伞 ☂️' },
    { id: 'rainbow_rain_dragon', name: '霓虹雨霁龙鲤', icon: '🌈', rarity: '传说', stars: 4, times: ['morning','day','sunset','night'], weather: 'rainy', timeHint: '🌧️ 雨天限定 · 传说', minCm: 58, maxCm: 118, color: '#6ec6ff', fin: '#ff9ec4', accent: '#fff48f', pattern: 'crown',  reward: 78, speed: 1.48, weight: 6,  dish: '彩虹龙鲤御膳锅',     desc: '雨幕中划出七彩水光的传说龙鲤，据说能带来一整年的晴朗好运 🌈' },

    // Dawn / Dusk Legendary #3
    { id: 'emerald_celestial_koi', name: '翡翠星穹锦皇', icon: '👑', rarity: '传说', stars: 4, times: ['morning','sunset'],              weather: 'any',   timeHint: '🌄 清晨 / 🌅 黄昏 · 传说', minCm: 52, maxCm: 108, color: '#39b87a', fin: '#ffd859', accent: '#d8ffea', pattern: 'crown',  reward: 82, speed: 1.50, weight: 5,  dish: '翡翠星穹锦皇刺身',   desc: '披着翠绿金纹礼服的池塘守护鱼皇，只在晨曦与晚霞交界时悄然现身 👑✨' }
  ];

  const BOTTLE_NOTES = [
    '「纸条 #1」：今天也在木屋想蕊蕊第 66 次啦，愿你永远被温柔包围 💚',
    '「纸条 #2」：不管是男仆装还是绿格睡衣，崇宝永远是蕊蕊专属跟班 🎩✨',
    '「纸条 #3」：六六打呼噜，八宝伸懒腰，小满在云端眨眼，我在喜欢你 🐾',
    '「纸条 #4」：许愿井里装的不是水，是每天想给你的小惊喜 🍀',
    '「纸条 #5」：累了就来像素木屋种菜钓鱼发呆，崇宝永远等你 🌙',
    '「纸条 #6」：阳历阴历生日都带「6」的女孩，理应永远六六大顺！💫',
    '「纸条 #7」：雨天打一把伞、晴天一起钓鱼，最喜欢你在我身边的样子 ☂️💗',
    '「纸条 #8」：二楼阳台的鱼缸专门留给蕊蕊，想把全池塘的漂亮小鱼都装进去 🐠✨',
    '「纸条 #9」：你亲手画的小木屋，住进了我们俩、三只小猫和满满绿意 🏡🌿',
    '「纸条 #10」：不管钓到常见小鱼还是传说大鱼，能陪蕊蕊甩杆就是最大幸运 🎣💚'
  ];

  const TREASURE_LOOT = [
    { id: 'leaf_pouch',   icon: '🍃', name: '翠叶零钱包',   leaves: 36, bond: 4,  desc: '鼓鼓囊囊的绿叶小钱袋，收获 +36🍃！' },
    { id: 'heart_locket', icon: '💖', name: '四叶爱心挂坠', leaves: 18, bond: 12, desc: '刻着「66」的翠绿小挂坠，好感 +12💚！' },
    { id: 'cat_bell',     icon: '🔔', name: '猫咪金铃铛',   leaves: 24, bond: 8,  desc: '叮铃铃～三只小猫眼睛都亮起来啦（+24🍃 +8💚）！' },
    { id: 'star_shell',   icon: '🐚', name: '星光许愿贝壳', leaves: 45, bond: 6,  desc: '贴近耳朵能听见温柔海风与情话（+45🍃 +6💚）！' }
  ];

  // Crisp procedural 16-bit pixel-art fish renderer (used in canvas aquarium, timing bar, and cached dataURLs for UI!)
  const fishSpriteCache = {};
  function drawPixelFish(g, fish, cx, cy, scale, facing, phase) {
    const f = fish || FISH_POOL[0];
    const s = scale || 2;
    const dir = (facing == null || facing >= 0) ? 1 : -1;
    const wag = Math.round(Math.sin(phase || 0) * 1.2);
    const pat = f.pattern || 'plain';
    const ink = '#2b1b10';
    const px = (x, y, w, h, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x * s), Math.round(y * s), Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)));
    };
    g.save();
    g.translate(Math.round(cx), Math.round(cy));
    g.scale(dir, 1);

    if (pat === 'clam') {
      // Rounded scalloped pixel clam with gleaming pearl
      px(-4, -5, 8, 1, ink); px(-5, -4, 10, 1, ink); px(-6, -3, 12, 6, ink); px(-5, 3, 10, 1, ink); px(-3, 4, 6, 1, ink);
      px(-4, -4, 8, 1, f.color); px(-5, -3, 10, 6, f.color); px(-3, 3, 6, 1, f.fin);
      px(-3, -3, 1, 4, f.fin); px(0, -4, 1, 5, f.fin); px(3, -3, 1, 4, f.fin);
      px(-2, 0, 4, 3, f.accent); px(-1, 0, 2, 1, '#ffffff');
    } else if (pat === 'jelly') {
      // Rounded translucent umbrella jellyfish with swaying ribbons
      px(-4, -7, 8, 1, ink); px(-6, -6, 12, 2, ink); px(-7, -4, 14, 4, ink); px(-6, 0, 12, 1, ink);
      px(-4, -6, 8, 1, f.color); px(-5, -5, 10, 2, f.color); px(-6, -3, 12, 3, f.color);
      px(-3, -5, 6, 2, f.accent); px(-2, -5, 3, 1, '#ffffff');
      px(-5, 1, 2, 4 + wag, f.fin);
      px(-1, 1, 2, 6 - wag, f.accent);
      px(3, 1, 2, 4 + wag, f.fin);
      px(-3, -2, 1.5, 1.5, ink); px(1.5, -2, 1.5, 1.5, ink);
      px(-4, -1, 1, 1, '#ffa8c4'); px(3, -1, 1, 1, '#ffa8c4');
    } else if (pat === 'shrimp') {
      // Curved pixel river shrimp with clover tail fan & antennae
      px(-9, -3 + wag, 3, 2, f.fin); px(-9, 1 + wag, 3, 2, f.fin); px(-8, -1 + wag, 2, 2, f.accent);
      px(-5, -4, 9, 1, ink); px(-6, -3, 12, 5, ink); px(-4, 2, 9, 1, ink);
      px(-5, -3, 10, 4, f.color); px(-3, 1, 7, 1, f.accent);
      px(-2, -3, 1.5, 4, f.accent); px(1, -3, 1.5, 4, f.accent);
      px(5, -4, 4, 1, f.fin); px(6, -1, 3, 1, f.fin);
      px(-3, 2, 1, 2, f.fin); px(0, 2, 1, 2, f.fin); px(3, 2, 1, 2, f.fin);
      px(3, -2, 1.5, 1.5, ink);
    } else if (pat === 'round') {
      // Cute chubby rounded puffer / goldfish with small forked tail & spines
      px(-9, -3 + wag, 3, 2, ink); px(-9, 1 + wag, 3, 2, ink); px(-8, -2 + wag, 3, 4, f.fin);
      px(-3, -6, 6, 1, ink); px(-5, -5, 10, 1, ink); px(-6, -4, 12, 8, ink); px(-5, 4, 10, 1, ink); px(-3, 5, 6, 1, ink);
      px(-3, -5, 6, 1, f.color); px(-5, -4, 10, 8, f.color); px(-3, 4, 6, 1, f.accent);
      px(-4, 1, 8, 3, f.accent);
      px(-1, -7, 3, 2, f.fin);
      px(2, -2, 2, 2, '#ffffff'); px(3, -1.5, 1, 1, ink);
      px(1, 0.5, 1.5, 1, '#f28b9c');
    } else if (pat === 'long') {
      // Sleek undulating loach / ribbon eel
      px(-10, -2 + wag, 3, 4, f.fin);
      px(-7, -3, 14, 1, ink); px(-8, -2, 16, 4, ink); px(-7, 2, 14, 1, ink);
      px(-7, -2, 14, 4, f.color); px(-5, 0, 10, 2, f.accent);
      px(-4, -4, 8, 1.5, f.fin);
      px(4, -1.5, 2, 2, '#ffffff'); px(5, -1, 1, 1, ink);
    } else {
      // Contoured Stardew-style tapered fish (standard / stripe / spot / koi / wing / crystal / crown)
      const tall = (pat === 'wing' || pat === 'crown' || pat === 'koi');
      // Forked / flowing V-tail fin
      px(-10, (tall ? -5 : -4) + wag, 3, 3, ink);
      px(-10, (tall ? 2 : 1) + wag, 3, 3, ink);
      px(-8, -2 + wag, 3, 4, ink);
      px(-9, (tall ? -4 : -3) + wag, 2.5, 2.5, f.fin);
      px(-9, (tall ? 1.5 : 0.5) + wag, 2.5, 2.5, f.fin);
      px(-7, -1.5 + wag, 2.5, 3, f.fin);

      // Arched dorsal fin
      px(-3, tall ? -7 : -6, 5, 2, ink);
      px(-2, tall ? -6 : -5, 4, 2, f.fin);

      // Tapered rounded fish body outline
      px(-3, -5, 7, 1, ink);
      px(-5, -4, 11, 1, ink);
      px(-6, -3, 13, 6, ink);
      px(7, -2, 1.5, 4, ink);
      px(-5, 3, 11, 1, ink);
      px(-3, 4, 7, 1, ink);

      // Tapered body fill
      px(-3, -4, 7, 1, f.color);
      px(-5, -3, 11, 6, f.color);
      px(6, -2, 1.5, 4, f.color);
      px(-3, 3, 7, 1, f.accent);
      // Soft belly highlight
      px(-4, 1, 9, 2, f.accent);
      // Pectoral side fin
      px(-1, 0.5, 3, 2, f.fin);

      // Pattern accents
      if (pat === 'stripe') {
        px(-3, -3, 2, 5, f.fin);
        px(1, -3, 2, 5, f.accent);
      } else if (pat === 'spot' || pat === 'koi') {
        px(-3, -3, 3, 3, f.accent);
        px(0.5, -2.5, 2.5, 2.5, f.fin);
      } else if (pat === 'wing') {
        px(-4, -7, 6, 3, f.accent);
        px(-3, 4, 5, 2, f.fin);
      } else if (pat === 'crystal') {
        px(-4, -2, 9, 4, 'rgba(255,255,255,0.40)');
        px(-2, -1, 3, 2, f.fin);
        px(1, -6, 2, 2, '#fff7a8');
      } else if (pat === 'crown') {
        // Golden royal crest for Legendary dragon/koi!
        px(-2, -8, 6, 3, '#ffe055');
        px(-2, -9.5, 1.5, 2, '#fff8c4');
        px(0.5, -9.5, 1.5, 2, '#fff8c4');
        px(3, -9.5, 1.5, 2, '#fff8c4');
        px(-3, -2, 3, 2, f.accent);
        px(0.5, -1, 2.5, 2, f.fin);
      }

      // Expressive pixel eye + cute blush
      px(3, -2, 2, 2, '#ffffff');
      px(4, -1.5, 1, 1, ink);
      px(2.5, 0.5, 1.5, 1, 'rgba(255, 145, 175, 0.72)');
    }
    g.restore();
  }

  function getFishSpriteDataURL(fish) {
    const f = typeof fish === 'string' ? (FISH_POOL.find(x => x.id === fish) || FISH_POOL[0]) : (fish || FISH_POOL[0]);
    if (fishSpriteCache[f.id]) return fishSpriteCache[f.id];
    const c = document.createElement('canvas');
    c.width = 52; c.height = 38;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    drawPixelFish(g, f, 27, 20, 2.15, 1, 0.35);
    const url = c.toDataURL('image/png');
    fishSpriteCache[f.id] = url;
    return url;
  }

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
      isPanelCollapsed: opts.isPanelCollapsed || function () { return false; },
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
      onConsumeBait: opts.onConsumeBait || null,
      onWaterPlant: opts.onWaterPlant || function () {},
      onToggleLamp: opts.onToggleLamp || function () {},
      onWaterFlowerbed: opts.onWaterFlowerbed || function () {},
      onToggleFarmLamp: opts.onToggleFarmLamp || function () {},
      onSitSwing: opts.onSitSwing || function () {},
      onPushSwing: opts.onPushSwing || function () {},
      onLeaveSwing: opts.onLeaveSwing || function () {},
      onTapScarecrow: opts.onTapScarecrow || function () {},
      onWaterBalconyBox: opts.onWaterBalconyBox || function () {},
      onToggleBalconyLamp: opts.onToggleBalconyLamp || function () {},
      onBalconyChairSit: opts.onBalconyChairSit || function () {},
      onBalconyChairPush: opts.onBalconyChairPush || function () {},
      onBalconyTeaSit: opts.onBalconyTeaSit || function () {},
      onBalconyTeaSip: opts.onBalconyTeaSip || function () {},
      onLeaveBalconySeat: opts.onLeaveBalconySeat || function () {},
      onTapTelescope: opts.onTapTelescope || function () {},
      onTapAquarium: opts.onTapAquarium || function () {},
      onToggleCurtains: opts.onToggleCurtains || function () {},
      onKitchenCookRequest: opts.onKitchenCookRequest || function () { return null; },
      onKitchenMealServed: opts.onKitchenMealServed || function () {},
      onKitchenEatBite: opts.onKitchenEatBite || function () {},
      onLeaveKitchenTable: opts.onLeaveKitchenTable || function () {},
      onTapPhotoFrame: opts.onTapPhotoFrame || function () {},
      onTapRui: opts.onTapRui || function () {},
      onTapPortal: opts.onTapPortal || function () {},
      onTapLuye: opts.onTapLuye || function () {},
      onPetXiaohei: opts.onPetXiaohei || function () {},
      onTapNezha: opts.onTapNezha || function () {},
      onTapWuxian: opts.onTapWuxian || function () {},
      onTapNezhaFridge: opts.onTapNezhaFridge || function () {},
      onToggleNezhaCurtains: opts.onToggleNezhaCurtains || function () {},
      onToggleNezhaLights: opts.onToggleNezhaLights || function () {},
      onSitNezhaSofa: opts.onSitNezhaSofa || function () {},
      onLeaveNezhaSofa: opts.onLeaveNezhaSofa || function () {},
      onTapNezhaExtra: opts.onTapNezhaExtra || function () {},
      onParkInteract: opts.onParkInteract || function () {},
      syncLaoWuAudio: opts.syncLaoWuAudio || function () {},
      stopLaoWuSfx: opts.stopLaoWuSfx || function () {},
      onSnackInteract: opts.onSnackInteract || function () {},
      syncLanLianHaAudio: opts.syncLanLianHaAudio || function () {},
      stopLanLianHaAudio: opts.stopLanLianHaAudio || function () {},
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
    function isProceduralMap(m) {
      return m === 'balcony' || m === 'kitchen' || m === 'pond' || m === 'nezha_yard' || m === 'nezha_home' || m === 'park' || m === 'snack_street';
    }
    function mapsReady() {
      if (isProceduralMap(currentMap)) return true;
      return REQUIRED_MAPS.every(imgOk) || (imgOk('map_' + currentMap) && imgOk('map_' + currentMap + '_portrait'));
    }
    function whenMapReady(timeoutMs) {
      if (isProceduralMap(currentMap)) return Promise.resolve(true);
      return new Promise(function (resolve) {
        const t0 = Date.now();
        (function poll() {
          if (isProceduralMap(currentMap)) return resolve(true);
          const k = 'map_' + currentMap + (isPortraitView() ? '_portrait' : '');
          if (imgOk(k) || Date.now() - t0 > (timeoutMs || 6000)) return resolve(imgOk(k));
          setTimeout(poll, 80);
        })();
      });
    }
    function drawBgPlaceholder(x, y, w, h) {
      const night = dayTime === 'night';
      const farm = currentMap === 'farm' || currentMap === 'park' || currentMap === 'snack_street';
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
    loadImg('map_nezha_yard_spring', MAP_URLS.nezha_yard_spring);
    loadImg('map_nezha_yard_summer', MAP_URLS.nezha_yard_summer);
    loadImg('map_nezha_yard_autumn', MAP_URLS.nezha_yard_autumn);
    loadImg('map_nezha_yard_winter', MAP_URLS.nezha_yard_winter);
    loadImg('map_kitchen', MAP_URLS.kitchen);
    loadImg('kitchen_dining_chairs', MAP_URLS.kitchen_dining_chairs);
    loadImg('kitchen_dining_table', MAP_URLS.kitchen_dining_table);
    loadImg('map_park_spring', MAP_URLS.park_spring);
    loadImg('map_park_summer', MAP_URLS.park_summer);
    loadImg('map_park_autumn', MAP_URLS.park_autumn);
    loadImg('map_park_winter', MAP_URLS.park_winter);
    loadImg('map_snack_spring', MAP_URLS.snack_spring);
    loadImg('map_snack_summer', MAP_URLS.snack_summer);
    loadImg('map_snack_autumn', MAP_URLS.snack_autumn);
    loadImg('map_snack_winter', MAP_URLS.snack_winter);
    function getNezhaYardImg() {
      const k = 'map_nezha_yard_' + (season || 'spring');
      if (imgOk(k)) return images[k];
      if (imgOk('map_nezha_yard_summer')) return images.map_nezha_yard_summer;
      if (imgOk('map_nezha_yard_spring')) return images.map_nezha_yard_spring;
      return null;
    }
    function getParkImg() {
      const k = 'map_park_' + (season || 'spring');
      if (imgOk(k)) return images[k];
      if (imgOk('map_park_spring')) return images.map_park_spring;
      if (imgOk('map_park_summer')) return images.map_park_summer;
      return null;
    }
    function getSnackImg() {
      const k = 'map_snack_' + (season || 'spring');
      if (imgOk(k)) return images[k];
      if (imgOk('map_snack_spring')) return images.map_snack_spring;
      if (imgOk('map_snack_summer')) return images.map_snack_summer;
      return null;
    }
    Object.keys(OUTFIT_SPRITE_URLS).forEach(k => loadImg('out_' + k, OUTFIT_SPRITE_URLS[k]));
    Object.keys(RUI_OUTFIT_SPRITE_URLS).forEach(k => loadImg('rui_' + k, RUI_OUTFIT_SPRITE_URLS[k]));
    Object.keys(CAT_SPRITE_URLS).forEach(k => loadImg('cat_' + k, CAT_SPRITE_URLS[k]));
    Object.keys(NEZHA_CHAR_SPRITE_URLS).forEach(k => loadImg('nz_' + k, NEZHA_CHAR_SPRITE_URLS[k]));
    Object.keys(PARK_CAT_SPRITE_URLS).forEach(k => loadImg('pkcat_' + k, PARK_CAT_SPRITE_URLS[k]));
    Object.keys(SNACK_SPRITE_URLS).forEach(k => loadImg('snack_' + k, SNACK_SPRITE_URLS[k]));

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
        // Gently bring any floor-roaming actor/rui/cat back inside canonical interior height when rotating to landscape
        if (inLandscape && currentMap === 'interior') {
          if (actor.y > 532) { actor.y = 516; actor.ty = Math.min(actor.ty, 516); }
          if (rui.y > 532) { rui.y = 516; rui.ty = Math.min(rui.ty, 516); }
          cats.forEach(c => { if (c.zone === 'interior' && c.y > 532) { c.y = 492; c.ty = Math.min(c.ty, 492); } });
        }
      }

      const isCollapsed = !!callbacks.isPanelCollapsed();
      if (inLandscape) {
        if (isCollapsed) {
          // LANDSCAPE COLLAPSED (v23): fill 100% available height edge-to-edge cleanly without clipping key props or door signs!
          const camW = currentMap === 'interior' ? 708 : (currentMap === 'kitchen' ? 724 : 760);
          const camH = currentMap === 'interior' ? 536 : (currentMap === 'kitchen' ? 556 : 544);
          const centerY = currentMap === 'interior' ? 308 : (currentMap === 'kitchen' ? 314 : 300);
          zoom = Math.min(rw / camW, rh / camH);
          offsetX = Math.round(rw * 0.5 - 400 * zoom);
          offsetY = Math.round(rh * 0.5 - centerY * zoom);
        } else {
          // LANDSCAPE EXPANDED (100% preserved v12!): full 800x600 scene contain-fit with warm timber wings
          zoom = Math.min(rw / MAP_W, rh / MAP_H);
          offsetX = Math.round((rw - MAP_W * zoom) * 0.5);
          offsetY = Math.round((rh - MAP_H * zoom) * 0.5);
        }
      } else {
        // PORTRAIT (v23): full room width unclipped in both expanded & collapsed views; collapsed slightly enlarged to shrink border ratio!
        const mapB = getActiveBounds();
        if (isCollapsed) {
          const camW = currentMap === 'interior' ? 702 : (currentMap === 'farm' ? 664 : (currentMap === 'kitchen' ? 712 : 648));
          const camH = currentMap === 'interior' ? 688 : mapB.h;
          zoom = Math.min(rw / camW, rh / camH);
          const visW = rw / zoom;
          const maxPan = Math.max(0, (mapB.w - visW) * 0.5);
          if (portraitPanX > maxPan) portraitPanX = maxPan;
          if (portraitPanX < -maxPan) portraitPanX = -maxPan;
          const centerX = mapB.x + mapB.w * 0.5 + portraitPanX;
          const centerY = currentMap === 'interior' ? 364 : (mapB.y + mapB.h * 0.5);
          offsetX = Math.round(rw * 0.5 - centerX * zoom);
          offsetY = Math.round(rh * 0.49 - centerY * zoom);
        } else {
          const camB = PORTRAIT_CAMERA_BOUNDS[currentMap] || mapB;
          zoom = Math.max(rw / camB.w, rh / camB.h);
          const visW = rw / zoom;
          const maxPan = Math.max(0, (mapB.w - visW) * 0.5);
          if (portraitPanX > maxPan) portraitPanX = maxPan;
          if (portraitPanX < -maxPan) portraitPanX = -maxPan;
          const centerX = mapB.x + mapB.w * 0.5 + portraitPanX;
          const centerY = camB.y + camB.h * 0.5;
          offsetX = Math.round(rw * 0.5 - centerX * zoom);
          offsetY = Math.round(rh * 0.5 - centerY * zoom);
        }
      }
    }

    // Runtime state
    let rafId = null;
    let running = false;
    let lastTs = 0;
    let time = 0;
    let currentMap = 'interior';
    let dayTime = 'day'; // 'morning' | 'day' | 'sunset' | 'night'
    let season = 'spring'; // 'spring' | 'summer' | 'autumn' | 'winter'
    let gameMinutes = 9 * 60 + 30; // 0..1439 (24h clock)
    let weather = 'sunny'; // 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'foggy'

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

    // v26 Companion character: Rui (蕊) — follows Chongbao seamlessly across all maps & activities!
    const rui = {
      x: ACT_SPOTS.interior.writing.x + 62,
      y: ACT_SPOTS.interior.writing.y + 8,
      tx: ACT_SPOTS.interior.writing.x + 62,
      ty: ACT_SPOTS.interior.writing.y + 8,
      facing: -1,
      moving: false,
      walkPhase: 0,
      reactType: null,
      reactTimer: 0,
      cheerTimer: 0,
      ambientTimer: 4.5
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
      rui.reactType = 'shy';
      rui.reactTimer = 1.9;
      spawnParticles(646, 292, 10, variant === 'smirk' ? '#ffe066' : '#ff8db5', 110, -110, -40, 5, 0.8);
      if (variant === 'clover') spawnBurst(646, 260, '🍀 偷偷抱四叶草!', '#3a8c45');
      else if (variant === 'cat_liuliu') spawnBurst(646, 260, '🧡 六六钻被窝啦!', '#d97b1e');
      else if (variant === 'cat_babao') spawnBurst(646, 260, '🐾 八宝也在被窝!', '#6b5344');
      else if (variant === 'smirk') spawnBurst(646, 260, '😏 拉你一起进来!', '#4f8a58');
      else spawnBurst(646, 260, '😳 呀! 别掀被子!', '#e05684');
    }

    // v31 Cats ONLY live in cottage home areas (interior / farm / balcony / kitchen); never follow to away maps!
    const CAT_HOME_ZONES = ['interior', 'farm', 'balcony', 'kitchen'];
    const cats = [
      { id: 'liuliu',  label: '六六',   zone: 'interior', x: 340, y: 452, tx: 340, ty: 452, pause: 3.2, hop: 0, facing: 1,  stretchTimer: 0, rollPhase: 0,   calledTimer: 0, zoneTimer: 26 },
      { id: 'babao',   label: '八宝',   zone: 'farm',     x: 356, y: 442, tx: 356, ty: 442, pause: 4.5, hop: 0, facing: -1, stretchTimer: 0, rollPhase: 2.1, calledTimer: 0, zoneTimer: 34 },
      { id: 'xiaoman', label: '✨小满', zone: 'interior', x: 520, y: 472, tx: 520, ty: 472, pause: 2.8, hop: 0, facing: -1, stretchTimer: 0, rollPhase: 4.2, calledTimer: 0, zoneTimer: 41 }
    ];

    const particles = [];
    // v28 Natural flower-hopping butterflies (3 vivid pixel butterflies around flowerbeds & garden)
    const BUTTERFLY_TARGETS = [
      { x: 377, y: 364 }, { x: 334, y: 458 }, { x: 545, y: 558 },
      { x: 480, y: 442 }, { x: 560, y: 448 }, { x: 636, y: 508 },
      { x: 638, y: 292 }
    ];
    const butterflies = [
      { x: 372, y: 360, tx: 545, ty: 552, perch: 0, phase: 0,   color: '#fff38a', wing: '#f5b836', dot: '#fffbe0' },
      { x: 540, y: 450, tx: 334, ty: 456, perch: 0, phase: 2.1, color: '#a8f0c6', wing: '#58c98a', dot: '#e8fff2' },
      { x: 620, y: 310, tx: 480, ty: 438, perch: 0, phase: 4.2, color: '#ffd1e3', wing: '#f084ad', dot: '#fff4f8' }
    ];
    const clouds = [
      { x: 120, y: -145, w: 96, speed: 9 },
      { x: 430, y: -185, w: 124, speed: 6.5 },
      { x: 690, y: -125, w: 84, speed: 11 }
    ];
    // v28 Pond & garden fireflies (concentrated near lotus pond/well + soft yard drifters, zero alloc per frame)
    const fireflies = [];
    for (let i = 0; i < 20; i++) {
      const nearPond = i < 11;
      const bx = nearPond ? (560 + Math.random() * 195) : (120 + Math.random() * 560);
      const by = nearPond ? (230 + Math.random() * 150) : (180 + Math.random() * 340);
      fireflies.push({
        x: bx, y: by,
        homeX: bx, homeY: by,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 11,
        phase: Math.random() * Math.PI * 2,
        r: 2 + Math.random() * 1.6,
        nearPond
      });
    }
    // v28/v31 Pre-allocated lightweight raindrop, snowflake, seasonal leaf & ripple pools (zero GC pressure!)
    const rainDrops = [];
    for (let i = 0; i < 36; i++) {
      rainDrops.push({
        x: Math.random() * (MAP_W + 120) - 60,
        y: Math.random() * (MAP_H + 140) - 80,
        len: 10 + (i % 4) * 3,
        speed: 310 + (i % 5) * 35
      });
    }
    const snowFlakes = [];
    for (let i = 0; i < 34; i++) {
      snowFlakes.push({
        x: Math.random() * (MAP_W + 120) - 60,
        y: Math.random() * (MAP_H + 80) - 40,
        r: (i % 3 === 0) ? 3 : 2,
        vy: 26 + (i % 5) * 9,
        sway: 0.7 + (i % 4) * 0.35,
        phase: i * 1.37
      });
    }
    const seasonLeaves = [];
    for (let i = 0; i < 14; i++) {
      seasonLeaves.push({
        x: Math.random() * (MAP_W + 80) - 40,
        y: Math.random() * (MAP_H + 40) - 20,
        vx: 10 + (i % 4) * 4,
        vy: 18 + (i % 3) * 7,
        phase: i * 1.9,
        kind: i % 3
      });
    }
    const PUDDLE_SPOTS = [
      { x: 356, y: 432 }, { x: 422, y: 396 }, { x: 638, y: 300 },
      { x: 726, y: 292 }, { x: 278, y: 492 }, { x: 520, y: 392 }
    ];
    const rainRipples = PUDDLE_SPOTS.map((p, i) => ({
      x: p.x, y: p.y, t: (i * 0.27) % 1.1, dur: 0.95 + (i % 3) * 0.2
    }));

    // v28 Growth transition pop timers (interior plants, farm beds, balcony boxes, & 6 crop plots)
    const growthPops = {};
    const plotPrevStage = [-1, -1, -1, -1, -1, -1];
    function triggerGrowthPop(key, cx, cy, palette) {
      growthPops[key] = 1.0;
      const cols = palette || ['#a8f078', '#ffe47a', '#ff9ec4', '#fff8d6'];
      spawnPetals(cx, cy - 6, 12, cols);
      spawnParticles(cx, cy - 4, 10, '#ffe878', 110, -110, -30, 4, 0.85);
    }

    let smokeTimer = 0;
    let steamTimer = 0;

    // ==================== v29 FULL 5-STAGE POND FISHING (BAIT -> CHARGE CAST -> WAIT/BITE -> TIMING -> TENSION REEL) ====================
    // Pooled underwater swimming fish shadows in the dedicated pond scene (zero per-frame allocations!)
    const pondShadows = [
      { x: 392, y: 416, vx: 14,  vy: 3.5, size: 14, rare: false, phase: 0.2, zone: 'shallow' },
      { x: 432, y: 360, vx: -13, vy: 2.5, size: 16, rare: false, phase: 1.5, zone: 'shallow' },
      { x: 492, y: 386, vx: 16,  vy: -3,  size: 20, rare: false, phase: 2.7, zone: 'mid' },
      { x: 528, y: 330, vx: -15, vy: 3,   size: 22, rare: true,  phase: 3.9, zone: 'mid' },
      { x: 604, y: 344, vx: 15,  vy: -3.5,size: 25, rare: false, phase: 4.8, zone: 'deep' },
      { x: 644, y: 312, vx: -17, vy: 2.5, size: 28, rare: true,  phase: 5.9, zone: 'deep' }
    ];

    const fishing = {
      active: false,
      phase: 'idle', // 'idle' | 'charging' | 'casting' | 'waiting' | 'bite' | 'timing' | 'reeling' | 'caught' | 'escaped'
      timer: 0,
      waitDur: 1.45,
      holding: false,
      // Stage 1: Bait
      baitId: 'worm',
      // Stage 2: Charge Cast & 3 Zones
      castPower: 0.5,
      castDir: 1,
      castZone: 'mid', // 'shallow' | 'mid' | 'deep'
      castFromX: 356,
      castFromY: 342,
      castToX: 492,
      castToY: 368,
      castProgress: 1,
      // Stage 3: Timing Strike Bar
      timingPos: 0.15,
      timingDir: 1,
      timingSpeed: 1.15,
      goodCenter: 0.5,
      goodWidth: 0.38,
      perfectWidth: 0.13,
      grade: null, // 'perfect' | 'good' | 'miss'
      // Stage 4: Tension Reel Mini-Game
      tension: 0.50,        // 0..1; safe green zone is [0.26, 0.74]
      tensionSafeMin: 0.26,
      tensionSafeMax: 0.74,
      stamina: 1.0,         // drains from 1.0 -> 0.0 to land the fish!
      fishPull: 0,
      surgeTimer: 0,
      surging: false,
      dangerTimer: 0,
      // Stage 5: Catch / Result
      caughtCm: 0,
      caughtBonus: null,
      targetFish: null,
      resultTimer: 0,
      bobberX: 492,
      bobberY: 368,
      catchY: 368
    };

    function getBaitDef(id) {
      return BAIT_DEFS.find(b => b.id === id) || null;
    }

    function setBait(baitId) {
      fishing.baitId = (baitId && BAIT_DEFS.some(b => b.id === baitId)) ? baitId : 'none';
    }

    function zoneFromPower(power) {
      if (power < 0.36) return 'shallow';
      if (power < 0.72) return 'mid';
      return 'deep';
    }

    function castTargetFromPower(power) {
      const p = Math.max(0.05, Math.min(1, Number(power) || 0.5));
      const zoneId = zoneFromPower(p);
      const z = CAST_ZONES[zoneId];
      // Map power smoothly across pond horizontal reach (x=362..662) and natural gentle curve in y
      const tx = Math.round(356 + p * 308);
      const ty = Math.round(418 - p * 92 + Math.sin(p * Math.PI * 2) * 16);
      return {
        zone: zoneId,
        x: Math.max(z.xMin, Math.min(z.xMax, tx)),
        y: Math.max(z.yMin, Math.min(z.yMax, ty))
      };
    }

    function getAvailableFishPool() {
      const isRain = (weather === 'rainy');
      const eligible = FISH_POOL.filter(f => {
        const timeOk = !f.times || f.times.indexOf(dayTime) >= 0;
        const wOk = f.weather === 'any' || (f.weather === 'rainy' && isRain) || (f.weather === 'sunny' && !isRain);
        return timeOk && wOk;
      });
      return eligible.length ? eligible : FISH_POOL.slice(0, 4);
    }

    function pickWeightedFish(zoneId, baitId) {
      const pool = getAvailableFishPool();
      const isRain = (weather === 'rainy');
      const z = CAST_ZONES[zoneId] || CAST_ZONES.mid;
      const b = getBaitDef(baitId);
      let totalW = 0;
      const weights = pool.map(f => {
        let w = f.weight || 10;
        // Weather bonus
        if (isRain) {
          if (f.weather === 'rainy') w *= 1.45;
          if (f.stars >= 3) w *= 1.32;
        }
        // Cast Zone attraction (shallow = nimble/small; mid = lotus/koi/balanced; deep = big/rare/legendary!)
        if (zoneId === 'shallow') {
          if (f.stars === 1) w *= 1.45;
          if (f.stars >= 3) w *= z.rareMult;
        } else if (zoneId === 'mid') {
          if (f.stars === 2 || f.stars === 3) w *= z.rareMult;
          if (f.id === 'lotus_betta' || f.id === 'lucky_koi' || f.id === 'clover_shrimp') w *= 1.35;
        } else if (zoneId === 'deep') {
          if (f.stars >= 3) w *= z.rareMult;
          if (f.stars >= 4) w *= 1.45;
          if (f.maxCm >= 40) w *= 1.25;
        }
        // Bait attraction
        if (b) {
          if (b.id === 'worm' && (f.weather === 'rainy' || f.pattern === 'long' || (f.times && f.times.indexOf('morning') >= 0))) w *= 1.35;
          if (b.id === 'corn' && (f.pattern === 'koi' || f.maxCm >= 32 || f.stars === 2 || f.stars === 3)) w *= 1.38;
          if (b.id === 'bread' && (f.pattern === 'round' || (f.times && f.times.indexOf('sunset') >= 0) || f.stars === 2)) w *= 1.38;
          if (b.id === 'sparkle' && f.stars >= 3) w *= b.rareMult;
        }
        totalW += w;
        return w;
      });
      let r = Math.random() * totalW;
      for (let i = 0; i < pool.length; i++) {
        r -= weights[i];
        if (r <= 0) return pool[i];
      }
      return pool[0];
    }

    function rollFishSize(fish, grade, zoneId, baitId) {
      const min = fish.minCm || 10;
      const max = fish.maxCm || 30;
      const z = CAST_ZONES[zoneId] || CAST_ZONES.mid;
      const b = getBaitDef(baitId);
      let u = (Math.random() + Math.random()) * 0.5;
      if (grade === 'perfect') u += 0.24;
      u += (z.sizeBonus || 0) + (b ? (b.sizeBonus || 0) : 0);
      u = Math.max(0.04, Math.min(1.18, u));
      const val = min + (max - min) * u;
      return Math.round(val * 10) / 10;
    }

    function rollFishingBonus(grade, baitId) {
      const b = getBaitDef(baitId);
      const bMult = b ? (b.bonusMult || 1) : 1;
      const chance = Math.min(0.45, (grade === 'perfect' ? 0.28 : 0.17) * bMult);
      if (Math.random() > chance) return null;
      if (Math.random() < 0.54) {
        const loot = TREASURE_LOOT[Math.floor(Math.random() * TREASURE_LOOT.length)];
        return { kind: 'treasure', loot };
      }
      const note = BOTTLE_NOTES[Math.floor(Math.random() * BOTTLE_NOTES.length)];
      return { kind: 'bottle', note };
    }

    function configureTimingWindow(f) {
      const stars = f.stars || 1;
      const rainPad = weather === 'rainy' ? 0.05 : 0;
      fishing.goodWidth = Math.max(0.26, (0.46 - (stars - 1) * 0.052) + rainPad);
      fishing.perfectWidth = Math.max(0.10, (0.15 - (stars - 1) * 0.014) + rainPad * 0.35);
      fishing.goodCenter = 0.40 + Math.random() * 0.20;
      fishing.timingPos = Math.random() < 0.5 ? 0.06 : 0.94;
      fishing.timingDir = fishing.timingPos < 0.5 ? 1 : -1;
      fishing.timingSpeed = (0.92 + (f.speed || 1) * 0.38) * (stars >= 4 ? 1.06 : 1.0);
    }

    function positionCoupleForPondFishing() {
      actor.tx = ACT_SPOTS.pond.fishing.x;
      actor.ty = ACT_SPOTS.pond.fishing.y;
      actor.x = actor.tx; actor.y = actor.ty;
      actor.facing = 1; actor.moving = false;
      snapRuiBesideActor();
    }

    function beginCastCharge() {
      if (fishing.active && fishing.phase !== 'idle') return false;
      pendingWater = null;
      pendingFarm = null;
      exitSwing(true);
      resetBlanketState();
      if (currentMap !== 'pond') setMap('pond', true);
      positionCoupleForPondFishing();

      fishing.active = true;
      fishing.phase = 'charging';
      fishing.timer = 0;
      fishing.holding = true;
      fishing.castPower = 0.12;
      fishing.castDir = 1;
      fishing.castZone = 'shallow';
      fishing.grade = null;
      fishing.caughtCm = 0;
      fishing.caughtBonus = null;
      fishing.targetFish = null;

      // Rui hands Chongbao bait right before casting!
      const bDef = getBaitDef(fishing.baitId);
      triggerRuiReaction('cheer', bDef ? `${bDef.icon} 给你递饵~` : '🎣 甩远一点!', '#3b8252');
      callbacks.onFishingStateChange({ phase: 'charging', active: true, zone: fishing.castZone, power: fishing.castPower, baitId: fishing.baitId, weather, dayTime });
      return true;
    }

    function releaseCastCharge(forcedPower) {
      if (!fishing.active || fishing.phase !== 'charging') return false;
      if (typeof forcedPower === 'number' && isFinite(forcedPower)) {
        fishing.castPower = Math.max(0.05, Math.min(1, forcedPower));
      }
      fishing.holding = false;
      const target = castTargetFromPower(fishing.castPower);
      fishing.castZone = target.zone;
      fishing.castFromX = Math.round(actor.x + 56);
      fishing.castFromY = Math.round(actor.y - 82);
      fishing.castToX = target.x;
      fishing.castToY = target.y;
      fishing.bobberX = fishing.castFromX;
      fishing.bobberY = fishing.castFromY;
      fishing.castProgress = 0;
      fishing.phase = 'casting';
      fishing.timer = 0;

      // Consume 1 selected bait (if controller has stock, else falls back cleanly to bare hook)
      let activeBait = fishing.baitId;
      if (callbacks.onConsumeBait) {
        const used = callbacks.onConsumeBait(fishing.baitId);
        if (used === false) activeBait = 'none';
        else if (typeof used === 'string') activeBait = used;
      }
      fishing.baitId = activeBait;

      const zDef = CAST_ZONES[fishing.castZone] || CAST_ZONES.mid;
      const bDef = getBaitDef(activeBait);
      const rainMult = weather === 'rainy' ? 0.76 : 1.0;
      const baitMult = bDef ? (bDef.waitMult || 1.0) : 1.08;
      fishing.waitDur = Math.max(0.65, (1.05 + Math.random() * 0.95) * zDef.waitMult * rainMult * baitMult);
      fishing.targetFish = pickWeightedFish(fishing.castZone, activeBait);
      configureTimingWindow(fishing.targetFish);

      callbacks.playSfx('cast');
      callbacks.onFishingStateChange({
        phase: 'casting', active: true, zone: fishing.castZone, zoneLabel: zDef.label,
        power: fishing.castPower, baitId: activeBait, weather, dayTime
      });
      return true;
    }

    // Compatibility helper: enters pond and immediately casts (or starts charge) cleanly
    function startFishing(forcedPower) {
      if (fishing.active && fishing.phase !== 'idle') return;
      beginCastCharge();
      if (typeof forcedPower === 'number') {
        releaseCastCharge(forcedPower);
      }
    }

    function beginTensionReel(f, grade) {
      const stars = (f && f.stars) || 1;
      fishing.grade = grade;
      fishing.phase = 'reeling';
      fishing.timer = 0;
      fishing.holding = false;
      fishing.tension = 0.48;
      // Generous mobile-friendly green safe zone; slightly tighter on 4-star legendaries
      const pad = stars >= 4 ? 0.21 : (stars === 3 ? 0.23 : 0.25);
      fishing.tensionSafeMin = 0.50 - pad;
      fishing.tensionSafeMax = 0.50 + pad;
      // Perfect strike drains a huge head-start chunk of fish stamina!
      fishing.stamina = grade === 'perfect' ? 0.70 : 0.88;
      fishing.surgeTimer = 0.7 + Math.random() * 0.6;
      fishing.surging = false;
      fishing.dangerTimer = 0;

      spawnSplash(fishing.bobberX, fishing.bobberY, '#9ee0ff', grade === 'perfect' ? 16 : 10);
      if (grade === 'perfect') {
        spawnBurst(actor.x + 18, actor.y - 114, '✨ 完美中钩! 快收线!', '#d9860b');
        callbacks.playSfx('perfect');
      } else {
        spawnBurst(actor.x + 18, actor.y - 110, '💚 咬实啦! 稳住张力!', '#2e7d47');
        callbacks.playSfx('bite');
      }
      triggerRuiReaction('cheer', stars >= 3 ? '🌟 是大鱼! 稳住!' : '💪 加油收线!', '#d95b86');
      callbacks.onFishingStateChange({
        phase: 'reeling', active: true, fish: f, grade,
        zone: fishing.castZone, tension: fishing.tension, stamina: fishing.stamina
      });
    }

    function finishFishingCatch(f, grade, forcedBonus) {
      const cm = rollFishSize(f, grade, fishing.castZone, fishing.baitId);
      const bonus = forcedBonus !== undefined ? forcedBonus : rollFishingBonus(grade, fishing.baitId);
      fishing.targetFish = f;
      fishing.grade = grade;
      fishing.caughtCm = cm;
      fishing.caughtBonus = bonus;
      fishing.phase = 'caught';
      fishing.holding = false;
      fishing.resultTimer = f.stars >= 3 ? 2.1 : 1.55;
      fishing.catchY = fishing.bobberY;

      spawnSplash(fishing.bobberX, fishing.bobberY, '#9ee0ff', grade === 'perfect' ? 24 : 16);
      spawnParticles(actor.x + 28, actor.y - 68, grade === 'perfect' ? 24 : 16, grade === 'perfect' ? '#ffe055' : '#94eb88', 155, -165, -55, 5, 0.95);
      if (grade === 'perfect') {
        spawnBurst(actor.x + 20, actor.y - 118, '✨ 完美上岸!', '#d9860b');
        callbacks.playSfx('perfect');
      } else {
        spawnBurst(actor.x + 20, actor.y - 112, '💚 钓上来啦!', '#2e7d47');
        callbacks.playSfx('catch');
      }
      if (f.stars >= 4) {
        triggerRuiReaction('cheer', '🌟 传说大鱼!!', '#d95b86');
      } else if (bonus && bonus.kind === 'treasure') {
        triggerRuiReaction('cheer', '🎁 挖到宝箱啦!', '#d9860b');
      } else if (bonus && bonus.kind === 'bottle') {
        triggerRuiReaction('love', '💌 漂流瓶情书!', '#d95b86');
      } else {
        triggerRuiReaction('cheer', grade === 'perfect' ? '✨ 太强啦!' : '🎉 好厉害!', '#d95b86');
      }
      callbacks.onFishingComplete({
        success: true,
        fish: f,
        grade,
        cm,
        bonus,
        zone: fishing.castZone,
        baitId: fishing.baitId,
        weather,
        dayTime
      });
      callbacks.onFishingStateChange({ phase: 'caught', active: true, fish: f, grade, cm, bonus, zone: fishing.castZone });
    }

    function finishFishingEscape(f, reason) {
      fishing.phase = 'escaped';
      fishing.grade = 'miss';
      fishing.holding = false;
      fishing.resultTimer = 1.25;
      spawnSplash(fishing.bobberX, fishing.bobberY, '#b5dcfa', 12);
      const pop = reason === 'snap' ? '💦 拉太紧断线啦' : (reason === 'slack' ? '💦 松线溜走啦' : '💦 脱钩溜走啦');
      spawnBurst(actor.x + 18, actor.y - 108, pop, '#4f7ea8');
      triggerRuiReaction('love', '💗 没关系再试!', '#d95b86');
      callbacks.playSfx('escape');
      callbacks.onFishingComplete({ success: false, fish: f, grade: 'miss', reason: reason || 'timing', zone: fishing.castZone, weather, dayTime });
      callbacks.onFishingStateChange({ phase: 'escaped', active: true, reason: reason || 'timing' });
    }

    function triggerFishingStrike() {
      if (!fishing.active) return false;
      if (fishing.phase === 'waiting') {
        fishing.timer += 0.35;
        return false;
      }
      if (fishing.phase === 'bite') {
        fishing.phase = 'timing';
        fishing.timer = 0;
        callbacks.onFishingStateChange({ phase: 'timing', active: true, fish: fishing.targetFish, zone: fishing.castZone });
        return true;
      }
      if (fishing.phase === 'timing') {
        const dist = Math.abs(fishing.timingPos - fishing.goodCenter);
        const f = fishing.targetFish || FISH_POOL[0];
        if (dist <= fishing.perfectWidth * 0.5) {
          beginTensionReel(f, 'perfect');
        } else if (dist <= fishing.goodWidth * 0.5) {
          beginTensionReel(f, 'good');
        } else {
          finishFishingEscape(f, 'timing');
        }
        return true;
      }
      return false;
    }

    // Deterministic verification helpers for automated testing of every fishing stage!
    function debugSetFishingState(opts) {
      const o = opts || {};
      if (currentMap !== 'pond') setMap('pond', true);
      positionCoupleForPondFishing();
      const f = (o.fishId && FISH_POOL.find(x => x.id === o.fishId)) || fishing.targetFish || FISH_POOL[0];
      fishing.active = true;
      fishing.targetFish = f;
      if (o.zone && CAST_ZONES[o.zone]) {
        fishing.castZone = o.zone;
        const p = o.zone === 'shallow' ? 0.18 : (o.zone === 'deep' ? 0.90 : 0.54);
        const t = castTargetFromPower(p);
        fishing.castPower = p;
        fishing.castToX = t.x; fishing.castToY = t.y;
        fishing.bobberX = t.x; fishing.bobberY = t.y;
      }
      if (o.phase === 'charging') {
        fishing.phase = 'charging';
        fishing.castPower = typeof o.power === 'number' ? o.power : 0.82;
        fishing.castZone = zoneFromPower(fishing.castPower);
        callbacks.onFishingStateChange({ phase: 'charging', active: true, zone: fishing.castZone, power: fishing.castPower });
      } else if (o.phase === 'timing') {
        configureTimingWindow(f);
        fishing.phase = 'timing';
        fishing.timingPos = fishing.goodCenter;
        fishing.timer = 0;
        callbacks.onFishingStateChange({ phase: 'timing', active: true, fish: f, zone: fishing.castZone });
      } else if (o.phase === 'reeling') {
        beginTensionReel(f, o.grade || 'perfect');
        if (typeof o.tension === 'number') fishing.tension = o.tension;
        if (typeof o.stamina === 'number') fishing.stamina = o.stamina;
      }
      return getFishingState();
    }

    function debugForceCatch(opts) {
      const o = opts || {};
      const f = (o.fishId && FISH_POOL.find(x => x.id === o.fishId)) || fishing.targetFish || FISH_POOL[0];
      if (!fishing.active) {
        if (currentMap !== 'pond') setMap('pond', true);
        positionCoupleForPondFishing();
        fishing.active = true;
        fishing.bobberX = 540; fishing.bobberY = 354;
      }
      if (o.zone && CAST_ZONES[o.zone]) fishing.castZone = o.zone;
      if (o.escape) {
        finishFishingEscape(f, o.reason || 'timing');
        return { escaped: true, fish: f };
      }
      let bonus = null;
      if (o.bonus === 'treasure') bonus = { kind: 'treasure', loot: TREASURE_LOOT[0] };
      else if (o.bonus === 'bottle') bonus = { kind: 'bottle', note: BOTTLE_NOTES[0] };
      else if (o.bonus === undefined) bonus = null;
      finishFishingCatch(f, o.grade || 'perfect', bonus);
      return { fish: f, grade: fishing.grade, cm: fishing.caughtCm, bonus: fishing.caughtBonus, zone: fishing.castZone };
    }

    function getFishingState() {
      return {
        active: fishing.active,
        phase: fishing.phase,
        zone: fishing.castZone,
        power: fishing.castPower,
        baitId: fishing.baitId,
        tension: fishing.tension,
        stamina: fishing.stamina,
        bobberX: fishing.bobberX,
        bobberY: fishing.bobberY,
        targetFishId: fishing.targetFish ? fishing.targetFish.id : null
      };
    }

    function cancelFishing() {
      if (!fishing.active) return;
      fishing.active = false; fishing.phase = 'idle'; fishing.holding = false;
      callbacks.onFishingStateChange({ phase: 'idle', active: false });
    }

    function setFishingHold(isDown) {
      if (!fishing.active) {
        if (isDown && currentMap === 'pond') beginCastCharge();
        return;
      }
      if (fishing.phase === 'charging') {
        if (!isDown) releaseCastCharge();
        else fishing.holding = true;
        return;
      }
      if (fishing.phase === 'bite' || fishing.phase === 'timing') {
        if (isDown) triggerFishingStrike();
        return;
      }
      if (fishing.phase === 'reeling') {
        fishing.holding = !!isDown;
        return;
      }
      if (fishing.phase === 'waiting' && isDown) {
        fishing.timer += 0.3;
      }
    }

    // ==================== v14 INDOOR GREENERY PACK + v23 CURTAINS/KITCHEN + v28 AQUARIUM STATE ====================
    const decor = {
      water: { sill: 0, terrarium: 0, pothos: 0, monstera: 0 },
      lampOn: true,
      curtainsOpen: true,
      farmWater: { bed_porch: 0, bed_path: 0, bed_garden: 0 },
      farmLampOn: true,
      balconyWater: { box_left: 0, box_right: 0 },
      balconyLampOn: true,
      kitchenCooked: 0,
      memUnlocked: false,
      aquariumFish: []
    };
    const aquariumSwimmers = [];
    function syncAquariumSwimmers() {
      const ids = Array.isArray(decor.aquariumFish) ? decor.aquariumFish.slice(0, 6) : [];
      aquariumSwimmers.length = 0;
      ids.forEach((id, idx) => {
        const fish = FISH_POOL.find(f => f.id === id);
        if (!fish) return;
        aquariumSwimmers.push({
          fish,
          x: 16 + (idx * 17) % 62,
          y: 11 + (idx % 3) * 9,
          vx: (idx % 2 === 0 ? 1 : -1) * (10 + (idx % 3) * 3.5),
          phase: idx * 1.4,
          bobAmp: 1.5 + (idx % 2) * 0.8
        });
      });
    }
    let frameGlowTimer = 0;
    let frameRitualReady = false;
    function triggerFrameGlow(burst) {
      frameGlowTimer = burst ? 2.4 : 1.1;
      spawnParticles(396, 132, burst ? 16 : 6, '#ffe58f', 95, -80, -10, 3.5, 0.95);
      if (burst) spawnParticles(396, 126, 7, '#ff9eb5', 85, -90, -20, 4, 1.0);
    }
    function setFrameRitualReady(ready) { frameRitualReady = !!ready; }
    let curtainClosedAmt = 0; // 0 = fully open, 1 = fully closed (smoothly animated!)
    const curtainCatPeek = { active: false, timer: 0, cooldown: 9, side: 1, catIdx: 0 };
    const decorSway = { sill: 0, terrarium: 0, pothos: 0, monstera: 0 };
    let pendingWater = null;
    const decorTimers = [];

    function decorStage(id) {
      const n = decor.water[id] || 0;
      return n >= DECOR_STAGE_AT[1] ? 3 : (n >= DECOR_STAGE_AT[0] ? 2 : 1);
    }
    function hitDecor(pt) {
      if (hitRect(pt, HOTSPOTS.interiorLamp) || hitRect(pt, HOTSPOTS.interiorWinLamp)) return 'lamp';
      if (hitRect(pt, HOTSPOTS.interiorCurtains)) return 'curtains';
      if (hitRect(pt, HOTSPOTS.interiorFrame)) return 'frame';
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
      if (typeof o.curtainsOpen === 'boolean') {
        decor.curtainsOpen = o.curtainsOpen;
        curtainClosedAmt = o.curtainsOpen ? 0 : 1;
      }
      if (o.farmWater && typeof o.farmWater === 'object') {
        FARM_BED_IDS.forEach(id => {
          const n = Number(o.farmWater[id]);
          if (isFinite(n) && n >= 0) decor.farmWater[id] = Math.floor(n);
        });
      }
      if (typeof o.farmLampOn === 'boolean') decor.farmLampOn = o.farmLampOn;
      if (o.balconyWater && typeof o.balconyWater === 'object') {
        BALCONY_BOX_IDS.forEach(id => {
          const n = Number(o.balconyWater[id]);
          if (isFinite(n) && n >= 0) decor.balconyWater[id] = Math.floor(n);
        });
      }
      if (typeof o.balconyLampOn === 'boolean') decor.balconyLampOn = o.balconyLampOn;
      const kc = Number(o.kitchenCooked);
      if (isFinite(kc) && kc >= 0) decor.kitchenCooked = Math.floor(kc);
      if (typeof o.memUnlocked === 'boolean') decor.memUnlocked = o.memUnlocked;
      if (Array.isArray(o.aquariumFish)) {
        decor.aquariumFish = o.aquariumFish.filter(id => FISH_POOL.some(f => f.id === id)).slice(0, 6);
        syncAquariumSwimmers();
      }
    }
    function setAquariumFish(list) {
      decor.aquariumFish = Array.isArray(list) ? list.filter(id => FISH_POOL.some(f => f.id === id)).slice(0, 6) : [];
      syncAquariumSwimmers();
    }
    function getDecorState() {
      return {
        water: Object.assign({}, decor.water),
        lampOn: decor.lampOn,
        curtainsOpen: decor.curtainsOpen,
        farmWater: Object.assign({}, decor.farmWater),
        farmLampOn: decor.farmLampOn,
        balconyWater: Object.assign({}, decor.balconyWater),
        balconyLampOn: decor.balconyLampOn,
        kitchenCooked: decor.kitchenCooked,
        memUnlocked: decor.memUnlocked,
        aquariumFish: decor.aquariumFish.slice()
      };
    }

    function decorSchedule(delay, fn) { decorTimers.push({ t: delay, fn }); }

    function onDecorTap(id) {
      if (id === 'frame') {
        callbacks.onTapPhotoFrame({
          dayTime,
          lampOn: !!decor.lampOn,
          unlocked: !!decor.memUnlocked
        });
        return;
      }
      if (id === 'lamp') {
        decor.lampOn = !decor.lampOn;
        spawnParticles(650, 196, decor.lampOn ? 14 : 6, decor.lampOn ? '#ffe27a' : '#cfc4a2', 150, -90, -20, 4, 0.8);
        spawnBurst(650, 168, decor.lampOn ? '💡 亮啦' : '🌙 晚安', decor.lampOn ? '#c98a10' : '#5a6a96');
        if (callbacks.onToggleLamp) callbacks.onToggleLamp(decor.lampOn);
        return;
      }
      if (id === 'curtains') {
        decor.curtainsOpen = !decor.curtainsOpen;
        spawnParticles(201, 142, 8, decor.curtainsOpen ? '#fff3c4' : '#e4d5b6', 90, -50, 10, 4, 0.7);
        spawnBurst(201, 124, decor.curtainsOpen ? '🪟 拉开窗帘' : '🌿 拉上窗帘', decor.curtainsOpen ? '#4a8b5f' : '#7b6246');
        if (callbacks.onToggleCurtains) callbacks.onToggleCurtains(decor.curtainsOpen);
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
      if (frameGlowTimer > 0) frameGlowTimer = Math.max(0, frameGlowTimer - dt);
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

    // ==================== v22 INTERIOR RUG, 3D COZY LIVING PROPS, LARGER CAT TREE & WOODEN YARD DOOR ====================
    const WIN_LIGHT_X0 = 134, WIN_LIGHT_X1 = 266, WIN_LIGHT_Y = 82, WIN_LIGHT_SAG = 13, WIN_LIGHT_N = 7;
    function winLightY(x) { return WIN_LIGHT_Y + WIN_LIGHT_SAG * Math.sin(Math.PI * (x - WIN_LIGHT_X0) / (WIN_LIGHT_X1 - WIN_LIGHT_X0)); }

    // Offscreen cache for 20px-plank-aligned, feathered oak floorboard patch that seamlessly removes the base green oval rug (0ms/frame!)
    const rugRestoreCache = {};
    function ensureRugFloorPatch(bgKey, bgImg, mapB) {
      if (rugRestoreCache[bgKey]) return rugRestoreCache[bgKey];
      const RX0 = 368, RY0 = 330, RW = 296, RH = 176; // covers full base rug bbox + outer shadow ring cleanly
      const oc = document.createElement('canvas');
      oc.width = RW; oc.height = RH;
      const octx = oc.getContext('2d');
      octx.imageSmoothingEnabled = false;

      // Sample 20px-tall neutral mid-right oak plank strip (x=456..576, y=500..520) — exact matching tone & 20px plank seam grid!
      const sx = Math.round(((456 - mapB.x) / mapB.w) * bgImg.naturalWidth);
      const sy = Math.round(((500 - mapB.y) / mapB.h) * bgImg.naturalHeight);
      const sw = Math.round((120 / mapB.w) * bgImg.naturalWidth);
      const sh = Math.round((20 / mapB.h) * bgImg.naturalHeight);

      // Tile strictly on the exact 20px world plank grid (y = 320, 340, 360, ..., 500) with staggered horizontal plank joints!
      for (let wy = 320; wy < 510; wy += 20) {
        const rowIdx = (wy - 320) / 20;
        const shift = (rowIdx % 2) * 52;
        for (let wx = RX0 - 60; wx < RX0 + RW + 60; wx += 120) {
          octx.drawImage(bgImg, sx, sy, sw, sh, (wx + shift) - RX0, wy - RY0, 120, 20);
        }
      }

      // Feather alpha strictly to the base green oval rug mask (ZERO overdraw on bed frame x>=570,y<=434 or fern stool x>=654,y>=400!)
      const idata = octx.getImageData(0, 0, RW, RH);
      const d = idata.data;
      for (let py = 0; py < RH; py++) {
        const wy = RY0 + py;
        for (let px = 0; px < RW; px++) {
          const wx = RX0 + px;
          const idx = (py * RW + px) * 4;
          // Exclude bed frame/quilt (top-right) and potted fern stool (far right)
          if ((wx >= 570 && wy <= 434) || (wx >= 654 && wy >= 400)) {
            d[idx + 3] = 0;
            continue;
          }
          // Normalized distance inside base rug ellipse (cx=520, cy=418, rx=148, ry=84)
          const ex = (wx - 520) / 148;
          const ey = (wy - 418) / 84;
          const dist = Math.hypot(ex, ey);
          let alpha = 1;
          if (dist >= 1.04) {
            alpha = 0;
          } else if (dist > 0.95) {
            alpha = (1.04 - dist) / 0.09;
          }
          // Soft 3px feather along bed footboard edge so bed shadow blends naturally
          if (wx >= 566 && wx < 570 && wy <= 434) {
            alpha = Math.min(alpha, (570 - wx) / 4);
          }
          if (wy >= 434 && wy < 438 && wx >= 570) {
            alpha = Math.min(alpha, (wy - 433) / 4);
          }
          d[idx + 3] = Math.round(d[idx + 3] * Math.max(0, Math.min(1, alpha)));
        }
      }
      octx.putImageData(idata, 0, 0);
      rugRestoreCache[bgKey] = { canvas: oc, x: RX0, y: RY0 };
      return rugRestoreCache[bgKey];
    }

    // 1. Refined green oval rug: seamlessly erase original overlapping rug + place smaller artisan braided oval rug cleanly on open floor!
    function drawRefinedInteriorRug() {
      const bgKey = isPortraitView() ? 'map_interior_portrait' : 'map_interior';
      const bgImg = images[bgKey];
      const mapB = isPortraitView() ? PORTRAIT_BOUNDS.interior : { x: 0, y: 0, w: MAP_W, h: MAP_H };

      if (bgImg && imgOk(bgKey) && bgImg.naturalWidth > 0) {
        const patch = ensureRugFloorPatch(bgKey, bgImg, mapB);
        ctx.drawImage(patch.canvas, patch.x, patch.y);
      }

      // New smaller, grounded artisan woven oval rug centered cleanly on open floor (x=388..540, y=394..474 — 30px clear of bed, 138px clear of stool!)
      const rcx = 464, rcy = 434;
      ctx.save();
      // Soft two-step ambient floor shadow for grounded feel
      ctx.fillStyle = 'rgba(42, 24, 10, 0.12)';
      ctx.beginPath(); ctx.ellipse(rcx, rcy + 4, 80, 43, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(42, 24, 10, 0.14)';
      ctx.beginPath(); ctx.ellipse(rcx, rcy + 2, 77, 41, 0, 0, Math.PI * 2); ctx.fill();

      // Warm oatmeal-cream braided rim (muted to match oak floorboards organically)
      pxEll(rcx, rcy, 76, 40, '#dfd0b0', 2);
      pxEll(rcx, rcy, 72, 37, '#bfae8c', 2);
      // Soft concentric hand-woven sage oval body
      pxEll(rcx, rcy, 69, 35, '#68935d', 2);
      pxEll(rcx, rcy, 61, 30, '#7ba86e', 2);
      pxEll(rcx, rcy, 48, 24, '#6b9760', 2);
      pxEll(rcx, rcy, 35, 17, '#81ae74', 2);

      // Subtle horizontal woven warp threads for tactile pixel-fabric depth
      ctx.fillStyle = 'rgba(54, 84, 46, 0.14)';
      for (let wy = rcy - 26; wy <= rcy + 26; wy += 6) {
        const span = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((wy - rcy) / 34, 2))) * 62);
        if (span > 6) ctx.fillRect(rcx - span, wy, span * 2, 2);
      }
      // 8 dainty embroidered cream & blush tiny blossoms along the woven border
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.25;
        const fx = Math.round(rcx + Math.cos(a) * 58);
        const fy = Math.round(rcy + Math.sin(a) * 29);
        drawPixelRect(fx - 2, fy - 1, 5, 3, i % 2 === 0 ? '#f7ecd4' : '#f4c4cf');
        drawPixelRect(fx - 1, fy - 2, 3, 5, i % 2 === 0 ? '#f7ecd4' : '#f4c4cf');
        drawPixelRect(fx, fy, 1, 1, '#e8bd5d');
      }
      ctx.restore();
    }

    // 2. Proportionally-scaled, 3D-shaded, grouped indoor living props (Cat Corner group + Reading Cushions + Bedside group)
    function drawInteriorLivingProps() {
      // (a) CAT CORNER GROUP (clustered harmoniously beside the left cat tree: x=190..336, y=452..502)
      // (b1) Chunky 3D wood-framed cardboard cat scratcher lounge (x=192..236, y=468..496)
      ctx.fillStyle = 'rgba(38, 20, 8, 0.26)';
      ctx.beginPath(); ctx.ellipse(214, 495, 25, 6, 0, 0, Math.PI * 2); ctx.fill();
      // 3D front wood box face + top beveled lip
      drawPixelRect(192, 468, 44, 26, '#3e2210');
      drawPixelRect(194, 470, 40, 16, '#c99c5e'); // corrugated cardboard top surface
      for (let sy = 472; sy <= 484; sy += 3) drawPixelRect(195, sy, 38, 1, '#a6793e');
      // 3D vertical front wood rim giving solid height
      drawPixelRect(194, 486, 40, 6, '#945b2c');
      drawPixelRect(194, 486, 40, 2, '#ba7c46');
      drawPixelRect(211, 487, 6, 4, '#76ab69'); // cute little green paw badge on front

      // (b2) Raised 3D wooden dual cat-bowl feeder stand (x=244..288, y=472..498)
      ctx.fillStyle = 'rgba(38, 20, 8, 0.26)';
      ctx.beginPath(); ctx.ellipse(266, 497, 24, 5, 0, 0, Math.PI * 2); ctx.fill();
      // 4 sturdy little wooden stand legs
      drawPixelRect(246, 489, 5, 7, '#472611');
      drawPixelRect(281, 489, 5, 7, '#472611');
      drawPixelRect(247, 489, 3, 6, '#8c5328');
      drawPixelRect(282, 489, 3, 6, '#8c5328');
      // Raised oak tray top & beveled front thickness
      drawPixelRect(244, 471, 44, 20, '#3e2210');
      drawPixelRect(246, 473, 40, 12, '#c4864b');
      drawPixelRect(246, 485, 40, 4, '#8f5528');
      // Left ceramic food bowl (heaped with kibble!)
      pxEll(256, 479, 8, 5, '#f2e6cf', 2);
      pxEll(256, 478, 6, 4, '#8c5024', 2);
      drawPixelRect(253, 476, 3, 2, '#bf7b42');
      drawPixelRect(257, 477, 3, 2, '#bf7b42');
      // Right ceramic water bowl (glossy sky blue!)
      pxEll(276, 479, 8, 5, '#f2e6cf', 2);
      pxEll(276, 478, 6, 4, '#5eb4db', 2);
      drawPixelRect(273, 477, 4, 2, '#d8f6ff');

      // (b3) Plump 3D woven wicker cat-toy basket (x=294..338, y=456..498)
      ctx.fillStyle = 'rgba(38, 20, 8, 0.28)';
      ctx.beginPath(); ctx.ellipse(316, 495, 22, 7, 0, 0, Math.PI * 2); ctx.fill();
      // Angled feather teaser wand poking high out of basket
      ctx.strokeStyle = '#5e3514'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(321, 472); ctx.lineTo(340, 448); ctx.stroke();
      drawPixelRect(336, 444, 9, 7, '#f29eb6');
      drawPixelRect(339, 442, 6, 5, '#ffe0ea');
      drawPixelRect(334, 448, 5, 4, '#d97896');
      // Back rim of wicker basket
      pxEll(316, 471, 19, 8, '#5c3618', 2);
      pxEll(316, 471, 16, 6, '#3e2210', 2);
      // Plump oversized yarn balls & little mint catnip fish peeking over rim
      pxEll(307, 467, 8, 8, '#f0a2b8', 2);
      drawPixelRect(304, 465, 4, 2, '#ffd8e4');
      pxEll(323, 466, 8, 8, '#9ec989', 2);
      drawPixelRect(320, 464, 4, 2, '#d6f0c6');
      pxEll(315, 463, 7, 7, '#f5e0a2', 2);
      // 3D rounded wicker basket belly with highlight & woven cross-hatch
      drawPixelRect(297, 471, 38, 22, '#3e2210');
      drawPixelRect(299, 473, 34, 18, '#b5773f');
      drawPixelRect(299, 473, 34, 4, '#d99e62'); // sunlit upper rim
      drawPixelRect(299, 486, 34, 5, '#8c5526'); // lower belly shadow
      for (let bx = 305; bx <= 327; bx += 7) drawPixelRect(bx, 474, 2, 16, '#78461e');
      drawPixelRect(299, 480, 34, 2, '#78461e');

      // (c) COZY FLOOR READING CUSHIONS tucked neatly beside left curve of oval rug (x=344..406, y=456..494)
      // Larger cream cable-knit floor pouf (3D rounded wall + soft cast shadow)
      ctx.fillStyle = 'rgba(38, 20, 8, 0.24)';
      ctx.beginPath(); ctx.ellipse(364, 485, 21, 8, 0, 0, Math.PI * 2); ctx.fill();
      pxEll(364, 479, 19, 11, '#5e3c24', 2); // outline + bottom rim
      pxEll(364, 477, 18, 10, '#cbb490', 2); // 3D shaded side wall
      pxEll(364, 473, 17, 9, '#f0e2c6', 2);  // plush sunlit top
      drawPixelRect(362, 472, 4, 3, '#b89468'); // center tuft dimple
      // Slightly overlapping dusty-rose plush cushion
      ctx.fillStyle = 'rgba(38, 20, 8, 0.24)';
      ctx.beginPath(); ctx.ellipse(389, 491, 19, 8, 0, 0, Math.PI * 2); ctx.fill();
      pxEll(389, 485, 17, 10, '#633742', 2);
      pxEll(389, 483, 16, 9, '#c98899', 2);  // 3D side wall
      pxEll(389, 480, 15, 8, '#ebb2c1', 2);  // soft plush top
      drawPixelRect(387, 479, 4, 3, '#b86c82'); // center tuft

      // (d) BEDSIDE GROUP: Plush oversized cream-and-blush bunny slippers neatly placed beside bed footboard (x=576..628, y=448..478)
      [
        { x: 580, y: 452, rot: -0.08 },
        { x: 604, y: 455, rot: 0.10 }
      ].forEach(sl => {
        ctx.save();
        ctx.translate(sl.x + 8, sl.y + 11);
        ctx.rotate(sl.rot);
        // Ground contact shadow
        ctx.fillStyle = 'rgba(38, 20, 8, 0.28)';
        ctx.beginPath(); ctx.ellipse(1, 10, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
        // Thick cushioned sole & dark warm outline
        drawPixelRect(-8, -10, 16, 21, '#523424');
        drawPixelRect(-7, -9, 14, 19, '#dfd0b8'); // cushioned heel & sole rim
        drawPixelRect(-6, -8, 12, 16, '#faf0de'); // cozy cream insole
        // Fluffy 3D blush-pink front toe hood + cuff highlight
        drawPixelRect(-7, -9, 14, 10, '#e6a1b3');
        drawPixelRect(-6, -8, 12, 6, '#f7cad6');
        drawPixelRect(-6, -1, 12, 3, '#fff7eb');  // fluffy white sherpa cuff trim
        // Cute rounded bunny ears on toe
        drawPixelRect(-5, -13, 4, 5, '#523424');
        drawPixelRect(-4, -12, 2, 4, '#fff5e8');
        drawPixelRect(1, -13, 4, 5, '#523424');
        drawPixelRect(2, -12, 2, 4, '#fff5e8');
        ctx.restore();
      });
    }

    // 3. Interactive cream-linen & sage-trim curtains (matches green-plaid bedding!), cat peek easter egg, bed accent & window fairy lights
    function drawInteriorSoftAccents() {
      // (a) Wooden curtain rod + sliding cream-linen curtains with sage-green piping (curtainClosedAmt: 0=open .. 1=closed)
      const cAmt = curtainClosedAmt;
      const panelW = Math.round(18 + cAmt * 42); // 18px open -> 60px closed (meets cleanly at center x=201!)
      const topY = 92, cH = 90;
      // Subtle oak curtain rod above window
      drawPixelRect(137, topY - 4, 128, 4, '#543016');
      drawPixelRect(139, topY - 3, 124, 2, '#9c6434');
      drawPixelRect(135, topY - 5, 4, 6, '#754420');
      drawPixelRect(263, topY - 5, 4, 6, '#754420');

      // Cute cat peeking out from behind curtain edge occasionally!
      if (curtainCatPeek.active && currentMap === 'interior') {
        const peekSide = curtainCatPeek.side; // -1 = left curtain, 1 = right curtain
        const edgeX = peekSide < 0 ? (140 + panelW) : (262 - panelW);
        const px = peekSide < 0 ? (edgeX - 2) : (edgeX - 16);
        const py = 152 + Math.round(Math.sin(time * 4) * 1);
        const fur = curtainCatPeek.catIdx === 0 ? '#e39649' : (curtainCatPeek.catIdx === 1 ? '#b8b8ba' : '#a88462');
        const furLt = curtainCatPeek.catIdx === 0 ? '#f7ca88' : (curtainCatPeek.catIdx === 1 ? '#e2e2e4' : '#d6ba9a');
        // Little ears + round head peeking from behind the linen fold
        drawPixelRect(px + 1, py - 4, 5, 5, '#422814');
        drawPixelRect(px + 2, py - 3, 3, 3, fur);
        drawPixelRect(px + 12, py - 4, 5, 5, '#422814');
        drawPixelRect(px + 13, py - 3, 3, 3, fur);
        drawPixelRect(px, py, 18, 14, '#422814');
        drawPixelRect(px + 1, py + 1, 16, 12, fur);
        drawPixelRect(px + 3, py + 7, 12, 6, furLt);
        drawPixelRect(px + 4, py + 5, 3, 3, '#26180c'); // bright curious eyes
        drawPixelRect(px + 11, py + 5, 3, 3, '#26180c');
        drawPixelRect(px + 4, py + 5, 1, 1, '#ffffff');
        drawPixelRect(px + 11, py + 5, 1, 1, '#ffffff');
        drawPixelRect(px + 8, py + 8, 2, 2, '#f094a8'); // tiny pink nose
      }

      // Left linen curtain panel (x=140 .. 140+panelW)
      const drawCurtainPanel = (x0, w, isLeft) => {
        // Soft drop shadow on window frame
        ctx.fillStyle = 'rgba(42, 24, 10, 0.22)';
        ctx.fillRect(x0 + (isLeft ? 2 : -2), topY + 2, w, cH);
        // Main warm cream-linen drape
        drawPixelRect(x0, topY, w, cH, '#efe2c6');
        // Soft vertical pleated fabric folds
        for (let fx = x0 + 4; fx < x0 + w - 4; fx += 7) {
          drawPixelRect(fx, topY + 2, 2, cH - 4, '#dfd0b0');
          drawPixelRect(fx + 2, topY + 2, 2, cH - 4, '#faf3e2');
        }
        // Sage-green stitched inner edge trim (harmonizes with green-plaid bed & indoor greenery!)
        const trimX = isLeft ? (x0 + w - 4) : x0;
        drawPixelRect(trimX, topY, 4, cH, '#68935c');
        drawPixelRect(isLeft ? trimX - 1 : trimX + 4, topY + 2, 1, cH - 4, '#a6c496');
        // Bottom sage embroidered hem
        drawPixelRect(x0, topY + cH - 4, w, 4, '#68935c');
        // Top linen rod tabs
        for (let rx = x0 + 2; rx < x0 + w - 4; rx += 9) {
          drawPixelRect(rx, topY - 2, 3, 3, '#d6c3a0');
        }
        // Subtle sage tieback ribbon visible when open
        if (cAmt < 0.45) {
          const tieY = topY + 52;
          drawPixelRect(x0 - 1, tieY, w + 2, 4, '#5a8250');
          drawPixelRect(x0, tieY + 1, w, 2, '#8cb87e');
        }
      };
      drawCurtainPanel(140, panelW, true);
      drawCurtainPanel(262 - panelW, panelW, false);

      // (b) Subtle cream/blush knit throw accent & plush blush cushion on bed (rendered behind sleeping Chongbao!)
      drawPixelRect(634, 270, 26, 15, 'rgba(182, 128, 138, 0.85)');
      drawPixelRect(636, 272, 22, 11, '#f8cfd9');
      drawPixelRect(638, 273, 18, 4, '#fff0f4');
      drawPixelRect(645, 276, 4, 3, '#e890a4');
      drawPixelRect(596, 344, 110, 14, 'rgba(252, 242, 224, 0.78)');
      drawPixelRect(596, 346, 110, 3, 'rgba(244, 198, 210, 0.72)');
      drawPixelRect(596, 354, 110, 2, 'rgba(218, 196, 166, 0.70)');

      // (c) Window fairy string lights draped gracefully above window (synced with decor.lampOn!)
      drawPixelRect(WIN_LIGHT_X0 - 3, WIN_LIGHT_Y - 2, 4, 5, '#3d220f');
      drawPixelRect(WIN_LIGHT_X1 - 1, WIN_LIGHT_Y - 2, 4, 5, '#3d220f');
      for (let x = WIN_LIGHT_X0; x < WIN_LIGHT_X1; x += 3) drawPixelRect(x, winLightY(x), 3, 2, '#3d2816');
      for (let i = 0; i < WIN_LIGHT_N * 2; i++) {
        const x = WIN_LIGHT_X0 + 5 + (i + 0.5) * ((WIN_LIGHT_X1 - WIN_LIGHT_X0 - 10) / (WIN_LIGHT_N * 2));
        const y = winLightY(x);
        leafBlob(Math.round(x), Math.round(y + (i % 2 === 0 ? -2.5 : 2.5)), 2.8, 2.2, i % 3 === 0 ? PAL_OLIVE : PAL_DEEP);
      }
      for (let i = 0; i < WIN_LIGHT_N; i++) {
        const x = WIN_LIGHT_X0 + 10 + i * ((WIN_LIGHT_X1 - WIN_LIGHT_X0 - 20) / (WIN_LIGHT_N - 1));
        const y = winLightY(x);
        const tw = 0.5 + 0.5 * Math.sin(time * 3.0 + i * 1.45);
        drawPixelRect(x - 1, y + 1, 3, 2, '#3a2414');
        if (decor.lampOn) {
          drawPixelRect(x - 3, y + 3, 7, 7, 'rgba(255, 224, 128, 0.35)');
          drawPixelRect(x - 2, y + 3, 5, 6, i % 2 === 0 ? '#fff3b8' : (tw > 0.5 ? '#ffe382' : '#ffcf54'));
          drawPixelRect(x - 1, y + 4, 2, 2, '#ffffff');
        } else {
          drawPixelRect(x - 2, y + 3, 5, 6, '#4a3a2a');
          drawPixelRect(x - 1, y + 4, 3, 4, '#a69a82');
        }
      }
    }

    // 4. Hand-crafted Stardew Wooden Garden Doorway along bottom foreground wall ('🏡 去院子') — organic wood frame + light/foliage gradient!
    function drawInteriorYardDoor() {
      const port = isPortraitView();
      const dx = 507, dw = 108;
      const wallY = port ? 648 : 540;
      const doorH = port ? 64 : 58;
      const matY = wallY - 30;

      // Soft warm daylight / twilight spill radiating inward onto the oak floorboards
      ctx.save();
      const spill = ctx.createLinearGradient(0, wallY, 0, wallY - 78);
      if (dayTime === 'night') {
        spill.addColorStop(0, 'rgba(138, 178, 244, 0.24)');
        spill.addColorStop(1, 'rgba(138, 178, 244, 0)');
      } else if (dayTime === 'sunset') {
        spill.addColorStop(0, 'rgba(255, 182, 108, 0.34)');
        spill.addColorStop(1, 'rgba(255, 182, 108, 0)');
      } else {
        spill.addColorStop(0, 'rgba(255, 244, 192, 0.38)');
        spill.addColorStop(0.55, 'rgba(255, 238, 176, 0.14)');
        spill.addColorStop(1, 'rgba(255, 238, 176, 0)');
      }
      ctx.fillStyle = spill;
      ctx.beginPath();
      ctx.moveTo(dx + 8, wallY);
      ctx.lineTo(dx + dw - 8, wallY);
      ctx.lineTo(dx + dw + 18, wallY - 78);
      ctx.lineTo(dx - 18, wallY - 78);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Grounded warm coir-woven welcome mat right inside doorway
      ctx.fillStyle = 'rgba(38, 20, 8, 0.26)';
      ctx.fillRect(dx + 12, matY + 3, 84, 24);
      drawPixelRect(dx + 12, matY, 84, 25, '#4a2912');
      drawPixelRect(dx + 15, matY + 3, 78, 19, '#a8743e');
      drawPixelRect(dx + 19, matY + 6, 70, 13, '#c79358');
      for (let my = matY + 7; my <= matY + 17; my += 3) {
        drawPixelRect(dx + 20, my, 68, 1, 'rgba(116, 70, 30, 0.28)');
      }
      // Subtle muted sage clover weave motif in center of mat
      drawPixelRect(dx + 49, matY + 9, 4, 3, '#4c7d46');
      drawPixelRect(dx + 55, matY + 9, 4, 3, '#4c7d46');
      drawPixelRect(dx + 49, matY + 13, 4, 3, '#4c7d46');
      drawPixelRect(dx + 55, matY + 13, 4, 3, '#4c7d46');

      // Carved oak wooden doorway casing matching the cabin's timber palette
      drawPixelRect(dx - 4, wallY - 2, dw + 8, doorH + 4, '#361c0c');
      // Thick left & right carved timber jambs with bevel & iron pegs
      drawPixelRect(dx - 2, wallY, 11, doorH, '#784620');
      drawPixelRect(dx, wallY, 6, doorH, '#a66a38');
      drawPixelRect(dx + 1, wallY, 2, doorH, '#cc8f54');
      drawPixelRect(dx + dw - 9, wallY, 11, doorH, '#784620');
      drawPixelRect(dx + dw - 6, wallY, 6, doorH, '#a66a38');
      drawPixelRect(dx + dw - 5, wallY, 2, doorH, '#cc8f54');
      // Subtle top wooden header lintel & iron corner nails
      drawPixelRect(dx - 2, wallY - 1, dw + 4, 5, '#8c5328');
      drawPixelRect(dx, wallY, dw, 2, '#c2844c');
      drawPixelRect(dx + 2, wallY + 6, 2, 2, '#3a2010');
      drawPixelRect(dx + dw - 4, wallY + 6, 2, 2, '#3a2010');

      // Interior of doorway opening: layered natural garden depth + sunlit atmospheric gradient (NO flat neon green block!)
      const ix = dx + 9, iw = dw - 18, iy = wallY + 4, ih = doorH - 4;
      ctx.save();
      ctx.beginPath();
      ctx.rect(ix, iy, iw, ih);
      ctx.clip();

      // Warm weathered timber threshold step at top of opening
      drawPixelRect(ix, iy, iw, 7, '#6e3f1c');
      drawPixelRect(ix, iy + 1, iw, 4, '#9c6232');
      drawPixelRect(ix, iy + 6, iw, 2, 'rgba(34, 18, 8, 0.45)');

      // Atmospheric garden gradient peeking beyond threshold
      const gGrad = ctx.createLinearGradient(0, iy + 7, 0, iy + ih);
      if (dayTime === 'night') {
        gGrad.addColorStop(0, '#2a4240');
        gGrad.addColorStop(0.45, '#1d362c');
        gGrad.addColorStop(1, '#13241e');
      } else if (dayTime === 'sunset') {
        gGrad.addColorStop(0, '#d8a868');
        gGrad.addColorStop(0.42, '#7d8a46');
        gGrad.addColorStop(1, '#4c6632');
      } else {
        gGrad.addColorStop(0, '#d6de96'); // warm sunlit garden air right outside door
        gGrad.addColorStop(0.38, '#7ea856'); // soft Stardew meadow sage-green
        gGrad.addColorStop(1, '#4d7838'); // deeper garden foliage shade
      }
      ctx.fillStyle = gGrad;
      ctx.fillRect(ix, iy + 7, iw, ih - 7);

      // Sunlit flagstone garden stepping path leading out from the door
      const stoneA = dayTime === 'night' ? '#4a4d48' : (dayTime === 'sunset' ? '#c29968' : '#cfb07a');
      const stoneB = dayTime === 'night' ? '#5c615a' : (dayTime === 'sunset' ? '#d9b280' : '#e4c892');
      pxEll(ix + iw * 0.5, iy + 22, 22, 8, stoneA, 2);
      pxEll(ix + iw * 0.5, iy + 21, 18, 6, stoneB, 2);
      pxEll(ix + iw * 0.5 - 3, iy + 40, 18, 7, stoneA, 2);
      pxEll(ix + iw * 0.5 - 3, iy + 39, 14, 5, stoneB, 2);

      // Soft layered olive-green shrub leaves framing both door jamb edges
      const leafDark = dayTime === 'night' ? '#172e24' : '#3d632c';
      const leafMid  = dayTime === 'night' ? '#234535' : '#5e8c40';
      const leafLt   = dayTime === 'night' ? '#325e48' : '#8ab55c';
      pxEll(ix + 6, iy + 18, 12, 9, leafDark, 2);
      pxEll(ix + 4, iy + 16, 9, 6, leafMid, 2);
      pxEll(ix + iw - 6, iy + 20, 12, 9, leafDark, 2);
      pxEll(ix + iw - 4, iy + 18, 9, 6, leafMid, 2);
      pxEll(ix + 10, iy + 44, 14, 10, leafDark, 2);
      pxEll(ix + 8, iy + 42, 10, 7, leafLt, 2);
      pxEll(ix + iw - 10, iy + 44, 14, 10, leafDark, 2);
      pxEll(ix + iw - 8, iy + 42, 10, 7, leafLt, 2);

      // Subtle soft sunlit glow wash over upper doorway opening
      if (dayTime === 'day') {
        const bloom = ctx.createLinearGradient(0, iy + 7, 0, iy + 32);
        bloom.addColorStop(0, 'rgba(255, 250, 210, 0.42)');
        bloom.addColorStop(1, 'rgba(255, 250, 210, 0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(ix, iy + 7, iw, 26);
      } else if (dayTime === 'night') {
        const tw = 0.5 + 0.5 * Math.sin(time * 2.8);
        drawPixelRect(ix + iw - 22, iy + 26, 3, 3, `rgba(255, 242, 148, ${tw.toFixed(2)})`);
      }
      // Subtle inner side-jamb shadows for real 3D recessed opening feel
      drawPixelRect(ix, iy, 4, ih, 'rgba(32, 18, 8, 0.28)');
      drawPixelRect(ix + iw - 4, iy, 4, ih, 'rgba(32, 18, 8, 0.28)');
      ctx.restore();
    }

    // 5. Substantial 3D Stardew Wooden Cat Tree / Condo on left cozy corner (x=99..177, baseY=486; plush top perch y=416 scaled 1:1 for cats!)
    function drawInteriorCatTree() {
      const cx = 138, by = 486;
      // Generous soft floor cast shadow
      ctx.fillStyle = 'rgba(38, 20, 8, 0.26)';
      ctx.beginPath(); ctx.ellipse(cx + 2, by + 3, 42, 10, 0, 0, Math.PI * 2); ctx.fill();

      // Heavy beveled 3D oak base plinth (78x14)
      drawPixelRect(cx - 39, by - 11, 78, 13, '#3b200e');
      drawPixelRect(cx - 37, by - 10, 74, 6, '#bd8046'); // sunlit top face
      drawPixelRect(cx - 37, by - 10, 74, 2, '#d99f62'); // top edge highlight
      drawPixelRect(cx - 37, by - 4, 74, 5, '#8c5226');  // shaded front thickness

      // Lower cozy wooden cat condo house on left half (42x38 with 3D side shading & roof trim)
      drawPixelRect(cx - 34, by - 48, 42, 39, '#3b200e');
      drawPixelRect(cx - 32, by - 46, 38, 35, '#b5763e'); // front oak wall
      drawPixelRect(cx - 32, by - 46, 38, 4, '#d49a5d');  // top roof edge
      drawPixelRect(cx - 32, by - 17, 38, 6, '#965c2c');  // lower shade
      // Cozy arched condo doorway with dark interior & plush sage pillow peeking out
      drawPixelRect(cx - 22, by - 36, 18, 24, '#2d170a');
      drawPixelRect(cx - 20, by - 38, 14, 3, '#2d170a');
      drawPixelRect(cx - 20, by - 16, 14, 5, '#7eab72');  // plush green cushion inside cubby
      drawPixelRect(cx - 19, by - 16, 12, 2, '#a8d49c');
      // Subtle wood-plank horizontal lines on condo front
      drawPixelRect(cx - 32, by - 32, 10, 1, '#8c5328');
      drawPixelRect(cx - 4, by - 32, 10, 1, '#8c5328');

      // Right sisal scratching post rising to mid stepping perch
      drawPixelRect(cx + 14, by - 44, 15, 35, '#422410');
      drawPixelRect(cx + 16, by - 43, 11, 33, '#d6b072');
      for (let py = by - 40; py < by - 12; py += 4) {
        drawPixelRect(cx + 16, py, 11, 2, '#b0864a');
        drawPixelRect(cx + 17, py - 1, 4, 1, '#ebcf96');
      }
      // Mid-level cozy stepping perch on right (34x10)
      drawPixelRect(cx + 6, by - 51, 32, 10, '#3b200e');
      drawPixelRect(cx + 8, by - 49, 28, 4, '#e8d9ba');
      drawPixelRect(cx + 8, by - 45, 28, 3, '#965c2c');

      // Tall central sisal scratching pillar rising from condo roof to top hammock bed
      drawPixelRect(cx - 10, by - 73, 18, 27, '#422410');
      drawPixelRect(cx - 8, by - 72, 14, 25, '#d9b476');
      for (let py = by - 69; py < by - 48; py += 4) {
        drawPixelRect(cx - 8, py, 14, 2, '#b3884c');
        drawPixelRect(cx - 7, py - 1, 5, 1, '#f0d49c');
      }

      // Generous plush quilted top cat bed / perch (64x18 at y=406..424 — 1:1 cat scale so cats lounge right inside!)
      drawPixelRect(cx - 32, by - 82, 64, 17, '#3b200e');
      drawPixelRect(cx - 30, by - 80, 60, 10, '#efe1c4'); // plush outer padded bolster rim
      drawPixelRect(cx - 28, by - 79, 56, 5, '#fcf4e3');  // soft sunlit highlight on bolster
      drawPixelRect(cx - 24, by - 76, 48, 5, '#8bb57e');  // cozy sunken sage inner cushion
      drawPixelRect(cx - 30, by - 70, 60, 4, '#9c6232');  // wooden base tray under bed

      // Cute swaying blush-pink yarn pom-pom dangling beneath top perch
      const sw = Math.round(Math.sin(time * 2.2) * 2);
      drawPixelRect(cx + 20, by - 66, 2, 11, '#7a5230');
      drawPixelRect(cx + 17 + sw, by - 56, 8, 8, '#6e3645');
      drawPixelRect(cx + 18 + sw, by - 55, 6, 6, '#e68aa2');
      drawPixelRect(cx + 19 + sw, by - 54, 3, 3, '#ffd6e2');
    }

    // 6. Cozy Wooden Archway Partition to Small Kitchen ('🍳 去厨房', x=346..454 centered symmetrically between 上阳台 & 去院子!)
    function drawInteriorKitchenDoor() {
      const port = isPortraitView();
      const dx = 346, dw = 108;
      const wallY = port ? 648 : 540;
      const doorH = port ? 64 : 58;
      const matY = wallY - 26;

      // Soft warm amber kitchen glow spilling inward onto oak floorboards
      ctx.save();
      const spill = ctx.createLinearGradient(0, wallY, 0, wallY - 62);
      spill.addColorStop(0, dayTime === 'night' ? 'rgba(255, 214, 134, 0.34)' : 'rgba(255, 228, 168, 0.24)');
      spill.addColorStop(1, 'rgba(255, 220, 150, 0)');
      ctx.fillStyle = spill;
      ctx.beginPath();
      ctx.moveTo(dx + 10, wallY);
      ctx.lineTo(dx + dw - 10, wallY);
      ctx.lineTo(dx + dw + 10, wallY - 62);
      ctx.lineTo(dx - 10, wallY - 62);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Small grounded sage-and-cream woven kitchen runner mat right inside the archway
      ctx.fillStyle = 'rgba(38, 20, 8, 0.20)';
      ctx.fillRect(dx + 16, matY + 3, 76, 21);
      drawPixelRect(dx + 16, matY, 76, 22, '#5c3c22');
      drawPixelRect(dx + 19, matY + 3, 70, 16, '#d9c49c');
      drawPixelRect(dx + 22, matY + 6, 64, 3, '#729964');
      drawPixelRect(dx + 22, matY + 13, 64, 3, '#729964');

      // Carved wooden arched partition casing matching the cabin's oak timber
      drawPixelRect(dx - 4, wallY - 2, dw + 8, doorH + 4, '#361c0c');
      drawPixelRect(dx - 2, wallY, 11, doorH, '#784620');
      drawPixelRect(dx, wallY, 6, doorH, '#a66a38');
      drawPixelRect(dx + 1, wallY, 2, doorH, '#cc8f54');
      drawPixelRect(dx + dw - 9, wallY, 11, doorH, '#784620');
      drawPixelRect(dx + dw - 6, wallY, 6, doorH, '#a66a38');
      drawPixelRect(dx + dw - 5, wallY, 2, doorH, '#cc8f54');
      // Arched top wooden beam with curved spandrel corners
      drawPixelRect(dx - 2, wallY - 1, dw + 4, 6, '#8c5328');
      drawPixelRect(dx, wallY, dw, 2, '#c98c52');

      const ix = dx + 9, iw = dw - 18, iy = wallY + 5, ih = doorH - 5;
      ctx.save();
      ctx.beginPath();
      ctx.rect(ix, iy, iw, ih);
      ctx.clip();

      // v33 Warm honey-oak wooden kitchen floorboards peeking beyond archway (matches bedroom & new kitchen!)
      const kGrad = ctx.createLinearGradient(0, iy, 0, iy + ih);
      kGrad.addColorStop(0, dayTime === 'night' ? '#5c3c22' : '#c98e52');
      kGrad.addColorStop(1, dayTime === 'night' ? '#402816' : '#a86e39');
      ctx.fillStyle = kGrad;
      ctx.fillRect(ix, iy, iw, ih);
      for (let py = iy + 11; py < iy + ih; py += 11) {
        ctx.fillStyle = dayTime === 'night' ? 'rgba(32, 16, 8, 0.45)' : 'rgba(92, 52, 22, 0.36)';
        ctx.fillRect(ix, py, iw, 2);
        ctx.fillStyle = dayTime === 'night' ? 'rgba(255, 214, 152, 0.08)' : 'rgba(248, 214, 158, 0.24)';
        ctx.fillRect(ix, py + 2, iw, 1);
      }
      // Curved wooden arch spandrels in upper corners + cozy cream-linen cafe valance curtain (noren style!)
      drawPixelRect(ix, iy, 12, 8, '#784620');
      drawPixelRect(ix + iw - 12, iy, 12, 8, '#784620');
      drawPixelRect(ix, iy, iw, 4, '#593318');
      // Cream & sage half-curtain valance draped across top of archway
      drawPixelRect(ix + 2, iy + 3, iw - 4, 9, '#efe2c6');
      drawPixelRect(ix + 2, iy + 10, iw - 4, 2, '#68935c');
      drawPixelRect(ix + Math.floor(iw * 0.5) - 1, iy + 5, 2, 7, '#784620'); // cute center split!
      // Soft side-jamb recessed shadow
      drawPixelRect(ix, iy, 4, ih, 'rgba(32, 18, 8, 0.25)');
      drawPixelRect(ix + iw - 4, iy, 4, ih, 'rgba(32, 18, 8, 0.25)');
      ctx.restore();
    }

    // Subtle small wooden standing keepsake frame perched naturally on right edge of bookshelf (x=384..408, y=118..146)
    function drawShelfPhotoFrame() {
      const fx = 384, fy = 119, fw = 24, fh = 27;
      // Soft contact shadow on bookshelf plank
      ctx.fillStyle = 'rgba(38, 20, 8, 0.28)';
      ctx.fillRect(fx - 1, fy + fh - 1, fw + 3, 3);
      // Warm carved oak outer frame (blends organically with cabin wood!)
      drawPixelRect(fx, fy, fw, fh, '#422310');
      drawPixelRect(fx + 1, fy + 1, fw - 2, fh - 2, '#995e30');
      drawPixelRect(fx + 2, fy + 1, fw - 4, 2, '#c98b52'); // top edge light
      // Cream inner paper mat
      drawPixelRect(fx + 4, fy + 4, fw - 8, fh - 8, '#f2e8d2');
      // Soft blurred abstract miniature tones inside (unrecognizable at a glance!)
      drawPixelRect(fx + 6, fy + 6, fw - 12, 7, '#a8c49a');   // soft muted green treetop hint
      drawPixelRect(fx + 6, fy + 13, fw - 12, 8, '#c2ad90');  // soft warm tone
      drawPixelRect(fx + 8, fy + 11, 4, 5, '#594235');        // tiny blurry silhouette 1
      drawPixelRect(fx + 13, fy + 10, 4, 6, '#6e4e39');       // tiny blurry silhouette 2

      // Gentle breathing golden shimmer ONLY when glowing (triggered, ritual ready at night, or already unlocked)
      const isLit = frameGlowTimer > 0 || decor.memUnlocked || (dayTime === 'night' && decor.lampOn && frameRitualReady);
      if (isLit) {
        const pulse = frameGlowTimer > 0 ? 1.0 : (0.45 + 0.55 * Math.sin(time * 2.8));
        ctx.strokeStyle = `rgba(255, 232, 146, ${(0.55 * pulse).toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(fx - 1, fy - 1, fw + 2, fh + 2);
        // Tiny twinkling corner star speck
        const sp = 0.4 + 0.6 * Math.abs(Math.sin(time * 3.6));
        drawPixelRect(fx + fw - 3, fy - 2, 3, 3, `rgba(255, 246, 186, ${(sp * pulse).toFixed(2)})`);
      }
    }

    function drawInteriorDecorBack() {
      drawRefinedInteriorRug();
      drawInteriorLivingProps();
      drawInteriorKitchenDoor();
      drawInteriorYardDoor();
      drawInteriorSoftAccents();
      drawSillPlants();
      drawPothos();
      drawShelfPhotoFrame();
      drawStringLights();
      drawTerrarium();
    }

    function drawDecorGlow() {
      if (currentMap !== 'interior') return;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      // 0. Subtle warm golden keepsake halo around bookshelf photo frame when unlocked / ritual ready / triggered
      const frameActive = frameGlowTimer > 0 || decor.memUnlocked || (dayTime === 'night' && decor.lampOn && frameRitualReady);
      if (frameActive) {
        const fp = frameGlowTimer > 0
          ? Math.min(1, 0.55 + frameGlowTimer * 0.25)
          : ((dayTime === 'night' ? 0.52 : 0.28) * (0.72 + 0.28 * Math.sin(time * 2.6)));
        const fr = frameGlowTimer > 0 ? 46 : 30;
        const fgr = ctx.createRadialGradient(396, 132, 2, 396, 132, fr);
        fgr.addColorStop(0, `rgba(255, 238, 166, ${(0.62 * fp).toFixed(2)})`);
        fgr.addColorStop(0.55, `rgba(255, 212, 118, ${(0.24 * fp).toFixed(2)})`);
        fgr.addColorStop(1, 'rgba(255, 196, 90, 0)');
        ctx.fillStyle = fgr;
        ctx.beginPath(); ctx.arc(396, 132, fr, 0, Math.PI * 2); ctx.fill();
      }
      // 1. Cozy bedside table lamp warm halo (visible gently in daytime, glowing warmly in sunset/night!)
      const lampK = dayTime === 'night' ? 1.0 : (dayTime === 'sunset' ? 0.72 : 0.30);
      const lampR = dayTime === 'night' ? 132 : (dayTime === 'sunset' ? 112 : 76);
      const lgr = ctx.createRadialGradient(518, 232, 6, 518, 232, lampR);
      lgr.addColorStop(0, `rgba(255, 228, 146, ${0.58 * lampK})`);
      lgr.addColorStop(0.5, `rgba(255, 198, 102, ${0.24 * lampK})`);
      lgr.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.fillStyle = lgr;
      ctx.beginPath(); ctx.arc(518, 232, lampR, 0, Math.PI * 2); ctx.fill();

      if (!decor.lampOn) { ctx.restore(); return; }
      const k = dayTime === 'night' ? 1 : (dayTime === 'sunset' ? 0.65 : 0.24);
      // 2. Broad warm cabin glow around bed-head & upper room
      let gr = ctx.createRadialGradient(649, 224, 12, 649, 224, dayTime === 'night' ? 210 : 155);
      gr.addColorStop(0, `rgba(255, 212, 128, ${0.46 * k})`);
      gr.addColorStop(0.55, `rgba(255, 192, 96, ${0.20 * k})`);
      gr.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.fillStyle = gr;
      ctx.fillRect(420, 40, 380, 380);
      // 3. Individual headboard fairy-bulb halos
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
      // 4. Matching window fairy-bulb halos
      for (let i = 0; i < WIN_LIGHT_N; i++) {
        const x = WIN_LIGHT_X0 + 10 + i * ((WIN_LIGHT_X1 - WIN_LIGHT_X0 - 20) / (WIN_LIGHT_N - 1));
        const y = winLightY(x) + 6;
        const tw = 0.86 + 0.14 * Math.sin(time * 3.0 + i * 1.45);
        const r = (14 + 14 * k) * tw;
        gr = ctx.createRadialGradient(x, y, 1, x, y, r);
        gr.addColorStop(0, `rgba(255, 236, 158, ${0.34 + 0.52 * k})`);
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
        triggerGrowthPop('farm_' + id, c.x, c.y, palette);
        decorSchedule(0.68, () => {
          spawnPetals(c.x, c.y - 8, 14, palette);
        });
      } else {
        growthPops['farm_' + id] = 0.55;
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

    // --- 2. Flowerbeds (花坛 x3 along house wall / fence edges; 3 vivid bloom stages + growth pop animation!) ---
    function drawSingleFlowerbed(id, rect, flowerColors) {
      const stg = farmBedStage(id);
      const sw = farmBedSway[id] > 0 ? Math.sin(time * 18) * farmBedSway[id] * 2.2 : Math.sin(time * 1.6 + rect.x * 0.05) * 0.5;
      const x = rect.x, y = rect.y, w = rect.w, h = rect.h;
      const pop = growthPops['farm_' + id] || 0;
      const popScale = pop > 0 ? (1 + Math.sin(pop * Math.PI) * 0.16) : 1;
      ctx.save();
      if (pop > 0) {
        const cx = x + w * 0.5, cy = y + h * 0.7;
        ctx.translate(cx, cy);
        ctx.scale(popScale, popScale);
        ctx.translate(-cx, -cy);
      }
      // Timber/stone border & dark soil
      drawPixelRect(x - 2, y + 6, w + 4, h - 4, '#452814');
      drawPixelRect(x, y + 8, w, h - 8, '#87552d');
      drawPixelRect(x + 2, y + 10, w - 4, h - 12, '#54351c');
      // Rich green foliage cushion (grows visibly fuller with stage!)
      const leafCount = stg === 3 ? Math.floor(w / 6) : (stg === 2 ? Math.floor(w / 8) : Math.floor(w / 11));
      for (let i = 0; i < leafCount; i++) {
        const fx = x + 6 + (i / Math.max(1, leafCount - 1)) * (w - 12);
        const fy = y + (stg === 3 ? 10 : 12) + (i % 2) * 3;
        leafBlob(fx + sw * 0.4, fy, stg === 3 ? 7.2 : (stg === 2 ? 6.0 : 5.0), stg === 3 ? 5.0 : 3.9, i % 2 ? PAL_OLIVE : PAL_DEEP);
      }
      // Blossoms — count, height & lushness scale dramatically across stages 1 -> 2 -> 3
      const bloomCount = stg === 3 ? Math.max(10, Math.floor(w / 6)) : (stg === 2 ? Math.max(6, Math.floor(w / 9)) : 3);
      for (let i = 0; i < bloomCount; i++) {
        const frac = bloomCount === 1 ? 0.5 : i / (bloomCount - 1);
        const bx = Math.round(x + 5 + frac * (w - 10) + sw);
        const rowOff = (i % 3) * 3;
        const by = Math.round(y + (stg === 3 ? 1 : (stg === 2 ? 5 : 8)) + rowOff);
        const col = flowerColors[i % flowerColors.length];
        drawPixelRect(bx, by + 3, 2, stg === 3 ? 8 : 6, '#3c6e26');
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
      // Stage 3 gentle sunlit bloom sparkle + growth pop aura!
      if (stg === 3 && Math.floor(time * 2.5 + rect.x) % 2 === 0) {
        const sx = Math.round(x + 10 + ((Math.floor(time * 1.4) * 19) % Math.max(10, w - 20)));
        const sy = Math.round(y + 1 + Math.sin(time * 4 + rect.x) * 2);
        drawPixelRect(sx - 2, sy, 5, 1, '#fff8b8');
        drawPixelRect(sx, sy - 2, 1, 5, '#fff8b8');
      }
      if (pop > 0.1) {
        ctx.strokeStyle = `rgba(255, 238, 138, ${(pop * 0.75).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x + w * 0.5, y + h * 0.5, (w * 0.55) * (1.2 - pop * 0.35), (h * 0.55) * (1.2 - pop * 0.35), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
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

      // Seated Chongbao swaying right on the swing — with Rui pushing lovingly from behind in sync!
      if (swingState.sitting) {
        const outfitId = (st && st.outfit) || 'butler';
        const mood = (st && st.mood) || 'happy';

        // Rui standing right behind-left of the swing pushing in sync with swingState.phase!
        const ruiSp = images['rui_' + outfitId] || images.rui_default || images.rui_butler;
        if (ruiSp && ruiSp.complete && ruiSp.naturalWidth) {
          const pushAmt = Math.max(0, -Math.sin(swingState.phase)); // strongest push as swing swings back toward Rui
          const rx = Math.round(cx - 46 + pushAmt * 9);
          const ry = Math.round(baseY + 2);
          const rTargetH = 88;
          const rsc = rTargetH / ruiSp.naturalHeight;
          const rdw = Math.round(ruiSp.naturalWidth * rsc);
          const rdh = Math.round(rTargetH);
          ctx.fillStyle = 'rgba(26, 38, 22, 0.28)';
          ctx.beginPath(); ctx.ellipse(rx, ry - 1, rdw * 0.34, 5.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.save();
          ctx.translate(rx, Math.round(ry - pushAmt * 2));
          ctx.rotate(pushAmt * 0.14);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(ruiSp, Math.round(-rdw / 2), Math.round(-rdh), rdw, rdh);
          ctx.restore();
          // Tiny push-hand swoosh arc when giving a push
          if (pushAmt > 0.65) {
            ctx.strokeStyle = 'rgba(255, 240, 186, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(rx + 24, ry - 40, 8, -0.7, 0.7);
            ctx.stroke();
          }
          drawRuiTag(rx, ry + 3);
        }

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
      drawTeleportPortal(216, 540, false);
    }

    function drawFarmDecorGlow() {
      if (currentMap !== 'farm') return;
      // Portal soft emerald glow (visible day & enhanced at night!)
      drawTeleportPortalGlow(216, 540);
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

    // ==================== v20 INDEPENDENT 2F BALCONY & SMOOTH DOOR / PORTAL TRANSITION ====================
    const fadeState = { phase: 'idle', alpha: 0, mode: 'dark', onMidpoint: null };
    function startDoorFade(onMidpoint, mode) {
      if (fadeState.phase === 'out') return;
      fadeState.phase = 'out';
      fadeState.mode = mode === 'portal' ? 'portal' : 'dark';
      fadeState.onMidpoint = onMidpoint;
    }
    function updateFade(dt) {
      if (fadeState.phase === 'out') {
        const dur = fadeState.mode === 'portal' ? 0.22 : 0.16;
        fadeState.alpha = Math.min(1, fadeState.alpha + dt / dur);
        if (fadeState.alpha >= 1) {
          const fn = fadeState.onMidpoint;
          fadeState.onMidpoint = null;
          fadeState.phase = 'in';
          if (fn) fn();
        }
      } else if (fadeState.phase === 'in') {
        const dur = fadeState.mode === 'portal' ? 0.30 : 0.22;
        fadeState.alpha = Math.max(0, fadeState.alpha - dt / dur);
        if (fadeState.alpha <= 0) {
          fadeState.alpha = 0;
          fadeState.phase = 'idle';
          fadeState.mode = 'dark';
        }
      }
    }
    function drawFadeOverlay(visL, visT, visR, visB) {
      if (fadeState.alpha <= 0.005) return;
      ctx.save();
      if (fadeState.mode === 'portal') {
        const a = fadeState.alpha;
        const cx = (visL + visR) * 0.5;
        const cy = (visT + visB) * 0.5;
        const rad = Math.max(visR - visL, visB - visT) * (0.65 + 0.35 * a);
        const gr = ctx.createRadialGradient(cx, cy, 12, cx, cy, rad);
        gr.addColorStop(0, `rgba(240, 255, 246, ${Math.min(1, a * 1.05).toFixed(3)})`);
        gr.addColorStop(0.55, `rgba(116, 238, 178, ${(a * 0.92).toFixed(3)})`);
        gr.addColorStop(1, `rgba(26, 98, 72, ${(a * 0.88).toFixed(3)})`);
        ctx.fillStyle = gr;
      } else {
        ctx.fillStyle = `rgba(34, 21, 12, ${fadeState.alpha.toFixed(3)})`;
      }
      ctx.fillRect(visL - 20, visT - 20, (visR - visL) + 40, (visB - visT) + 40);
      ctx.restore();
    }

    function drawDoorSign(cx, y, label, accent) {
      const bob = Math.round(Math.sin(time * 2.8) * 1.4);
      ctx.font = 'bold 11px sans-serif';
      const tw = ctx.measureText(label).width;
      const w = Math.max(78, Math.ceil(tw) + 18), h = 22;
      const sx = Math.round(cx - w / 2), sy = Math.round(y - h / 2 + bob);
      drawPixelRect(sx - 2, sy - 2, w + 4, h + 4, accent === 'portal' ? '#174d3b' : '#3b200e');
      drawPixelRect(sx, sy, w, h, accent === 'portal' ? '#4dc48f' : '#c98e4c');
      drawPixelRect(sx + 2, sy + 2, w - 4, h - 4, accent === 'portal' ? '#ecfff5' : '#fff6df');
      ctx.fillStyle = accent === 'portal' ? '#134735' : '#4a2912';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, Math.round(cx), sy + h / 2 + 0.5);
    }

    const balconyBoxSway = { box_left: 0, box_right: 0 };
    const balconySeat = { kind: null, phase: 0, amp: 0, steamTimer: 0 }; // kind: null | 'chair' | 'tea'
    let telescopeGlint = 0;
    let pendingBalcony = null; // { kind: 'chair'|'tea'|'water_box'|'telescope', id, t }
    let balconyStaticCanvas = null;
    let balconyStaticKey = '';

    function balconyBoxStage(id) {
      const n = decor.balconyWater[id] || 0;
      return n >= BALCONY_BOX_STAGE_AT[1] ? 3 : (n >= BALCONY_BOX_STAGE_AT[0] ? 2 : 1);
    }

    function hitBalconyDecor(pt) {
      if (currentMap !== 'balcony') return null;
      if (hitRect(pt, HOTSPOTS.balconyChair)) return { kind: 'balcony_chair', rx: 192, ry: 404 };
      if (hitRect(pt, HOTSPOTS.balconyTea)) return { kind: 'balcony_tea', rx: 394, ry: 424 };
      if (hitRect(pt, HOTSPOTS.balconyTelescope)) return { kind: 'balcony_telescope', rx: 592, ry: 362 };
      if (hitRect(pt, HOTSPOTS.balconyAquarium)) return { kind: 'balcony_aquarium', rx: 589, ry: 478 };
      for (let i = 0; i < BALCONY_BOX_IDS.length; i++) {
        const id = BALCONY_BOX_IDS[i];
        if (hitRect(pt, HOTSPOTS[BALCONY_BOX_HOTSPOT_KEY[id]])) {
          const c = BALCONY_BOX_CENTER[id];
          return { kind: 'balcony_box', id, rx: c.x, ry: c.y };
        }
      }
      if (hitRect(pt, HOTSPOTS.balconyLights)) return { kind: 'balcony_lamp', rx: pt.mapX, ry: 274 };
      return null;
    }

    function exitBalconySeat(silent) {
      const wasSeated = !!balconySeat.kind;
      const prevKind = balconySeat.kind;
      balconySeat.kind = null;
      balconySeat.amp = 0;
      balconySeat.steamTimer = 0;
      if (pendingBalcony && (pendingBalcony.kind === 'chair' || pendingBalcony.kind === 'tea')) {
        pendingBalcony = null;
      }
      if (wasSeated) {
        if (currentMap === 'balcony') {
          if (prevKind === 'chair' && Math.hypot(actor.x - 192, actor.y - 432) < 42) {
            actor.x = 242; actor.y = 460;
          } else if (prevKind === 'tea' && Math.hypot(actor.x - 354, actor.y - 444) < 42) {
            actor.x = 342; actor.y = 482;
          }
        }
        actor.reactType = null;
        actor.reactTimer = 0;
        callbacks.onLeaveBalconySeat(!!silent, prevKind);
      }
    }

    function performBalconyWater(id) {
      const c = BALCONY_BOX_CENTER[id];
      if (!c) return;
      const before = balconyBoxStage(id);
      decor.balconyWater[id] = (decor.balconyWater[id] || 0) + 1;
      const after = balconyBoxStage(id);
      balconyBoxSway[id] = 1.0;
      actor.facing = c.x >= actor.x ? 1 : -1;
      const palette = id === 'box_left'
        ? ['#ff9ec4', '#ffe47a', '#fff6fa', '#a8e69a']
        : ['#b8d8ff', '#ffaa85', '#ffe875', '#ffd1e3'];
      spawnPetals(c.x, c.y + 4, 10, palette);
      decorSchedule(0.16, () => {
        spawnParticles(c.x, c.y, 6, '#84d8ff', 42, -55, -20, 4, 0.65);
        callbacks.playSfx('water');
      });
      decorSchedule(0.42, () => {
        spawnBurst(c.x + (Math.random() - 0.5) * 14, c.y - 16, after > before ? '🌸 花箱开盛啦!' : '💗', '#d6577a');
      });
      if (after > before) {
        triggerGrowthPop('balcony_' + id, c.x, c.y, palette);
        decorSchedule(0.68, () => spawnPetals(c.x, c.y - 4, 12, palette));
      }
      callbacks.onWaterBalconyBox({ id, count: decor.balconyWater[id], stage: after, grew: after > before });
    }

    function onBalconyDecorTap(hit) {
      if (!hit) return;
      if (hit.kind === 'balcony_lamp') {
        decor.balconyLampOn = !decor.balconyLampOn;
        spawnParticles(hit.rx, hit.ry, decor.balconyLampOn ? 12 : 6, decor.balconyLampOn ? '#ffe27a' : '#b8b09c', 90, -70, -20, 4, 0.72);
        spawnBurst(hit.rx, hit.ry - 16, decor.balconyLampOn ? '✨ 串灯亮啦' : '🌙 关灯', decor.balconyLampOn ? '#c98a10' : '#5a6a96');
        callbacks.onToggleBalconyLamp(decor.balconyLampOn);
        return;
      }
      if (hit.kind === 'balcony_chair') {
        pendingBalcony = null;
        if (balconySeat.kind === 'chair') {
          balconySeat.amp = 1.3;
          spawnParticles(192, 400, 8, '#ffe27a', 90, -80, -25, 4, 0.7);
          spawnBurst(192, 344, '🌿 轻轻晃~', '#2e7d47');
          callbacks.onBalconyChairPush();
          return;
        }
        if (balconySeat.kind === 'tea') exitBalconySeat(true);
        const sp = ACT_SPOTS.balcony.balcony_chair;
        startWalkTo(sp.x, sp.y);
        actor.tapRing = { x: sp.x, y: sp.y, life: 0.55 };
        pendingBalcony = { kind: 'chair', id: 'chair', t: 0 };
        callbacks.playSfx('step');
        return;
      }
      if (hit.kind === 'balcony_tea') {
        pendingBalcony = null;
        if (balconySeat.kind === 'tea') {
          spawnParticles(384, 404, 6, '#fffdf5', 34, -44, -18, 4, 0.85);
          spawnBurst(386, 362, '🍵 暖茶一口~', '#3d7d47');
          callbacks.onBalconyTeaSip();
          return;
        }
        if (balconySeat.kind === 'chair') exitBalconySeat(true);
        const sp = ACT_SPOTS.balcony.balcony_tea;
        startWalkTo(sp.x, sp.y);
        actor.tapRing = { x: sp.x, y: sp.y, life: 0.55 };
        pendingBalcony = { kind: 'tea', id: 'tea', t: 0 };
        callbacks.playSfx('step');
        return;
      }
      if (hit.kind === 'balcony_box') {
        exitBalconySeat(true);
        const sp = ACT_SPOTS.balcony['water_' + hit.id];
        if (!sp) return;
        startWalkTo(sp.x, sp.y);
        actor.tapRing = { x: sp.x, y: sp.y, life: 0.55 };
        pendingBalcony = { kind: 'water_box', id: hit.id, t: 0 };
        callbacks.playSfx('step');
        return;
      }
      if (hit.kind === 'balcony_telescope') {
        exitBalconySeat(true);
        const sp = ACT_SPOTS.balcony.telescope;
        startWalkTo(sp.x, sp.y);
        actor.tapRing = { x: sp.x, y: sp.y, life: 0.55 };
        pendingBalcony = { kind: 'telescope', id: 'telescope', t: 0 };
        callbacks.playSfx('step');
        return;
      }
      if (hit.kind === 'balcony_aquarium') {
        exitBalconySeat(true);
        const sp = ACT_SPOTS.balcony.aquarium;
        startWalkTo(sp.x, sp.y);
        actor.tapRing = { x: sp.x, y: sp.y, life: 0.55 };
        spawnParticles(589, 466, 8, '#94e4ff', 68, -65, -20, 4, 0.7);
        callbacks.playSfx('water_drop');
        callbacks.onTapAquarium();
      }
    }

    function updateBalconyDecor(dt) {
      for (let i = 0; i < BALCONY_BOX_IDS.length; i++) {
        const id = BALCONY_BOX_IDS[i];
        if (balconyBoxSway[id] > 0) balconyBoxSway[id] = Math.max(0, balconyBoxSway[id] - dt * 0.85);
      }
      if (telescopeGlint > 0) telescopeGlint = Math.max(0, telescopeGlint - dt * 1.1);
      if (balconySeat.kind === 'chair') {
        balconySeat.phase += dt * 2.15;
        balconySeat.amp += (1.0 - balconySeat.amp) * Math.min(1, dt * 1.7);
      } else if (balconySeat.amp > 0.01) {
        balconySeat.phase += dt * 1.7;
        balconySeat.amp = Math.max(0, balconySeat.amp - dt * 0.65);
      }
      if (currentMap === 'balcony') {
        // Gently animate swimming pixel fish inside balcony aquarium (stopped automatically off-map!)
        for (let i = 0; i < aquariumSwimmers.length; i++) {
          const sw = aquariumSwimmers[i];
          sw.phase += dt * 4.4;
          sw.x += sw.vx * dt;
          if (sw.x < 14) { sw.x = 14; sw.vx = Math.abs(sw.vx); }
          else if (sw.x > 80) { sw.x = 80; sw.vx = -Math.abs(sw.vx); }
        }
        balconySeat.steamTimer += dt;
        const interval = balconySeat.kind === 'tea' ? 0.55 : 1.15;
        if (balconySeat.steamTimer >= interval) {
          balconySeat.steamTimer = 0;
          particles.push({
            kind: 'smoke',
            x: 386 + (Math.random() - 0.5) * 14,
            y: 406,
            vx: (Math.random() - 0.5) * 6,
            vy: -16 - Math.random() * 6,
            size: 4.5 + Math.random() * 2,
            life: 1.2,
            maxLife: 1.2
          });
        }
      }
      if (pendingBalcony) {
        pendingBalcony.t += dt;
        if (currentMap !== 'balcony') {
          pendingBalcony = null;
        } else if (pendingBalcony.kind === 'chair') {
          const sp = ACT_SPOTS.balcony.balcony_chair;
          if (Math.hypot(actor.x - sp.x, actor.y - sp.y) < 10) {
            pendingBalcony = null;
            actor.x = sp.x; actor.y = sp.y; actor.tx = sp.x; actor.ty = sp.y; actor.moving = false;
            actor.facing = 1;
            balconySeat.kind = 'chair';
            balconySeat.phase = 0;
            balconySeat.amp = 1.0;
            spawnBurst(192, 344, '🌿 坐上吊椅~', '#2e7d47');
            callbacks.onBalconyChairSit();
          } else if (pendingBalcony.t > 7) {
            pendingBalcony = null;
          }
        } else if (pendingBalcony.kind === 'tea') {
          const sp = ACT_SPOTS.balcony.balcony_tea;
          if (Math.hypot(actor.x - sp.x, actor.y - sp.y) < 10) {
            pendingBalcony = null;
            actor.x = sp.x; actor.y = sp.y; actor.tx = sp.x; actor.ty = sp.y; actor.moving = false;
            actor.facing = 1;
            balconySeat.kind = 'tea';
            spawnBurst(386, 362, '🍵 泡壶热茶~', '#3a7a42');
            callbacks.onBalconyTeaSit();
          } else if (pendingBalcony.t > 7) {
            pendingBalcony = null;
          }
        } else if (pendingBalcony.kind === 'water_box') {
          const sp = ACT_SPOTS.balcony['water_' + pendingBalcony.id];
          if (!sp) pendingBalcony = null;
          else if (Math.hypot(actor.x - sp.x, actor.y - sp.y) < 10) {
            const bid = pendingBalcony.id;
            pendingBalcony = null;
            performBalconyWater(bid);
          } else if (pendingBalcony.t > 7) {
            pendingBalcony = null;
          }
        } else if (pendingBalcony.kind === 'telescope') {
          const sp = ACT_SPOTS.balcony.telescope;
          if (Math.hypot(actor.x - sp.x, actor.y - sp.y) < 12) {
            pendingBalcony = null;
            actor.facing = 1;
            telescopeGlint = 1.0;
            const isNight = (dayTime === 'night');
            spawnParticles(600, 344, isNight ? 12 : 8, isNight ? '#fff099' : '#9ee8ff', 95, -80, -24, 4, 0.8);
            spawnBurst(594, 314, isNight ? '✨ 满天星星' : '🔭 远山绿意', isNight ? '#4c5da6' : '#3a7d44');
            callbacks.onTapTelescope(dayTime);
          } else if (pendingBalcony.t > 7) {
            pendingBalcony = null;
          }
        }
      }
    }

    // Build & cache static 800x600 balcony base canvas (rebuilt ONLY on dayTime or farmLampOn change!)
    function ensureBalconyStaticCanvas() {
      const key = dayTime + '|' + (decor.farmLampOn ? 1 : 0);
      if (balconyStaticCanvas && balconyStaticKey === key) return balconyStaticCanvas;
      if (!balconyStaticCanvas) {
        balconyStaticCanvas = document.createElement('canvas');
        balconyStaticCanvas.width = MAP_W;
        balconyStaticCanvas.height = MAP_H;
      }
      balconyStaticKey = key;
      const b = balconyStaticCanvas.getContext('2d');
      b.imageSmoothingEnabled = false;
      const pr = (x, y, w, h, col) => { b.fillStyle = col; b.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };

      // 1. Sky gradient (y = 0..162)
      const sg = b.createLinearGradient(0, 0, 0, 162);
      if (dayTime === 'night') {
        sg.addColorStop(0, '#0f183b');
        sg.addColorStop(0.55, '#1d2d63');
        sg.addColorStop(1, '#2b3f78');
      } else if (dayTime === 'sunset') {
        sg.addColorStop(0, '#d86c5a');
        sg.addColorStop(0.5, '#f4a26c');
        sg.addColorStop(1, '#ffd99e');
      } else {
        sg.addColorStop(0, '#6bbff0');
        sg.addColorStop(0.6, '#a8e2ff');
        sg.addColorStop(1, '#d8f5e0');
      }
      b.fillStyle = sg;
      b.fillRect(0, 0, MAP_W, 166);

      // 2. Distant rolling pixel green mountains & pine treeline (y = 88..168)
      const mFar = dayTime === 'night' ? '#1c324a' : (dayTime === 'sunset' ? '#6d6d5a' : '#6ea878');
      const mMid = dayTime === 'night' ? '#163830' : (dayTime === 'sunset' ? '#4f6d45' : '#4a9150');
      const mNear = dayTime === 'night' ? '#112e22' : (dayTime === 'sunset' ? '#345830' : '#2d7034');
      for (let hx = 0; hx < MAP_W + 16; hx += 16) {
        const h1 = 48 + Math.round(Math.sin(hx * 0.0085 + 0.4) * 20 + Math.cos(hx * 0.021) * 10);
        pr(hx, 152 - h1, 18, h1 + 24, mFar);
        const h2 = 28 + Math.round(Math.cos(hx * 0.013 + 1.1) * 13 + Math.sin(hx * 0.03) * 6);
        pr(hx, 156 - h2, 18, h2 + 22, mMid);
      }
      // Distant woodland canopy edge
      for (let tx = 0; tx < MAP_W + 24; tx += 22) {
        const th = 10 + Math.round(hash2(tx * 0.17) * 12);
        pr(tx - 4, 158 - th, 26, th + 14, mNear);
        pr(tx + 1, 155 - th, 16, 8, dayTime === 'night' ? '#1d4530' : '#4b8f42');
      }

      // 3. Miniature Overlook of the v19 Yard below (y = 158..276)
      const grassBase = dayTime === 'night' ? '#1f442a' : (dayTime === 'sunset' ? '#587c38' : '#5e9940');
      const grassLt   = dayTime === 'night' ? '#295736' : (dayTime === 'sunset' ? '#709644' : '#77b34c');
      const grassDk   = dayTime === 'night' ? '#163320' : (dayTime === 'sunset' ? '#42612a' : '#457a30');
      pr(0, 158, MAP_W, 120, grassBase);
      // Soft rolling meadow stripes & tiny trees framing the miniature yard
      for (let gx = 0; gx < MAP_W; gx += 32) {
        const h = hash2(gx * 0.29);
        pr(gx + 4, 166 + (gx % 3) * 18, 22, 8, h > 0.5 ? grassLt : grassDk);
        pr(gx + 10, 214 + ((gx / 32) % 2) * 16, 18, 7, grassLt);
      }
      // Tiny flanking yard bushes/trees
      [[62, 186], [116, 212], [218, 174], [344, 172], [492, 174], [716, 184], [752, 224]].forEach(([bx, by]) => {
        pr(bx - 16, by - 4, 32, 14, grassDk);
        pr(bx - 12, by - 12, 24, 14, dayTime === 'night' ? '#1c4a2b' : '#357834');
        pr(bx - 8, by - 15, 16, 7, grassLt);
      });
      // Winding miniature sandy yard path (connects from vine arch top-right down across yard!)
      const pathCol = dayTime === 'night' ? '#5e4f36' : (dayTime === 'sunset' ? '#c99756' : '#d6a95e');
      const pathEdge = dayTime === 'night' ? '#453927' : '#a87d3e';
      pr(568, 158, 34, 62, pathEdge);
      pr(572, 158, 26, 60, pathCol);
      pr(212, 204, 386, 22, pathEdge);
      pr(216, 207, 378, 16, pathCol);
      pr(214, 208, 28, 66, pathEdge);
      pr(218, 208, 20, 66, pathCol);
      // Miniature garden fence lines
      for (let fx = 128; fx <= 676; fx += 18) {
        if (fx >= 202 && fx <= 254) continue;
        if (fx >= 554 && fx <= 608) continue;
        pr(fx, 184, 4, 12, '#4d2c15');
        pr(fx + 1, 185, 2, 10, '#8c582e');
      }
      pr(128, 188, 74, 2, '#7d4c26');
      pr(256, 188, 298, 2, '#7d4c26');
      pr(610, 188, 68, 2, '#7d4c26');

      // Mini v19 Feature A: Vine Archway (藤蔓拱门) over tiny upper-right path (x=564..606, y=162..194)
      pr(566, 166, 4, 28, '#543016');
      pr(600, 166, 4, 28, '#543016');
      pr(566, 162, 38, 6, '#3c6e2c');
      pr(570, 160, 30, 5, '#59a649');
      pr(574, 162, 3, 3, '#ff9ec4');
      pr(586, 160, 3, 3, '#ffe47a');
      pr(594, 163, 3, 3, '#ff9ec4');

      // Mini v19 Feature B: Garden Swing (秋千) on left yard lawn (x=156..196, y=214..246)
      pr(160, 218, 3, 24, '#593317');
      pr(190, 218, 3, 24, '#593317');
      pr(158, 216, 37, 4, '#7d4c26');
      pr(164, 215, 26, 3, '#4e9643');
      pr(170, 220, 1, 16, '#d6b984');
      pr(182, 220, 1, 16, '#d6b984');
      pr(168, 235, 16, 4, '#b8763e');

      // Mini v19 Feature C: Vegetable Garden Plots + Tiny Scarecrow (x=378..490, y=224..258)
      pr(378, 224, 114, 36, dayTime === 'night' ? '#4a3822' : '#c2924c');
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
          const px = 386 + c * 34, py = 228 + r * 15;
          pr(px, py, 26, 11, '#7a4d24');
          pr(px + 4, py + 3, 5, 5, '#54b84b');
          pr(px + 14, py + 3, 5, 5, r === 0 && c === 1 ? '#f2586c' : '#6cd45d');
        }
      }
      // Tiny scarecrow beside mini plots
      pr(366, 230, 3, 18, '#6e421e');
      pr(362, 234, 11, 6, '#4f8c47');
      pr(363, 227, 9, 4, '#f0cb60');

      // Mini v19 Feature D: Colorful Flowerbeds (花坛) along tiny path & garden edge
      [[272, 224, 42], [404, 258, 62], [298, 194, 38]].forEach(([fx, fy, fw]) => {
        pr(fx, fy, fw, 9, '#5e391c');
        pr(fx + 2, fy + 1, fw - 4, 6, '#3c7a36');
        const cols = ['#ff8fb8', '#ffe47a', '#c89cff', '#fff6fa', '#ff9e7d'];
        for (let i = 0; i < Math.floor(fw / 7); i++) {
          pr(fx + 3 + i * 7, fy + 1 + (i % 2), 4, 4, cols[i % cols.length]);
        }
      });

      // Mini v19 Feature E: Lotus Pond + Wishing Well on right yard (x=602..682, y=214..242)
      pr(602, 218, 42, 20, '#6e736c');
      pr(605, 220, 36, 15, dayTime === 'night' ? '#1e5270' : '#409ec2');
      pr(610, 224, 9, 6, '#4fa34d');
      pr(613, 223, 4, 4, '#ff9ec4'); // tiny pink lotus!
      pr(626, 225, 8, 5, '#4fa34d');
      pr(630, 222, 5, 5, dayTime === 'day' ? '#fff3cf' : '#ffe078'); // tiny floating lantern!
      // Tiny stone wishing well next to pond
      pr(656, 216, 22, 16, '#5c6166');
      pr(658, 218, 18, 11, '#8c9299');
      pr(660, 220, 14, 6, '#2d5c78');

      // Mini v19 Feature F: Mushroom Lamps (蘑菇灯) along the tiny yard path
      [[252, 212], [362, 208], [476, 208], [556, 194]].forEach(([lx, ly]) => {
        pr(lx - 1, ly + 2, 3, 4, '#e6d8ba');
        pr(lx - 4, ly - 2, 9, 5, decor.farmLampOn ? (dayTime === 'day' ? '#e87846' : '#ffba52') : '#8c5344');
        pr(lx - 2, ly - 1, 2, 2, '#fff5cc');
      });

      // Soft atmospheric depth haze over yard below so it reads clearly as 1 floor below the balcony
      b.fillStyle = dayTime === 'night'
        ? 'rgba(18, 30, 68, 0.28)'
        : (dayTime === 'sunset' ? 'rgba(255, 178, 120, 0.16)' : 'rgba(220, 246, 232, 0.18)');
      b.fillRect(0, 156, MAP_W, 118);

      // 4. Stardew Wooden Balcony Railing (y = 266..318) matching map_farm.webp timber style!
      // Drop shadow onto deck right behind railing
      pr(86, 314, 628, 8, 'rgba(38, 20, 8, 0.34)');
      // Turned balusters across railing
      for (let rx = 104; rx <= 692; rx += 16) {
        pr(rx - 3, 276, 7, 36, '#3b200e');
        pr(rx - 2, 277, 5, 34, '#8c552b');
        pr(rx - 1, 278, 2, 32, '#ba7c45');
      }
      // Horizontal oak bottom rail & thick top handrail
      pr(86, 306, 628, 10, '#3b200e');
      pr(88, 308, 624, 6, '#875026');
      pr(88, 308, 624, 2, '#b0713b');
      pr(84, 266, 632, 13, '#3b200e');
      pr(86, 268, 628, 9, '#9c6030');
      pr(86, 268, 628, 3, '#c98c52');
      // Sturdy square timber corner & intermediate posts with carved finials
      [92, 206, 326, 434, 552, 696].forEach(px => {
        pr(px - 6, 258, 14, 58, '#3b200e');
        pr(px - 4, 260, 10, 54, '#94592c');
        pr(px - 3, 260, 4, 54, '#c4864b');
        pr(px - 7, 256, 16, 6, '#3b200e');
        pr(px - 5, 258, 12, 3, '#d1965c');
      });

      // 5. Warm Golden-Oak Balcony Deck Floor (y = 316..556) matching map_interior.webp!
      pr(86, 316, 628, 240, '#9c6232');
      for (let py = 316; py < 556; py += 20) {
        const alt = ((py - 316) / 20) % 2 === 0;
        pr(86, py, 628, 18, alt ? '#a86c3a' : '#996030');
        pr(86, py, 628, 3, alt ? '#bc804a' : '#ad723f');
        pr(86, py + 18, 628, 2, '#693d1b');
        // Staggered vertical board seams & tiny nail pegs
        const seamOff = alt ? 0 : 48;
        for (let sx = 120 + seamOff; sx < 700; sx += 96) {
          pr(sx, py, 2, 19, '#6e401d');
          pr(sx - 5, py + 8, 2, 2, '#5c3416');
          pr(sx + 5, py + 8, 2, 2, '#5c3416');
        }
      }
      // Subtle sunlit diagonal warmth on deck during daytime
      if (dayTime === 'day') {
        b.fillStyle = 'rgba(255, 246, 200, 0.09)';
        b.beginPath();
        b.moveTo(140, 316); b.lineTo(360, 316); b.lineTo(430, 530); b.lineTo(190, 530);
        b.closePath(); b.fill();
      }

      // Side wooden balcony curb rails (left x=84..104, right x=696..716)
      [84, 696].forEach(sx => {
        pr(sx, 314, 20, 242, '#3b200e');
        pr(sx + 2, 316, 16, 238, '#875026');
        pr(sx + 4, 316, 6, 238, '#b57740');
      });

      // Cozy woven sage-green outdoor mat under the tea table (cx=394, cy=432)
      const drawEllOn = (cx, cy, rx, ry, col) => {
        b.fillStyle = col;
        for (let dy = -ry; dy <= ry; dy += 2) {
          const t = dy / ry;
          const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - t * t)));
          if (hw > 0) b.fillRect(Math.round(cx - hw), Math.round(cy + dy), hw * 2, 2);
        }
      };
      drawEllOn(394, 434, 76, 36, '#3f6339');
      drawEllOn(394, 433, 72, 33, '#639458');
      drawEllOn(394, 433, 62, 27, '#79ad6a');
      drawEllOn(394, 433, 50, 21, '#66995b');
      drawEllOn(394, 433, 36, 15, '#83b874');

      // Decorative corner terracotta potted ferns (pure visual framing, well outside walk/hotspots)
      [[118, 336], [678, 336]].forEach(([px, py]) => {
        pr(px - 10, py - 2, 20, 16, '#452412');
        pr(px - 8, py, 16, 12, '#b8623d');
        pr(px - 11, py - 5, 22, 6, '#cf754c');
        pr(px - 13, py - 18, 26, 14, '#2b612e');
        pr(px - 10, py - 22, 20, 12, '#4ea34b');
        pr(px - 5, py - 25, 10, 8, '#7ad46c');
      });

      // 6. Lower Balcony Wall Trim & Recessed Stairs/Doorway Back Indoors (x=212..332, y=528..600)
      pr(0, 540, MAP_W, 60, '#2b1c17');
      pr(84, 534, 632, 16, '#3b200e');
      pr(86, 536, 628, 10, '#8c5429');
      pr(86, 536, 628, 3, '#b87a44');
      // Recessed wooden stairway/door opening at x=216..328
      pr(212, 530, 120, 70, '#3b200e');
      pr(218, 534, 108, 66, '#6e411d');
      for (let s = 0; s < 3; s++) {
        const sy = 536 + s * 20;
        pr(222, sy, 100, 17, s % 2 === 0 ? '#a8703e' : '#966134');
        pr(222, sy, 100, 3, '#c78c56');
        pr(222, sy + 16, 100, 3, '#4a2b14');
      }
      // Cozy doormat right at the top of the stairs
      pr(232, 502, 80, 24, '#472812');
      pr(235, 505, 74, 18, '#c79154');
      pr(240, 508, 64, 12, '#e0b376');
      pr(269, 511, 6, 6, '#3d7d3d');

      return balconyStaticCanvas;
    }

    function drawBalconySurroundings(visL, visT, visR, visB) {
      const vw = visR - visL;
      // Exact sky gradient matching ensureBalconyStaticCanvas (y = visT..166)
      const sg = ctx.createLinearGradient(0, 0, 0, 162);
      if (dayTime === 'night') {
        sg.addColorStop(0, '#0f183b'); sg.addColorStop(0.55, '#1d2d63'); sg.addColorStop(1, '#2b3f78');
      } else if (dayTime === 'sunset') {
        sg.addColorStop(0, '#d86c5a'); sg.addColorStop(0.5, '#f4a26c'); sg.addColorStop(1, '#ffd99e');
      } else {
        sg.addColorStop(0, '#6bbff0'); sg.addColorStop(0.6, '#a8e2ff'); sg.addColorStop(1, '#d8f5e0');
      }
      ctx.fillStyle = sg;
      ctx.fillRect(visL, visT, vw, Math.max(0, 166 - visT));

      // Seamless rolling mountains & woodland treeline across full landscape width (zero seam at x=0 / x=800!)
      const mFar = dayTime === 'night' ? '#1c324a' : (dayTime === 'sunset' ? '#6d6d5a' : '#6ea878');
      const mMid = dayTime === 'night' ? '#163830' : (dayTime === 'sunset' ? '#4f6d45' : '#4a9150');
      const mNear = dayTime === 'night' ? '#112e22' : (dayTime === 'sunset' ? '#345830' : '#2d7034');
      const hxStart = Math.floor(visL / 16) * 16;
      for (let hx = hxStart; hx < visR + 16; hx += 16) {
        if (hx >= 0 && hx < MAP_W) continue;
        const h1 = 48 + Math.round(Math.sin(hx * 0.0085 + 0.4) * 20 + Math.cos(hx * 0.021) * 10);
        drawPixelRect(hx, 152 - h1, 18, h1 + 24, mFar);
        const h2 = 28 + Math.round(Math.cos(hx * 0.013 + 1.1) * 13 + Math.sin(hx * 0.03) * 6);
        drawPixelRect(hx, 156 - h2, 18, h2 + 22, mMid);
      }
      const txStart = Math.floor(visL / 22) * 22;
      for (let tx = txStart; tx < visR + 24; tx += 22) {
        if (tx >= 0 && tx < MAP_W) continue;
        const th = 10 + Math.round(hash2(tx * 0.17) * 12);
        drawPixelRect(tx - 4, 158 - th, 26, th + 14, mNear);
        drawPixelRect(tx + 1, 155 - th, 16, 8, dayTime === 'night' ? '#1d4530' : '#4b8f42');
      }
      // Seamless distant yard meadow + identical atmospheric depth haze on wings
      const grassBase = dayTime === 'night' ? '#1f442a' : (dayTime === 'sunset' ? '#587c38' : '#5e9940');
      drawPixelRect(visL, 158, vw, 118, grassBase);
      ctx.fillStyle = dayTime === 'night'
        ? 'rgba(18, 30, 68, 0.28)'
        : (dayTime === 'sunset' ? 'rgba(255, 178, 120, 0.16)' : 'rgba(220, 246, 232, 0.18)');
      ctx.fillRect(visL, 156, vw, 118);

      // Warm dark-oak framing beyond left/right balcony edges & bottom
      drawPixelRect(visL, 274, vw, Math.max(0, visB - 274), '#2b1c17');
      for (let py = 278; py < visB; py += 26) {
        drawPixelRect(visL, py, vw, 2, '#211410');
        drawPixelRect(visL, py + 2, vw, 5, 'rgba(84, 52, 32, 0.18)');
      }
    }

    function drawBalconySkyDynamic() {
      if (dayTime === 'night') {
        // Twinkling pixel stars
        for (let s = 0; s < 36; s++) {
          const sx = 88 + hash2(s + 11) * 624;
          const sy = 12 + hash2(s + 77) * 96;
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(time * 2.1 + s * 1.9));
          ctx.fillStyle = `rgba(255, 250, 208, ${tw.toFixed(2)})`;
          const sz = (s % 5 === 0) ? 4 : 3;
          ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
        }
        // Crisp pixel crescent moon (pure pixel crescent silhouette, no mismatched dark cutout box)
        const mx = 612, my = 46;
        ctx.fillStyle = 'rgba(255, 240, 160, 0.16)';
        ctx.beginPath(); ctx.arc(mx, my, 26, 0, Math.PI * 2); ctx.fill();
        drawPixelRect(mx - 6, my - 13, 12, 4, '#fff2a6');
        drawPixelRect(mx - 11, my - 9, 9, 4, '#fff2a6');
        drawPixelRect(mx - 13, my - 5, 7, 10, '#fff2a6');
        drawPixelRect(mx - 11, my + 5, 9, 4, '#fff2a6');
        drawPixelRect(mx - 6, my + 9, 12, 4, '#fff2a6');
        drawPixelRect(mx - 10, my - 4, 3, 8, '#fffce0');
      } else {
        // Warm sun & drifting clouds
        const sx = 178, sy = 44;
        ctx.fillStyle = dayTime === 'sunset' ? 'rgba(255, 196, 110, 0.34)' : 'rgba(255, 248, 184, 0.34)';
        ctx.beginPath(); ctx.arc(sx, sy, 34, 0, Math.PI * 2); ctx.fill();
        drawPixelRect(sx - 13, sy - 13, 26, 26, dayTime === 'sunset' ? '#ffd178' : '#fff5a8');
        drawPixelRect(sx - 16, sy - 8, 32, 16, dayTime === 'sunset' ? '#ffd178' : '#fff5a8');
        const cloudCol = dayTime === 'sunset' ? '#ffe0c2' : '#ffffff';
        const cloudShade = dayTime === 'sunset' ? '#f2b191' : '#d8effa';
        for (let i = 0; i < clouds.length; i++) {
          const cl = clouds[i];
          const cy = 24 + (i % 3) * 26;
          drawPixelRect(cl.x, cy + 8, cl.w * 0.72, 11, cloudShade);
          drawPixelRect(cl.x + 6, cy + 2, cl.w * 0.60, 11, cloudCol);
          drawPixelRect(cl.x + 16, cy - 4, cl.w * 0.32, 9, cloudCol);
        }
      }
    }

    function drawBalconyRailingDecor() {
      // 1. Railing String Lights (串灯沿栏杆一圈)
      const posts = [94, 206, 326, 434, 552, 696];
      const on = decor.balconyLampOn;
      const bulbCols = ['#fff3a8', '#ffd27d', '#c5f7b8', '#ffcad8'];
      ctx.strokeStyle = '#3d2514';
      ctx.lineWidth = 2;
      for (let s = 0; s < posts.length - 1; s++) {
        const x1 = posts[s], x2 = posts[s + 1];
        ctx.beginPath();
        ctx.moveTo(x1, 268);
        ctx.quadraticCurveTo((x1 + x2) * 0.5, 286, x2, 268);
        ctx.stroke();
        const count = 4;
        for (let k = 1; k <= count; k++) {
          const t = k / (count + 1);
          const bx = Math.round(x1 + (x2 - x1) * t);
          const by = Math.round(268 + Math.sin(t * Math.PI) * 10);
          drawPixelRect(bx - 1, by - 1, 2, 2, '#4a2b16');
          drawPixelRect(bx - 2, by + 1, 5, 6, on ? bulbCols[(s * 4 + k) % bulbCols.length] : '#8a8275');
          if (on) drawPixelRect(bx - 1, by + 2, 2, 2, '#fffef2');
        }
      }

      // 2. Railing Flower Boxes x2 (栏杆花箱: trailing vines + 3 bloom stages!)
      const boxes = [
        { id: 'box_left',  rect: HOTSPOTS.balconyBoxLeft,  cols: ['#ff8fb8', '#ffe47a', '#fff6fa', '#ff9e7d'] },
        { id: 'box_right', rect: HOTSPOTS.balconyBoxRight, cols: ['#8fd3ff', '#ffaa78', '#ffe066', '#d1a8ff'] }
      ];
      for (let bi = 0; bi < boxes.length; bi++) {
        const bx = boxes[bi];
        const r = bx.rect;
        const stg = balconyBoxStage(bx.id);
        const sw = balconyBoxSway[bx.id] > 0
          ? Math.sin(time * 18) * balconyBoxSway[bx.id] * 2.4
          : Math.sin(time * 1.6 + bi * 1.9) * 0.9;
        // Wooden planter box hooked over handrail
        drawPixelRect(r.x + 2, r.y + 10, r.w - 4, 18, '#3b200e');
        drawPixelRect(r.x + 4, r.y + 12, r.w - 8, 14, '#9c5d2e');
        drawPixelRect(r.x + 4, r.y + 12, r.w - 8, 4, '#c4834b');
        drawPixelRect(r.x + 6, r.y + 16, r.w - 12, 4, '#54351c');
        // Lush leafy crown inside box
        const leafN = stg === 3 ? 9 : (stg === 2 ? 7 : 5);
        for (let i = 0; i < leafN; i++) {
          const lx = r.x + 12 + (i / Math.max(1, leafN - 1)) * (r.w - 24);
          leafBlob(lx + sw * 0.4, r.y + 12 + (i % 2) * 3, stg === 3 ? 8 : 6.5, stg === 3 ? 5 : 4.2, i % 2 ? PAL_OLIVE : PAL_DEEP);
        }
        // Trailing greenery strands hanging gracefully down the railing
        const trailCount = stg === 3 ? 5 : (stg === 2 ? 4 : 3);
        for (let i = 0; i < trailCount; i++) {
          const tx = r.x + 14 + (i / Math.max(1, trailCount - 1)) * (r.w - 28);
          const len = (stg === 3 ? 22 : (stg === 2 ? 17 : 12)) + (i % 2) * 4;
          for (let d = 0; d < len; d += 5) {
            const vx = Math.round(tx + sw * (d / len));
            const vy = Math.round(r.y + 24 + d);
            drawPixelRect(vx - 2, vy, 5, 5, OUT_LEAF);
            drawPixelRect(vx - 1, vy + 1, 3, 3, d % 10 === 0 ? PAL_SAGE[2] : PAL_OLIVE[2]);
          }
        }
        // Flowers scaling across 3 bloom stages
        const bloomN = stg === 3 ? 9 : (stg === 2 ? 6 : 3);
        for (let i = 0; i < bloomN; i++) {
          const fx = Math.round(r.x + 12 + (i / Math.max(1, bloomN - 1)) * (r.w - 24) + sw * 0.7);
          const fy = Math.round(r.y + (stg === 3 ? 4 : (stg === 2 ? 6 : 8)) + (i % 3) * 3);
          const col = bx.cols[i % bx.cols.length];
          if (stg >= 2) {
            drawPixelRect(fx - 3, fy - 2, 7, 7, '#3a2212');
            drawPixelRect(fx - 2, fy - 1, 5, 5, col);
            drawPixelRect(fx - 1, fy - 2, 3, 7, col);
            drawPixelRect(fx - 2, fy, 7, 3, col);
            drawPixelRect(fx, fy, 2, 2, '#fff5a8');
          } else {
            drawPixelRect(fx - 2, fy - 1, 5, 5, '#3a2212');
            drawPixelRect(fx - 1, fy, 3, 3, col);
            drawPixelRect(fx, fy + 1, 1, 1, '#fff5a8');
          }
        }
      }
    }

    // Hanging Rattan Chair (吊椅) on left balcony deck (cx=192, baseY=438)
    function drawBalconyHangingChair(st) {
      const cx = 192, topY = 348, baseY = 438;
      // Floor shadow & sturdy curved oak stand base
      ctx.fillStyle = 'rgba(38, 22, 10, 0.28)';
      ctx.beginPath(); ctx.ellipse(cx, baseY + 2, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
      drawPixelRect(cx - 28, baseY - 4, 56, 7, '#3b200e');
      drawPixelRect(cx - 26, baseY - 3, 52, 4, '#875026');
      // Curved wooden support arm rising on left side & arching over top
      ctx.strokeStyle = '#3b200e'; ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(cx - 24, baseY - 2);
      ctx.quadraticCurveTo(cx - 38, topY + 26, cx - 2, topY);
      ctx.stroke();
      ctx.strokeStyle = '#9c6030'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 24, baseY - 2);
      ctx.quadraticCurveTo(cx - 38, topY + 26, cx - 2, topY);
      ctx.stroke();
      // Little ivy accent on the stand arm
      drawPixelRect(cx - 32, topY + 34, 7, 6, OUT_LEAF);
      drawPixelRect(cx - 31, topY + 35, 5, 4, PAL_OLIVE[2]);
      drawPixelRect(cx - 22, topY + 14, 7, 6, OUT_LEAF);
      drawPixelRect(cx - 21, topY + 15, 5, 4, PAL_SAGE[2]);
      drawPixelRect(cx - 19, topY + 13, 3, 3, '#ff9ec4');

      // Pendulum sway calculation
      const sitting = (balconySeat.kind === 'chair');
      const ang = sitting
        ? Math.sin(balconySeat.phase) * 0.18 * balconySeat.amp
        : Math.sin(time * 1.2) * 0.025;
      const sx = Math.round(cx + Math.sin(ang) * 24);
      const sy = Math.round(topY + 46 + (1 - Math.cos(ang)) * -6);

      // Suspension chain
      ctx.strokeStyle = '#5c3c22'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 2, topY + 2); ctx.lineTo(sx, sy - 26); ctx.stroke();

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(ang * 0.55);
      // Woven egg-basket rattan back shell
      pxEll(0, -2, 26, 30, '#4a2b14', 2);
      pxEll(0, -2, 23, 27, '#c78c4e', 2);
      pxEll(0, -2, 19, 23, '#a66d38', 2);
      // Rattan weave accent bars
      drawPixelRect(-16, -12, 32, 2, '#d9a466');
      drawPixelRect(-18, -2, 36, 2, '#d9a466');
      drawPixelRect(-16, 8, 32, 2, '#d9a466');
      // Soft sage-green cushion inside
      pxEll(0, 12, 17, 9, '#4c8049', 2);
      pxEll(0, 11, 14, 6, '#84bf78', 2);

      // Seated Chongbao swaying gently inside the hanging chair!
      if (sitting) {
        const outfitId = (st && st.outfit) || 'butler';
        const sprite = images['out_' + outfitId] || images.out_butler;
        if (sprite && sprite.complete && sprite.naturalWidth) {
          const targetH = 88;
          const sc = targetH / sprite.naturalHeight;
          const dw = Math.round(sprite.naturalWidth * sc);
          const dh = Math.round(targetH);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(sprite, Math.round(-dw / 2), Math.round(-dh + 22), dw, dh);
        }
      }
      // Front wicker rim lip
      drawPixelRect(-17, 17, 34, 5, '#4a2b14');
      drawPixelRect(-15, 18, 30, 3, '#d9a466');
      ctx.restore();

      if (sitting) {
        const mood = (st && st.mood) || 'happy';
        drawEmoteBubble(sx, sy - 66, mood, 'balcony_chair');
      }
    }

    // Small Tea Table + 2 Wooden Chairs (小茶桌 + 两把椅子) at center deck (cx=394, baseY=440)
    function drawBalconyTeaTable(st) {
      const cx = 394, cy = 426;
      const drawChair = (x, y, faceRight) => {
        drawPixelRect(x - 13, y + 6, 26, 6, 'rgba(38, 22, 10, 0.25)');
        // Legs
        drawPixelRect(x - 10, y - 4, 4, 15, '#452410');
        drawPixelRect(x + 6, y - 4, 4, 15, '#452410');
        // Backrest (left side for left chair, right side for right chair)
        const bx = faceRight ? x - 12 : x + 6;
        drawPixelRect(bx, y - 24, 6, 24, '#3b200e');
        drawPixelRect(bx + 1, y - 22, 4, 20, '#9c6030');
        // Seat & sage cushion
        drawPixelRect(x - 12, y - 6, 24, 8, '#3b200e');
        drawPixelRect(x - 10, y - 5, 20, 5, '#b87a42');
        drawPixelRect(x - 8, y - 7, 16, 4, '#79b36b');
      };

      // Left & right wooden chairs
      drawChair(cx - 42, cy + 8, true);
      drawChair(cx + 42, cy + 8, false);

      // Seated Chongbao & Rui drinking warm tea across from each other!
      const drinking = (balconySeat.kind === 'tea');
      if (drinking) {
        const outfitId = (st && st.outfit) || 'butler';
        const sprite = images['out_' + outfitId] || images.out_butler;
        if (sprite && sprite.complete && sprite.naturalWidth) {
          const targetH = 92;
          const sc = targetH / sprite.naturalHeight;
          const dw = Math.round(sprite.naturalWidth * sc);
          const dh = Math.round(targetH);
          const sipBob = Math.sin(time * 2.6) * 1.5;
          ctx.save();
          ctx.translate(cx - 38, Math.round(cy + 16 + sipBob));
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(sprite, Math.round(-dw / 2), Math.round(-dh + 8), dw, dh);
          ctx.restore();
        }
        const ruiSp = images['rui_' + outfitId] || images.rui_default || images.rui_butler;
        if (ruiSp && ruiSp.complete && ruiSp.naturalWidth) {
          const rTargetH = 88;
          const rsc = rTargetH / ruiSp.naturalHeight;
          const rdw = Math.round(ruiSp.naturalWidth * rsc);
          const rdh = Math.round(rTargetH);
          const rBob = Math.sin(time * 2.6 + 1.1) * 1.5;
          ctx.save();
          ctx.translate(cx + 38, Math.round(cy + 16 + rBob));
          ctx.scale(-1, 1);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(ruiSp, Math.round(-rdw / 2), Math.round(-rdh + 8), rdw, rdh);
          ctx.restore();
          drawRuiTag(cx + 38, cy + 20);
        }
      }

      // Round wooden tea table shadow & pedestal
      ctx.fillStyle = 'rgba(38, 22, 10, 0.28)';
      ctx.beginPath(); ctx.ellipse(cx, cy + 16, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
      drawPixelRect(cx - 5, cy - 2, 10, 20, '#3b200e');
      drawPixelRect(cx - 3, cy, 6, 16, '#8c552b');
      drawPixelRect(cx - 14, cy + 13, 28, 5, '#3b200e');
      drawPixelRect(cx - 12, cy + 14, 24, 3, '#9c6030');
      // Round tabletop with cream-green lace runner
      pxEll(cx, cy - 6, 30, 14, '#3b200e', 2);
      pxEll(cx, cy - 7, 28, 12, '#b87a42', 2);
      pxEll(cx, cy - 8, 24, 9, '#d1985c', 2);
      pxEll(cx, cy - 8, 17, 6, '#e8f2dc', 2);

      // Ceramic matcha teapot + 2 cozy teacups + clover cookie plate
      // Teapot (center-right)
      drawPixelRect(cx + 1, cy - 19, 12, 10, '#3a6e43');
      drawPixelRect(cx + 2, cy - 18, 10, 8, '#6bb872');
      drawPixelRect(cx + 4, cy - 21, 6, 3, '#4c8f54');
      drawPixelRect(cx + 12, cy - 16, 4, 3, '#6bb872'); // spout
      // Two teacups
      drawPixelRect(cx - 14, cy - 13, 7, 6, '#fff8e8');
      drawPixelRect(cx - 13, cy - 13, 5, 2, '#78c96c');
      drawPixelRect(cx + 9, cy - 9, 7, 6, '#fff8e8');
      drawPixelRect(cx + 10, cy - 9, 5, 2, '#78c96c');
      // Mini warm tea-light candle on table (glows at sunset/night!)
      drawPixelRect(cx - 4, cy - 10, 6, 5, '#fff4d4');
      if (dayTime !== 'day') {
        drawPixelRect(cx - 2, cy - 13, 2, 3, '#ffe066');
      }

      if (drinking) {
        const mood = (st && st.mood) || 'happy';
        drawEmoteBubble(cx - 38, cy - 72, mood, 'balcony_tea');
      }
    }

    // Small Stargazing Telescope (小望远镜) on right balcony deck (cx=592, baseY=398)
    function drawBalconyTelescope() {
      const cx = 592, by = 398;
      ctx.fillStyle = 'rgba(38, 22, 10, 0.28)';
      ctx.beginPath(); ctx.ellipse(cx, by + 1, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
      // Wooden tripod legs
      ctx.strokeStyle = '#3b200e'; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx, by - 34); ctx.lineTo(cx - 15, by);
      ctx.moveTo(cx, by - 34); ctx.lineTo(cx + 15, by);
      ctx.moveTo(cx, by - 34); ctx.lineTo(cx, by + 2);
      ctx.stroke();
      ctx.strokeStyle = '#9c6030'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, by - 34); ctx.lineTo(cx - 15, by);
      ctx.moveTo(cx, by - 34); ctx.lineTo(cx + 15, by);
      ctx.moveTo(cx, by - 34); ctx.lineTo(cx, by + 2);
      ctx.stroke();
      // Brass pivot & tilted telescope tube pointing up over the railing!
      const wobble = telescopeGlint > 0 ? Math.sin(time * 22) * telescopeGlint * 0.08 : 0;
      ctx.save();
      ctx.translate(cx, by - 38);
      ctx.rotate(-0.46 + wobble);
      drawPixelRect(-18, -6, 40, 12, '#4a2e12');
      drawPixelRect(-16, -4, 34, 8, '#d9a84e');
      drawPixelRect(-16, -4, 34, 3, '#f7d983');
      // Brass rings & eyepiece
      drawPixelRect(-22, -4, 6, 8, '#5c3c1c');
      drawPixelRect(14, -7, 10, 14, '#4a2e12');
      drawPixelRect(16, -5, 7, 10, '#e8be66');
      drawPixelRect(22, -5, 3, 10, '#8fe0ff'); // sky-reflecting objective lens
      ctx.restore();
      // Subtle star glint on lens at night or after tap
      if (dayTime === 'night' || telescopeGlint > 0.05) {
        const a = telescopeGlint > 0.05 ? telescopeGlint : (0.35 + 0.55 * Math.abs(Math.sin(time * 3.2)));
        ctx.save();
        ctx.globalAlpha = a;
        drawPixelRect(cx + 16, by - 52, 8, 2, '#fff9c4');
        drawPixelRect(cx + 19, by - 55, 2, 8, '#fff9c4');
        ctx.restore();
      }
    }

    // v28 Sunlit Balcony Pixel Glass Aquarium (生态鱼缸: x=538..640, baseY=510)
    function drawBalconyAquarium() {
      const tx = 538, ty = 446, tw = 102, th = 46;
      const baseY = ty + th + 20;
      // Ground shadow
      ctx.fillStyle = 'rgba(38, 22, 10, 0.28)';
      ctx.beginPath(); ctx.ellipse(tx + tw * 0.5, baseY + 1, tw * 0.54, 7, 0, 0, Math.PI * 2); ctx.fill();

      // Sturdy oak stand cabinet
      drawPixelRect(tx + 2, ty + th - 2, tw - 4, 22, '#3b200e');
      drawPixelRect(tx + 4, ty + th, tw - 8, 18, '#9c6030');
      drawPixelRect(tx + 4, ty + th, tw - 8, 3, '#c78c52');
      drawPixelRect(tx + 10, ty + th + 5, 36, 10, '#7c4820');
      drawPixelRect(tx + 56, ty + th + 5, 36, 10, '#7c4820');
      drawPixelRect(tx + 26, ty + th + 8, 4, 4, '#f0ca78');
      drawPixelRect(tx + 72, ty + th + 8, 4, 4, '#f0ca78');

      // Glass tank outer wood frame
      drawPixelRect(tx, ty, tw, th, '#3b200e');
      drawPixelRect(tx + 2, ty + 2, tw - 4, th - 4, '#b87a42');

      // Crystal turquoise water interior
      const wx = tx + 5, wy = ty + 5, ww = tw - 10, wh = th - 10;
      const wg = ctx.createLinearGradient(0, wy, 0, wy + wh);
      wg.addColorStop(0, dayTime === 'night' ? '#2c7696' : '#6ed6eb');
      wg.addColorStop(0.55, dayTime === 'night' ? '#1e5875' : '#3ca8c7');
      wg.addColorStop(1, dayTime === 'night' ? '#163f57' : '#287a99');
      ctx.fillStyle = wg;
      ctx.fillRect(wx, wy, ww, wh);

      // Sandy pebble floor & tiny mossy rocks
      drawPixelRect(wx, wy + wh - 6, ww, 6, '#d9be86');
      drawPixelRect(wx, wy + wh - 6, ww, 2, '#f0dbb0');
      drawPixelRect(wx + 12, wy + wh - 8, 10, 4, '#6e8c78');
      drawPixelRect(wx + 66, wy + wh - 8, 12, 5, '#86998a');

      // Swaying pixel seagrass
      [10, 26, 74, 84].forEach((ox, idx) => {
        const sw = Math.round(Math.sin(time * 2.4 + idx * 1.3) * 1.5);
        const h = idx % 2 === 0 ? 15 : 11;
        for (let k = 0; k < h; k += 3) {
          drawPixelRect(wx + ox + (k > 6 ? sw : 0), wy + wh - 7 - k, 3, 3, k % 6 === 0 ? '#54b862' : '#7ae07c');
        }
      });

      // Live swimming pixel fish!
      if (aquariumSwimmers.length > 0) {
        for (let i = 0; i < aquariumSwimmers.length; i++) {
          const sw = aquariumSwimmers[i];
          const fx = wx + Math.max(10, Math.min(ww - 10, sw.x));
          const fy = wy + Math.max(8, Math.min(wh - 10, sw.y + Math.sin(sw.phase * 0.7) * sw.bobAmp));
          drawPixelFish(ctx, sw.fish, fx, fy, 1.05, sw.vx >= 0 ? 1 : -1, sw.phase);
        }
      } else {
        // Cozy empty-tank hint shimmer + tiny starter ripple
        ctx.fillStyle = 'rgba(255, 252, 232, 0.85)';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('点我放鱼 🐠', wx + ww * 0.5, wy + wh * 0.48);
      }

      // 3 rising pixel air bubbles
      for (let b = 0; b < 3; b++) {
        const bt = (time * 0.55 + b * 0.34) % 1;
        const bx = wx + 18 + b * 28 + Math.sin(time * 3 + b) * 2;
        const by = wy + wh - 8 - bt * (wh - 12);
        drawPixelRect(bx, by, 2, 2, 'rgba(230, 252, 255, 0.82)');
      }

      // Crisp diagonal glass shine + tiny top badge
      ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.fillRect(wx + 4, wy + 2, 10, 2);
      ctx.fillRect(wx + 2, wy + 5, 4, 8);
      // Warm brass corner studs
      drawPixelRect(tx + 2, ty + 2, 3, 3, '#f0ca78');
      drawPixelRect(tx + tw - 5, ty + 2, 3, 3, '#f0ca78');
    }

    function drawBalconyGlow() {
      if (currentMap !== 'balcony') return;
      const isDark = (dayTime === 'night' || dayTime === 'sunset');
      if (!isDark) return;
      const k = dayTime === 'night' ? 1.0 : 0.52;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      // 0. Soft turquoise aquarium nightlight glow!
      const aq = ctx.createRadialGradient(589, 468, 8, 589, 468, 72);
      aq.addColorStop(0, `rgba(110, 224, 245, ${(0.34 * k).toFixed(2)})`);
      aq.addColorStop(1, 'rgba(80, 180, 220, 0)');
      ctx.fillStyle = aq;
      ctx.beginPath(); ctx.arc(589, 468, 72, 0, Math.PI * 2); ctx.fill();
      // 1. Railing string lights warm halos when switched ON
      if (decor.balconyLampOn) {
        const posts = [94, 206, 326, 434, 552, 696];
        for (let s = 0; s < posts.length - 1; s++) {
          const x1 = posts[s], x2 = posts[s + 1];
          for (let m = 0; m < 2; m++) {
            const t = m === 0 ? 0.33 : 0.67;
            const gx = x1 + (x2 - x1) * t;
            const gy = 278;
            const tw = 0.92 + 0.08 * Math.sin(time * 3.0 + s * 1.4 + m * 2.1);
            const r = (36 + 16 * k) * tw;
            const gr = ctx.createRadialGradient(gx, gy, 2, gx, gy, r);
            gr.addColorStop(0, `rgba(255, 228, 138, ${0.68 * k})`);
            gr.addColorStop(0.5, `rgba(255, 186, 92, ${0.26 * k})`);
            gr.addColorStop(1, 'rgba(255, 170, 70, 0)');
            ctx.fillStyle = gr;
            ctx.beginPath(); ctx.arc(gx, gy, r, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      // 2. Cozy warm candle glow on the tea table
      const cr = 34 * (0.94 + 0.06 * Math.sin(time * 5.2));
      const cgr = ctx.createRadialGradient(393, 414, 2, 393, 414, cr);
      cgr.addColorStop(0, `rgba(255, 224, 132, ${0.58 * k})`);
      cgr.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.fillStyle = cgr;
      ctx.beginPath(); ctx.arc(393, 414, cr, 0, Math.PI * 2); ctx.fill();

      // 3. Miniature yard mushroom lamps & floating pond lantern glinting warmly below!
      if (decor.farmLampOn) {
        [[252, 212], [362, 208], [476, 208], [556, 194]].forEach(([lx, ly], idx) => {
          const r = 16 * (0.9 + 0.1 * Math.sin(time * 2.5 + idx));
          const gr = ctx.createRadialGradient(lx, ly, 1, lx, ly, r);
          gr.addColorStop(0, `rgba(255, 226, 132, ${0.62 * k})`);
          gr.addColorStop(1, 'rgba(255, 180, 80, 0)');
          ctx.fillStyle = gr;
          ctx.beginPath(); ctx.arc(lx, ly, r, 0, Math.PI * 2); ctx.fill();
        });
      }
      const pgr = ctx.createRadialGradient(632, 224, 1, 632, 224, 14);
      pgr.addColorStop(0, `rgba(255, 230, 140, ${0.58 * k})`);
      pgr.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.fillStyle = pgr;
      ctx.beginPath(); ctx.arc(632, 224, 14, 0, Math.PI * 2); ctx.fill();

      // 4. Gentle fireflies drifting over the overlook & railing
      for (let i = 0; i < Math.min(8, fireflies.length); i++) {
        const f = fireflies[i];
        const fy = 152 + (f.y % 150);
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f.phase));
        if (dayTime === 'sunset' && a < 0.65) continue;
        ctx.fillStyle = `rgba(255, 240, 120, ${a * 0.28})`;
        ctx.beginPath(); ctx.arc(f.x, fy, f.r * 2.8, 0, Math.PI * 2); ctx.fill();
        drawPixelRect(f.x - 1, fy - 1, 3, 3, `rgba(255, 250, 175, ${a})`);
      }
      ctx.restore();
    }

    // ==================== v23 INDEPENDENT COZY KITCHEN SPACE & COOKING GAMEPLAY ====================
    const kitchenState = {
      phase: 'idle',    // 'idle' | 'walking_stove' | 'cooking' | 'serving' | 'eating'
      timer: 0,
      steamCd: 0,
      sizzleCd: 0,
      dish: null        // { id, name, icon, color, accent, bond, leaves }
    };
    let kitchenStaticCanvas = null;

    function exitKitchenDining(silent) {
      if (kitchenState.phase === 'eating') {
        kitchenState.phase = 'idle';
        kitchenState.timer = 0;
        actor.x = 468; actor.y = 456;
        actor.tx = 468; actor.ty = 456;
        callbacks.onLeaveKitchenTable(!!silent);
      } else if (kitchenState.phase !== 'idle') {
        kitchenState.phase = 'idle';
        kitchenState.timer = 0;
        kitchenState.dish = null;
      }
    }

    function hitKitchenDecor(pt) {
      if (hitRect(pt, HOTSPOTS.kitchenStove)) {
        return { kind: 'kitchen_stove', rx: 472, ry: 274 };
      }
      if (hitRect(pt, HOTSPOTS.kitchenTable)) {
        return { kind: 'kitchen_table', rx: 556, ry: 426 };
      }
      return null;
    }

    function onKitchenDecorTap(hit) {
      if (hit.kind === 'kitchen_stove') {
        if (kitchenState.phase === 'cooking' || kitchenState.phase === 'serving') {
          spawnBurst(472, 232, '🔥 正在小火慢炖中～', '#d97a26');
          return;
        }
        if (kitchenState.phase === 'eating') exitKitchenDining(true);
        const dish = callbacks.onKitchenCookRequest();
        if (!dish) return;
        kitchenState.dish = dish;
        kitchenState.phase = 'walking_stove';
        kitchenState.timer = 0;
        startWalkTo(ACT_SPOTS.kitchen.stove.x, ACT_SPOTS.kitchen.stove.y);
        actor.tapRing = { x: ACT_SPOTS.kitchen.stove.x, y: ACT_SPOTS.kitchen.stove.y, life: 0.55 };
        callbacks.playSfx('step');
        return;
      }
      if (hit.kind === 'kitchen_table') {
        if (kitchenState.phase === 'eating') {
          spawnBurst(556, 378, '😋 好香好满足 +1💚', '#4a8b5f');
          spawnParticles(556, 404, 8, '#ff9eb5', 90, -100, -35, 4, 0.75);
          callbacks.onKitchenEatBite(kitchenState.dish);
          return;
        }
        if (kitchenState.phase === 'cooking' || kitchenState.phase === 'serving') {
          spawnBurst(556, 386, '🍳 马上出锅端上桌啦～', '#c97a28');
          return;
        }
        // If idle, tapping table when a dish was already cooked or just sitting down prompts cooking!
        startWalkTo(ACT_SPOTS.kitchen.dining.x, ACT_SPOTS.kitchen.dining.y);
        actor.tapRing = { x: ACT_SPOTS.kitchen.dining.x, y: ACT_SPOTS.kitchen.dining.y, life: 0.55 };
        spawnBurst(556, 386, '🍽️ 点灶台就能开火做菜哦', '#4a8b5f');
        callbacks.playSfx('step');
      }
    }

    function callCatsToKitchenTable() {
      const spots = [
        { x: 472, y: 468 },
        { x: 556, y: 492 },
        { x: 636, y: 468 }
      ];
      cats.forEach((c, idx) => {
        const sp = spots[idx % spots.length];
        if (c.zone !== 'kitchen') {
          c.zone = 'kitchen';
          c.x = 278 + idx * 24;
          c.y = 500;
        }
        c.tx = sp.x;
        c.ty = sp.y;
        c.pause = 6.5;
        c.hop = 1.0;
      });
    }

    function updateKitchen(dt) {
      if (currentMap !== 'kitchen') return;
      if (kitchenState.phase === 'walking_stove') {
        kitchenState.timer += dt;
        const arrived = !actor.moving || Math.hypot(actor.x - ACT_SPOTS.kitchen.stove.x, actor.y - ACT_SPOTS.kitchen.stove.y) < 16 || kitchenState.timer > 3.2;
        if (arrived) {
          actor.x = ACT_SPOTS.kitchen.stove.x;
          actor.y = ACT_SPOTS.kitchen.stove.y;
          actor.tx = actor.x; actor.ty = actor.y;
          actor.moving = false;
          actor.facing = 1;
          kitchenState.phase = 'cooking';
          kitchenState.timer = 0;
          kitchenState.steamCd = 0;
          kitchenState.sizzleCd = 0;
          spawnBurst(472, 224, `🔥 开火做 ${kitchenState.dish.icon} ${kitchenState.dish.name}…`, '#d4741a');
          callbacks.playSfx('sizzle');
        }
      } else if (kitchenState.phase === 'cooking') {
        kitchenState.timer += dt;
        kitchenState.steamCd -= dt;
        kitchenState.sizzleCd -= dt;
        if (kitchenState.steamCd <= 0) {
          kitchenState.steamCd = 0.14;
          particles.push({
            kind: 'smoke',
            x: 454 + (Math.random() - 0.5) * 34,
            y: 258,
            vx: (Math.random() - 0.5) * 14,
            vy: -30 - Math.random() * 18,
            size: 5 + Math.random() * 4,
            life: 0.95,
            maxLife: 0.95
          });
        }
        if (kitchenState.sizzleCd <= 0) {
          kitchenState.sizzleCd = 0.42;
          spawnParticles(472, 266, 4, '#ffd466', 68, -75, -25, 3, 0.45);
          if (kitchenState.timer < 2.1) callbacks.playSfx('sizzle');
        }
        if (kitchenState.timer >= 2.4) {
          kitchenState.phase = 'serving';
          kitchenState.timer = 0;
          spawnBurst(472, 224, `✨ ${kitchenState.dish.icon} 出锅啦！`, '#3d824b');
          startWalkTo(ACT_SPOTS.kitchen.dining.x, ACT_SPOTS.kitchen.dining.y);
          callCatsToKitchenTable();
        }
      } else if (kitchenState.phase === 'serving') {
        kitchenState.timer += dt;
        const arrived = !actor.moving || Math.hypot(actor.x - ACT_SPOTS.kitchen.dining.x, actor.y - ACT_SPOTS.kitchen.dining.y) < 16 || kitchenState.timer > 3.0;
        if (arrived) {
          actor.x = ACT_SPOTS.kitchen.dining.x;
          actor.y = ACT_SPOTS.kitchen.dining.y;
          actor.tx = actor.x; actor.ty = actor.y;
          actor.moving = false;
          actor.facing = 1;
          kitchenState.phase = 'eating';
          kitchenState.timer = 0;
          kitchenState.steamCd = 0;
          decor.kitchenCooked = (decor.kitchenCooked || 0) + 1;
          spawnBurst(556, 372, `${kitchenState.dish.icon} 开动啦！+${kitchenState.dish.bond}💚`, '#3d824b');
          spawnParticles(556, 404, 12, '#ff9eb5', 110, -110, -40, 4, 0.85);
          cats.forEach(c => { if (c.zone === 'kitchen') c.hop = 1.0; });
          callbacks.onKitchenMealServed(kitchenState.dish);
        }
      } else if (kitchenState.phase === 'eating') {
        kitchenState.timer += dt;
        kitchenState.steamCd -= dt;
        if (kitchenState.steamCd <= 0) {
          kitchenState.steamCd = 0.34;
          particles.push({
            kind: 'smoke',
            x: 556 + (Math.random() - 0.5) * 14,
            y: 404,
            vx: (Math.random() - 0.5) * 8,
            vy: -20 - Math.random() * 10,
            size: 4,
            life: 0.85,
            maxLife: 0.85
          });
        }
      }
    }

    // Build cached 800x600 static kitchen base canvas ONCE for silky 60fps mobile rendering!
    // v24 Fresh Botanical Wood-and-Sage Restyle (exact same layout & hotspots, airy sunlit green/cream/natural-wood palette!)
    function ensureKitchenStaticCanvas() {
      if (kitchenStaticCanvas) return kitchenStaticCanvas;
      const oc = document.createElement('canvas');
      oc.width = MAP_W; oc.height = MAP_H;
      const g = oc.getContext('2d');
      g.imageSmoothingEnabled = false;
      const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };

      // 1. Soft warm oak surround backdrop
      rect(0, 0, MAP_W, MAP_H, '#4a2e1a');

      // 2. Outer natural honey-birch timber framing around the kitchen interior (x=48..752, y=36..560)
      rect(44, 32, 712, 532, '#5e3d22');
      rect(48, 36, 704, 524, '#c79358');
      rect(52, 40, 696, 516, '#e3ba82');
      rect(60, 48, 680, 500, '#7d542e');

      // 3. Airy Cream-White Beadboard Kitchen Wall (x=64..736, y=52..254) — bright, clean, fresh!
      rect(64, 52, 672, 202, '#f6f0e1');
      // Subtle vertical cream-linen beadboard planking for tactile cottage charm
      for (let wx = 80; wx < 736; wx += 18) {
        rect(wx, 52, 1, 202, 'rgba(182, 166, 138, 0.24)');
        rect(wx + 1, 52, 1, 202, 'rgba(255, 253, 245, 0.55)');
      }
      // Natural light-oak upper crown molding rail along ceiling
      rect(64, 52, 672, 7, '#cfa066');
      rect(64, 58, 672, 2, '#a37542');
      // Soft sage-mint dado trim line separating cream wall from lower counter line
      rect(64, 246, 672, 8, '#dcebd5');

      // Fresh Mint-Sage & Pearl-Cream Ceramic Tile Backsplash behind sink & stove (x=214..554, y=192..258)
      rect(213, 190, 342, 68, '#8fae8c');
      for (let ty = 192; ty < 256; ty += 12) {
        for (let tx = 216; tx < 552; tx += 12) {
          const alt = ((Math.floor((tx - 216) / 12) + Math.floor((ty - 192) / 12)) & 1) === 0;
          const tileCol = alt ? '#faf8f0' : (((tx + ty) % 24 === 0) ? '#d6ebd2' : '#e3f0df');
          rect(tx, ty, 11, 11, tileCol);
          rect(tx + 1, ty + 1, 4, 2, 'rgba(255, 255, 255, 0.55)'); // crisp ceramic glaze glint
        }
      }

      // 4. Airy Cream-White & Soft Sage-Green Checkered Kitchen Floor (x=64..736, y=254..544)
      const tile = 22;
      for (let ty = 254; ty < 544; ty += tile) {
        for (let tx = 64; tx < 736; tx += tile) {
          const alt = ((Math.floor((tx - 64) / tile) + Math.floor((ty - 254) / tile)) & 1) === 0;
          rect(tx, ty, tile, tile, alt ? '#f5f2e4' : '#dcead5');
          rect(tx, ty, tile, 1, 'rgba(134, 166, 130, 0.22)');
          rect(tx, ty, 1, tile, 'rgba(134, 166, 130, 0.18)');
        }
      }
      // Subtle sunlit ambient shadow along cabinet plinths
      rect(64, 254, 672, 8, 'rgba(92, 112, 86, 0.14)');

      // 5. Left: Iconic Retro Mint-Green Cottage Refrigerator (x=96..196, y=126..328)
      rect(96, 324, 104, 10, 'rgba(66, 94, 68, 0.20)');
      rect(96, 126, 100, 202, '#416950');
      rect(100, 130, 92, 194, '#92cfa3');  // fresh pastel mint enamel
      rect(102, 132, 88, 12, '#c5ecd0');   // rounded sunlit top sheen
      rect(100, 204, 92, 4, '#669e77');    // freezer/fridge seam
      rect(102, 132, 9, 190, 'rgba(255, 255, 245, 0.24)');
      // Warm brushed-brass handles
      rect(176, 152, 6, 34, '#8a622a');
      rect(177, 154, 4, 30, '#f0ca78');
      rect(176, 222, 6, 48, '#8a622a');
      rect(177, 224, 4, 44, '#f0ca78');
      // Cute cream grocery sticky note & pink heart + clover magnet on fridge door
      rect(118, 156, 24, 22, '#fff7cc');
      rect(122, 162, 15, 2, '#9e8448');
      rect(122, 168, 11, 2, '#9e8448');
      rect(127, 153, 6, 6, '#f094ab');
      rect(146, 166, 10, 10, '#6db368'); // tiny green clover magnet
      rect(149, 169, 4, 4, '#c7f0b6');
      // Lush terracotta potted trailing herb perched on top of fridge
      rect(124, 108, 28, 18, '#c9764e');
      rect(121, 104, 34, 6, '#e08e65');
      rect(122, 86, 32, 18, '#4e9649');
      rect(128, 78, 20, 12, '#78c464');
      rect(134, 75, 10, 6, '#a8e38a');
      // Small trailing leaf sprig draping over left fridge top edge
      rect(116, 104, 8, 12, '#5ca854');
      rect(112, 114, 7, 9, '#7ac468');

      // 6. Upper Natural Light-Wood Wall Cabinets with Airy Glass Doors (x=220..384, y=72..164)
      rect(220, 72, 164, 92, '#7d542e');
      rect(224, 76, 156, 84, '#d9ab72');   // warm natural light birch/oak
      rect(224, 76, 156, 5, '#efd09e');    // sunlit top trim
      [230, 306].forEach((cx, idx) => {
        rect(cx, 84, 68, 68, '#9e6f3d');
        rect(cx + 4, 88, 60, 60, '#edf2e6'); // bright sunlit glass cabinet interior!
        rect(cx + 4, 118, 60, 4, '#cfa066');
        if (idx === 0) {
          rect(cx + 10, 104, 22, 14, '#fffaf0'); // stacked cream ceramic bowls
          rect(cx + 12, 98, 18, 6, '#88bf80');   // sage bowl on top
          rect(cx + 38, 94, 16, 24, '#e6f5ea');  // clear glass matcha jar
          rect(cx + 40, 103, 12, 13, '#72b868');
          rect(cx + 39, 91, 14, 4, '#cfa066');   // bamboo lid
          rect(cx + 12, 132, 18, 14, '#f7cfd9'); // pastel blush mug
          rect(cx + 36, 128, 18, 18, '#fff7e2'); // cream milk pitcher
        } else {
          rect(cx + 10, 96, 16, 22, '#faf0d7');  // glass oats jar
          rect(cx + 11, 93, 14, 4, '#cfa066');
          rect(cx + 32, 100, 22, 18, '#88bf80'); // sage tea caddy
          rect(cx + 36, 106, 14, 6, '#f6f0e1');
          rect(cx + 12, 132, 42, 12, '#fffaf0'); // stacked white dinner plates
          rect(cx + 14, 128, 38, 4, '#92c48c');
        }
        // Subtle sunlit glass reflection
        rect(cx + 8, 92, 6, 50, 'rgba(255, 255, 255, 0.36)');
      });

      // 7. Brass Wall Rail Beneath Cabinets: Copper Pot, Sage Skillet & Lush Dried Flowers/Herb Bundles (x=224..382, y=168..214)
      rect(226, 170, 152, 3, '#a67b3e');
      rect(226, 170, 152, 1, '#e8c474');
      // Hanging warm copper saucepan
      rect(244, 173, 4, 14, '#7d4a22');
      rect(236, 186, 20, 16, '#8c4c24');
      rect(238, 188, 16, 12, '#e39054');
      rect(240, 190, 6, 4, '#fac28e');
      // Hanging sage-enamel mini pan
      rect(278, 173, 4, 12, '#4a694c');
      rect(270, 184, 20, 18, '#4a694c');
      rect(272, 186, 16, 14, '#88b888');
      rect(274, 188, 6, 5, '#b5dbb2');
      // Lush hanging dried lavender, chamomile & rose-herb bundles
      [[312, '#5c9c52', '#c8a6e8'], [340, '#6db05c', '#f7cf6a'], [366, '#4f8f4a', '#f5a8c0']].forEach(([hx, leaf, fl]) => {
        rect(hx, 173, 2, 9, '#b88a52');
        rect(hx - 7, 181, 16, 22, leaf);
        rect(hx - 5, 185, 12, 15, '#7cc26b');
        rect(hx - 6, 196, 5, 5, fl);
        rect(hx + 2, 198, 5, 5, fl);
        rect(hx - 1, 201, 4, 4, '#fff8de');
        rect(hx - 3, 180, 8, 3, '#e3ba78'); // natural raffia bow
      });

      // 8. Sage-Green Lower Cabinets + Natural Light-Oak Butcher-Block Counter + White Farmhouse Sink (x=212..392, y=236..328)
      rect(212, 324, 182, 10, 'rgba(66, 94, 68, 0.20)');
      rect(212, 236, 180, 92, '#587858');   // crisp sage outline
      rect(216, 240, 172, 24, '#e3b67a');   // bright natural honey-oak countertop
      rect(216, 240, 172, 5, '#f4d8a6');    // sunlit wood top bevel
      rect(216, 264, 172, 60, '#8db88b');   // fresh sage-green lower cabinetry!
      // Framed sage-green shaker cabinet doors with warm wood knobs
      [224, 304].forEach(dx => {
        rect(dx, 272, 72, 46, '#719c70');
        rect(dx + 3, 275, 66, 40, '#a3cca0');
        rect(dx + 6, 278, 60, 34, '#94bf91');
        rect(dx + 32, 283, 8, 5, '#d6a468');
        rect(dx + 33, 284, 6, 2, '#f2d29e');
      });
      // Sparkling white ceramic farmhouse sink + warm brass gooseneck faucet
      rect(254, 238, 78, 36, '#9cb09c');
      rect(257, 241, 72, 30, '#ffffff');
      rect(261, 245, 64, 18, '#d4ebe8');
      rect(263, 247, 60, 14, '#edf7f6');
      rect(290, 224, 6, 20, '#bd9042');
      rect(290, 222, 14, 5, '#f0ca78');
      rect(300, 226, 4, 7, '#f0ca78');
      // Light wooden cutting board with fresh cherry tomatoes & basil sprigs
      rect(340, 244, 38, 16, '#cfa066');
      rect(342, 246, 34, 12, '#ebd09e');
      rect(348, 248, 8, 7, '#eb5c4d');
      rect(360, 248, 11, 6, '#5ea854');
      rect(364, 246, 5, 4, '#8ad476');

      // 9. Cream-White & Light-Oak Range Hood + Open Botanical Glass-Jar Shelf + Cream-Sage Stove (x=398..546)
      // Cream plaster cottage range hood with natural light-oak trim mantle (y=72..136)
      rect(404, 72, 136, 62, '#8c6b48');
      rect(408, 76, 128, 46, '#faf4e6');   // airy cream hood body
      rect(410, 78, 124, 6, '#ffffff');
      rect(406, 122, 132, 12, '#cfa066');  // natural oak mantle trim
      rect(408, 124, 128, 4, '#ebd09e');
      // Open natural-wood floating shelf with glass jars & lively mini potted green plant (y=144..176)
      rect(408, 166, 128, 8, '#9e6f3d');
      rect(410, 166, 124, 4, '#e3b67a');
      // Glass jars filled with matcha, strawberries, oats & honey + cute trailing green succulent on shelf!
      [[416, '#84c472'], [438, '#f094a4'], [460, '#f5d47a'], [482, '#e6f5ea']].forEach(([sx, fill]) => {
        rect(sx, 149, 14, 17, '#a6bfab');
        rect(sx + 2, 151, 10, 13, '#f7faf5');
        rect(sx + 2, 155, 10, 9, fill);
        rect(sx + 1, 146, 12, 4, '#cfa066'); // wooden lid
      });
      // Mini green trailing plant on right end of open shelf
      rect(508, 155, 16, 11, '#c9764e');
      rect(506, 153, 20, 3, '#e08e65');
      rect(507, 142, 18, 12, '#58a350');
      rect(511, 138, 10, 7, '#8ad476');
      rect(522, 156, 6, 12, '#6cb85e');

      // Cream & Sage Enamel Cottage Stove (x=398..546, y=226..328)
      rect(398, 324, 150, 10, 'rgba(66, 94, 68, 0.20)');
      rect(398, 226, 148, 102, '#4a5c4c');
      rect(402, 230, 140, 32, '#474f48'); // sleek matte slate-charcoal stovetop
      rect(402, 262, 140, 62, '#faf5e8'); // bright cream enamel stove body
      rect(406, 266, 132, 12, '#d5e6d1'); // soft sage control strip
      [420, 444, 496, 520].forEach(kx => rect(kx, 269, 6, 6, '#587858'));
      // Oven door window with brushed brass handle
      rect(418, 284, 108, 34, '#8db88b');
      rect(424, 290, 96, 22, '#3d453f');
      rect(428, 293, 88, 4, 'rgba(255, 250, 230, 0.14)');
      rect(428, 286, 88, 3, '#e8bf6b');
      // Burners
      rect(420, 236, 38, 20, '#2e332f');
      rect(486, 236, 38, 20, '#2e332f');

      // 10. Right: Sunlit Natural-Oak Kitchen Window Frame + Cream-White Sideboard Counter (x=572..716)
      rect(572, 78, 144, 160, '#7d542e');
      rect(576, 82, 136, 152, '#d6a468');
      rect(578, 84, 132, 4, '#efd09e');
      // Natural wood windowsill
      rect(568, 232, 152, 12, '#9e6f3d');
      rect(570, 234, 148, 6, '#e3b67a');

      // Lower Cream-White & Sage Sideboard Counter under window + Kettle, Bread Basket & Mini Plant
      rect(572, 324, 146, 10, 'rgba(66, 94, 68, 0.18)');
      rect(572, 260, 144, 68, '#718c6e');
      rect(576, 264, 136, 16, '#e3b67a'); // natural light-oak top
      rect(576, 264, 136, 4, '#f4d8a6');
      rect(576, 280, 136, 44, '#f5efe0'); // bright cream cabinetry
      rect(584, 286, 56, 32, '#dcead5');  // soft sage inset panels
      rect(648, 286, 56, 32, '#dcead5');
      rect(609, 292, 6, 4, '#cfa066');
      rect(673, 292, 6, 4, '#cfa066');
      // Sage-green enamel tea kettle on left side of sideboard
      rect(586, 248, 24, 18, '#466e4c');
      rect(588, 250, 20, 14, '#88c488');
      rect(592, 245, 12, 4, '#669e68');
      rect(610, 252, 6, 8, '#466e4c');
      rect(581, 253, 6, 4, '#88c488');
      // Woven basket with warm croissants/buns & bright strawberries/apple
      rect(632, 252, 44, 14, '#966536');
      rect(635, 254, 38, 10, '#deb072');
      rect(639, 247, 14, 9, '#f0be72');
      rect(642, 248, 8, 3, '#fff0c2');
      rect(655, 248, 12, 8, '#eb5c52');
      rect(660, 245, 4, 4, '#5fa854');
      // Tiny glass herb jar + succulent on right end of sideboard
      rect(686, 250, 18, 16, '#f7f5eb');
      rect(688, 254, 14, 10, '#b8e0b2');
      rect(689, 242, 12, 10, '#62ad56');
      rect(692, 239, 6, 5, '#96dc7e');

      // 11. Two Warm Woven-Rattan / Cream Ceiling Pendant Lamps (x=384 & x=556, hanging from top oak rail!)
      [384, 556].forEach(lx => {
        rect(lx - 1, 56, 2, 20, '#8c6236');       // cord
        rect(lx - 10, 74, 20, 4, '#b88448');      // wooden lamp neck
        rect(lx - 16, 78, 32, 11, '#8c6236');     // dome shade outline
        rect(lx - 14, 79, 28, 9, '#f7ebd0');      // warm cream-linen shade
        rect(lx - 12, 80, 24, 3, '#fffaf0');      // top sheen
        rect(lx - 6, 87, 12, 4, '#ffe694');       // warm glowing bulb tip
      });

      // 12. Bottom-Left Return Archway to Living Room ('🪵 回屋里', x=212..332, y=528..598)
      rect(208, 524, 128, 76, '#5c3b1e');
      rect(212, 528, 12, 72, '#b88248');
      rect(214, 528, 5, 72, '#e3b67a');
      rect(320, 528, 12, 72, '#b88248');
      rect(322, 528, 5, 72, '#e3b67a');
      rect(224, 528, 96, 72, '#c79358');
      for (let py = 534; py < 596; py += 16) {
        rect(224, py, 96, 2, '#9c6b38');
      }
      // Fresh sage-and-cream woven mat inside return doorway
      rect(236, 498, 72, 22, '#6e8c6a');
      rect(239, 501, 66, 16, '#f6f0de');
      rect(242, 504, 60, 3, '#7eb576');
      rect(242, 511, 60, 3, '#7eb576');

      kitchenStaticCanvas = oc;
      return oc;
    }

    function drawKitchenDynamicWindowAndStove() {
      // 1. Dynamic 24h sky & seasonal outdoor foliage in sunlit oak kitchen window (x=584..704, y=90..226)
      const wx = 584, wy = 90, ww = 120, wh = 136;
      const sg = ctx.createLinearGradient(0, wy, 0, wy + wh);
      if (dayTime === 'night') {
        sg.addColorStop(0, '#18284e'); sg.addColorStop(1, '#284270');
      } else if (dayTime === 'sunset') {
        sg.addColorStop(0, '#d4746a'); sg.addColorStop(0.55, '#f5a96b'); sg.addColorStop(1, '#ffdc96');
      } else if (season === 'winter') {
        sg.addColorStop(0, '#9cc4e2'); sg.addColorStop(0.65, '#d5eaf6'); sg.addColorStop(1, '#eef5fa');
      } else {
        sg.addColorStop(0, '#8ad2f5'); sg.addColorStop(0.62, '#cceffc'); sg.addColorStop(1, '#ecf7df');
      }
      ctx.fillStyle = sg;
      ctx.fillRect(wx, wy, ww, wh);
      // Seasonal sunlit garden treetops outside kitchen window
      let treeCol = '#5ca349', treeHi = '#88cc64', treeDk = '#3b7030';
      if (dayTime === 'night') {
        treeCol = '#1e4230'; treeHi = '#2d5c43'; treeDk = '#142c20';
      } else if (dayTime === 'sunset') {
        treeCol = season === 'autumn' ? '#b85b2c' : '#547d3d';
        treeHi = season === 'autumn' ? '#e38a42' : '#78a34d';
        treeDk = '#3c4f28';
      } else if (season === 'autumn') {
        treeCol = '#c46a2c'; treeHi = '#e89d42'; treeDk = '#87421c';
      } else if (season === 'winter') {
        treeCol = '#56786b'; treeHi = '#e8f1f5'; treeDk = '#365248';
      }
      pxEll(wx + 24, wy + 110, 34, 30, treeDk, 2);
      pxEll(wx + 90, wy + 106, 38, 34, treeDk, 2);
      pxEll(wx + 24, wy + 108, 30, 26, treeCol, 2);
      pxEll(wx + 88, wy + 104, 34, 30, treeCol, 2);
      pxEll(wx + 56, wy + 118, 38, 24, treeHi, 2);
      if (season === 'spring' && dayTime !== 'night') {
        [[wx + 18, wy + 96], [wx + 32, wy + 102], [wx + 82, wy + 92], [wx + 98, wy + 100], [wx + 58, wy + 108]].forEach(([bx, by]) => {
          drawPixelRect(bx, by, 5, 4, '#f7b8ca');
          drawPixelRect(bx + 1, by, 2, 2, '#ffe4ec');
        });
      }
      if (dayTime === 'night') {
        drawPixelRect(wx + 26, wy + 22, 3, 3, '#fff9c4');
        drawPixelRect(wx + 82, wy + 34, 3, 3, '#fff9c4');
        drawPixelRect(wx + 58, wy + 18, 4, 4, '#fff4a8');
      }
      // Subtle diagonal glass pane reflection
      ctx.save();
      ctx.fillStyle = dayTime === 'night' ? 'rgba(200, 224, 255, 0.06)' : 'rgba(255, 255, 245, 0.16)';
      ctx.beginPath();
      ctx.moveTo(wx + 8, wy); ctx.lineTo(wx + 26, wy); ctx.lineTo(wx + 6, wy + 64); ctx.lineTo(wx, wy + 64);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      // Beveled honey-oak window mullions matching map_interior.webp window style
      drawPixelRect(wx + 56, wy, 9, wh, '#4a2a15');
      drawPixelRect(wx + 58, wy, 5, wh, '#c99054');
      drawPixelRect(wx + 58, wy, 2, wh, '#e8bc84');
      drawPixelRect(wx, wy + 62, ww, 9, '#4a2a15');
      drawPixelRect(wx, wy + 64, ww, 5, '#c99054');
      drawPixelRect(wx, wy + 64, ww, 2, '#e8bc84');
      // Lush cascading green pothos vines draped gracefully from top of kitchen window
      const sw = Math.sin(time * 1.4) * 1.5;
      const drawVineStrand = (sx, len) => {
        for (let k = 0; k < len; k += 8) {
          const lx = sx + Math.sin(k * 0.14 + time * 1.2) * 2.2 + sw * (k / len);
          const ly = wy + 4 + k;
          leafBlob(Math.round(lx), Math.round(ly), 4.2, 3.4, k % 16 === 0 ? PAL_OLIVE : PAL_DEEP);
        }
      };
      drawVineStrand(wx + 12, 54);
      drawVineStrand(wx + 32, 36);
      drawVineStrand(wx + 90, 40);
      drawVineStrand(wx + 108, 56);
      // 3 vibrant basil, mint & flowering herb terracotta pots perched right on the sunny kitchen sill
      [[590, PAL_OLIVE, '#fff4a8'], [634, PAL_SAGE, '#ffd0dc'], [676, PAL_DEEP, '#fff8d4']].forEach(([px, pal, bud]) => {
        drawPixelRect(px - 1, 217, 20, 15, '#4d2515');
        drawPixelRect(px, 218, 18, 13, '#c4683e');
        drawPixelRect(px - 2, 214, 22, 5, '#4d2515');
        drawPixelRect(px - 1, 215, 20, 3, '#de855b');
        drawPixelRect(px + 2, 219, 4, 10, '#e6946c');
        leafBlob(px + 5, 210, 5.8, 4.8, pal);
        leafBlob(px + 13, 210, 5.8, 4.8, PAL_OLIVE);
        leafBlob(px + 9, 205, 6.2, 5.2, pal);
        drawPixelRect(px + 8, 202, 3, 3, bud);
      });

      // 2. Stove cookware + glowing flame & jiggling pan when cooking!
      const cooking = (kitchenState.phase === 'cooking');
      const jiggle = cooking ? Math.round(Math.sin(time * 28) * 1.5) : 0;
      if (cooking) {
        const glowA = 0.55 + 0.35 * Math.sin(time * 14);
        drawPixelRect(424, 240, 30, 12, `rgba(255, 148, 54, ${glowA.toFixed(2)})`);
        drawPixelRect(490, 240, 30, 12, `rgba(255, 162, 64, ${glowA.toFixed(2)})`);
      }
      // Warm copper simmering soup pot on left burner
      drawPixelRect(426, 224 + (cooking ? jiggle : 0), 26, 20, '#5e2f14');
      drawPixelRect(428, 226 + (cooking ? jiggle : 0), 22, 16, '#df884c');
      drawPixelRect(428, 224 + (cooking ? jiggle : 0), 22, 4, '#fac792');
      drawPixelRect(430, 229 + (cooking ? jiggle : 0), 5, 8, '#f7bc84');
      drawPixelRect(436, 220 + (cooking ? jiggle : 0), 6, 4, '#f0ca78');
      // Sleek cast-iron skillet on right burner
      drawPixelRect(488, 232 - jiggle, 32, 14, '#242925');
      drawPixelRect(491, 234 - jiggle, 26, 10, '#454e47');
      drawPixelRect(518, 237 - jiggle, 16, 4, '#242925');
      if (cooking && kitchenState.dish) {
        drawPixelRect(495, 236 - jiggle, 18, 6, kitchenState.dish.color || '#ffe066');
        drawPixelRect(500, 237 - jiggle, 8, 4, kitchenState.dish.accent || '#ff9944');
      }
    }

    // Y-sorted Volumetric Honey-Oak Kitchen Dining Table + Slatted Chairs + Seated Eating Chongbao & Rui!
    function drawKitchenDiningTable(st) {
      const cx = 556, cy = 426;
      const eating = (kitchenState.phase === 'eating');
      const chImg = images.kitchen_dining_chairs;
      const tbImg = images.kitchen_dining_table;
      const hasSprites = !!(imgOk('kitchen_dining_chairs') && imgOk('kitchen_dining_table'));

      if (hasSprites) {
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(chImg, cx - 88, cy - 44, 176, 88);
        ctx.restore();
      } else {
        // Fallback procedural chairs while sprite decodes
        ctx.fillStyle = 'rgba(54, 30, 14, 0.24)';
        ctx.beginPath(); ctx.ellipse(cx, cy + 28, 72, 16, 0, 0, Math.PI * 2); ctx.fill();
        drawPixelRect(cx - 66, cy - 18, 26, 38, '#734b26');
        drawPixelRect(cx - 63, cy - 15, 20, 16, '#cfa066');
        drawPixelRect(cx - 63, cy + 2, 20, 14, '#e3b67a');
        drawPixelRect(cx - 62, cy + 4, 18, 8, '#88bf80');
        drawPixelRect(cx + 40, cy - 18, 26, 38, '#734b26');
        drawPixelRect(cx + 43, cy - 15, 20, 16, '#cfa066');
        drawPixelRect(cx + 43, cy + 2, 20, 14, '#e3b67a');
        drawPixelRect(cx + 44, cy + 4, 18, 8, '#f7c5d2');
      }

      // If Chongbao is eating, render BOTH Chongbao (left chair) & Rui (right chair) eating happily together!
      if (eating) {
        const outfitKey = (st && st.outfit) || 'butler';
        const img = images['out_' + outfitKey] || images.out_butler;
        if (img && img.complete && img.naturalWidth) {
          const dw = 68, dh = 96;
          const bob = Math.sin(time * 4.5) * 1.5;
          ctx.drawImage(img, Math.round(cx - 56 - dw * 0.5), Math.round(cy + 20 - dh + bob), dw, dh);
        }
        const rImg = images['rui_' + outfitKey] || images.rui_default || images.rui_butler;
        if (rImg && rImg.complete && rImg.naturalWidth) {
          const rdh = 92;
          const rdw = Math.round(rImg.naturalWidth * (rdh / rImg.naturalHeight));
          const rBob = Math.sin(time * 4.5 + 1.4) * 1.5;
          ctx.save();
          ctx.translate(Math.round(cx + 58), Math.round(cy + 20 + rBob));
          ctx.scale(-1, 1);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(rImg, Math.round(-rdw * 0.5), -rdh, rdw, rdh);
          ctx.restore();
          drawRuiTag(cx + 58, cy + 24);
        }
      }

      if (hasSprites) {
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(tbImg, cx - 88, cy - 52, 176, 104);
        ctx.restore();
      } else {
        drawPixelRect(cx - 42, cy + 12, 8, 22, '#9e6f3d');
        drawPixelRect(cx + 34, cy + 12, 8, 22, '#9e6f3d');
        drawPixelRect(cx - 50, cy - 20, 100, 38, '#734b26');
        drawPixelRect(cx - 47, cy - 17, 94, 30, '#deb074');
        drawPixelRect(cx - 47, cy - 17, 94, 5, '#f2d29e');
      }

      // Freshly cooked steaming dish plate on table!
      if (kitchenState.dish && (eating || kitchenState.phase === 'serving')) {
        pxEll(cx - 1, cy - 4, 18, 11, '#ffffff', 2);
        pxEll(cx - 1, cy - 4, 14, 8, '#e6ede2', 2);
        pxEll(cx - 1, cy - 5, 11, 6, kitchenState.dish.color || '#ffe066', 2);
        drawPixelRect(cx - 4, cy - 7, 6, 4, kitchenState.dish.accent || '#ff9944');
        // Natural bamboo chopsticks beside both placemats
        drawPixelRect(cx - 34, cy + 2, 16, 2, '#7d5026');
        drawPixelRect(cx - 34, cy + 5, 16, 2, '#7d5026');
        drawPixelRect(cx + 22, cy + 2, 16, 2, '#7d5026');
        drawPixelRect(cx + 22, cy + 5, 16, 2, '#7d5026');
      } else {
        // Two fresh ceramic mugs resting on the woven placemats
        drawPixelRect(cx - 38, cy - 8, 10, 9, '#6e5c48');
        drawPixelRect(cx - 37, cy - 7, 8, 7, '#faf6e8');
        drawPixelRect(cx - 35, cy - 6, 4, 4, '#7ebc70'); // matcha tea
        drawPixelRect(cx + 28, cy - 6, 10, 9, '#7a4c59');
        drawPixelRect(cx + 29, cy - 5, 8, 7, '#f7cad6'); // blush cup
      }

      if (eating) {
        const mood = (st && st.mood) || 'happy';
        drawEmoteBubble(cx - 56, cy - 76, mood, 'kitchen_eating');
      }
    }

    function drawKitchenGlow() {
      if (currentMap !== 'kitchen') return;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      // Warm sunlit window beam streaming across the honey-oak kitchen floor
      if (dayTime === 'day') {
        const kb = ctx.createLinearGradient(644, 130, 520, 440);
        kb.addColorStop(0, 'rgba(255, 251, 218, 0.24)');
        kb.addColorStop(0.6, 'rgba(255, 246, 206, 0.10)');
        kb.addColorStop(1, 'rgba(255, 244, 196, 0)');
        ctx.fillStyle = kb;
        ctx.beginPath();
        ctx.moveTo(584, 110); ctx.lineTo(704, 110); ctx.lineTo(646, 440); ctx.lineTo(474, 440);
        ctx.closePath(); ctx.fill();
      }
      // Cozy warm-amber pendant lamp halos (aligned to x=392 & x=556)
      const pAlpha = dayTime === 'night' ? 0.44 : (dayTime === 'sunset' ? 0.32 : 0.15);
      [392, 556].forEach(lx => {
        const pg = ctx.createRadialGradient(lx, 98, 4, lx, 130, 128);
        pg.addColorStop(0, `rgba(255, 228, 152, ${pAlpha})`);
        pg.addColorStop(0.55, `rgba(255, 210, 124, ${(pAlpha * 0.45).toFixed(2)})`);
        pg.addColorStop(1, 'rgba(255, 196, 104, 0)');
        ctx.fillStyle = pg;
        ctx.beginPath(); ctx.arc(lx, 130, 128, 0, Math.PI * 2); ctx.fill();
      });
      // Soft warm stove & dining table ambiance when cooking or at dusk/night
      const k = dayTime === 'night' ? 0.48 : (dayTime === 'sunset' ? 0.34 : (kitchenState.phase === 'cooking' ? 0.42 : 0.08));
      if (k > 0.1) {
        const gr = ctx.createRadialGradient(472, 248, 6, 472, 248, 118);
        gr.addColorStop(0, `rgba(255, 218, 138, ${(0.52 * k).toFixed(2)})`);
        gr.addColorStop(1, 'rgba(255, 184, 96, 0)');
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(472, 248, 118, 0, Math.PI * 2); ctx.fill();

        const tg = ctx.createRadialGradient(556, 412, 6, 556, 412, 108);
        tg.addColorStop(0, `rgba(255, 228, 154, ${(0.44 * k).toFixed(2)})`);
        tg.addColorStop(1, 'rgba(255, 192, 108, 0)');
        ctx.fillStyle = tg;
        ctx.beginPath(); ctx.arc(556, 412, 108, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // ==================== v29 DEDICATED FISHING POND SCENE (WOODEN PIER, LOTUS, REEDS, SWIMMING FISH SHADOWS) ====================
    let pondStaticCanvas = null;
    let pondStaticMode = '';
    function ensurePondStaticCanvas() {
      const modeKey = dayTime;
      if (pondStaticCanvas && pondStaticMode === modeKey) return pondStaticCanvas;
      if (!pondStaticCanvas) {
        pondStaticCanvas = document.createElement('canvas');
        pondStaticCanvas.width = MAP_W;
        pondStaticCanvas.height = MAP_H;
      }
      pondStaticMode = modeKey;
      const b = pondStaticCanvas.getContext('2d');
      b.imageSmoothingEnabled = false;
      const pr = (x, y, w, h, col) => {
        b.fillStyle = col;
        b.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
      };
      const isNight = dayTime === 'night';
      const isSunset = dayTime === 'sunset';
      const isMorning = dayTime === 'morning';

      // 1. Sky Backdrop Gradient (y = 0..162)
      const sg = b.createLinearGradient(0, 0, 0, 162);
      if (isNight) {
        sg.addColorStop(0, '#0d1638'); sg.addColorStop(0.55, '#192a5e'); sg.addColorStop(1, '#283d73');
      } else if (isSunset) {
        sg.addColorStop(0, '#cf6458'); sg.addColorStop(0.5, '#f29e68'); sg.addColorStop(1, '#ffd999');
      } else if (isMorning) {
        sg.addColorStop(0, '#78c9e6'); sg.addColorStop(0.55, '#b8ebd9'); sg.addColorStop(1, '#ffe6ba');
      } else {
        sg.addColorStop(0, '#5db9eb'); sg.addColorStop(0.55, '#9cdff7'); sg.addColorStop(1, '#d7f4e2');
      }
      b.fillStyle = sg;
      b.fillRect(0, 0, MAP_W, 168);

      // 2. Distant Rolling Green Mountains & Lush Far-Bank Treeline (y = 104..216)
      const mFar  = isNight ? '#1b3048' : (isSunset ? '#6c6a5a' : (isMorning ? '#6ba983' : '#6ca87a'));
      const mMid  = isNight ? '#15362e' : (isSunset ? '#4e6c45' : (isMorning ? '#4d9658' : '#4a9252'));
      const mNear = isNight ? '#112c22' : (isSunset ? '#345730' : '#2d6f35');
      for (let hx = 0; hx < MAP_W; hx += 16) {
        const h1 = 44 + Math.round(Math.sin(hx * 0.009 + 0.7) * 18 + Math.cos(hx * 0.022) * 9);
        pr(hx, 158 - h1, 18, h1 + 28, mFar);
        const h2 = 26 + Math.round(Math.cos(hx * 0.014 + 0.5) * 12 + Math.sin(hx * 0.028) * 6);
        pr(hx, 164 - h2, 18, h2 + 28, mMid);
      }
      // Subtle distant cottage roof peek on upper-left hillside (world continuity with the yard!)
      const cRoof = isNight ? '#4c2c24' : '#b85c3a';
      const cWall = isNight ? '#4a3a2d' : '#c9935a';
      pr(136, 146, 36, 18, cWall);
      pr(132, 140, 44, 8, cRoof);
      pr(138, 134, 32, 6, cRoof);
      pr(146, 129, 16, 5, cRoof);
      pr(148, 151, 8, 8, isNight ? '#ffe082' : '#78b2cc');
      pr(160, 126, 6, 12, isNight ? '#3c3430' : '#7d695b');

      // Far grassy shoreline + dense pixel pine & willow trees (y = 160..216)
      const bankCol = isNight ? '#1d3f29' : (isSunset ? '#547838' : '#589c45');
      const bankHi  = isNight ? '#275235' : (isSunset ? '#73994a' : '#7ac259');
      pr(0, 166, MAP_W, 48, bankCol);
      for (let tx = 8; tx < MAP_W; tx += 28) {
        const th = 14 + Math.round(hash2(tx * 0.19) * 18);
        pr(tx - 4, 168 - th, 28, th + 14, mNear);
        pr(tx + 1, 164 - th, 18, Math.max(8, th - 2), isNight ? '#1c4430' : (isSunset ? '#497a3b' : '#438f44'));
        pr(tx + 5, 162 - th, 10, 6, isNight ? '#265c3f' : '#6cc25b');
      }
      // Curved mossy far edge dipping into pond water
      for (let ex = 0; ex < MAP_W; ex += 12) {
        const drop = 204 + Math.round(Math.sin(ex * 0.015) * 7 + Math.cos(ex * 0.036) * 4);
        pr(ex, 188, 14, drop - 188, bankHi);
        pr(ex, drop - 4, 14, 5, isNight ? '#163022' : '#3d7033');
        // Little white/yellow lakeside wildflowers
        if (hash2(ex * 0.31) > 0.72) {
          pr(ex + 4, drop - 12, 3, 3, hash2(ex) > 0.5 ? '#fff8d4' : '#ffb8cf');
        }
      }

      // 3. Wide Shimmering Pond Water (y = 202..600, 3 natural depth tones left->right!)
      const wg = b.createLinearGradient(220, 204, 720, 560);
      if (isNight) {
        wg.addColorStop(0, '#18445c'); wg.addColorStop(0.45, '#133752'); wg.addColorStop(1, '#0d2542');
      } else if (isSunset) {
        wg.addColorStop(0, '#4d9299'); wg.addColorStop(0.45, '#3b748c'); wg.addColorStop(1, '#2b5275');
      } else if (isMorning) {
        wg.addColorStop(0, '#5ac2b8'); wg.addColorStop(0.45, '#3a9eb5'); wg.addColorStop(1, '#27789c');
      } else {
        wg.addColorStop(0, '#54c4ba'); wg.addColorStop(0.48, '#349ab8'); wg.addColorStop(1, '#206f99');
      }
      b.fillStyle = wg;
      b.fillRect(0, 202, MAP_W, 398);

      // Soft shoreline reflection shadow along top far bank
      pr(0, 202, MAP_W, 12, isNight ? 'rgba(8, 20, 34, 0.36)' : 'rgba(26, 78, 72, 0.24)');

      // Underwater pebble highlights in the shallow left zone (x=220..420)
      const pebCol = isNight ? 'rgba(88, 134, 152, 0.16)' : 'rgba(182, 240, 224, 0.22)';
      for (let i = 0; i < 24; i++) {
        const px = 228 + Math.round(hash2(i * 1.7 + 3) * 195);
        const py = 248 + Math.round(hash2(i * 2.3 + 9) * 290);
        pr(px, py, 6 + (i % 3) * 2, 4, pebCol);
      }

      // 4. Mossy Left Bank & Grassy Entry Shoreline (x = 0..236, y = 264..600)
      const gMain = isNight ? '#1f452c' : (isSunset ? '#587f3a' : '#60a647');
      const gLight = isNight ? '#295738' : (isSunset ? '#6f9948' : '#7cc25a');
      const gEdge = isNight ? '#153020' : '#3a6e2e';
      for (let sy = 268; sy < 600; sy += 6) {
        // Organic curved bank protruding gently toward pier at y=360..470
        const bulge = Math.sin((sy - 268) * 0.015) * 38 + Math.cos(sy * 0.04) * 10;
        const bw = Math.round(184 + bulge);
        pr(0, sy, bw + 6, 7, isNight ? 'rgba(12, 32, 44, 0.40)' : 'rgba(28, 92, 92, 0.26)');
        pr(0, sy, bw, 6, gEdge);
        pr(0, sy, bw - 4, 6, gMain);
        if ((sy / 6) % 2 === 0) pr(0, sy, Math.max(0, bw - 18), 4, gLight);
      }
      // Soft weeping willow canopy overhanging upper-left bank (x=80..210, y=220..324) — shelters cats in rain!
      const wLeaf1 = isNight ? '#163d28' : '#2d7536';
      const wLeaf2 = isNight ? '#215437' : '#4ca34a';
      const wLeaf3 = isNight ? '#2c6b47' : '#79cf65';
      pr(104, 294, 18, 72, isNight ? '#3d2515' : '#6e4321');
      pr(108, 294, 6, 72, isNight ? '#54351e' : '#945d31');
      pr(76, 232, 128, 52, wLeaf1);
      pr(86, 220, 108, 44, wLeaf2);
      pr(98, 214, 82, 24, wLeaf3);
      // Hanging willow fronds
      for (let fx = 86; fx <= 194; fx += 14) {
        const fh = 32 + Math.round(hash2(fx * 0.23) * 26);
        pr(fx, 266, 5, fh, (fx % 28 === 0) ? wLeaf2 : wLeaf1);
        pr(fx + 1, 270, 2, Math.max(10, fh - 10), wLeaf3);
      }

      // Mossy stepping-stone path leading to the '回院子' exit (left-bottom x=94..198, y=458..540)
      [[112, 498, 24, 14], [144, 488, 26, 15], [174, 468, 24, 14], [192, 444, 22, 14]].forEach(([sx, sy, sw, sh]) => {
        pr(sx - 2, sy - 2, sw + 4, sh + 4, '#473625');
        pr(sx, sy, sw, sh, isNight ? '#6e7278' : '#b8b2a2');
        pr(sx + 2, sy + 2, sw - 6, sh - 6, isNight ? '#878b91' : '#d6d0c0');
      });

      // Cute wildflowers & mossy rocks on bank
      [[126, 396, '#ffe57a'], [152, 434, '#ffb5cc'], [148, 526, '#fff7d4'], [182, 366, '#ffd27a']].forEach(([fx, fy, fc]) => {
        pr(fx, fy + 2, 2, 5, '#2d6e34');
        pr(fx - 2, fy - 1, 6, 5, fc);
        pr(fx, fy, 2, 2, '#fffdf5');
      });

      // Warm Wooden Lantern Post by pier entrance (x=194, y=344..394)
      pr(190, 354, 8, 42, '#3d2210');
      pr(192, 354, 4, 40, '#8c552b');
      pr(186, 342, 16, 14, '#3d2210');
      pr(188, 344, 12, 10, (isNight || isSunset) ? '#ffe285' : '#e8d8b0');
      pr(184, 338, 20, 5, '#4a2912');

      // Small wooden bait barrel beside lantern (x=214, y=362)
      pr(208, 366, 20, 22, '#3d2210');
      pr(210, 368, 16, 18, '#9c6030');
      pr(210, 372, 16, 3, '#573218');
      pr(210, 381, 16, 3, '#573218');
      pr(212, 366, 12, 4, '#c78c52');

      // 5. Sturdy Warm-Oak Wooden Pier Jutting Into Pond (x = 186..344, y = 382..452)
      // Underwater timber pilings + reflection shadow
      pr(192, 452, 152, 12, 'rgba(10, 30, 44, 0.36)');
      [204, 256, 308, 334].forEach(px => {
        pr(px - 5, 448, 12, 28, '#2d180a');
        pr(px - 3, 450, 8, 24, '#6b3e1d');
        pr(px - 2, 450, 3, 24, '#8f582d');
        // Waterline ripple collar around piling
        pr(px - 7, 468, 16, 3, isNight ? 'rgba(120, 180, 210, 0.32)' : 'rgba(214, 248, 255, 0.58)');
      });
      // Pier side apron & warm oak vertical planks
      pr(184, 380, 162, 74, '#3b200e');
      pr(186, 444, 158, 8, '#6e401d');
      for (let x = 188; x < 342; x += 14) {
        const alt = ((x - 188) / 14) % 2 === 0;
        pr(x, 382, 12, 62, alt ? '#ad713c' : '#9c6230');
        pr(x, 382, 12, 4, alt ? '#c98e54' : '#ba7f47');
        pr(x + 12, 382, 2, 62, '#693c1a');
        // Cute wood peg nails
        pr(x + 5, 388, 2, 2, '#542e14');
        pr(x + 5, 436, 2, 2, '#542e14');
      }
      // Low pier bollard posts along back edge (x=200, 266, 330, y=374)
      [198, 332].forEach(bx => {
        pr(bx - 5, 372, 12, 16, '#3b200e');
        pr(bx - 3, 374, 8, 12, '#995f2e');
        pr(bx - 2, 374, 3, 12, '#c78c52');
      });

      // 6. Rui's Cozy Wooden Fishing Stool + Mint Bait Bucket on the Pier (x=248, y=414)
      pr(232, 412, 32, 10, '#3b200e');
      pr(234, 414, 28, 6, '#c4864b');
      pr(236, 414, 24, 2, '#e0ab72');
      pr(236, 422, 5, 11, '#5e3518');
      pr(255, 422, 5, 11, '#5e3518');
      pr(239, 427, 18, 3, '#7a4722');
      // Little mint-green tackle / bait bucket right next to Rui's stool (x=276, y=394)
      pr(270, 392, 16, 16, '#264f3a');
      pr(272, 394, 12, 12, '#6ec492');
      pr(273, 395, 5, 10, '#9be8ba');
      pr(270, 392, 16, 3, '#d9f5e4');

      // 7. Bottom-Left Wooden Exit Signpost Pillar (x=134, y=476)
      pr(130, 488, 8, 28, '#3b200e');
      pr(132, 488, 4, 26, '#8c5428');

      return pondStaticCanvas;
    }

    function drawPondSurroundings(visL, visT, visR, visB) {
      const vw = visR - visL;
      const isNight = dayTime === 'night';
      const isSunset = dayTime === 'sunset';
      const isMorning = dayTime === 'morning';
      // Seamless sky band
      const sg = ctx.createLinearGradient(0, 0, 0, 162);
      if (isNight) {
        sg.addColorStop(0, '#0d1638'); sg.addColorStop(0.55, '#192a5e'); sg.addColorStop(1, '#283d73');
      } else if (isSunset) {
        sg.addColorStop(0, '#cf6458'); sg.addColorStop(0.5, '#f29e68'); sg.addColorStop(1, '#ffd999');
      } else if (isMorning) {
        sg.addColorStop(0, '#78c9e6'); sg.addColorStop(0.55, '#b8ebd9'); sg.addColorStop(1, '#ffe6ba');
      } else {
        sg.addColorStop(0, '#5db9eb'); sg.addColorStop(0.55, '#9cdff7'); sg.addColorStop(1, '#d7f4e2');
      }
      ctx.fillStyle = sg;
      ctx.fillRect(visL, visT, vw, Math.max(0, 168 - visT));

      // Seamless hills & pine treeline on wings
      const mFar  = isNight ? '#1b3048' : (isSunset ? '#6c6a5a' : (isMorning ? '#6ba983' : '#6ca87a'));
      const mMid  = isNight ? '#15362e' : (isSunset ? '#4e6c45' : (isMorning ? '#4d9658' : '#4a9252'));
      const mNear = isNight ? '#112c22' : (isSunset ? '#345730' : '#2d6f35');
      const bankCol = isNight ? '#1d3f29' : (isSunset ? '#547838' : '#589c45');
      const bankHi  = isNight ? '#275235' : (isSunset ? '#73994a' : '#7ac259');
      const hxStart = Math.floor(visL / 16) * 16;
      for (let hx = hxStart; hx < visR + 16; hx += 16) {
        if (hx >= 0 && hx < MAP_W) continue;
        const h1 = 44 + Math.round(Math.sin(hx * 0.009 + 0.7) * 18 + Math.cos(hx * 0.022) * 9);
        drawPixelRect(hx, 158 - h1, 18, h1 + 28, mFar);
        const h2 = 26 + Math.round(Math.cos(hx * 0.014 + 0.5) * 12 + Math.sin(hx * 0.028) * 6);
        drawPixelRect(hx, 164 - h2, 18, h2 + 28, mMid);
      }
      drawPixelRect(visL, 166, vw, 42, bankCol);
      const txStart = Math.floor(visL / 28) * 28 + 8;
      for (let tx = txStart; tx < visR + 28; tx += 28) {
        if (tx >= 0 && tx < MAP_W) continue;
        const th = 14 + Math.round(hash2(Math.abs(tx) * 0.19 + 3) * 18);
        drawPixelRect(tx - 4, 168 - th, 28, th + 14, mNear);
        drawPixelRect(tx + 1, 164 - th, 18, Math.max(8, th - 2), isNight ? '#1c4430' : (isSunset ? '#497a3b' : '#438f44'));
        drawPixelRect(tx + 5, 162 - th, 10, 6, isNight ? '#265c3f' : '#6cc25b');
      }
      const exStart = Math.floor(visL / 12) * 12;
      for (let ex = exStart; ex < visR + 12; ex += 12) {
        if (ex >= 0 && ex < MAP_W) continue;
        const drop = 204 + Math.round(Math.sin(ex * 0.015) * 7 + Math.cos(ex * 0.036) * 4);
        drawPixelRect(ex, 188, 14, drop - 188, bankHi);
        drawPixelRect(ex, drop - 4, 14, 5, isNight ? '#163022' : '#3d7033');
      }
      // Seamless left mossy grass extension (visL..0) and right deep water extension (800..visR)
      if (visL < 0) {
        drawPixelRect(visL, 202, -visL + 2, Math.max(0, visB - 202), isNight ? '#1f452c' : (isSunset ? '#587f3a' : '#60a647'));
      }
      if (visR > MAP_W) {
        const deepWater = isNight ? '#0d2542' : (isSunset ? '#2b5275' : (isMorning ? '#2b7ea1' : '#206f99'));
        drawPixelRect(MAP_W - 2, 202, visR - MAP_W + 4, Math.max(0, visB - 202), deepWater);
      }
      if (visB > MAP_H) {
        drawPixelRect(visL, MAP_H, vw, visB - MAP_H + 4, isNight ? '#0d2542' : (isSunset ? '#2b5275' : '#206f99'));
      }
    }

    function drawPondDynamic() {
      const isNight = dayTime === 'night';
      const isSunset = dayTime === 'sunset';

      // 1. Dynamic Sky: Stars & Crescent Moon at Night, or Warm Sun & Drifting Clouds by Day
      if (isNight) {
        for (let s = 0; s < 36; s++) {
          const sx = 86 + hash2(s + 17) * 628;
          const sy = 10 + hash2(s + 63) * 98;
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(time * 2.0 + s * 1.7));
          ctx.fillStyle = `rgba(255, 250, 210, ${tw.toFixed(2)})`;
          const sz = (s % 5 === 0) ? 4 : 3;
          ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
        }
        const mx = 612, my = 48;
        ctx.fillStyle = 'rgba(255, 240, 160, 0.17)';
        ctx.beginPath(); ctx.arc(mx, my, 28, 0, Math.PI * 2); ctx.fill();
        drawPixelRect(mx - 6, my - 13, 12, 4, '#fff2a6');
        drawPixelRect(mx - 11, my - 9, 9, 4, '#fff2a6');
        drawPixelRect(mx - 13, my - 5, 7, 10, '#fff2a6');
        drawPixelRect(mx - 11, my + 5, 9, 4, '#fff2a6');
        drawPixelRect(mx - 6, my + 9, 12, 4, '#fff2a6');
        drawPixelRect(mx - 10, my - 4, 3, 8, '#fffce0');
        // Shimmering moonlight column reflected on deep pond water!
        for (let ry = 222; ry < 370; ry += 14) {
          const rw = 28 + Math.round(Math.sin(time * 2.2 + ry * 0.14) * 10);
          const rx = mx - rw * 0.5 + Math.sin(time * 1.6 + ry * 0.2) * 5;
          drawPixelRect(rx, ry, rw, 3, 'rgba(255, 244, 178, 0.22)');
        }
      } else {
        const sx = isSunset ? 604 : 584, sy = isSunset ? 86 : 46;
        ctx.fillStyle = isSunset ? 'rgba(255, 190, 105, 0.36)' : 'rgba(255, 248, 186, 0.34)';
        ctx.beginPath(); ctx.arc(sx, sy, 34, 0, Math.PI * 2); ctx.fill();
        drawPixelRect(sx - 13, sy - 13, 26, 26, isSunset ? '#ffd078' : '#fff5a8');
        drawPixelRect(sx - 16, sy - 8, 32, 16, isSunset ? '#ffd078' : '#fff5a8');
        // Warm sun-glint reflection stripes across pond water!
        const glintCol = isSunset ? 'rgba(255, 212, 134, 0.30)' : 'rgba(255, 255, 224, 0.28)';
        for (let ry = 224; ry < 350; ry += 16) {
          const rw = 34 + Math.round(Math.sin(time * 2.5 + ry * 0.18) * 12);
          const rx = sx - rw * 0.5 + Math.cos(time * 1.8 + ry * 0.12) * 6;
          drawPixelRect(rx, ry, rw, 3, glintCol);
        }
        const cloudCol = isSunset ? '#ffe0c2' : '#ffffff';
        const cloudShade = isSunset ? '#f2b191' : '#d8effa';
        for (let i = 0; i < clouds.length; i++) {
          const cl = clouds[i];
          const cy = 22 + (i % 3) * 26;
          drawPixelRect(cl.x, cy + 8, cl.w * 0.72, 11, cloudShade);
          drawPixelRect(cl.x + 8, cy, cl.w * 0.55, 12, cloudCol);
          drawPixelRect(cl.x + 2, cy + 6, cl.w * 0.68, 9, cloudCol);
        }
      }

      // 2. Animated Gentle Pond Water Shimmer Lines
      const shimCol = isNight ? 'rgba(130, 194, 232, 0.22)' : (isSunset ? 'rgba(255, 218, 162, 0.28)' : 'rgba(218, 252, 255, 0.34)');
      for (let i = 0; i < 16; i++) {
        const bx = 250 + ((i * 73 + Math.round(time * 10)) % 455);
        const by = 228 + (i * 23) % 320;
        if (bx < 346 && by > 370 && by < 468) continue; // keep pier planks clean
        const w = 14 + Math.round(Math.sin(time * 2.6 + i) * 6);
        drawPixelRect(bx, by, w, 2, shimCol);
      }

      // 3. Underwater Swaying Green Watergrass Tufts
      const wgCol = isNight ? 'rgba(22, 68, 56, 0.55)' : 'rgba(42, 118, 86, 0.42)';
      [[372, 504], [430, 536], [516, 488], [620, 456], [568, 258], [412, 252]].forEach(([gx, gy], idx) => {
        const sw = Math.round(Math.sin(time * 2.2 + idx) * 3);
        drawPixelRect(gx + sw, gy - 14, 3, 14, wgCol);
        drawPixelRect(gx + 5 + sw, gy - 10, 3, 10, wgCol);
        drawPixelRect(gx - 4 - sw, gy - 11, 3, 11, wgCol);
      });

      // 4. Swimming Underwater Fish Shadows (sizes vary; rare shadows emit soft cyan/gold shimmer!)
      pondShadows.forEach(sh => {
        const dir = sh.vx >= 0 ? 1 : -1;
        const wag = Math.sin(time * 5.2 + sh.phase) * 2.2;
        ctx.save();
        ctx.translate(Math.round(sh.x), Math.round(sh.y));
        ctx.scale(dir, 1);
        if (sh.rare) {
          const ga = 0.20 + 0.14 * Math.sin(time * 3.8 + sh.phase);
          ctx.fillStyle = isNight ? `rgba(140, 232, 255, ${ga.toFixed(2)})` : `rgba(255, 232, 128, ${ga.toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, sh.size * 0.92, sh.size * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        const sCol = isNight ? 'rgba(6, 18, 34, 0.56)' : 'rgba(14, 58, 72, 0.42)';
        const bw = sh.size;
        const bh = Math.max(5, Math.round(sh.size * 0.36));
        drawPixelRect(-bw * 0.45, -bh * 0.5, bw * 0.85, bh, sCol);
        drawPixelRect(-bw * 0.30, -bh * 0.72, bw * 0.55, bh * 1.44, sCol);
        drawPixelRect(-bw * 0.76, -bh * 0.55 + wag * 0.6, bw * 0.32, bh * 1.1, sCol);
        ctx.restore();
      });

      // 5. Floating Lotus Pads & Blooming Pink/Cream Lotus Flowers!
      const pads = [
        { x: 454, y: 318, r: 16, bloom: 'pink' },
        { x: 486, y: 334, r: 13, bloom: null },
        { x: 468, y: 356, r: 15, bloom: 'cream' },
        { x: 514, y: 310, r: 12, bloom: null },
        { x: 618, y: 266, r: 16, bloom: 'pink' },
        { x: 648, y: 278, r: 12, bloom: null },
        { x: 392, y: 522, r: 15, bloom: 'cream' },
        { x: 422, y: 536, r: 12, bloom: null }
      ];
      pads.forEach((pd, idx) => {
        const bob = Math.sin(time * 2.1 + idx * 1.3) * 1.5;
        const py = Math.round(pd.y + bob);
        // Subtle water shadow under lily pad
        drawPixelRect(pd.x - pd.r + 2, py + 3, pd.r * 2 - 2, pd.r * 0.72, 'rgba(10, 42, 54, 0.28)');
        drawPixelRect(pd.x - pd.r, py - pd.r * 0.35, pd.r * 2, pd.r * 0.75, isNight ? '#1f5e3b' : '#358c44');
        drawPixelRect(pd.x - pd.r + 3, py - pd.r * 0.25, pd.r * 2 - 6, pd.r * 0.5, isNight ? '#2d7a4e' : '#58b85a');
        // Classic lily pad V-notch
        drawPixelRect(pd.x + pd.r * 0.35, py - 1, pd.r * 0.65, 3, isNight ? '#143852' : '#349ab8');
        if (pd.bloom) {
          const pet = pd.bloom === 'pink' ? '#ff9ebc' : '#fff5d6';
          const petHi = pd.bloom === 'pink' ? '#ffd4e2' : '#ffffff';
          drawPixelRect(pd.x - 6, py - 8, 12, 6, pet);
          drawPixelRect(pd.x - 4, py - 11, 8, 6, petHi);
          drawPixelRect(pd.x - 2, py - 7, 4, 3, '#ffe055');
        }
      });

      // 6. Subtle 3-Zone Cast Target Guides & Live Parabolic Aiming Reticle during 'charging'!
      if (fishing.active && fishing.phase === 'charging') {
        const zInfo = [
          { id: 'shallow', x: 394, y: 408, label: '近岸浅水' },
          { id: 'mid',     x: 496, y: 368, label: '中水荷叶' },
          { id: 'deep',    x: 612, y: 336, label: '远水深水✨' }
        ];
        zInfo.forEach(z => {
          const active = fishing.castZone === z.id;
          ctx.save();
          ctx.strokeStyle = active ? 'rgba(255, 240, 130, 0.85)' : 'rgba(255, 255, 255, 0.26)';
          ctx.lineWidth = active ? 2.5 : 1.5;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.ellipse(z.x, z.y, 40, 18, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = active ? '#fff4a3' : 'rgba(255,255,255,0.68)';
          ctx.fillText(z.label, z.x, z.y + 28);
          ctx.restore();
        });
        const tgt = castTargetFromPower(fishing.castPower);
        const pulse = 8 + Math.sin(time * 12) * 2.5;
        ctx.strokeStyle = '#ffe45e';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(tgt.x, tgt.y, pulse * 1.5, pulse * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();
        drawPixelRect(tgt.x - 2, tgt.y - 2, 4, 4, '#fff8c4');
      }

      // 7. Swaying Far-Shore & Left-Shore Reeds + Cattails
      const rCol = isNight ? '#1c4d2e' : '#3a803b';
      const rHi  = isNight ? '#2c6b42' : '#65b554';
      const catCol = isNight ? '#4a2b18' : '#7a4522';
      [[242, 224], [254, 228], [336, 218], [348, 222], [688, 226], [702, 232], [202, 344], [214, 352]].forEach(([rx, ry], idx) => {
        const sw = Math.round(Math.sin(time * 2.4 + idx * 0.9) * 2.5);
        drawPixelRect(rx + sw, ry - 26, 3, 26, rCol);
        drawPixelRect(rx + 4 + sw, ry - 20, 2, 20, rHi);
        if (idx % 2 === 0) {
          drawPixelRect(rx - 1 + sw, ry - 29, 5, 9, catCol);
        }
      });

      // 8. Daytime Pond Butterflies fluttering near reeds & lotus (paused in rain/night!)
      if (!isNight && weather !== 'rainy') {
        butterflies.forEach(bf => {
          const bx = 240 + ((bf.x - 160) % 440);
          const by = 228 + ((bf.y - 180) % 160);
          const flap = Math.sin(bf.phase) > 0 ? 5 : 2;
          const up = Math.sin(bf.phase) > 0 ? -1 : 1;
          drawPixelRect(bx - flap - 1, by - 3 + up, flap, 4, bf.color);
          drawPixelRect(bx + 1, by - 3 + up, flap, 4, bf.wing);
          drawPixelRect(bx - 1, by - 2, 2, 5, '#4a2b12');
        });
      }
    }

    function drawPondForegroundReeds() {
      const isNight = dayTime === 'night';
      const rCol = isNight ? '#153d24' : '#2d6e32';
      const rHi  = isNight ? '#255c38' : '#56ab4c';
      const catCol = isNight ? '#3d2212' : '#6e3c1c';
      // Cozy foreground reed clusters framing bottom edges without blocking pier or exit!
      [[102, 588], [114, 594], [662, 584], [678, 592], [696, 586]].forEach(([rx, ry], idx) => {
        const sw = Math.round(Math.sin(time * 2.1 + idx * 1.1) * 3);
        drawPixelRect(rx + sw, ry - 44, 4, 44, rCol);
        drawPixelRect(rx + 6 + sw, ry - 34, 3, 34, rHi);
        if (idx % 2 === 0) drawPixelRect(rx - 1 + sw, ry - 48, 6, 12, catCol);
      });
    }

    function drawPondGlow() {
      if (currentMap !== 'pond') return;
      if (dayTime === 'night' || dayTime === 'sunset') {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const k = dayTime === 'night' ? 1.0 : 0.45;
        const gr = ctx.createRadialGradient(194, 349, 4, 194, 349, 86);
        gr.addColorStop(0, `rgba(255, 224, 134, ${(0.72 * k).toFixed(2)})`);
        gr.addColorStop(1, 'rgba(255, 184, 92, 0)');
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(194, 349, 86, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      // Night/sunset fireflies dancing over the lotus pads & shoreline reeds (paused in rain)
      if ((dayTime === 'night' || dayTime === 'sunset') && weather !== 'rainy') {
        fireflies.forEach((f, idx) => {
          const fx = 230 + ((f.x * 1.1 + idx * 31) % 460);
          const fy = 228 + ((f.y * 0.9 + idx * 19) % 240);
          const a = 0.34 + 0.66 * (0.5 + 0.5 * Math.sin(f.phase));
          if (dayTime === 'sunset' && a < 0.68) return;
          ctx.fillStyle = `rgba(220, 255, 132, ${(a * 0.34).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(fx, fy, f.r * 3.4, 0, Math.PI * 2); ctx.fill();
          drawPixelRect(fx - 2, fy - 2, 4, 4, `rgba(255, 252, 188, ${a.toFixed(2)})`);
        });
      }
    }

    // ==================== v30 NEZHA'S HOME (THE LEGEND OF HEI 2) — PORTAL, ANCIENT COURTYARD & MODERN INTERIOR ====================
    const NEZHA_CAT_REST_SPOTS = [
      { x: 332, y: 452 }, { x: 472, y: 506 }, { x: 604, y: 486 }
    ];
    const NEZHA_HOME_CAT_REST_SPOTS = [
      { x: 266, y: 476 }, { x: 432, y: 492 }, { x: 582, y: 476 }
    ];
    const NEZHA_RAIN_SHELTER_SPOTS = [
      { x: 312, y: 274 }, { x: 382, y: 276 }, { x: 456, y: 276 }
    ];

    const nezhaState = {
      xiaoheiForm: 'boy',   // 'boy' | 'cat' | 'beast'
      xiaoheiPets: 0,       // boy: 3 pets -> cat; cat: 2 pets -> beast; beast: 1 pet or timeout -> boy
      beastTimer: 0,
      morphFx: 0,           // 0..1 smoke & spirit flash animation
      curtainsOpen: true,
      curtainPos: 1,        // smooth 0..1 open fraction
      lightMode: 'warm',    // 'warm' | 'gaming' | 'movie'
      fridgeOpenTimer: 0,
      sofaSitting: false,
      trainingWobble: 0,
      npcBounce: { luye: 0, xiaohei: 0, nezha: 0, wuxian: 0 }
    };

    const yardKoi = [
      { x: 158, y: 356, vx: 11, vy: 2.5, col: '#ff7043', spot: '#fff8e1', phase: 0.4 },
      { x: 226, y: 378, vx: -9, vy: -2.2, col: '#ffb74d', spot: '#ffffff', phase: 2.1 },
      { x: 194, y: 396, vx: 8,  vy: -1.8, col: '#ef5350', spot: '#fff5e6', phase: 4.0 },
      { x: 252, y: 348, vx: -10, vy: 2.0, col: '#ffd54f', spot: '#ff7043', phase: 5.2 }
    ];

    let nezhaYardStaticCanvas = null;
    let nezhaYardStaticMode = '';
    let nezhaHomeStaticCanvas = null;
    let nezhaHomeStaticMode = '';

    // v31 Autonomous Living Courtyard AI for Luye & Xiaohei (never stiffly standing side-by-side at doorway!)
    const LUYE_SPOTS = [
      { id: 'pavilion_tea',      x: 152, y: 298, facing: 1,  icon: '🍵', dur: 11 },
      { id: 'pond_watch',        x: 300, y: 368, facing: -1, icon: '🪷', dur: 10 },
      { id: 'corridor_practice', x: 584, y: 304, facing: -1, icon: '🥋', dur: 10 },
      { id: 'bamboo_care',       x: 642, y: 342, facing: 1,  icon: '💧', dur: 9  },
      { id: 'yard_stroll',       x: 344, y: 452, facing: 1,  icon: '🌿', dur: 8  }
    ];
    const XIAOHEI_BOY_SPOTS = [
      { id: 'pond_fish',       x: 308, y: 422, facing: -1, icon: '🐟', dur: 8 },
      { id: 'chase_butterfly', x: 516, y: 468, facing: 1,  icon: '🦋', dur: 7 },
      { id: 'training_post',   x: 626, y: 426, facing: 1,  icon: '🥋', dur: 8 },
      { id: 'rockery_hop',     x: 258, y: 462, facing: -1, icon: '🪨', dur: 7 },
      { id: 'bamboo_play',     x: 636, y: 374, facing: 1,  icon: '🎋', dur: 7 },
      { id: 'yard_dash',       x: 432, y: 504, facing: -1, icon: '🐾', dur: 6 }
    ];
    const XIAOHEI_CAT_SPOTS = [
      { id: 'cat_sunbathe', x: 462, y: 456, facing: 1,  lying: true,  dur: 9 },
      { id: 'cat_pond',     x: 304, y: 418, facing: -1, lying: false, dur: 7 },
      { id: 'cat_chase',    x: 562, y: 486, facing: -1, lying: false, dur: 6 },
      { id: 'cat_nap',      x: 598, y: 362, facing: -1, lying: true,  dur: 9 }
    ];
    const XIAOHEI_BEAST_SPOTS = [
      { id: 'beast_prowl_r', x: 546, y: 412, facing: -1, lying: false, dur: 6.5 },
      { id: 'beast_lounge',  x: 472, y: 468, facing: -1, lying: true,  dur: 9.0 },
      { id: 'beast_prowl_l', x: 392, y: 398, facing: 1,  lying: false, dur: 6.5 },
      { id: 'beast_guard',   x: 562, y: 486, facing: -1, lying: true,  dur: 8.5 }
    ];
    const luyeAI = {
      x: 152, y: 298, tx: 152, ty: 298,
      facing: 1, moving: false, walkPhase: 0,
      spotId: 'pavilion_tea', icon: '🍵',
      timer: 7.5, fxTimer: 2.5
    };
    const xiaoheiAI = {
      x: 516, y: 468, tx: 516, ty: 468,
      facing: -1, moving: false, walkPhase: 0,
      spotId: 'chase_butterfly', icon: '🦋',
      lying: false, timer: 5.5, fxTimer: 2.0,
      bfX: 546, bfY: 422, bfPhase: 0
    };
    const nezhaHomeAnim = {
      nezhaAct: 'play', nezhaTimer: 4.5, // 'play' | 'cheer' | 'sip' | 'lean'
      wuxianAct: 'play', wuxianTimer: 6.2 // 'play' | 'sip' | 'nod'
    };
    let nezhaBanterTimer = 11.0;

    function pickNextLuyeSpot() {
      const pool = LUYE_SPOTS.filter(s => s.id !== luyeAI.spotId && Math.hypot(s.x - xiaoheiAI.tx, s.y - xiaoheiAI.ty) > 108);
      const list = pool.length ? pool : LUYE_SPOTS;
      const pick = list[Math.floor(Math.random() * list.length)];
      luyeAI.spotId = pick.id;
      luyeAI.icon = pick.icon;
      luyeAI.tx = pick.x; luyeAI.ty = pick.y;
      luyeAI.targetFacing = pick.facing;
      luyeAI.timer = pick.dur + Math.random() * 4.5;
    }

    function pickNextXiaoheiSpot(forceImmediate) {
      const form = nezhaState.xiaoheiForm;
      const src = form === 'beast' ? XIAOHEI_BEAST_SPOTS : (form === 'cat' ? XIAOHEI_CAT_SPOTS : XIAOHEI_BOY_SPOTS);
      const pool = src.filter(s => s.id !== xiaoheiAI.spotId && Math.hypot(s.x - luyeAI.tx, s.y - luyeAI.ty) > 95);
      const list = pool.length ? pool : src;
      const pick = list[Math.floor(Math.random() * list.length)];
      xiaoheiAI.spotId = pick.id;
      xiaoheiAI.icon = pick.icon || '';
      xiaoheiAI.tx = pick.x; xiaoheiAI.ty = pick.y;
      xiaoheiAI.targetFacing = pick.facing;
      xiaoheiAI.targetLying = !!pick.lying;
      xiaoheiAI.lying = false;
      xiaoheiAI.timer = (pick.dur || 7) + Math.random() * 3.5;
      if (forceImmediate) {
        xiaoheiAI.x = Math.max(336, Math.min(608, xiaoheiAI.x));
        xiaoheiAI.y = Math.max(348, Math.min(504, xiaoheiAI.y));
      }
    }

    function getLuyeRect() {
      return { x: Math.round(luyeAI.x - 32), y: Math.round(luyeAI.y - 114), w: 64, h: 122 };
    }

    function getXiaoheiRect() {
      const form = nezhaState.xiaoheiForm;
      if (form === 'beast') {
        return { x: Math.round(xiaoheiAI.x - 92), y: Math.round(xiaoheiAI.y - 148), w: 184, h: 156 };
      }
      if (form === 'cat') {
        return { x: Math.round(xiaoheiAI.x - 34), y: Math.round(xiaoheiAI.y - 58), w: 68, h: 64 };
      }
      return { x: Math.round(xiaoheiAI.x - 32), y: Math.round(xiaoheiAI.y - 102), w: 64, h: 108 };
    }

    function updateNezhaNPCs(dt) {
      if (currentMap === 'nezha_yard') {
        // 1. Luye autonomous courtyard life
        const ldx = luyeAI.tx - luyeAI.x, ldy = luyeAI.ty - luyeAI.y, ld = Math.hypot(ldx, ldy);
        if (ld > 3) {
          const step = Math.min(ld, 66 * dt);
          luyeAI.x += (ldx / ld) * step;
          luyeAI.y += (ldy / ld) * step;
          if (Math.abs(ldx) > 1.5) luyeAI.facing = ldx > 0 ? 1 : -1;
          luyeAI.moving = true;
          luyeAI.walkPhase += dt * 9.5;
        } else {
          luyeAI.x = luyeAI.tx; luyeAI.y = luyeAI.ty;
          luyeAI.moving = false;
          if (luyeAI.targetFacing) luyeAI.facing = luyeAI.targetFacing;
          luyeAI.timer -= dt;
          luyeAI.fxTimer -= dt;
          if (luyeAI.fxTimer <= 0) {
            luyeAI.fxTimer = 3.2 + Math.random() * 2.0;
            if (luyeAI.spotId === 'pavilion_tea') {
              particles.push({ kind: 'smoke', x: luyeAI.x + 12 * luyeAI.facing, y: luyeAI.y - 54, vx: 2, vy: -14, size: 4, life: 1.2, maxLife: 1.2 });
            } else if (luyeAI.spotId === 'bamboo_care') {
              spawnParticles(luyeAI.x + 26, luyeAI.y - 34, 4, '#79d0ff', 28, -42, -12, 3, 0.65);
            } else if (luyeAI.spotId === 'corridor_practice') {
              spawnParticles(luyeAI.x, luyeAI.y - 56, 3, '#a8f0c6', 36, -34, -10, 3, 0.7);
            }
          }
          if (luyeAI.timer <= 0) pickNextLuyeSpot();
        }

        // 2. Xiaohei autonomous courtyard life (boy playful run / cat trot+nap / beast slow prowl+majestic lounge!)
        const form = nezhaState.xiaoheiForm;
        const xdx = xiaoheiAI.tx - xiaoheiAI.x, xdy = xiaoheiAI.ty - xiaoheiAI.y, xd = Math.hypot(xdx, xdy);
        if (xd > 3) {
          const spd = form === 'beast' ? 54 : (form === 'cat' ? 76 : 96);
          const step = Math.min(xd, spd * dt);
          xiaoheiAI.x += (xdx / xd) * step;
          xiaoheiAI.y += (xdy / xd) * step;
          if (Math.abs(xdx) > 1.5) xiaoheiAI.facing = xdx > 0 ? 1 : -1;
          xiaoheiAI.moving = true;
          xiaoheiAI.lying = false;
          xiaoheiAI.walkPhase += dt * (form === 'beast' ? 6.5 : 12.0);
        } else {
          xiaoheiAI.x = xiaoheiAI.tx; xiaoheiAI.y = xiaoheiAI.ty;
          xiaoheiAI.moving = false;
          if (xiaoheiAI.targetFacing) xiaoheiAI.facing = xiaoheiAI.targetFacing;
          xiaoheiAI.lying = !!xiaoheiAI.targetLying;
          xiaoheiAI.timer -= dt;
          xiaoheiAI.fxTimer -= dt;
          if (xiaoheiAI.fxTimer <= 0) {
            xiaoheiAI.fxTimer = 2.6 + Math.random() * 1.8;
            if (form === 'boy' && xiaoheiAI.spotId === 'training_post') {
              nezhaState.trainingWobble = 0.65;
            } else if (xiaoheiAI.lying) {
              particles.push({ kind: 'text', x: xiaoheiAI.x + 22, y: xiaoheiAI.y - (form === 'beast' ? 92 : 42), vx: 4, vy: -14, text: form === 'beast' ? '✨' : 'z', color: '#4f9c73', life: 1.4, maxLife: 1.4 });
            }
          }
          if (xiaoheiAI.timer <= 0) pickNextXiaoheiSpot(false);
        }
        // Little courtyard butterfly Xiaohei chases when in boy/cat form
        xiaoheiAI.bfPhase += dt * 11;
        xiaoheiAI.bfX = xiaoheiAI.x + Math.cos(time * 2.1) * 32 + 16 * xiaoheiAI.facing;
        xiaoheiAI.bfY = xiaoheiAI.y - 54 + Math.sin(time * 3.4) * 12;

        // 3. Occasional warm ambient banter between Luye & Xiaohei!
        nezhaBanterTimer -= dt;
        if (nezhaBanterTimer <= 0) {
          nezhaBanterTimer = 17 + Math.random() * 9;
          const banters = form === 'beast'
            ? [['鹿野', '小黑别踩花坛呀', '小黑', '吼喵~ 知道啦']]
            : (form === 'cat'
              ? [['鹿野', '别掉锦鲤池里哦', '小黑', '喵呜~ 我稳着呢']]
              : [
                ['鹿野', '小黑，练完再玩', '小黑', '知道啦师姐~'],
                ['鹿野', '院子里茶泡好了', '小黑', '马上来喝！'],
                ['鹿野', '别追蝴蝶撞竹子', '小黑', '嘿嘿抓到啦~']
              ]);
          const b = banters[Math.floor(Math.random() * banters.length)];
          particles.push({ kind: 'text', x: luyeAI.x, y: luyeAI.y - 118, vx: 0, vy: -14, text: b[1], color: '#346654', life: 2.1, maxLife: 2.1 });
          particles.push({ kind: 'text', x: xiaoheiAI.x, y: xiaoheiAI.y - (form === 'beast' ? 148 : 96), vx: 0, vy: -14, text: b[3], color: '#2d7a4f', life: 2.1, maxLife: 2.1 });
        }
      } else if (currentMap === 'nezha_home') {
        // Living gaming micro-actions for Nezha & Wuxian on their beanbags!
        nezhaHomeAnim.nezhaTimer -= dt;
        if (nezhaHomeAnim.nezhaTimer <= 0) {
          const acts = ['play', 'play', 'cheer', 'sip', 'lean'];
          nezhaHomeAnim.nezhaAct = acts[Math.floor(Math.random() * acts.length)];
          nezhaHomeAnim.nezhaTimer = nezhaHomeAnim.nezhaAct === 'play' ? (4.5 + Math.random() * 3.5) : (2.6 + Math.random() * 1.4);
          if (nezhaHomeAnim.nezhaAct === 'cheer') {
            particles.push({ kind: 'text', x: 274, y: 288, vx: 0, vy: -18, text: Math.random() < 0.5 ? '🔥 连击!' : '✨ 过关!', color: '#c43a2b', life: 1.5, maxLife: 1.5 });
          } else if (nezhaHomeAnim.nezhaAct === 'sip') {
            particles.push({ kind: 'text', x: 294, y: 312, vx: 4, vy: -14, text: '🥤 吨吨', color: '#2b8ab8', life: 1.3, maxLife: 1.3 });
          }
        }
        nezhaHomeAnim.wuxianTimer -= dt;
        if (nezhaHomeAnim.wuxianTimer <= 0) {
          const acts = ['play', 'play', 'sip', 'nod'];
          nezhaHomeAnim.wuxianAct = acts[Math.floor(Math.random() * acts.length)];
          nezhaHomeAnim.wuxianTimer = nezhaHomeAnim.wuxianAct === 'play' ? (5.5 + Math.random() * 4.0) : (2.8 + Math.random() * 1.4);
          if (nezhaHomeAnim.wuxianAct === 'nod') {
            particles.push({ kind: 'text', x: 408, y: 282, vx: 0, vy: -14, text: '🍵 稳住了', color: '#386e66', life: 1.5, maxLife: 1.5 });
          }
        }
      }
    }

    function setNezhaState(saved) {
      if (!saved || typeof saved !== 'object') return;
      if (saved.xiaoheiForm === 'boy' || saved.xiaoheiForm === 'cat' || saved.xiaoheiForm === 'beast') {
        nezhaState.xiaoheiForm = saved.xiaoheiForm;
      }
      if (typeof saved.xiaoheiPets === 'number' && isFinite(saved.xiaoheiPets) && saved.xiaoheiPets >= 0) {
        nezhaState.xiaoheiPets = Math.floor(saved.xiaoheiPets);
      }
      if (nezhaState.xiaoheiForm === 'beast' && nezhaState.beastTimer <= 0) {
        nezhaState.beastTimer = 28;
      }
      if (typeof saved.curtainsOpen === 'boolean') {
        nezhaState.curtainsOpen = saved.curtainsOpen;
        nezhaState.curtainPos = saved.curtainsOpen ? 1 : 0;
      }
      if (saved.lightMode === 'warm' || saved.lightMode === 'gaming' || saved.lightMode === 'movie') {
        nezhaState.lightMode = saved.lightMode;
      }
    }

    function getNezhaState() {
      return {
        xiaoheiForm: nezhaState.xiaoheiForm,
        xiaoheiPets: nezhaState.xiaoheiPets,
        curtainsOpen: nezhaState.curtainsOpen,
        lightMode: nezhaState.lightMode,
        sofaSitting: nezhaState.sofaSitting,
        luyeSpot: luyeAI.spotId,
        luyePos: { x: Math.round(luyeAI.x), y: Math.round(luyeAI.y) },
        xiaoheiSpot: xiaoheiAI.spotId,
        xiaoheiPos: { x: Math.round(xiaoheiAI.x), y: Math.round(xiaoheiAI.y), lying: !!xiaoheiAI.lying }
      };
    }

    function exitNezhaSofa(silent) {
      if (!nezhaState.sofaSitting) return;
      nezhaState.sofaSitting = false;
      if (!silent) callbacks.onLeaveNezhaSofa();
    }

    function triggerXiaoheiMorph(nextForm) {
      const prevForm = nezhaState.xiaoheiForm;
      nezhaState.xiaoheiForm = nextForm;
      nezhaState.xiaoheiPets = 0;
      nezhaState.morphFx = 1.0;
      nezhaState.beastTimer = (nextForm === 'beast') ? 28 : 0;
      nezhaState.npcBounce.xiaohei = 1.0;
      // Keep beast inside open bluestone courtyard cleanly and pick a natural prowl/lounge waypoint!
      if (nextForm === 'beast') {
        xiaoheiAI.x = Math.max(366, Math.min(586, xiaoheiAI.x));
        xiaoheiAI.y = Math.max(368, Math.min(492, xiaoheiAI.y));
        xiaoheiAI.tx = xiaoheiAI.x; xiaoheiAI.ty = xiaoheiAI.y;
        xiaoheiAI.lying = false;
        xiaoheiAI.timer = 2.8;
      } else {
        pickNextXiaoheiSpot(false);
      }
      const cx = Math.round(xiaoheiAI.x), cy = Math.round(xiaoheiAI.y - 18);
      // Swirling emerald-white spirit smoke & golden spark burst right where Xiaohei stands!
      spawnParticles(cx, cy, nextForm === 'beast' ? 24 : 16, '#c8ffe0', 96, -88, -18, nextForm === 'beast' ? 9 : 7, 0.95);
      spawnParticles(cx, cy - 12, 12, '#5ee8a4', 72, -74, -14, 6, 0.85);
      spawnParticles(cx, cy - 20, 8, '#ffffff', 60, -60, -10, 5, 0.72);
      const pop = nextForm === 'cat'
        ? '💨 噗！变成小黑猫啦！'
        : (nextForm === 'beast' ? '⚡ 妖化！巨型大黑猫现身！' : '💨 变回黑发少年啦～');
      spawnBurst(cx, cy - (nextForm === 'beast' ? 112 : 68), pop, nextForm === 'beast' ? '#2c7a56' : '#3a8f5f');
      callbacks.playSfx(nextForm === 'beast' ? 'perfect' : 'portal');
      return { prevForm, nextForm };
    }

    function petXiaohei() {
      nezhaState.npcBounce.xiaohei = 1.0;
      xiaoheiAI.moving = false;
      xiaoheiAI.tx = xiaoheiAI.x; xiaoheiAI.ty = xiaoheiAI.y;
      const cx = Math.round(xiaoheiAI.x), cy = Math.round(xiaoheiAI.y - 26);
      spawnParticles(cx, cy - 28, 6, '#ff9ec4', 44, -64, -22, 5, 0.85);
      if (nezhaState.xiaoheiForm === 'boy') {
        nezhaState.xiaoheiPets++;
        if (nezhaState.xiaoheiPets >= 3) {
          const res = triggerXiaoheiMorph('cat');
          callbacks.onPetXiaohei({ form: 'cat', prevForm: res.prevForm, pets: 0, morphed: true, countLabel: '摸头×3 → 变小猫！' });
        } else {
          const lbl = `💚 摸头×${nezhaState.xiaoheiPets}`;
          spawnBurst(cx, cy - 72, lbl, '#3b8252');
          callbacks.playSfx('water_drop');
          callbacks.onPetXiaohei({ form: 'boy', prevForm: 'boy', pets: nezhaState.xiaoheiPets, morphed: false, countLabel: lbl });
        }
      } else if (nezhaState.xiaoheiForm === 'cat') {
        nezhaState.xiaoheiPets++;
        if (nezhaState.xiaoheiPets >= 2) {
          const res = triggerXiaoheiMorph('beast');
          callbacks.onPetXiaohei({ form: 'beast', prevForm: res.prevForm, pets: 0, morphed: true, countLabel: '摸头×2 → 妖化大黑猫！' });
        } else {
          const lbl = `💚 摸猫猫×${nezhaState.xiaoheiPets}`;
          spawnBurst(cx, cy - 48, lbl, '#3b8252');
          callbacks.playSfx('water_drop');
          callbacks.onPetXiaohei({ form: 'cat', prevForm: 'cat', pets: nezhaState.xiaoheiPets, morphed: false, countLabel: lbl });
        }
      } else {
        // Beast form: petting calms him back into black-haired boy form!
        const res = triggerXiaoheiMorph('boy');
        callbacks.onPetXiaohei({ form: 'boy', prevForm: res.prevForm, pets: 0, morphed: true, countLabel: '顺毛安抚 → 变回少年' });
      }
      return getNezhaState();
    }

    function toggleNezhaCurtains() {
      nezhaState.curtainsOpen = !nezhaState.curtainsOpen;
      spawnBurst(402, 146, nezhaState.curtainsOpen ? '🪟 电动窗帘已拉开' : '🪟 电动窗帘已合上', '#3d7080');
      callbacks.playSfx('lamp');
      callbacks.onToggleNezhaCurtains(nezhaState.curtainsOpen);
      return nezhaState.curtainsOpen;
    }

    function cycleNezhaLights() {
      const order = ['warm', 'gaming', 'movie'];
      const next = order[(order.indexOf(nezhaState.lightMode) + 1) % order.length];
      nezhaState.lightMode = next;
      const labels = { warm: '💡 暖白居家光', gaming: '🎮 电竞霓虹氛围', movie: '🎬 影院微暗光' };
      spawnBurst(668, 266, labels[next], next === 'gaming' ? '#7c5cff' : '#c98828');
      callbacks.playSfx('lamp');
      callbacks.onToggleNezhaLights(next);
      return next;
    }

    function openNezhaFridge() {
      nezhaState.fridgeOpenTimer = 3.2;
      spawnParticles(662, 198, 10, '#c8f5ff', 42, -52, -12, 5, 0.9);
      spawnBurst(660, 140, '🥤 冰汽水来两罐！', '#2b8ab8');
      callbacks.playSfx('water');
      callbacks.onTapNezhaFridge();
    }

    function sitNezhaSofa() {
      nezhaState.sofaSitting = true;
      actor.x = 524; actor.y = 420; actor.tx = 524; actor.ty = 420;
      actor.facing = -1; actor.moving = false;
      snapRuiBesideActor();
      spawnBurst(544, 344, '🎮 一起联机开黑！', '#468a56');
      callbacks.playSfx('step');
      callbacks.onSitNezhaSofa();
    }

    // --- Movie-Authentic Glowing Circular Rune Teleportation Portal (used in Yard & Nezha Courtyard!) ---
    function drawTeleportPortal(cx, cy, isReturn) {
      const pulse = 0.86 + 0.14 * Math.sin(time * 3.4);
      ctx.save();
      ctx.translate(cx, cy);

      // Soft mossy stone ring shadow underneath
      ctx.fillStyle = 'rgba(12, 34, 24, 0.36)';
      ctx.beginPath();
      ctx.ellipse(0, 4, 48, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Inner luminous jade-teal magic pool
      const pg = ctx.createRadialGradient(0, 0, 4, 0, 0, 44);
      pg.addColorStop(0, `rgba(215, 255, 232, ${(0.82 * pulse).toFixed(2)})`);
      pg.addColorStop(0.55, `rgba(68, 224, 158, ${(0.58 * pulse).toFixed(2)})`);
      pg.addColorStop(1, 'rgba(32, 168, 120, 0.05)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 44, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Concentric glowing rune rings (squashed 2.2:1 isometric ellipse)
      ctx.scale(1, 0.45);
      ctx.strokeStyle = `rgba(176, 255, 214, ${(0.92 * pulse).toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.stroke();

      ctx.strokeStyle = `rgba(255, 242, 168, ${(0.82 * pulse).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.stroke();

      // Rotating geometric spatial hexagram & rune ticks (signature Luo Xiaohei spatial rune vibe!)
      ctx.rotate(time * 0.75);
      ctx.strokeStyle = 'rgba(220, 255, 236, 0.85)';
      ctx.lineWidth = 2;
      for (let t = 0; t < 2; t++) {
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const ang = (k * Math.PI * 2) / 3 + t * Math.PI;
          const rx = Math.cos(ang) * 29, ry = Math.sin(ang) * 29;
          if (k === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.stroke();
      }
      // 8 orbiting pixel rune glyphs around the ring
      for (let r = 0; r < 8; r++) {
        const ang = (r * Math.PI) / 4;
        const rx = Math.round(Math.cos(ang) * 36);
        const ry = Math.round(Math.sin(ang) * 36);
        ctx.fillStyle = (r % 2 === 0) ? '#e8fff2' : '#ffe885';
        ctx.fillRect(rx - 3, ry - 3, 6, 6);
      }
      ctx.restore();

      // Rising floating spirit light motes above the portal!
      for (let m = 0; m < 6; m++) {
        const phase = (time * 0.65 + m * 0.17) % 1;
        const mx = Math.round(cx + Math.sin(time * 2.1 + m * 1.9) * 26);
        const my = Math.round(cy + 4 - phase * 48);
        const ma = Math.sin(phase * Math.PI) * 0.9;
        drawPixelRect(mx - 2, my - 2, 4, 4, (m % 2 === 0) ? `rgba(178, 255, 214, ${ma.toFixed(2)})` : `rgba(255, 245, 175, ${ma.toFixed(2)})`);
      }
    }

    function drawTeleportPortalGlow(cx, cy) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const k = dayTime === 'night' ? 0.95 : (dayTime === 'sunset' ? 0.65 : 0.35);
      const r = 64 + 8 * Math.sin(time * 3.0);
      const gr = ctx.createRadialGradient(cx, cy - 6, 4, cx, cy - 6, r);
      gr.addColorStop(0, `rgba(130, 255, 200, ${(0.55 * k).toFixed(2)})`);
      gr.addColorStop(0.55, `rgba(56, 212, 152, ${(0.24 * k).toFixed(2)})`);
      gr.addColorStop(1, 'rgba(32, 168, 120, 0)');
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(cx, cy - 6, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawNpcNameTag(cx, y, name, bgCol, borderCol, textCol) {
      ctx.font = 'bold 10px sans-serif';
      const tw = ctx.measureText(name).width;
      const w = Math.max(30, Math.ceil(tw) + 10), h = 15;
      const x = Math.round(cx - w / 2), ty = Math.round(y);
      drawPixelRect(x - 1, ty - 1, w + 2, h + 2, borderCol || '#2a382c');
      drawPixelRect(x, ty, w, h, bgCol || 'rgba(255, 250, 236, 0.92)');
      ctx.fillStyle = textCol || '#2a382c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(name, Math.round(cx), ty + h / 2 + 0.5);
    }

    // ==================== v30/v31 SCENE 1: NEZHA'S ANCIENT COURTYARD (nezha_yard) ====================
    function ensureNezhaYardStaticCanvas() {
      const modeKey = dayTime + '|' + season;
      if (nezhaYardStaticCanvas && nezhaYardStaticMode === modeKey) return nezhaYardStaticCanvas;
      const c = document.createElement('canvas');
      c.width = MAP_W; c.height = MAP_H;
      const b = c.getContext('2d');
      b.imageSmoothingEnabled = false;
      const pr = (x, y, w, h, col) => { b.fillStyle = col; b.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };

      const isNight = dayTime === 'night';
      const isSunset = dayTime === 'sunset';
      const isMorning = dayTime === 'morning';
      const isSpring = season === 'spring';
      const isSummer = season === 'summer';
      const isAutumn = season === 'autumn';
      const isWinter = season === 'winter';

      // 1. Sky backdrop (y = 0..146)
      const sg = b.createLinearGradient(0, 0, 0, 146);
      if (isNight) {
        sg.addColorStop(0, '#0f1838'); sg.addColorStop(0.6, '#1c2d5c'); sg.addColorStop(1, '#2b406e');
      } else if (isSunset) {
        sg.addColorStop(0, '#cb665a'); sg.addColorStop(0.55, '#f2a46c'); sg.addColorStop(1, '#ffdfa3');
      } else if (isWinter) {
        sg.addColorStop(0, '#89b4d4'); sg.addColorStop(0.6, '#c5dce8'); sg.addColorStop(1, '#eaf2f7');
      } else if (isMorning) {
        sg.addColorStop(0, '#7ccce8'); sg.addColorStop(0.6, '#c2edd9'); sg.addColorStop(1, '#ffebbf');
      } else {
        sg.addColorStop(0, '#62bceb'); sg.addColorStop(0.6, '#a4e0f7'); sg.addColorStop(1, '#dff4e3');
      }
      b.fillStyle = sg;
      b.fillRect(0, 0, MAP_W, 148);

      // 2. Distant Garden Trees + Seasonal Maple / Sakura / Summer Green / Winter Snow Canopies!
      const treeDark = isNight ? '#142e22' : (isWinter ? '#3a5459' : (isAutumn ? '#594a24' : (isSummer ? '#1f5e2c' : '#2f6d34')));
      const treeMid  = isNight ? '#1c4230' : (isWinter ? '#597a80' : (isAutumn ? '#8a6f2e' : (isSummer ? '#348a40' : '#4fa84b')));
      const treeHi   = isNight ? '#28593f' : (isWinter ? '#dbe9f2' : (isAutumn ? '#c49d43' : (isSummer ? '#5ec261' : '#85d66b')));
      const mapleRed = isNight
        ? (isSpring ? '#7a455a' : (isSummer ? '#1c5433' : (isWinter ? '#788fa1' : '#5c261d')))
        : (isSpring ? '#e888a8' : (isSummer ? '#2f8a47' : (isWinter ? '#b6cddb' : '#d95732')));
      const mapleOrg = isNight
        ? (isSpring ? '#995c73' : (isSummer ? '#287043' : (isWinter ? '#a8bfd1' : '#7a3c22')))
        : (isSpring ? '#ffb3cc' : (isSummer ? '#56b85e' : (isWinter ? '#eef6fc' : '#f2953d')));
      const mapleAccent = isNight
        ? (isWinter ? '#d8eaf7' : '#8c4b27')
        : (isSpring ? '#ffe3ee' : (isSummer ? '#8be07e' : (isWinter ? '#ffffff' : '#ffbd4a')));

      for (let tx = 0; tx < MAP_W; tx += 36) {
        const th = 22 + Math.round(hash2(tx * 0.21) * 24);
        pr(tx - 6, 128 - th, 42, th + 26, treeDark);
        pr(tx, 122 - th, 30, th + 12, treeMid);
        pr(tx + 5, 118 - th, 18, 12, treeHi);
      }
      // Iconic seasonal canopy behind left-center & right house roofs (Cherry in Spring / Lush Green in Summer / Crimson Maple in Autumn / Snow-dusted in Winter!)
      [[260, 74, 62, 40], [648, 66, 78, 48], [696, 86, 60, 44]].forEach(([mx, my, mw, mh]) => {
        pr(mx, my, mw, mh, mapleRed);
        pr(mx + 6, my - 6, mw - 14, mh - 10, mapleOrg);
        pr(mx + 14, my + 4, mw - 28, 12, mapleAccent);
      });

      // 3. Traditional White Stucco Courtyard Wall & Curved Grey Tile Coping (白墙灰瓦, y = 114..264)
      const wallCol = isNight ? '#6e767d' : (isSunset ? '#e5d4be' : '#ece9df');
      const wallSh  = isNight ? '#555d66' : (isSunset ? '#cbb89f' : '#d4d0c4');
      const tileCol = isNight ? '#2a3340' : '#4d5761';
      const tileHi  = isNight ? '#3c4756' : '#6e7a85';
      const tileDk  = isNight ? '#1b222c' : '#323a42';

      // Left background wall with circular moon-window (圆洞窗 behind the pavilion — straight from ref-25.jpg!)
      pr(0, 148, 316, 124, wallCol);
      pr(0, 152, 316, 8, wallSh);
      // Grey tile coping ridge on left wall
      pr(0, 134, 318, 16, tileDk);
      pr(0, 136, 318, 10, tileCol);
      for (let gx = 4; gx < 316; gx += 12) pr(gx, 136, 6, 10, tileHi);
      if (isWinter) pr(0, 132, 316, 6, isNight ? '#b5cee0' : '#f2f8fc');

      // Circular Moon-Window (x=224, y=214) revealing lush green bamboo garden behind!
      b.save();
      b.beginPath(); b.arc(226, 214, 28, 0, Math.PI * 2); b.closePath();
      b.fillStyle = tileDk; b.fill();
      b.beginPath(); b.arc(226, 214, 24, 0, Math.PI * 2); b.closePath();
      b.fillStyle = isNight ? '#1b3a2e' : (isWinter ? '#b8d4e0' : '#7ec788'); b.fill();
      b.clip();
      pr(212, 194, 4, 46, treeMid); pr(222, 198, 4, 42, treeDark); pr(234, 190, 4, 50, treeHi);
      b.restore();

      // 4. Main Ancient-Exterior House Facade + Covered Wooden Corridor (x = 300..740, y = 104..284)
      const woodDk  = isNight ? '#291c15' : '#4a3121';
      const woodMid = isNight ? '#3d2a1f' : '#6b4730';
      const woodHi  = isNight ? '#523b2c' : '#8c6142';
      // Main curved upturned grey Chinese roof (飞檐灰瓦屋顶!)
      pr(296, 128, 354, 18, tileDk);
      pr(288, 114, 370, 18, tileCol);
      pr(306, 100, 334, 16, tileCol);
      pr(328, 90,  290, 12, tileDk);
      pr(334, 86,  278, 6,  tileHi);
      // Upturned eaves tips left & right!
      pr(282, 106, 14, 10, tileDk); pr(284, 108, 10, 6, tileHi);
      pr(650, 106, 14, 10, tileDk); pr(652, 108, 10, 6, tileHi);
      // Vertical ceramic tile ribs
      for (let rx = 300; rx < 646; rx += 14) {
        pr(rx, 102, 4, 30, tileHi);
        pr(rx + 4, 102, 2, 30, tileDk);
      }
      if (isWinter) {
        const snTop = isNight ? '#bdd5e6' : '#f7fbff';
        const snMid = isNight ? '#96b4c9' : '#dcecf7';
        pr(328, 86, 290, 10, snTop);
        pr(302, 98, 342, 10, snMid);
        pr(294, 114, 358, 7, snTop);
      }

      // House white wall & timber corridor beam
      pr(306, 146, 336, 138, wallCol);
      pr(306, 146, 336, 10, woodDk); // eaves shadow beam
      pr(306, 274, 336, 12, '#8b918d'); // carved stone foundation plinth

      // Wooden Entrance Sliding Lattice Door (🚪 进屋, x=326..394, y=166..276)
      pr(324, 164, 72, 114, woodDk);
      pr(328, 168, 64, 108, woodMid);
      // Shoji lattice grid glowing warmly from inside!
      const doorPaper = isNight ? '#ffe6a6' : '#f7f0dc';
      pr(332, 174, 24, 52, doorPaper);
      pr(362, 174, 24, 52, doorPaper);
      for (let ly = 186; ly < 224; ly += 12) pr(332, ly, 54, 2, woodDk);
      pr(344, 174, 2, 52, woodDk); pr(374, 174, 2, 52, woodDk);
      pr(332, 232, 24, 40, woodHi); pr(362, 232, 24, 40, woodHi);
      // Door handle & wooden doorstep
      pr(355, 224, 3, 12, '#24160e');
      pr(322, 276, 76, 8, '#a6aca4');

      // HUGE Panoramic Floor-to-Ceiling Glass Window (大落地窗, x=410..622, y=164..274) — peeking into Nezha's ultra-modern room!
      pr(408, 162, 218, 116, woodDk);
      // Warm modern interior glimpse behind glass (bookshelf + recessed LED ceiling strip + warm indoor wall + beanbags!)
      pr(412, 166, 210, 108, isNight ? '#332924' : '#52443b');
      // Recessed smart LED strip on ceiling inside window
      pr(434, 172, 140, 4, '#fff8d8');
      // Terracotta accent hint on left inside window + full bookshelf wall on right inside window!
      pr(414, 178, 42, 92, isNight ? '#823b26' : '#b85032');
      // Bookshelf inside window (x=518..618)
      pr(516, 176, 102, 94, '#242228');
      for (let sy = 186; sy <= 254; sy += 16) {
        pr(518, sy, 98, 2, '#3c3a44');
        for (let bx = 522; bx < 612; bx += 8) {
          const cols = ['#5c92b8', '#d97254', '#e8c468', '#68ad78', '#c8c0b4'];
          pr(bx, sy - 11, 5, 11, cols[(bx + sy) % cols.length]);
        }
      }
      // Silhouettes of grey & red beanbags inside window!
      pr(452, 234, 28, 28, '#6e726e'); pr(484, 232, 28, 30, '#b53f34');
      // Glass pane reflections & wooden sliding mullions
      pr(480, 166, 4, 108, woodDk);
      pr(550, 166, 4, 108, woodDk);
      b.fillStyle = isNight ? 'rgba(130, 195, 225, 0.14)' : 'rgba(220, 248, 255, 0.22)';
      b.fillRect(412, 166, 210, 108);
      // Diagonal glass gleam strips
      b.fillStyle = 'rgba(255, 255, 255, 0.16)';
      b.fillRect(424, 174, 18, 92);
      b.fillRect(500, 174, 12, 92);

      // Covered Corridor Wooden Pillars & Hanging Square Paper Lanterns (木柱回廊 + 宫灯!)
      [308, 404, 628].forEach((px) => {
        pr(px, 148, 12, 134, woodDk);
        pr(px + 2, 148, 7, 132, woodMid);
        pr(px + 3, 148, 2, 130, woodHi);
        pr(px - 2, 276, 16, 8, '#909690'); // stone pillar base
      });
      // Two hanging square cream Chinese lanterns with red tassels!
      [358, 514].forEach((lx) => {
        pr(lx - 1, 148, 2, 10, woodDk);
        pr(lx - 9, 158, 18, 18, '#8a2b22');
        pr(lx - 7, 160, 14, 14, isNight ? '#ffe999' : '#fff6dc');
        pr(lx - 2, 176, 4, 8, '#c9382b'); // red tassel!
      });

      // 5. Left-Mid Emerald Lotus & Koi Pond + Upturned-Eave Ancient Pavilion (凉亭 + 荷花锦鲤池, x=60..308, y=248..444)
      const grassBase = isNight
        ? (isWinter ? '#5c6e78' : '#22452b')
        : (isWinter ? '#dce9f0' : (isAutumn ? '#8c8a45' : (isSummer ? '#479443' : '#63a64a')));
      const grassHi   = isNight
        ? (isWinter ? '#788e9c' : '#2e5c39')
        : (isWinter ? '#f5fbff' : (isAutumn ? '#ad9f52' : (isSummer ? '#62b858' : '#80c45e')));
      pr(0, 266, 310, 210, grassBase);
      for (let gx = 8; gx < 300; gx += 22) {
        pr(gx, 274 + (gx % 15), 14, 6, grassHi);
        pr(gx + 6, 428 + (gx % 12), 16, 6, grassHi);
      }

      // Pond water basin (x=76..292, y=306..428)
      const pw = b.createLinearGradient(80, 306, 286, 428);
      if (isNight) {
        pw.addColorStop(0, '#14383b'); pw.addColorStop(1, '#0d262e');
      } else if (isWinter) {
        pw.addColorStop(0, '#4f8ea1'); pw.addColorStop(1, '#3b7387');
      } else if (isSunset) {
        pw.addColorStop(0, '#3a7a6e'); pw.addColorStop(1, '#265754');
      } else {
        pw.addColorStop(0, '#338c7c'); pw.addColorStop(1, '#226b68');
      }
      b.save();
      b.beginPath(); b.ellipse(186, 368, 114, 60, 0, 0, Math.PI * 2); b.closePath();
      b.fillStyle = isWinter ? (isNight ? '#8295a1' : '#d6e3eb') : (isNight ? '#3e4742' : '#8c9489'); b.fill(); // mossy/snowy rock rim
      b.beginPath(); b.ellipse(186, 368, 106, 53, 0, 0, Math.PI * 2); b.closePath();
      b.fillStyle = pw; b.fill();
      b.restore();

      // Ancient Wooden Pavilion (古风凉亭, x=94..210, y=184..324) overlooking the lotus pond!
      pr(98, 294, 108, 14, woodDk);
      pr(102, 296, 100, 8, woodHi); // wooden railing deck
      for (let rx = 104; rx < 200; rx += 12) pr(rx, 282, 4, 16, woodMid);
      pr(100, 280, 104, 4, woodDk);
      // 4 pavilion corner columns
      [104, 134, 170, 198].forEach((cx) => {
        pr(cx, 224, 6, 74, woodDk);
        pr(cx + 1, 224, 4, 72, woodMid);
      });
      // Upturned double-tier grey tile pavilion roof!
      pr(88, 212, 128, 14, tileDk);
      pr(92, 204, 120, 12, tileCol);
      pr(106, 192, 92, 14, tileCol);
      pr(126, 182, 52, 12, tileDk);
      pr(146, 174, 12, 10, '#c9a659'); // brass roof finial!
      for (let tx = 96; tx < 206; tx += 12) pr(tx, 204, 4, 18, tileHi);
      if (isWinter) {
        pr(114, 184, 76, 8, isNight ? '#b5cee0' : '#f7fbff');
        pr(94, 204, 116, 7, isNight ? '#96b4c9' : '#e6f2fa');
      }

      // Carved Stone Lanterns (石灯笼 — straight from ref-15 & nezha_sheet_1!)
      [[102, 344], [288, 396]].forEach(([sx, sy]) => {
        pr(sx - 8, sy + 20, 16, 6, '#5c635e');
        pr(sx - 4, sy + 4, 8, 18, '#8a918b');
        pr(sx - 7, sy - 6, 14, 12, '#737a74');
        pr(sx - 4, sy - 3, 8, 6, isNight || isSunset ? '#ffe58f' : '#d8dfd8');
        pr(sx - 10, sy - 12, 20, 6, '#5c635e');
        pr(sx - 6, sy - 16, 12, 5, isWinter ? '#eef6fc' : '#7c857e');
      });

      // 6. Spacious Bluestone Courtyard Paving (青石板路, x=284..720, y=282..600 + lower-left path y=432..600)
      const stoneA = isNight ? '#465259' : (isWinter ? '#9eb0b8' : (isSunset ? '#a69e8e' : '#9eab9f'));
      const stoneB = isNight ? '#3d484f' : (isWinter ? '#8fa1ab' : (isSunset ? '#968e7e' : '#8f9e92'));
      const stoneHi = isNight ? '#57656e' : (isWinter ? '#e3f0f7' : (isSunset ? '#bab2a0' : '#b4c2b5'));
      const mortar = isNight ? '#273136' : (isWinter ? '#6c7f8a' : (isSunset ? '#6d695e' : '#657868'));

      // Base courtyard paving
      pr(296, 282, 424, 318, mortar);
      pr(80, 444, 240, 156, grassBase);
      // Stone path leading cleanly from main courtyard down-left to the teleport portal!
      pr(102, 456, 210, 124, mortar);
      for (let row = 0; row < 11; row++) {
        const sy = 286 + row * 28;
        const xMin = sy >= 454 ? 106 : 300;
        const xMax = sy >= 454 ? 698 : 668;
        const shift = (row % 2) * 18;
        for (let sx = xMin + shift; sx < xMax - 24; sx += 44) {
          const col = ((row + Math.floor(sx / 44)) % 2 === 0) ? stoneA : stoneB;
          pr(sx, sy, 40, 24, col);
          pr(sx + 1, sy + 1, 38, 3, stoneHi);
        }
      }
      // Right mossy garden border strip (x=676..800) with bamboo & seasonal maple!
      pr(674, 278, 126, 322, grassBase);
      pr(670, 282, 8, 318, '#5a6e59'); // stone curb

      // Graceful Potted Emerald Bamboo (翠竹盆栽) beside the right courtyard corner
      [694, 710, 722].forEach((bx, bi) => {
        pr(bx, 224 + bi * 14, 5, 118 - bi * 14, isNight ? '#214d31' : '#4a9e4e');
        for (let ny = 240 + bi * 14; ny < 330; ny += 18) pr(bx - 1, ny, 7, 2, isNight ? '#356b46' : '#8bd477');
        pr(bx - 10, 232 + bi * 14, 14, 5, treeHi);
        pr(bx + 4, 246 + bi * 14, 14, 5, treeMid);
      });
      // Ceramic bamboo planter pot
      pr(686, 328, 44, 26, '#5c4b3c');
      pr(688, 330, 40, 20, '#8c7258');
      pr(684, 324, 48, 6, '#a6896b');

      // Right Foreground Ancient Seasonal Tree Trunk & Canopy Corner
      pr(688, 468, 22, 92, woodDk);
      pr(692, 468, 14, 90, woodMid);
      pr(656, 446, 84, 34, mapleRed);
      pr(666, 438, 66, 22, mapleOrg);
      pr(678, 452, 42, 16, mapleAccent);

      nezhaYardStaticCanvas = c;
      nezhaYardStaticMode = modeKey;
      return c;
    }

    function drawNezhaYardSurroundings(visL, visT, visR, visB) {
      const nyImg = getNezhaYardImg();
      if (nyImg) {
        const vw = visR - visL;
        const vh = visB - visT;
        // Seamless horizontal mirrored edge-tiling matching map_farm.webp in landscape!
        const stripW = 96;
        if (visL < 0) {
          let x = 0;
          let flip = true;
          while (x > visL) {
            ctx.save();
            if (flip) {
              ctx.translate(x, 0);
              ctx.scale(-1, 1);
              ctx.drawImage(nyImg, 0, 0, stripW, MAP_H, 0, 0, stripW, MAP_H);
            } else {
              ctx.drawImage(nyImg, 0, 0, stripW, MAP_H, x - stripW, 0, stripW, MAP_H);
            }
            ctx.restore();
            x -= stripW;
            flip = !flip;
          }
        }
        if (visR > MAP_W) {
          let x = MAP_W;
          let flip = true;
          while (x < visR) {
            ctx.save();
            if (flip) {
              ctx.translate(x + stripW, 0);
              ctx.scale(-1, 1);
              ctx.drawImage(nyImg, MAP_W - stripW, 0, stripW, MAP_H, 0, 0, stripW, MAP_H);
            } else {
              ctx.drawImage(nyImg, MAP_W - stripW, 0, stripW, MAP_H, x, 0, stripW, MAP_H);
            }
            ctx.restore();
            x += stripW;
            flip = !flip;
          }
        }
        if (visT < 0) {
          ctx.fillStyle = season === 'winter' ? '#17303d' : (season === 'autumn' ? '#2e1c14' : '#183820');
          ctx.fillRect(visL, visT, vw, -visT + 2);
        }
        if (visB > MAP_H) {
          ctx.fillStyle = season === 'winter' ? '#d4e5f0' : (season === 'autumn' ? '#635927' : '#2a5926');
          ctx.fillRect(visL, MAP_H - 2, vw, visB - MAP_H + 4);
        }
        return;
      }
      const vw = visR - visL;
      ctx.fillStyle = season === 'winter' ? '#c8dce8' : '#3a6e38';
      ctx.fillRect(visL, visT, vw, visB - visT);
    }

    function drawNezhaYardDynamic() {
      const isNight = dayTime === 'night';
      // 1. Subtle night firefly-like stars sparkling softly near the top canopy
      if (isNight) {
        for (let s = 0; s < 14; s++) {
          const sx = 96 + hash2(s + 31) * 608;
          const sy = 14 + hash2(s + 71) * 70;
          const tw = 0.28 + 0.62 * Math.abs(Math.sin(time * 2.1 + s * 1.5));
          ctx.fillStyle = `rgba(255, 250, 210, ${tw.toFixed(2)})`;
          ctx.fillRect(Math.round(sx), Math.round(sy), 3, 3);
        }
      }

      // 2. Live Swimming Koi Fish & Delicate Water Shimmer inside the Painted Stone Lotus Pond (x=140..272, y=336..406)!
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(206, 371, 66, 34, 0, 0, Math.PI * 2);
      ctx.clip();
      // Subtle animated water shimmer pixels
      for (let g = 0; g < 6; g++) {
        const gx = 152 + ((g * 23 + Math.sin(time * 1.1 + g) * 8) % 108);
        const gy = 346 + (g % 3) * 18 + Math.cos(time * 1.3 + g * 2) * 3;
        const ga = 0.22 + 0.26 * (0.5 + 0.5 * Math.sin(time * 2.6 + g * 1.7));
        drawPixelRect(gx, gy, 8, 2, `rgba(225, 252, 246, ${ga.toFixed(2)})`);
      }
      yardKoi.forEach((k) => {
        const wag = Math.sin(time * 5.2 + k.phase) * 2;
        const dir = k.vx >= 0 ? 1 : -1;
        const kx = Math.round(k.x), ky = Math.round(k.y);
        // Subtle submerged shadow beneath koi
        drawPixelRect(kx - 6, ky + 1, 12, 4, 'rgba(18, 56, 54, 0.35)');
        drawPixelRect(kx - 6, ky - 2, 12, 5, k.col);
        drawPixelRect(kx - 2 * dir, ky - 1, 4, 3, k.spot);
        drawPixelRect(kx - 9 * dir, ky - 1 + Math.round(wag * 0.5), 4, 3, k.col);
      });
      ctx.restore();

      // 3. Wooden Martial-Arts Training Post (练功木桩, x=676, y=432) with warm pixel shading & wobble on tap!
      const wob = nezhaState.trainingWobble > 0 ? Math.sin(time * 36) * nezhaState.trainingWobble * 5 : 0;
      const px = Math.round(676 + wob), py = 432;
      ctx.fillStyle = 'rgba(20, 32, 18, 0.34)';
      ctx.beginPath(); ctx.ellipse(px, py + 2, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
      drawPixelRect(px - 8, py - 58, 16, 60, '#3d2412');
      drawPixelRect(px - 6, py - 56, 12, 56, '#8f5d34');
      drawPixelRect(px - 4, py - 54, 4, 52, '#b88250');
      drawPixelRect(px - 9, py - 42, 18, 12, '#cfb482');
      drawPixelRect(px - 9, py - 38, 18, 2, '#8c7246');
      drawPixelRect(px - 9, py - 34, 18, 2, '#8c7246');
      drawPixelRect(px - 22, py - 47, 15, 6, '#4a2d17');
      drawPixelRect(px - 20, py - 45, 13, 3, '#a67244');
      drawPixelRect(px + 7, py - 37, 15, 6, '#4a2d17');
      drawPixelRect(px + 8, py - 35, 12, 3, '#a67244');
      if (season === 'winter') {
        drawPixelRect(px - 7, py - 60, 14, 4, 'rgba(246, 252, 255, 0.90)');
      }

      // 4. Teleportation Rune Portal back to Cottage on lower-left bluestone patio (x=162, y=520)
      drawTeleportPortal(162, 520, true);
    }

    function drawLuye() {
      const lx = Math.round(luyeAI.x), ly = Math.round(luyeAI.y);
      const walkBob = luyeAI.moving ? -Math.abs(Math.sin(luyeAI.walkPhase)) * 6 : 0;
      const walkRot = luyeAI.moving ? Math.sin(luyeAI.walkPhase) * 0.05 : (luyeAI.spotId === 'corridor_practice' ? Math.sin(time * 2.8) * 0.04 : 0);
      const bounce = nezhaState.npcBounce.luye > 0 ? Math.sin(nezhaState.npcBounce.luye * Math.PI) * 10 : Math.sin(time * 2.2) * 1.1;
      const sittingTea = (!luyeAI.moving && luyeAI.spotId === 'pavilion_tea');

      // Soft warm ground contact shadow matching Stardew courtyard lighting
      ctx.fillStyle = 'rgba(22, 28, 20, 0.34)';
      ctx.beginPath(); ctx.ellipse(lx, ly + 2, 22, 8, 0, 0, Math.PI * 2); ctx.fill();

      const im = images.nz_luye;
      if (im && imgOk('nz_luye')) {
        const dh = sittingTea ? 98 : 108;
        const dw = Math.round((im.naturalWidth / im.naturalHeight) * dh);
        ctx.save();
        ctx.translate(lx, Math.round(ly + walkBob - bounce));
        if (walkRot !== 0) ctx.rotate(walkRot);
        if (luyeAI.facing < 0) ctx.scale(-1, 1);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(im, Math.round(-dw / 2), Math.round(-dh), dw, dh);
        ctx.restore();
      }
      if (sittingTea) {
        const cx = lx + 14 * luyeAI.facing, cy = ly - 44;
        drawPixelRect(cx - 4, cy, 8, 6, '#e8f4ec');
        drawPixelRect(cx - 3, cy + 1, 6, 3, '#6eb87a');
      }
      if (!luyeAI.moving && luyeAI.icon) {
        const iy = Math.round(ly - 116 + Math.sin(time * 2.5) * 2);
        ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(luyeAI.icon, lx + 20, iy);
      }
      drawNpcNameTag(lx, ly + 8, '鹿野', 'rgba(236, 244, 248, 0.94)', '#3f5266', '#26394d');
    }

    function drawXiaohei() {
      const form = nezhaState.xiaoheiForm;
      const xhX = Math.round(xiaoheiAI.x);
      const xhY = Math.round(xiaoheiAI.y);
      const walkBob = xiaoheiAI.moving ? -Math.abs(Math.sin(xiaoheiAI.walkPhase)) * (form === 'beast' ? 5 : 7) : 0;
      const walkRot = xiaoheiAI.moving ? Math.sin(xiaoheiAI.walkPhase) * (form === 'beast' ? 0.035 : 0.065) : 0;
      const hopPlay = (!xiaoheiAI.moving && form === 'boy' && (xiaoheiAI.spotId === 'rockery_hop' || xiaoheiAI.spotId === 'chase_butterfly'))
        ? -Math.abs(Math.sin(time * 5.2)) * 5 : 0;
      const bounce = nezhaState.npcBounce.xiaohei > 0 ? Math.sin(nezhaState.npcBounce.xiaohei * Math.PI) * 12 : Math.sin(time * 2.8 + 1.1) * 1.2;

      const shW = form === 'beast' ? (xiaoheiAI.lying ? 86 : 76) : (form === 'cat' ? 22 : 24);
      const shH = form === 'beast' ? 22 : 8;
      ctx.fillStyle = 'rgba(18, 26, 20, 0.36)';
      ctx.beginPath(); ctx.ellipse(xhX, xhY + 4, shW, shH, 0, 0, Math.PI * 2); ctx.fill();

      if (form === 'beast') {
        const a = 0.25 + 0.12 * Math.sin(time * 4.5);
        ctx.strokeStyle = `rgba(92, 235, 168, ${a.toFixed(2)})`;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(xhX, xhY + 4, shW + 6, 24, 0, 0, Math.PI * 2); ctx.stroke();
      }

      const key = form === 'beast' ? 'nz_xiaohei_beast' : (form === 'cat' ? 'nz_xiaohei_cat' : 'nz_xiaohei_boy');
      const im = images[key];
      const dh = form === 'beast' ? 148 : (form === 'cat' ? 48 : 90);
      if (im && imgOk(key)) {
        const dw = Math.round((im.naturalWidth / im.naturalHeight) * dh);
        ctx.save();
        ctx.translate(xhX, Math.round(xhY + walkBob + hopPlay - bounce));
        if (walkRot !== 0) ctx.rotate(walkRot);
        if (xiaoheiAI.facing < 0 && form !== 'beast') ctx.scale(-1, 1);
        else if (xiaoheiAI.facing > 0 && form === 'beast') ctx.scale(-1, 1);
        if (!xiaoheiAI.moving && xiaoheiAI.lying) {
          const breathe = Math.sin(time * 2.2) * 0.022;
          ctx.scale(1.09, (form === 'beast' ? 0.80 : 0.84) + breathe);
        } else if (!xiaoheiAI.moving && form === 'boy' && xiaoheiAI.spotId === 'pond_fish') {
          ctx.scale(1.04, 0.91);
        }
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(im, Math.round(-dw / 2), Math.round(-dh), dw, dh);
        ctx.restore();
      }

      if (form !== 'beast' && xiaoheiAI.spotId === 'chase_butterfly' && dayTime !== 'night' && weather !== 'rainy' && weather !== 'snowy' && season !== 'winter') {
        const bx = Math.round(xiaoheiAI.bfX), by = Math.round(xiaoheiAI.bfY);
        const flap = Math.sin(xiaoheiAI.bfPhase) > 0 ? 4 : 2;
        drawPixelRect(bx - flap - 1, by - 2, flap, 4, '#ffe978');
        drawPixelRect(bx + 1, by - 2, flap, 4, '#ffbe4f');
        drawPixelRect(bx - 1, by - 2, 2, 4, '#4a2b12');
      }

      if (nezhaState.morphFx > 0) {
        const f = nezhaState.morphFx;
        ctx.save();
        ctx.globalAlpha = f * 0.88;
        const puffR = (form === 'beast' ? 74 : 44) * (1.25 - f * 0.35);
        for (let p = 0; p < 7; p++) {
          const ang = (p * Math.PI * 2) / 7 + f * 2;
          const px = xhX + Math.cos(ang) * puffR * 0.6;
          const py = (xhY - dh * 0.45) + Math.sin(ang) * puffR * 0.45;
          ctx.fillStyle = p % 2 === 0 ? '#e6fff2' : '#7ef0b5';
          ctx.beginPath(); ctx.arc(px, py, 16 * f + 6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      const tagLabel = form === 'beast' ? (xiaoheiAI.lying ? '小黑 · 趴卧大黑猫' : '小黑 · 妖化大黑猫') : (form === 'cat' ? '小黑 · 小猫' : '小黑');
      drawNpcNameTag(xhX, xhY + 10, tagLabel,
        form === 'beast' ? 'rgba(26, 46, 38, 0.94)' : 'rgba(234, 250, 236, 0.94)',
        '#2c6b48',
        form === 'beast' ? '#b8ffd8' : '#1f4f32');
    }

    function drawNezhaYardGlow() {
      if (currentMap !== 'nezha_yard') return;
      drawTeleportPortalGlow(162, 520);
      if (dayTime === 'night' || dayTime === 'sunset') {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const k = dayTime === 'night' ? 0.92 : 0.44;
        // Warm glow aligned to stone lantern (264,398), pavilion (154,236), house door (358,224), and wide bookshelf window (538,216)
        [[264, 398, 56], [154, 236, 62], [358, 224, 68], [538, 216, 108]].forEach(([gx, gy, gr]) => {
          const rad = ctx.createRadialGradient(gx, gy, 4, gx, gy, gr);
          rad.addColorStop(0, `rgba(255, 222, 134, ${(0.64 * k).toFixed(2)})`);
          rad.addColorStop(1, 'rgba(255, 176, 78, 0)');
          ctx.fillStyle = rad;
          ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
        if (weather !== 'rainy' && weather !== 'snowy' && season !== 'winter') {
          fireflies.forEach((f, idx) => {
            const fx = 110 + ((f.x * 1.15 + idx * 29) % 580);
            const fy = 260 + ((f.y * 0.8 + idx * 17) % 190);
            const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f.phase));
            if (dayTime === 'sunset' && a < 0.7) return;
            drawPixelRect(fx - 2, fy - 2, 4, 4, `rgba(248, 255, 178, ${a.toFixed(2)})`);
          });
        }
      }
    }

    // ==================== v30 SCENE 2: NEZHA'S ULTRA-MODERN INTERIOR (nezha_home) ====================
    function ensureNezhaHomeStaticCanvas() {
      const modeKey = dayTime + '|' + nezhaState.lightMode;
      if (nezhaHomeStaticCanvas && nezhaHomeStaticMode === modeKey) return nezhaHomeStaticCanvas;
      const c = document.createElement('canvas');
      c.width = MAP_W; c.height = MAP_H;
      const b = c.getContext('2d');
      b.imageSmoothingEnabled = false;
      const pr = (x, y, w, h, col) => { b.fillStyle = col; b.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };

      const lm = nezhaState.lightMode; // 'warm' | 'gaming' | 'movie'
      const dim = lm === 'movie' ? 0.76 : 1.0;

      // 1. Modern Smooth Ceiling with Recessed Smart LED Strip & Track Spotlights (y = 0..84)
      pr(0, 0, MAP_W, 84, lm === 'movie' ? '#2c2928' : (lm === 'gaming' ? '#262436' : '#4f463d'));
      pr(64, 62, 672, 18, lm === 'movie' ? '#1f1d1c' : '#332e2a');
      // Recessed Ceiling Smart LED Light Bar (straight from nezha_sheet_1 middle-left!)
      const ledCol = lm === 'gaming' ? '#6ef2ff' : (lm === 'movie' ? '#b89460' : '#fff8e0');
      pr(190, 52, 420, 6, ledCol);
      // Track spotlights
      [156, 268, 532, 644].forEach((sx) => {
        pr(sx - 6, 44, 12, 10, '#222126');
        pr(sx - 3, 52, 6, 4, ledCol);
      });

      // 2. Back Walls: Left Terracotta-Orange TV Wall + Center Glass Window Frame + Right Dark Modern Geek Wall (y = 80..276)
      // Left iconic warm terracotta-orange accent wall (暖橘红电视背景墙 — straight from ref-45.jpg!)
      const terraMain = lm === 'movie' ? '#8c3c27' : (lm === 'gaming' ? '#a64434' : '#c95334');
      const terraHi   = lm === 'movie' ? '#9e4730' : '#db6544';
      pr(0, 80, 294, 200, terraMain);
      pr(80, 84, 210, 12, terraHi);
      // Right sleek charcoal-slate modern wall (for bookshelf, guitar & beverage fridge!)
      pr(508, 80, 292, 200, lm === 'movie' ? '#24252b' : '#32343b');
      // Center window trim surround
      pr(290, 78, 222, 198, '#232429');

      // 3. Sleek Floor-Standing Tower Speakers flanking the TV (立式音响, straight from ref-45.jpg!)
      [88, 272].forEach((sx) => {
        pr(sx, 134, 14, 136, '#1c1d22');
        pr(sx + 2, 138, 10, 128, '#2f323b');
        pr(sx + 4, 150, 6, 16, '#14151a');
        pr(sx + 4, 174, 6, 16, '#14151a');
        pr(sx + 4, 204, 6, 10, lm === 'gaming' ? '#6ef2ff' : '#4a4e59');
      });

      // Low Modern Media Console + PS5 Upright Tower + Nintendo Switch Dock + Spare Controllers!
      pr(104, 236, 166, 38, '#2b2420');
      pr(106, 238, 162, 6, '#5c4b3f');
      pr(110, 248, 72, 20, '#1c1918');
      pr(190, 248, 72, 20, '#1c1918');
      // White upright PS5 tower on left of console!
      pr(114, 212, 14, 28, '#e8eef5');
      pr(118, 214, 6, 24, '#1b1d24');
      pr(117, 216, 2, 18, '#4cc9ff'); // PS5 signature blue LED strip!
      // Nintendo Switch dock with Neon Blue & Red Joy-Cons!
      pr(146, 222, 28, 16, '#262930');
      pr(142, 222, 5, 16, '#33b5ff'); // Neon Blue Joy-Con
      pr(173, 222, 5, 16, '#ff4d5a'); // Neon Red Joy-Con
      // Game cases & controller charging dock
      pr(198, 226, 24, 12, '#3d414d');
      pr(232, 224, 26, 14, '#244b8a'); pr(236, 226, 6, 10, '#e63946'); pr(244, 226, 6, 10, '#4cc9f0');

      // 4. Right Wall: Floor-to-Ceiling Dark Bookshelf & Collectible Figurine Display (整墙书架 + 手办柜, x=520..626, y=88..264)
      pr(520, 88, 106, 178, '#1e1c21');
      pr(524, 92, 98, 170, '#2c2930');
      for (let sy = 122; sy <= 250; sy += 32) {
        pr(524, sy, 98, 4, '#1b191e');
      }
      // Shelf 1 (top): Colorful manga volumes & collector box
      for (let bx = 528; bx < 616; bx += 8) {
        const mc = ['#4f8ec4', '#d96248', '#ebbf4d', '#58ad72', '#c8b8a8', '#8d6eb8'];
        pr(bx, 98, 6, 22, mc[bx % mc.length]);
      }
      // Shelf 2: Illuminated Glass Figurine Showcase (手办展示柜: yellow duck + mecha + retro handheld!)
      pr(526, 128, 94, 26, '#393d4a');
      pr(528, 130, 90, 2, '#fff5cc'); // shelf display LED!
      // Yellow duck figurine (straight from ref-35.jpg!)
      pr(536, 138, 12, 12, '#ffd447'); pr(546, 142, 4, 4, '#ff7b29'); pr(539, 140, 2, 2, '#222');
      // Retro handheld gameboy/Famicom
      pr(558, 140, 18, 10, '#e8dec8'); pr(561, 142, 8, 6, '#5cb87a'); pr(571, 144, 3, 3, '#d93d3d');
      // Mini mecha / lotus figurine
      pr(588, 134, 14, 16, '#e8eef5'); pr(591, 138, 8, 6, '#e63946'); pr(592, 132, 6, 3, '#ffd447');
      // Shelf 3 & 4: More manga, art books & board games
      for (let sy of [162, 194, 226]) {
        for (let bx = 528; bx < 616; bx += 9) {
          const mc = ['#e8d8b8', '#689970', '#c45b47', '#4f6e8c', '#d9a441', '#9c8c78'];
          pr(bx, sy, 7, 22, mc[(bx + sy) % mc.length]);
        }
      }
      // Iconic Red Electric Guitar leaning beside the bookshelf (straight from nezha_sheet_1!)
      pr(508, 194, 5, 42, '#5c3c24'); // guitar neck
      pr(506, 188, 9, 8, '#2b2626');  // headstock
      pr(502, 232, 18, 28, '#c9322c'); // red electric body
      pr(505, 238, 12, 14, '#f2e8dc'); // pickguard
      pr(508, 242, 6, 6, '#242428');

      // 5. Tall Glass-Door Beverage Mini-Fridge (满冰箱汽水, x=636..692, y=126..266)
      pr(636, 126, 56, 140, '#1e2229');
      pr(640, 130, 48, 14, '#2a303b');
      pr(654, 134, 20, 6, '#4ae6ff'); // digital 4°C LED readout!
      // Glowing cold interior shelves packed with colorful soda cans & bottles!
      pr(642, 148, 44, 112, '#d6f2ff');
      const sodaRows = [
        ['#e63946', '#e63946', '#ff9f1c', '#2ec4b6', '#4cc9f0'],
        ['#ff9f1c', '#ff9f1c', '#70c1b3', '#70c1b3', '#e63946'],
        ['#4cc9f0', '#9b5de5', '#f15bb5', '#fee440', '#00bbf9'],
        ['#52b788', '#52b788', '#e63946', '#ff9f1c', '#4cc9f0']
      ];
      sodaRows.forEach((row, ri) => {
        const ry = 154 + ri * 26;
        pr(642, ry + 18, 44, 3, '#8fb8cc');
        row.forEach((col, ci) => {
          pr(645 + ci * 8, ry + 4, 6, 14, col);
          pr(646 + ci * 8, ry + 2, 4, 3, '#ffffff');
        });
      });
      // Glass reflection overlay on fridge door
      b.fillStyle = 'rgba(255, 255, 255, 0.20)';
      b.fillRect(644, 150, 10, 108);

      // Wall Smart-Home Lighting Touch Panel (💡 智能灯光开关, x=660..692, y=280..314)
      pr(660, 280, 32, 34, '#262930');
      pr(663, 283, 26, 28, '#eef4f8');
      pr(667, 287, 18, 8, lm === 'gaming' ? '#8c5cff' : (lm === 'movie' ? '#4a4e5c' : '#ffd866'));
      pr(667, 298, 7, 7, '#68c481'); pr(678, 298, 7, 7, '#58a6d8');

      // 6. Warm Modern Wood Plank Floor with subtle grain, staggered joints & soft wall-base ambient shadow (y = 276..600)
      const flA = lm === 'movie' ? '#6e523a' : '#9c7754';
      const flB = lm === 'movie' ? '#634933' : '#8f6b49';
      const flHi = lm === 'movie' ? 'rgba(255, 224, 184, 0.05)' : 'rgba(255, 232, 192, 0.11)';
      const flLine = lm === 'movie' ? '#4f3927' : '#735336';
      pr(0, 276, MAP_W, 324, flA);
      for (let row = 0, fy = 276; fy < MAP_H; fy += 24, row++) {
        if (row % 2 === 0) pr(0, fy, MAP_W, 24, flB);
        pr(0, fy, MAP_W, 2, flLine);
        pr(0, fy + 3, MAP_W, 3, flHi);
        // Staggered horizontal plank end-joints & subtle wood knots
        const off = (row % 3) * 68 + 34;
        for (let jx = off; jx < MAP_W; jx += 180) {
          pr(jx, fy + 2, 2, 22, flLine);
          pr(jx + 28, fy + 10, 14, 2, 'rgba(72, 46, 24, 0.16)');
        }
      }
      // Sleek modern charcoal baseboard + soft wall-floor ambient occlusion gradient
      pr(0, 270, MAP_W, 8, '#262326');
      const wallAO = b.createLinearGradient(0, 278, 0, 304);
      wallAO.addColorStop(0, 'rgba(22, 14, 10, 0.34)');
      wallAO.addColorStop(1, 'rgba(22, 14, 10, 0)');
      b.fillStyle = wallAO;
      b.fillRect(0, 278, MAP_W, 26);
      // Grounded shadow beneath TV console, tower speakers, bookshelf & soda fridge
      b.fillStyle = 'rgba(18, 12, 8, 0.24)';
      b.fillRect(86, 274, 204, 8);
      b.fillRect(516, 266, 178, 12);

      // 7. Large Round Cream Plush Living Rug with soft contact shadow & cozy wool weave
      b.save();
      b.beginPath(); b.ellipse(396, 417, 210, 97, 0, 0, Math.PI * 2); b.closePath();
      b.fillStyle = 'rgba(32, 20, 12, 0.22)'; b.fill();
      b.beginPath(); b.ellipse(396, 412, 206, 94, 0, 0, Math.PI * 2); b.closePath();
      b.fillStyle = lm === 'movie' ? '#9e927c' : '#d6cbb4'; b.fill();
      b.beginPath(); b.ellipse(396, 410, 198, 88, 0, 0, Math.PI * 2); b.closePath();
      b.fillStyle = lm === 'movie' ? '#bfb39b' : '#f2ead7'; b.fill();
      b.beginPath(); b.ellipse(396, 408, 186, 80, 0, 0, Math.PI * 2); b.closePath();
      b.strokeStyle = lm === 'movie' ? 'rgba(145, 134, 114, 0.5)' : 'rgba(206, 193, 166, 0.65)';
      b.lineWidth = 2; b.stroke();
      b.fillStyle = lm === 'movie' ? '#b0a38b' : '#e6dcc5';
      for (let rx = 230; rx < 560; rx += 26) {
        for (let ry = 350; ry < 470; ry += 22) {
          if (Math.hypot((rx - 396) / 185, (ry - 410) / 80) < 0.92) {
            b.fillRect(rx + (ry % 9), ry, 6, 3);
          }
        }
      }
      b.restore();

      // 8. Traditional Wooden Shoji Lattice Exit Doorway on Lower-Left (🚪 出院子, x=104..202, y=496..576)
      b.fillStyle = 'rgba(24, 14, 8, 0.28)';
      b.fillRect(102, 568, 102, 10);
      pr(104, 496, 98, 76, '#3d2717');
      pr(108, 500, 90, 68, '#7a5233');
      pr(114, 506, 78, 56, '#efe6cf');
      for (let lx = 134; lx <= 174; lx += 20) pr(lx, 506, 3, 56, '#5c3c24');
      for (let ly = 524; ly <= 544; ly += 20) pr(114, ly, 78, 3, '#5c3c24');
      // Cozy woven entry mat inside doorway
      pr(116, 478, 74, 16, '#4c6947');
      pr(118, 480, 70, 12, '#6b8c63');
      pr(122, 483, 62, 6, '#87ab7d');

      nezhaHomeStaticCanvas = c;
      nezhaHomeStaticMode = modeKey;
      return c;
    }

    function drawNezhaHomeSurroundings(visL, visT, visR, visB) {
      const vw = visR - visL;
      const lm = nezhaState.lightMode;
      drawPixelRect(visL, visT, vw, Math.max(0, 84 - visT), lm === 'movie' ? '#2c2928' : '#4f463d');
      if (visL < 0) {
        drawPixelRect(visL, 80, -visL + 2, 200, lm === 'movie' ? '#8c3c27' : '#c95334');
      }
      if (visR > MAP_W) {
        drawPixelRect(MAP_W - 2, 80, visR - MAP_W + 4, 200, lm === 'movie' ? '#24252b' : '#32343b');
      }
      drawPixelRect(visL, 276, vw, Math.max(0, visB - 276), lm === 'movie' ? '#6e523a' : '#9c7754');
      const plankLine = lm === 'movie' ? '#5c422c' : '#856242';
      for (let py = 278; py < visB; py += 20) {
        drawPixelRect(visL, py, vw, 2, plankLine);
      }
    }

    function drawNezhaHomeDynamic() {
      const isNight = dayTime === 'night';
      const isSunset = dayTime === 'sunset';

      // 1. Panoramic Glass Window showing the REAL handcrafted seasonal pixel-art courtyard outside! (x=298..502, y=84..250)
      const wx = 298, wy = 84, ww = 204, wh = 166;
      const nyImg = getNezhaYardImg();
      if (nyImg) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(wx, wy, ww, wh);
        ctx.clip();
        ctx.imageSmoothingEnabled = false;
        // Frame the lush pavilion, moon gate, lotus pond & seasonal canopy cleanly through the panoramic window!
        ctx.drawImage(nyImg, 36, 40, 310, 252, wx, wy, ww, wh);
        if (isNight) {
          ctx.fillStyle = 'rgba(14, 24, 58, 0.52)';
          ctx.fillRect(wx, wy, ww, wh);
          drawPixelRect(wx + 86, wy + 18, 3, 3, '#fff8c4');
          drawPixelRect(wx + 126, wy + 30, 3, 3, '#fff8c4');
        } else if (isSunset) {
          ctx.fillStyle = 'rgba(255, 132, 60, 0.22)';
          ctx.fillRect(wx, wy, ww, wh);
        }
        // Subtle diagonal glass pane sheen
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.moveTo(wx + 14, wy); ctx.lineTo(wx + 56, wy);
        ctx.lineTo(wx + 12, wy + wh); ctx.lineTo(wx - 20, wy + wh);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      } else {
        drawPixelRect(wx, wy, ww, 72, isNight ? '#16244a' : (isSunset ? '#f09f68' : '#8ed9f5'));
        drawPixelRect(wx, wy + 72, ww, 94, isNight ? '#1b3d28' : '#66ab4e');
      }
      // Sleek dark window mullions
      drawPixelRect(wx + 68, wy, 3, wh, '#2a2c33');
      drawPixelRect(wx + 136, wy, 3, wh, '#2a2c33');

      // Motorized Dark Charcoal Pleated Curtains (电动窗帘 — smooth slide!)
      const closedFrac = 1 - nezhaState.curtainPos; // 0 = wide open (side panels only), 1 = fully closed
      const sideW = Math.round(24 + closedFrac * 78);
      // Left curtain panel
      drawPixelRect(wx, wy, sideW, wh, '#2c2b30');
      for (let fx = wx + 5; fx < wx + sideW - 3; fx += 10) {
        drawPixelRect(fx, wy, 3, wh, '#3c3b42');
      }
      // Right curtain panel
      drawPixelRect(wx + ww - sideW, wy, sideW, wh, '#2c2b30');
      for (let fx = wx + ww - sideW + 4; fx < wx + ww - 3; fx += 10) {
        drawPixelRect(fx, wy, 3, wh, '#3c3b42');
      }
      // Top motorized rail track
      drawPixelRect(wx - 4, wy - 3, ww + 8, 5, '#191a1f');

      // 2. HUGE Flat-Screen TV with LIVE Animated Pixel Game (`LVL 3-1` potted plant platformer from ref-45.jpg!)
      const tx = 108, ty = 118, tw = 156, th = 104;
      drawPixelRect(tx - 4, ty - 4, tw + 8, th + 8, '#17181d');
      drawPixelRect(tx, ty, tw, th, '#e8f7e4'); // bright cheerful game sky!
      // Game HUD bar: P1 hearts/coins, P2 hearts/coins, timer
      drawPixelRect(tx + 6, ty + 5, 42, 7, '#58c9b9');
      drawPixelRect(tx + 56, ty + 5, 42, 7, '#f26d5b');
      drawPixelRect(tx + 124, ty + 5, 24, 7, '#4a4e59');
      // Potted plant platforms (straight from ref-45.jpg!)
      drawPixelRect(tx + 8, ty + 62, 46, 36, '#9c6c52');  // left terracotta pot
      drawPixelRect(tx + 14, ty + 40, 34, 22, '#4f9c54'); // leafy bush
      drawPixelRect(tx + 62, ty + 54, 52, 44, '#8a5c44'); // center big pot
      drawPixelRect(tx + 58, ty + 24, 62, 30, '#62b856'); // tall palm fronds
      drawPixelRect(tx + 118, ty + 70, 32, 28, '#8a8c94'); // right stone pot
      // Bouncing animated game characters controlled by Nezha & Wuxian!
      const p1Jump = Math.abs(Math.sin(time * 5.2)) * 16;
      const p2Jump = Math.abs(Math.sin(time * 4.4 + 1.4)) * 18;
      const p1X = Math.round(tx + 34 + Math.sin(time * 1.9) * 14);
      const p1Y = Math.round(ty + 54 - p1Jump);
      const p2X = Math.round(tx + 86 + Math.cos(time * 1.6) * 16);
      const p2Y = Math.round(ty + 46 - p2Jump);
      // Red/orange player critter (Nezha!)
      drawPixelRect(p1X - 5, p1Y - 6, 10, 10, '#f25c43');
      drawPixelRect(p1X - 2, p1Y - 4, 2, 2, '#1c1c1c'); drawPixelRect(p1X + 2, p1Y - 4, 2, 2, '#1c1c1c');
      // Cyan-blue player critter (Wuxian!)
      drawPixelRect(p2X - 5, p2Y - 6, 10, 10, '#44d4c6');
      drawPixelRect(p2X - 2, p2Y - 4, 2, 2, '#1c1c1c'); drawPixelRect(p2X + 2, p2Y - 4, 2, 2, '#1c1c1c');
      // Floating gold coins & purple enemy sprite
      const coinBob = Math.round(Math.sin(time * 6) * 2);
      drawPixelRect(tx + 76, ty + 32 + coinBob, 6, 6, '#ffd84d');
      drawPixelRect(tx + 128, ty + 52 - coinBob, 10, 10, '#8d80e0');
      // "LVL 3-1" bottom bar
      drawPixelRect(tx + 54, ty + 92, 48, 9, 'rgba(20,24,28,0.65)');
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('LVL 3-1', tx + 78, ty + 97);

      // 3. Open Fridge Door Animation when grabbing cold soda!
      if (nezhaState.fridgeOpenTimer > 0) {
        drawPixelRect(640, 146, 48, 116, '#e6f9ff');
        // Swung-open glass door frame to the right
        drawPixelRect(690, 138, 18, 126, '#2a303b');
        drawPixelRect(693, 146, 12, 110, 'rgba(180, 238, 255, 0.55)');
      }

      // 4. Small Round Wooden Coffee Table with Cold Soda Cans & Snack Bowl (零食饮料区, x=344, y=424)
      ctx.fillStyle = 'rgba(20, 16, 12, 0.24)';
      ctx.beginPath(); ctx.ellipse(344, 434, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
      drawPixelRect(324, 418, 5, 16, '#6e492b');
      drawPixelRect(359, 418, 5, 16, '#6e492b');
      ctx.fillStyle = '#a87648';
      ctx.beginPath(); ctx.ellipse(344, 414, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c9945e';
      ctx.beginPath(); ctx.ellipse(344, 412, 30, 10, 0, 0, Math.PI * 2); ctx.fill();
      // 2 cold soda cans + crispy potato chip snack bowl!
      drawPixelRect(326, 402, 7, 11, '#e63946'); drawPixelRect(327, 401, 5, 2, '#e8eef5');
      drawPixelRect(336, 403, 7, 10, '#2ec4b6'); drawPixelRect(337, 402, 5, 2, '#e8eef5');
      drawPixelRect(348, 404, 16, 8, '#f5d259'); drawPixelRect(350, 401, 12, 4, '#ffe98a'); // chips bowl!
    }

    function drawNezhaCharacter() {
      const nx = 274, ny = 384;
      const act = nezhaHomeAnim.nezhaAct;
      const mash = act === 'cheer' ? -Math.abs(Math.sin(time * 14)) * 7 : (act === 'lean' ? Math.sin(time * 16) * 2.0 : Math.sin(time * 12) * 1.3);
      const rot = act === 'cheer' ? Math.sin(time * 14) * 0.08 : (act === 'sip' ? 0.08 : (act === 'lean' ? -0.07 : 0));
      const ox = act === 'sip' ? 6 : (act === 'lean' ? -4 : 0);
      const bounce = nezhaState.npcBounce.nezha > 0 ? Math.sin(nezhaState.npcBounce.nezha * Math.PI) * 8 : 0;
      // Iconic Plush Grey Beanbag Chair (灰色懒人沙发 — straight from ref-35.jpg!)
      ctx.fillStyle = 'rgba(18, 16, 14, 0.28)';
      ctx.beginPath(); ctx.ellipse(nx, ny + 8, 50, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5a5c58';
      ctx.beginPath(); ctx.ellipse(nx - 4, ny - 14, 48, 36, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7c7e76';
      ctx.beginPath(); ctx.ellipse(nx - 6, ny - 20, 42, 30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#92948b';
      ctx.beginPath(); ctx.ellipse(nx - 12, ny - 28, 24, 14, -0.2, 0, Math.PI * 2); ctx.fill();

      // Nezha pixel sprite lounging with red gamepad + lively gaming micro-actions!
      const im = images.nz_nezha;
      if (im && imgOk('nz_nezha')) {
        const dh = 92;
        const dw = Math.round((im.naturalWidth / im.naturalHeight) * dh);
        ctx.save();
        ctx.translate(Math.round(nx + 2 + ox), Math.round(ny + 10 - bounce + mash));
        if (rot !== 0) ctx.rotate(rot);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(im, Math.round(-dw / 2), Math.round(-dh), dw, dh);
        ctx.restore();
      }
      if (act === 'sip') {
        drawPixelRect(nx + 18, Math.round(ny - 42 + Math.sin(time * 8) * 2), 8, 12, '#e63946');
        drawPixelRect(nx + 19, Math.round(ny - 44 + Math.sin(time * 8) * 2), 6, 2, '#eef5fa');
      }
      drawNpcNameTag(nx, ny + 18, '哪吒', 'rgba(255, 244, 240, 0.94)', '#a8362a', '#7a1f16');
    }

    function drawWuxianCharacter() {
      const wx = 408, wy = 382;
      const act = nezhaHomeAnim.wuxianAct;
      const mash = act === 'nod' ? Math.sin(time * 7) * 2.2 : Math.sin(time * 8 + 1.1) * 0.8;
      const rot = act === 'sip' ? -0.05 : (act === 'nod' ? Math.sin(time * 6) * 0.04 : 0);
      const bounce = nezhaState.npcBounce.wuxian > 0 ? Math.sin(nezhaState.npcBounce.wuxian * Math.PI) * 8 : 0;
      // Iconic Plush Red Beanbag Chair (红色懒人沙发 — straight from ref-35.jpg!)
      ctx.fillStyle = 'rgba(18, 16, 14, 0.28)';
      ctx.beginPath(); ctx.ellipse(wx, wy + 8, 50, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#8f261e';
      ctx.beginPath(); ctx.ellipse(wx + 4, wy - 14, 48, 36, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c43b30';
      ctx.beginPath(); ctx.ellipse(wx + 6, wy - 20, 42, 30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#de574b';
      ctx.beginPath(); ctx.ellipse(wx + 12, wy - 28, 24, 14, 0.2, 0, Math.PI * 2); ctx.fill();

      // Wuxian pixel sprite sitting upright calmly with dark grey gamepad + serene tea/soda sip!
      const im = images.nz_wuxian;
      if (im && imgOk('nz_wuxian')) {
        const dh = 98;
        const dw = Math.round((im.naturalWidth / im.naturalHeight) * dh);
        ctx.save();
        ctx.translate(Math.round(wx - 2), Math.round(wy + 10 - bounce + mash));
        if (rot !== 0) ctx.rotate(rot);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(im, Math.round(-dw / 2), Math.round(-dh), dw, dh);
        ctx.restore();
      }
      if (act === 'sip') {
        drawPixelRect(wx - 22, Math.round(wy - 44 + Math.sin(time * 6) * 1.5), 8, 10, '#2ec4b6');
        drawPixelRect(wx - 21, Math.round(wy - 46 + Math.sin(time * 6) * 1.5), 6, 2, '#eef5fa');
      }
      drawNpcNameTag(wx, wy + 18, '无限', 'rgba(235, 246, 244, 0.94)', '#47706a', '#234742');
    }

    function drawNezhaHomeGuestSofa() {
      const sx = 544, sy = 414;
      // Cozy Open Olive-Green Double Beanbag Lounger for Chongbao & Rui!
      ctx.fillStyle = 'rgba(18, 16, 14, 0.26)';
      ctx.beginPath(); ctx.ellipse(sx, sy + 10, 56, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3b5732';
      ctx.beginPath(); ctx.ellipse(sx, sy - 10, 54, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5c824c';
      ctx.beginPath(); ctx.ellipse(sx, sy - 16, 48, 28, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#79a365';
      ctx.beginPath(); ctx.ellipse(sx - 6, sy - 24, 28, 12, -0.1, 0, Math.PI * 2); ctx.fill();
      // Spare gamepad resting on cushion when empty
      if (!nezhaState.sofaSitting) {
        drawPixelRect(sx - 9, sy - 12, 18, 10, '#2a2e38');
        drawPixelRect(sx - 6, sy - 9, 4, 4, '#5ce6d0');
        drawPixelRect(sx + 3, sy - 9, 4, 4, '#ff6b7a');
        drawNpcNameTag(sx, sy + 18, '🎮 来一起玩', 'rgba(236, 250, 232, 0.92)', '#3f7848', '#22522b');
      }
    }

    function drawNezhaHomeGlow() {
      if (currentMap !== 'nezha_home') return;
      const lm = nezhaState.lightMode;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      // TV lively cyan-green screen glow on room
      const tvGr = ctx.createRadialGradient(186, 174, 10, 186, 174, 150);
      tvGr.addColorStop(0, lm === 'movie' ? 'rgba(142, 245, 205, 0.44)' : 'rgba(142, 245, 205, 0.24)');
      tvGr.addColorStop(1, 'rgba(80, 200, 170, 0)');
      ctx.fillStyle = tvGr;
      ctx.beginPath(); ctx.arc(186, 174, 150, 0, Math.PI * 2); ctx.fill();

      // Ceiling smart ambient lighting wash!
      if (lm === 'gaming') {
        const g1 = ctx.createRadialGradient(260, 110, 10, 260, 110, 240);
        g1.addColorStop(0, 'rgba(84, 224, 255, 0.34)');
        g1.addColorStop(1, 'rgba(84, 224, 255, 0)');
        ctx.fillStyle = g1; ctx.fillRect(0, 0, MAP_W, MAP_H);
        const g2 = ctx.createRadialGradient(560, 120, 10, 560, 120, 240);
        g2.addColorStop(0, 'rgba(186, 98, 255, 0.32)');
        g2.addColorStop(1, 'rgba(186, 98, 255, 0)');
        ctx.fillStyle = g2; ctx.fillRect(0, 0, MAP_W, MAP_H);
      } else if (lm === 'warm') {
        const w1 = ctx.createRadialGradient(400, 88, 12, 400, 88, 280);
        w1.addColorStop(0, 'rgba(255, 242, 198, 0.34)');
        w1.addColorStop(1, 'rgba(255, 214, 138, 0)');
        ctx.fillStyle = w1; ctx.fillRect(0, 0, MAP_W, MAP_H);
      }
      // Fridge cool cyan glow
      const fg = ctx.createRadialGradient(664, 196, 6, 664, 196, nezhaState.fridgeOpenTimer > 0 ? 110 : 62);
      fg.addColorStop(0, nezhaState.fridgeOpenTimer > 0 ? 'rgba(164, 242, 255, 0.52)' : 'rgba(128, 228, 255, 0.24)');
      fg.addColorStop(1, 'rgba(128, 228, 255, 0)');
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(664, 196, 110, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Movie mode soft cozy vignette darkening
      if (lm === 'movie' || !nezhaState.curtainsOpen) {
        const darkA = (lm === 'movie' ? 0.24 : 0) + (!nezhaState.curtainsOpen ? 0.14 : 0);
        ctx.fillStyle = `rgba(12, 14, 26, ${darkA.toFixed(2)})`;
        ctx.fillRect(0, 0, MAP_W, MAP_H);
      }
    }

    function hitNezhaDecor(pt) {
      if (currentMap === 'nezha_yard') {
        if (hitRect(pt, HOTSPOTS.nezhaYardPortal)) return { kind: 'portal', target: 'farm', rx: 162, ry: 520 };
        if (hitRect(pt, HOTSPOTS.nezhaYardDoor)) return { kind: 'door', target: 'nezha_home', rx: 360, ry: 228 };
        if (hitRect(pt, getLuyeRect())) return { kind: 'nezha_luye', rx: Math.round(luyeAI.x), ry: Math.round(luyeAI.y - 52) };
        if (hitRect(pt, getXiaoheiRect())) return { kind: 'nezha_xiaohei', rx: Math.round(xiaoheiAI.x), ry: Math.round(xiaoheiAI.y - 44) };
        if (hitRect(pt, HOTSPOTS.nezhaTrainingPost)) return { kind: 'nezha_extra', id: 'training', rx: 668, ry: 404 };
        if (hitRect(pt, HOTSPOTS.nezhaKoiPond)) return { kind: 'nezha_extra', id: 'koi_pond', rx: 204, ry: 368 };
        return null;
      }
      if (currentMap === 'nezha_home') {
        if (hitRect(pt, HOTSPOTS.nezhaHomeDoor)) return { kind: 'door', target: 'nezha_yard', rx: 152, ry: 526 };
        if (hitRect(pt, HOTSPOTS.nezhaHomeNezha)) return { kind: 'nezha_nezha', rx: 274, ry: 356 };
        if (hitRect(pt, HOTSPOTS.nezhaHomeWuxian)) return { kind: 'nezha_wuxian', rx: 408, ry: 356 };
        if (hitRect(pt, HOTSPOTS.nezhaHomeGuestSofa)) return { kind: 'nezha_sofa', rx: 544, ry: 404 };
        if (hitRect(pt, HOTSPOTS.nezhaHomeFridge)) return { kind: 'nezha_fridge', rx: 664, ry: 196 };
        if (hitRect(pt, HOTSPOTS.nezhaHomeLightSwitch)) return { kind: 'nezha_lights', rx: 676, ry: 296 };
        if (hitRect(pt, HOTSPOTS.nezhaHomeCurtains)) return { kind: 'nezha_curtains', rx: 402, ry: 164 };
        if (hitRect(pt, HOTSPOTS.nezhaHomeTV)) return { kind: 'nezha_extra', id: 'tv', rx: 186, ry: 174 };
        if (hitRect(pt, HOTSPOTS.nezhaHomeShelf)) return { kind: 'nezha_extra', id: 'shelf', rx: 572, ry: 174 };
        return null;
      }
      return null;
    }

    // ==================== v34 TOWN PARK (park) + LAO WU CORNER + SILENT HOME CAT STANDOFF ====================
    const parkState = {
      seat: null,         // null | 'bench' | 'picnic' | 'swing' | 'fitness' | 'laowu' | 'lake'
      timer: 0,
      fitnessKind: 0,     // 0=太极推手器, 1=漫步机, 2=单杠
      swingPhase: 0,
      pending: null       // { kind, tx, ty }
    };

    const PARK_FISH = [
      { x: 162, y: 158, vx: 14, vy: 3,  col: '#f27c38', hi: '#ffd4a3', phase: 0.4 },
      { x: 214, y: 186, vx: -12, vy: -2, col: '#f5b642', hi: '#fff1b8', phase: 1.9 },
      { x: 184, y: 204, vx: 11, vy: -3, col: '#eb5e4f', hi: '#ffc6be', phase: 3.1 },
      { x: 248, y: 138, vx: -13, vy: 2, col: '#e8eff2', hi: '#ffffff', phase: 4.5 }
    ];

    // v35 Permanent Park Resident Cats (Cow Cat & Orange Tabby — NEVER disappear; roam freely, Lao Wu when approached or seated on bench!)
    const PARK_ROAM_SPOTS = [
      { x: 256, y: 266, area: '湖边草坪',   pref: ['sit', 'nap', 'chase'] },
      { x: 310, y: 174, area: '湖边栈道旁', pref: ['sit', 'walk'] },
      { x: 212, y: 348, area: '野餐草地',   pref: ['nap', 'chase', 'sit'] },
      { x: 294, y: 446, area: '花坛草坪',   pref: ['chase', 'sit', 'nap'] },
      { x: 356, y: 422, area: '喷泉长椅旁', pref: ['sit', 'nap'] },
      { x: 454, y: 430, area: '喷泉南草坪', pref: ['chase', 'sit'] },
      { x: 486, y: 274, area: '喷泉东步道', pref: ['sit', 'walk'] },
      { x: 526, y: 332, area: '林荫草地',   pref: ['nap', 'chase', 'sit'] },
      { x: 564, y: 462, area: '老吴石台',   pref: ['sit', 'nap'] },
      { x: 632, y: 458, area: '石台东侧',   pref: ['sit', 'nap'] },
      { x: 472, y: 174, area: '秋千旁草坪', pref: ['chase', 'sit'] },
      { x: 330, y: 224, area: '喷泉西花坛', pref: ['sit', 'chase'] }
    ];

    const parkCats = [
      { id: 'cow',    name: '奶牛猫', x: 294, y: 446, tx: 294, ty: 446, facing: 1,  activity: 'sit',  actTimer: 4.5, spotIdx: 3,  bfAngle: 0,   quip: '', quipTimer: 0 },
      { id: 'orange', name: '橘猫',   x: 534, y: 336, tx: 534, ty: 336, facing: -1, activity: 'nap',  actTimer: 5.2, spotIdx: 7,  bfAngle: 2.4, quip: '', quipTimer: 0 }
    ];

    // 6-stage classic Lao Wu nose-to-nose standoff loop (Real streamed laowu.mp3 audio + dedicated volume slider!)
    const LAO_WU_PHASES = [
      { id: 'wail',     dur: 2.35, speaker: 'cow',    text: '老吴——！！' },
      { id: 'mumble',   dur: 2.25, speaker: 'orange', text: '内个内个内个…' },
      { id: 'chomp',    dur: 1.95, speaker: 'cow',    text: '嚼嚼嚼…' },
      { id: 'hiss',     dur: 1.85, speaker: 'orange', text: '哈——！！' },
      { id: 'paw',      dur: 2.05, speaker: 'cow',    text: '（抬爪试探）' },
      { id: 'deadlock', dur: 2.55, speaker: 'both',   text: '……（僵持不动）' }
    ];
    const laoWuState = {
      mode: 'roaming',      // 'roaming' | 'converging' | 'standoff'
      modeTimer: 0,
      modeDur: 16.0,
      cooldown: 1.4,        // brief grace after entering park or finishing a round
      stageX: 600,
      stageY: 462,
      forBench: false,
      phaseIdx: 0,
      phaseTimer: 0,
      audioActive: false
    };

    function clampParkStandoffStage(sx, sy) {
      // If near the right-lower patio, snap cleanly onto the dedicated wooden-bench stone stage!
      if (sx > 496 && sy > 364) return { x: 600, y: 462 };
      let x = Math.max(178, Math.min(626, sx));
      let y = Math.max(210, Math.min(484, sy));
      // Avoid upper-left lake
      if (x < 306 && y < 238) { x = 318; y = Math.max(y, 246); }
      // Avoid central fountain circle (400, 290, r~90)
      const fdx = x - 400, fdy = y - 290;
      const fd = Math.hypot(fdx, fdy);
      if (fd < 96) {
        const ang = fd > 0.1 ? Math.atan2(fdy, fdx) : Math.PI * 0.5;
        x = Math.max(178, Math.min(626, 400 + Math.cos(ang) * 104));
        y = Math.max(210, Math.min(484, 290 + Math.sin(ang) * 104));
      }
      return { x: Math.round(x), y: Math.round(y) };
    }

    function pickParkCatNextSpot(cat, otherCat) {
      let bestIdx = Math.floor(Math.random() * PARK_ROAM_SPOTS.length);
      for (let tries = 0; tries < 8; tries++) {
        const cand = Math.floor(Math.random() * PARK_ROAM_SPOTS.length);
        if (cand === cat.spotIdx) continue;
        const sp = PARK_ROAM_SPOTS[cand];
        if (otherCat && Math.hypot(sp.x - otherCat.tx, sp.y - otherCat.ty) < 110) continue;
        bestIdx = cand;
        break;
      }
      const sp = PARK_ROAM_SPOTS[bestIdx];
      cat.spotIdx = bestIdx;
      cat.tx = sp.x + Math.round((Math.random() - 0.5) * 26);
      cat.ty = sp.y + Math.round((Math.random() - 0.5) * 18);
      cat.activity = 'walk';
      cat.actTimer = 4.0 + Math.random() * 4.5;
    }

    function scatterParkCatsToRoam(showQuip) {
      if (laoWuState.audioActive) {
        laoWuState.audioActive = false;
        callbacks.syncLaoWuAudio(false);
      }
      laoWuState.mode = 'roaming';
      laoWuState.modeTimer = 0;
      laoWuState.forBench = false;
      laoWuState.cooldown = 11.5;
      // Send Cow Cat & Orange Tabby strolling to two different spots across the park — NEVER disappearing!
      const farSpotsCow = [0, 2, 3, 11];
      const farSpotsOrange = [5, 6, 7, 10];
      const spC = PARK_ROAM_SPOTS[farSpotsCow[Math.floor(Math.random() * farSpotsCow.length)]];
      const spO = PARK_ROAM_SPOTS[farSpotsOrange[Math.floor(Math.random() * farSpotsOrange.length)]];
      parkCats[0].tx = spC.x; parkCats[0].ty = spC.y; parkCats[0].activity = 'walk'; parkCats[0].actTimer = 5.5;
      parkCats[1].tx = spO.x; parkCats[1].ty = spO.y; parkCats[1].activity = 'walk'; parkCats[1].actTimer = 6.2;
      if (showQuip) {
        parkCats[0].quip = '哼，先去逛草坪…'; parkCats[0].quipTimer = 2.1;
        parkCats[1].quip = '切，本橘去晒太阳…'; parkCats[1].quipTimer = 2.1;
      }
    }

    function beginParkStandoff(stageX, stageY, forBench, instant) {
      const stg = forBench ? { x: 600, y: 462 } : clampParkStandoffStage(stageX, stageY);
      laoWuState.stageX = stg.x;
      laoWuState.stageY = stg.y;
      laoWuState.forBench = !!forBench;
      laoWuState.phaseIdx = 0;
      laoWuState.phaseTimer = 0;
      laoWuState.modeTimer = 0;
      parkCats[0].tx = stg.x - 28; parkCats[0].ty = stg.y;
      parkCats[1].tx = stg.x + 28; parkCats[1].ty = stg.y;
      if (instant) {
        parkCats[0].x = stg.x - 28; parkCats[0].y = stg.y; parkCats[0].facing = 1;
        parkCats[1].x = stg.x + 28; parkCats[1].y = stg.y; parkCats[1].facing = -1;
        parkCats[0].activity = 'arch'; parkCats[1].activity = 'arch';
        laoWuState.mode = 'standoff';
        laoWuState.modeDur = forBench ? 20.0 : 15.5;
        laoWuState.audioActive = true;
        callbacks.syncLaoWuAudio(true);
      } else {
        parkCats[0].activity = 'walk'; parkCats[1].activity = 'walk';
        parkCats[0].quip = '！'; parkCats[0].quipTimer = 1.2;
        parkCats[1].quip = '！'; parkCats[1].quipTimer = 1.2;
        laoWuState.mode = 'converging';
        laoWuState.modeDur = 3.2;
        if (laoWuState.audioActive) {
          laoWuState.audioActive = false;
          callbacks.syncLaoWuAudio(false);
        }
      }
    }

    function resetParkLaoWuCycle() {
      laoWuState.mode = 'roaming';
      laoWuState.modeTimer = 0;
      laoWuState.modeDur = 16.0;
      laoWuState.cooldown = 1.4;
      laoWuState.forBench = false;
      laoWuState.phaseIdx = 0;
      laoWuState.phaseTimer = 0;
      if (laoWuState.audioActive) {
        laoWuState.audioActive = false;
        callbacks.syncLaoWuAudio(false);
      }
      // Place both resident cats calmly on two separate sunlit park areas (never away/invisible!)
      parkCats[0].x = 278; parkCats[0].y = 434; parkCats[0].tx = 256; parkCats[0].ty = 266;
      parkCats[0].facing = 1; parkCats[0].activity = 'walk'; parkCats[0].actTimer = 5.5; parkCats[0].spotIdx = 0; parkCats[0].quip = ''; parkCats[0].quipTimer = 0;
      parkCats[1].x = 532; parkCats[1].y = 334; parkCats[1].tx = 532; parkCats[1].ty = 334;
      parkCats[1].facing = -1; parkCats[1].activity = 'nap'; parkCats[1].actTimer = 4.5; parkCats[1].spotIdx = 7; parkCats[1].quip = ''; parkCats[1].quipTimer = 0;
    }

    function triggerParkLaoWu(targetMode) {
      if (currentMap !== 'park') return false;
      if (targetMode === 'roaming' || targetMode === 'away') {
        scatterParkCatsToRoam(false);
        return true;
      }
      if (targetMode === 'converging') {
        beginParkStandoff(600, 462, parkState.seat === 'laowu', false);
        return true;
      }
      beginParkStandoff(parkState.seat === 'laowu' ? 600 : laoWuState.stageX, parkState.seat === 'laowu' ? 462 : laoWuState.stageY, parkState.seat === 'laowu', true);
      return true;
    }

    function getParkCatRect(cat) {
      return { x: cat.x - 24, y: cat.y - 46, w: 48, h: 50 };
    }

    // Occasional silent mini Lao Wu standoff among our 3 home cats in the cottage yard (STRICTLY ZERO SOUND!)
    const HOME_DRAMA_STAGES = [
      { speaker: 0, text: '老吴——' },
      { speaker: 1, text: '内个内个内个…' },
      { speaker: 0, text: '嚼嚼嚼…' },
      { speaker: 1, text: '哈！（抬爪）' }
    ];
    const homeDrama = {
      active: false,
      timer: 0,
      duration: 7.2,
      cooldown: 24 + Math.random() * 16,
      catA: -1,
      catB: -1,
      spectator: -1,
      cx: 400,
      cy: 424
    };

    function cancelHomeCatStandoff() {
      if (!homeDrama.active) return;
      homeDrama.active = false;
      homeDrama.catA = -1;
      homeDrama.catB = -1;
      homeDrama.spectator = -1;
      homeDrama.timer = 0;
      homeDrama.cooldown = 26 + Math.random() * 20;
    }

    function startHomeCatStandoff(forceForTest) {
      if (currentMap !== 'farm') return false;
      if (!forceForTest && (weather === 'rainy' || weather === 'snowy')) return false;
      if (cats.some(c => c.calledTimer > 0)) return false;

      let yardIdxs = [];
      cats.forEach((c, idx) => { if (c.zone === 'farm') yardIdxs.push(idx); });
      if (forceForTest && yardIdxs.length < 3) {
        // For deterministic testing: bring home cats gently into the yard
        cats.forEach((c, idx) => {
          c.zone = 'farm';
          c.calledTimer = 0;
        });
        yardIdxs = [0, 1, 2];
      }
      if (yardIdxs.length < 2) return false;

      // Shuffle pick 2 duelists + optional 3rd spectator
      const pick = yardIdxs.slice();
      if (!forceForTest) {
        for (let i = pick.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = pick[i]; pick[i] = pick[j]; pick[j] = tmp;
        }
      }
      homeDrama.active = true;
      homeDrama.timer = 0;
      homeDrama.duration = 7.4;
      homeDrama.catA = pick[0];
      homeDrama.catB = pick[1];
      homeDrama.spectator = pick.length >= 3 ? pick[2] : -1;
      homeDrama.cx = 304;
      homeDrama.cy = 492;

      const cA = cats[homeDrama.catA];
      const cB = cats[homeDrama.catB];
      if (forceForTest) {
        cA.x = homeDrama.cx - 22; cA.y = homeDrama.cy;
        cB.x = homeDrama.cx + 22; cB.y = homeDrama.cy;
      }
      cA.tx = homeDrama.cx - 22; cA.ty = homeDrama.cy; cA.facing = 1; cA.pause = 8;
      cB.tx = homeDrama.cx + 22; cB.ty = homeDrama.cy; cB.facing = -1; cB.pause = 8;
      if (homeDrama.spectator >= 0) {
        const cS = cats[homeDrama.spectator];
        if (forceForTest) { cS.x = homeDrama.cx; cS.y = homeDrama.cy + 46; }
        cS.tx = homeDrama.cx; cS.ty = homeDrama.cy + 46; cS.facing = 1; cS.pause = 8;
      }
      return true;
    }

    function updateHomeCatStandoff(dt) {
      if (currentMap !== 'farm' || weather === 'rainy' || weather === 'snowy' || cats.some(c => c.calledTimer > 0)) {
        if (homeDrama.active) cancelHomeCatStandoff();
        return;
      }
      if (!homeDrama.active) {
        homeDrama.cooldown -= dt;
        if (homeDrama.cooldown <= 0) {
          if (!startHomeCatStandoff(false)) {
            homeDrama.cooldown = 16 + Math.random() * 14;
          }
        }
        return;
      }
      homeDrama.timer += dt;
      const cA = cats[homeDrama.catA];
      const cB = cats[homeDrama.catB];
      if (!cA || !cB || cA.zone !== 'farm' || cB.zone !== 'farm') {
        cancelHomeCatStandoff();
        return;
      }
      // Keep the two home duelists facing nose-to-nose cleanly
      cA.tx = homeDrama.cx - 22; cA.ty = homeDrama.cy;
      cB.tx = homeDrama.cx + 22; cB.ty = homeDrama.cy;
      if (Math.hypot(cA.tx - cA.x, cA.ty - cA.y) < 4) cA.facing = 1;
      if (Math.hypot(cB.tx - cB.x, cB.ty - cB.y) < 4) cB.facing = -1;
      if (homeDrama.spectator >= 0) {
        const cS = cats[homeDrama.spectator];
        if (cS && cS.zone === 'farm') {
          cS.tx = homeDrama.cx; cS.ty = homeDrama.cy + 46;
        }
      }
      if (homeDrama.timer >= homeDrama.duration) {
        cancelHomeCatStandoff();
        // Gently scatter duelists back to normal yard waypoints
        const wps = CAT_WAYPOINTS.farm;
        [cA, cB].forEach((cat, i) => {
          const wp = wps[(i * 2 + Math.floor(Math.random() * 3)) % wps.length];
          cat.tx = wp.x; cat.ty = wp.y; cat.pause = 2.0 + Math.random() * 3.0;
        });
      }
    }

    function drawDramaBubble(cx, cy, text, bgCol, borderCol, textCol, shakeAmt) {
      ctx.save();
      ctx.font = 'bold 11px "PingFang SC", "Hiragino Sans GB", sans-serif';
      const padX = 7;
      const w = Math.max(40, Math.ceil(ctx.measureText(text).width) + padX * 2);
      const h = 21;
      const sx = shakeAmt ? Math.round((Math.sin(time * 42) * shakeAmt)) : 0;
      const sy = shakeAmt ? Math.round((Math.cos(time * 36) * shakeAmt * 0.6)) : 0;
      const bx = Math.round(cx - w * 0.5) + sx;
      const by = Math.round(cy - h) + sy;
      ctx.fillStyle = bgCol || 'rgba(255, 252, 240, 0.96)';
      ctx.strokeStyle = borderCol || '#5c3c1e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, w, h, 7);
      ctx.fill();
      ctx.stroke();
      // Pointer triangle
      ctx.beginPath();
      ctx.moveTo(Math.round(cx) - 4 + sx, by + h - 1);
      ctx.lineTo(Math.round(cx) + 4 + sx, by + h - 1);
      ctx.lineTo(Math.round(cx) + sx, by + h + 5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = textCol || '#3d220e';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, Math.round(cx) + sx, by + h * 0.5 + 0.5);
      ctx.restore();
    }

    function drawHomeCatStandoffBubbles() {
      if (currentMap !== 'farm' || !homeDrama.active) return;
      const cA = cats[homeDrama.catA];
      const cB = cats[homeDrama.catB];
      if (!cA || !cB || cA.zone !== 'farm' || cB.zone !== 'farm') return;
      if (Math.hypot(cA.tx - cA.x, cA.ty - cA.y) > 18 || Math.hypot(cB.tx - cB.x, cB.ty - cB.y) > 18) return;

      const stageIdx = Math.min(HOME_DRAMA_STAGES.length - 1, Math.floor((homeDrama.timer / homeDrama.duration) * HOME_DRAMA_STAGES.length));
      const stg = HOME_DRAMA_STAGES[stageIdx];
      const speaker = stg.speaker === 0 ? cA : cB;
      // Silent dramatic bubble (STRICTLY ZERO AUDIO!)
      drawDramaBubble(speaker.x, speaker.y - 54, stg.text, 'rgba(255, 249, 232, 0.96)', '#8c4b1f', '#52260e', stageIdx === 0 || stageIdx === 3 ? 1.4 : 0.4);
      // Tension spark between noses
      if (Math.floor(time * 6) % 2 === 0) {
        drawPixelRect(Math.round((cA.x + cB.x) * 0.5) - 2, Math.round(cA.y - 28), 4, 4, '#ff6b4a');
      }
      // 3rd cat spectating quietly
      if (homeDrama.spectator >= 0) {
        const cS = cats[homeDrama.spectator];
        if (cS && cS.zone === 'farm' && Math.hypot(cS.tx - cS.x, cS.ty - cS.y) < 22) {
          drawDramaBubble(cS.x, cS.y - 52, '👀 吃瓜看戏…', 'rgba(242, 250, 238, 0.94)', '#4c7a52', '#2b5232', 0);
        }
      }
    }

    function exitParkSeat(silent) {
      parkState.pending = null;
      if (!parkState.seat) return;
      const prev = parkState.seat;
      parkState.seat = null;
      parkState.timer = 0;
      if (prev === 'bench') { actor.x = 356; actor.y = 406; }
      else if (prev === 'picnic') { actor.x = 196; actor.y = 428; }
      else if (prev === 'swing') { actor.x = 546; actor.y = 176; }
      else if (prev === 'fitness') { actor.x = 600; actor.y = 268; }
      else if (prev === 'laowu') { actor.x = 598; actor.y = 422; }
      else if (prev === 'lake') { actor.x = 278; actor.y = 224; }
      actor.tx = actor.x; actor.ty = actor.y;
      actor.moving = false;
      snapRuiBesideActor();
      if (!silent) {
        callbacks.onParkInteract({ kind: 'leave_seat', prev });
      }
    }

    function hitParkDecor(pt) {
      if (currentMap !== 'park') return null;
      for (let i = 0; i < parkCats.length; i++) {
        if (hitRect(pt, getParkCatRect(parkCats[i]))) {
          return { kind: 'park_cat', catId: parkCats[i].id, rx: Math.round(parkCats[i].x), ry: Math.round(parkCats[i].y - 22) };
        }
      }
      if (hitRect(pt, HOTSPOTS.parkExitHome)) return { kind: 'door', target: 'farm', rx: 400, ry: 560 };
      if (hitRect(pt, HOTSPOTS.parkRoadNorth)) return { kind: 'park_road', dir: 'north', rx: 400, ry: 42 };
      if (hitRect(pt, HOTSPOTS.parkRoadWest)) return { kind: 'door', target: 'snack_street', rx: 132, ry: 294 };
      if (hitRect(pt, HOTSPOTS.parkRoadEast)) return { kind: 'park_road', dir: 'east', rx: 668, ry: 294 };
      if (hitRect(pt, HOTSPOTS.parkLaoWuBench)) return { kind: 'park_laowu', via: 'bench', rx: 600, ry: 394 };
      if (hitRect(pt, HOTSPOTS.parkBench)) return { kind: 'park_bench', rx: 356, ry: 374 };
      if (hitRect(pt, HOTSPOTS.parkPicnic)) return { kind: 'park_picnic', rx: 196, ry: 394 };
      if (hitRect(pt, HOTSPOTS.parkSwing)) return { kind: 'park_swing', rx: 546, ry: 136 };
      if (hitRect(pt, HOTSPOTS.parkFitness)) return { kind: 'park_fitness', rx: 600, ry: 226 };
      if (hitRect(pt, HOTSPOTS.parkLake)) return { kind: 'park_lake', rx: 228, ry: 184 };
      return null;
    }

    function onParkDecorTap(hit) {
      if (currentMap !== 'park') return;
      if (hit.kind === 'park_cat') {
        const cat = parkCats.find(c => c.id === hit.catId) || parkCats[0];
        if (laoWuState.mode === 'standoff') {
          laoWuState.phaseIdx = (laoWuState.phaseIdx + 1) % LAO_WU_PHASES.length;
          laoWuState.phaseTimer = 0;
          callbacks.onParkInteract({ kind: 'laowu', waiting: false, phase: LAO_WU_PHASES[laoWuState.phaseIdx].id, via: 'cats' });
          return;
        }
        exitParkSeat(true);
        // Walk near the tapped resident cat so approaching naturally sparks a live Lao Wu standoff!
        const walkX = Math.max(120, Math.min(680, cat.x + (actor.x < cat.x ? -44 : 44)));
        const walkY = Math.max(110, Math.min(500, cat.y + 18));
        laoWuState.cooldown = 0;
        startWalkTo(walkX, walkY);
        actor.tapRing = { x: Math.round(cat.x), y: Math.round(cat.y), life: 0.55 };
        callbacks.playSfx('step');
        callbacks.onParkInteract({ kind: 'park_cat_tap', catId: cat.id, activity: cat.activity });
        return;
      }
      if (hit.kind === 'park_road') {
        exitParkSeat(true);
        const targetPos = hit.dir === 'north' ? { x: 400, y: 84 } : (hit.dir === 'west' ? { x: 124, y: 294 } : { x: 676, y: 294 });
        startWalkTo(targetPos.x, targetPos.y);
        callbacks.playSfx('step');
        callbacks.onParkInteract({ kind: 'road_teaser', dir: hit.dir });
        return;
      }
      if (hit.kind === 'park_bench' || hit.kind === 'park_picnic' || hit.kind === 'park_swing' || hit.kind === 'park_fitness' || hit.kind === 'park_laowu' || hit.kind === 'park_lake') {
        const seatKey = hit.kind.replace('park_', '');
        if (parkState.seat === seatKey && seatKey === 'fitness') {
          parkState.fitnessKind = (parkState.fitnessKind + 1) % 3;
          parkState.timer = 0;
          spawnParticles(600, 214, 8, '#ffe078', 80, -90, -25, 4, 0.65);
          callbacks.playSfx('water_drop');
          callbacks.onParkInteract({ kind: 'fitness', fitnessKind: parkState.fitnessKind });
          return;
        }
        if (parkState.seat === seatKey && seatKey === 'laowu') {
          if (laoWuState.mode === 'roaming') {
            beginParkStandoff(600, 462, true, false);
            callbacks.onParkInteract({ kind: 'laowu', waiting: true, via: hit.via || 'bench' });
          } else if (laoWuState.mode === 'converging') {
            callbacks.onParkInteract({ kind: 'laowu', waiting: true, via: hit.via || 'bench' });
          } else {
            laoWuState.phaseIdx = (laoWuState.phaseIdx + 1) % LAO_WU_PHASES.length;
            laoWuState.phaseTimer = 0;
            callbacks.onParkInteract({ kind: 'laowu', waiting: false, phase: LAO_WU_PHASES[laoWuState.phaseIdx].id, via: hit.via || 'bench' });
          }
          return;
        }
        exitParkSeat(true);
        const spot = ACT_SPOTS.park['park_' + seatKey] || ACT_SPOTS.park.writing;
        parkState.pending = { kind: seatKey, tx: spot.x, ty: spot.y, via: hit.via || '' };
        startWalkTo(spot.x, spot.y);
        actor.tapRing = { x: spot.x, y: spot.y, life: 0.55 };
        callbacks.playSfx('step');
      }
    }

    function updatePark(dt) {
      if (currentMap !== 'park') {
        if (laoWuState.audioActive) {
          laoWuState.audioActive = false;
          callbacks.syncLaoWuAudio(false);
        }
        return;
      }

      // 1. Pending walk-to park attraction arrival
      if (parkState.pending) {
        const p = parkState.pending;
        const dist = Math.hypot(actor.x - p.tx, actor.y - p.ty);
        if (!actor.moving || dist < 16) {
          parkState.pending = null;
          parkState.seat = p.kind;
          parkState.timer = 0;
          actor.x = p.tx; actor.y = p.ty;
          actor.tx = p.tx; actor.ty = p.ty;
          actor.moving = false;
          let waitingForLaoWu = false;
          if (p.kind === 'lake') {
            actor.facing = -1;
            rui.x = p.tx + 24; rui.y = p.ty + 10; rui.tx = rui.x; rui.ty = rui.y; rui.facing = -1; rui.moving = false;
          } else if (p.kind === 'fitness') {
            parkState.fitnessKind = (parkState.fitnessKind + 1) % 3;
            rui.x = 640; rui.y = 256; rui.tx = rui.x; rui.ty = rui.y; rui.facing = -1; rui.moving = false;
            spawnParticles(600, 214, 8, '#ffe078', 80, -90, -25, 4, 0.65);
          } else if (p.kind === 'laowu') {
            rui.x = 614; rui.y = 406; rui.tx = rui.x; rui.ty = rui.y; rui.moving = false;
            // Spectators sat down with watermelons! Summon both resident cats to the patio stage right in front of the bench!
            if (laoWuState.mode !== 'standoff' || !laoWuState.forBench) {
              waitingForLaoWu = true;
              beginParkStandoff(600, 462, true, false);
            } else if (laoWuState.phaseIdx === 5) {
              laoWuState.phaseIdx = 0;
              laoWuState.phaseTimer = 0;
            }
          } else if (p.kind === 'swing') {
            parkState.swingPhase = 0;
          }
          callbacks.playSfx(p.kind === 'lake' ? 'water_drop' : 'step');
          callbacks.onParkInteract({
            kind: p.kind,
            waiting: waitingForLaoWu,
            fitnessKind: parkState.fitnessKind,
            phase: LAO_WU_PHASES[laoWuState.phaseIdx].id,
            via: p.via
          });
        }
      }

      if (parkState.seat) {
        parkState.timer += dt;
        if (parkState.seat === 'swing') parkState.swingPhase += dt * 3.1;
      }

      // 2. Swim colorful pixel fish smoothly in the upper-left park lake
      PARK_FISH.forEach(f => {
        f.x += f.vx * dt;
        f.y += (f.vy + Math.sin(time * 2.0 + f.phase) * 2.5) * dt;
        if (f.x < 138) { f.x = 138; f.vx = Math.abs(f.vx); }
        if (f.x > 258) { f.x = 258; f.vx = -Math.abs(f.vx); }
        if (f.y < 134) { f.y = 134; f.vy = Math.abs(f.vy); }
        if (f.y > 218) { f.y = 218; f.vy = -Math.abs(f.vy); }
      });

      // 3. Permanent Park Resident Cats (Cow Cat & Orange Tabby) — Roaming, Proximity Lao Wu, Bench Show!
      parkCats.forEach(c => {
        if (c.quipTimer > 0) c.quipTimer = Math.max(0, c.quipTimer - dt);
        if (c.activity === 'chase') c.bfAngle += dt * 3.4;
      });

      if (laoWuState.mode === 'roaming') {
        if (laoWuState.cooldown > 0) laoWuState.cooldown = Math.max(0, laoWuState.cooldown - dt);

        // Update each resident cat's independent free-roaming behavior across the park
        parkCats.forEach((c, idx) => {
          const other = parkCats[1 - idx];
          const dx = c.tx - c.x, dy = c.ty - c.y;
          const dist = Math.hypot(dx, dy);
          if (c.activity === 'walk') {
            if (dist > 4) {
              const spd = 48;
              const step = Math.min(dist, spd * dt);
              c.x += (dx / dist) * step;
              c.y += (dy / dist) * step;
              if (Math.abs(dx) > 1.5) c.facing = dx > 0 ? 1 : -1;
            } else {
              c.x = c.tx; c.y = c.ty;
              const sp = PARK_ROAM_SPOTS[c.spotIdx] || PARK_ROAM_SPOTS[0];
              const pool = (weather === 'rainy' || weather === 'snowy' || dayTime === 'night')
                ? ['sit', 'nap']
                : (sp.pref || ['sit', 'nap', 'chase']);
              const nextAct = pool[Math.floor(Math.random() * pool.length)];
              c.activity = nextAct;
              c.actTimer = nextAct === 'nap' ? (5.0 + Math.random() * 4.5) : (3.5 + Math.random() * 3.5);
            }
          } else {
            // Sitting/grooming, napping/sunbathing, or chasing a butterfly!
            if (c.activity === 'chase') {
              const bx = c.x + Math.cos(c.bfAngle) * 18;
              if (Math.abs(bx - c.x) > 3) c.facing = bx > c.x ? 1 : -1;
            }
            c.actTimer -= dt;
            if (c.actTimer <= 0) {
              pickParkCatNextSpot(c, other);
            }
          }
        });

        // Proximity trigger: when Chongbao & Rui walk near EITHER cat (and cooldown expired), both cats converge for a Lao Wu standoff!
        if (laoWuState.cooldown <= 0 && (!parkState.seat || parkState.seat === 'laowu')) {
          const d0 = Math.hypot(actor.x - parkCats[0].x, actor.y - parkCats[0].y);
          const d1 = Math.hypot(actor.x - parkCats[1].x, actor.y - parkCats[1].y);
          if (Math.min(d0, d1) < 118) {
            const nearCat = d0 <= d1 ? parkCats[0] : parkCats[1];
            const stgX = nearCat.x + (nearCat.x >= actor.x ? 26 : -26);
            const stgY = nearCat.y + 8;
            beginParkStandoff(stgX, stgY, parkState.seat === 'laowu', false);
          }
        }
      } else if (laoWuState.mode === 'converging') {
        laoWuState.modeTimer += dt;
        let allArrived = true;
        parkCats.forEach((c, idx) => {
          const dx = c.tx - c.x, dy = c.ty - c.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 4) {
            allArrived = false;
            const spd = 112;
            const step = Math.min(dist, spd * dt);
            c.x += (dx / dist) * step;
            c.y += (dy / dist) * step;
            if (Math.abs(dx) > 1.5) c.facing = dx > 0 ? 1 : -1;
          } else {
            c.x = c.tx; c.y = c.ty;
            c.facing = idx === 0 ? 1 : -1;
          }
        });
        if (allArrived || laoWuState.modeTimer >= laoWuState.modeDur) {
          parkCats[0].x = laoWuState.stageX - 28; parkCats[0].y = laoWuState.stageY; parkCats[0].facing = 1; parkCats[0].activity = 'arch';
          parkCats[1].x = laoWuState.stageX + 28; parkCats[1].y = laoWuState.stageY; parkCats[1].facing = -1; parkCats[1].activity = 'arch';
          laoWuState.mode = 'standoff';
          laoWuState.modeTimer = 0;
          laoWuState.modeDur = laoWuState.forBench ? 20.0 : 15.5;
          laoWuState.phaseIdx = 0;
          laoWuState.phaseTimer = 0;
        }
      } else if (laoWuState.mode === 'standoff') {
        laoWuState.modeTimer += dt;
        const curPhase = LAO_WU_PHASES[laoWuState.phaseIdx];
        laoWuState.phaseTimer += dt;
        if (laoWuState.phaseTimer >= curPhase.dur) {
          laoWuState.phaseTimer = 0;
          laoWuState.phaseIdx = (laoWuState.phaseIdx + 1) % LAO_WU_PHASES.length;
        }
        // Keep both cats arched on stage doing sideways crab-walk!
        const crabShift = Math.sin(time * 2.8) * 10.0;
        const gapPulse = Math.sin(time * 4.5) * 2.8;
        parkCats[0].x = laoWuState.stageX - 28 + crabShift - gapPulse;
        parkCats[0].y = laoWuState.stageY;
        parkCats[0].facing = 1;
        parkCats[0].activity = 'arch';
        parkCats[1].x = laoWuState.stageX + 28 + crabShift + gapPulse;
        parkCats[1].y = laoWuState.stageY;
        parkCats[1].facing = -1;
        parkCats[1].activity = 'arch';

        const playerFar = parkState.seat !== 'laowu' && Math.hypot(actor.x - laoWuState.stageX, actor.y - laoWuState.stageY) > 250;
        if (laoWuState.modeTimer >= laoWuState.modeDur || playerFar) {
          scatterParkCatsToRoam(!playerFar);
        }
      }

      // Sync real laowu.mp3 playback strictly to active 'standoff' mode in park
      const wantAudio = laoWuState.mode === 'standoff';
      if (wantAudio !== laoWuState.audioActive) {
        laoWuState.audioActive = wantAudio;
        callbacks.syncLaoWuAudio(wantAudio);
      }
    }

    function drawParkSurroundings(visL, visT, visR, visB) {
      const pImg = getParkImg();
      if (!pImg) return;
      const vw = visR - visL;
      const stripW = 96;
      if (visL < 0) {
        let x = 0, flip = true;
        while (x > visL) {
          ctx.save();
          if (flip) { ctx.translate(x, 0); ctx.scale(-1, 1); ctx.drawImage(pImg, 0, 0, stripW, MAP_H, 0, 0, stripW, MAP_H); }
          else { ctx.drawImage(pImg, 0, 0, stripW, MAP_H, x - stripW, 0, stripW, MAP_H); }
          ctx.restore();
          x -= stripW; flip = !flip;
        }
      }
      if (visR > MAP_W) {
        let x = MAP_W, flip = true;
        while (x < visR) {
          ctx.save();
          if (flip) { ctx.translate(x + stripW, 0); ctx.scale(-1, 1); ctx.drawImage(pImg, MAP_W - stripW, 0, stripW, MAP_H, 0, 0, stripW, MAP_H); }
          else { ctx.drawImage(pImg, MAP_W - stripW, 0, stripW, MAP_H, x, 0, stripW, MAP_H); }
          ctx.restore();
          x += stripW; flip = !flip;
        }
      }
      if (visT < 0) {
        ctx.fillStyle = season === 'winter' ? '#1c3645' : (season === 'autumn' ? '#362114' : '#183a1e');
        ctx.fillRect(visL, visT, vw, -visT + 2);
      }
      if (visB > MAP_H) {
        ctx.fillStyle = season === 'winter' ? '#1c3645' : (season === 'autumn' ? '#362114' : '#183a1e');
        ctx.fillRect(visL, MAP_H - 1, vw, visB - MAP_H + 2);
      }
    }

    function drawParkDynamic() {
      if (currentMap !== 'park') return;

      // 1. Sparkling animated fountain water droplets & gentle concentric basin ripples at (400, 286)
      ctx.save();
      const rp = (time * 0.9) % 1;
      ctx.strokeStyle = `rgba(225, 250, 255, ${(0.55 * (1 - rp)).toFixed(2)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(400, 288, 12 + rp * 18, 7 + rp * 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const ft = (time * 2.2 + i * 0.25) % 1;
        const side = (i % 2 === 0 ? -1 : 1) * (4 + i * 1.4);
        const fx = 400 + side * ft * 2.2;
        const fy = 266 - Math.sin(ft * Math.PI) * 14 + ft * 16;
        drawPixelRect(fx - 1, fy - 1, 3, 3, 'rgba(232, 252, 255, 0.85)');
      }
      ctx.restore();

      // 2. Animated swimming koi/goldfish & sunlight glints in the upper-left park lake
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(198, 178, 76, 48, -0.18, 0, Math.PI * 2);
      ctx.clip();
      PARK_FISH.forEach(f => {
        const dir = f.vx >= 0 ? 1 : -1;
        const wag = Math.sin(time * 8 + f.phase) * 1.6;
        drawPixelRect(f.x - 4, f.y - 2, 8, 4, f.col);
        drawPixelRect(f.x - 2, f.y - 2, 4, 2, f.hi);
        drawPixelRect(f.x - dir * 6, f.y - 1 + wag * 0.5, 3, 3, f.col);
      });
      // Soft water shimmer dashes
      for (let g = 0; g < 3; g++) {
        const gx = 152 + g * 34 + Math.sin(time * 1.3 + g) * 6;
        const gy = 148 + g * 24;
        const ga = 0.28 + 0.25 * Math.sin(time * 2.6 + g * 1.7);
        drawPixelRect(gx, gy, 8, 2, `rgba(235, 252, 255, ${ga.toFixed(2)})`);
      }
      ctx.restore();

      // 3. Subtle spinning golden shine on fitness equipment when Chongbao is exercising!
      if (parkState.seat === 'fitness') {
        const spin = time * 5.2;
        if (parkState.fitnessKind === 0) {
          // Tai Chi twin wheel sparkle at (554, 224)
          for (let k = 0; k < 2; k++) {
            const wx = 544 + k * 18;
            const wy = 216 + (k === 0 ? -4 : 4);
            drawPixelRect(wx + Math.cos(spin + k * 2) * 6, wy + Math.sin(spin + k * 2) * 6, 3, 3, '#fff8c4');
          }
        }
      }
    }

    // v35 Fine 16-bit Stardew Pixel Sprites for Permanent Park Resident Cats (Cow Cat & Orange Tabby)
    function drawParkCat(cat) {
      if (currentMap !== 'park' || !cat) return;
      const isCow = cat.id === 'cow';
      const inStandoff = laoWuState.mode === 'standoff';
      const curPhase = LAO_WU_PHASES[laoWuState.phaseIdx];
      const pose = inStandoff ? 'arch' : (cat.activity === 'sit' ? 'sit' : (cat.activity === 'nap' ? 'nap' : 'walk'));
      const img = images['pkcat_' + cat.id + '_' + pose] || images['pkcat_' + cat.id + '_walk'];
      const seed = isCow ? 0 : 1.7;

      const targetH = pose === 'arch' ? 54 : (pose === 'sit' ? 48 : (pose === 'nap' ? 36 : 44));
      let bounceY = 0;
      let tilt = 0;
      let jitterX = 0;

      if (inStandoff) {
        const isSpeaker = (isCow && (curPhase.id === 'wail' || curPhase.id === 'chomp' || curPhase.id === 'paw')) ||
                          (!isCow && (curPhase.id === 'mumble' || curPhase.id === 'hiss'));
        // Stiff sideways crab-walk hop & menacing rock (横着走动画!)
        bounceY = -Math.abs(Math.sin(time * 8.6 + seed)) * 2.8;
        tilt = Math.sin(time * 8.6 + seed) * 0.055;
        if (isSpeaker && (curPhase.id === 'wail' || curPhase.id === 'hiss' || curPhase.id === 'mumble')) {
          jitterX = Math.round(Math.sin(time * 32 + seed) * 1.2);
        }
        if (isCow && curPhase.id === 'paw') {
          const lunge = Math.sin(Math.min(1, laoWuState.phaseTimer * 1.4) * Math.PI);
          jitterX += Math.round(lunge * 5);
          tilt -= lunge * 0.09;
        } else if (!isCow && curPhase.id === 'paw' && laoWuState.phaseTimer > 0.45) {
          jitterX += 3;
        }
      } else if (cat.activity === 'walk' || cat.activity === 'chase') {
        const freq = cat.activity === 'chase' ? 12.0 : 9.2;
        bounceY = -Math.abs(Math.sin(time * freq + seed)) * (cat.activity === 'chase' ? 4.0 : 2.5);
        tilt = Math.sin(time * freq + seed) * 0.04;
      }

      const cx = Math.round(cat.x + jitterX);
      const cy = Math.round(cat.y);

      // Soft warm ground contact shadow matching home cats
      ctx.save();
      ctx.fillStyle = 'rgba(36, 22, 10, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, pose === 'nap' ? 22 : (pose === 'arch' ? 21 : 18), 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (img && img.complete && img.naturalWidth) {
        const dw = Math.round(img.naturalWidth * (targetH / img.naturalHeight));
        const dh = targetH;
        ctx.translate(cx, Math.round(cy + bounceY));
        if (tilt) ctx.rotate(tilt);
        ctx.scale(cat.facing < 0 ? -1 : 1, 1);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, Math.round(-dw * 0.5), Math.round(-dh + 3), dw, dh);
      }
      ctx.restore();

      // Cozy roaming ambient animations: sunbathing zZ, grooming sparkle, or chasing butterfly!
      if (!inStandoff && laoWuState.mode === 'roaming') {
        if (cat.activity === 'nap') {
          const zp = (time * 0.7 + seed) % 1;
          ctx.save();
          ctx.font = 'bold 10px sans-serif';
          ctx.fillStyle = `rgba(255, 250, 232, ${(0.9 - zp * 0.8).toFixed(2)})`;
          ctx.strokeStyle = `rgba(60, 36, 16, ${(0.8 - zp * 0.7).toFixed(2)})`;
          ctx.lineWidth = 2;
          const zx = cx + cat.facing * 10 + Math.sin(time * 2 + seed) * 3;
          const zy = cy - 32 - zp * 14;
          ctx.strokeText(zp < 0.5 ? 'z' : 'Z', zx, zy);
          ctx.fillText(zp < 0.5 ? 'z' : 'Z', zx, zy);
          ctx.restore();
        } else if (cat.activity === 'sit' && Math.sin(time * 3.8 + seed) > 0.65) {
          drawPixelRect(cx + cat.facing * 12, cy - 32, 3, 3, '#fff6b8');
          drawPixelRect(cx + cat.facing * 14, cy - 35, 2, 2, '#ffffff');
        } else if (cat.activity === 'chase') {
          const bfx = Math.round(cat.x + Math.cos(cat.bfAngle) * 22);
          const bfy = Math.round(cat.y - 26 + Math.sin(cat.bfAngle * 2.1) * 7);
          const flap = Math.sin(time * 18) > 0 ? 4 : 2;
          const wingCol = isCow ? '#ffe66d' : '#ffb8d4';
          drawPixelRect(bfx - flap, bfy - 2, flap, 3, wingCol);
          drawPixelRect(bfx + 1, bfy - 2, flap, 3, wingCol);
          drawPixelRect(bfx, bfy - 1, 1, 3, '#4a2b12');
        }
      }

      // Brief personality quip bubble (e.g. '！' when noticing couple, or '哼，先去逛草坪…' after scattering)
      if (!inStandoff && cat.quip && cat.quipTimer > 0) {
        drawDramaBubble(cx, cy - targetH - 4, cat.quip, 'rgba(255, 251, 240, 0.95)', '#5c3c1e', '#3d2410', 0);
      }
    }

    function drawParkLaoWuBubbles() {
      if (currentMap !== 'park' || laoWuState.mode !== 'standoff') return;
      const curPhase = LAO_WU_PHASES[laoWuState.phaseIdx];
      const cow = parkCats[0], orange = parkCats[1];
      const midX = Math.round((cow.x + orange.x) * 0.5);
      const midY = Math.round((cow.y + orange.y) * 0.5);

      // Tension comic spark between their noses!
      if (curPhase.id === 'deadlock' || curPhase.id === 'hiss' || curPhase.id === 'wail') {
        if (Math.floor(time * 6) % 2 === 0) {
          drawPixelRect(midX - 2, midY - 28, 4, 4, '#ff5c47');
          drawPixelRect(midX - 1, midY - 31, 2, 2, '#ffe066');
        }
      }

      // Classic Lao Wu speech bubble floating cleanly above the active cat!
      if (curPhase.speaker === 'cow') {
        drawDramaBubble(cow.x, cow.y - 56, curPhase.text, 'rgba(255, 250, 234, 0.97)', '#3d2412', '#2b180a', curPhase.id === 'wail' ? 1.8 : 0.4);
      } else if (curPhase.speaker === 'orange') {
        drawDramaBubble(orange.x, orange.y - 56, curPhase.text, 'rgba(255, 244, 224, 0.97)', '#a64d19', '#6e2c08', curPhase.id === 'hiss' ? 1.8 : 0.7);
      } else {
        drawDramaBubble(midX, midY - 56, curPhase.text, 'rgba(246, 244, 238, 0.96)', '#5e4c3a', '#3d2d1d', 0);
      }
    }

    // Crisp pixel-art triangular watermelon wedge (吃瓜群众专属像素西瓜瓣 + 啃一口动画!)
    function drawPixelWatermelon(cx, cy, biteProgress) {
      const liftY = biteProgress > 0 ? -Math.round(Math.sin(biteProgress * Math.PI) * 4) : 0;
      const mx = Math.round(cx);
      const my = Math.round(cy + liftY);
      const nibbled = biteProgress > 0.25 && biteProgress < 0.85;

      // Dark outline for crescent/wedge watermelon slice
      drawPixelRect(mx - 9, my + 2, 18, 4, '#26170c');
      drawPixelRect(mx - 8, my - 1, 16, 4, '#26170c');
      drawPixelRect(mx - 6, my - 4, 12, 4, '#26170c');
      if (!nibbled) {
        drawPixelRect(mx - 4, my - 7, 8, 4, '#26170c');
        drawPixelRect(mx - 2, my - 9, 4, 3, '#26170c');
      } else {
        // Cute half-moon bite notch taken out of the top tip!
        drawPixelRect(mx - 5, my - 6, 3, 3, '#26170c');
        drawPixelRect(mx + 2, my - 6, 3, 3, '#26170c');
      }

      // Dark green striped rind bottom arc
      drawPixelRect(mx - 8, my + 3, 16, 2, '#27873f');
      drawPixelRect(mx - 5, my + 3, 3, 2, '#185c29');
      drawPixelRect(mx + 2, my + 3, 3, 2, '#185c29');
      // Pale green/cream inner pith
      drawPixelRect(mx - 7, my + 1, 14, 2, '#dcf5c4');
      // Bright juicy watermelon-red flesh!
      drawPixelRect(mx - 6, my - 2, 12, 3, '#f24756');
      drawPixelRect(mx - 4, my - 5, 8, 3, '#f24756');
      if (!nibbled) {
        drawPixelRect(mx - 2, my - 8, 4, 3, '#ff6e7c');
      } else {
        drawPixelRect(mx - 4, my - 5, 2, 2, '#ff6e7c');
        drawPixelRect(mx + 2, my - 5, 2, 2, '#ff6e7c');
      }
      // Crisp tiny dark watermelon seeds!
      drawPixelRect(mx - 4, my - 1, 2, 2, '#2a180d');
      drawPixelRect(mx + 2, my - 1, 2, 2, '#2a180d');
      drawPixelRect(mx - 1, my - 4, 2, 2, '#2a180d');

      // Tiny juicy nibble crumb sparkle when biting!
      if (biteProgress > 0.3 && biteProgress < 0.72) {
        drawPixelRect(mx - 6, my - 9, 2, 2, '#ff8590');
        drawPixelRect(mx + 5, my - 8, 2, 2, '#ffe066');
      }
    }

    function drawParkSeatedCouple(st) {
      if (currentMap !== 'park' || !parkState.seat) return;
      if (parkState.seat !== 'bench' && parkState.seat !== 'picnic' && parkState.seat !== 'swing' && parkState.seat !== 'laowu') return;

      const outfitKey = (st && st.outfit) || 'butler';
      const cImg = images['out_' + outfitKey] || images.out_butler;
      const rImg = images['rui_' + outfitKey] || images.rui_default || images.rui_butler;
      if (!cImg || !cImg.complete || !cImg.naturalWidth) return;

      let cx = 342, cy = 384, rx = 370, ry = 384, dh = 90, rdh = 86;
      let swingDx = 0, swingDy = 0;
      if (parkState.seat === 'picnic') {
        cx = 180; cy = 406; rx = 212; ry = 406; dh = 86; rdh = 82;
      } else if (parkState.seat === 'laowu') {
        cx = 582; cy = 402; rx = 616; ry = 402; dh = 90; rdh = 86;
      } else if (parkState.seat === 'swing') {
        const sw = Math.sin(parkState.swingPhase);
        swingDx = Math.round(sw * 7);
        swingDy = Math.round(Math.abs(sw) * -4);
        cx = 538 + swingDx; cy = 148 + swingDy;
        rx = 576; ry = 152;
        dh = 84; rdh = 82;
      }

      const bob = Math.sin(time * 3.4) * 1.2;
      const rBob = Math.sin(time * 3.4 + 1.2) * 1.2;
      const dw = Math.round(cImg.naturalWidth * (dh / cImg.naturalHeight));
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(cImg, Math.round(cx - dw * 0.5), Math.round(cy - dh + bob), dw, dh);
      if (rImg && rImg.complete && rImg.naturalWidth) {
        const rdw = Math.round(rImg.naturalWidth * (rdh / rImg.naturalHeight));
        const rPush = parkState.seat === 'swing' ? Math.round(Math.max(0, -Math.sin(parkState.swingPhase)) * -5) : 0;
        ctx.drawImage(rImg, Math.round(rx + rPush - rdw * 0.5), Math.round(ry - rdh + rBob), rdw, rdh);
        drawRuiTag(rx + rPush, ry + 5);
      }

      // 吃瓜群众梗: When seated on the Lao Wu wooden bench, both Chongbao & Rui conjure pixel watermelon slices and munch!
      if (parkState.seat === 'laowu') {
        const cCycle = (time % 2.8);
        const cBite = cCycle < 0.55 ? (cCycle / 0.55) : 0;
        const rCycle = ((time + 1.4) % 2.8);
        const rBite = rCycle < 0.55 ? (rCycle / 0.55) : 0;
        drawPixelWatermelon(cx + 2, cy - 33 + bob, cBite);
        drawPixelWatermelon(rx - 2, ry - 31 + rBob, rBite);
      }
      ctx.restore();

      // Cute floating heart/emote icon while relaxing together in the park!
      const iconMap = { bench: '🌿', picnic: '🍓', swing: '✨', laowu: '🍉' };
      if (Math.sin(time * 2.2) > 0.15) {
        ctx.save();
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(iconMap[parkState.seat] || '💚', Math.round((cx + rx) * 0.5), Math.round(Math.min(cy, ry) - dh - 8 + bob));
        ctx.restore();
      }
    }

    function drawParkGlow() {
      if (currentMap !== 'park') return;
      if (dayTime === 'night' || dayTime === 'sunset') {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const k = dayTime === 'night' ? 0.94 : 0.45;
        // 4 vintage park street lamps along the walking loop
        NIGHT_LIGHTS.park.forEach(lm => {
          const rad = ctx.createRadialGradient(lm.x, lm.y, 4, lm.x, lm.y, lm.r);
          rad.addColorStop(0, `rgba(255, 232, 152, ${(0.72 * k).toFixed(2)})`);
          rad.addColorStop(0.5, `rgba(255, 200, 108, ${(0.32 * k).toFixed(2)})`);
          rad.addColorStop(1, 'rgba(255, 174, 72, 0)');
          ctx.fillStyle = rad;
          ctx.beginPath(); ctx.arc(lm.x, lm.y, lm.r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();

        // Magical fireflies dancing above the park lake & flowerbeds at night
        if (weather !== 'rainy' && weather !== 'snowy' && season !== 'winter') {
          fireflies.forEach((f, idx) => {
            const fx = 128 + ((f.x * 0.72 + idx * 31) % 210);
            const fy = 122 + ((f.y * 0.58 + idx * 23) % 130);
            const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f.phase));
            if (dayTime === 'sunset' && a < 0.7) return;
            drawPixelRect(fx - 2, fy - 2, 4, 4, `rgba(248, 255, 178, ${a.toFixed(2)})`);
          });
        }
      }
    }

    // ==================== v37 SNACK STREET FOOD COURT (snack_street) ====================
    const SNACK_SHOPS = {
      beagle: {
        id: 'beagle', name: '比格多栋犬麻辣烫', keeper: '比格多栋犬', foodName: '热腾腾红汤麻辣烫', cost: 12,
        cx: 178, cy: 196, standX: 162, standY: 278,
        tableX: 156, tableY: 316, eatX: 192, eatY: 364, ruiEatX: 240, ruiEatY: 364,
        sign: { x: 102, y: 94, w: 116, h: 26 }
      },
      hajimi: {
        id: 'hajimi', name: '哈基米南北绿豆糕', keeper: '哈基米', foodName: '哈基米南北绿豆糕', cost: 8,
        cx: 324, cy: 196, standX: 320, standY: 278,
        tableX: 340, tableY: 316, eatX: 316, eatY: 364, ruiEatX: 364, ruiEatY: 364,
        sign: { x: 262, y: 94, w: 116, h: 26 }
      },
      spongebob: {
        id: 'spongebob', name: "海绵宝宝 McDonald's 汉堡", keeper: '海绵宝宝', foodName: '麦当劳汉堡薯条套餐', cost: 12,
        cx: 486, cy: 196, standX: 480, standY: 278,
        tableX: 518, tableY: 316, eatX: 494, eatY: 364, ruiEatX: 542, ruiEatY: 364,
        sign: { x: 422, y: 94, w: 116, h: 26 }
      },
      patrick: {
        id: 'patrick', name: '派大星蜜雪冰城冰激凌', keeper: '派大星', foodName: '蜜雪冰城雪王甜筒', cost: 6,
        cx: 642, cy: 196, standX: 636, standY: 278,
        tableX: 640, tableY: 316, eatX: 556, eatY: 364, ruiEatX: 604, ruiEatY: 364,
        sign: { x: 582, y: 94, w: 116, h: 26 }
      }
    };

    const SNACK_VACANTS = [
      { id: 1, x: 148, y: 444, wx: 148, wy: 400, rect: HOTSPOTS.snackVacant1 },
      { id: 2, x: 282, y: 444, wx: 282, wy: 400, rect: HOTSPOTS.snackVacant2 },
      { id: 3, x: 518, y: 444, wx: 518, wy: 400, rect: HOTSPOTS.snackVacant3 },
      { id: 4, x: 652, y: 444, wx: 652, wy: 400, rect: HOTSPOTS.snackVacant4 }
    ];

    const HAJIMI_LYRICS = [
      '🎵 哈基米南北绿豆～',
      '🎶 阿西嘎呀库奶龙～',
      '🎵 哈基米～南北绿豆糕♪',
      '🎶 蓝莲哈——自由飞翔♪'
    ];

    const SNACK_EAT_ACTIVE_DUR = 6.4; // 4 progressive shrinking stages (1.6s each)
    const SNACK_EAT_TOTAL_DUR  = 7.8; // + 1.4s blissful finished-hearts celebration!

    const snackState = {
      pending: null,       // { kind, id, tx, ty }
      activeShop: null,    // last visited shop id
      eating: { active: false, shopId: null, phase: 'idle', timer: 0, eatTimer: 0, duration: SNACK_EAT_TOTAL_DUR, stage: 0, finishBurstDone: false },
      beagle: { tapCount: 0, mode: 'open', timer: 0, x: 178, y: 196, facing: 1, quip: '', quipTimer: 0 },
      hajimi: { tapCount: 0, singing: false, lyricTimer: 0, lyricIdx: 0 }
    };

    function cancelSnackEating() {
      snackState.eating.active = false;
      snackState.eating.shopId = null;
      snackState.eating.phase = 'idle';
      snackState.eating.timer = 0;
      snackState.eating.eatTimer = 0;
      snackState.eating.stage = 0;
      snackState.eating.finishBurstDone = false;
    }

    function resetSnackStateOnLeave() {
      snackState.pending = null;
      cancelSnackEating();
      if (snackState.hajimi.singing) {
        snackState.hajimi.singing = false;
        callbacks.stopLanLianHaAudio();
      }
    }

    function setHajimiSinging(isSinging) {
      snackState.hajimi.singing = !!isSinging;
      if (!isSinging) {
        snackState.hajimi.lyricTimer = 0;
      } else {
        snackState.hajimi.lyricTimer = 0;
        snackState.hajimi.lyricIdx = 0;
      }
    }

    function triggerBeagleWalkOff() {
      snackState.beagle.tapCount = 0;
      snackState.beagle.mode = 'walking_away';
      snackState.beagle.timer = 0;
      snackState.beagle.x = 178;
      snackState.beagle.y = 204;
      snackState.beagle.facing = -1;
      snackState.beagle.quip = '不卖了！！';
      snackState.beagle.quipTimer = 3.2;
      spawnParticles(178, 168, 10, '#ff6b4a', 110, -110, -40, 4, 0.7);
      callbacks.playSfx('escape');
      return true;
    }

    function buySnackFood(shopId) {
      const sh = SNACK_SHOPS[shopId];
      if (!sh || currentMap !== 'snack_street') return false;
      if (shopId === 'beagle' && snackState.beagle.mode !== 'open') {
        callbacks.onSnackInteract({ kind: 'beagle_closed' });
        return false;
      }
      snackState.pending = null;
      snackState.eating.active = true;
      snackState.eating.shopId = shopId;
      snackState.eating.phase = 'walking';
      snackState.eating.timer = 0;
      snackState.eating.eatTimer = 0;
      snackState.eating.duration = SNACK_EAT_TOTAL_DUR;
      snackState.eating.stage = 0;
      snackState.eating.finishBurstDone = false;
      // Walk together to the shop's color-matched umbrella dining table!
      startWalkTo(sh.eatX, sh.eatY);
      spawnParticles(sh.cx, sh.cy - 24, 12, '#ffe066', 120, -120, -40, 5, 0.8);
      callbacks.playSfx('catch');
      return true;
    }

    function debugSetEatingStage(shopId, eatTimerSec) {
      const sh = SNACK_SHOPS[shopId];
      if (!sh || currentMap !== 'snack_street') return false;
      snackState.pending = null;
      actor.x = sh.eatX; actor.y = sh.eatY; actor.tx = sh.eatX; actor.ty = sh.eatY; actor.moving = false; actor.facing = 1;
      rui.x = sh.ruiEatX; rui.y = sh.ruiEatY; rui.tx = sh.ruiEatX; rui.ty = sh.ruiEatY; rui.moving = false; rui.facing = -1;
      const t = Math.max(0, Math.min(SNACK_EAT_TOTAL_DUR - 0.1, Number(eatTimerSec) || 0));
      snackState.eating.active = true;
      snackState.eating.shopId = shopId;
      snackState.eating.timer = t;
      snackState.eating.eatTimer = t;
      snackState.eating.duration = SNACK_EAT_TOTAL_DUR;
      snackState.eating.phase = t >= SNACK_EAT_ACTIVE_DUR ? 'finished' : 'eating';
      snackState.eating.stage = t >= SNACK_EAT_ACTIVE_DUR ? 4 : Math.min(3, Math.floor((t / SNACK_EAT_ACTIVE_DUR) * 4));
      snackState.eating.finishBurstDone = (t >= SNACK_EAT_ACTIVE_DUR);
      return true;
    }

    function hitSnackDecor(pt) {
      if (currentMap !== 'snack_street') return null;
      if (hitRect(pt, HOTSPOTS.snackExitPark)) return { kind: 'door', target: 'park', rx: 674, ry: 306 };
      if (hitRect(pt, HOTSPOTS.snackRoadWest)) return { kind: 'snack_road', dir: 'west', rx: 126, ry: 306 };
      if (hitRect(pt, HOTSPOTS.snackRoadSouth)) return { kind: 'snack_road', dir: 'south', rx: 400, ry: 566 };
      if (hitRect(pt, HOTSPOTS.snackShopBeagle)) return { kind: 'snack_shop', id: 'beagle', rx: 164, ry: 184 };
      if (hitRect(pt, HOTSPOTS.snackShopHajimi)) return { kind: 'snack_shop', id: 'hajimi', rx: 324, ry: 184 };
      if (hitRect(pt, HOTSPOTS.snackShopSpongeBob)) return { kind: 'snack_shop', id: 'spongebob', rx: 486, ry: 184 };
      if (hitRect(pt, HOTSPOTS.snackShopPatrick)) return { kind: 'snack_shop', id: 'patrick', rx: 642, ry: 184 };
      for (let i = 0; i < SNACK_VACANTS.length; i++) {
        if (hitRect(pt, SNACK_VACANTS[i].rect)) {
          return { kind: 'snack_vacant', id: SNACK_VACANTS[i].id, rx: SNACK_VACANTS[i].x, ry: SNACK_VACANTS[i].y };
        }
      }
      return null;
    }

    function handleSnackShopArrival(shopId) {
      const sh = SNACK_SHOPS[shopId];
      if (!sh) return;
      snackState.activeShop = shopId;

      if (shopId === 'beagle') {
        if (snackState.beagle.mode !== 'open') {
          callbacks.onSnackInteract({ kind: 'beagle_closed' });
          return;
        }
        snackState.beagle.tapCount++;
        if (snackState.beagle.tapCount >= 5) {
          triggerBeagleWalkOff();
          callbacks.onSnackInteract({ kind: 'beagle_walkoff', tapCount: 5 });
          return;
        }
        snackState.beagle.quip = `不耐烦 ${snackState.beagle.tapCount}/5`;
        snackState.beagle.quipTimer = 2.0;
        spawnParticles(178, 162, 6, '#ff8855', 70, -80, -30, 3, 0.55);
        callbacks.onSnackInteract({ kind: 'shop', id: 'beagle', tapCount: snackState.beagle.tapCount, shop: sh });
        return;
      }

      if (shopId === 'hajimi') {
        // If already singing 《蓝莲哈》, tapping Hajimi once IMMEDIATELY stops the song!
        if (snackState.hajimi.singing) {
          snackState.hajimi.singing = false;
          snackState.hajimi.tapCount = 0;
          callbacks.stopLanLianHaAudio();
          callbacks.onSnackInteract({ kind: 'hajimi_stop', shop: sh });
          return;
        }
        snackState.hajimi.tapCount++;
        if (snackState.hajimi.tapCount >= 5) {
          snackState.hajimi.tapCount = 0;
          snackState.hajimi.singing = true;
          snackState.hajimi.lyricTimer = 0;
          snackState.hajimi.lyricIdx = 0;
          spawnParticles(324, 158, 14, '#7be058', 120, -130, -40, 4, 0.85);
          callbacks.syncLanLianHaAudio(true);
          callbacks.onSnackInteract({ kind: 'hajimi_sing', shop: sh });
          return;
        }
        spawnParticles(324, 164, 6, '#ffe066', 80, -90, -30, 3, 0.55);
        callbacks.onSnackInteract({ kind: 'shop', id: 'hajimi', tapCount: snackState.hajimi.tapCount, shop: sh });
        return;
      }

      callbacks.onSnackInteract({ kind: 'shop', id: shopId, tapCount: 0, shop: sh });
    }

    function onSnackDecorTap(hit) {
      if (currentMap !== 'snack_street') return;
      if (snackState.eating.active) cancelSnackEating();
      if (hit.kind === 'snack_road') {
        const dst = hit.dir === 'west' ? { x: 120, y: 312 } : { x: 400, y: 506 };
        startWalkTo(dst.x, dst.y);
        callbacks.playSfx('step');
        callbacks.onSnackInteract({ kind: 'road_teaser', dir: hit.dir });
        return;
      }
      if (hit.kind === 'snack_vacant') {
        const vb = SNACK_VACANTS.find(v => v.id === hit.id) || SNACK_VACANTS[0];
        startWalkTo(vb.wx, vb.wy);
        actor.tapRing = { x: vb.x, y: vb.y, life: 0.55 };
        callbacks.playSfx('step');
        callbacks.onSnackInteract({ kind: 'vacant', id: vb.id });
        return;
      }
      if (hit.kind === 'snack_shop') {
        const sh = SNACK_SHOPS[hit.id];
        if (!sh) return;
        // If already standing right in front of this shop, trigger immediately so rapid 5-taps feel snappy!
        if (Math.hypot(actor.x - sh.standX, actor.y - sh.standY) < 76) {
          actor.tx = actor.x; actor.ty = actor.y; actor.moving = false;
          actor.tapRing = { x: sh.cx, y: sh.cy - 12, life: 0.45 };
          callbacks.playSfx('step');
          handleSnackShopArrival(sh.id);
          return;
        }
        snackState.pending = { kind: 'shop', id: sh.id, tx: sh.standX, ty: sh.standY };
        startWalkTo(sh.standX, sh.standY);
        actor.tapRing = { x: sh.cx, y: sh.cy - 12, life: 0.55 };
        callbacks.playSfx('step');
      }
    }

    function updateSnackStreet(dt) {
      if (currentMap !== 'snack_street') return;

      // 1. Pending walk-to shop arrival
      if (snackState.pending) {
        const p = snackState.pending;
        if (!actor.moving || Math.hypot(actor.x - p.tx, actor.y - p.ty) < 22) {
          snackState.pending = null;
          actor.tx = actor.x; actor.ty = actor.y; actor.moving = false;
          handleSnackShopArrival(p.id);
        }
      }

      // 2. Real progressive couple eating state machine (walking to umbrella table -> 4 shrinking stages -> blissful hearts!)
      const eat = snackState.eating;
      if (eat.active) {
        const sh = SNACK_SHOPS[eat.shopId];
        eat.timer += dt;
        if (eat.phase === 'walking') {
          if (!sh || !actor.moving || Math.hypot(actor.x - sh.eatX, actor.y - sh.eatY) < 18) {
            eat.phase = 'eating';
            eat.eatTimer = 0;
            actor.tx = actor.x; actor.ty = actor.y; actor.moving = false;
            actor.facing = 1;
          }
        } else {
          eat.eatTimer += dt;
          actor.facing = 1;
          if (eat.eatTimer >= SNACK_EAT_ACTIVE_DUR) {
            eat.phase = 'finished';
            eat.stage = 4;
            if (!eat.finishBurstDone) {
              eat.finishBurstDone = true;
              const mx = Math.round((actor.x + rui.x) * 0.5);
              const my = Math.round(Math.min(actor.y, rui.y) - 96);
              spawnParticles(actor.x, actor.y - 68, 8, '#ff7aa8', 65, -90, -30, 4, 0.9);
              spawnParticles(rui.x, rui.y - 68, 8, '#66cc78', 65, -90, -30, 4, 0.9);
              spawnBurst(mx, my, '💗 好满足～', '#d94c7a');
              callbacks.playSfx('catch');
            }
          } else {
            eat.phase = 'eating';
            eat.stage = Math.min(3, Math.floor((eat.eatTimer / SNACK_EAT_ACTIVE_DUR) * 4));
          }
          if (eat.eatTimer >= eat.duration) {
            cancelSnackEating();
          }
        }
      }

      // 3. Beagle 5-tap angry antenna-walk Easter egg state machine!
      const bg = snackState.beagle;
      if (bg.quipTimer > 0) bg.quipTimer = Math.max(0, bg.quipTimer - dt);
      if (bg.mode === 'walking_away') {
        bg.timer += dt;
        // Phase A: hop out from behind counter down to promenade (y: 204 -> 256), then march west off-screen!
        if (bg.y < 256) {
          bg.y = Math.min(256, bg.y + 84 * dt);
          bg.facing = -1;
        } else {
          bg.x -= 72 * dt;
          bg.facing = -1;
          if (bg.x <= 32) {
            bg.mode = 'gone';
            bg.timer = 0;
          }
        }
      } else if (bg.mode === 'gone') {
        bg.timer += dt;
        if (bg.timer >= 8.5) {
          bg.mode = 'returning';
          bg.timer = 0;
          bg.x = 34;
          bg.y = 256;
          bg.facing = 1;
          bg.quip = '哼，还是回来煮串吧…';
          bg.quipTimer = 2.6;
        }
      } else if (bg.mode === 'returning') {
        bg.timer += dt;
        if (bg.x < 178) {
          bg.x = Math.min(178, bg.x + 76 * dt);
          bg.facing = 1;
        } else if (bg.y > 196) {
          bg.y = Math.max(196, bg.y - 84 * dt);
        } else {
          bg.x = 178; bg.y = 196; bg.facing = 1;
          bg.mode = 'open';
          bg.tapCount = 0;
          bg.timer = 0;
          bg.quip = '恢复营业！别再乱戳了';
          bg.quipTimer = 2.2;
          callbacks.onSnackInteract({ kind: 'beagle_returned' });
        }
      }

      // 4. Hajimi 《蓝莲哈》 singing lyric rotation
      if (snackState.hajimi.singing) {
        snackState.hajimi.lyricTimer += dt;
        if (snackState.hajimi.lyricTimer >= 3.2) {
          snackState.hajimi.lyricTimer = 0;
          snackState.hajimi.lyricIdx = (snackState.hajimi.lyricIdx + 1) % HAJIMI_LYRICS.length;
        }
      }
    }

    function drawSnackSurroundings(visL, visT, visR, visB) {
      const sImg = getSnackImg();
      if (!sImg) return;
      const vw = visR - visL;
      const stripW = 96;
      if (visL < 0) {
        let x = 0, flip = true;
        while (x > visL) {
          ctx.save();
          if (flip) { ctx.translate(x, 0); ctx.scale(-1, 1); ctx.drawImage(sImg, 0, 0, stripW, MAP_H, 0, 0, stripW, MAP_H); }
          else { ctx.drawImage(sImg, 0, 0, stripW, MAP_H, x - stripW, 0, stripW, MAP_H); }
          ctx.restore();
          x -= stripW; flip = !flip;
        }
      }
      if (visR > MAP_W) {
        let x = MAP_W, flip = true;
        while (x < visR) {
          ctx.save();
          if (flip) { ctx.translate(x + stripW, 0); ctx.scale(-1, 1); ctx.drawImage(sImg, MAP_W - stripW, 0, stripW, MAP_H, 0, 0, stripW, MAP_H); }
          else { ctx.drawImage(sImg, MAP_W - stripW, 0, stripW, MAP_H, x, 0, stripW, MAP_H); }
          ctx.restore();
          x += stripW; flip = !flip;
        }
      }
      const edgeCol = season === 'winter' ? '#1c3645' : (season === 'autumn' ? '#362114' : '#183a1e');
      if (visT < 0) { ctx.fillStyle = edgeCol; ctx.fillRect(visL, visT, vw, -visT + 2); }
      if (visB > MAP_H) { ctx.fillStyle = edgeCol; ctx.fillRect(visL, MAP_H - 1, vw, visB - MAP_H + 2); }
    }

    function drawSnackSignboardsAndProps() {
      if (currentMap !== 'snack_street') return;

      ctx.save();
      // ---- 1. Shop 1 Signboard: 比格麻辣烫 (Warm Spicy Crimson + Gold Trim) ----
      const s1 = SNACK_SHOPS.beagle.sign;
      ctx.fillStyle = '#b9261b';
      ctx.strokeStyle = '#4a1b0e';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(s1.x, s1.y, s1.w, s1.h, 4); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#f8cf68'; ctx.lineWidth = 1;
      ctx.strokeRect(s1.x + 2, s1.y + 2, s1.w - 4, s1.h - 4);
      ctx.fillStyle = '#fff6dc';
      ctx.font = 'bold 12px "PingFang SC", "Hiragino Sans GB", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🌶️ 比格麻辣烫', s1.x + s1.w * 0.5, s1.y + s1.h * 0.5 + 0.5);

      // Animated bubbling spicy red Malatang broth & steam over pot (138, 194)!
      for (let i = 0; i < 3; i++) {
        const bt = (time * 2.4 + i * 0.33) % 1;
        drawPixelRect(130 + i * 7, 191 - Math.round(bt * 3), 3, 3, bt < 0.5 ? '#ff784f' : '#ffd070');
        const sy = 184 - bt * 18;
        const sx = 134 + i * 5 + Math.sin(time * 3.2 + i) * 3;
        drawPixelRect(sx, sy, 3, 3, `rgba(255, 250, 240, ${(0.72 * (1 - bt)).toFixed(2)})`);
      }

      // ---- 2. Shop 2 Signboard: 哈基米绿豆糕 (Packaging Sunny Yellow + Mung-Bean Green!) ----
      const s2 = SNACK_SHOPS.hajimi.sign;
      ctx.fillStyle = '#f8e03b';
      ctx.strokeStyle = '#2d6e2c';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(s2.x, s2.y, s2.w, s2.h, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#48a83b';
      ctx.fillRect(s2.x + 2, s2.y + s2.h - 6, s2.w - 4, 4);
      ctx.fillStyle = '#1f5e24';
      ctx.font = 'bold 12px "PingFang SC", "Hiragino Sans GB", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🌿 哈基米绿豆糕', s2.x + s2.w * 0.5, s2.y + s2.h * 0.5 - 1);

      // ---- 3. Shop 3 Signboard: Golden Arches M + Full "McDonald's" (matching user charcoal signboard style!) ----
      const s3 = SNACK_SHOPS.spongebob.sign;
      ctx.fillStyle = '#24272d';
      ctx.strokeStyle = '#141518';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(s3.x, s3.y, s3.w, s3.h, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d6221c';
      ctx.fillRect(s3.x + 2, s3.y + s3.h - 4, s3.w - 4, 2);
      const mcdLogo = images.snack_logo_mcdonalds;
      if (mcdLogo && mcdLogo.complete && mcdLogo.naturalWidth) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(mcdLogo, s3.x + 4, s3.y + 3, 24, 18);
      }
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12.5px "Arial", "Helvetica Neue", sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText("McDonald's", s3.x + 31, s3.y + s3.h * 0.5 + 0.5);

      // Animated sizzling burger griddle steam at (448, 194)!
      for (let i = 0; i < 2; i++) {
        const st2 = (time * 1.9 + i * 0.5) % 1;
        drawPixelRect(442 + i * 10 + Math.sin(time * 3 + i) * 2, 186 - st2 * 16, 3, 3, `rgba(255, 250, 236, ${(0.65 * (1 - st2)).toFixed(2)})`);
      }

      // ---- 4. Shop 4 Signboard: Snow King LOGO + Full "蜜雪冰城" on Iconic Bright Red! ----
      const s4 = SNACK_SHOPS.patrick.sign;
      ctx.fillStyle = '#e0141c';
      ctx.strokeStyle = '#6e0d12';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(s4.x, s4.y, s4.w, s4.h, 4); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff5f5'; ctx.lineWidth = 1;
      ctx.strokeRect(s4.x + 2, s4.y + 2, s4.w - 4, s4.h - 4);
      const mixLogo = images.snack_logo_mixue;
      if (mixLogo && mixLogo.complete && mixLogo.naturalWidth) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(mixLogo, s4.x + 5, s4.y + 2, 22, 22);
      }
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px "PingFang SC", "Hiragino Sans GB", sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('蜜雪冰城', s4.x + 32, s4.y + s4.h * 0.5 + 0.5);

      // ---- 5. Bottom 4 Reserved Vacant Booth Plaques: "敬请期待·新店筹备中" ----
      SNACK_VACANTS.forEach(vb => {
        const bw = 104, bh = 22;
        const bx = Math.round(vb.x - bw * 0.5), by = Math.round(vb.y - bh * 0.5);
        ctx.fillStyle = '#f5e7c8';
        ctx.strokeStyle = '#6b4423';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#5c3718';
        ctx.font = 'bold 9.5px "PingFang SC", "Hiragino Sans GB", sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('敬请期待·新店筹备中', vb.x, vb.y + 0.5);
      });

      // If Beagle walked off angrily, put a funny tiny "歇业中" wooden plaque on his counter!
      if (snackState.beagle.mode !== 'open') {
        ctx.fillStyle = '#fff5dc';
        ctx.strokeStyle = '#7a2b1a';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(116, 178, 88, 22, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#8f2414';
        ctx.font = 'bold 10px "PingFang SC", sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('店主气走了·歇业中', 160, 189.5);
      }

      ctx.restore();
    }

    function drawSnackShopkeeperSprite(key, cx, cy, dh, bounceY, tilt, facing, breathScaleY) {
      const img = images['snack_' + key];
      if (!img || !img.complete || !img.naturalWidth) return;
      const dw = Math.round(img.naturalWidth * (dh / img.naturalHeight));
      const sy = breathScaleY || 1;
      const sx = (facing < 0 ? -1 : 1) * (1 / Math.sqrt(sy));
      ctx.save();
      ctx.translate(Math.round(cx), Math.round(cy + bounceY));
      if (tilt) ctx.rotate(tilt);
      ctx.scale(sx, sy);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, Math.round(-dw * 0.5), Math.round(-dh), dw, dh);
      ctx.restore();
    }

    // Grounded behind-counter helper: warm recessed stall floor shadow + clean behind-counter clip + soft awning shade
    // so restored v36 sprites blend naturally into the wooden stalls with zero floating feet or sticker contrast!
    function drawGroundedShopkeeper(key, cx, footY, dh, clipY, bounceY, tilt, facing, stallLeft, stallRight, breathScaleY) {
      ctx.save();
      // Clip strictly inside the stall interior ABOVE the front counter top edge!
      ctx.beginPath();
      ctx.rect(stallLeft, 134, stallRight - stallLeft, clipY - 134);
      ctx.clip();

      // Warm recessed floor & drop shadow grounding the shopkeeper solidly behind the counter
      ctx.fillStyle = 'rgba(32, 18, 8, 0.34)';
      ctx.beginPath();
      ctx.ellipse(Math.round(cx), Math.round(clipY - 1), 24, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      drawSnackShopkeeperSprite(key, cx, footY, dh, bounceY, tilt, facing, breathScaleY);

      // Soft awning overhang shadow across upper booth interior (unifies shopkeeper lighting with stall wood!)
      const awnGrad = ctx.createLinearGradient(0, 144, 0, 164);
      awnGrad.addColorStop(0, 'rgba(38, 22, 10, 0.28)');
      awnGrad.addColorStop(1, 'rgba(38, 22, 10, 0)');
      ctx.fillStyle = awnGrad;
      ctx.fillRect(stallLeft, 144, stallRight - stallLeft, 20);

      // Subtle counter-depth warm shadow band right along the lower edge behind counter
      const rimGrad = ctx.createLinearGradient(0, clipY - 10, 0, clipY);
      rimGrad.addColorStop(0, 'rgba(38, 22, 10, 0)');
      rimGrad.addColorStop(1, 'rgba(38, 22, 10, 0.24)');
      ctx.fillStyle = rimGrad;
      ctx.fillRect(Math.round(cx - 28), Math.round(clipY - 10), 56, 10);
      ctx.restore();

      // Crisp 2px counter top lip contact shadow so the counter sits cleanly IN FRONT of the shopkeeper!
      ctx.save();
      ctx.fillStyle = 'rgba(42, 24, 12, 0.26)';
      ctx.fillRect(Math.round(cx - 24), Math.round(clipY - 1), 48, 2);
      ctx.restore();
    }

    function drawSnackShopkeepersBehindCounters() {
      if (currentMap !== 'snack_street') return;

      // Helper: smooth periodic left/right glancing (turns toward Chongbao if right in front, otherwise naturally looks around)
      const glanceFacing = (shopX, defaultDir, period, phaseOff) => {
        if (Math.hypot(actor.x - shopX, actor.y - 260) < 95) {
          return actor.x < shopX - 10 ? -1 : 1;
        }
        const cyc = ((time + phaseOff) % period) / period;
        return (cyc > 0.62 && cyc < 0.88) ? -defaultDir : defaultDir;
      };

      // 1. 比格多栋犬 (v36 big-head crossed-arms deadpan Beagle): breathing + impatiently glancing at pot + stirring Malatang!
      if (snackState.beagle.mode === 'open') {
        const bgBreath = 1 + Math.sin(time * 2.3) * 0.022;
        const bgBob = Math.sin(time * 2.3) * 0.7;
        const annoyedShake = snackState.beagle.tapCount > 0 ? Math.sin(time * 22) * (snackState.beagle.tapCount * 0.45) : 0;
        const bgLook = snackState.beagle.tapCount > 0 ? 1 : glanceFacing(178, 1, 7.2, 0.4);
        const bgTilt = Math.sin(time * 1.4) * 0.022;
        drawGroundedShopkeeper('beagle', 178 + annoyedShake, 195, 48, 194, bgBob, bgTilt, bgLook, 102, 220, bgBreath);

        // Fluid circular ladle stirring inside the bubbling red Malatang pot (x=142, y=190)!
        const stirA = time * 2.7;
        const lx = Math.round(142 + Math.cos(stirA) * 5.5);
        const ly = Math.round(190 + Math.sin(stirA) * 2.2);
        ctx.save();
        ctx.strokeStyle = '#3b2010'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 11, ly - 13); ctx.stroke();
        ctx.strokeStyle = '#d1954d'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 11, ly - 13); ctx.stroke();
        // Tiny red broth ripple ring around ladle tip
        drawPixelRect(lx - 2, ly - 1, 4, 2, '#ff8552');
        ctx.restore();

        if (snackState.beagle.quip && snackState.beagle.quipTimer > 0) {
          drawDramaBubble(178, 134, snackState.beagle.quip, 'rgba(255, 245, 232, 0.96)', '#8f2b16', '#691c0d', 0.5);
        }
      }

      // 2. 哈基米 (v36 mung-bean leaf hood + headphones + guitar mascot): strumming guitar rhythmically + breathing + glancing!
      const isSing = snackState.hajimi.singing;
      const hjBreath = 1 + Math.sin(time * (isSing ? 8.5 : 3.2) + 0.8) * (isSing ? 0.045 : 0.025);
      const hjBob = isSing ? -Math.abs(Math.sin(time * 9.5)) * 4.2 : Math.sin(time * 3.2 + 0.8) * 1.1;
      const hjTilt = isSing ? Math.sin(time * 9.5) * 0.10 : Math.sin(time * 2.4) * 0.035;
      const hjLook = isSing ? 1 : glanceFacing(324, 1, 8.4, 2.1);
      drawGroundedShopkeeper('hajimi', 324, 197, 52, 194, hjBob, hjTilt, hjLook, 260, 382, hjBreath);
      // Animated acoustic guitar strum sparkles & occasional idle music note!
      if (isSing || Math.sin(time * 4.8) > 0.55) {
        const strX = 324 + Math.round(Math.sin(time * 13) * 3);
        drawPixelRect(strX, 184, 2, 2, isSing ? '#ffe85e' : '#f4e09a');
        if (!isSing && (time % 4.6) < 1.2) {
          const nt = (time % 4.6) / 1.2;
          ctx.save();
          ctx.font = 'bold 10px sans-serif';
          ctx.fillStyle = `rgba(62, 138, 48, ${(1 - nt).toFixed(2)})`;
          ctx.fillText('♪', 338 + Math.round(Math.sin(nt * 5) * 3), Math.round(166 - nt * 16));
          ctx.restore();
        }
      }
      if (isSing) {
        const notes = ['🎵', '🎶', '✨', '🎵'];
        ctx.save();
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        for (let i = 0; i < 4; i++) {
          const nt = (time * 0.9 + i * 0.25) % 1;
          const nx = 296 + i * 18 + Math.sin(time * 4 + i * 1.5) * 6;
          const ny = 154 - nt * 28;
          ctx.globalAlpha = Math.max(0, 1 - nt);
          ctx.fillText(notes[i], nx, ny);
        }
        ctx.restore();
        const lyr = HAJIMI_LYRICS[snackState.hajimi.lyricIdx % HAJIMI_LYRICS.length];
        drawDramaBubble(324, 130, lyr, 'rgba(255, 252, 224, 0.97)', '#2d7a2b', '#1c541b', 0.6);
      }

      // 3. 海绵宝宝 (v36 SpongeBob grounded behind McDonald's counter — feet hidden behind counter, zero floating shoes!):
      // Smoothly glances at the burger griddle while flipping sizzling patties with a silver spatula!
      const sbFlipCycle = time % 2.6;
      const sbFlip = sbFlipCycle < 0.60 ? Math.sin((sbFlipCycle / 0.60) * Math.PI) : 0;
      const sbBreath = 1 + Math.sin(time * 3.6 + 1.2) * 0.025;
      const sbBob = -Math.abs(Math.sin(time * 3.8)) * 1.4 - sbFlip * 1.8;
      const sbTilt = Math.sin(time * 3.8) * 0.028 - sbFlip * 0.055;
      const sbLook = sbFlip > 0.12 ? -1 : glanceFacing(486, 1, 6.8, 1.5);
      drawGroundedShopkeeper('spongebob', 486, 208, 61, 194, sbBob, sbTilt, sbLook, 420, 542, sbBreath);
      // Silver pixel spatula sliding over the burger griddle (x=448) & flipping a juicy patty!
      const spX = Math.round(454 + (1 - sbFlip) * 10);
      const spY = Math.round(191 - sbFlip * 6);
      ctx.save();
      ctx.strokeStyle = '#332014'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(474, 184); ctx.lineTo(spX, spY); ctx.stroke();
      ctx.strokeStyle = '#d4dce6'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(474, 184); ctx.lineTo(spX, spY); ctx.stroke();
      drawPixelRect(spX - 4, spY - 1, 7, 3, '#aeb8c6');
      if (sbFlip > 0.12) {
        const py = Math.round(189 - sbFlip * 15);
        drawPixelRect(spX - 4, py, 8, 4, '#5a2b14');
        drawPixelRect(spX - 3, py + 1, 6, 2, '#944a24');
        // Golden sizzle spark above grill!
        drawPixelRect(spX + 5, 187 - Math.round(sbFlip * 6), 2, 2, '#ffe066');
      }
      ctx.restore();

      // 4. 派大星 (v36 normal white-eyed Patrick grounded behind Mixue counter — feet hidden behind counter!):
      // Cheerfully breathes, glances toward the soft-serve machine, pulls handle & swirls tall Snow King cones!
      const ptCycle = (time + 0.9) % 3.4;
      const ptPull = ptCycle < 1.3 ? Math.sin((ptCycle / 1.3) * Math.PI) : 0;
      const ptSwirl = Math.sin(time * 4.2);
      const ptBreath = 1 + Math.sin(time * 2.6 + 2.0) * 0.025;
      const ptBob = Math.sin(time * 2.6 + 1.5) * 1.1 - ptPull * 1.2;
      const ptTilt = ptSwirl * 0.032 - ptPull * 0.04;
      const ptLook = ptPull > 0.15 ? -1 : glanceFacing(642, 1, 7.6, 3.2);
      drawGroundedShopkeeper('patrick', 642, 209, 63, 195, ptBob, ptTilt, ptLook, 580, 702, ptBreath);
      // Soft-serve machine lever pull + swirling Snow King cone at dispenser (x=608)!
      const icX = Math.round(610 + ptSwirl * 2.2);
      const icY = Math.round(188 - ptPull * 4);
      // Tiny silver machine dispenser lever dipping down when Patrick pulls!
      drawPixelRect(603, 174 + Math.round(ptPull * 4), 4, 5, '#465260');
      if (ptPull > 0.18) {
        // Creamy soft-serve stream pouring from nozzle into cone!
        drawPixelRect(icX - 1, 179, 2, Math.max(2, icY - 183), '#ffffff');
      }
      drawPixelRect(icX - 3, icY + 1, 6, 6, '#3b2010');
      drawPixelRect(icX - 2, icY + 2, 4, 4, '#e6a64c');
      drawPixelRect(icX - 4, icY - 3, 8, 4, '#3b2010');
      drawPixelRect(icX - 3, icY - 2, 6, 3, '#ffffff');
      drawPixelRect(icX - 2, icY - 5, 4, 3, '#fff6fa');
    }

    function drawWalkingBeagle() {
      if (currentMap !== 'snack_street') return;
      const bg = snackState.beagle;
      if (bg.mode !== 'walking_away' && bg.mode !== 'returning') return;
      const hop = -Math.abs(Math.sin(time * 12)) * 2.8;
      const tilt = Math.sin(time * 12) * 0.065;
      ctx.save();
      ctx.fillStyle = 'rgba(38, 22, 10, 0.30)';
      ctx.beginPath(); ctx.ellipse(Math.round(bg.x), Math.round(bg.y + 1), 19, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawSnackShopkeeperSprite('beagle_walk', bg.x, bg.y, 46, hop, tilt, bg.facing > 0 ? -1 : 1);
      if (bg.quip && bg.quipTimer > 0) {
        drawDramaBubble(bg.x, bg.y - 52, bg.quip, 'rgba(255, 245, 232, 0.97)', '#8f2b16', '#5e1609', 1.2);
      }
    }

    // ==================== v37 REALISTIC 4-FOOD PROGRESSIVE EATING ANIMATIONS ====================
    function drawSnackPersonEating(px, py, facing, shopId, stage, phase, phaseOffset) {
      const x0 = Math.round(px);
      const y0 = Math.round(py);

      // Finished blissful state: rosy satisfied cheeks + floating happy hearts!
      if (phase === 'finished' || stage >= 4) {
        const hb = Math.sin(time * 5 + phaseOffset) * 2.5;
        drawPixelRect(x0 - 11, y0 - 54, 4, 2, 'rgba(246, 128, 152, 0.72)');
        drawPixelRect(x0 + 7,  y0 - 54, 4, 2, 'rgba(246, 128, 152, 0.72)');
        const ht = (time * 1.1 + phaseOffset * 0.5) % 1;
        ctx.save();
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.globalAlpha = Math.max(0, 1 - ht * 0.85);
        ctx.fillText(facing > 0 ? '💗' : '💚', x0 + Math.round(Math.sin(time * 3 + phaseOffset) * 5), Math.round(y0 - 82 - ht * 16 + hb));
        ctx.restore();
        return;
      }

      const handX = x0 + facing * 7;
      const handY = y0 - 33;
      const mouthX = x0 + facing * 4;
      const mouthY = y0 - 48;
      const isActivelyEating = (phase === 'eating');

      if (shopId === 'beagle') {
        // 1) 麻辣烫: 端碗 + 夹菜 + 吹气 (hold steaming ceramic bowl, dip chopsticks, lift skewer, blow cooling steam puffs!)
        const cyc = isActivelyEating ? ((time + phaseOffset) % 2.1) / 2.1 : 0;
        const bx = handX, by = handY + 2;
        drawPixelRect(bx - 9, by - 3, 18, 9, '#331d12');
        drawPixelRect(bx - 8, by - 2, 16, 7, '#f5efe2');
        drawPixelRect(bx - 7, by + 3, 14, 2, '#d8ccb8');
        if (stage < 3) {
          const brothH = stage === 0 ? 4 : (stage === 1 ? 3 : 2);
          drawPixelRect(bx - 7, by - 2, 14, brothH, '#d93824');
          drawPixelRect(bx - 5, by - 2, 5, 1, '#ff7d52');
          if (stage === 0) {
            drawPixelRect(bx - 6, by - 4, 3, 3, '#5db846');
            drawPixelRect(bx - 1, by - 4, 3, 3, '#f29e44');
            drawPixelRect(bx + 3, by - 4, 3, 3, '#ffe285');
          } else if (stage === 1) {
            drawPixelRect(bx - 4, by - 3, 3, 2, '#5db846');
            drawPixelRect(bx + 2, by - 3, 3, 2, '#f29e44');
          } else if (stage === 2) {
            drawPixelRect(bx - 1, by - 3, 3, 2, '#f29e44');
          }
        } else {
          drawPixelRect(bx - 5, by, 10, 2, '#c84b36');
        }
        const st = (time * 1.8 + phaseOffset) % 1;
        drawPixelRect(bx - 2 + Math.round(Math.sin(time * 4) * 2), by - 6 - Math.round(st * 10), 2, 2, `rgba(255,252,244,${(0.75 * (1 - st)).toFixed(2)})`);

        if (isActivelyEating) {
          let biteX = bx, biteY = by - 4;
          let blowing = false;
          if (cyc < 0.25) {
            biteX = bx; biteY = by - 3;
          } else if (cyc < 0.55) {
            const u = (cyc - 0.25) / 0.30;
            biteX = Math.round(bx + (mouthX + facing * 6 - bx) * u);
            biteY = Math.round((by - 4) + (mouthY + 3 - (by - 4)) * u);
          } else if (cyc < 0.80) {
            biteX = mouthX + facing * 6;
            biteY = mouthY + 3;
            blowing = true;
          } else {
            const u = (cyc - 0.80) / 0.20;
            biteX = Math.round((mouthX + facing * 6) + (mouthX - (mouthX + facing * 6)) * u);
            biteY = Math.round((mouthY + 3) + (mouthY - (mouthY + 3)) * u);
          }
          ctx.save();
          ctx.strokeStyle = '#331d12'; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(biteX + facing * 9, biteY - 7); ctx.lineTo(biteX, biteY); ctx.stroke();
          ctx.strokeStyle = '#d4a052'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(biteX + facing * 9, biteY - 7); ctx.lineTo(biteX, biteY); ctx.stroke();
          ctx.restore();
          drawPixelRect(biteX - 2, biteY - 2, 4, 4, '#331d12');
          drawPixelRect(biteX - 1, biteY - 1, 2, 2, (stage % 2 === 0) ? '#64c24a' : '#f2953a');

          if (blowing) {
            const bp = ((cyc - 0.55) / 0.25);
            for (let k = 0; k < 3; k++) {
              const pxB = Math.round(mouthX + facing * (2 + bp * 9 + k * 3));
              const pyB = Math.round(mouthY + 1 + (k - 1) * 2 - bp * 2);
              drawPixelRect(pxB, pyB, 3, 2, `rgba(255, 255, 255, ${(0.88 - bp * 0.45).toFixed(2)})`);
            }
          }
        }
      } else if (shopId === 'hajimi') {
        // 2) 哈基米南北绿豆糕: 拿着咬 (hold pistachio-gold square cake in green paper, raise to mouth, bite notches + crumbs!)
        const cyc = isActivelyEating ? ((time + phaseOffset) % 1.6) / 1.6 : 0;
        const lift = isActivelyEating && cyc > 0.25 && cyc < 0.78 ? Math.sin(((cyc - 0.25) / 0.53) * Math.PI) : 0;
        const fx = Math.round(handX + (mouthX - handX) * lift * 0.55);
        const fy = Math.round(handY + (mouthY + 4 - handY) * lift * 0.85);
        const cw = stage === 0 ? 11 : (stage === 1 ? 9 : (stage === 2 ? 7 : 5));
        const ch = stage === 0 ? 9  : (stage === 1 ? 8 : (stage === 2 ? 6 : 4));
        const ox = Math.round(fx - cw * 0.5), oy = Math.round(fy - ch * 0.5);
        drawPixelRect(ox - 1, oy + ch - 3, cw + 2, 4, '#367a2e');
        drawPixelRect(ox - 1, oy - 1, cw + 2, ch + 1, '#331d12');
        drawPixelRect(ox, oy, cw, ch - 1, '#dce87c');
        drawPixelRect(ox, oy, Math.max(2, cw - 2), 2, '#eef5a4');
        if (stage === 0) drawPixelRect(ox + 4, oy + 3, 3, 2, '#92b84a');
        if (lift > 0.65) {
          drawPixelRect(fx + facing * 4, fy + 4, 2, 2, '#eedb6e');
          drawPixelRect(fx - facing * 3, fy + 6, 2, 2, '#c8de68');
        }
      } else if (shopId === 'spongebob') {
        // 3) 麦当劳汉堡: 双手捧着咬 (BOTH hands gripping sesame burger, lift to mouth, shrinks across stages 0..3!)
        const cyc = isActivelyEating ? ((time + phaseOffset) % 1.75) / 1.75 : 0;
        const lift = isActivelyEating && cyc > 0.22 && cyc < 0.78 ? Math.sin(((cyc - 0.22) / 0.56) * Math.PI) : 0;
        const fx = Math.round(x0 + facing * 4);
        const fy = Math.round((y0 - 34) + (mouthY + 4 - (y0 - 34)) * lift * 0.88);
        const bw = stage === 0 ? 14 : (stage === 1 ? 11 : (stage === 2 ? 8 : 6));
        const ox = Math.round(fx - bw * 0.5);
        drawPixelRect(ox - 1, fy - 6, bw + 2, 11, '#331d12');
        drawPixelRect(ox, fy - 5, bw, 3, '#e89d3c');
        if (bw >= 8) { drawPixelRect(ox + 2, fy - 4, 1, 1, '#fff6d6'); drawPixelRect(ox + bw - 3, fy - 4, 1, 1, '#fff6d6'); }
        drawPixelRect(ox, fy - 2, bw, 2, '#5cc446');
        drawPixelRect(ox, fy,     bw, 1, '#ffd43b');
        drawPixelRect(ox, fy + 1, bw, 2, '#6e3418');
        drawPixelRect(ox, fy + 3, bw, 2, '#e29434');
        // TWO little pixel hands gripping BOTH sides of the burger!
        drawPixelRect(ox - 3, fy - 1, 3, 4, '#331d12');
        drawPixelRect(ox - 2, fy,     2, 2, '#f8d2b4');
        drawPixelRect(ox + bw, fy - 1, 3, 4, '#331d12');
        drawPixelRect(ox + bw, fy,     2, 2, '#f8d2b4');
        if (lift > 0.68) {
          drawPixelRect(fx - 3, fy + 7, 2, 2, '#f0b254');
          drawPixelRect(fx + 4, fy + 6, 2, 2, '#64c24a');
        }
      } else {
        // 4) 蜜雪冰城冰激凌: 舔着吃 (waffle cone + tall Snow King white swirl tilting to mouth, tiers shrink 3 -> 2 -> 1 -> cone tip!)
        const cyc = isActivelyEating ? ((time + phaseOffset) % 1.4) / 1.4 : 0;
        const lick = isActivelyEating && cyc > 0.25 && cyc < 0.78 ? Math.sin(((cyc - 0.25) / 0.53) * Math.PI) : 0;
        const fx = Math.round(handX + (mouthX - handX) * lick * 0.62);
        const fy = Math.round(handY + (mouthY + 6 - handY) * lick * 0.85);
        ctx.save();
        ctx.translate(fx, fy);
        if (lick > 0.1) ctx.rotate(-facing * lick * 0.28);
        drawPixelRect(-4, 0, 8, 9, '#331d12');
        drawPixelRect(-3, 1, 6, 7, '#e6a64c');
        drawPixelRect(-2, 3, 4, 2, '#c8802a');
        if (stage === 0) {
          drawPixelRect(-6, -5, 12, 6, '#331d12');
          drawPixelRect(-5, -4, 10, 4, '#ffffff');
          drawPixelRect(-5, -9, 10, 5, '#331d12');
          drawPixelRect(-4, -8, 8, 4, '#fff8fc');
          drawPixelRect(-3, -12, 6, 4, '#331d12');
          drawPixelRect(-2, -11, 4, 3, '#ffffff');
        } else if (stage === 1) {
          drawPixelRect(-6, -5, 12, 6, '#331d12');
          drawPixelRect(-5, -4, 10, 4, '#ffffff');
          drawPixelRect(-4, -9, 8, 5, '#331d12');
          drawPixelRect(-3, -8, 6, 4, '#fff8fc');
        } else if (stage === 2) {
          drawPixelRect(-5, -5, 10, 6, '#331d12');
          drawPixelRect(-4, -4, 8, 4, '#ffffff');
        } else {
          drawPixelRect(-4, -2, 8, 3, '#331d12');
          drawPixelRect(-3, -1, 6, 2, '#ffffff');
        }
        if (lick > 0.65) {
          drawPixelRect(-facing * 2, -6, 3, 2, '#ff8eb0');
        }
        ctx.restore();
      }
    }

    function drawSnackEatingOverlay() {
      if (currentMap !== 'snack_street' || !snackState.eating.active) return;
      const eat = snackState.eating;
      const shId = eat.shopId;
      const sh = SNACK_SHOPS[shId];

      // Shared side-item on the wooden umbrella table between them while eating!
      if (sh && eat.phase !== 'walking' && eat.stage < 4) {
        const tx = Math.round((actor.x + rui.x) * 0.5);
        const ty = Math.round(sh.tableY + 2);
        if (shId === 'spongebob') {
          drawPixelRect(tx - 6, ty - 6, 12, 10, '#331d12');
          drawPixelRect(tx - 5, ty - 4, 10, 7, '#d6221c');
          drawPixelRect(tx - 4, ty - 9, 2, 5, '#ffda47');
          drawPixelRect(tx - 1, ty - 10, 2, 6, '#ffe570');
          drawPixelRect(tx + 2, ty - 9, 2, 5, '#ffda47');
        } else if (shId === 'hajimi') {
          drawPixelRect(tx - 8, ty - 5, 16, 10, '#2a5926');
          drawPixelRect(tx - 7, ty - 4, 14, 8, '#f8e03b');
          drawPixelRect(tx - 7, ty + 1, 14, 3, '#48a83b');
        } else if (shId === 'beagle') {
          drawPixelRect(tx - 6, ty - 3, 12, 6, '#331d12');
          drawPixelRect(tx - 5, ty - 2, 10, 4, '#f5efe2');
          drawPixelRect(tx - 3, ty - 1, 6, 2, '#d6321c');
        }
      }

      drawSnackPersonEating(actor.x, actor.y, actor.facing, shId, eat.stage, eat.phase, 0);
      drawSnackPersonEating(rui.x, rui.y, rui.facing, shId, eat.stage, eat.phase, 0.72);

      if (eat.phase === 'eating') {
        const em = shId === 'beagle' ? '🍢 呼呼吹凉~' : (shId === 'hajimi' ? '🍡 咬一口~' : (shId === 'spongebob' ? '🍔 啊呜~' : '🍦 舔舔甜筒~'));
        if (Math.sin(time * 2.4) > -0.15) {
          drawDramaBubble(Math.round((actor.x + rui.x) * 0.5), Math.round(Math.min(actor.y, rui.y) - 96), em, 'rgba(255, 250, 236, 0.94)', '#8a5220', '#5a3210', 0.4);
        }
      } else if (eat.phase === 'finished') {
        drawDramaBubble(Math.round((actor.x + rui.x) * 0.5), Math.round(Math.min(actor.y, rui.y) - 98), '💗 好满足～💚', 'rgba(255, 244, 248, 0.97)', '#d94c7a', '#9c2550', 0.6);
      }
    }

    function drawSnackGlow() {
      if (currentMap !== 'snack_street') return;
      if (dayTime === 'night' || dayTime === 'sunset') {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const k = dayTime === 'night' ? 0.96 : 0.48;
        // Street lamps + warm shop counter pools -> 夜晚灯火通明 while keeping shopkeepers crisp!
        NIGHT_LIGHTS.snack_street.forEach(lm => {
          const rad = ctx.createRadialGradient(lm.x, lm.y, 4, lm.x, lm.y, lm.r);
          rad.addColorStop(0, `rgba(255, 236, 162, ${(0.38 * k).toFixed(2)})`);
          rad.addColorStop(0.5, `rgba(255, 204, 114, ${(0.16 * k).toFixed(2)})`);
          rad.addColorStop(1, 'rgba(255, 178, 76, 0)');
          ctx.fillStyle = rad;
          ctx.beginPath(); ctx.arc(lm.x, lm.y, lm.r, 0, Math.PI * 2); ctx.fill();
        });
        // Warm overhead fairy-light bulbs glowing along the top cable (y ~ 72)!
        for (let bx = 104; bx <= 696; bx += 26) {
          const tw = 0.72 + 0.28 * Math.sin(time * 3.5 + bx * 0.15);
          const by = 72 + Math.round(Math.sin(bx * 0.04) * 3);
          const brad = ctx.createRadialGradient(bx, by, 1, bx, by, 16);
          brad.addColorStop(0, `rgba(255, 246, 194, ${(0.92 * k * tw).toFixed(2)})`);
          brad.addColorStop(1, 'rgba(255, 200, 96, 0)');
          ctx.fillStyle = brad;
          ctx.beginPath(); ctx.arc(bx, by, 16, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    function catRestIndex(c) {
      if (c.zone !== currentMap) return -1;
      if (Math.hypot(c.tx - c.x, c.ty - c.y) > 2.5) return -1;
      const list = currentMap === 'interior'
        ? CAT_REST_SPOTS
        : (currentMap === 'farm'
          ? FARM_CAT_REST_SPOTS
          : (currentMap === 'kitchen'
            ? KITCHEN_CAT_REST_SPOTS
            : (currentMap === 'pond'
              ? POND_CAT_REST_SPOTS
              : (currentMap === 'nezha_yard'
                ? NEZHA_CAT_REST_SPOTS
                : (currentMap === 'nezha_home' ? NEZHA_HOME_CAT_REST_SPOTS : BALCONY_CAT_REST_SPOTS)))));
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

    function triggerRuiReaction(type, text, color) {
      rui.reactType = type || 'love';
      rui.reactTimer = 1.65;
      if (text) spawnBurst(rui.x, rui.y - 102, text, color || '#d95b86');
      spawnParticles(rui.x, rui.y - 76, 8, type === 'cheer' ? '#ffe066' : '#ff8eb3', 90, -105, -35, 5, 0.78);
    }

    function computeRuiTarget(st) {
      const act = (st && st.activity) || 'writing';
      if (currentMap === 'interior') {
        if (act === 'sleeping' && !actor.moving && Math.hypot(actor.x - 646, actor.y - 356) < 28) {
          return { x: 663, y: 357, facing: -1, inBed: true };
        }
        if (!actor.moving && !pendingWater) {
          if (act === 'writing' && Math.hypot(actor.x - 204, actor.y - 396) < 24) return { x: 268, y: 404, facing: -1 };
          if (act === 'working' && Math.hypot(actor.x - 256, actor.y - 390) < 24) return { x: 320, y: 400, facing: -1 };
          if (act === 'studying' && Math.hypot(actor.x - 146, actor.y - 410) < 24) return { x: 210, y: 416, facing: -1 };
        }
        const side = actor.x > 460 ? -56 : 56;
        const cl = clampWalkPoint(actor.x + side, Math.min(isPortraitView() ? 608 : 512, actor.y + 8));
        return { x: cl.x, y: cl.y, facing: cl.x > actor.x ? -1 : 1 };
      }
      if (currentMap === 'farm') {
        if (swingState.sitting) return { x: 150, y: 432, facing: 1, pushingSwing: true };
        if (fishing.active) return { x: 602, y: 356, facing: 1, cheeringFish: true };
        const side = actor.x > 520 ? -52 : 52;
        const cl = clampWalkPoint(actor.x + side, actor.y + 6);
        return { x: cl.x, y: cl.y, facing: cl.x > actor.x ? -1 : 1 };
      }
      if (currentMap === 'balcony') {
        if (balconySeat.kind === 'tea') return { x: 432, y: 444, facing: -1, seatedTea: true };
        if (balconySeat.kind === 'chair') return { x: 248, y: 438, facing: -1, besideChair: true };
        if (telescopeGlint > 0 || (!actor.moving && Math.hypot(actor.x - 564, actor.y - 396) < 34)) {
          return { x: 516, y: 404, facing: 1, stargazing: true };
        }
        const side = actor.x > 480 ? -52 : 52;
        const cl = clampWalkPoint(actor.x + side, Math.min(498, actor.y + 6));
        return { x: cl.x, y: cl.y, facing: cl.x > actor.x ? -1 : 1 };
      }
      if (currentMap === 'kitchen') {
        if (kitchenState.phase === 'eating') return { x: 608, y: 446, facing: -1, seatedDining: true };
        if (kitchenState.phase === 'cooking' || kitchenState.phase === 'serving') {
          return { x: 392, y: 368, facing: 1, watchingCook: true };
        }
        const side = actor.x > 460 ? -52 : 52;
        const cl = clampWalkPoint(actor.x + side, Math.min(498, actor.y + 6));
        return { x: cl.x, y: cl.y, facing: cl.x > actor.x ? -1 : 1 };
      }
      if (currentMap === 'pond') {
        if (fishing.active || actor.x >= 232) {
          return { x: 248, y: 424, facing: 1, seatedPondStool: true, cheeringFish: true };
        }
        const cl = clampWalkPoint(actor.x + 48, actor.y + 4);
        return { x: cl.x, y: cl.y, facing: cl.x > actor.x ? -1 : 1 };
      }
      if (currentMap === 'nezha_yard') {
        const side = actor.x > 460 ? -52 : 52;
        const cl = clampWalkPoint(actor.x + side, actor.y + 6);
        return { x: cl.x, y: cl.y, facing: cl.x > actor.x ? -1 : 1 };
      }
      if (currentMap === 'nezha_home') {
        if (nezhaState.sofaSitting) {
          return { x: 564, y: 422, facing: -1, seatedNezhaSofa: true };
        }
        const side = actor.x > 480 ? -52 : 52;
        const cl = clampWalkPoint(actor.x + side, actor.y + 6);
        return { x: cl.x, y: cl.y, facing: cl.x > actor.x ? -1 : 1 };
      }
      if (currentMap === 'snack_street') {
        if (snackState.eating.active) {
          const sh = SNACK_SHOPS[snackState.eating.shopId];
          if (sh) return { x: sh.ruiEatX, y: sh.ruiEatY, facing: -1 };
        }
        const side = actor.x > 520 ? -48 : 48;
        const cl = clampWalkPoint(actor.x + side, actor.y + 4);
        return { x: cl.x, y: cl.y, facing: cl.x > actor.x ? -1 : 1 };
      }
      return { x: actor.x + 54, y: actor.y + 6, facing: -1 };
    }

    function snapRuiBesideActor() {
      const st = callbacks.getState() || {};
      const tgt = computeRuiTarget(st);
      rui.x = tgt.x; rui.y = tgt.y;
      rui.tx = tgt.x; rui.ty = tgt.y;
      rui.facing = tgt.facing;
      rui.moving = false;
      rui.walkPhase = 0;
    }

    function updateRui(dt, st) {
      if (rui.reactTimer > 0) {
        rui.reactTimer = Math.max(0, rui.reactTimer - dt);
        if (rui.reactTimer === 0) rui.reactType = null;
      }
      if (rui.cheerTimer > 0) rui.cheerTimer = Math.max(0, rui.cheerTimer - dt);

      const tgt = computeRuiTarget(st);
      // When integrated into couple furniture (bed / swing / dining / tea / Nezha gaming beanbag), snap cleanly to anchor
      if (tgt.inBed || tgt.pushingSwing || tgt.seatedDining || tgt.seatedTea || tgt.seatedNezhaSofa) {
        rui.x = tgt.x; rui.y = tgt.y;
        rui.tx = tgt.x; rui.ty = tgt.y;
        rui.facing = tgt.facing;
        rui.moving = false;
        return;
      }

      rui.tx = tgt.x;
      rui.ty = tgt.y;
      const rdx = rui.tx - rui.x;
      const rdy = rui.ty - rui.y;
      const rdist = Math.hypot(rdx, rdy);

      if (rdist > 4) {
        // Little energetic trot to catch up whenever Chongbao walks or changes spot
        const spd = (rdist > 64 ? 176 : 148) * dt;
        const step = Math.min(rdist, spd);
        rui.x += (rdx / rdist) * step;
        rui.y += (rdy / rdist) * step;
        if (Math.abs(rdx) > 1.5) rui.facing = rdx > 0 ? 1 : -1;
        rui.moving = true;
        rui.walkPhase += dt * 12;
      } else {
        rui.x = rui.tx; rui.y = rui.ty;
        rui.moving = false;
        rui.facing = tgt.facing;
      }

      // Context-aware sweet companion ambient reactions (lightweight timer, zero per-frame clutter!)
      rui.ambientTimer -= dt;
      if (rui.ambientTimer <= 0 && !rui.moving) {
        if (tgt.cheeringFish && fishing.active) {
          rui.ambientTimer = 3.2;
          const cheerTxt = fishing.phase === 'bite'
            ? '🐟 咬钩啦!'
            : (fishing.phase === 'reeling' ? '💪 稳住张力!' : (fishing.phase === 'charging' ? '🎯 瞄准深水!' : '💚 我陪你等鱼~'));
          spawnBurst(rui.x, rui.y - 96, cheerTxt, '#3b8252');
          rui.cheerTimer = 0.8;
        } else if (tgt.watchingCook && kitchenState.phase === 'cooking') {
          rui.ambientTimer = 2.8;
          const cookTxt = Math.random() < 0.5 ? '😋 好香呀~' : '🧂 给你递调料';
          spawnBurst(rui.x, rui.y - 96, cookTxt, '#c96f28');
        } else if (tgt.stargazing) {
          rui.ambientTimer = 5.5;
          spawnBurst(rui.x, rui.y - 96, dayTime === 'night' ? '✨ 星星真美' : '🦋 看小蝴蝶', '#5a78b5');
        } else if (currentMap === 'interior' && st && (st.activity === 'writing' || st.activity === 'working' || st.activity === 'studying')) {
          rui.ambientTimer = 8.5;
          spawnParticles(rui.x, rui.y - 84, 2, '#ff9ec4', 24, -36, -18, 4, 1.0);
        } else {
          rui.ambientTimer = 7.0;
        }
      }
    }

    function resetBlanketState() {
      blanket.phase = 'idle';
      blanket.pull = 0;
      blanket.timer = 0;
      blanket.prop = null;
      blanket.tuckBounce = 0;
    }

    function setMap(newMap, instantSnap) {
      if (newMap !== 'interior' && newMap !== 'farm' && newMap !== 'balcony' && newMap !== 'kitchen' && newMap !== 'pond' && newMap !== 'nezha_yard' && newMap !== 'nezha_home' && newMap !== 'park' && newMap !== 'snack_street') return;
      const prevMap = currentMap;
      const changed = currentMap !== newMap;
      currentMap = newMap;
      if (changed) {
        particles.length = 0;
        portraitPanX = 0;
        pendingWater = null;
        pendingFarm = null;
        pendingBalcony = null;
        scarecrowWobble = 0;
        telescopeGlint = 0;
        exitSwing(true);
        exitBalconySeat(true);
        exitKitchenDining(true);
        exitNezhaSofa(true);
        exitParkSeat(true);
        cancelHomeCatStandoff();
        if (prevMap === 'park' || newMap !== 'park') {
          resetParkLaoWuCycle(4.2);
          callbacks.stopLaoWuSfx();
        } else if (newMap === 'park') {
          resetParkLaoWuCycle(4.2);
        }
        if (prevMap === 'snack_street' && newMap !== 'snack_street') {
          resetSnackStateOnLeave();
        }
        if (fishing.active && newMap !== 'pond') cancelFishing();
        if (newMap !== 'interior') {
          resetBlanketState();
          actor.reactType = null;
          actor.reactTimer = 0;
        }
      }
      const st = callbacks.getState();
      const actKey = (st && st.activity) || 'writing';
      let spot;
      if (changed && newMap === 'balcony' && prevMap === 'interior') {
        spot = ACT_SPOTS.balcony.from_interior;
      } else if (changed && newMap === 'interior' && prevMap === 'balcony') {
        spot = ACT_SPOTS.interior.from_balcony;
      } else if (changed && newMap === 'farm' && prevMap === 'interior') {
        spot = ACT_SPOTS.farm.from_interior;
      } else if (changed && newMap === 'farm' && prevMap === 'pond') {
        spot = ACT_SPOTS.farm.from_pond;
      } else if (changed && newMap === 'farm' && prevMap === 'nezha_yard') {
        spot = ACT_SPOTS.farm.from_nezha;
      } else if (changed && newMap === 'farm' && prevMap === 'park') {
        spot = ACT_SPOTS.farm.from_park;
      } else if (changed && newMap === 'park' && prevMap === 'snack_street') {
        spot = ACT_SPOTS.park.from_snack;
      } else if (changed && newMap === 'park') {
        spot = ACT_SPOTS.park.from_farm;
      } else if (changed && newMap === 'snack_street') {
        spot = ACT_SPOTS.snack_street.from_park;
      } else if (changed && newMap === 'pond') {
        spot = ACT_SPOTS.pond.from_farm;
      } else if (changed && newMap === 'nezha_yard' && prevMap === 'nezha_home') {
        spot = ACT_SPOTS.nezha_yard.from_home;
      } else if (changed && newMap === 'nezha_yard') {
        spot = ACT_SPOTS.nezha_yard.from_farm;
      } else if (changed && newMap === 'nezha_home') {
        spot = ACT_SPOTS.nezha_home.from_yard;
      } else if (changed && newMap === 'interior' && prevMap === 'farm') {
        spot = ACT_SPOTS.interior.from_farm;
      } else if (changed && newMap === 'kitchen' && prevMap === 'interior') {
        spot = ACT_SPOTS.kitchen.from_interior;
      } else if (changed && newMap === 'interior' && prevMap === 'kitchen') {
        spot = ACT_SPOTS.interior.from_kitchen;
      } else {
        spot = (ACT_SPOTS[currentMap] && ACT_SPOTS[currentMap][actKey]) || ACT_SPOTS[currentMap].writing;
      }
      if (instantSnap || changed) {
        actor.x = spot.x; actor.y = spot.y;
        actor.tx = spot.x; actor.ty = spot.y;
        if (currentMap === 'pond') actor.facing = 1;
        actor.moving = false;
        actor.walkElapsed = 0; actor.stuckTimer = 0;
        snapRuiBesideActor();
      }
      syncCatsForMap(currentMap);
    }

    function otherMapForCat(mapName) {
      const pool = CAT_HOME_ZONES.filter(z => z !== mapName);
      if (weather === 'rainy' || weather === 'snowy') {
        // Prefer warm indoor cottage rooms when raining or snowing
        return (mapName === 'interior') ? 'kitchen' : 'interior';
      }
      // Natural cottage home distribution: interior & farm most popular, balcony & kitchen occasionally
      const weights = pool.map(z => (z === 'interior' || z === 'farm') ? 3 : 1);
      let sum = 0;
      for (let i = 0; i < weights.length; i++) sum += weights[i];
      let r = Math.random() * sum;
      for (let i = 0; i < pool.length; i++) {
        r -= weights[i];
        if (r <= 0) return pool[i];
      }
      return pool[0] || 'interior';
    }

    function pickHomeZoneForCat(catIdx) {
      if (weather === 'rainy' || weather === 'snowy') {
        return catIdx === 2 ? 'kitchen' : 'interior';
      }
      const r = Math.random();
      if (r < 0.44) return 'interior';
      if (r < 0.80) return 'farm';
      if (r < 0.90) return 'balcony';
      return 'kitchen';
    }

    function placeCatInHomeZone(cat, zoneName, idx) {
      const safeZone = CAT_HOME_ZONES.indexOf(zoneName) >= 0 ? zoneName : 'interior';
      cat.zone = safeZone;
      const targetWps = CAT_WAYPOINTS[safeZone] || CAT_WAYPOINTS.interior;
      const wp = targetWps[(idx * 2 + Math.floor(Math.random() * 2)) % targetWps.length];
      cat.x = wp.x; cat.y = wp.y; cat.tx = wp.x; cat.ty = wp.y;
      cat.pause = 2.8 + Math.random() * 4.5;
    }

    function syncCatsForMap(mapName) {
      // v31: Cats live strictly inside cottage home areas (interior/farm/balcony/kitchen).
      // Never force-yank cats to follow Chongbao on room changes or into away maps (nezha_yard / nezha_home / pond)!
      cats.forEach((cat, idx) => {
        if (CAT_HOME_ZONES.indexOf(cat.zone) < 0) {
          placeCatInHomeZone(cat, pickHomeZoneForCat(idx), idx);
        }
      });
    }

    function roamCatsShuffle() {
      cats.forEach((cat, idx) => {
        if (cat.calledTimer > 0) return;
        const nextZone = pickHomeZoneForCat(idx);
        const wps = CAT_WAYPOINTS[nextZone] || CAT_WAYPOINTS.interior;
        const wp = wps[(idx * 2 + Math.floor(Math.random() * 2)) % wps.length];
        const prevZone = cat.zone;
        cat.zone = nextZone;
        cat.tx = wp.x; cat.ty = wp.y;
        if (nextZone !== prevZone) {
          cat.x = wp.x; cat.y = wp.y;
        }
        cat.zoneTimer = 28 + Math.random() * 22;
      });
    }

    function callCatsToActor() {
      // Only summon cats when Chongbao & Rui are inside the cottage home areas!
      if (CAT_HOME_ZONES.indexOf(currentMap) < 0) {
        return { ok: false, away: true, map: currentMap };
      }
      cancelHomeCatStandoff();
      const offsets = [
        { dx: -44, dy: 14 },
        { dx: 48, dy: 18 },
        { dx: 6, dy: 34 }
      ];
      const spawnDoors = {
        interior: { x: 400, y: 506 },
        farm: { x: 300, y: 344 },
        balcony: { x: 278, y: 500 },
        kitchen: { x: 274, y: 492 }
      };
      const entry = spawnDoors[currentMap] || { x: 380, y: 460 };
      cats.forEach((cat, idx) => {
        const off = offsets[idx % offsets.length];
        const dst = clampWalkPoint(actor.x + off.dx, actor.y + off.dy);
        if (cat.zone !== currentMap) {
          cat.zone = currentMap;
          cat.x = entry.x + (idx - 1) * 20;
          cat.y = entry.y + (idx % 2) * 10;
        }
        cat.tx = dst.x;
        cat.ty = dst.y;
        cat.pause = 4.5 + idx * 0.9;
        cat.hop = 1.0;
        cat.calledTimer = 14 + idx * 1.5;
        cat.zoneTimer = 36 + idx * 6;
        spawnBurst(cat.x, cat.y - 46, idx === 2 ? '✨ 跑来啦~' : '🐾 喵呜~', '#3c8052');
      });
      spawnParticles(actor.x, actor.y - 26, 8, '#ff9ec4', 65, -75, -20, 4, 0.75);
      return { ok: true, map: currentMap };
    }

    function deriveDayTimeFromMinutes(mins) {
      const m = ((Number(mins) || 0) % 1440 + 1440) % 1440;
      if (m >= 300 && m < 480) return 'morning';      // 05:00 - 07:59
      if (m >= 480 && m < 1020) return 'day';         // 08:00 - 16:59
      if (m >= 1020 && m < 1170) return 'sunset';     // 17:00 - 19:29
      return 'night';                                 // 19:30 - 04:59
    }

    function setDayTime(dt) {
      if (dt === 'morning' || dt === 'day' || dt === 'sunset' || dt === 'night') {
        dayTime = dt;
        const mapMin = { morning: 6 * 60 + 30, day: 11 * 60 + 30, sunset: 18 * 60 + 10, night: 21 * 60 + 30 };
        if (deriveDayTimeFromMinutes(gameMinutes) !== dt) {
          gameMinutes = mapMin[dt];
        }
      }
    }

    function setSeason(s) {
      if (s !== 'spring' && s !== 'summer' && s !== 'autumn' && s !== 'winter') return;
      if (season === s) return;
      season = s;
      // Rebuild cached procedural outdoor canvases so seasonal foliage & winter snow appear crisply
      nezhaYardStaticCanvas = null;
      nezhaYardStaticMode = '';
      balconyStaticCanvas = null;
      balconyStaticKey = '';
      pondStaticCanvas = null;
      pondStaticMode = '';
    }

    function setGameMinutes(mins) {
      if (!Number.isFinite(Number(mins))) return;
      gameMinutes = ((Number(mins) % 1440) + 1440) % 1440;
      dayTime = deriveDayTimeFromMinutes(gameMinutes);
    }

    function setWeather(w) {
      const allowed = ['sunny', 'cloudy', 'rainy', 'snowy', 'foggy'];
      const next = allowed.indexOf(w) >= 0 ? w : 'sunny';
      if (weather === next) return;
      weather = next;
      // When rain or snow starts while outdoors, nudge cottage yard/balcony cats gently toward dry shelter!
      if (weather === 'rainy' || weather === 'snowy') {
        cats.forEach((c, idx) => {
          if (c.zone === 'farm') {
            const sh = FARM_RAIN_SHELTER_SPOTS[idx % FARM_RAIN_SHELTER_SPOTS.length];
            c.tx = sh.x; c.ty = sh.y; c.pause = 8 + idx * 2;
          } else if (c.zone === 'balcony') {
            c.tx = 258 + idx * 22; c.ty = 496; c.pause = 8;
          }
        });
      }
    }

    function setClockState(st) {
      if (!st || typeof st !== 'object') return;
      if (st.season) setSeason(st.season);
      if (st.minutes !== undefined) setGameMinutes(st.minutes);
      else if (st.dayTime) setDayTime(st.dayTime);
      if (st.weather) setWeather(st.weather);
    }

    function getClockState() {
      return { season, minutes: Math.floor(gameMinutes), dayTime, weather };
    }

    function getCatRoutine(c) {
      if ((weather === 'rainy' || weather === 'snowy') && (c.zone === 'farm' || c.zone === 'balcony')) return 'rain_shelter';
      if (dayTime === 'morning') return 'morning_stretch';
      if (dayTime === 'day') return (weather === 'rainy' || weather === 'snowy') ? 'night_cozy' : 'sunny_roll';
      if (dayTime === 'sunset') return 'evening_play';
      return 'night_cozy';
    }

    function walkToActivity(actKey, instant) {
      const sp = ACT_SPOTS[currentMap] && ACT_SPOTS[currentMap][actKey];
      if (!sp) return;
      pendingWater = null;
      pendingFarm = null;
      pendingBalcony = null;
      if (actKey !== 'swinging') {
        exitSwing(true);
      }
      if (actKey !== 'balcony_chair' && actKey !== 'balcony_tea') {
        exitBalconySeat(true);
      }
      if (actKey !== 'kitchen_eating') {
        exitKitchenDining(true);
      }
      if (actKey !== 'nezha_sofa') {
        exitNezhaSofa(true);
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
        // Keep floor walk targets gently clear of the larger left cat tree base (x=98..178, y=406..490)
        if (cx < 184 && cy > 406 && cy < 494) {
          cx = 188;
        }
        return { x: cx, y: cy };
      }
      if (currentMap === 'balcony') {
        let cx = Math.max(146, Math.min(654, x));
        let cy = Math.max(348, Math.min(516, y));
        // Keep walk target gently outside the center tea table footprint
        if (cx > 362 && cx < 426 && cy > 394 && cy < 448) {
          cy = cy < 421 ? 390 : 454;
        }
        // Keep walk target clear of the sunlit balcony aquarium footprint (x=532..648, y=444..516)
        if (cx > 526 && cx < 650 && cy > 442) {
          if ((cx - 526) < (cy - 442)) cx = 516;
          else cy = 438;
        }
        return { x: cx, y: cy };
      }
      if (currentMap === 'kitchen') {
        let cx = Math.max(118, Math.min(682, x));
        let cy = Math.max(348, Math.min(516, y));
        // Keep walk target gently clear of the dining table footprint (x=496..616, y=392..460)
        if (cx > 494 && cx < 618 && cy > 392 && cy < 462) {
          if (Math.abs(cx - 494) < Math.abs(cy - 462)) cx = 488;
          else cy = cy < 426 ? 386 : 468;
        }
        return { x: cx, y: cy };
      }
      if (currentMap === 'pond') {
        // Walkable L-shape: mossy left bank (x=118..208, y=372..516) + wooden pier (x=190..322, y=394..444)
        let cx = Math.max(118, Math.min(322, x));
        let cy = Math.max(372, Math.min(516, y));
        if (cx > 206) {
          cy = Math.max(396, Math.min(442, cy));
        }
        return { x: cx, y: cy };
      }
      if (currentMap === 'nezha_yard') {
        // Bluestone ancient courtyard avoiding left lotus/koi pond (x<302, y<444) and right maple curb
        let cx = Math.max(118, Math.min(654, x));
        let cy = Math.max(296, Math.min(542, y));
        if (cx < 306 && cy < 448) {
          if ((306 - cx) < (448 - cy)) cx = 310;
          else cy = 452;
        }
        return { x: cx, y: cy };
      }
      if (currentMap === 'nezha_home') {
        // Warm modern wood floor & round rug clearing Nezha & Wuxian beanbags and snack table
        let cx = Math.max(118, Math.min(676, x));
        let cy = Math.max(308, Math.min(532, y));
        if (cx > 218 && cx < 466 && cy > 336 && cy < 428) {
          cy = cy < 378 ? 332 : 434;
        }
        return { x: cx, y: cy };
      }
      if (currentMap === 'park') {
        let cx = Math.max(96, Math.min(704, x));
        let cy = Math.max(76, Math.min(542, y));
        // Avoid walking straight through the central stone fountain basin (400, 286)
        const fdx = cx - 400, fdy = cy - 286;
        const fd = Math.hypot(fdx, fdy);
        if (fd < 56) {
          const ang = Math.atan2(fdy || 1, fdx || 0);
          cx = 400 + Math.cos(ang) * 58;
          cy = 286 + Math.sin(ang) * 58;
        }
        // Avoid walking into the upper-left park lake water (keep viewing deck x>=248, y>=178 walkable!)
        if (cx < 248 && cy > 116 && cy < 236) {
          if ((248 - cx) < (236 - cy)) cx = 252;
          else cy = 240;
        }
        return { x: cx, y: cy };
      }
      if (currentMap === 'snack_street') {
        // South road corridor between the vacant booths (x=358..442, y=390..542)
        if (y > 394 && x >= 344 && x <= 456) {
          return { x: Math.max(362, Math.min(438, x)), y: Math.max(394, Math.min(540, y)) };
        }
        // Wide cobblestone pedestrian promenade + shopfront apron (x=96..704, y=242..394)
        return { x: Math.max(96, Math.min(704, x)), y: Math.max(242, Math.min(394, y)) };
      }
      // Farm: allow normal yard + upper-right town road corridor (x=636..712, y=160..366)
      if (x >= 624 && y < 366) {
        return { x: Math.max(638, Math.min(710, x)), y: Math.max(166, Math.min(366, y)) };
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
      rui.reactType = null;
      rui.reactTimer = 0;
      if (currentMap === 'interior' && actor.x > 552 && actor.y < 442) {
        actor.x = 548;
        actor.y = 398;
        rui.x = 524;
        rui.y = 434;
        rui.tx = 524;
        rui.ty = 434;
        rui.facing = 1;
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
      const isFarmLedge = currentMap === 'farm' && actor.y < 290;
      const actorH = currentMap === 'interior' ? 118 : (currentMap === 'kitchen' ? 114 : (currentMap === 'balcony' ? 112 : (isFarmLedge ? 74 : 98)));
      const actorW = actorH * 0.68;
      if (tight) {
        return { x: actor.x - 28, y: actor.y - 96, w: 56, h: 104 };
      }
      const hw = actorW * 0.72;
      return { x: actor.x - hw, y: actor.y - actorH - 10, w: hw * 2, h: actorH + 22 };
    }

    function getRuiRect(tight) {
      const isFarmLedge = currentMap === 'farm' && rui.y < 290;
      const h = currentMap === 'interior' ? 113 : (currentMap === 'kitchen' ? 109 : (currentMap === 'balcony' ? 107 : (isFarmLedge ? 71 : 94)));
      const w = h * 0.64;
      if (tight) return { x: rui.x - 24, y: rui.y - 90, w: 48, h: 98 };
      const hw = w * 0.68;
      return { x: rui.x - hw, y: rui.y - h - 6, w: hw * 2, h: h + 18 };
    }

    function getCatRect(c, tight) {
      if (tight) return { x: c.x - 20, y: c.y - 44, w: 40, h: 48 };
      return { x: c.x - 34, y: c.y - 62, w: 68, h: 76 };
    }

    // Two-stage hotspot resolver: exact hit first, then magnetic snap to nearest hotspot within mobile touch radius
    function resolveTapTarget(pt, isSleepingInBed) {
      const isOnSwing = (currentMap === 'farm' && swingState.sitting);
      const isOnBalconyChair = (currentMap === 'balcony' && balconySeat.kind === 'chair');
      const isOnBalconyTea = (currentMap === 'balcony' && balconySeat.kind === 'tea');
      const isEatingInKitchen = (currentMap === 'kitchen' && kitchenState.phase === 'eating');
      const isOnNezhaSofa = (currentMap === 'nezha_home' && nezhaState.sofaSitting);
      const isOnParkSeat = (currentMap === 'park' && !!parkState.seat);
      const isSeated = isSleepingInBed || isOnSwing || isOnBalconyChair || isOnBalconyTea || isEatingInKitchen || isOnNezhaSofa || isOnParkSeat;

      // Stage 1: Exact hits (strict priority)
      if (isSleepingInBed && hitRect(pt, HOTSPOTS.interiorBed)) {
        return { kind: 'bed_lift', rx: pt.mapX, ry: pt.mapY };
      }
      if (isOnSwing && hitRect(pt, HOTSPOTS.farmSwing)) {
        return { kind: 'farm_swing', rx: 196, ry: 404 };
      }
      if (isOnBalconyChair && hitRect(pt, HOTSPOTS.balconyChair)) {
        return { kind: 'balcony_chair', rx: 192, ry: 404 };
      }
      if (isOnBalconyTea && hitRect(pt, HOTSPOTS.balconyTea)) {
        return { kind: 'balcony_tea', rx: 394, ry: 424 };
      }
      if (isEatingInKitchen && hitRect(pt, HOTSPOTS.kitchenTable)) {
        return { kind: 'kitchen_table', rx: 556, ry: 426 };
      }
      if (isOnNezhaSofa && hitRect(pt, HOTSPOTS.nezhaHomeGuestSofa)) {
        return { kind: 'nezha_sofa', rx: 544, ry: 404 };
      }
      if (currentMap === 'interior' && (hitRect(pt, HOTSPOTS.interiorLamp) || hitRect(pt, HOTSPOTS.interiorWinLamp))) {
        return { kind: 'decor', id: 'lamp', rx: pt.mapX, ry: pt.mapY };
      }
      if (currentMap === 'balcony' && pt.mapY <= 314) {
        for (let i = 0; i < BALCONY_BOX_IDS.length; i++) {
          const id = BALCONY_BOX_IDS[i];
          if (hitRect(pt, HOTSPOTS[BALCONY_BOX_HOTSPOT_KEY[id]])) {
            const c = BALCONY_BOX_CENTER[id];
            return { kind: 'balcony_box', id, rx: c.x, ry: c.y };
          }
        }
        if (hitRect(pt, HOTSPOTS.balconyLights)) {
          return { kind: 'balcony_lamp', rx: pt.mapX, ry: 274 };
        }
      }
      if (currentMap === 'snack_street' && pt.mapY <= 232) {
        const sHit = hitSnackDecor(pt);
        if (sHit && sHit.kind === 'snack_shop') return sHit;
      }

      const overDecor = (currentMap === 'interior' && hitDecor(pt))
        || (currentMap === 'farm' && (hitFarmDecor(pt) || hitRect(pt, HOTSPOTS.farmPortal) || hitRect(pt, HOTSPOTS.farmParkExit)))
        || (currentMap === 'balcony' && hitBalconyDecor(pt))
        || (currentMap === 'kitchen' && hitKitchenDecor(pt))
        || ((currentMap === 'nezha_yard' || currentMap === 'nezha_home') && hitNezhaDecor(pt))
        || (currentMap === 'park' && hitParkDecor(pt))
        || (currentMap === 'snack_street' && hitSnackDecor(pt));
      if (hitRect(pt, getActorRect(!!overDecor))) {
        if (isSleepingInBed) return { kind: 'bed_lift', rx: actor.x, ry: actor.y - 44 };
        if (isOnSwing) return { kind: 'farm_swing', rx: 196, ry: 404 };
        if (isOnBalconyChair) return { kind: 'balcony_chair', rx: 192, ry: 404 };
        if (isOnBalconyTea) return { kind: 'balcony_tea', rx: 394, ry: 424 };
        if (isEatingInKitchen) return { kind: 'kitchen_table', rx: 556, ry: 426 };
        if (isOnNezhaSofa) return { kind: 'nezha_sofa', rx: 544, ry: 404 };
        return { kind: 'actor', rx: actor.x, ry: actor.y - 44 };
      }
      if (!isSleepingInBed && hitRect(pt, getRuiRect(!!overDecor))) {
        return { kind: 'rui', rx: rui.x, ry: rui.y - 44 };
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
          const dc = DECOR_CENTER[did] || (did === 'curtains' ? { x: 201, y: 146 } : (did === 'frame' ? { x: 396, y: 132 } : { x: pt.mapX, y: pt.mapY }));
          return { kind: 'decor', id: did, rx: dc.x, ry: dc.y };
        }
        const doorRect = isPortraitView() ? { x: 185, y: 634, w: 108, h: 78 } : HOTSPOTS.interiorDoor;
        if (hitRect(pt, doorRect)) {
          const c = rectCenter(doorRect);
          return { kind: 'door', target: 'balcony', rx: c.x, ry: c.y };
        }
        const kitchenDoorRect = isPortraitView() ? { x: 346, y: 634, w: 108, h: 78 } : HOTSPOTS.interiorKitchenDoor;
        if (hitRect(pt, kitchenDoorRect)) {
          const c = rectCenter(kitchenDoorRect);
          return { kind: 'door', target: 'kitchen', rx: c.x, ry: c.y };
        }
        const yardDoorRect = isPortraitView() ? { x: 507, y: 634, w: 108, h: 78 } : HOTSPOTS.interiorYardDoor;
        if (hitRect(pt, yardDoorRect)) {
          const c = rectCenter(yardDoorRect);
          return { kind: 'door', target: 'farm', rx: c.x, ry: c.y };
        }
        if (hitRect(pt, HOTSPOTS.interiorBed)) {
          return { kind: 'bed', rx: pt.mapX, ry: pt.mapY };
        }
      } else if (currentMap === 'farm') {
        if (hitRect(pt, HOTSPOTS.farmParkExit)) {
          return { kind: 'door', target: 'park', rx: 676, ry: 118 };
        }
        if (hitRect(pt, HOTSPOTS.farmPortal)) {
          return { kind: 'portal', target: 'nezha_yard', rx: 216, ry: 540 };
        }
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
      } else if (currentMap === 'balcony') {
        const bhit = hitBalconyDecor(pt);
        if (bhit) return bhit;
        if (hitRect(pt, HOTSPOTS.balconyDoor)) {
          const c = rectCenter(HOTSPOTS.balconyDoor);
          return { kind: 'door', target: 'interior', rx: c.x, ry: c.y };
        }
      } else if (currentMap === 'kitchen') {
        const khit = hitKitchenDecor(pt);
        if (khit) return khit;
        if (hitRect(pt, HOTSPOTS.kitchenDoor)) {
          const c = rectCenter(HOTSPOTS.kitchenDoor);
          return { kind: 'door', target: 'interior', rx: c.x, ry: c.y };
        }
      } else if (currentMap === 'pond') {
        if (hitRect(pt, HOTSPOTS.pondExit)) {
          const c = rectCenter(HOTSPOTS.pondExit);
          return { kind: 'door', target: 'farm', rx: c.x, ry: c.y };
        }
      } else if (currentMap === 'nezha_yard' || currentMap === 'nezha_home') {
        const nhit = hitNezhaDecor(pt);
        if (nhit) return nhit;
      } else if (currentMap === 'park') {
        const phit = hitParkDecor(pt);
        if (phit) return phit;
      }

      // Stage 2: Magnetic near-hit (generous mobile touch padding; pick strictly nearest target!)
      // Note: seated furniture has NO outward snap so tapping nearby floor never traps the user.
      const candidates = [];
      const addCand = (dist, maxPad, prio, payload) => {
        if (dist <= maxPad) candidates.push({ dist, prio, payload });
      };

      if (!isSeated) {
        addCand(distToRect(pt, getActorRect(false)), 16, 2, { kind: 'actor', rx: actor.x, ry: actor.y - 44 });
        addCand(distToRect(pt, getRuiRect(false)), 14, 3, { kind: 'rui', rx: rui.x, ry: rui.y - 44 });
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
        if (pt.mapY <= 116) {
          const wlc = rectCenter(HOTSPOTS.interiorWinLamp);
          addCand(distToRect(pt, HOTSPOTS.interiorWinLamp), 18, 1, { kind: 'decor', id: 'lamp', rx: wlc.x, ry: wlc.y });
        }
        if (pt.mapY >= 106 && pt.mapY <= 186) {
          const cc = rectCenter(HOTSPOTS.interiorCurtains);
          addCand(distToRect(pt, HOTSPOTS.interiorCurtains), 14, 1, { kind: 'decor', id: 'curtains', rx: cc.x, ry: cc.y });
        }
        if (pt.mapY <= 162) {
          const fc = rectCenter(HOTSPOTS.interiorFrame);
          addCand(distToRect(pt, HOTSPOTS.interiorFrame), 14, 1, { kind: 'decor', id: 'frame', rx: fc.x, ry: fc.y });
        }
        DECOR_IDS.forEach(id => {
          const r = HOTSPOTS[DECOR_HOTSPOT_KEY[id]];
          const pad = id === 'terrarium' ? 26 : 22;
          const dc = DECOR_CENTER[id] || rectCenter(r);
          addCand(distToRect(pt, r), pad, 1, { kind: 'decor', id, rx: dc.x, ry: dc.y });
        });
        const doorRect = isPortraitView() ? { x: 185, y: 634, w: 108, h: 78 } : HOTSPOTS.interiorDoor;
        const kitchenDoorRect = isPortraitView() ? { x: 346, y: 634, w: 108, h: 78 } : HOTSPOTS.interiorKitchenDoor;
        const yardDoorRect = isPortraitView() ? { x: 507, y: 634, w: 108, h: 78 } : HOTSPOTS.interiorYardDoor;
        if (pt.mapY >= (isPortraitView() ? 610 : 504)) {
          const dc = rectCenter(doorRect);
          addCand(distToRect(pt, doorRect), 18, 3, { kind: 'door', target: 'balcony', rx: dc.x, ry: dc.y });
          const kdc = rectCenter(kitchenDoorRect);
          addCand(distToRect(pt, kitchenDoorRect), 18, 3, { kind: 'door', target: 'kitchen', rx: kdc.x, ry: kdc.y });
          const ydc = rectCenter(yardDoorRect);
          addCand(distToRect(pt, yardDoorRect), 18, 3, { kind: 'door', target: 'farm', rx: ydc.x, ry: ydc.y });
        }
      } else if (currentMap === 'farm') {
        if (pt.mapX >= 612 && pt.mapY <= 190) {
          addCand(distToRect(pt, HOTSPOTS.farmParkExit), 18, 2, { kind: 'door', target: 'park', rx: 676, ry: 118 });
        }
        if (pt.mapX <= 290 && pt.mapY >= 474) {
          addCand(distToRect(pt, HOTSPOTS.farmPortal), 16, 2, { kind: 'portal', target: 'nezha_yard', rx: 216, ry: 540 });
        }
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
      } else if (currentMap === 'balcony') {
        if (!isOnBalconyChair) {
          addCand(distToRect(pt, HOTSPOTS.balconyChair), 14, 2, { kind: 'balcony_chair', rx: 192, ry: 404 });
        }
        if (!isOnBalconyTea) {
          addCand(distToRect(pt, HOTSPOTS.balconyTea), 14, 2, { kind: 'balcony_tea', rx: 394, ry: 424 });
        }
        addCand(distToRect(pt, HOTSPOTS.balconyTelescope), 18, 2, { kind: 'balcony_telescope', rx: 592, ry: 362 });
        addCand(distToRect(pt, HOTSPOTS.balconyAquarium), 18, 2, { kind: 'balcony_aquarium', rx: 589, ry: 478 });
        BALCONY_BOX_IDS.forEach(id => {
          const r = HOTSPOTS[BALCONY_BOX_HOTSPOT_KEY[id]];
          const bc = BALCONY_BOX_CENTER[id];
          addCand(distToRect(pt, r), 18, 1, { kind: 'balcony_box', id, rx: bc.x, ry: bc.y });
        });
        if (pt.mapY <= 316) {
          addCand(distToRect(pt, HOTSPOTS.balconyLights), 16, 2, { kind: 'balcony_lamp', rx: Math.max(120, Math.min(680, pt.mapX)), ry: 274 });
        }
        // Strict bottom-only snap for balconyDoor so tapping deck floor/decor NEVER teleports downstairs!
        if (pt.mapY >= 514) {
          const bdc = rectCenter(HOTSPOTS.balconyDoor);
          addCand(distToRect(pt, HOTSPOTS.balconyDoor), 14, 3, { kind: 'door', target: 'interior', rx: bdc.x, ry: bdc.y });
        }
      } else if (currentMap === 'kitchen') {
        addCand(distToRect(pt, HOTSPOTS.kitchenStove), 20, 1, { kind: 'kitchen_stove', rx: 472, ry: 274 });
        if (!isEatingInKitchen) {
          addCand(distToRect(pt, HOTSPOTS.kitchenTable), 14, 2, { kind: 'kitchen_table', rx: 556, ry: 426 });
        }
        if (pt.mapY >= 514) {
          const kdc = rectCenter(HOTSPOTS.kitchenDoor);
          addCand(distToRect(pt, HOTSPOTS.kitchenDoor), 16, 3, { kind: 'door', target: 'interior', rx: kdc.x, ry: kdc.y });
        }
      } else if (currentMap === 'pond') {
        // Strict signpost-only snap so walking on pier/bank NEVER accidentally leaves pond!
        if (pt.mapX <= 206 && pt.mapY >= 446) {
          const pdc = rectCenter(HOTSPOTS.pondExit);
          addCand(distToRect(pt, HOTSPOTS.pondExit), 14, 3, { kind: 'door', target: 'farm', rx: pdc.x, ry: pdc.y });
        }
      } else if (currentMap === 'nezha_yard') {
        addCand(distToRect(pt, getLuyeRect()), 20, 1, { kind: 'nezha_luye', rx: Math.round(luyeAI.x), ry: Math.round(luyeAI.y - 48) });
        addCand(distToRect(pt, getXiaoheiRect()), 22, 1, { kind: 'nezha_xiaohei', rx: Math.round(xiaoheiAI.x), ry: Math.round(xiaoheiAI.y - 44) });
        addCand(distToRect(pt, HOTSPOTS.nezhaTrainingPost), 16, 2, { kind: 'nezha_extra', id: 'training', rx: 668, ry: 404 });
        addCand(distToRect(pt, HOTSPOTS.nezhaKoiPond), 14, 2, { kind: 'nezha_extra', id: 'koi_pond', rx: 204, ry: 368 });
        // Strict localized snap for house door & return portal so walking on bluestone floor NEVER teleports!
        if (pt.mapY <= 278) {
          addCand(distToRect(pt, HOTSPOTS.nezhaYardDoor), 16, 2, { kind: 'door', target: 'nezha_home', rx: 360, ry: 228 });
        }
        if (pt.mapX <= 246 && pt.mapY >= 474) {
          addCand(distToRect(pt, HOTSPOTS.nezhaYardPortal), 14, 3, { kind: 'portal', target: 'farm', rx: 162, ry: 520 });
        }
      } else if (currentMap === 'nezha_home') {
        addCand(distToRect(pt, HOTSPOTS.nezhaHomeNezha), 18, 1, { kind: 'nezha_nezha', rx: 274, ry: 356 });
        addCand(distToRect(pt, HOTSPOTS.nezhaHomeWuxian), 18, 1, { kind: 'nezha_wuxian', rx: 408, ry: 356 });
        if (!isOnNezhaSofa) {
          addCand(distToRect(pt, HOTSPOTS.nezhaHomeGuestSofa), 14, 2, { kind: 'nezha_sofa', rx: 544, ry: 404 });
        }
        addCand(distToRect(pt, HOTSPOTS.nezhaHomeFridge), 18, 1, { kind: 'nezha_fridge', rx: 664, ry: 196 });
        addCand(distToRect(pt, HOTSPOTS.nezhaHomeLightSwitch), 18, 1, { kind: 'nezha_lights', rx: 676, ry: 296 });
        if (pt.mapY <= 244) {
          addCand(distToRect(pt, HOTSPOTS.nezhaHomeCurtains), 16, 2, { kind: 'nezha_curtains', rx: 402, ry: 164 });
          addCand(distToRect(pt, HOTSPOTS.nezhaHomeTV), 16, 2, { kind: 'nezha_extra', id: 'tv', rx: 186, ry: 174 });
          addCand(distToRect(pt, HOTSPOTS.nezhaHomeShelf), 16, 2, { kind: 'nezha_extra', id: 'shelf', rx: 572, ry: 174 });
        }
        if (pt.mapX <= 232 && pt.mapY >= 480) {
          addCand(distToRect(pt, HOTSPOTS.nezhaHomeDoor), 14, 3, { kind: 'door', target: 'nezha_yard', rx: 152, ry: 526 });
        }
      } else if (currentMap === 'park') {
        parkCats.forEach(c => {
          addCand(distToRect(pt, getParkCatRect(c)), 18, 1, { kind: 'park_cat', catId: c.id, rx: Math.round(c.x), ry: Math.round(c.y - 22) });
        });
        if (parkState.seat !== 'laowu') addCand(distToRect(pt, HOTSPOTS.parkLaoWuBench), 14, 2, { kind: 'park_laowu', via: 'bench', rx: 600, ry: 394 });
        if (parkState.seat !== 'bench') addCand(distToRect(pt, HOTSPOTS.parkBench), 14, 2, { kind: 'park_bench', rx: 356, ry: 374 });
        if (parkState.seat !== 'picnic') addCand(distToRect(pt, HOTSPOTS.parkPicnic), 14, 2, { kind: 'park_picnic', rx: 196, ry: 394 });
        if (parkState.seat !== 'swing') addCand(distToRect(pt, HOTSPOTS.parkSwing), 14, 2, { kind: 'park_swing', rx: 546, ry: 136 });
        addCand(distToRect(pt, HOTSPOTS.parkFitness), 14, 2, { kind: 'park_fitness', rx: 600, ry: 226 });
        addCand(distToRect(pt, HOTSPOTS.parkLake), 14, 2, { kind: 'park_lake', rx: 228, ry: 184 });
        if (pt.mapY >= 512) {
          addCand(distToRect(pt, HOTSPOTS.parkExitHome), 16, 3, { kind: 'door', target: 'farm', rx: 400, ry: 560 });
        }
        if (pt.mapY <= 82) {
          addCand(distToRect(pt, HOTSPOTS.parkRoadNorth), 14, 3, { kind: 'park_road', dir: 'north', rx: 400, ry: 42 });
        }
        if (pt.mapX <= 176) {
          addCand(distToRect(pt, HOTSPOTS.parkRoadWest), 16, 3, { kind: 'door', target: 'snack_street', rx: 132, ry: 294 });
        }
        if (pt.mapX >= 624) {
          addCand(distToRect(pt, HOTSPOTS.parkRoadEast), 14, 3, { kind: 'park_road', dir: 'east', rx: 668, ry: 294 });
        }
      } else if (currentMap === 'snack_street') {
        addCand(distToRect(pt, HOTSPOTS.snackShopBeagle), 14, 1, { kind: 'snack_shop', id: 'beagle', rx: 160, ry: 184 });
        addCand(distToRect(pt, HOTSPOTS.snackShopHajimi), 14, 1, { kind: 'snack_shop', id: 'hajimi', rx: 320, ry: 184 });
        addCand(distToRect(pt, HOTSPOTS.snackShopSpongeBob), 14, 1, { kind: 'snack_shop', id: 'spongebob', rx: 480, ry: 184 });
        addCand(distToRect(pt, HOTSPOTS.snackShopPatrick), 14, 1, { kind: 'snack_shop', id: 'patrick', rx: 640, ry: 184 });
        SNACK_VACANTS.forEach(vb => {
          addCand(distToRect(pt, vb.rect), 12, 2, { kind: 'snack_vacant', id: vb.id, rx: vb.x, ry: vb.y });
        });
        if (pt.mapX >= 628) {
          addCand(distToRect(pt, HOTSPOTS.snackExitPark), 16, 3, { kind: 'door', target: 'park', rx: 674, ry: 306 });
        }
        if (pt.mapX <= 172) {
          addCand(distToRect(pt, HOTSPOTS.snackRoadWest), 14, 3, { kind: 'snack_road', dir: 'west', rx: 126, ry: 306 });
        }
        if (pt.mapY >= 512) {
          addCand(distToRect(pt, HOTSPOTS.snackRoadSouth), 14, 3, { kind: 'snack_road', dir: 'south', rx: 400, ry: 566 });
        }
      }

      if (candidates.length > 0) {
        candidates.sort((a, b) => (a.dist - b.dist) || (a.prio - b.prio));
        return candidates[0].payload;
      }
      return null;
    }

    let dragState = null;

    function handleTapAt(pt) {
      if (fadeState.phase === 'out') return;
      const st = callbacks.getState() || {};
      const isSleepingState = (st.activity === 'sleeping');
      const isSleepingInBed = (currentMap === 'interior' && isSleepingState && !actor.moving && Math.hypot(actor.x - 646, actor.y - 356) < 28);

      const hit = resolveTapTarget(pt, isSleepingInBed);
      if (hit) {
        spawnTapRipple(hit.rx, hit.ry, hit.kind === 'portal' ? '#70ffd2' : '#ffe27a');
        if (hit.kind === 'bed_lift') {
          callbacks.onLiftBlanket();
          return;
        }
        if (hit.kind === 'actor') {
          if (isSleepingState) exitBedIfSleeping(true, true);
          exitSwing(true);
          exitBalconySeat(true);
          exitKitchenDining(true);
          exitNezhaSofa(true);
          exitParkSeat(true);
          callbacks.onPokeChongbao();
          return;
        }
        if (hit.kind === 'rui') {
          const isOut = (currentMap === 'farm' || currentMap === 'balcony' || currentMap === 'pond' || currentMap === 'nezha_yard' || currentMap === 'park');
          const ruiTxt = isOut && weather === 'rainy' ? '☂️ 贴贴~' : (isOut && weather === 'snowy' ? '❄️ 贴贴~' : '💗 贴贴~');
          triggerRuiReaction('love', ruiTxt, '#d95b86');
          callbacks.onTapRui({ map: currentMap, activity: st.activity, fishing: fishing.active, cooking: kitchenState.phase, parkSeat: parkState.seat, weather, dayTime, season });
          return;
        }
        if (hit.kind === 'cat') {
          const c = hit.cat;
          c.hop = 1.0;
          const routine = getCatRoutine(c);
          const popTxt = routine === 'rain_shelter'
            ? (weather === 'snowy' ? '❄️ 躲雪中~' : '☂️ 躲雨中~')
            : (routine === 'morning_stretch' ? '🐾 伸懒腰~' : (routine === 'sunny_roll' ? '☀️ 晒暖暖~' : (c.id === 'xiaoman' ? '✨ 喵～' : '💚 呼噜~')));
          spawnBurst(c.x, c.y - 54, popTxt, '#3c8052');
          callbacks.onTapCat(c.id, { routine, map: currentMap, dayTime, weather, season });
          return;
        }
        if (hit.kind === 'decor') {
          if (hit.id !== 'lamp' && hit.id !== 'curtains' && hit.id !== 'frame') exitBedIfSleeping(isSleepingState, true);
          onDecorTap(hit.id);
          return;
        }
        if (hit.kind === 'farm_swing' || hit.kind === 'farm_scarecrow' || hit.kind === 'farm_bed' || hit.kind === 'farm_lamp') {
          onFarmDecorTap(hit);
          return;
        }
        if (hit.kind === 'balcony_chair' || hit.kind === 'balcony_tea' || hit.kind === 'balcony_box' || hit.kind === 'balcony_lamp' || hit.kind === 'balcony_telescope' || hit.kind === 'balcony_aquarium') {
          onBalconyDecorTap(hit);
          return;
        }
        if (hit.kind === 'kitchen_stove' || hit.kind === 'kitchen_table') {
          onKitchenDecorTap(hit);
          return;
        }
        if (hit.kind === 'portal') {
          exitBedIfSleeping(isSleepingState, true);
          exitSwing(true);
          exitBalconySeat(true);
          exitKitchenDining(true);
          exitNezhaSofa(true);
          const targetMap = hit.target;
          spawnParticles(hit.rx, hit.ry, 18, '#78ffd8', 110, -135, -35, 5, 0.75);
          callbacks.playSfx('portal');
          startDoorFade(() => callbacks.onTapPortal(targetMap), 'portal');
          return;
        }
        if (hit.kind === 'nezha_luye') {
          nezhaState.npcBounce.luye = 1.0;
          luyeAI.tx = luyeAI.x; luyeAI.ty = luyeAI.y;
          luyeAI.timer = Math.max(luyeAI.timer, 5.0);
          luyeAI.facing = (actor.x >= luyeAI.x) ? 1 : -1;
          spawnBurst(Math.round(luyeAI.x), Math.round(luyeAI.y - 116), '🌿 鹿野', '#3a7a62');
          callbacks.playSfx('water_drop');
          callbacks.onTapLuye({ form: nezhaState.xiaoheiForm, dayTime, weather, season, activity: luyeAI.activity });
          return;
        }
        if (hit.kind === 'nezha_xiaohei') {
          petXiaohei();
          return;
        }
        if (hit.kind === 'nezha_nezha') {
          nezhaState.npcBounce.nezha = 1.0;
          spawnBurst(274, 294, '🎮 哪吒', '#c23a2c');
          callbacks.playSfx('water_drop');
          callbacks.onTapNezha({ lightMode: nezhaState.lightMode, sofaSitting: nezhaState.sofaSitting });
          return;
        }
        if (hit.kind === 'nezha_wuxian') {
          nezhaState.npcBounce.wuxian = 1.0;
          spawnBurst(408, 286, '🍵 无限', '#3a6e66');
          callbacks.playSfx('water_drop');
          callbacks.onTapWuxian({ lightMode: nezhaState.lightMode, sofaSitting: nezhaState.sofaSitting });
          return;
        }
        if (hit.kind === 'nezha_sofa') {
          sitNezhaSofa();
          return;
        }
        if (hit.kind === 'nezha_fridge') {
          exitNezhaSofa(true);
          openNezhaFridge();
          return;
        }
        if (hit.kind === 'nezha_lights') {
          cycleNezhaLights();
          return;
        }
        if (hit.kind === 'nezha_curtains') {
          toggleNezhaCurtains();
          return;
        }
        if (hit.kind === 'nezha_extra') {
          if (hit.id === 'training') {
            nezhaState.trainingWobble = 1.0;
            spawnBurst(668, 344, '🥋 咚咚!', '#8a5528');
            callbacks.playSfx('step');
          } else if (hit.id === 'koi_pond') {
            spawnSplash(204, 372, '#8de4ff', 8);
            callbacks.playSfx('water_drop');
          } else if (hit.id === 'tv') {
            spawnBurst(186, 128, '🎮 LVL 3-1!', '#2fa86e');
            callbacks.playSfx('lamp');
          } else if (hit.id === 'shelf') {
            spawnBurst(572, 132, '✨ 稀有手办', '#c48624');
            callbacks.playSfx('water_drop');
          }
          callbacks.onTapNezhaExtra(hit.id);
          return;
        }
        if (hit.kind === 'park_cat' || hit.kind === 'park_road' || hit.kind === 'park_bench' || hit.kind === 'park_picnic' || hit.kind === 'park_swing' || hit.kind === 'park_fitness' || hit.kind === 'park_laowu' || hit.kind === 'park_lake') {
          onParkDecorTap(hit);
          return;
        }
        if (hit.kind === 'snack_shop' || hit.kind === 'snack_vacant' || hit.kind === 'snack_road') {
          onSnackDecorTap(hit);
          return;
        }
        if (hit.kind === 'door') {
          exitBedIfSleeping(isSleepingState, true);
          exitSwing(true);
          exitBalconySeat(true);
          exitKitchenDining(true);
          exitNezhaSofa(true);
          exitParkSeat(true);
          const targetMap = hit.target;
          startDoorFade(() => callbacks.onTapDoor(targetMap));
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
          startDoorFade(() => callbacks.onTapWell());
          return;
        }
      }

      // Tap-to-walk on floor / yard / balcony / kitchen / pond pier / Nezha home / park: cleanly leave seats; NEVER teleports!
      if (fishing.active && (fishing.phase === 'caught' || fishing.phase === 'escaped')) {
        cancelFishing();
      }
      if (isSleepingState) {
        exitBedIfSleeping(true, false);
      } else if (swingState.sitting) {
        exitSwing(false);
      } else if (balconySeat.kind) {
        exitBalconySeat(false);
      } else if (kitchenState.phase !== 'idle') {
        exitKitchenDining(false);
      } else if (nezhaState.sofaSitting) {
        exitNezhaSofa(false);
      } else if (parkState.seat || parkState.pending) {
        exitParkSeat(false);
      } else if (snackState.eating.active || snackState.pending) {
        cancelSnackEating();
        snackState.pending = null;
      } else if (st.activity && st.activity !== 'daydream') {
        actor.reactType = null;
        actor.reactTimer = 0;
        callbacks.onLeaveActivity();
      }
      pendingWater = null;
      pendingFarm = null;
      pendingBalcony = null;
      const cl = clampWalkPoint(pt.mapX, pt.mapY);
      startWalkTo(cl.x, cl.y);
      actor.tapRing = { x: cl.x, y: cl.y, life: 0.55 };
      spawnTapRipple(cl.x, cl.y, '#8eeb80');
      callbacks.playSfx('step');
    }

    function handlePointerDown(ev) {
      if (ev.isPrimary === false) return;
      if (fishing.active && (fishing.phase === 'charging' || fishing.phase === 'timing' || fishing.phase === 'waiting' || fishing.phase === 'bite' || fishing.phase === 'reeling')) {
        ev.preventDefault();
        setFishingHold(true);
        return;
      }
      const pt = mapPointFromEvent(ev);
      // Direct one-hand hold-to-cast right on the pond water!
      if (currentMap === 'pond' && !fishing.active && hitRect(pt, HOTSPOTS.pondWater)) {
        ev.preventDefault();
        beginCastCharge();
        return;
      }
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
      if (fishing.holding || (fishing.active && fishing.phase === 'charging')) setFishingHold(false);
      if (dragState && (dragState.id == null || !ev || ev.pointerId === dragState.id)) {
        const d = dragState;
        dragState = null;
        if (!d.moved) handleTapAt(d.pt);
      }
    }

    function handlePointerCancel() {
      if (fishing.holding || (fishing.active && fishing.phase === 'charging')) setFishingHold(false);
      dragState = null;
    }

    function handleKeyDown(ev) {
      if (ev.code === 'Space') {
        if (fishing.active && (fishing.phase === 'charging' || fishing.phase === 'timing' || fishing.phase === 'waiting' || fishing.phase === 'bite' || fishing.phase === 'reeling')) {
          ev.preventDefault();
          if (!ev.repeat) setFishingHold(true);
        } else if (currentMap === 'pond' && !fishing.active && !ev.repeat) {
          ev.preventDefault();
          beginCastCharge();
        }
      }
    }
    function handleKeyUp(ev) {
      if (ev.code === 'Space' && (fishing.holding || (fishing.active && fishing.phase === 'charging'))) setFishingHold(false);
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
      if (fadeState.phase !== 'idle') updateFade(dt);

      // Decay growth pop animations smoothly
      for (const k in growthPops) {
        if (growthPops[k] > 0) {
          growthPops[k] = Math.max(0, growthPops[k] - dt * 1.35);
          if (growthPops[k] === 0) delete growthPops[k];
        }
      }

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
          pendingBalcony = null;
        } else if (Math.random() < dt * 7) {
          particles.push({
            kind: 'dot', x: actor.x + (Math.random() - 0.5) * 14, y: actor.y - 2,
            vx: -actor.facing * (12 + Math.random() * 14), vy: -14 - Math.random() * 12,
            g: 35, color: currentMap === 'farm' ? '#c9a675' : '#d9bc91', size: 4, life: 0.36, maxLife: 0.36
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

      // 2b. Rui companion update (follows Chongbao across all maps & reacts to activities!)
      const stForRui = callbacks.getState() || {};
      updateRui(dt, stForRui);

      // 3. Cats roaming + v28/v31 Home-Only Autonomous Daily Routines & Rain/Snow Sheltering!
      cats.forEach((c, idx) => {
        if (c.hop > 0) c.hop = Math.max(0, c.hop - dt * 2.4);
        if (c.rubRuiTimer > 0) c.rubRuiTimer = Math.max(0, c.rubRuiTimer - dt);
        if (c.stretchTimer > 0) c.stretchTimer = Math.max(0, c.stretchTimer - dt);
        if (c.calledTimer > 0) c.calledTimer = Math.max(0, c.calledTimer - dt);
        // Safety guard: cats never stay in away maps
        if (CAT_HOME_ZONES.indexOf(c.zone) < 0) {
          placeCatInHomeZone(c, pickHomeZoneForCat(idx), idx);
        }
        // Autonomous cottage-home room wandering (cats stroll between house & yard on their own!)
        c.zoneTimer = (c.zoneTimer || 30) - dt;
        if (c.zoneTimer <= 0 && c.calledTimer <= 0) {
          c.zoneTimer = 28 + Math.random() * 24;
          const badOut = (weather === 'rainy' || weather === 'snowy');
          const shouldShift = (badOut && (c.zone === 'farm' || c.zone === 'balcony')) || (Math.random() < 0.42);
          if (shouldShift) {
            const nextZ = otherMapForCat(c.zone);
            placeCatInHomeZone(c, nextZ, idx);
          }
        }
        if (c.zone !== currentMap) return;

        const routine = getCatRoutine(c);
        const cdx = c.tx - c.x, cdy = c.ty - c.y, cd = Math.hypot(cdx, cdy);
        if (cd > 2.5) {
          const baseSp = c.id === 'xiaoman' ? 58 : (routine === 'rain_shelter' ? 66 : 48);
          const sp = c.calledTimer > 0 ? Math.max(baseSp, 96) : baseSp;
          const s = Math.min(cd, sp * dt);
          c.x += (cdx / cd) * s; c.y += (cdy / cd) * s;
          if (Math.abs(cdx) > 1) c.facing = cdx > 0 ? 1 : -1;
        } else {
          c.pause -= dt;
          if (c.rubbingRui) {
            c.rubbingRui = false;
            c.rubRuiTimer = 2.6;
            c.facing = (rui.x >= c.x) ? 1 : -1;
            spawnParticles(rui.x, rui.y - 30, 3, '#ff9ec4', 36, -42, -18, 4, 0.9);
            particles.push({ kind: 'text', x: c.x, y: c.y - 48, vx: 0, vy: -22, text: '💚 蹭蹭~', color: '#468a56', life: 1.3, maxLife: 1.3 });
          } else if (c.calledTimer > 0 && Math.random() < dt * 0.45) {
            c.facing = (actor.x >= c.x) ? 1 : -1;
            particles.push({ kind: 'text', x: c.x, y: c.y - 48, vx: 0, vy: -18, text: idx === 2 ? '✨ 贴贴' : '💗 喵~', color: '#d95b86', life: 1.2, maxLife: 1.2 });
          } else if (routine === 'morning_stretch' && c.stretchTimer <= 0 && Math.random() < dt * 0.22) {
            c.stretchTimer = 2.1;
            particles.push({ kind: 'text', x: c.x, y: c.y - 50, vx: 0, vy: -14, text: '🐾', color: '#8a6236', life: 1.2, maxLife: 1.2 });
          } else if (routine === 'sunny_roll') {
            c.rollPhase = (c.rollPhase || 0) + dt * 2.8;
            c.zzz = (c.zzz || 0) - dt;
            if (c.zzz <= 0) {
              c.zzz = 3.2;
              particles.push({ kind: 'text', x: c.x + 14, y: c.y - 48, vx: 4, vy: -14, text: '☀️', color: '#d99a1e', life: 1.4, maxLife: 1.4 });
            }
          } else if (catRestIndex(c) >= 0 || routine === 'night_cozy') {
            c.zzz = (c.zzz || 0) - dt;
            if (c.zzz <= 0) {
              c.zzz = 2.0;
              particles.push({ kind: 'text', x: c.x + 16, y: c.y - 52, vx: 6, vy: -16, text: c.id === 'xiaoman' ? '✨' : 'z', color: '#6a8fb8', life: 1.6, maxLife: 1.6 });
            }
          }

          if (c.pause <= 0) {
            if (homeDrama.active && (idx === homeDrama.catA || idx === homeDrama.catB || idx === homeDrama.spectator)) {
              c.pause = 1.0;
              return;
            }
            // While summoned by '喊猫', linger affectionately near Chongbao & Rui before resuming natural roaming!
            if (c.calledTimer > 0) {
              const sideX = (idx === 0 ? -42 : (idx === 1 ? 44 : 6)) + (Math.random() - 0.5) * 20;
              const sideY = (idx === 2 ? 28 : 14) + (Math.random() - 0.5) * 14;
              const clNear = clampWalkPoint(actor.x + sideX, actor.y + sideY);
              c.tx = clNear.x; c.ty = clNear.y;
              c.pause = 2.6 + Math.random() * 2.0;
            } else if (routine === 'rain_shelter') {
              // In rain/snow outdoors, keep cats cozily tucked under porch eaves / balcony awning!
              if (currentMap === 'farm') {
                const sh = FARM_RAIN_SHELTER_SPOTS[idx % FARM_RAIN_SHELTER_SPOTS.length];
                c.tx = sh.x + (Math.random() - 0.5) * 10;
                c.ty = sh.y + (Math.random() - 0.5) * 6;
              } else {
                c.tx = 248 + idx * 24;
                c.ty = 496;
              }
              c.pause = 7 + Math.random() * 5;
            } else {
              const wps = CAT_WAYPOINTS[currentMap] || CAT_WAYPOINTS.interior;
              const restPool = currentMap === 'interior'
                ? CAT_REST_SPOTS
                : (currentMap === 'farm'
                  ? FARM_CAT_REST_SPOTS
                  : (currentMap === 'kitchen' ? KITCHEN_CAT_REST_SPOTS : BALCONY_CAT_REST_SPOTS));
              const free = restPool.filter(r => !cats.some(o => o !== c && o.zone === currentMap && Math.hypot(o.tx - r.x, o.ty - r.y) < 30));
              const ruiStanding = !rui.moving && !(currentMap === 'interior' && stForRui.activity === 'sleeping') && !(currentMap === 'farm' && swingState.sitting);
              const roll = Math.random();

              // Night: prefer cat tree nest, under fairy lights, or glowing mushroom lamps
              if (routine === 'night_cozy' && free.length && roll < 0.72) {
                const preferred = free.filter(r => r.id === 'cat_tree' || r.id === 'bed_lights' || r.id === 'balcony_chair' || r.id === 'flowerbed');
                const pickFrom = preferred.length ? preferred : free;
                const r = pickFrom[Math.floor(Math.random() * pickFrom.length)];
                c.tx = r.x; c.ty = r.y;
                c.pause = 10 + Math.random() * 7;
              } else if (routine === 'sunny_roll' && free.length && roll < 0.62) {
                const preferred = free.filter(r => r.id === 'sill' || r.id === 'flowerbed' || r.id === 'kitchen_window' || r.id === 'balcony_planter');
                const pickFrom = preferred.length ? preferred : free;
                const r = pickFrom[Math.floor(Math.random() * pickFrom.length)];
                c.tx = r.x; c.ty = r.y;
                c.pause = 8 + Math.random() * 6;
              } else if (ruiStanding && roll < (routine === 'evening_play' ? 0.30 : 0.18)) {
                const side = (c.x < rui.x) ? -22 : 22;
                const clR = clampWalkPoint(rui.x + side, rui.y + 4);
                c.tx = clR.x;
                c.ty = clR.y;
                c.rubbingRui = true;
                c.pause = 3.8 + Math.random() * 2.5;
              } else if (free.length && roll < 0.56) {
                const r = free[Math.floor(Math.random() * free.length)];
                c.tx = r.x; c.ty = r.y;
                c.pause = 9 + Math.random() * 7;
              } else {
                const wp = wps[Math.floor(Math.random() * wps.length)];
                const clW = clampWalkPoint(wp.x + (Math.random() - 0.5) * 20, wp.y + (Math.random() - 0.5) * 14);
                c.tx = clW.x;
                c.ty = clW.y;
                c.pause = 4.2 + Math.random() * 5.2;
              }
            }
          }
        }
      });

      // 4. Clouds, smoke, steam, butterflies, fireflies, pond shadows, rain/snow/petals (strictly active-map only!)
      updatePark(dt);
      updateSnackStreet(dt);
      updateHomeCatStandoff(dt);
      const isOutdoorMap = (currentMap === 'farm' || currentMap === 'balcony' || currentMap === 'pond' || currentMap === 'nezha_yard' || currentMap === 'park' || currentMap === 'snack_street');
      const butterfliesAllowed = (dayTime !== 'night' && weather !== 'rainy' && weather !== 'snowy' && season !== 'winter');

      if (currentMap === 'farm' || currentMap === 'balcony' || currentMap === 'pond' || currentMap === 'park') {
        clouds.forEach(cl => {
          cl.x += cl.speed * dt;
          if (cl.x > MAP_W + 180) cl.x = -180;
        });
      }

      if (currentMap === 'farm' || currentMap === 'park') {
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
        }
        // Daytime sunny butterflies fluttering gracefully from flowerbed to garden plots & park flowers!
        if (butterfliesAllowed) {
          butterflies.forEach((b, bi) => {
            b.phase += dt * (b.perch > 0 ? 4.2 : 12.5);
            if (b.perch > 0) {
              b.perch -= dt;
              b.y += Math.sin(b.phase * 0.5) * 4 * dt;
              return;
            }
            const bdx = b.tx - b.x;
            const bdy = b.ty - b.y;
            const bd = Math.hypot(bdx, bdy);
            if (bd < 14) {
              b.perch = 1.1 + Math.random() * 1.4;
              const nextT = BUTTERFLY_TARGETS[(bi * 2 + Math.floor(Math.random() * BUTTERFLY_TARGETS.length)) % BUTTERFLY_TARGETS.length];
              b.tx = nextT.x + (Math.random() - 0.5) * 34;
              b.ty = nextT.y + (Math.random() - 0.5) * 24;
            } else {
              const spd = 34 + (bi % 2) * 8;
              const swayX = -bdy / bd * Math.sin(b.phase * 0.25) * 14;
              const swayY = bdx / bd * Math.sin(b.phase * 0.25) * 14;
              b.x += ((bdx / bd) * spd + swayX) * dt;
              b.y += ((bdy / bd) * spd + swayY) * dt;
            }
          });
        }
      } else if (currentMap === 'balcony' || currentMap === 'pond') {
        if (butterfliesAllowed) {
          butterflies.forEach((b, bi) => {
            b.phase += dt * 9.5;
            b.x += (bi % 2 === 0 ? 18 : -16) * dt;
            b.y = 148 + bi * 32 + Math.sin(b.phase * 0.35 + bi) * 20;
            if (b.x < 96) b.x = MAP_W - 96;
            if (b.x > MAP_W - 96) b.x = 96;
          });
        }
        if (currentMap === 'pond') {
          const lureActive = fishing.active && (fishing.phase === 'waiting' || fishing.phase === 'bite');
          pondShadows.forEach((sh, si) => {
            if (lureActive && si === 2) {
              const ldx = fishing.bobberX - sh.x;
              const ldy = fishing.bobberY - sh.y;
              const ld = Math.hypot(ldx, ldy);
              if (ld > 10) {
                sh.vx = (ldx / ld) * 38;
                sh.vy = (ldy / ld) * 26;
              } else {
                sh.vx *= 0.9; sh.vy *= 0.9;
              }
            }
            sh.x += sh.vx * dt;
            sh.y += (sh.vy + Math.sin(time * 1.4 + sh.phase) * 3.5) * dt;
            const z = CAST_ZONES[sh.zone] || CAST_ZONES.mid;
            const minX = Math.max(352, z.xMin - 24);
            const maxX = Math.min(684, z.xMax + 24);
            if (sh.x < minX) { sh.x = minX; sh.vx = Math.abs(sh.vx) || 14; }
            if (sh.x > maxX) { sh.x = maxX; sh.vx = -(Math.abs(sh.vx) || 14); }
            if (sh.y < 248) { sh.y = 248; sh.vy = Math.abs(sh.vy) || 3; }
            if (sh.y > 532) { sh.y = 532; sh.vy = -(Math.abs(sh.vy) || 3); }
          });
        }
      } else if (currentMap === 'interior') {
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

      // v30/v31 Nezha's Courtyard & Modern Interior lightweight timers + autonomous living NPCs + koi + beast auto-revert
      if (nezhaState.morphFx > 0) nezhaState.morphFx = Math.max(0, nezhaState.morphFx - dt * 1.9);
      if (nezhaState.fridgeOpenTimer > 0) nezhaState.fridgeOpenTimer = Math.max(0, nezhaState.fridgeOpenTimer - dt);
      if (nezhaState.trainingWobble > 0) nezhaState.trainingWobble = Math.max(0, nezhaState.trainingWobble - dt * 1.7);
      ['luye', 'xiaohei', 'nezha', 'wuxian'].forEach(k => {
        if (nezhaState.npcBounce[k] > 0) nezhaState.npcBounce[k] = Math.max(0, nezhaState.npcBounce[k] - dt * 2.8);
      });
      const targetNzCurtain = nezhaState.curtainsOpen ? 1 : 0;
      if (Math.abs(nezhaState.curtainPos - targetNzCurtain) > 0.004) {
        nezhaState.curtainPos += (targetNzCurtain - nezhaState.curtainPos) * Math.min(1, dt * 6.5);
      } else {
        nezhaState.curtainPos = targetNzCurtain;
      }
      if (currentMap === 'nezha_yard' || currentMap === 'nezha_home') {
        updateNezhaNPCs(dt);
      }
      if (currentMap === 'nezha_yard') {
        if (nezhaState.xiaoheiForm === 'beast' && nezhaState.beastTimer > 0) {
          nezhaState.beastTimer -= dt;
          if (nezhaState.beastTimer <= 0) {
            const res = triggerXiaoheiMorph('boy');
            callbacks.onPetXiaohei({ form: 'boy', prevForm: res.prevForm, pets: 0, morphed: true, autoRevert: true, countLabel: '妖气散去 → 变回少年' });
          }
        }
        yardKoi.forEach(k => {
          k.x += k.vx * dt;
          k.y += k.vy * dt;
          if (k.x < 154) { k.x = 154; k.vx = Math.abs(k.vx); }
          if (k.x > 256) { k.x = 256; k.vx = -Math.abs(k.vx); }
          if (k.y < 348) { k.y = 348; k.vy = Math.abs(k.vy); }
          if (k.y > 394) { k.y = 394; k.vy = -Math.abs(k.vy); }
        });
      }

      // v28/v31 Lightweight Rain, Snow & Seasonal Petals/Maple Leaves (only on active outdoor maps!)
      if (isOutdoorMap) {
        if (weather === 'rainy') {
          for (let i = 0; i < rainDrops.length; i++) {
            const rd = rainDrops[i];
            rd.x -= rd.speed * 0.22 * dt;
            rd.y += rd.speed * dt;
            if (rd.y > MAP_H + 60) {
              rd.y = -70 - (i % 5) * 14;
              rd.x = ((i * 57 + time * 90) % (MAP_W + 140)) - 40;
            }
          }
          if (currentMap === 'farm' || currentMap === 'pond' || currentMap === 'nezha_yard') {
            for (let i = 0; i < rainRipples.length; i++) {
              const rp = rainRipples[i];
              rp.t += dt;
              if (rp.t >= rp.dur) rp.t -= rp.dur;
            }
          }
        } else if (weather === 'snowy') {
          for (let i = 0; i < snowFlakes.length; i++) {
            const sf = snowFlakes[i];
            sf.phase += dt * sf.sway;
            sf.x += (Math.sin(sf.phase) * 14 - 8) * dt;
            sf.y += sf.vy * dt;
            if (sf.y > MAP_H + 40) {
              sf.y = -40 - (i % 4) * 18;
              sf.x = ((i * 61 + time * 24) % (MAP_W + 120)) - 40;
            }
            if (sf.x < -60) sf.x = MAP_W + 40;
          }
        }
        if ((season === 'spring' || season === 'autumn') && weather !== 'rainy' && weather !== 'snowy') {
          for (let i = 0; i < seasonLeaves.length; i++) {
            const lf = seasonLeaves[i];
            lf.phase += dt * 1.8;
            lf.x += (lf.vx + Math.sin(lf.phase) * 16) * dt;
            lf.y += lf.vy * dt;
            if (lf.y > MAP_H + 24 || lf.x > MAP_W + 60) {
              lf.y = -28 - (i % 5) * 20;
              lf.x = ((i * 73 + time * 18) % (MAP_W + 40)) - 40;
            }
          }
        }
      }

      // v23: Smooth curtain slide animation + occasional adorable cat peeking behind curtain edge
      const targetCurtain = decor.curtainsOpen ? 0 : 1;
      if (Math.abs(curtainClosedAmt - targetCurtain) > 0.002) {
        curtainClosedAmt += (targetCurtain - curtainClosedAmt) * Math.min(1, dt * 8.5);
      } else {
        curtainClosedAmt = targetCurtain;
      }
      if (currentMap === 'interior') {
        if (curtainCatPeek.active) {
          curtainCatPeek.timer -= dt;
          if (curtainCatPeek.timer <= 0) {
            curtainCatPeek.active = false;
            curtainCatPeek.cooldown = 12 + Math.random() * 10;
          }
        } else {
          curtainCatPeek.cooldown -= dt;
          if (curtainCatPeek.cooldown <= 0) {
            curtainCatPeek.active = true;
            curtainCatPeek.timer = 3.8 + Math.random() * 2.2;
            curtainCatPeek.side = Math.random() < 0.5 ? -1 : 1;
            curtainCatPeek.catIdx = Math.floor(Math.random() * 3);
          }
        }
      } else if (curtainCatPeek.active) {
        curtainCatPeek.active = false;
      }

      // Pond & yard fireflies (sunset & night when not raining)
      if ((currentMap === 'farm' || currentMap === 'balcony' || currentMap === 'pond') && (dayTime === 'night' || dayTime === 'sunset') && weather !== 'rainy') {
        fireflies.forEach(f => {
          f.phase += dt * 2.7;
          f.x += (f.vx + Math.sin(f.phase * 0.7) * 10) * dt;
          f.y += (f.vy + Math.cos(f.phase * 0.6) * 8) * dt;
          if (f.nearPond && currentMap === 'farm') {
            if (Math.hypot(f.x - 664, f.y - 296) > 115) {
              f.vx = (664 - f.x) * 0.14;
              f.vy = (296 - f.y) * 0.14;
            }
          } else {
            if (f.x < 40) f.x = MAP_W - 40;
            if (f.x > MAP_W - 40) f.x = 40;
            if (f.y < 80) f.y = MAP_H - 60;
            if (f.y > MAP_H - 60) f.y = 80;
          }
        });
      }

      if (currentMap === 'interior' || pendingWater || decorTimers.length) updateDecor(dt);
      if (currentMap === 'farm' || pendingFarm) updateFarmDecor(dt);
      if (currentMap === 'balcony' || pendingBalcony) updateBalconyDecor(dt);
      if (currentMap === 'kitchen') updateKitchen(dt);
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
      if (fishing.phase === 'charging') {
        // Smooth oscillating cast power bar (0.06..1.00) cycling across Shallow -> Mid -> Deep zones!
        fishing.castPower += fishing.castDir * 0.88 * dt;
        if (fishing.castPower >= 1.0) {
          fishing.castPower = 1.0;
          fishing.castDir = -1;
        } else if (fishing.castPower <= 0.06) {
          fishing.castPower = 0.06;
          fishing.castDir = 1;
        }
        fishing.castZone = zoneFromPower(fishing.castPower);
      } else if (fishing.phase === 'casting') {
        const dur = 0.46;
        const t = Math.min(1, fishing.timer / dur);
        fishing.castProgress = t;
        const arcH = Math.sin(t * Math.PI) * (54 + fishing.castPower * 36);
        fishing.bobberX = fishing.castFromX + (fishing.castToX - fishing.castFromX) * t;
        fishing.bobberY = fishing.castFromY + (fishing.castToY - fishing.castFromY) * t - arcH;
        if (t >= 1) {
          fishing.bobberX = fishing.castToX;
          fishing.bobberY = fishing.castToY;
          fishing.phase = 'waiting';
          fishing.timer = 0;
          spawnSplash(fishing.bobberX, fishing.bobberY, '#9ee0ff', 11);
          callbacks.playSfx('water_drop');
          callbacks.onFishingStateChange({ phase: 'waiting', active: true, zone: fishing.castZone, weather, dayTime });
        }
      } else if (fishing.phase === 'waiting') {
        if (fishing.timer >= fishing.waitDur) {
          fishing.phase = 'bite';
          fishing.timer = 0;
          spawnSplash(fishing.bobberX, fishing.bobberY, '#9ee0ff', 14);
          callbacks.playSfx('bite');
          callbacks.onFishingStateChange({ phase: 'bite', active: true, fish: fishing.targetFish, zone: fishing.castZone });
        }
      } else if (fishing.phase === 'bite') {
        if (fishing.timer >= 0.58) {
          fishing.phase = 'timing';
          fishing.timer = 0;
          callbacks.onFishingStateChange({ phase: 'timing', active: true, fish: fishing.targetFish, zone: fishing.castZone });
        }
      } else if (fishing.phase === 'timing') {
        fishing.timingPos += fishing.timingDir * fishing.timingSpeed * dt;
        if (fishing.timingPos >= 1) {
          fishing.timingPos = 1;
          fishing.timingDir = -1;
        } else if (fishing.timingPos <= 0) {
          fishing.timingPos = 0;
          fishing.timingDir = 1;
        }
        if (fishing.timer >= 6.0) {
          finishFishingEscape(fishing.targetFish || FISH_POOL[0], 'timing');
        }
      } else if (fishing.phase === 'reeling') {
        const f = fishing.targetFish || FISH_POOL[0];
        const stars = f.stars || 1;
        // Occasional fish struggle bursts (stronger on rare/legendary fish, clearly telegraphed!)
        fishing.surgeTimer -= dt;
        if (fishing.surgeTimer <= 0) {
          fishing.surging = !fishing.surging;
          fishing.surgeTimer = fishing.surging
            ? (0.45 + stars * 0.14)
            : (0.95 + Math.random() * 0.75);
          if (fishing.surging) {
            spawnSplash(fishing.bobberX, fishing.bobberY, '#b5ebff', 7);
          }
        }
        const wavePull = Math.sin(time * (2.6 + stars * 0.65)) * (0.14 + stars * 0.04);
        const surgeForce = fishing.surging ? (0.28 + stars * 0.09) : 0;
        const playerForce = fishing.holding ? 0.86 : -0.74;
        fishing.tension = Math.max(0, Math.min(1, fishing.tension + (playerForce + wavePull + surgeForce) * dt));

        // Keep tension in green zone -> fish stamina drains swiftly and bobber pulls toward pier!
        const inSafe = (fishing.tension >= fishing.tensionSafeMin && fishing.tension <= fishing.tensionSafeMax);
        const drainRate = inSafe
          ? (0.37 - (stars - 1) * 0.045)
          : (fishing.tension > 0.10 && fishing.tension < 0.90 ? 0.08 : 0);
        fishing.stamina = Math.max(0, fishing.stamina - drainRate * dt);

        // Gently pull bobber closer to pier as fish tires out, with lively splashes when surging
        const pullT = 1 - fishing.stamina;
        const targetBx = fishing.castToX + (366 - fishing.castToX) * pullT * 0.62;
        const jitterX = (fishing.surging ? Math.sin(time * 28) * 7 : Math.sin(time * 10) * 2.5);
        fishing.bobberX = targetBx + jitterX;

        if (fishing.tension >= 0.97 || fishing.tension <= 0.03) {
          fishing.dangerTimer += dt;
          if (fishing.dangerTimer >= 1.35) {
            finishFishingEscape(f, fishing.tension >= 0.97 ? 'snap' : 'slack');
            return;
          }
        } else {
          fishing.dangerTimer = Math.max(0, fishing.dangerTimer - dt * 1.8);
        }

        if (fishing.stamina <= 0) {
          finishFishingCatch(f, fishing.grade || 'good');
        }
      } else if (fishing.phase === 'caught' || fishing.phase === 'escaped') {
        fishing.resultTimer -= dt;
        if (fishing.phase === 'caught') fishing.catchY -= dt * 48;
        if (fishing.resultTimer <= 0) cancelFishing();
      }
    }

    // ==================== SEAMLESS HARMONIOUS PIXEL-ART SURROUNDINGS ====================
    function drawPixelRect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    // v23: Warm honey-walnut cabin timber framing + trailing pothos greenery (replaces dead black bars in BOTH portrait & landscape collapsed/wide views!)
    function drawWarmTimberVineBorder(visL, visT, visR, visB, roomRect) {
      const vw = visR - visL;
      const vh = visB - visT;
      const rx = roomRect.x, ry = roomRect.y, rw = roomRect.w, rh = roomRect.h;

      // 1. Rich warm walnut-honey cabin wood backdrop gradient (never pitch-black!)
      const bgGrad = ctx.createLinearGradient(visL, visT, visL, visB);
      bgGrad.addColorStop(0, '#442815');
      bgGrad.addColorStop(0.28, '#5a361d');
      bgGrad.addColorStop(0.72, '#54311a');
      bgGrad.addColorStop(1, '#3b2111');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(visL, visT, vw, vh);

      // Subtle warm horizontal wood plank grain + vertical mortise lines
      for (let py = Math.floor(visT / 26) * 26; py < visB; py += 26) {
        drawPixelRect(visL, py, vw, 2, 'rgba(34, 18, 8, 0.36)');
        drawPixelRect(visL, py + 2, vw, 5, 'rgba(164, 108, 60, 0.14)');
      }
      for (let px = Math.floor(visL / 108) * 108; px < visR; px += 108) {
        drawPixelRect(px, visT, 2, vh, 'rgba(34, 18, 8, 0.22)');
      }

      // Helper: draw one organic lush cascading ivy vine using pixel leaf clusters
      const drawTrailingVine = (vx, vy, len, seed, curveDir) => {
        const swayBase = Math.sin(time * 1.35 + seed * 1.7) * 2.0;
        const dir = curveDir || 0;
        for (let dy = 0; dy < len; dy += 10) {
          const frac = dy / Math.max(1, len);
          const ox = Math.round(dir * frac * frac * 22 + Math.sin(dy * 0.14 + seed) * 5.5 + swayBase * frac);
          const lx = vx + ox, ly = vy + dy;
          const r = Math.max(2.6, 5.2 - frac * 2.1);
          drawPixelRect(lx - 1, ly, 2, 10, '#2c592e');
          const side = ((dy / 10) % 2 === 0) ? -1 : 1;
          leafBlob(Math.round(lx + side * (r * 0.85)), Math.round(ly + 3), r * 1.15, r * 0.85, (dy / 10 + seed) % 3 === 0 ? PAL_OLIVE : PAL_DEEP);
          if (dy % 20 === 0 && frac < 0.78) {
            leafBlob(Math.round(lx - side * (r * 0.65)), Math.round(ly + 6), r * 0.9, r * 0.7, PAL_SAGE);
          }
        }
      };

      // 2. Top timber ceiling rafter + lush arched botanical garland & warm glowing cabin lights (Portrait collapsed)
      const topGap = ry - visT;
      if (topGap > 6) {
        // Warm honey glow radiating softly upward from cabin interior
        const topGlow = ctx.createLinearGradient(0, ry - Math.min(topGap, 110), 0, ry);
        topGlow.addColorStop(0, 'rgba(255, 208, 138, 0)');
        topGlow.addColorStop(1, 'rgba(255, 208, 138, 0.20)');
        ctx.fillStyle = topGlow;
        ctx.fillRect(visL, ry - Math.min(topGap, 110), vw, Math.min(topGap, 110));

        // Architectural oak rafter cross-beam hugging the top eaves cleanly
        const beamH = Math.min(20, Math.max(12, topGap * 0.22));
        const beamY = visT + Math.max(0, Math.min(6, topGap * 0.05));
        drawPixelRect(visL, beamY, vw, beamH, '#4c2c16');
        drawPixelRect(visL, beamY + 2, vw, 4, '#945e32');
        drawPixelRect(visL, beamY + beamH - 3, vw, 3, '#2b1609');
        // Wooden corbel brackets anchoring beam into left & right posts
        drawPixelRect(visL + 6, beamY + beamH, 26, 18, '#5c361b');
        drawPixelRect(visL + 8, beamY + beamH, 18, 4, '#945e32');
        drawPixelRect(visR - 32, beamY + beamH, 26, 18, '#5c361b');
        drawPixelRect(visR - 26, beamY + beamH, 18, 4, '#945e32');

        // Lush horizontal ivy garland hugging the rafter beam + warm draped fairy string lights
        const vineTop = beamY + beamH - 3;
        const sagDepth = Math.min(34, Math.max(12, topGap * 0.34));
        ctx.strokeStyle = '#3d2412';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 24; i++) {
          const f = i / 24;
          const gx = visL + vw * f;
          const gy = vineTop + Math.sin(f * Math.PI) * sagDepth;
          if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
        }
        ctx.stroke();
        // Organic foliage leaves clustered along the garland curve
        for (let i = 0; i <= 28; i++) {
          const f = i / 28;
          const gx = visL + vw * f;
          const gy = vineTop + Math.sin(f * Math.PI) * sagDepth;
          const pal = (i % 3 === 0) ? PAL_OLIVE : ((i % 3 === 1) ? PAL_DEEP : PAL_SAGE);
          leafBlob(Math.round(gx), Math.round(gy + (i % 2 === 0 ? -3 : 4)), 6.2, 4.4, pal);
        }
        // Soft warm fairy lights nested inside the garland
        for (let i = 1; i <= 9; i++) {
          const f = i / 10;
          const bx = visL + vw * f;
          const by = vineTop + Math.sin(f * Math.PI) * sagDepth + 5;
          const tw = 0.55 + 0.45 * Math.sin(time * 2.6 + i * 1.1);
          const lg = ctx.createRadialGradient(bx, by, 1, bx, by, 18);
          lg.addColorStop(0, `rgba(255, 232, 150, ${(0.42 * tw).toFixed(2)})`);
          lg.addColorStop(1, 'rgba(255, 210, 110, 0)');
          ctx.fillStyle = lg;
          ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill();
          drawPixelRect(bx - 2, by - 2, 5, 5, '#fff3b8');
          drawPixelRect(bx - 1, by - 1, 2, 2, '#ffffff');
        }
        // Asymmetric graceful corner trailing vines draping naturally into top-left & top-right eaves
        const maxLen = Math.max(18, topGap - (vineTop - visT) + 6);
        drawTrailingVine(visL + vw * 0.05, vineTop, Math.min(maxLen, 36 + topGap * 0.72), 1, 0.7);
        drawTrailingVine(visL + vw * 0.13, vineTop + 4, Math.min(maxLen * 0.75, 28 + topGap * 0.48), 2, 0.4);
        drawTrailingVine(visL + vw * 0.87, vineTop + 4, Math.min(maxLen * 0.75, 28 + topGap * 0.48), 3, -0.4);
        drawTrailingVine(visL + vw * 0.95, vineTop, Math.min(maxLen, 36 + topGap * 0.72), 4, -0.7);
      }

      // 3. Bottom warm cabin wainscot timber trim & soft sunlit corner foliage (Portrait collapsed)
      const botGap = visB - (ry + rh);
      if (botGap > 6) {
        const botY = ry + rh;
        const botGlow = ctx.createLinearGradient(0, botY, 0, botY + Math.min(botGap, 120));
        botGlow.addColorStop(0, 'rgba(196, 138, 80, 0.24)');
        botGlow.addColorStop(1, 'rgba(56, 32, 16, 0)');
        ctx.fillStyle = botGlow;
        ctx.fillRect(visL, botY, vw, Math.min(botGap, 120));

        // Wainscot horizontal dado rail + subtle recessed wood panels
        const railY = botY + Math.min(botGap * 0.36, 40);
        if (botGap > 28) {
          drawPixelRect(visL, railY, vw, 10, '#4a2b15');
          drawPixelRect(visL, railY + 2, vw, 3, '#945e32');
          drawPixelRect(visL, railY + 8, vw, 2, '#2b1709');
          // Recessed wainscot panel moldings along the lower wood band
          const panH = Math.min(botGap - (railY - botY) - 24, 62);
          if (panH > 20) {
            const pCount = 3;
            const pGap = 24;
            const pW = (vw - pGap * (pCount + 1)) / pCount;
            for (let i = 0; i < pCount; i++) {
              const px = visL + pGap + i * (pW + pGap);
              const py = railY + 18;
              drawPixelRect(px, py, pW, panH, 'rgba(34, 18, 8, 0.26)');
              drawPixelRect(px + 3, py + 3, pW - 6, panH - 6, 'rgba(110, 68, 36, 0.24)');
              drawPixelRect(px + 3, py + 3, pW - 6, 2, 'rgba(180, 124, 72, 0.24)');
            }
          }
        }
        // Subtle lush leafy corner sprigs tucked neatly into lower left & right corners
        const leafLen = Math.min(botGap - 6, 52);
        if (leafLen > 16) {
          drawTrailingVine(visL + vw * 0.06, botY + 2, leafLen, 7, 0.6);
          drawTrailingVine(visL + vw * 0.94, botY + 2, leafLen, 8, -0.6);
        }
      }

      // 4. Left & right warm timber pilasters + lush corner ivy (Landscape collapsed / wide screens!)
      const leftGap = rx - visL;
      const rightGap = visR - (rx + rw);
      if (leftGap > 4) {
        const lg = ctx.createLinearGradient(visL, 0, rx, 0);
        lg.addColorStop(0, 'rgba(42, 23, 11, 0.36)');
        lg.addColorStop(1, 'rgba(196, 134, 72, 0.16)');
        ctx.fillStyle = lg;
        ctx.fillRect(visL, visT, leftGap, vh);
        // Vertical carved oak timber post along room left edge
        drawPixelRect(rx - 14, visT, 14, vh, '#4c2c16');
        drawPixelRect(rx - 11, visT, 4, vh, '#945e32');
        drawPixelRect(rx - 3, visT, 3, vh, '#2b1609');
        // Overhead timber lintel + trailing botanical cluster along left wing
        drawPixelRect(visL, visT, leftGap, 20, '#4c2c16');
        drawPixelRect(visL, visT + 15, leftGap, 3, '#945e32');
        if (leftGap > 20) {
          drawTrailingVine(visL + leftGap * 0.34, visT + 18, Math.min(vh * 0.58, 250), 9, 0.45);
          if (leftGap > 52) drawTrailingVine(visL + leftGap * 0.72, visT + 18, Math.min(vh * 0.36, 155), 10, -0.35);
        }
      }
      if (rightGap > 4) {
        const rg = ctx.createLinearGradient(rx + rw, 0, visR, 0);
        rg.addColorStop(0, 'rgba(196, 134, 72, 0.16)');
        rg.addColorStop(1, 'rgba(42, 23, 11, 0.36)');
        ctx.fillStyle = rg;
        ctx.fillRect(rx + rw, visT, rightGap, vh);
        // Vertical carved oak timber post along room right edge
        drawPixelRect(rx + rw, visT, 14, vh, '#4c2c16');
        drawPixelRect(rx + rw + 7, visT, 4, vh, '#945e32');
        drawPixelRect(rx + rw, visT, 3, vh, '#2b1609');
        // Overhead timber lintel + trailing botanical cluster along right wing
        drawPixelRect(rx + rw, visT, rightGap, 20, '#4c2c16');
        drawPixelRect(rx + rw, visT + 15, rightGap, 3, '#945e32');
        if (rightGap > 20) {
          drawTrailingVine(rx + rw + rightGap * 0.66, visT + 18, Math.min(vh * 0.58, 250), 11, -0.45);
          if (rightGap > 52) drawTrailingVine(rx + rw + rightGap * 0.28, visT + 18, Math.min(vh * 0.36, 155), 12, 0.35);
        }
      }

      // 5. Crisp warm oak trim molding neatly framing top & bottom edge of the room itself
      if (topGap > 2) {
        drawPixelRect(rx - 4, ry - 7, rw + 8, 7, '#3a200e');
        drawPixelRect(rx - 2, ry - 5, rw + 4, 3, '#a66d3c');
      }
      if (botGap > 2) {
        drawPixelRect(rx - 4, ry + rh, rw + 8, 7, '#3a200e');
        drawPixelRect(rx - 2, ry + rh + 1, rw + 4, 3, '#a66d3c');
      }
    }

    function drawSeamlessSurroundings(visL, visT, visR, visB) {
      const vw = visR - visL;
      const vh = visB - visT;

      if (currentMap === 'interior' || currentMap === 'kitchen') {
        drawWarmTimberVineBorder(visL, visT, visR, visB, { x: 0, y: 0, w: MAP_W, h: MAP_H });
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
          plotPrevStage[i] = 0;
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

        const curStage = prog.state === 'ripe' ? 4 : (prog.pct < 0.35 ? 1 : (prog.pct < 0.72 ? 2 : 3));
        if (plotPrevStage[i] > 0 && curStage > plotPrevStage[i]) {
          triggerGrowthPop('plot_' + i, cx, cy, curStage === 4 ? ['#ffe466', '#ff9ec4', '#9bf285', '#ffffff'] : ['#84e874', '#d6ff9e', '#ffe878']);
        }
        plotPrevStage[i] = curStage;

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

        const pPop = growthPops['plot_' + i] || 0;
        ctx.save();
        if (pPop > 0) {
          const sc = 1 + Math.sin(pPop * Math.PI) * 0.24;
          ctx.translate(cx, cy + 8);
          ctx.scale(sc, sc);
          ctx.translate(-cx, -(cy + 8));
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
        if (pPop > 0.1) {
          ctx.strokeStyle = `rgba(174, 246, 138, ${(pPop * 0.85).toFixed(2)})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 24 * (1.25 - pPop * 0.35), 14 * (1.25 - pPop * 0.35), 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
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
      } else if (cropId === 'corn') {
        drawPixelRect(cx - 12, cy - 8, 24, 18, '#2d7a36');
        drawPixelRect(cx - 8, cy - 16, 16, 22, '#53b84f');
        drawPixelRect(cx - 5, cy - 19, 10, 18, '#f5c22c');
        drawPixelRect(cx - 3, cy - 17, 6, 14, '#ffe56b');
        drawPixelRect(cx - 2, cy - 15, 2, 2, '#d69816');
        drawPixelRect(cx + 1, cy - 11, 2, 2, '#d69816');
        drawPixelRect(cx - 2, cy - 7, 2, 2, '#d69816');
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
        const icons = { writing: '✍️', working: '💻', studying: '📖', daydream: '☁️', resting: '🍵', swinging: '🌿', balcony_chair: '🌿', balcony_tea: '🍵', kitchen_eating: '🍳' };
        ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(fishing.active ? '🎣' : (icons[activity] || '💚'), mx, my + 1);
      }
    }

    function drawChongbao(st) {
      if (currentMap === 'farm' && swingState.sitting) return;
      if (currentMap === 'balcony' && (balconySeat.kind === 'chair' || balconySeat.kind === 'tea')) return;
      if (currentMap === 'kitchen' && kitchenState.phase === 'eating') return;
      if (currentMap === 'park' && (parkState.seat === 'bench' || parkState.seat === 'picnic' || parkState.seat === 'swing' || parkState.seat === 'laowu')) return;
      const outfitId = (st && st.outfit) || 'butler';
      const mood = (st && st.mood) || 'happy';
      const activity = (st && st.activity) || 'writing';
      const isSleepingInBed = (currentMap === 'interior' && activity === 'sleeping' && !actor.moving && Math.hypot(actor.x - 646, actor.y - 356) < 28);

      const sleepSpriteKey = (isSleepingInBed && blanket.pull > 0.15) ? 'out_pajama' : ('out_' + outfitId);
      const sprite = images[sleepSpriteKey] || images['out_' + outfitId] || images.out_butler;
      if (!sprite || !sprite.complete || !sprite.naturalWidth) return;

      const isFarmLedge = (currentMap === 'farm' && actor.y < 290);
      const targetH = isSleepingInBed ? 104 : (currentMap === 'interior' ? 118 : (currentMap === 'kitchen' ? 114 : (currentMap === 'balcony' ? 112 : (currentMap === 'pond' ? 108 : (currentMap === 'nezha_home' ? 102 : (currentMap === 'nezha_yard' ? 100 : ((currentMap === 'park' || currentMap === 'snack_street') ? 92 : (isFarmLedge ? 74 : 98))))))));
      const scale = targetH / sprite.naturalHeight;
      const drawW = Math.round(sprite.naturalWidth * scale);
      const drawH = Math.round(targetH);

      let ox = 0, oy = 0, rot = 0;
      if (currentMap === 'park' && parkState.seat === 'fitness') {
        if (parkState.fitnessKind === 0) {
          ox = Math.round(Math.sin(time * 5.2) * 3.5);
          oy = Math.round(Math.cos(time * 5.2) * 1.8);
        } else if (parkState.fitnessKind === 1) {
          ox = Math.round(Math.sin(time * 7.5) * 4.5);
          oy = -Math.abs(Math.round(Math.sin(time * 7.5) * 3));
        } else {
          oy = -Math.abs(Math.round(Math.sin(time * 4.8) * 9));
        }
      }
      if (actor.moving) { oy = -Math.abs(Math.sin(actor.walkPhase)) * 7; rot = Math.sin(actor.walkPhase) * 0.055; }
      else if (isSleepingInBed && blanket.pull > 0.2) { ox = Math.sin(time * 28) * 3.5; oy = -Math.abs(Math.sin(time * 16)) * 3; }
      else if (actor.reactType === 'angry') ox = Math.sin(time * 42) * 4;
      else if (actor.reactType === 'shy') rot = Math.sin(time * 16) * 0.08;
      else if (actor.reactType === 'pout') oy = Math.abs(Math.sin(time * 8)) * 4;
      else if (currentMap === 'pond' && fishing.active && fishing.phase === 'reeling') {
        rot = -0.05 - fishing.tension * 0.07;
        ox = -Math.round(fishing.tension * 4);
      }
      else if (currentMap === 'nezha_home' && nezhaState.sofaSitting) {
        oy = Math.sin(time * 10) * 1.2;
      }
      else if (currentMap === 'snack_street' && snackState.eating.active && snackState.eating.phase !== 'walking') {
        oy = snackState.eating.phase === 'finished' ? -Math.abs(Math.sin(time * 7)) * 3.5 : Math.sin(time * 9.5) * 1.8;
        rot = Math.sin(time * 5.2) * 0.035;
      }
      else if (!isSleepingInBed) oy = Math.sin(time * 3.1) * 2;

      if (!isSleepingInBed) {
        ctx.fillStyle = 'rgba(26, 38, 22, 0.34)';
        ctx.beginPath(); ctx.ellipse(actor.x, actor.y - 2, drawW * 0.36, 7, 0, 0, Math.PI * 2); ctx.fill();
      }

      const drawX = isSleepingInBed ? (actor.x - 20) : actor.x;
      const bedRot = isSleepingInBed ? (0.05 + rot * 0.5) : rot;

      ctx.save();
      ctx.translate(Math.round(drawX + ox), Math.round(actor.y + oy));
      if (bedRot !== 0) ctx.rotate(bedRot);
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

      // Tiny pixel gamepad held by Chongbao while lounging on Nezha's guest beanbag!
      if (currentMap === 'nezha_home' && nezhaState.sofaSitting) {
        const gx = Math.round(actor.x - 16), gy = Math.round(actor.y - 44 + oy);
        drawPixelRect(gx, gy, 16, 9, '#232833');
        drawPixelRect(gx + 2, gy + 2, 4, 4, '#5ce6d0');
        drawPixelRect(gx + 10, gy + 2, 4, 4, '#ffe066');
      }

      // v26 Couple cuddling in bed: Chongbao hugs Rui under the checkered green quilt, heads nestled together!
      if (isSleepingInBed) {
        const ruiSleepKey = (blanket.pull > 0.15) ? 'rui_pajama' : ('rui_' + outfitId);
        const ruiSp = images[ruiSleepKey] || images['rui_' + outfitId] || images.rui_default || images.rui_butler;
        if (ruiSp && ruiSp.complete && ruiSp.naturalWidth) {
          const rTargetH = 98;
          const rsc = rTargetH / ruiSp.naturalHeight;
          const rdw = Math.round(ruiSp.naturalWidth * rsc);
          const rdh = Math.round(rTargetH);
          const rOx = blanket.pull > 0.2 ? -Math.sin(time * 28) * 3 : 0;
          const rOy = blanket.pull > 0.2 ? -Math.abs(Math.sin(time * 16 + 0.7)) * 3 : Math.sin(time * 2.1) * 0.8;
          ctx.save();
          ctx.translate(Math.round(actor.x + 21 + rOx), Math.round(actor.y + 2 + rOy));
          ctx.rotate(-0.07);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(ruiSp, Math.round(-rdw / 2), Math.round(-rdh), rdw, rdh);
          if (blanket.pull > 0.15 || rui.reactType === 'shy') {
            ctx.fillStyle = 'rgba(255, 92, 138, 0.76)';
            ctx.fillRect(Math.round(-rdw * 0.22), Math.round(-rdh * 0.64), 9, 5);
            ctx.fillRect(Math.round(rdw * 0.09), Math.round(-rdh * 0.64), 9, 5);
          }
          ctx.restore();
        }
      }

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
        // Cozy hugging arm tucked over quilt edge when snuggling peacefully
        if (blanket.pull < 0.15) {
          drawPixelRect(qx + 42, qy - 3, 22, 6, '#e8f0df');
          drawPixelRect(qx + 60, qy - 3, 8, 6, '#f7d2b5');
        }
        if (blanket.phase === 'yanking' || blanket.phase === 'snug') {
          drawPixelRect(qx + 28, qy - 4, 10, 7, '#f7d2b5');
          drawPixelRect(qx + 76, qy - 4, 10, 7, '#f7d2b5');
        }
        // Subtle tiny heart between the cuddling couple + Rui nameplate near pillow corner
        const heartBob = Math.sin(time * 2.8) * 2;
        drawPixelRect(actor.x - 1, Math.round(256 + heartBob), 6, 5, '#ff7ca3');
        drawPixelRect(actor.x + 1, Math.round(261 + heartBob), 2, 2, '#ff7ca3');
        drawRuiTag(actor.x + 28, qy + 10);
      }

      // v29 Dedicated Pond Pier Fishing Rod, Dynamic Tension Bend, Parabolic Line & Bobber!
      if (currentMap === 'pond' && (fishing.active || (!actor.moving && actor.x >= 260))) {
        const handX = Math.round(actor.x + 16), handY = Math.round(actor.y - 48);
        const chargingBack = (fishing.active && fishing.phase === 'charging') ? (fishing.castPower * 34) : 0;
        const reelBend = (fishing.active && fishing.phase === 'reeling') ? (12 + fishing.tension * 22 + (fishing.surging ? Math.sin(time * 28) * 5 : 0)) : 0;
        const tipX = Math.round(actor.x + 62 - chargingBack);
        const tipY = Math.round(actor.y - 90 - chargingBack * 0.35 + reelBend + Math.sin(time * 3.0) * 1.5);
        const midX = Math.round((handX + tipX) * 0.5 + (reelBend > 0 ? 10 : 0));
        const midY = Math.round((handY + tipY) * 0.5 - (reelBend > 0 ? 12 : 4));

        // Curved bamboo fishing pole (bends naturally under fish tension!)
        ctx.strokeStyle = '#5c3314'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(handX, handY); ctx.quadraticCurveTo(midX, midY, tipX, tipY); ctx.stroke();
        ctx.strokeStyle = '#c99048'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(handX, handY); ctx.quadraticCurveTo(midX, midY, tipX, tipY); ctx.stroke();

        if (fishing.active && fishing.phase !== 'charging' && fishing.phase !== 'idle') {
          const isInWater = (fishing.phase === 'waiting' || fishing.phase === 'bite' || fishing.phase === 'timing' || fishing.phase === 'reeling');
          const bobY = fishing.bobberY + (fishing.phase === 'bite' ? 6 : (isInWater ? Math.sin(time * (fishing.phase === 'reeling' ? 14 : 4.2)) * 2.5 : 0));
          ctx.strokeStyle = (fishing.phase === 'reeling' && fishing.tension > 0.78) ? 'rgba(255, 198, 140, 0.92)' : 'rgba(240, 252, 255, 0.88)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tipX, tipY);
          const sagY = fishing.phase === 'reeling' ? (tipY + bobY) * 0.5 : (tipY + 14);
          ctx.quadraticCurveTo((tipX + fishing.bobberX) * 0.5, sagY, fishing.bobberX, bobY);
          ctx.stroke();

          if (isInWater) {
            const ripSpeed = fishing.phase === 'reeling' ? 28 : 16;
            const ripR = 6 + ((time * ripSpeed) % 16);
            ctx.strokeStyle = `rgba(182, 238, 255, ${Math.max(0, 1 - ripR / 24)})`; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(fishing.bobberX, fishing.bobberY + 2, ripR, ripR * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
          }

          drawPixelRect(fishing.bobberX - 4, bobY - 4, 8, 5, '#e84338');
          drawPixelRect(fishing.bobberX - 4, bobY + 1, 8, 4, '#ffffff');
          drawPixelRect(fishing.bobberX - 1, bobY - 7, 2, 3, '#ffe45e');

          if (fishing.phase === 'bite') {
            drawPixelRect(actor.x - 12, actor.y - drawH - 46, 24, 34, '#4a2a14');
            drawPixelRect(actor.x - 10, actor.y - drawH - 44, 20, 30, '#ffe45e');
            drawPixelRect(actor.x - 3, actor.y - drawH - 39, 6, 14, '#7a2e0d');
            drawPixelRect(actor.x - 3, actor.y - drawH - 22, 6, 5, '#7a2e0d');
          }
        }
      }

      if (currentMap !== 'pond' && currentMap !== 'nezha_yard' && currentMap !== 'nezha_home' && currentMap !== 'park' && currentMap !== 'snack_street' && !(fishing.active && (fishing.phase === 'bite' || fishing.phase === 'charging' || fishing.phase === 'reeling'))) {
        drawEmoteBubble(isSleepingInBed ? (actor.x - 6) : actor.x, actor.y - drawH + (isSleepingInBed ? 8 : -4), mood, activity);
      }
    }

    function drawRuiTag(cx, ty) {
      const tagW = 24;
      const tx = Math.round(cx - tagW / 2);
      const y0 = Math.round(ty);
      drawPixelRect(tx, y0, tagW, 14, 'rgba(92, 46, 62, 0.84)');
      drawPixelRect(tx + 1, y0 + 1, tagW - 2, 12, '#fff3f6');
      ctx.fillStyle = '#73314a';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('蕊', Math.round(cx), y0 + 7.5);
    }

    function drawRui(st) {
      const outfitId = (st && st.outfit) || 'butler';
      const activity = (st && st.activity) || 'writing';
      // Skip standalone draw when rendered directly inside couple bed / swing / balcony tea / kitchen dining / park seats
      if (currentMap === 'interior' && activity === 'sleeping' && !actor.moving && Math.hypot(actor.x - 646, actor.y - 356) < 28) return;
      if (currentMap === 'farm' && swingState.sitting) return;
      if (currentMap === 'balcony' && balconySeat.kind === 'tea') return;
      if (currentMap === 'kitchen' && kitchenState.phase === 'eating') return;
      if (currentMap === 'park' && (parkState.seat === 'bench' || parkState.seat === 'picnic' || parkState.seat === 'swing' || parkState.seat === 'laowu')) return;

      const sprite = images['rui_' + outfitId] || images.rui_default || images.rui_butler;
      if (!sprite || !sprite.complete || !sprite.naturalWidth) return;

      const isFarmLedge = (currentMap === 'farm' && rui.y < 290);
      const baseH = currentMap === 'interior' ? 113 : (currentMap === 'kitchen' ? 109 : (currentMap === 'balcony' ? 107 : (currentMap === 'pond' ? 102 : (currentMap === 'nezha_home' ? 98 : (currentMap === 'nezha_yard' ? 96 : ((currentMap === 'park' || currentMap === 'snack_street') ? 88 : (isFarmLedge ? 71 : 94)))))));
      const scale = baseH / sprite.naturalHeight;
      const drawW = Math.round(sprite.naturalWidth * scale);
      const drawH = Math.round(baseH);

      let ox = 0, oy = 0, rot = 0;
      if (rui.moving) {
        oy = -Math.abs(Math.sin(rui.walkPhase)) * 7;
        rot = Math.sin(rui.walkPhase) * 0.055;
      } else if (rui.reactType === 'cheer' || rui.cheerTimer > 0) {
        oy = -Math.abs(Math.sin(time * 14)) * 9;
        rot = Math.sin(time * 14) * 0.09;
      } else if (rui.reactType === 'love') {
        oy = -Math.abs(Math.sin(time * 11)) * 6;
        rot = Math.sin(time * 10) * 0.06;
      } else if (currentMap === 'pond' && fishing.active) {
        oy = -Math.abs(Math.sin(time * (fishing.phase === 'reeling' ? 9.5 : 5.2))) * (fishing.phase === 'reeling' ? 4.5 : 2.5);
        rot = Math.sin(time * 6.0) * 0.04;
      } else if (currentMap === 'nezha_home' && nezhaState.sofaSitting) {
        oy = Math.sin(time * 10 + 0.9) * 1.2;
      } else if (currentMap === 'snack_street' && snackState.eating.active && snackState.eating.phase !== 'walking') {
        oy = snackState.eating.phase === 'finished' ? -Math.abs(Math.sin(time * 7 + 0.6)) * 3.5 : Math.sin(time * 9.5 + 0.8) * 1.8;
        rot = Math.sin(time * 5.2 + 0.9) * 0.035;
      } else {
        oy = Math.sin(time * 2.9 + 1.2) * 1.8;
      }

      ctx.fillStyle = 'rgba(26, 38, 22, 0.32)';
      ctx.beginPath(); ctx.ellipse(rui.x, rui.y - 2, drawW * 0.35, 6.5, 0, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.translate(Math.round(rui.x + ox), Math.round(rui.y + oy));
      if (rot !== 0) ctx.rotate(rot);
      if (rui.facing < 0) ctx.scale(-1, 1);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sprite, Math.round(-drawW / 2), Math.round(-drawH), drawW, drawH);

      if (rui.reactType === 'love' || rui.reactType === 'shy') {
        ctx.fillStyle = 'rgba(255, 110, 150, 0.58)';
        ctx.fillRect(Math.round(-drawW * 0.22), Math.round(-drawH * 0.62), 9, 5);
        ctx.fillRect(Math.round(drawW * 0.09), Math.round(-drawH * 0.62), 9, 5);
      }
      ctx.restore();

      // Tiny pixel gamepad held by Rui while gaming together on Nezha's guest beanbag!
      if (currentMap === 'nezha_home' && nezhaState.sofaSitting) {
        const gx = Math.round(rui.x - 16), gy = Math.round(rui.y - 42 + oy);
        drawPixelRect(gx, gy, 15, 8, '#232833');
        drawPixelRect(gx + 2, gy + 2, 4, 4, '#ff7ca3');
        drawPixelRect(gx + 9, gy + 2, 4, 4, '#70e0a8');
      }

      // Tiny companion vibe icon above Rui during key scenes (fishing cheer / cooking aroma / quiet study / stargazing)
      if (!rui.moving && (
        (currentMap === 'farm' && fishing.active) ||
        (currentMap === 'kitchen' && kitchenState.phase === 'cooking') ||
        (currentMap === 'balcony' && (telescopeGlint > 0 || Math.hypot(actor.x - 564, actor.y - 396) < 34))
      )) {
        const bx = Math.round(rui.x);
        const by = Math.round(rui.y - drawH - 12 + Math.sin(time * 4 + 0.8) * 2.5);
        const icon = (currentMap === 'farm' && fishing.active)
          ? (fishing.phase === 'caught' ? '🎉' : '💗')
          : (currentMap === 'kitchen' ? '😋' : '✨');
        drawPixelRect(bx - 12, by - 11, 24, 18, '#5a3544');
        drawPixelRect(bx - 11, by - 10, 22, 16, '#fff8f9');
        ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(icon, bx, by - 1);
      }

      drawRuiTag(rui.x, rui.y + 3);
    }

    function drawSingleCat(c) {
      const im = images['cat_' + c.id];
      if (!im || !im.complete || !im.naturalWidth) return;
      const isFarmLedge = currentMap === 'farm' && c.y < 290;
      const targetH = currentMap === 'interior' ? 56 : (currentMap === 'kitchen' ? 54 : (currentMap === 'balcony' ? 54 : (isFarmLedge ? 42 : 50)));
      const scale = targetH / im.naturalHeight;
      const dw = Math.round(im.naturalWidth * scale), dh = Math.round(targetH);

      const walking = Math.hypot(c.tx - c.x, c.ty - c.y) > 3;
      const routine = getCatRoutine(c);
      const floatY = c.id === 'xiaoman' ? (Math.sin(time * 3.4) * 5 - 4) : 0;
      const hopY = c.hop > 0 ? -Math.sin(c.hop * Math.PI) * 18 : 0;
      const walkBob = walking ? -Math.abs(Math.sin(time * 12)) * 4 : 0;
      const rubOx = c.rubRuiTimer > 0 ? Math.sin(time * 14) * 3.5 : 0;

      ctx.fillStyle = c.id === 'xiaoman' ? 'rgba(255, 224, 120, 0.45)' : 'rgba(26, 38, 22, 0.30)';
      ctx.beginPath(); ctx.ellipse(c.x + rubOx, c.y - 1, dw * 0.38, 5, 0, 0, Math.PI * 2); ctx.fill();

      if (c.id === 'xiaoman') {
        const sx = c.x + Math.cos(time * 2.5) * 20, sy = c.y - dh * 0.55 + Math.sin(time * 3.2) * 10;
        drawPixelRect(sx - 3, sy, 6, 2, '#fff5a8'); drawPixelRect(sx - 1, sy - 2, 2, 6, '#fff5a8');
      }

      ctx.save();
      const restPose = (catRestIndex(c) >= 0 || routine === 'night_cozy' || routine === 'rain_shelter') && !(c.hop > 0) && !walking;
      ctx.translate(Math.round(c.x + rubOx), Math.round(c.y + floatY + hopY + walkBob));
      if (c.facing < 0) ctx.scale(-1, 1);

      if (!walking && !(c.hop > 0)) {
        if (c.stretchTimer > 0) {
          // Morning adorable front stretch!
          const stAmt = Math.sin((c.stretchTimer / 2.1) * Math.PI);
          ctx.scale(1 + stAmt * 0.19, 1 - stAmt * 0.16);
        } else if (routine === 'sunny_roll' && c.id !== 'xiaoman') {
          // Afternoon sunny belly-roll gentle rock!
          ctx.rotate(Math.sin((c.rollPhase || 0)) * 0.18);
          ctx.scale(1.05, 0.90);
        } else if (restPose) {
          ctx.scale(1.06, 0.86 + Math.sin(time * 1.8) * 0.015);
        }
      }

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

    // v28/v29/v30/v31 Shared Couple Pixel Umbrella when raining or snowing outdoors!
    function drawSharedUmbrella() {
      if (weather !== 'rainy' && weather !== 'snowy') return;
      if (currentMap !== 'farm' && currentMap !== 'balcony' && currentMap !== 'pond' && currentMap !== 'nezha_yard' && currentMap !== 'park' && currentMap !== 'snack_street') return;
      if (currentMap === 'farm' && swingState.sitting) return;
      if (currentMap === 'balcony' && balconySeat.kind === 'chair') return;
      if (currentMap === 'park' && (parkState.seat === 'swing' || parkState.seat === 'bench' || parkState.seat === 'picnic' || parkState.seat === 'laowu')) return;

      const dist = Math.hypot(actor.x - rui.x, actor.y - rui.y);
      const ux = dist < 110 ? Math.round((actor.x + rui.x) * 0.5) : Math.round(actor.x);
      const baseRefY = dist < 110 ? Math.min(actor.y, rui.y) : actor.y;
      const bob = Math.sin(time * (actor.moving ? 10 : 3.2)) * 2;
      const canopyY = Math.round(baseRefY - (currentMap === 'balcony' ? 116 : (currentMap === 'pond' ? 110 : 104)) + bob);
      const handleBotY = Math.round(baseRefY - 46 + bob);

      // Wooden umbrella shaft & curved J-handle
      drawPixelRect(ux - 1, canopyY - 6, 3, handleBotY - canopyY + 6, '#5c3417');
      drawPixelRect(ux, canopyY - 6, 1, handleBotY - canopyY + 6, '#a66b38');
      drawPixelRect(ux - 5, handleBotY - 1, 6, 3, '#5c3417');
      drawPixelRect(ux - 5, handleBotY - 4, 2, 4, '#5c3417');

      // Lush sage-green & cream striped dome canopy (generously covers both Chongbao & Rui!)
      const rx = dist < 110 ? 52 : 34;
      const ry = 20;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ux, canopyY + 4, rx + 2, ry + 2, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = '#2d4732';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(ux, canopyY + 4, rx, ry, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = '#6ba873';
      ctx.fill();

      // Cream alternate center & side panels
      ctx.beginPath();
      ctx.ellipse(ux, canopyY + 4, rx * 0.52, ry - 1, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = '#f5eed8';
      ctx.fill();

      // Top highlight sheen + snow dusting in snowy weather + brass finial tip
      ctx.beginPath();
      ctx.ellipse(ux - rx * 0.25, canopyY - 4, rx * 0.35, 5, -0.15, Math.PI, Math.PI * 2);
      ctx.fillStyle = weather === 'snowy' ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 255, 255, 0.32)';
      ctx.fill();
      drawPixelRect(ux - 2, canopyY - ry - 2, 4, 6, '#e6b85c');

      // Scalloped bottom hem
      for (let sx = -rx + 4; sx < rx - 4; sx += 12) {
        drawPixelRect(ux + sx, canopyY + 3, 8, 3, '#4c8054');
      }
      ctx.restore();
    }

    // v31 Four-Season Visual Overlay (Spring blossoms, Summer lush glow, Autumn maple leaves, Winter snow caps — pure overlay, base maps untouched!)
    function drawSeasonalOverlay(visL, visT, visR, visB) {
      const isOut = (currentMap === 'farm' || currentMap === 'balcony' || currentMap === 'pond' || currentMap === 'nezha_yard' || currentMap === 'park' || currentMap === 'snack_street');
      if (!isOut) return;

      ctx.save();
      const tintMul = ((currentMap === 'nezha_yard' && getNezhaYardImg()) || (currentMap === 'park' && getParkImg()) || (currentMap === 'snack_street' && getSnackImg())) ? 0.24 : 1.0;
      // Subtle harmonious seasonal color atmosphere
      if (season === 'spring') {
        ctx.fillStyle = `rgba(195, 245, 200, ${(0.045 * tintMul).toFixed(3)})`;
        ctx.fillRect(visL, visT, visR - visL, visB - visT);
      } else if (season === 'summer') {
        ctx.fillStyle = `rgba(255, 236, 150, ${(0.05 * tintMul).toFixed(3)})`;
        ctx.fillRect(visL, visT, visR - visL, visB - visT);
      } else if (season === 'autumn') {
        ctx.fillStyle = `rgba(232, 138, 48, ${(0.105 * tintMul).toFixed(3)})`;
        ctx.fillRect(visL, visT, visR - visL, visB - visT);
      } else if (season === 'winter') {
        ctx.fillStyle = `rgba(182, 214, 245, ${(0.13 * tintMul).toFixed(3)})`;
        ctx.fillRect(visL, visT, visR - visL, visB - visT);
      }

      // Winter Snow Caps Overlay on farm cottage roof/eaves, balcony railing, & pond bank (strictly Canvas overlay — base WebPs untouched!)
      if (season === 'winter') {
        if (currentMap === 'farm') {
          // 1. Main cottage gable roof snow blanket (exact world-coord polygon matching map_farm.webp & map_farm_portrait.webp!)
          // Left roof slope: peak (322,24) -> top-left (239,106) -> left-eave (239,144) -> front-apex (315,82)
          ctx.fillStyle = 'rgba(244, 250, 255, 0.78)';
          ctx.beginPath();
          ctx.moveTo(321, 24);
          ctx.lineTo(240, 105);
          ctx.lineTo(240, 140);
          ctx.lineTo(315, 78);
          ctx.closePath();
          ctx.fill();
          // Right roof slope: peak (322,24) -> right-eave-top (398,103) -> right-eave-bot (398,142) -> front-apex (315,78)
          ctx.fillStyle = 'rgba(232, 244, 255, 0.74)';
          ctx.beginPath();
          ctx.moveTo(322, 24);
          ctx.lineTo(398, 103);
          ctx.lineTo(398, 140);
          ctx.lineTo(315, 78);
          ctx.closePath();
          ctx.fill();
          // Crisp snow ridge crest & scalloped front gable eaves
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(239, 146);
          ctx.lineTo(315, 83);
          ctx.lineTo(397, 148);
          ctx.stroke();
          ctx.strokeStyle = 'rgba(176, 206, 232, 0.62)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(241, 150);
          ctx.lineTo(315, 88);
          ctx.lineTo(396, 152);
          ctx.stroke();

          // 2. Right side-wing shingle roof snow blanket (x=402..516 top ridge -> x=399..504 eave)
          ctx.fillStyle = 'rgba(242, 249, 255, 0.76)';
          ctx.beginPath();
          ctx.moveTo(401, 106);
          ctx.lineTo(516, 106);
          ctx.lineTo(504, 150);
          ctx.lineTo(399, 150);
          ctx.closePath();
          ctx.fill();
          // Soft icy eave edge on side-wing roof
          drawPixelRect(399, 149, 106, 4, 'rgba(252, 254, 255, 0.88)');
          drawPixelRect(399, 153, 106, 2, 'rgba(176, 206, 232, 0.58)');
          // Right gable side-wing overhang snow strip
          ctx.strokeStyle = 'rgba(248, 252, 255, 0.85)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(516, 106);
          ctx.lineTo(532, 134);
          ctx.stroke();

          // 3. Chimney rim snow cap (exact chimney x=360..377, y=52..57)
          drawPixelRect(359, 52, 19, 5, 'rgba(248, 252, 255, 0.92)');
          drawPixelRect(360, 57, 17, 2, 'rgba(182, 210, 236, 0.7)');

          // 4. Subtle snow frosting on porch handrail (blends organically!)
          drawPixelRect(216, 234, 166, 3, 'rgba(244, 250, 255, 0.72)');
          // Gentle radial frost glow in meadow corners (no hard sticker edges!)
          const frostZones = [[90, 210, 68], [720, 170, 74], [118, 558, 66], [690, 560, 72]];
          frostZones.forEach(fz => {
            const fg = ctx.createRadialGradient(fz[0], fz[1], 4, fz[0], fz[1], fz[2]);
            fg.addColorStop(0, 'rgba(244, 251, 255, 0.34)');
            fg.addColorStop(1, 'rgba(244, 251, 255, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath(); ctx.arc(fz[0], fz[1], fz[2], 0, Math.PI * 2); ctx.fill();
          });
        } else if (currentMap === 'balcony') {
          // Crisp snow ridge along balcony wooden handrail
          drawPixelRect(72, 266, 656, 6, 'rgba(245, 250, 255, 0.84)');
          drawPixelRect(72, 272, 656, 3, 'rgba(205, 226, 244, 0.65)');
        } else if (currentMap === 'pond') {
          // Frosty snow drifts along pier posts and grassy shoreline
          ctx.fillStyle = 'rgba(244, 250, 255, 0.72)';
          ctx.beginPath(); ctx.ellipse(122, 314, 52, 14, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(164, 542, 68, 16, 0, 0, Math.PI * 2); ctx.fill();
          drawPixelRect(226, 362, 148, 5, 'rgba(245, 250, 255, 0.68)');
        }
      }

      // Drifting Spring Blossom Petals & Autumn Maple Leaves (zero alloc!)
      if ((season === 'spring' || season === 'autumn') && weather !== 'rainy' && weather !== 'snowy') {
        const springCols = ['#ffd0e0', '#ffe3ec', '#ffb8d0'];
        const autumnCols = ['#e65c2e', '#f0942b', '#c93824'];
        const cols = season === 'spring' ? springCols : autumnCols;
        for (let i = 0; i < seasonLeaves.length; i++) {
          const lf = seasonLeaves[i];
          ctx.save();
          ctx.translate(Math.round(lf.x), Math.round(lf.y));
          ctx.rotate(Math.sin(lf.phase) * 0.75);
          if (season === 'spring') {
            drawPixelRect(-3, -2, 6, 3, cols[lf.kind]);
            drawPixelRect(-1, -1, 2, 1, '#fff6f9');
          } else {
            drawPixelRect(-4, -2, 7, 4, cols[lf.kind]);
            drawPixelRect(-2, -3, 3, 2, '#ffd05c');
          }
          ctx.restore();
        }
      }
      ctx.restore();
    }

    // v28/v31 Lightweight 5-State Weather Overlay (sunny / cloudy / rainy / snowy / foggy; outdoors + windowpanes indoors!)
    function drawWeatherOverlay(visL, visT, visR, visB) {
      if (weather === 'sunny') return;

      // Helper for indoor windowpanes (rain streaks or falling snow)
      function drawIndoorWindowWeather(wx, wy, ww, wh) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(wx, wy, ww, wh);
        ctx.clip();
        if (weather === 'rainy') {
          ctx.fillStyle = 'rgba(65, 105, 145, 0.16)';
          ctx.fillRect(wx, wy, ww, wh);
          ctx.strokeStyle = 'rgba(210, 238, 255, 0.52)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          for (let i = 0; i < 14; i++) {
            const rx = wx + 2 + ((i * 29 + time * 18) % Math.max(20, ww - 4));
            const ry = wy + ((i * 23 + time * 165) % Math.max(20, wh));
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - 3, ry + 9);
          }
          ctx.stroke();
        } else if (weather === 'snowy') {
          ctx.fillStyle = 'rgba(175, 208, 238, 0.14)';
          ctx.fillRect(wx, wy, ww, wh);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          for (let i = 0; i < 16; i++) {
            const sx = wx + ((i * 27 + Math.sin(time * 1.4 + i) * 10 + time * 8) % Math.max(20, ww));
            const sy = wy + ((i * 19 + time * 26) % Math.max(20, wh));
            ctx.fillRect(Math.round(sx), Math.round(sy), 3, 3);
          }
        } else if (weather === 'foggy') {
          ctx.fillStyle = 'rgba(225, 236, 240, 0.24)';
          ctx.fillRect(wx, wy, ww, wh);
        } else if (weather === 'cloudy') {
          ctx.fillStyle = 'rgba(120, 140, 165, 0.12)';
          ctx.fillRect(wx, wy, ww, wh);
        }
        ctx.restore();
      }

      if (currentMap === 'nezha_home') {
        if (nezhaState.curtainPos > 0.08) drawIndoorWindowWeather(288, 92, 228, 162);
        return;
      }
      if (currentMap === 'interior') {
        if (curtainClosedAmt < 0.92) drawIndoorWindowWeather(144, 96, 114, 86);
        return;
      }
      if (currentMap === 'kitchen') {
        drawIndoorWindowWeather(584, 90, 120, 136);
        return;
      }

      // Outdoor weather atmospheres (farm, balcony, pond, nezha_yard)
      ctx.save();
      if (weather === 'cloudy') {
        ctx.fillStyle = dayTime === 'night' ? 'rgba(26, 36, 58, 0.14)' : 'rgba(124, 148, 170, 0.14)';
        ctx.fillRect(visL, visT, visR - visL, visB - visT);
        ctx.restore();
        return;
      }

      if (weather === 'foggy') {
        ctx.fillStyle = dayTime === 'night' ? 'rgba(145, 168, 192, 0.18)' : 'rgba(230, 239, 242, 0.24)';
        ctx.fillRect(visL, visT, visR - visL, visB - visT);
        // Soft drifting horizontal mist ribbons
        for (let i = 0; i < 4; i++) {
          const mx = ((time * (12 + i * 4) + i * 230) % (MAP_W + 320)) - 160;
          const my = 140 + i * 115 + Math.sin(time * 0.5 + i) * 14;
          const mg = ctx.createRadialGradient(mx, my, 12, mx, my, 180);
          mg.addColorStop(0, dayTime === 'night' ? 'rgba(186, 206, 226, 0.20)' : 'rgba(248, 252, 255, 0.34)');
          mg.addColorStop(1, 'rgba(248, 252, 255, 0)');
          ctx.fillStyle = mg;
          ctx.fillRect(mx - 180, my - 56, 360, 112);
        }
        ctx.restore();
        return;
      }

      if (weather === 'snowy') {
        ctx.fillStyle = dayTime === 'night' ? 'rgba(32, 52, 86, 0.14)' : 'rgba(210, 230, 248, 0.12)';
        ctx.fillRect(visL, visT, visR - visL, visB - visT);
        for (let i = 0; i < snowFlakes.length; i++) {
          const sf = snowFlakes[i];
          const sx = Math.round(sf.x), sy = Math.round(sf.y);
          ctx.fillStyle = (i % 3 === 0) ? 'rgba(255, 255, 255, 0.92)' : 'rgba(232, 244, 255, 0.78)';
          ctx.fillRect(sx, sy, sf.r, sf.r);
          if (sf.r >= 3) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
            ctx.fillRect(sx - 1, sy + 1, 5, 1);
          }
        }
        ctx.restore();
        return;
      }

      // Rainy: cool gentle misty tint + diagonal streaks + ripples!
      ctx.fillStyle = dayTime === 'night' ? 'rgba(22, 42, 74, 0.18)' : 'rgba(92, 136, 174, 0.14)';
      ctx.fillRect(visL, visT, visR - visL, visB - visT);

      if (currentMap === 'farm' || currentMap === 'pond' || currentMap === 'nezha_yard') {
        for (let i = 0; i < rainRipples.length; i++) {
          const rp = rainRipples[i];
          const p = rp.t / rp.dur;
          const a = Math.max(0, (1 - p) * 0.58);
          const rx = currentMap === 'pond' ? (350 + ((rp.x * 1.1 + i * 47) % 330)) : (currentMap === 'nezha_yard' ? (128 + ((rp.x + i * 41) % 150)) : rp.x);
          const ry = currentMap === 'pond' ? (235 + ((rp.y * 0.8 + i * 37) % 300)) : (currentMap === 'nezha_yard' ? (326 + ((rp.y + i * 29) % 92)) : rp.y);
          ctx.strokeStyle = `rgba(198, 238, 255, ${a.toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(rx, ry, 4 + p * 15, 2 + p * 6.5, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.strokeStyle = dayTime === 'night' ? 'rgba(182, 218, 255, 0.44)' : 'rgba(222, 244, 255, 0.58)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < rainDrops.length; i++) {
        const rd = rainDrops[i];
        ctx.moveTo(rd.x, rd.y);
        ctx.lineTo(rd.x - rd.len * 0.24, rd.y + rd.len);
      }
      ctx.stroke();
      ctx.restore();
    }

    function drawDayNightLighting(visL, visT, visR, visB) {
      const weatherBeamMul = weather === 'rainy' ? 0.32 : (weather === 'snowy' ? 0.42 : (weather === 'cloudy' || weather === 'foggy' ? 0.55 : 1.0));
      const beamK = Math.max(0.12, 1 - curtainClosedAmt * 0.85) * weatherBeamMul;
      // v23: Soft warm dim wash inside the cabin when cream-linen curtains are drawn shut
      if (currentMap === 'interior' && curtainClosedAmt > 0.04) {
        const dimA = curtainClosedAmt * ((dayTime === 'day' || dayTime === 'morning') ? 0.17 : 0.10);
        ctx.fillStyle = `rgba(38, 22, 12, ${dimA.toFixed(3)})`;
        const b = isPortraitView() ? getActiveBounds() : { x: 0, y: 0, w: MAP_W, h: MAP_H };
        ctx.fillRect(b.x, b.y, b.w, b.h);
      }

      // v31 Smooth 24-hour continuous sky/atmosphere interpolation driven by gameMinutes (0..1439)
      const h = (gameMinutes % 1440) / 60;
      const washTop = isPortraitView() ? visT : Math.max(0, visT);
      let dawnW = 0, sunsetW = 0, nightW = 0;
      if (h >= 5 && h < 8) {
        // 05:00 -> 08:00: night smoothly lifts into rose-gold dawn then bright morning
        nightW = Math.max(0, (6.0 - h) / 1.0) * 0.72;
        dawnW = Math.sin(Math.min(1, Math.max(0, (h - 5.0) / 3.0)) * Math.PI);
      } else if (h >= 16.5 && h < 20.0) {
        // 16:30 -> 20:00: golden sunset smoothly deepens into cozy starry night
        if (h < 18.6) {
          sunsetW = Math.min(1, (h - 16.5) / 1.4);
        } else {
          sunsetW = Math.max(0, (20.0 - h) / 1.4);
          nightW = Math.min(1, (h - 18.4) / 1.4);
        }
      } else if (h >= 20.0 || h < 5.0) {
        nightW = 1.0;
      }

      if (dawnW > 0.02) {
        ctx.fillStyle = `rgba(255, 214, 174, ${(0.12 * dawnW).toFixed(3)})`;
        ctx.fillRect(visL, washTop, visR - visL, visB - washTop);
      }
      if (sunsetW > 0.02) {
        const sMax = (currentMap === 'balcony' || currentMap === 'kitchen') ? 0.15 : 0.19;
        ctx.fillStyle = `rgba(255, 134, 58, ${(sMax * sunsetW).toFixed(3)})`;
        ctx.fillRect(visL, washTop, visR - visL, visB - washTop);
      }
      if (nightW > 0.02) {
        const nMax = currentMap === 'farm'
          ? 0.44
          : (currentMap === 'balcony' ? 0.30 : (currentMap === 'kitchen' ? 0.30 : 0.32));
        ctx.fillStyle = `rgba(18, 26, 62, ${(nMax * nightW).toFixed(3)})`;
        ctx.fillRect(visL, washTop, visR - visL, visB - washTop);
      }

      // Interior sunbeams / sunset beams / moonbeams
      if (currentMap === 'interior' && beamK > 0.14) {
        if (nightW < 0.45 && sunsetW < 0.45) {
          ctx.save();
          const beam = ctx.createLinearGradient(180, 108, 300, 468);
          const colA = dawnW > 0.35 ? '255, 236, 206' : '255, 250, 212';
          beam.addColorStop(0, `rgba(${colA}, ${(0.28 * beamK).toFixed(3)})`);
          beam.addColorStop(0.52, `rgba(${colA}, ${(0.16 * beamK).toFixed(3)})`);
          beam.addColorStop(1, `rgba(${colA}, ${(0.02 * beamK).toFixed(3)})`);
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(142, 110); ctx.lineTo(260, 110); ctx.lineTo(366, 468); ctx.lineTo(146, 468);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = `rgba(255, 253, 224, ${(0.12 * beamK).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(166, 114); ctx.lineTo(228, 114); ctx.lineTo(304, 444); ctx.lineTo(192, 444);
          ctx.closePath(); ctx.fill();
          for (let i = 0; i < 6; i++) {
            const mx = 174 + i * 24 + Math.sin(time * 0.7 + i * 2.1) * 9;
            const my = 166 + i * 42 + Math.cos(time * 0.55 + i * 1.7) * 7;
            const ma = (0.28 + 0.34 * (0.5 + 0.5 * Math.sin(time * 1.9 + i * 1.3))) * beamK;
            drawPixelRect(mx, my, 3, 3, `rgba(255, 252, 220, ${ma.toFixed(2)})`);
          }
          ctx.restore();
        } else if (sunsetW >= 0.45) {
          ctx.save();
          const sBeam = ctx.createLinearGradient(180, 108, 310, 462);
          sBeam.addColorStop(0, `rgba(255, 188, 118, ${(0.26 * beamK * sunsetW).toFixed(3)})`);
          sBeam.addColorStop(0.55, `rgba(255, 168, 96, ${(0.12 * beamK * sunsetW).toFixed(3)})`);
          sBeam.addColorStop(1, 'rgba(255, 152, 86, 0)');
          ctx.fillStyle = sBeam;
          ctx.beginPath();
          ctx.moveTo(142, 110); ctx.lineTo(260, 110); ctx.lineTo(362, 462); ctx.lineTo(148, 462);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        } else if (nightW >= 0.45) {
          ctx.save();
          const mBeam = ctx.createLinearGradient(180, 108, 300, 444);
          mBeam.addColorStop(0, `rgba(176, 206, 255, ${(0.17 * beamK * nightW).toFixed(3)})`);
          mBeam.addColorStop(0.6, `rgba(154, 188, 248, ${(0.08 * beamK * nightW).toFixed(3)})`);
          mBeam.addColorStop(1, 'rgba(140, 176, 242, 0)');
          ctx.fillStyle = mBeam;
          ctx.beginPath();
          ctx.moveTo(144, 110); ctx.lineTo(258, 110); ctx.lineTo(346, 444); ctx.lineTo(150, 444);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      }

      const glowStr = Math.max(nightW, sunsetW * 0.55);
      if (glowStr > 0.05) {
        const lights = NIGHT_LIGHTS[currentMap] || [];
        if (lights.length) {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          lights.forEach(l => {
            const flicker = 1 + Math.sin(time * 5 + l.x) * 0.04;
            const gr = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.r * flicker);
            gr.addColorStop(0, `rgba(255, 224, 132, ${(0.72 * glowStr).toFixed(2)})`);
            gr.addColorStop(1, 'rgba(255, 190, 90, 0)');
            ctx.fillStyle = gr;
            ctx.beginPath(); ctx.arc(l.x, l.y, l.r * flicker, 0, Math.PI * 2); ctx.fill();
          });
          ctx.restore();
        }

        // Pond & yard fireflies glowing softly at night/sunset (paused in rain/snow/winter)
        if (currentMap === 'farm' && weather !== 'rainy' && weather !== 'snowy' && season !== 'winter') {
          fireflies.forEach(f => {
            const a = (0.32 + 0.68 * (0.5 + 0.5 * Math.sin(f.phase))) * glowStr;
            if (a < 0.25) return;
            ctx.fillStyle = `rgba(220, 255, 128, ${(a * 0.34).toFixed(2)})`;
            ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 3.4, 0, Math.PI * 2); ctx.fill();
            drawPixelRect(f.x - 2, f.y - 2, 4, 4, `rgba(255, 252, 184, ${a.toFixed(2)})`);
          });
        }
      }
    }

    // v29 Full 5-Stage Fishing Map Overlay: Cast Power Bar -> Timing Strike Bar -> Tension+Stamina Reel Gauge -> Catch Badge
    function drawFishingMapOverlay() {
      if (!fishing.active) return;

      if (fishing.phase === 'caught' && fishing.targetFish) {
        const cx = Math.min(650, Math.max(200, fishing.bobberX)), cy = Math.max(120, fishing.catchY - 42);
        const f = fishing.targetFish;
        const isGold = fishing.grade === 'perfect' || f.stars >= 3;
        drawPixelRect(cx - 42, cy - 34, 84, 68, '#4f2b11');
        drawPixelRect(cx - 39, cy - 31, 78, 62, isGold ? '#fff6d6' : '#f4fbec');
        drawPixelFish(ctx, f, cx, cy - 6, 2.2, 1, time * 8);
        ctx.fillStyle = '#4a2810';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`${fishing.caughtCm || f.minCm}cm`, cx, cy + 21);
        return;
      }

      // Centered cleanly above the shimmering pond water in BOTH portrait & landscape!
      const gw = 256;
      const gx = Math.round(isPortraitView() ? 392 : 430);
      const gy = 152;

      if (fishing.phase === 'charging') {
        const gh = 60;
        drawPixelRect(gx - 5, gy - 5, gw + 10, gh + 10, '#3b200d');
        drawPixelRect(gx - 2, gy - 2, gw + 4, gh + 4, '#c78942');
        drawPixelRect(gx, gy, gw, gh, '#7a471e');

        const zDef = CAST_ZONES[fishing.castZone] || CAST_ZONES.mid;
        ctx.fillStyle = fishing.castZone === 'deep' ? '#ffe45e' : '#fff5d6';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`🎣 松开甩杆 · 目标：${zDef.label}`, gx + gw * 0.5, gy + 13);

        const tx = gx + 12, ty = gy + 26, tw = gw - 24, th = 22;
        // 3 color-coded water depth zone bands: Shallow | Mid | Deep
        drawPixelRect(tx, ty, tw * 0.36, th, '#4eb8a6');
        drawPixelRect(tx + tw * 0.36, ty, tw * 0.36, th, '#368ab5');
        drawPixelRect(tx + tw * 0.72, ty, tw * 0.28, th, '#25568f');
        ctx.strokeStyle = '#2b1609'; ctx.lineWidth = 2.5;
        ctx.strokeRect(tx, ty, tw, th);

        // Live power fill glow
        drawPixelRect(tx + 2, ty + 2, Math.max(4, (tw - 4) * fishing.castPower), th - 4, 'rgba(255, 244, 150, 0.55)');
        // Zone labels inside track
        ctx.font = 'bold 10px sans-serif';
        ctx.fillStyle = '#fffdf2';
        ctx.fillText('浅水', tx + tw * 0.18, ty + th * 0.52);
        ctx.fillText('中水', tx + tw * 0.54, ty + th * 0.52);
        ctx.fillText('深水✨', tx + tw * 0.86, ty + th * 0.52);

        // Crisp power cursor needle
        const nx = Math.round(tx + fishing.castPower * tw);
        drawPixelRect(nx - 3, ty - 4, 6, th + 8, '#3b200d');
        drawPixelRect(nx - 1.5, ty - 2, 3, th + 4, '#ffe45e');
        return;
      }

      if (fishing.phase === 'timing') {
        const gh = 58;
        drawPixelRect(gx - 5, gy - 5, gw + 10, gh + 10, '#3b200d');
        drawPixelRect(gx - 2, gy - 2, gw + 4, gh + 4, '#c78942');
        drawPixelRect(gx, gy, gw, gh, '#7a471e');

        const f = fishing.targetFish || FISH_POOL[0];
        const starsStr = '★'.repeat(f.stars || 1);
        ctx.fillStyle = f.stars >= 4 ? '#ffe45e' : '#fff5d6';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`🎯 咬钩时机判定！${starsStr}${weather === 'rainy' ? ' 🌧️加成' : ''}`, gx + gw * 0.5, gy + 13);

        const tx = gx + 12, ty = gy + 26, tw = gw - 24, th = 22;
        const grad = ctx.createLinearGradient(tx, 0, tx + tw, 0);
        grad.addColorStop(0, '#1e4d7a'); grad.addColorStop(0.5, '#2b6ea3'); grad.addColorStop(1, '#1e4d7a');
        ctx.fillStyle = grad;
        ctx.fillRect(tx, ty, tw, th);
        ctx.strokeStyle = '#2b1609'; ctx.lineWidth = 2.5;
        ctx.strokeRect(tx, ty, tw, th);

        const goodL = Math.max(0, fishing.goodCenter - fishing.goodWidth * 0.5);
        const goodW = Math.min(1 - goodL, fishing.goodWidth);
        drawPixelRect(tx + goodL * tw, ty + 2, goodW * tw, th - 4, '#45c458');
        drawPixelRect(tx + goodL * tw + 2, ty + 4, Math.max(2, goodW * tw - 4), th - 8, '#7ae874');

        const perfL = Math.max(0, fishing.goodCenter - fishing.perfectWidth * 0.5);
        const perfW = Math.min(1 - perfL, fishing.perfectWidth);
        drawPixelRect(tx + perfL * tw, ty + 2, perfW * tw, th - 4, '#f5b822');
        drawPixelRect(tx + perfL * tw + 2, ty + 4, Math.max(2, perfW * tw - 4), th - 8, '#fff07a');

        const nx = Math.round(tx + fishing.timingPos * tw);
        drawPixelRect(nx - 4, ty - 4, 8, th + 8, '#3b200d');
        drawPixelRect(nx - 2, ty - 2, 4, th + 4, '#ffffff');
        drawPixelRect(nx - 3, ty - 6, 6, 6, '#e84338');
        drawPixelRect(nx - 1, ty - 5, 2, 2, '#fff5d6');
        return;
      }

      if (fishing.phase === 'reeling') {
        const gh = 84;
        const isDanger = fishing.tension <= 0.08 || fishing.tension >= 0.92;
        const inSafe = (fishing.tension >= fishing.tensionSafeMin && fishing.tension <= fishing.tensionSafeMax);
        drawPixelRect(gx - 5, gy - 5, gw + 10, gh + 10, isDanger ? '#9e261b' : '#3b200d');
        drawPixelRect(gx - 2, gy - 2, gw + 4, gh + 4, isDanger ? '#ff8e53' : '#c78942');
        drawPixelRect(gx, gy, gw, gh, '#7a471e');

        const f = fishing.targetFish || FISH_POOL[0];
        ctx.fillStyle = fishing.surging ? '#ffe45e' : (inSafe ? '#c2ffae' : '#fff5d6');
        ctx.font = 'bold 11.5px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const headerTxt = fishing.surging
          ? `⚡ 鱼儿猛力挣扎中！${'★'.repeat(f.stars || 1)}`
          : (inSafe ? '💚 保持在绿区！鱼儿快累啦' : '⬆️ 按住收线 · 松开泄力');
        ctx.fillText(headerTxt, gx + gw * 0.5, gy + 13);

        // Top Bar: Line Tension Track (Green Safe Sweet-Zone in Middle!)
        const tx = gx + 12, ty = gy + 24, tw = gw - 24, th = 22;
        drawPixelRect(tx, ty, tw, th, '#e07b39');
        const safeL = fishing.tensionSafeMin;
        const safeW = fishing.tensionSafeMax - fishing.tensionSafeMin;
        drawPixelRect(tx + safeL * tw, ty + 1, safeW * tw, th - 2, '#3eb852');
        drawPixelRect(tx + safeL * tw + 2, ty + 3, Math.max(2, safeW * tw - 4), th - 6, '#70e072');
        ctx.strokeStyle = '#2b1609'; ctx.lineWidth = 2.5;
        ctx.strokeRect(tx, ty, tw, th);

        // Tension indicator marker (tiny fish icon + crisp white needle)
        const nx = Math.round(tx + fishing.tension * tw);
        drawPixelRect(nx - 5, ty - 3, 10, th + 6, '#3b200d');
        drawPixelRect(nx - 3, ty - 1, 6, th + 2, inSafe ? '#fffdf0' : '#ffcf5c');

        // Bottom Bar: Fish Stamina (drains from 100% -> 0% to pull fish onto pier!)
        const sy = gy + 56, sh = 14;
        ctx.font = 'bold 10px sans-serif';
        ctx.fillStyle = '#ffe9bd';
        ctx.textAlign = 'left';
        ctx.fillText('🐟 鱼体力', tx, sy - 4);
        ctx.textAlign = 'right';
        ctx.fillText(`${Math.round((1 - fishing.stamina) * 100)}% 上岸`, tx + tw, sy - 4);

        drawPixelRect(tx, sy + 2, tw, sh, '#2e1d10');
        const remW = Math.max(0, Math.round((tw - 4) * fishing.stamina));
        drawPixelRect(tx + 2, sy + 4, remW, sh - 4, fishing.stamina < 0.35 ? '#66db72' : '#4fbbe8');
        drawPixelRect(tx + 2, sy + 4, remW, 4, 'rgba(255,255,255,0.35)');
      }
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
      if (currentMap === 'balcony') {
        if (!isPortraitView()) drawBalconySurroundings(visL, visT, visR, visB);
        else if (visT < -1 || visB > MAP_H + 1) drawWarmTimberVineBorder(visL, visT, visR, visB, { x: 0, y: 0, w: MAP_W, h: MAP_H });
        ctx.drawImage(ensureBalconyStaticCanvas(), 0, 0, MAP_W, MAP_H);
        drawBalconySkyDynamic();
        if (dayTime !== 'night' && weather !== 'rainy' && weather !== 'snowy' && season !== 'winter') {
          butterflies.forEach(b => {
            const by = Math.min(246, b.y);
            const flap = Math.sin(b.phase) > 0 ? 4 : 2;
            drawPixelRect(b.x - flap - 1, by - 2, flap, 3, b.color);
            drawPixelRect(b.x + 1, by - 2, flap, 3, b.wing);
          });
        }
        drawBalconyRailingDecor();
      } else if (currentMap === 'pond') {
        if (!isPortraitView()) drawPondSurroundings(visL, visT, visR, visB);
        else if (visT < -1 || visB > MAP_H + 1) drawWarmTimberVineBorder(visL, visT, visR, visB, { x: 0, y: 0, w: MAP_W, h: MAP_H });
        ctx.drawImage(ensurePondStaticCanvas(), 0, 0, MAP_W, MAP_H);
        drawPondDynamic();
      } else if (currentMap === 'nezha_yard') {
        if (!isPortraitView()) drawNezhaYardSurroundings(visL, visT, visR, visB);
        else if (visT < -1 || visB > MAP_H + 1) drawWarmTimberVineBorder(visL, visT, visR, visB, { x: 0, y: 0, w: MAP_W, h: MAP_H });
        const nyBg = getNezhaYardImg();
        if (nyBg) {
          ctx.drawImage(nyBg, 0, 0, MAP_W, MAP_H);
        } else {
          ctx.drawImage(ensureNezhaYardStaticCanvas(), 0, 0, MAP_W, MAP_H);
        }
        drawNezhaYardDynamic();
      } else if (currentMap === 'nezha_home') {
        if (!isPortraitView()) drawNezhaHomeSurroundings(visL, visT, visR, visB);
        else if (visT < -1 || visB > MAP_H + 1) drawWarmTimberVineBorder(visL, visT, visR, visB, { x: 0, y: 0, w: MAP_W, h: MAP_H });
        ctx.drawImage(ensureNezhaHomeStaticCanvas(), 0, 0, MAP_W, MAP_H);
        drawNezhaHomeDynamic();
      } else if (currentMap === 'park') {
        if (!isPortraitView()) drawParkSurroundings(visL, visT, visR, visB);
        else if (visT < -1 || visB > MAP_H + 1) drawWarmTimberVineBorder(visL, visT, visR, visB, { x: 0, y: 0, w: MAP_W, h: MAP_H });
        const pBg = getParkImg();
        if (pBg) {
          ctx.drawImage(pBg, 0, 0, MAP_W, MAP_H);
        } else {
          drawBgPlaceholder(0, 0, MAP_W, MAP_H);
        }
        drawParkDynamic();
      } else if (currentMap === 'snack_street') {
        if (!isPortraitView()) drawSnackSurroundings(visL, visT, visR, visB);
        else if (visT < -1 || visB > MAP_H + 1) drawWarmTimberVineBorder(visL, visT, visR, visB, { x: 0, y: 0, w: MAP_W, h: MAP_H });
        const sBg = getSnackImg();
        if (sBg) {
          ctx.drawImage(sBg, 0, 0, MAP_W, MAP_H);
        } else {
          drawBgPlaceholder(0, 0, MAP_W, MAP_H);
        }
        drawSnackSignboardsAndProps();
        drawSnackShopkeepersBehindCounters();
      } else if (currentMap === 'kitchen') {
        const kRect = { x: 40, y: 36, w: 720, h: 524 };
        if (imgOk('map_kitchen')) {
          ctx.drawImage(images.map_kitchen, 0, 0, MAP_W, MAP_H);
        } else {
          ctx.drawImage(ensureKitchenStaticCanvas(), 0, 0, MAP_W, MAP_H);
        }
        drawKitchenDynamicWindowAndStove();
        // Draw warm timber-vine frame seamlessly outside the kitchen's actual beveled oak walls (zero dark margin gaps!)
        if (visL < kRect.x - 1 || visT < kRect.y - 1 || visR > kRect.x + kRect.w + 1 || visB > kRect.y + kRect.h + 1) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(visL, visT, visR - visL, visB - visT);
          ctx.rect(kRect.x, kRect.y, kRect.w, kRect.h);
          // Keep bottom return wooden doorway cutout open!
          ctx.rect(212, 536, 120, 64);
          ctx.clip('evenodd');
          drawWarmTimberVineBorder(visL, visT, visR, visB, kRect);
          ctx.restore();
        }
      } else if (isPortraitView()) {
        const b = getActiveBounds();
        if (visT < b.y - 1 || visB > b.y + b.h + 1 || visL < b.x - 1 || visR > b.x + b.w + 1) {
          drawWarmTimberVineBorder(visL, visT, visR, visB, b);
        }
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
        // v23: For landscape interior, flush-join warm timber pilasters right onto the cabin's outer walls (x=46..754), eliminating dark side strips!
        if (currentMap === 'interior' && (visL < 46 || visR > 754)) {
          const iRect = { x: 46, y: 0, w: 708, h: MAP_H };
          ctx.save();
          ctx.beginPath();
          ctx.rect(visL, visT, visR - visL, visB - visT);
          ctx.rect(iRect.x, iRect.y, iRect.w, iRect.h);
          ctx.clip('evenodd');
          drawWarmTimberVineBorder(visL, visT, visR, visB, iRect);
          ctx.restore();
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

      const drawables = [
        { y: actor.y, draw: () => drawChongbao(st) },
        { y: rui.y, draw: () => drawRui(st) }
      ];
      cats.forEach(c => { if (c.zone === currentMap) drawables.push({ y: c.y, draw: () => drawSingleCat(c) }); });
      if (currentMap === 'interior') {
        drawables.push({ y: 344, draw: drawMonstera });
        drawables.push({ y: 410, draw: drawInteriorCatTree });
      } else if (currentMap === 'farm') {
        drawables.push({ y: 184, draw: drawFarmVineArchBack });
        drawables.push({ y: 198, draw: drawFarmVineArchTop });
        drawables.push({ y: 432, draw: () => drawFarmSwing(st) });
        drawables.push({ y: 488, draw: drawFarmScarecrow });
        FARM_LAMPS.forEach(lm => drawables.push({ y: lm.y, draw: () => drawFarmMushroomLamp(lm) }));
      } else if (currentMap === 'balcony') {
        drawables.push({ y: 398, draw: drawBalconyTelescope });
        drawables.push({ y: 438, draw: () => drawBalconyHangingChair(st) });
        drawables.push({ y: 440, draw: () => drawBalconyTeaTable(st) });
        drawables.push({ y: 510, draw: drawBalconyAquarium });
      } else if (currentMap === 'kitchen') {
        drawables.push({ y: 434, draw: () => drawKitchenDiningTable(st) });
      } else if (currentMap === 'nezha_yard') {
        drawables.push({ y: luyeAI.y, draw: drawLuye });
        drawables.push({ y: xiaoheiAI.y, draw: drawXiaohei });
      } else if (currentMap === 'nezha_home') {
        drawables.push({ y: 384, draw: drawNezhaCharacter });
        drawables.push({ y: 382, draw: drawWuxianCharacter });
        drawables.push({ y: 414, draw: drawNezhaHomeGuestSofa });
      } else if (currentMap === 'park') {
        parkCats.forEach(c => drawables.push({ y: c.y, draw: () => drawParkCat(c) }));
        if (parkState.seat === 'bench' || parkState.seat === 'picnic' || parkState.seat === 'swing' || parkState.seat === 'laowu') {
          const seatY = parkState.seat === 'swing' ? 156 : (parkState.seat === 'bench' ? 386 : (parkState.seat === 'laowu' ? 404 : 408));
          drawables.push({ y: seatY, draw: () => drawParkSeatedCouple(st) });
        }
      } else if (currentMap === 'snack_street') {
        if (snackState.beagle.mode === 'walking_away' || snackState.beagle.mode === 'returning') {
          drawables.push({ y: snackState.beagle.y, draw: drawWalkingBeagle });
        }
      }
      drawables.sort((a, b) => a.y - b.y);
      drawables.forEach(d => d.draw());

      if (currentMap === 'farm') drawHomeCatStandoffBubbles();
      if (currentMap === 'park') drawParkLaoWuBubbles();
      if (currentMap === 'snack_street') drawSnackEatingOverlay();
      if (currentMap === 'pond') drawPondForegroundReeds();

      // Shared couple umbrella rendered cleanly above Chongbao & Rui in outdoor rain/snow!
      drawSharedUmbrella();

      // Upgraded vivid 2-wing pixel butterflies fluttering above yard & park flowerbeds!
      if ((currentMap === 'farm' || currentMap === 'park') && dayTime !== 'night' && weather !== 'rainy' && weather !== 'snowy' && season !== 'winter') {
        butterflies.forEach(b => {
          const flap = Math.sin(b.phase) > 0 ? 5 : 2;
          const up = Math.sin(b.phase) > 0 ? -1 : 1;
          drawPixelRect(b.x - flap - 1, b.y - 3 + up, flap, 4, b.color);
          drawPixelRect(b.x - Math.max(2, flap - 1), b.y + 1, Math.max(2, flap - 1), 3, b.wing);
          drawPixelRect(b.x + 1, b.y - 3 + up, flap, 4, b.color);
          drawPixelRect(b.x + 1, b.y + 1, Math.max(2, flap - 1), 3, b.wing);
          if (flap >= 4) {
            drawPixelRect(b.x - 4, b.y - 2 + up, 2, 2, b.dot || '#ffffff');
            drawPixelRect(b.x + 2, b.y - 2 + up, 2, 2, b.dot || '#ffffff');
          }
          drawPixelRect(b.x - 1, b.y - 2, 2, 5, '#4a2b12');
        });
      }

      // Clear door/stairs/pond/portal/town-road navigation signs
      if (currentMap === 'interior') {
        const signY = isPortraitView() ? 666 : 554;
        drawDoorSign(239, signY, '🪜 上阳台');
        drawDoorSign(400, signY, '🍳 去厨房');
        drawDoorSign(561, signY, '🏡 去院子');
      } else if (currentMap === 'farm') {
        drawDoorSign(294, 298, '🪵 回屋里');
        drawDoorSign(712, 248, '🎣 去钓鱼');
        drawDoorSign(676, 118, '🌳 去公园');
        drawDoorSign(216, 570, '🌀 传送法阵·去哪吒家', 'portal');
      } else if (currentMap === 'balcony') {
        drawDoorSign(272, 558, '🪵 回屋里');
      } else if (currentMap === 'kitchen') {
        drawDoorSign(272, 554, '🪵 回屋里');
      } else if (currentMap === 'pond') {
        drawDoorSign(134, 480, '🏡 回院子');
      } else if (currentMap === 'nezha_yard') {
        drawDoorSign(360, 166, '🚪 进屋');
        drawDoorSign(162, 558, '🌀 回小屋', 'portal');
      } else if (currentMap === 'nezha_home') {
        drawDoorSign(152, 558, '🚪 出院子');
      } else if (currentMap === 'park') {
        drawDoorSign(400, 562, '🏡 回小屋');
        drawDoorSign(400, 38, '🎡 敬请期待');
        drawDoorSign(132, 294, '🍢 去小吃街');
        drawDoorSign(668, 294, '🛍️ 敬请期待');
      } else if (currentMap === 'snack_street') {
        drawDoorSign(674, 306, '🌳 回公园');
        drawDoorSign(126, 306, '🎠 敬请期待');
        drawDoorSign(400, 566, '🏮 敬请期待');
      }

      drawSeasonalOverlay(visL, visT, visR, visB);
      drawDayNightLighting(visL, visT, visR, visB);
      drawWeatherOverlay(visL, visT, visR, visB);
      drawDecorGlow();
      drawFarmDecorGlow();
      drawBalconyGlow();
      drawKitchenGlow();
      drawPondGlow();
      drawNezhaYardGlow();
      drawNezhaHomeGlow();
      drawParkGlow();
      drawSnackGlow();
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
      drawFadeOverlay(visL, visT, visR, visB);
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
      pendingBalcony = null;
      scarecrowWobble = 0;
      telescopeGlint = 0;
      exitSwing(true);
      exitBalconySeat(true);
      exitKitchenDining(true);
      exitNezhaSofa(true);
      exitParkSeat(true);
      cancelHomeCatStandoff();
      resetParkLaoWuCycle(4.2);
      callbacks.stopLaoWuSfx();
      resetSnackStateOnLeave();
      resetBlanketState();
      fadeState.phase = 'idle';
      fadeState.alpha = 0;
      fadeState.onMidpoint = null;
      balconyStaticCanvas = null;
      balconyStaticKey = '';
      kitchenStaticCanvas = null;
      pondStaticCanvas = null;
      pondStaticMode = '';
      nezhaYardStaticCanvas = null;
      nezhaYardStaticMode = '';
      nezhaHomeStaticCanvas = null;
      nezhaHomeStaticMode = '';
      tapRipples.length = 0;
      cancelFishing();
    }

    return {
      start, stop, resize: resizeCanvas, refresh, whenMapReady, mapsReady, setMap, setDayTime,
      setSeason, setGameMinutes, setClockState, getClockState,
      setWeather, getWeather: () => weather, setAquariumFish,
      walkToActivity, focusCameraOn: function () {},
      triggerReaction, triggerRuiReaction, triggerBlanketLift, triggerFrameGlow, setFrameRitualReady, spawnPlotFx, spawnBurst,
      setDecorState, getDecorState, setNezhaState, getNezhaState, petXiaohei, toggleNezhaCurtains, cycleNezhaLights, openNezhaFridge, sitNezhaSofa,
      leaveNezhaSofa: exitNezhaSofa,
      fadeTransition: startDoorFade,
      roamCatsShuffle, callCatsToActor, startFishing, beginCastCharge, releaseCastCharge, setBait,
      cancelFishing, setFishingHold, triggerFishingStrike, debugForceCatch, debugSetFishingState, getFishingState, getAvailableFishPool,
      isFishing: () => fishing.active,
      getFishingPhase: () => fishing.phase,
      isSwinging: () => swingState.sitting,
      isBalconySeated: () => !!balconySeat.kind,
      isKitchenBusy: () => kitchenState.phase !== 'idle',
      isKitchenEating: () => kitchenState.phase === 'eating',
      isNezhaSofaSeated: () => nezhaState.sofaSitting,
      isParkSeated: () => !!parkState.seat,
      getParkState: () => ({
        seat: parkState.seat,
        holdingWatermelon: parkState.seat === 'laowu',
        fitnessKind: parkState.fitnessKind,
        laoWuMode: laoWuState.mode,
        laoWuPhase: LAO_WU_PHASES[laoWuState.phaseIdx].id,
        laoWuText: LAO_WU_PHASES[laoWuState.phaseIdx].text,
        laoWuAudioActive: laoWuState.audioActive,
        laoWuCooldown: Number(laoWuState.cooldown.toFixed(1)),
        laoWuStage: { x: laoWuState.stageX, y: laoWuState.stageY },
        parkCats: parkCats.map(c => ({ id: c.id, x: Math.round(c.x), y: Math.round(c.y), activity: c.activity, facing: c.facing })),
        homeDramaActive: homeDrama.active
      }),
      getSnackState: () => ({
        activeShop: snackState.activeShop,
        eating: {
          active: snackState.eating.active,
          shopId: snackState.eating.shopId,
          phase: snackState.eating.phase,
          stage: snackState.eating.stage,
          timer: Number(snackState.eating.timer.toFixed(2)),
          eatTimer: Number(snackState.eating.eatTimer.toFixed(2))
        },
        beagle: {
          tapCount: snackState.beagle.tapCount,
          mode: snackState.beagle.mode,
          x: Math.round(snackState.beagle.x),
          y: Math.round(snackState.beagle.y),
          facing: snackState.beagle.facing,
          timer: Number(snackState.beagle.timer.toFixed(2))
        },
        hajimi: {
          tapCount: snackState.hajimi.tapCount,
          singing: snackState.hajimi.singing,
          lyricIdx: snackState.hajimi.lyricIdx
        }
      }),
      buySnackFood,
      cancelSnackEating,
      debugSetEatingStage,
      setHajimiSinging,
      triggerBeagleWalkOff,
      SNACK_SHOPS,
      triggerParkLaoWu,
      triggerHomeCatStandoff: () => startHomeCatStandoff(true),
      isBusy: () => !!(pendingWater || pendingFarm || pendingBalcony || kitchenState.phase === 'cooking' || kitchenState.phase === 'serving' || actor.moving),
      getRuiPos: () => ({ x: rui.x, y: rui.y, facing: rui.facing, moving: rui.moving }),
      getNezhaNpcPos: () => ({
        luye: { x: Math.round(luyeAI.x), y: Math.round(luyeAI.y), activity: luyeAI.activity, facing: luyeAI.facing },
        xiaohei: { x: Math.round(xiaoheiAI.x), y: Math.round(xiaoheiAI.y), activity: xiaoheiAI.activity, form: nezhaState.xiaoheiForm, facing: xiaoheiAI.facing }
      }),
      getCatsInfo: () => cats.map(c => ({ id: c.id, zone: c.zone, x: Math.round(c.x), y: Math.round(c.y), routine: getCatRoutine(c), calledTimer: Number((c.calledTimer || 0).toFixed(1)) })),
      worldToClient: (wx, wy) => {
        const rect = canvas.getBoundingClientRect();
        const sx = (wx * zoom + offsetX) / (canvas.width / Math.max(1, rect.width));
        const sy = (wy * zoom + offsetY) / (canvas.height / Math.max(1, rect.height));
        return { x: rect.left + sx, y: rect.top + sy };
      },
      getMap: () => currentMap, FISH_POOL, TREASURE_LOOT, BAIT_DEFS, CAST_ZONES
    };
  }

  global.StardewCottageEngine = { create: createEngine, FISH_POOL, BOTTLE_NOTES, TREASURE_LOOT, BAIT_DEFS, CAST_ZONES, drawPixelFish, getFishSpriteDataURL };
})(window);
