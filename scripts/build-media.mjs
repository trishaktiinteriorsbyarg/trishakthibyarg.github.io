// Builds site media from the client originals in Archive/.
// Run scripts/straighten.py first when a still reads from Archive/Straightened/.
//   node scripts/build-media.mjs            all stills and loops
//   node scripts/build-media.mjs stills     stills only
//   node scripts/build-media.mjs loops      loops only
//   node scripts/build-media.mjs <name>     one loop or still (matched by name/out)
// Needs ffmpeg with libx264 and libvpx-vp9 on PATH.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { loops, stills } from './media.config.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = path.join(ROOT, 'src/assets');
const VIDEO = path.join(ROOT, 'public/video');
const LOOP_POSTERS = path.join(ASSETS, 'loops');
const FADE = 0.5;

const run = (cmd, args, opts = {}) => {
  const r = spawnSync(cmd, args, { maxBuffer: 1 << 30, ...opts });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(' ')}\n${r.stderr?.toString()}`);
  return r.stdout;
};

const probe = (file) => {
  const out = run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0:s=x', file]);
  const [w, h] = out.toString().trim().split('x').map(Number);
  return { w, h };
};

// Largest window of `ratio` inside the usable area, shrunk by `zoom`, placed by x/y.
function windowFor({ w, h }, { ratio, x = 0.5, y = 0.5, zoom = 1, minTop = 0 }) {
  const [rw, rh] = ratio.split(':').map(Number);
  const availH = h - minTop;
  let cw = Math.min(w, (availH * rw) / rh);
  let ch = (cw * rh) / rw;
  cw /= zoom;
  ch /= zoom;
  const even = (n) => Math.floor(n / 2) * 2;
  cw = even(cw);
  ch = even(ch);
  const left = even((w - cw) * x);
  const top = even(minTop + (availH - ch) * y);
  return { cw, ch, left, top };
}

async function buildStill(s) {
  const src = path.join(ROOT, s.src);
  const isPhoto = /\.jpe?g$/i.test(s.src);
  // Photos are read directly; video stills are pulled as a PNG frame at `t`.
  const frame = isPhoto
    ? fs.readFileSync(src)
    : run('ffmpeg', ['-v', 'error', '-ss', String(s.t), '-i', src, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-']);
  const meta = isPhoto ? await sharp(frame).rotate().metadata() : null;
  const dims = isPhoto ? { w: meta.autoOrient?.width ?? meta.width, h: meta.autoOrient?.height ?? meta.height } : probe(src);
  // `region` takes an exact pixel box (render panels inside a screenshot); otherwise ratio/x/y.
  const { cw, ch, left, top } = s.region
    ? { cw: s.region.width, ch: s.region.height, left: s.region.left, top: s.region.top }
    : windowFor(dims, s);
  const outW = Math.min(s.width ?? cw, cw);
  const out = path.join(ASSETS, s.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  let img = sharp(frame).rotate().extract({ left, top, width: cw, height: ch }).resize({ width: outW });
  // Reel frames are soft after Instagram's encode; a light unsharp brings back edges.
  if ((!isPhoto && dims.w <= 1080) || s.reel) img = img.sharpen({ sigma: 0.6 });
  // Site-diary register: warm monochrome, so raw site photos read as a record, not a portfolio.
  if (s.mono) img = img.grayscale().linear(1.06, -6).tint({ r: 238, g: 228, b: 212 });
  await img.jpeg({ quality: 88, mozjpeg: true }).toFile(out);
  console.log('still', s.out, `${outW}x${Math.round((outW * ch) / cw)}`);
}

function buildLoop(l) {
  const src = path.join(ROOT, l.src);
  // Some phone clips are stored sideways with no rotation flag: rotate first,
  // then crop in the upright frame.
  const raw = probe(src);
  const dims = l.transpose ? { w: raw.h, h: raw.w } : raw;
  const { cw, ch, left, top } = windowFor(dims, l);
  const outW = Math.min(l.width ?? cw, cw);
  const D = +(l.end - l.start).toFixed(3);
  const rotate = l.transpose ? 'transpose=1,' : '';
  const base = `${rotate}crop=${cw}:${ch}:${left}:${top},scale=${outW}:-2:flags=lanczos,fps=30,format=yuv420p`;
  // Seamless loop: the clip's first half-second is cross-faded onto its tail,
  // so the last frame matches the first frame of playback.
  // `rotate` starts the loop mid-clip on a hard cut: [rotate..end] then [0..rotate].
  const graph = l.rotate
    ? `[0:v]${base},split[a][b];[a]trim=start=${l.rotate}:end=${D},setpts=PTS-STARTPTS[p];` +
      `[b]trim=start=0:end=${l.rotate},setpts=PTS-STARTPTS[q];[p][q]concat=n=2:v=1:a=0,format=yuv420p[v]`
    : l.fade === false
      ? `[0:v]${base}[v]`
      : `[0:v]${base},split[a][b];[a]trim=start=${FADE}:end=${D},setpts=PTS-STARTPTS[m];` +
        `[b]trim=start=0:end=${FADE},setpts=PTS-STARTPTS[h];[m][h]xfade=transition=fade:duration=${FADE}:offset=${(D - 2 * FADE).toFixed(3)},format=yuv420p[v]`;
  fs.mkdirSync(VIDEO, { recursive: true });
  const input = ['-v', 'error', '-y', '-ss', String(l.start), '-t', String(D), '-i', src, '-filter_complex', graph, '-map', '[v]', '-an'];
  const mp4 = path.join(VIDEO, `${l.name}.mp4`);
  const webm = path.join(VIDEO, `${l.name}.webm`);
  // Handheld reels are motion-heavy; a rate cap keeps each loop near 0.5-0.8 MB.
  const rate = l.maxrate ?? 1000;
  const cap = ['-maxrate', `${rate}k`, '-bufsize', `${rate * 2}k`];
  run('ffmpeg', [...input, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(l.crf ?? 27), ...cap, '-profile:v', 'high', '-movflags', '+faststart', mp4]);
  run('ffmpeg', [...input, '-c:v', 'libvpx-vp9', '-crf', String((l.crf ?? 27) + 11), '-b:v', `${Math.round(rate * 0.8)}k`, ...cap, '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', webm]);
  fs.mkdirSync(LOOP_POSTERS, { recursive: true });
  run('ffmpeg', ['-v', 'error', '-y', '-i', mp4, '-frames:v', '1', '-q:v', '2', path.join(LOOP_POSTERS, `${l.name}.jpg`)]);
  const kb = (f) => Math.round(fs.statSync(f).size / 1024);
  console.log('loop', l.name, `${outW}w ${(l.fade === false ? D : D - FADE).toFixed(1)}s`, `mp4 ${kb(mp4)}KB webm ${kb(webm)}KB`);
}

const arg = process.argv[2];
const pickStills = !arg || arg === 'stills' ? stills : stills.filter((s) => s.out.includes(arg));
const pickLoops = !arg || arg === 'loops' ? loops : loops.filter((l) => l.name === arg);
if (arg !== 'loops') for (const s of pickStills) await buildStill(s);
if (arg !== 'stills') for (const l of pickLoops) buildLoop(l);
