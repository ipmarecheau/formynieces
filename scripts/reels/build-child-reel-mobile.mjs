// Assembles the portrait child reel from record-child-reel-mobile.mjs output:
//   1. drop the cut() stretches (page loads), retime the screencast frames to a
//      constant 30 fps 1080×1920 master (optionally sped by SPEED)
//   2. Piper TTS narration per beat (same voice + pitch/atempo fit as build-audio.mjs)
//      over a soft generated music bed
//   3. encode public/reels/child-reel-mobile.{mp4,webm} + a ~50 KB WebP poster
//
// Usage:  REEL_WORK=<dir> PIPER_VOICE=<onnx> node scripts/reels/build-child-reel-mobile.mjs
// Needs a full ffmpeg/ffprobe on PATH (a static build works) and `python3 -m piper`.

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const WORK = process.env.REEL_WORK ?? join(dir, 'out', 'mobile');
const PUBLIC = join(dir, '../../public/reels');
const AUDIO = join(WORK, 'audio');
mkdirSync(AUDIO, { recursive: true });
const VOICE = process.env.PIPER_VOICE;
const SPEED = Number(process.env.SPEED ?? 1.0);   // >1 plays faster than real time
const FPS = 30;
const POSTER_AT = Number(process.env.POSTER_AT ?? NaN); // seconds into the final reel

const NARRATION = {
  1: 'Sign in, and pick up right where you left off!',
  2: 'Smooth the turtle sets today’s orders — short, clear, and doable.',
  3: 'Your child’s whole curriculum is a map — every skill, an island to conquer!',
  4: 'Every day starts warm — a quick read, and today’s new words.',
  5: 'Learn it hands on, one idea at a time!',
  6: 'Then practise, with instant, kind feedback.',
  7: 'Three first-try wins in a row, and they climb a level!',
  0: 'SmoothSeas. They always know where they’re going!',
};

const frames = JSON.parse(readFileSync(join(WORK, 'frames.json'), 'utf8'));
const cuts = JSON.parse(readFileSync(join(WORK, 'cuts.json'), 'utf8'));
const beats = JSON.parse(readFileSync(join(WORK, 'beats.json'), 'utf8'));

// --- 1. timeline: wall-clock → reel seconds, skipping cut ranges -----------------
const inCut = (t) => cuts.some(([a, b]) => t >= a && t < b);
const t0 = frames.find((f) => !inCut(f.t))?.t ?? frames[0].t;
function reelTime(t) {
  let removed = 0;
  for (const [a, b] of cuts) {
    if (b <= t0) { continue; }
    const a2 = Math.max(a, t0);
    if (t >= b) { removed += b - a2; } else if (t > a2) { removed += t - a2; }
  }
  return (t - t0 - removed) / SPEED;
}

// The frame on screen at each cut end is the last pre-cut frame (stale); fold the first
// frame after a cut in so every segment begins with the fresh page.
const kept = [];
for (let i = 0; i < frames.length; i++) {
  const f = frames[i];
  if (inCut(f.t)) {
    // remember the latest frame inside the cut: it shows the settled new page
    kept.lastCutFrame = f;
    continue;
  }
  if (kept.lastCutFrame) { kept.push({ file: kept.lastCutFrame.file, at: reelTime(f.t) }); kept.lastCutFrame = null; }
  kept.push({ file: f.file, at: reelTime(f.t) });
}
const endAt = reelTime(Math.max(...frames.map((f) => f.t))) + 1.2; // hold the end card so the last line breathes
const list = [];
for (let i = 0; i < kept.length; i++) {
  const next = i + 1 < kept.length ? kept[i + 1].at : endAt;
  const d = Math.max(0, next - kept[i].at);
  if (d <= 0) { continue; }
  list.push(`file '${join(WORK, 'frames', kept[i].file)}'`, `duration ${d.toFixed(4)}`);
}
list.push(`file '${join(WORK, 'frames', kept[kept.length - 1].file)}'`);
writeFileSync(join(WORK, 'concat.txt'), list.join('\n'));

const master = join(WORK, 'master.mp4');
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', join(WORK, 'concat.txt'),
  '-vf', `scale=1080:1920:flags=lanczos,fps=${FPS},format=yuv420p`,
  '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', master], { stdio: 'inherit' });
const probe = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration',
  '-of', 'default=nw=1:nk=1', f]).toString().trim());
const dur = probe(master);
console.log(`master: ${dur.toFixed(2)}s from ${kept.length} frames`);

// --- 2. narration + bed -----------------------------------------------------------
const seen = new Set();
const timeline = [];
for (const b of beats) {
  if (seen.has(b.step)) { continue; }
  seen.add(b.step);
  timeline.push({ step: b.step, at: Math.max(0, Math.round(reelTime(b.t) * 1000) + 150) });
}
for (const { step } of timeline) {
  execFileSync('python3', ['-m', 'piper', '--model', VOICE, '--output_file', join(AUDIO, `beat-${step}.wav`),
    '--length-scale', '0.92', '--noise-w-scale', '0.9', '--sentence-silence', '0.0'],
  { input: NARRATION[step], stdio: ['pipe', 'ignore', 'inherit'] });
}
console.log('narration:', timeline.map((x) => `${x.step}@${(x.at / 1000).toFixed(1)}s`).join(' '));

const bed = join(AUDIO, 'bed.wav');
execFileSync('ffmpeg', ['-y', '-v', 'error',
  '-f', 'lavfi', '-i', `sine=frequency=220:duration=${dur}`,
  '-f', 'lavfi', '-i', `sine=frequency=277.18:duration=${dur}`,
  '-f', 'lavfi', '-i', `sine=frequency=329.63:duration=${dur}`,
  '-filter_complex',
  '[0][1][2]amix=inputs=3:normalize=0,tremolo=f=0.12:d=0.5,aecho=0.8:0.88:800|1200:0.25|0.18,lowpass=f=1100,'
  + `afade=t=in:st=0:d=2,afade=t=out:st=${(dur - 2).toFixed(2)}:d=2,volume=0.09[a]`,
  '-map', '[a]', bed], { stdio: 'inherit' });

const PITCH = 1.06;
const PAD_MS = 200;
const parts = timeline.map(({ step, at }, i) => {
  const clip = probe(join(AUDIO, `beat-${step}.wav`)) * 1000;
  const nextAt = i < timeline.length - 1 ? timeline[i + 1].at : dur * 1000;
  const avail = Math.max(600, nextAt - at - PAD_MS);
  const atempo = Math.min(1.6, Math.max(1.0, clip / avail / PITCH));
  if (clip / PITCH / atempo > avail + 50) { console.warn(`beat ${step}: line overruns its slot`); }
  return `[${2 + i}:a]asetrate=22050*${PITCH},aresample=48000,atempo=${atempo.toFixed(3)},adelay=${at}|${at},volume=1.4[n${i}]`;
});
const filter = [...parts,
  `[1:a]${timeline.map((_, i) => `[n${i}]`).join('')}amix=inputs=${timeline.length + 1}:normalize=0:duration=first[m]`,
  '[m]alimiter=limit=0.95:level=false,aresample=48000[mixed]'].join(';');
const inputs = ['-i', master, '-i', bed, ...timeline.flatMap(({ step }) => ['-i', join(AUDIO, `beat-${step}.wav`)])];

// --- 3. encode deliverables -------------------------------------------------------
const outMp4 = join(PUBLIC, 'child-reel-mobile.mp4');
const outWebm = join(PUBLIC, 'child-reel-mobile.webm');
execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', filter, '-map', '0:v', '-map', '[mixed]',
  '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', process.env.CRF_264 ?? '27',
  '-preset', 'slow', '-tune', 'animation', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', '-shortest', outMp4],
{ stdio: 'inherit' });
execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', filter, '-map', '0:v', '-map', '[mixed]',
  '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', process.env.CRF_VP9 ?? '38', '-row-mt', '1', '-deadline', 'good',
  '-cpu-used', '2', '-pix_fmt', 'yuv420p', '-c:a', 'libopus', '-b:a', '80k', '-shortest', outWebm], { stdio: 'inherit' });

const posterAt = Number.isFinite(POSTER_AT) ? POSTER_AT
  : (timeline.find((x) => x.step === 2)?.at ?? 0) / 1000 + 2.5;
const poster = join(PUBLIC, 'child-reel-mobile-poster.webp');
execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', posterAt.toFixed(2), '-i', master, '-frames:v', '1',
  '-vf', 'scale=540:960:flags=lanczos', '-c:v', 'libwebp', '-quality', process.env.POSTER_Q ?? '72', poster],
{ stdio: 'inherit' });

for (const f of [outMp4, outWebm, poster]) {
  console.log(`${f}  ${(statSync(f).size / 1024).toFixed(0)} KB`);
}
console.log(`reel duration ${probe(outMp4).toFixed(2)}s`);
