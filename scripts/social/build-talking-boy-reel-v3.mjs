import fs from "fs";
import path from "path";
import sharp from "sharp";
import { execFileSync } from "child_process";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const ART = "C:\\Users\\Heman\\.gemini\\antigravity\\brain\\63cea6fd-f36e-4e7a-a7c5-70f8cf850f7b";
const BASE = path.join(ROOT, "public", "social", "india-ai-agents-reality-2027");
const LAYERS = path.join(BASE, "boy-v3-layers");
const AUDIO_DIR = path.join(BASE, "boy-v3-audio");
const TMP = path.join(BASE, "boy-v3-tmp");
const LOGO_PATH = path.join(ROOT, "public", "logo.svg");
const FINAL_MP4 = path.join(BASE, "india-ai-agents-boy-reel-v3.mp4");

const CHAR_SRC = {
  closed: path.join(ART, "indian_tech_creator_3d_1798346569622.jpg"),
  mid: path.join(ART, "indian_tech_creator_3d_slightly_open_1798346654718.jpg"),
  open: path.join(ART, "indian_tech_creator_3d_open_mouth_v2_1798346676977.jpg"),
  blink: path.join(ART, "indian_tech_creator_3d_blink_1798346640848.jpg"),
};

const FPS = 30;
const W = 1080;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function saveSvg(fileName, width, height, svgBody) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${svgBody}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(LAYERS, fileName));
}

function card(w, h, color, label, title, sub = "") {
  return `
  <rect x="0" y="0" width="${w}" height="${h}" rx="28" fill="rgba(7,12,26,0.90)" stroke="${color}" stroke-opacity="0.72" stroke-width="2.5"/>
  <rect x="0" y="0" width="12" height="${h}" rx="6" fill="${color}"/>
  <text x="40" y="46" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="${color}" letter-spacing="1.4">${esc(label)}</text>
  <text x="40" y="96" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="900" fill="#ffffff">${esc(title)}</text>
  ${sub ? `<text x="40" y="132" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="400" fill="#cbd5e1">${esc(sub)}</text>` : ""}`;
}

function subPill(line1, line2 = "", accent = "#fdba74") {
  const h = line2 ? 124 : 100;
  return `
  <rect x="0" y="0" width="960" height="${h}" rx="26" fill="rgba(5,7,15,0.84)" stroke="${accent}" stroke-opacity="0.58" stroke-width="2"/>
  <text x="480" y="${line2 ? 52 : 60}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#ffffff">${esc(line1)}</text>
  ${line2 ? `<text x="480" y="94" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="600" fill="${accent}">${esc(line2)}</text>` : ""}`;
}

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

// Softer, calmer audio-RMS lip-sync (3-frame minimum hold = smooth relaxed speaking!)
function computeLipSyncTimeline(ffmpeg, audioPath, totalDur, sceneOffsetFrames) {
  const sampleRate = 16000;
  const pcmBuf = execFileSync(ffmpeg, [
    "-v", "error", "-i", audioPath, "-f", "s16le", "-ac", "1", "-ar", String(sampleRate), "pipe:1",
  ], { maxBuffer: 50 * 1024 * 1024 });

  const totalSamples = Math.floor(pcmBuf.length / 2);
  const spf = Math.floor(sampleRate / FPS);
  const totalFrames = Math.ceil(totalDur * FPS);

  const rawE = [];
  for (let f = 0; f < totalFrames; f++) {
    const s0 = f * spf;
    if (s0 >= totalSamples) { rawE.push(0); continue; }
    const s1 = Math.min(totalSamples, s0 + spf);
    let sq = 0;
    for (let i = s0; i < s1; i++) {
      const v = pcmBuf.readInt16LE(i * 2) / 32768;
      sq += v * v;
    }
    rawE.push(Math.sqrt(sq / Math.max(1, s1 - s0)));
  }

  // Smooth energy across 3-frame moving average for silky comfortable mouth motion
  const energies = rawE.map((_, i) => {
    const a = rawE[Math.max(0, i - 1)];
    const b = rawE[i];
    const c = rawE[Math.min(rawE.length - 1, i + 1)];
    return (a + b + c) / 3;
  });

  const active = energies.filter((e) => e > 0.01).sort((a, b) => a - b);
  const openThresh = active.length > 5 ? active[Math.floor(active.length * 0.58)] : 0.065;
  const midThresh = active.length > 5 ? active[Math.floor(active.length * 0.18)] : 0.025;

  const states = [];
  let lastState = "closed";
  let hold = 0;

  for (let f = 0; f < totalFrames; f++) {
    const gFrame = sceneOffsetFrames + f;
    // Gentle blink every ~4.3s (128 frames), 4 frames (~133ms)
    if (gFrame % 128 >= 90 && gFrame % 128 < 94) {
      states.push("blink");
      continue;
    }
    const e = energies[f];
    let target = "closed";
    if (e >= openThresh) target = "open";
    else if (e >= midThresh) target = "mid";

    if (target !== lastState && hold >= 3) {
      lastState = target;
      hold = 0;
    } else {
      hold++;
    }
    states.push(lastState);
  }
  return states;
}

async function generateLayers() {
  fs.mkdirSync(LAYERS, { recursive: true });
  const logoBuf = await sharp(LOGO_PATH).resize(64, 64).png().toBuffer();
  const hSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="150">
    <defs><linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs>
    <rect x="0" y="0" width="${W}" height="8" fill="url(#hb)"/>
    <text x="148" y="92" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="900" fill="#ffffff" letter-spacing="1.8">AI MASTER</text>
    <text x="148" y="118" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#94a3b8" letter-spacing="1">AIMASTERBLOG.IN</text>
    <rect x="780" y="64" width="236" height="42" rx="21" fill="rgba(249,115,22,0.16)" stroke="#fdba74" stroke-width="1.8"/>
    <text x="898" y="92" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#fdba74" letter-spacing="1.1">HINGLISH GUIDE</text>
  </svg>`;
  await sharp(Buffer.from(hSvg)).composite([{ input: logoBuf, top: 56, left: 68 }]).png().toFile(path.join(LAYERS, "header.png"));

  await saveSvg("top-1a.png", 944, 162, card(944, 162, "#34d399", "PWC INDIA · DEC 2026", "86% Scaling AI", "76% companies ko real returns dikh rahe hain"));
  await saveSvg("top-1b.png", 944, 162, card(944, 162, "#f97316", "PAR ASLI GAP", "Sirf 23% AI Agents Live", "Safe AI workflows ki heavy demand hai"));

  await saveSvg("top-2a.png", 944, 158, card(944, 158, "#f97316", "COGNIZANT · TCS · DEC 2026", "Live Agentic Workflows", "Oracle Finance &amp; Manufacturing AI Agents"));
  await saveSvg("top-2b.png", 944, 158, card(944, 158, "#22d3ee", "INDIAMART · BFSI", "1L Calls / Day Live", "IM VANI voice agent ~95% automated"));

  await saveSvg("top-3a.png", 944, 158, card(944, 158, "#94a3b8", "NORMAL CHATBOT", "Bas Sawal → Jawab", "Copy-paste aur follow-up khud karna padta"));
  await saveSvg("top-3b.png", 944, 158, card(944, 158, "#f97316", "REAL AI AGENT", "Trigger → Draft → Approve", "Human check ke baad pura kaam aaram se done"));

  await saveSvg(
    "top-4a.png",
    944,
    206,
    `<defs><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>
     <rect x="0" y="0" width="944" height="206" rx="30" fill="url(#cb)"/>
     <text x="472" y="66" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fff7ed" letter-spacing="1.4">POORA HINGLISH GUIDE PADHO</text>
     <text x="472" y="130" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="900" fill="#ffffff">aimasterblog.in</text>
     <text x="472" y="176" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#fff7ed">Aasaan AI updates ke liye @ai_masterblog follow karo</text>`
  );
  await saveSvg("top-4b.png", 944, 134, card(944, 134, "#22d3ee", "1,000 AI PROMPTS PLAYBOOK", "aimasterblog.in/prompts — Sirf ₹199", ""));

  // Warm conversational Hinglish captions
  await saveSvg("sub-1.png", 960, 124, subPill("86% Indian companies AI use kar rahi hain...", "par asli AI Agents sirf 23% ke paas hain!", "#fdba74"));
  await saveSvg("sub-2.png", 960, 124, subPill("Cognizant, TCS &amp; IndiaMART live chal rahe hain", "par zyada tar teams chatbot par ruki hain", "#67e8f9"));
  await saveSvg("sub-3.png", 960, 124, subPill("Chatbot sirf jawab deta hai...", "AI Agent approval ke baad kaam poora karta hai!", "#c4b5fd"));
  await saveSvg("sub-4.png", 960, 124, subPill("2027 ke liye smart AI workflows seekho", "aimasterblog.in · Follow @ai_masterblog", "#fdba74"));
}

async function main() {
  const ffmpeg = findBin("ffmpeg");
  const ffprobe = findBin("ffprobe");
  fs.mkdirSync(TMP, { recursive: true });
  await generateLayers();

  const charPng = {};
  for (const [key, src] of Object.entries(CHAR_SRC)) {
    const out = path.join(TMP, `char_${key}.png`);
    await sharp(src).resize(1080, 1920, { fit: "cover", position: "center" }).png().toFile(out);
    charPng[key] = out;
  }

  const scenes = [
    {
      idx: 1, audio: "v1.mp3", sub: "sub-1.png",
      topCards: [
        { file: "top-1a.png", x: 68, y: 178, t: 0.25, dir: "x", off: -1080 },
        { file: "top-1b.png", x: 68, y: 364, t: 3.1, dir: "x", off: 1080 },
      ],
    },
    {
      idx: 2, audio: "v2.mp3", sub: "sub-2.png",
      topCards: [
        { file: "top-2a.png", x: 68, y: 178, t: 0.25, dir: "x", off: 1080 },
        { file: "top-2b.png", x: 68, y: 360, t: 2.6, dir: "x", off: -1080 },
      ],
    },
    {
      idx: 3, audio: "v3.mp3", sub: "sub-3.png",
      topCards: [
        { file: "top-3a.png", x: 68, y: 178, t: 0.25, dir: "x", off: -1080 },
        { file: "top-3b.png", x: 68, y: 360, t: 3.2, dir: "x", off: 1080 },
      ],
    },
    {
      idx: 4, audio: "v4.mp3", sub: "sub-4.png",
      topCards: [
        { file: "top-4a.png", x: 68, y: 178, t: 0.25, dir: "y", off: 80 },
        { file: "top-4b.png", x: 68, y: 408, t: 2.8, dir: "x", off: 1080 },
      ],
    },
  ];

  let globalOffset = 0;
  const fullStates = [];
  const audioLines = [];
  const sceneWindows = [];

  for (const sc of scenes) {
    const aPath = path.join(AUDIO_DIR, sc.audio);
    const padSec = sc.idx === 4 ? 0.9 : 0.4; // Natural breathing pauses between thoughts!
    const totalDur = dur(ffprobe, aPath) + padSec;
    const states = computeLipSyncTimeline(ffmpeg, aPath, totalDur, globalOffset);
    sceneWindows.push({ ...sc, startT: globalOffset / FPS, totalDur, frames: states.length });
    fullStates.push(...states);
    globalOffset += states.length;

    // Warm podcast-mic vocal chain (gentle low-end cleanup + soft sibilance melt + -14 LUFS)
    const wavPath = path.join(TMP, `scene_${sc.idx}.wav`);
    execFileSync(ffmpeg, [
      "-y", "-loglevel", "error", "-i", aPath,
      "-af", `highpass=f=75,lowpass=f=9500,equalizer=f=220:t=q:w=1.2:g=1.8,acompressor=threshold=-20dB:ratio=2:attack=12:release=160,apad=pad_dur=${padSec},loudnorm=I=-14:TP=-1.5:LRA=9`,
      "-ar", "48000", "-ac", "2", wavPath,
    ]);
    audioLines.push(`file '${wavPath.replace(/\\/g, "/")}'`);
  }

  const audioListPath = path.join(TMP, "audio_list.txt");
  fs.writeFileSync(audioListPath, audioLines.join("\n"), "utf8");
  const fullWav = path.join(TMP, "full_voice.wav");
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", audioListPath, "-c", "copy", fullWav]);
  const totalVideoDur = dur(ffprobe, fullWav);

  const frameLines = [];
  let runStart = 0;
  for (let i = 1; i <= fullStates.length; i++) {
    if (i === fullStates.length || fullStates[i] !== fullStates[runStart]) {
      frameLines.push(`file '${charPng[fullStates[runStart]].replace(/\\/g, "/")}'`);
      frameLines.push(`duration ${((i - runStart) / FPS).toFixed(6)}`);
      runStart = i;
    }
  }
  frameLines.push(`file '${charPng.closed.replace(/\\/g, "/")}'`);
  const lipConcat = path.join(TMP, "lipsync.txt");
  fs.writeFileSync(lipConcat, frameLines.join("\n"), "utf8");

  console.log(`Built smooth relaxed lip-sync timeline: ${fullStates.length} frames (${totalVideoDur.toFixed(2)}s)!`);

  const baseTrack = path.join(TMP, "base_boy_v3.mp4");
  execFileSync(ffmpeg, [
    "-y", "-loglevel", "error",
    "-f", "concat", "-safe", "0", "-i", lipConcat,
    "-vf", `fps=${FPS},scale=1112:1978,zoompan=z='1.0+0.014*(1-cos(2*PI*on/180))':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=${FPS},format=yuv420p`,
    "-t", totalVideoDur.toFixed(3),
    "-c:v", "libx264", "-preset", "fast", "-crf", "17",
    baseTrack,
  ]);
  console.log("Rendered gentle-breathing talking-boy track!");

  const inputs = [
    "-i", baseTrack,
    "-i", fullWav,
    "-loop", "1", "-t", totalVideoDur.toFixed(3), "-i", path.join(LAYERS, "header.png"),
  ];
  const filterParts = [`[0:v][2:v]overlay=0:0[v0]`];
  let last = "v0";
  let inpIdx = 3;

  for (const sw of sceneWindows) {
    const sT = sw.startT;
    const eT = sw.startT + sw.totalDur;

    inputs.push("-loop", "1", "-t", totalVideoDur.toFixed(3), "-i", path.join(LAYERS, sw.sub));
    const subNext = `vs_${sw.idx}`;
    filterParts.push(`[${last}][${inpIdx}:v]overlay=x=60:y=1636:enable='between(t,${sT.toFixed(2)},${(eT - 0.05).toFixed(2)})'[${subNext}]`);
    last = subNext;
    inpIdx++;

    for (let ci = 0; ci < sw.topCards.length; ci++) {
      const c = sw.topCards[ci];
      inputs.push("-loop", "1", "-t", totalVideoDur.toFixed(3), "-i", path.join(LAYERS, c.file));
      const cStart = (sT + c.t).toFixed(2);
      const cEnd = (eT - 0.08).toFixed(2);
      const exprX = c.dir === "x"
        ? `if(lt(t,${cStart}),W+${Math.abs(c.off)},if(lt(t,${(parseFloat(cStart) + 0.65).toFixed(2)}),${c.x}+${c.off}*pow(1-(t-${cStart})/0.65,3),${c.x}))`
        : String(c.x);
      const exprY = c.dir === "y"
        ? `if(lt(t,${cStart}),-300,if(lt(t,${(parseFloat(cStart) + 0.65).toFixed(2)}),${c.y}-${c.off}*pow(1-(t-${cStart})/0.65,3),${c.y}))`
        : String(c.y);
      const cNext = `vc_${sw.idx}_${ci}`;
      filterParts.push(`[${last}][${inpIdx}:v]overlay=x='${exprX}':y='${exprY}':eval=frame:enable='between(t,${cStart},${cEnd})'[${cNext}]`);
      last = cNext;
      inpIdx++;
    }
  }

  const fadeOut = Math.max(0.2, totalVideoDur - 0.5).toFixed(2);
  filterParts.push(
    `color=c=0xf97316:s=960x8:r=${FPS}:d=${totalVideoDur.toFixed(3)}[pbar]`,
    `[${last}]drawbox=x=60:y=1610:w=960:h=8:color=white@0.18:t=fill[pb0]`,
    `[pb0][pbar]overlay=x='min(60,max(-900,-900+960*(t/${totalVideoDur.toFixed(3)})))':y=1610:eval=frame[pb1]`,
    `[pb1]drawbox=x=0:y=1606:w=60:h=16:color=0x060b18@0.98:t=fill[pb2]`,
    `[pb2]fade=t=in:st=0:d=0.4,fade=t=out:st=${fadeOut}:d=0.45,format=yuv420p[vout]`
  );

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
  console.log(`\n✅ V3 COMFORT HINGLISH REEL READY: ${FINAL_MP4}`);
  console.log(`   Duration: ${fDur.toFixed(2)}s | Size: ${sizeMB} MB | 1080x1920 30fps`);
  fs.rmSync(TMP, { recursive: true, force: true });
}

main().catch((e) => { console.error(e); process.exit(1); });
