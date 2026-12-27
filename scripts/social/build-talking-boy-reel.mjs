import fs from "fs";
import path from "path";
import sharp from "sharp";
import { execFileSync } from "child_process";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const ART = "C:\\Users\\Heman\\.gemini\\antigravity\\brain\\63cea6fd-f36e-4e7a-a7c5-70f8cf850f7b";
const BASE = path.join(ROOT, "public", "social", "india-ai-agents-reality-2027");
const LAYERS = path.join(BASE, "boy-reel-layers");
const AUDIO_DIR = path.join(BASE, "boy-reel-audio");
const TMP = path.join(BASE, "boy-tmp");
const FINAL_MP4 = path.join(BASE, "india-ai-agents-boy-reel.mp4");

const CHAR_SRC = {
  closed: path.join(ART, "indian_tech_creator_3d_1798346569622.jpg"),
  mid: path.join(ART, "indian_tech_creator_3d_slightly_open_1798346654718.jpg"),
  open: path.join(ART, "indian_tech_creator_3d_open_mouth_v2_1798346676977.jpg"),
  blink: path.join(ART, "indian_tech_creator_3d_blink_1798346640848.jpg"),
};

const FPS = 30;

function findBin(name) {
  try {
    execFileSync("where.exe", [name], { stdio: "ignore" });
    return name;
  } catch {
    const local = process.env.LOCALAPPDATA || "";
    const link = path.join(local, "Microsoft", "WinGet", "Links", `${name}.exe`);
    if (fs.existsSync(link)) return link;
    const pkgsDir = path.join(local, "Microsoft", "WinGet", "Packages");
    for (const entry of fs.readdirSync(pkgsDir)) {
      if (!entry.toLowerCase().includes("ffmpeg")) continue;
      for (const sub of fs.readdirSync(path.join(pkgsDir, entry))) {
        const binPath = path.join(pkgsDir, entry, sub, "bin", `${name}.exe`);
        if (fs.existsSync(binPath)) return binPath;
      }
    }
    throw new Error(`Missing ${name}.exe`);
  }
}

function dur(ffprobe, fp) {
  return parseFloat(
    execFileSync(ffprobe, ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", fp], { encoding: "utf8" }).trim()
  );
}

// Compute real audio-RMS energy per 30fps frame from raw PCM!
function computeLipSyncTimeline(ffmpeg, audioPath, totalDur, sceneOffsetFrames) {
  const sampleRate = 16000;
  const pcmBuf = execFileSync(ffmpeg, [
    "-v", "error", "-i", audioPath, "-f", "s16le", "-ac", "1", "-ar", String(sampleRate), "pipe:1",
  ], { maxBuffer: 50 * 1024 * 1024 });

  const totalSamples = Math.floor(pcmBuf.length / 2);
  const samplesPerFrame = Math.floor(sampleRate / FPS);
  const totalFrames = Math.ceil(totalDur * FPS);

  const energies = [];
  for (let f = 0; f < totalFrames; f++) {
    const start = f * samplesPerFrame;
    if (start >= totalSamples) {
      energies.push(0);
      continue;
    }
    const end = Math.min(totalSamples, start + samplesPerFrame);
    let sumSq = 0;
    for (let i = start; i < end; i++) {
      const s = pcmBuf.readInt16LE(i * 2) / 32768;
      sumSq += s * s;
    }
    energies.push(Math.sqrt(sumSq / Math.max(1, end - start)));
  }

  // Normalize energy percentiles for crisp adaptive talking thresholds
  const active = energies.filter((e) => e > 0.008).sort((a, b) => a - b);
  const openThresh = active.length > 5 ? active[Math.floor(active.length * 0.52)] : 0.06;
  const midThresh = active.length > 5 ? active[Math.floor(active.length * 0.16)] : 0.025;

  // Map frame -> state with 2-frame smoothing + natural blink every ~3.4s
  const states = [];
  let lastState = "closed";
  let hold = 0;

  for (let f = 0; f < totalFrames; f++) {
    const gFrame = sceneOffsetFrames + f;
    const isBlink = (gFrame % 104 >= 72 && gFrame % 104 < 76); // 4-frame (~133ms) gentle blink every 3.5s
    if (isBlink) {
      states.push("blink");
      continue;
    }
    const e = energies[f];
    let target = "closed";
    if (e >= openThresh) target = "open";
    else if (e >= midThresh) target = "mid";

    if (target !== lastState && hold >= 2) {
      lastState = target;
      hold = 0;
    } else {
      hold++;
    }
    states.push(lastState);
  }
  return states;
}

function slideY(targetY, startT, slideDur = 0.5, off = 110) {
  return `if(lt(t,${startT}),-400,if(lt(t,${(startT + slideDur).toFixed(2)}),${targetY}-${off}*pow(1-(t-${startT})/${slideDur},3),${targetY}))`;
}
function slideX(targetX, startT, slideDur = 0.5, off = 1080) {
  return `if(lt(t,${startT}),W+${Math.abs(off)},if(lt(t,${(startT + slideDur).toFixed(2)}),${targetX}+${off}*pow(1-(t-${startT})/${slideDur},3),${targetX}))`;
}

async function main() {
  const ffmpeg = findBin("ffmpeg");
  const ffprobe = findBin("ffprobe");
  fs.mkdirSync(TMP, { recursive: true });

  // 1. Prepare crisp pixel-aligned 1080x1920 character PNGs
  const charPng = {};
  for (const [key, src] of Object.entries(CHAR_SRC)) {
    const out = path.join(TMP, `char_${key}.png`);
    await sharp(src).resize(1080, 1920, { fit: "cover", position: "center" }).png().toFile(out);
    charPng[key] = out;
  }
  console.log("Prepared 4 pixel-aligned 1080x1920 character frames.");

  // 2. Build lip-synced audio-matched scene clips
  const scenes = [
    {
      idx: 1, audio: "b1.mp3", sub: "sub-1.png",
      topCards: [
        { file: "top-1a.png", x: 68, y: 178, t: 0.15, dir: "x", off: -1080 },
        { file: "top-1b.png", x: 68, y: 368, t: 1.85, dir: "x", off: 1080 },
      ],
    },
    {
      idx: 2, audio: "b2.mp3", sub: "sub-2.png",
      topCards: [
        { file: "top-2a.png", x: 68, y: 178, t: 0.2, dir: "x", off: 1080 },
        { file: "top-2b.png", x: 68, y: 364, t: 1.9, dir: "x", off: -1080 },
      ],
    },
    {
      idx: 3, audio: "b3.mp3", sub: "sub-3.png",
      topCards: [
        { file: "top-3a.png", x: 68, y: 178, t: 0.2, dir: "x", off: -1080 },
        { file: "top-3b.png", x: 68, y: 364, t: 2.2, dir: "x", off: 1080 },
      ],
    },
    {
      idx: 4, audio: "b4.mp3", sub: "sub-4.png",
      topCards: [
        { file: "top-4a.png", x: 68, y: 178, t: 0.2, dir: "y", off: 90 },
        { file: "top-4b.png", x: 68, y: 412, t: 1.8, dir: "x", off: 1080 },
      ],
    },
  ];

  // Combine all 4 voiceovers & build full continuous lip-sync frame list!
  let globalOffset = 0;
  const fullStates = [];
  const audioListPath = path.join(TMP, "audio_list.txt");
  const audioLines = [];
  const sceneWindows = [];

  for (const sc of scenes) {
    const aPath = path.join(AUDIO_DIR, sc.audio);
    const padSec = sc.idx === 4 ? 0.65 : 0.25;
    const rawDur = dur(ffprobe, aPath);
    const totalDur = rawDur + padSec;
    const states = computeLipSyncTimeline(ffmpeg, aPath, totalDur, globalOffset);
    sceneWindows.push({ ...sc, startT: globalOffset / FPS, totalDur, frames: states.length });
    fullStates.push(...states);
    globalOffset += states.length;

    // Padded scene wav for clean gapless concat
    const wavPath = path.join(TMP, `scene_${sc.idx}.wav`);
    execFileSync(ffmpeg, [
      "-y", "-loglevel", "error", "-i", aPath,
      "-af", `highpass=f=80,acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,apad=pad_dur=${padSec},loudnorm=I=-14:TP=-1.5:LRA=10`,
      "-ar", "48000", "-ac", "2", wavPath,
    ]);
    audioLines.push(`file '${wavPath.replace(/\\/g, "/")}'`);
  }

  fs.writeFileSync(audioListPath, audioLines.join("\n"), "utf8");
  const fullWav = path.join(TMP, "full_voice.wav");
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", audioListPath, "-c", "copy", fullWav]);
  const totalVideoDur = dur(ffprobe, fullWav);

  // Build run-length-encoded concat file for our 30fps lip-sync talking character!
  const frameLines = [];
  let runStart = 0;
  for (let i = 1; i <= fullStates.length; i++) {
    if (i === fullStates.length || fullStates[i] !== fullStates[runStart]) {
      const state = fullStates[runStart];
      const runDur = (i - runStart) / FPS;
      frameLines.push(`file '${charPng[state].replace(/\\/g, "/")}'`);
      frameLines.push(`duration ${runDur.toFixed(6)}`);
      runStart = i;
    }
  }
  frameLines.push(`file '${charPng.closed.replace(/\\/g, "/")}'`);
  const lipConcat = path.join(TMP, "lipsync.txt");
  fs.writeFileSync(lipConcat, frameLines.join("\n"), "utf8");

  console.log(`Built real lip-sync timeline: ${fullStates.length} frames (${totalVideoDur.toFixed(2)}s)!`);

  // Step 3: Render base lip-sync talking character video track
  const baseTrack = path.join(TMP, "base_boy.mp4");
  execFileSync(ffmpeg, [
    "-y", "-loglevel", "error",
    "-f", "concat", "-safe", "0", "-i", lipConcat,
    "-vf", `fps=${FPS},format=yuv420p`,
    "-t", totalVideoDur.toFixed(3),
    "-c:v", "libx264", "-preset", "fast", "-crf", "17",
    baseTrack,
  ]);
  console.log("Rendered base talking-boy track!");

  // Step 4: Composite header + animated floating upper cards + synced subtitles + smooth progress bar + studio audio
  const inputs = [
    "-i", baseTrack,
    "-i", fullWav,
    "-loop", "1", "-t", totalVideoDur.toFixed(3), "-i", path.join(LAYERS, "header.png"),
  ];
  const filterParts = [
    `[0:v][2:v]overlay=0:0[v0]`,
  ];
  let last = "v0";
  let inpIdx = 3;

  for (const sw of sceneWindows) {
    const sT = sw.startT;
    const eT = sw.startT + sw.totalDur;

    // Animated subtitle pill for this scene
    inputs.push("-loop", "1", "-t", totalVideoDur.toFixed(3), "-i", path.join(LAYERS, sw.sub));
    const subNext = `vs_${sw.idx}`;
    filterParts.push(
      `[${last}][${inpIdx}:v]overlay=x=60:y=1635:enable='between(t,${sT.toFixed(2)},${(eT - 0.04).toFixed(2)})'[${subNext}]`
    );
    last = subNext;
    inpIdx++;

    // Animated floating upper cards (strictly above boy's head!)
    for (let ci = 0; ci < sw.topCards.length; ci++) {
      const c = sw.topCards[ci];
      inputs.push("-loop", "1", "-t", totalVideoDur.toFixed(3), "-i", path.join(LAYERS, c.file));
      const cStart = (sT + c.t).toFixed(2);
      const cEnd = (eT - 0.06).toFixed(2);
      const exprX = c.dir === "x"
        ? `if(lt(t,${cStart}),W+${Math.abs(c.off)},if(lt(t,${(parseFloat(cStart) + 0.5).toFixed(2)}),${c.x}+${c.off}*pow(1-(t-${cStart})/0.5,3),${c.x}))`
        : String(c.x);
      const exprY = c.dir === "y"
        ? `if(lt(t,${cStart}),-300,if(lt(t,${(parseFloat(cStart) + 0.5).toFixed(2)}),${c.y}-${c.off}*pow(1-(t-${cStart})/0.5,3),${c.y}))`
        : String(c.y);
      const cNext = `vc_${sw.idx}_${ci}`;
      filterParts.push(
        `[${last}][${inpIdx}:v]overlay=x='${exprX}':y='${exprY}':eval=frame:enable='between(t,${cStart},${cEnd})'[${cNext}]`
      );
      last = cNext;
      inpIdx++;
    }
  }

  // Smooth orange progress bar + subtle fade in/out
  const fadeOut = Math.max(0.2, totalVideoDur - 0.45).toFixed(2);
  filterParts.push(
    `color=c=0xf97316:s=960x10:r=${FPS}:d=${totalVideoDur.toFixed(3)}[pbar]`,
    `[${last}]drawbox=x=60:y=1608:w=960:h=10:color=white@0.2:t=fill[pb0]`,
    `[pb0][pbar]overlay=x='min(60,max(-900,-900+960*(t/${totalVideoDur.toFixed(3)})))':y=1608:eval=frame[pb1]`,
    `[pb1]drawbox=x=0:y=1604:w=60:h=18:color=0x060b18@0.98:t=fill[pb2]`,
    `[pb2]fade=t=in:st=0:d=0.3,fade=t=out:st=${fadeOut}:d=0.4,format=yuv420p[vout]`
  );

  console.log("Compositing final talking-boy Reel MP4...");
  execFileSync(
    ffmpeg,
    [
      "-y", "-loglevel", "error",
      ...inputs,
      "-filter_complex", filterParts.join(";"),
      "-map", "[vout]",
      "-map", "1:a",
      "-t", totalVideoDur.toFixed(3),
      "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-r", String(FPS),
      "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
      "-movflags", "+faststart",
      FINAL_MP4,
    ],
    { stdio: "inherit" }
  );

  const fDur = dur(ffprobe, FINAL_MP4);
  const sizeMB = (fs.statSync(FINAL_MP4).size / (1024 * 1024)).toFixed(2);
  console.log(`\n✅ TALKING-BOY REEL READY: ${FINAL_MP4}`);
  console.log(`   Duration: ${fDur.toFixed(2)}s | Size: ${sizeMB} MB | 1080x1920 30fps`);
  fs.rmSync(TMP, { recursive: true, force: true });
}

main().catch((e) => { console.error(e); process.exit(1); });
