import fs from "fs";
import path from "path";
import sharp from "sharp";
import { execFileSync } from "child_process";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const ART = "C:\\Users\\Heman\\.gemini\\antigravity\\brain\\63cea6fd-f36e-4e7a-a7c5-70f8cf850f7b";
const BASE = path.join(ROOT, "public", "social", "india-ai-agents-reality-2027");
const LAYERS = path.join(BASE, "v4-layers");
const AUDIO_DIR = path.join(BASE, "boy-v3-audio");
const TMP = path.join(BASE, "v4-tmp");
const FINAL_MP4 = path.join(BASE, "india-ai-agents-v4-final.mp4");

const CHAR_SRC = {
  closed: path.join(ART, "indian_tech_creator_3d_1798346569622.jpg"),
  mid: path.join(ART, "indian_tech_creator_3d_slightly_open_1798346654718.jpg"),
  open: path.join(ART, "indian_tech_creator_3d_open_mouth_v2_1798346676977.jpg"),
  blink: path.join(ART, "indian_tech_creator_3d_blink_1798346640848.jpg"),
  point: path.join(ART, "indian_tech_creator_3d_gesture_1798354738849.jpg"),
  explain: path.join(ART, "indian_tech_creator_explaining_3d_1798354740517.jpg"),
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

// Compute lip-sync + natural gestures (point/explain) + blinks across each scene!
function buildSceneStates(ffmpeg, audioPath, totalDur, sceneIdx, globalOffset) {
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

  const energies = rawE.map((_, i) => (rawE[Math.max(0, i - 1)] + rawE[i] + rawE[Math.min(rawE.length - 1, i + 1)]) / 3);
  const active = energies.filter((e) => e > 0.01).sort((a, b) => a - b);
  const openT = active.length > 5 ? active[Math.floor(active.length * 0.56)] : 0.06;
  const midT = active.length > 5 ? active[Math.floor(active.length * 0.18)] : 0.025;

  const states = [];
  let last = "closed";
  let hold = 0;

  for (let f = 0; f < totalFrames; f++) {
    const t = f / FPS;
    const gf = globalOffset + f;

    // Choreographed natural body gestures on key story beats!
    const usePoint =
      (sceneIdx === 1 && ((t >= 0.0 && t < 2.2) || (t >= 6.5 && t < 9.5))) ||
      (sceneIdx === 3 && t >= 6.5 && t < 10.5) ||
      (sceneIdx === 4 && t >= 5.0 && t < 9.5);

    const useExplain =
      (sceneIdx === 2 && ((t >= 1.2 && t < 4.5) || (t >= 7.8 && t < 11.2))) ||
      (sceneIdx === 3 && t >= 1.8 && t < 5.5) ||
      (sceneIdx === 4 && t >= 1.0 && t < 4.2);

    if (usePoint && energies[f] >= midT * 0.7) {
      states.push("point");
      last = "point";
      continue;
    }
    if (useExplain && energies[f] >= midT * 0.7) {
      states.push("explain");
      last = "explain";
      continue;
    }

    // Gentle natural blink every ~4.4s (when not in gesture hold)
    if (gf % 132 >= 94 && gf % 132 < 98) {
      states.push("blink");
      continue;
    }

    const e = energies[f];
    let target = "closed";
    if (e >= openT) target = "open";
    else if (e >= midT) target = "mid";

    if (target !== last && hold >= 3) {
      last = target;
      hold = 0;
    } else {
      hold++;
    }
    states.push(last);
  }
  return states;
}

function easeX(targetX, startT, off, durSec = 0.55) {
  return `if(lt(t,${startT}),W+${Math.abs(off)},if(lt(t,${(startT + durSec).toFixed(2)}),${targetX}+${off}*pow(1-(t-${startT})/${durSec},3),${targetX}))`;
}

function easeY(targetY, startT, off, durSec = 0.55) {
  return `if(lt(t,${startT}),-420,if(lt(t,${(startT + durSec).toFixed(2)}),${targetY}-${off}*pow(1-(t-${startT})/${durSec},3),${targetY}))`;
}

async function main() {
  const ffmpeg = findBin("ffmpeg");
  const ffprobe = findBin("ffprobe");
  fs.mkdirSync(TMP, { recursive: true });

  // 1. Prepare all 6 pixel-aligned 1080x1920 character frames
  const charPng = {};
  for (const [k, src] of Object.entries(CHAR_SRC)) {
    const out = path.join(TMP, `char_${k}.png`);
    await sharp(src).resize(1080, 1920, { fit: "cover", position: "center" }).png().toFile(out);
    charPng[k] = out;
  }
  console.log("Prepared all 6 pixel-aligned talking + gesture character frames.");

  // 2. Trim tiny leading silence from audio + build gapless podcast-warm master voice track
  const sceneDefs = [
    { idx: 1, file: "v1.mp3", pad: 0.35 },
    { idx: 2, file: "v2.mp3", pad: 0.35 },
    { idx: 3, file: "v3.mp3", pad: 0.35 },
    { idx: 4, file: "v4.mp3", pad: 0.75 },
  ];

  let globalOffset = 0;
  const fullStates = [];
  const audioLines = [];
  const windows = [];

  for (const sc of sceneDefs) {
    const srcA = path.join(AUDIO_DIR, sc.file);
    const wavOut = path.join(TMP, `v4_${sc.idx}.wav`);
    // Trim leading silence > -42dB so frame 0 opens with INSTANT voice (zero dead air!)
    execFileSync(ffmpeg, [
      "-y", "-loglevel", "error", "-i", srcA,
      "-af", `silenceremove=start_periods=1:start_threshold=-42dB,highpass=f=75,lowpass=f=9800,equalizer=f=220:t=q:w=1.2:g=1.6,acompressor=threshold=-19dB:ratio=2.2:attack=10:release=140,apad=pad_dur=${sc.pad},loudnorm=I=-14:TP=-1.5:LRA=9`,
      "-ar", "48000", "-ac", "2", wavOut,
    ]);
    const totalDur = dur(ffprobe, wavOut);
    const states = buildSceneStates(ffmpeg, wavOut, totalDur, sc.idx, globalOffset);
    windows.push({ idx: sc.idx, startT: globalOffset / FPS, endT: (globalOffset + states.length) / FPS, dur: totalDur });
    fullStates.push(...states);
    globalOffset += states.length;
    audioLines.push(`file '${wavOut.replace(/\\/g, "/")}'`);
  }

  const audioList = path.join(TMP, "audio_list.txt");
  fs.writeFileSync(audioList, audioLines.join("\n"), "utf8");
  const fullWav = path.join(TMP, "master_voice.wav");
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", audioList, "-c", "copy", fullWav]);
  const totalDur = dur(ffprobe, fullWav);

  // Build RLE concat list for talking + gesturing boy
  const frameLines = [];
  let r0 = 0;
  for (let i = 1; i <= fullStates.length; i++) {
    if (i === fullStates.length || fullStates[i] !== fullStates[r0]) {
      frameLines.push(`file '${charPng[fullStates[r0]].replace(/\\/g, "/")}'`);
      frameLines.push(`duration ${((i - r0) / FPS).toFixed(6)}`);
      r0 = i;
    }
  }
  frameLines.push(`file '${charPng.closed.replace(/\\/g, "/")}'`);
  const lipFile = path.join(TMP, "lipsync_v4.txt");
  fs.writeFileSync(lipFile, frameLines.join("\n"), "utf8");

  console.log(`Built v4 choreography + lip-sync: ${fullStates.length} frames (${totalDur.toFixed(2)}s)!`);

  const baseTrack = path.join(TMP, "base_boy_v4.mp4");
  execFileSync(ffmpeg, [
    "-y", "-loglevel", "error",
    "-f", "concat", "-safe", "0", "-i", lipFile,
    "-vf", `fps=${FPS},scale=1112:1978,zoompan=z='1.0+0.015*(1-cos(2*PI*on/190))':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=${FPS},format=yuv420p`,
    "-t", totalDur.toFixed(3),
    "-c:v", "libx264", "-preset", "fast", "-crf", "17",
    baseTrack,
  ]);
  console.log("Rendered base gesturing talking-boy video!");

  // 3. Composite ALL v4 layers (scene-themed glows + animated bar chart + enterprise cards + 4-step glowing workflow + real Playbook card + word-highlighted captions!)
  const inputs = ["-i", baseTrack, "-i", fullWav];
  let idx = 2;
  const addImg = (fp) => {
    inputs.push("-loop", "1", "-t", totalDur.toFixed(3), "-i", path.join(LAYERS, fp));
    return idx++;
  };

  const bg1 = addImg("bg_s1.png");
  const bg2 = addImg("bg_s2.png");
  const bg3 = addImg("bg_s3.png");
  const bg4 = addImg("bg_s4.png");
  const hdr = addImg("header.png");

  const s1Base = addImg("s1_chart_base.png");
  const s1Bar86 = addImg("s1_bar86.png");
  const s1Bar23 = addImg("s1_bar23.png");

  const s2Cog = addImg("s2_cog.png");
  const s2Tcs = addImg("s2_tcs.png");
  const s2Im = addImg("s2_im.png");

  const s3Hdr = addImg("s3_header.png");
  const s3n1 = addImg("s3_n1.png");
  const s3n2 = addImg("s3_n2.png");
  const s3n3 = addImg("s3_n3.png");
  const s3n4 = addImg("s3_n4.png");

  const s4Card = addImg("s4_cta_card.png");

  const cap1a = addImg("cap_1a.png");
  const cap1b = addImg("cap_1b.png");
  const cap2a = addImg("cap_2a.png");
  const cap2b = addImg("cap_2b.png");
  const cap3a = addImg("cap_3a.png");
  const cap3b = addImg("cap_3b.png");
  const cap4a = addImg("cap_4a.png");
  const cap4b = addImg("cap_4b.png");

  const w1 = windows[0], w2 = windows[1], w3 = windows[2], w4 = windows[3];
  const f = [];

  // Scene-themed top background glows (smoothly switching per scene — NO black screen at t=0!)
  f.push(`[0:v][${bg1}:v]overlay=0:0:enable='between(t,0,${w1.endT.toFixed(2)})'[g1]`);
  f.push(`[g1][${bg2}:v]overlay=0:0:enable='between(t,${w2.startT.toFixed(2)},${w2.endT.toFixed(2)})'[g2]`);
  f.push(`[g2][${bg3}:v]overlay=0:0:enable='between(t,${w3.startT.toFixed(2)},${w3.endT.toFixed(2)})'[g3]`);
  f.push(`[g3][${bg4}:v]overlay=0:0:enable='between(t,${w4.startT.toFixed(2)},${w4.endT.toFixed(2)})'[g4]`);
  f.push(`[g4][${hdr}:v]overlay=0:0[vh]`);

  let last = "vh";
  const addOvl = (imgIdx, name, xExpr, yExpr, sT, eT, evalFrame = false) => {
    const nxt = `o_${name}`;
    const ev = evalFrame ? ":eval=frame" : "";
    f.push(`[${last}][${imgIdx}:v]overlay=x='${xExpr}':y='${yExpr}'${ev}:enable='between(t,${sT.toFixed(2)},${eT.toFixed(2)})'[${nxt}]`);
    last = nxt;
  };

  // SCENE 1: INSTANT HOOK — Animated Bar Chart (VISIBLE RIGHT AT t=0.00s!)
  addOvl(s1Base, "s1b", "64", "158", 0, w1.endT - 0.04, false);
  // Bars actively sweep smoothly from left edge of track using cubic ease-out!
  addOvl(
    s1Bar86,
    "b86",
    `if(lt(t,0.1),-743,if(lt(t,1.5),108-743*pow(1-(t-0.1)/1.4,3),108))`,
    "354",
    0.05,
    w1.endT - 0.04,
    true
  );
  addOvl(
    s1Bar23,
    "b23",
    `if(lt(t,1.4),-199,if(lt(t,2.5),108-199*pow(1-(t-1.4)/1.1,3),108))`,
    "480",
    1.35,
    w1.endT - 0.04,
    true
  );
  // Clean left mask covering ONLY the inner card margin + off-screen left edge so bars emerge from inside track!
  f.push(
    `[${last}]drawbox=x=66:y=340:w=42:h=200:color=0x070c1a@1:t=fill:enable='between(t,0,${(w1.endT - 0.04).toFixed(2)})'[m_s1a]`,
    `[m_s1a]drawbox=x=0:y=340:w=64:h=200:color=0x050812@1:t=fill:enable='between(t,0,${(w1.endT - 0.04).toFixed(2)})'[m_s1]`
  );
  last = "m_s1";

  // SCENE 2: Enterprise Visual Rollouts (Cognizant, TCS, IndiaMART)
  addOvl(s2Cog, "s2c", easeX(64, Number(w2.startT.toFixed(2)), -1080, 0.55), "156", w2.startT, w2.endT - 0.04, true);
  addOvl(s2Tcs, "s2t", easeX(64, Number((w2.startT + 1.4).toFixed(2)), 1080, 0.55), "316", w2.startT + 1.4, w2.endT - 0.04, true);
  addOvl(s2Im, "s2i", easeX(64, Number((w2.startT + 2.8).toFixed(2)), -1080, 0.55), "476", w2.startT + 2.8, w2.endT - 0.04, true);

  // SCENE 3: Practical 4-Step AI Agent Workflow Diagram (2x2 grid lights up sequentially!)
  addOvl(s3Hdr, "s3h", "64", easeY(156, Number(w3.startT.toFixed(2)), 90, 0.5), w3.startT, w3.endT - 0.04, true);
  addOvl(s3n1, "s3n1", easeX(64, Number((w3.startT + 1.5).toFixed(2)), -600, 0.48), "268", w3.startT + 1.5, w3.endT - 0.04, true);
  addOvl(s3n2, "s3n2", easeX(560, Number((w3.startT + 3.0).toFixed(2)), 600, 0.48), "268", w3.startT + 3.0, w3.endT - 0.04, true);
  addOvl(s3n3, "s3n3", easeX(64, Number((w3.startT + 4.5).toFixed(2)), -600, 0.48), "434", w3.startT + 4.5, w3.endT - 0.04, true);
  addOvl(s3n4, "s3n4", easeX(560, Number((w3.startT + 6.0).toFixed(2)), 600, 0.48), "434", w3.startT + 6.0, w3.endT - 0.04, true);

  // SCENE 4: Real Playbook Cover Mockup + Crystal-Clear 2-Step CTA
  addOvl(s4Card, "s4c", "64", easeY(158, Number(w4.startT.toFixed(2)), 110, 0.6), w4.startT, w4.endT, true);

  // WORD-HIGHLIGHTED DYNAMIC SUBTITLES (8 crisp beats — properly anchored to each scene startT!)
  const mid1 = w1.startT + (w1.endT - w1.startT) * 0.48;
  const mid2 = w2.startT + (w2.endT - w2.startT) * 0.52;
  const mid3 = w3.startT + (w3.endT - w3.startT) * 0.36;
  const mid4 = w4.startT + (w4.endT - w4.startT) * 0.46;

  addOvl(cap1a, "c1a", "50", "1630", 0, mid1 - 0.05);
  addOvl(cap1b, "c1b", "50", "1630", mid1, w1.endT - 0.05);
  addOvl(cap2a, "c2a", "50", "1616", w2.startT, mid2 - 0.05);
  addOvl(cap2b, "c2b", "50", "1616", mid2, w2.endT - 0.05);
  addOvl(cap3a, "c3a", "50", "1630", w3.startT, mid3 - 0.05);
  addOvl(cap3b, "c3b", "50", "1630", mid3, w3.endT - 0.05);
  addOvl(cap4a, "c4a", "50", "1630", w4.startT, mid4 - 0.05);
  addOvl(cap4b, "c4b", "50", "1630", mid4, w4.endT);

  // Live orange progress bar across bottom safe zone + gentle fade OUT only (NO black opening frame!)
  const fadeOut = Math.max(0.2, totalDur - 0.45).toFixed(2);
  f.push(
    `color=c=0xf97316:s=980x8:r=${FPS}:d=${totalDur.toFixed(3)}[pbar]`,
    `[${last}]drawbox=x=50:y=1596:w=980:h=8:color=white@0.2:t=fill[pb0]`,
    `[pb0][pbar]overlay=x='min(50,max(-930,-930+980*(t/${totalDur.toFixed(3)})))':y=1596:eval=frame[pb1]`,
    `[pb1]drawbox=x=0:y=1592:w=50:h=16:color=0x060b18@0.98:t=fill[pb2]`,
    `[pb2]fade=t=out:st=${fadeOut}:d=0.4,format=yuv420p[vout]`
  );

  console.log("Compositing v4 masterpiece Reel MP4...");
  execFileSync(
    ffmpeg,
    [
      "-y", "-loglevel", "error",
      ...inputs,
      "-filter_complex", f.join(";"),
      "-map", "[vout]",
      "-map", "1:a",
      "-t", totalDur.toFixed(3),
      "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-r", String(FPS),
      "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
      "-movflags", "+faststart",
      FINAL_MP4,
    ],
    { stdio: "inherit" }
  );

  const fDur = dur(ffprobe, FINAL_MP4);
  const sizeMB = (fs.statSync(FINAL_MP4).size / (1024 * 1024)).toFixed(2);
  console.log(`\n✅ V4 FINAL REEL READY: ${FINAL_MP4}`);
  console.log(`   Duration: ${fDur.toFixed(2)}s | Size: ${sizeMB} MB | 1080x1920 30fps`);
  fs.rmSync(TMP, { recursive: true, force: true });
}

main().catch((e) => { console.error(e); process.exit(1); });
