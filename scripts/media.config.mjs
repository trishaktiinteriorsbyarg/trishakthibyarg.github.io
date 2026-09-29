// Curated media list for scripts/build-media.mjs.
// Sources live in Archive/ (client originals, git-ignored). Outputs are committed.
//
// Crop windows: `ratio` is the output aspect, `x`/`y` place the window as a fraction
// of the free space (0 = left/top, 1 = right/bottom). Reels (720x1280) carry a logo
// badge in the top 150px on the right, so their windows start below `minTop`.

const BW = 'Archive/InstaReels/BestWork';
const WEDTS = 'Archive/WedTS.mp4';
const REEL = { minTop: 150 };
const WA = 'Archive/WhatsApp Image 2026-09-20 at ';
// Straightened masters written by scripts/straighten.py (verticals corrected, strays removed).
const ST = 'Archive/Straightened/';

export const loops = [
  // Hero film: the only properly shot source (4K gimbal). Full clip, no audio.
  // Rotated to open on the pooja niche seen through a doorway (the cut at 3.37s),
  // the most architectural frame; the Radha-Krishna artwork comes later in the loop.
  { name: 'hero', src: WEDTS, start: 0, end: 10.4, rotate: 3.37, ratio: '16:9', width: 1920, crf: 25, maxrate: 2600, fade: false },
  { name: 'hero-portrait', src: WEDTS, start: 0, end: 10.4, rotate: 3.37, ratio: '4:5', x: 0.5, width: 1080, crf: 26, maxrate: 1300, fade: false },

  // Heritage residence (vid20 / vid22 / vid21).
  { name: 'heritage-panels', src: `${BW}/Video-21919.mp4`, start: 7.5, end: 13.5, ratio: '4:5', y: 0.3, width: 720, ...REEL },
  { name: 'heritage-ceiling', src: `${BW}/Video-21919.mp4`, start: 28.5, end: 34.5, ratio: '4:5', y: 0.5, width: 720, ...REEL },
  { name: 'heritage-wardrobe-open', src: `${BW}/Video-60091.mp4`, start: 12.5, end: 18.8, ratio: '4:5', y: 0.45, width: 720, ...REEL },
  { name: 'heritage-temple', src: `${BW}/Video-60091.mp4`, start: 24.8, end: 28.4, ratio: '4:5', y: 0.4, width: 720, ...REEL },
  // Ivory residence, phone clips (stored sideways).
  { name: 'ivory-corridor', src: 'Archive/WhatsApp Video 2026-09-20 at 19.22.58.mp4', start: 0.2, end: 3.6, ratio: '4:5', y: 0.5, transpose: true },
  { name: 'handover-jaali', src: `${BW}/Video-58284.mp4`, start: 96, end: 102.5, ratio: '4:5', y: 0.4, width: 720, ...REEL },
  // Same griha pravesam reel: a tall wardrobe in reeded glass, no one in frame.
  { name: 'reeded-wardrobe', src: `${BW}/Video-58284.mp4`, start: 50, end: 54.2, ratio: '4:5', y: 0.4, width: 720, ...REEL },
];

export const stills = [
  // Hero posters (from the 4K film).
  { out: 'media/hero-poster.jpg', src: WEDTS, t: 3.45, ratio: '16:9', width: 1920 },
  { out: 'media/hero-poster-portrait.jpg', src: WEDTS, t: 3.45, ratio: '4:5', x: 0.5, width: 1080 },

  // White lacquer residence (4K film frames).
  { out: 'work/white/mural.jpg', src: WEDTS, t: 0.9, ratio: '4:5', x: 0.42, width: 1600 },
  { out: 'work/white/mural-wide.jpg', src: WEDTS, t: 0.9, ratio: '3:2', x: 0.35, width: 2400 },
  { out: 'work/white/flower-wall.jpg', src: WEDTS, t: 1.8, ratio: '4:5', x: 0.5, width: 1600 },
  { out: 'work/white/flower-detail.jpg', src: WEDTS, t: 2.9, ratio: '1:1', x: 0.45, width: 1400 },
  { out: 'work/white/pooja-niche.jpg', src: WEDTS, t: 3.9, ratio: '4:5', x: 0.4, width: 1600 },
  { out: 'work/white/kitchen.jpg', src: WEDTS, t: 4.9, ratio: '3:2', x: 0.5, width: 2400 },
  { out: 'work/white/bedroom.jpg', src: WEDTS, t: 7.0, ratio: '4:5', x: 0.5, width: 1600 },
  { out: 'work/white/bedroom-wide.jpg', src: WEDTS, t: 7.0, ratio: '3:2', x: 0.6, width: 2400 },
  { out: 'work/white/garland-door.jpg', src: WEDTS, t: 8.9, ratio: '4:5', x: 0.35, width: 1600 },
  { out: 'work/white/green-wardrobe.jpg', src: WEDTS, t: 10.0, ratio: '4:5', x: 0.55, width: 1600 },

  // Heritage residence (reel frames, 720 wide max).
  { out: 'work/heritage/wardrobe-wall.jpg', src: `${ST}wardrobe-wall.jpg`, ratio: '4:5', y: 0.1, ...REEL, reel: true },
  { out: 'work/heritage/arch-panel.jpg', src: `${BW}/Video-21919.mp4`, t: 10.5, ratio: '4:5', y: 0.2, width: 720, ...REEL },
  { out: 'work/heritage/peacock-panel.jpg', src: `${BW}/Video-21919.mp4`, t: 16.5, ratio: '4:5', y: 0.35, width: 720, ...REEL },
  { out: 'work/heritage/chhatri-panel.jpg', src: `${BW}/Video-21919.mp4`, t: 18.0, ratio: '4:5', y: 0.3, width: 720, ...REEL },
  { out: 'work/heritage/ceiling.jpg', src: `${BW}/Video-21919.mp4`, t: 30.0, ratio: '4:5', y: 0.5, width: 720, ...REEL },
  // The upper-left of the mandala, framed to leave out the fan and the badge.
  { out: 'work/heritage/ceiling-detail.jpg', src: `${BW}/Video-21919.mp4`, t: 34.5, ratio: '1:1', x: 0, y: 0.1, zoom: 1.4, minTop: 0 },
  { out: 'work/heritage/corner-wardrobes.jpg', src: `${BW}/Video-60091.mp4`, t: 0.1, ratio: '4:5', y: 0.5, width: 720, ...REEL },
  { out: 'work/heritage/tv-unit.jpg', src: `${BW}/Video-60091.mp4`, t: 4.2, ratio: '4:5', y: 0.3, width: 720, ...REEL },
  { out: 'work/heritage/display.jpg', src: `${BW}/Video-60091.mp4`, t: 8.8, ratio: '4:5', y: 0.35, width: 720, ...REEL },
  { out: 'work/heritage/pooja-doors.jpg', src: `${BW}/Video-60091.mp4`, t: 22.5, ratio: '4:5', y: 0.45, width: 720, ...REEL },
  { out: 'work/heritage/temple.jpg', src: `${BW}/Video-60091.mp4`, t: 26.3, ratio: '4:5', y: 0.4, width: 720, ...REEL },
  { out: 'work/heritage/jaali-marigold.jpg', src: `${BW}/Video-58284.mp4`, t: 100.0, ratio: '4:5', y: 0.4, width: 720, ...REEL },

  // Material library close-ups.
  { out: 'materials/painted-panel.jpg', src: `${BW}/Video-21919.mp4`, t: 10.5, ratio: '1:1', x: 0.9, y: 0.35, zoom: 1.15, ...REEL },
  { out: 'materials/brass-plaque.jpg', src: `${BW}/Video-60091.mp4`, t: 21.5, ratio: '1:1', x: 0.1, y: 0.3, zoom: 1.8, width: 720, ...REEL },
  { out: 'materials/carved-walnut.jpg', src: `${BW}/Video-60091.mp4`, t: 3.2, ratio: '1:1', x: 1, y: 0, zoom: 2, width: 720, ...REEL },
  // vid20 carries its badge top-right, vid21 top-left; these windows avoid each.
  // Rectified to a square by straighten.py: the medallion seen straight on.
  { out: 'materials/brass-inlay-ceiling.jpg', src: `${ST}ceiling-medallion.jpg`, ratio: '1:1', reel: true },
  { out: 'materials/jaali.jpg', src: `${BW}/Video-58284.mp4`, t: 100.0, ratio: '1:1', y: 0.35, width: 720, ...REEL },
  { out: 'materials/stencil-ceiling.jpg', src: `${BW}/Video-21919.mp4`, t: 34.5, ratio: '1:1', x: 0, y: 0.1, zoom: 1.4, minTop: 0 },
  { out: 'materials/marble-backsplash.jpg', src: WEDTS, t: 4.9, ratio: '1:1', x: 0.6, y: 0.55, zoom: 2.2, width: 1200 },
  { out: 'materials/lacquer-niche.jpg', src: WEDTS, t: 7.0, ratio: '1:1', x: 0.47, y: 0.45, zoom: 2.4, width: 1200 },
  // Close-ups from other homes, cut from the straightened phone photos.
  { out: 'materials/mint-kitchen.jpg', src: `${ST}mint-kitchen.jpg`, ratio: '1:1', x: 0.55, y: 0.5, zoom: 1.12, width: 1100 },
  { out: 'materials/backlit-glass.jpg', src: `${ST}backlit-pooja.jpg`, ratio: '1:1', x: 0.3, y: 0.42, zoom: 1.5, width: 1000 },

  // Site diary (WhatsApp photos from site, warm monochrome).
  { out: 'diary/pooja-template.jpg', src: `${WA}19.22.34 (1).jpeg`, ratio: '4:5', y: 0.4, mono: true },
  { out: 'diary/wardrobe-carcass.jpg', src: `${WA}19.22.33 (2).jpeg`, ratio: '4:3', y: 0.5, mono: true },
  { out: 'diary/window-seat.jpg', src: `${WA}19.22.34.jpeg`, ratio: '4:5', y: 0.35, mono: true },
  { out: 'diary/brass-inlay-curing.jpg', src: `${WA}19.22.51.jpeg`, ratio: '4:5', y: 0.3, mono: true },
  // One kitchen, fitted then finished (dates unknown); the finished frame stays in colour.
  { out: 'diary/kitchen-1.jpg', src: `${WA}19.22.49 (3).jpeg`, ratio: '5:4', y: 0.25, mono: true },
  { out: 'diary/kitchen-2.jpg', src: `${WA}19.22.46.jpeg`, ratio: '5:4', y: 0.5, mono: true },
  { out: 'diary/kitchen-3.jpg', src: `${WA}19.22.43.jpeg`, ratio: '5:4', y: 0.14 },

  // Also by the studio (other homes, colour).
  { out: 'other/lotus-jaali.jpg', src: `${ST}lotus-jaali.jpg`, ratio: '4:5', y: 0.1 },
  { out: 'other/arch-screens.jpg', src: `${ST}arch-screens.jpg`, ratio: '4:5', y: 0.6 },
  { out: 'other/wood-portal.jpg', src: `${ST}wood-portal.jpg`, ratio: '4:5', y: 0.35 },
  { out: 'other/backlit-pooja.jpg', src: `${ST}backlit-pooja.jpg`, ratio: '4:5', y: 0.55 },
  { out: 'other/champagne-kitchen.jpg', src: `${ST}champagne-kitchen.jpg`, ratio: '4:5', y: 0.5 },
  { out: 'other/champagne-wardrobe.jpg', src: `${ST}champagne-wardrobe.jpg`, ratio: '4:5', y: 0.6 },

  // Drawn and built: one design render (a panel cropped from the studio's render
  // screenshot, visualiser's signature kept) beside the same room from the film.
  { out: 'work/white/drawn-bedroom.jpg', src: `${WA}19.22.57.jpeg`, region: { left: 0, top: 592, width: 738, height: 412 } },
  { out: 'work/white/built-bedroom.jpg', src: WEDTS, t: 7.6, ratio: '16:9', x: 0.5, width: 1600 },
];
