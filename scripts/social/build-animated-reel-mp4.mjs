import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const BASE = path.join(ROOT, "public", "social", "india-ai-agents-reality-2027");
const LAYERS = path.join(BASE, "reel-layers");
const AUDIO = path.join(BASE, "reel-audio");
const TMP = path.join(BASE, "reel-tmp");
const FINAL_MP4 = path.join(BASE, "animated-reel.mp4");

function findBin(name) {
  try {
    execFileSync("where.exe", [name], { stdio: "ignore" });
    return name;
  } catch {
    const local = process.env.LOCALAPPDATA || "";
    const link = path.join(local, "Microsoft", "WinGet", "Links", `${name}.exe`);
    if (fs.existsSync(link)) return link;
    const pkgsDir = path.join(local, "Microsoft", "WinGet", "Packages");
    if (fs.existsSync(pkgsDir)) {
      for (const entry of fs.readdirSync(pkgsDir)) {
        if (!entry.toLowerCase().includes("ffmpeg")) continue;
        const pkgPath = path.join(pkgsDir, entry);
        for (const sub of fs.readdirSync(pkgPath)) {
          const binPath = path.join(pkgPath, sub, "bin", `${name}.exe`);
          if (fs.existsSync(binPath)) return binPath;
        }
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

// Smooth cubic ease-out slide-in from bottom (for vertical title/cards) or left/right!
function slideFromY(targetY, startT, slideDur = 0.55, offsetY = 140) {
  return `if(lt(t,${startT}),H,if(lt(t,${(startT + slideDur).toFixed(2)}),${targetY}+${offsetY}*pow(1-(t-${startT})/${slideDur},3),${targetY}))`;
}
function slideFromX(targetX, startT, slideDur = 0.55, offsetX = 1100) {
  return `if(lt(t,${startT}),W+${Math.abs(offsetX)},if(lt(t,${(startT + slideDur).toFixed(2)}),${targetX}+${offsetX}*pow(1-(t-${startT})/${slideDur},3),${targetX}))`;
}

function renderScene({ ffmpeg, idx, d, bgShift, items, audioPath, outClip }) {
  const frames = Math.ceil(d * 30);
  const fadeOut = Math.max(0.1, d - 0.35).toFixed(2);
  const inputs = [
    "-loop", "1", "-t", d.toFixed(3), "-i", path.join(LAYERS, "bg.png"),
    "-loop", "1", "-t", d.toFixed(3), "-i", path.join(LAYERS, "header.png"),
    "-loop", "1", "-t", d.toFixed(3), "-i", path.join(LAYERS, "footer.png"),
  ];
  for (const it of items) {
    inputs.push("-loop", "1", "-t", d.toFixed(3), "-i", path.join(LAYERS, it.file));
  }
  inputs.push("-i", audioPath);

  const filterParts = [
    // Dynamic Ken Burns drifting background (uses zoompan frame counter 'on')
    `[0:v]zoompan=z='min(zoom+0.0005,1.12)':x='iw/2-(iw/zoom/2)+${bgShift.replace(/\bt\b/g, "on/30")}':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setpts=PTS-STARTPTS[bg0]`,
    `[bg0][1:v]overlay=0:0[v1]`,
    `[v1][2:v]overlay=0:1575[v2]`,
  ];

  let last = "v2";
  items.forEach((it, i) => {
    const inp = `${i + 3}:v`;
    const next = `v${i + 3}`;
    const exprX = it.dir === "x" ? slideFromX(it.x, it.t, it.dur || 0.55, it.offset ?? 1080) : String(it.x);
    const exprY = it.dir === "y" ? slideFromY(it.y, it.t, it.dur || 0.55, it.offset ?? 140) : String(it.y);
    filterParts.push(`[${last}][${inp}]overlay=x='${exprX}':y='${exprY}':eval=frame:enable='gte(t,${it.t})'[${next}]`);
    last = next;
  });

  // Animated sweeping orange progress bar (clipped via moving overlay) + smooth fade in/out
  const barX = `-936+936*(${idx - 1}+t/${d.toFixed(3)})/4`;
  filterParts.push(
    `color=c=0xf97316:s=936x10:r=30:d=${d.toFixed(3)}[pbar]`,
    `[${last}]drawbox=x=72:y=1554:w=936:h=10:color=white@0.18:t=fill[pb0]`,
    `[pb0][pbar]overlay=x='min(72,max(-864,72+${barX}))':y=1554:eval=frame[pb1]`,
    `[pb1]drawbox=x=0:y=1550:w=72:h=18:color=0x05070f@0.95:t=fill[pb2]`,
    `[pb2]fade=t=in:st=0:d=0.28,fade=t=out:st=${fadeOut}:d=0.3,format=yuv420p[vout]`
  );

  // Soft ambient modern bass pulse blended quietly (-26dB) behind crisp voiceover
  const audioIdx = items.length + 3;
  filterParts.push(
    `[${audioIdx}:a]apad=pad_dur=0.5,loudnorm=I=-14:TP=-1.5:LRA=11[vo]`,
    `aevalsrc='0.03*sin(2*PI*110*t)+0.02*sin(2*PI*165*t)*sin(2*PI*2*t)':s=48000:d=${d.toFixed(3)}[bed]`,
    `[vo][bed]amix=inputs=2:duration=first:weights='1 0.5'[aout]`
  );

  console.log(`Rendering animated scene ${idx}/4 (${d.toFixed(2)}s, ${frames} frames)...`);
  execFileSync(
    ffmpeg,
    [
      "-y", "-loglevel", "error",
      ...inputs,
      "-filter_complex", filterParts.join(";"),
      "-map", "[vout]",
      "-map", "[aout]",
      "-t", d.toFixed(3),
      "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-r", "30",
      "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
      outClip,
    ],
    { stdio: "inherit" }
  );
}

function main() {
  const ffmpeg = findBin("ffmpeg");
  const ffprobe = findBin("ffprobe");
  fs.mkdirSync(TMP, { recursive: true });

  const sceneDefs = [
    {
      idx: 1, file: "r1.mp3", bgShift: "15*sin(t*0.6)",
      items: [
        { file: "s1-title.png", x: 72, y: 268, t: 0.1, dir: "y", offset: 110, dur: 0.5 },
        { file: "s1-c1.png", x: 72, y: 690, t: 0.8, dir: "x", offset: -1100, dur: 0.55 },
        { file: "s1-c2.png", x: 72, y: 924, t: 2.3, dir: "x", offset: 1100, dur: 0.55 },
      ],
    },
    {
      idx: 2, file: "r2.mp3", bgShift: "-18*cos(t*0.5)",
      items: [
        { file: "s2-title.png", x: 72, y: 260, t: 0.1, dir: "y", offset: 100, dur: 0.45 },
        { file: "s2-c1.png", x: 72, y: 650, t: 0.7, dir: "x", offset: 1100, dur: 0.5 },
        { file: "s2-c2.png", x: 72, y: 868, t: 1.7, dir: "x", offset: -1100, dur: 0.5 },
        { file: "s2-c3.png", x: 72, y: 1086, t: 2.8, dir: "x", offset: 1100, dur: 0.5 },
      ],
    },
    {
      idx: 3, file: "r3.mp3", bgShift: "16*cos(t*0.55)",
      items: [
        { file: "s3-title.png", x: 72, y: 260, t: 0.1, dir: "y", offset: 100, dur: 0.45 },
        { file: "s3-c1.png", x: 72, y: 650, t: 0.7, dir: "x", offset: -1100, dur: 0.5 },
        { file: "s3-c2.png", x: 72, y: 874, t: 2.0, dir: "x", offset: 1100, dur: 0.5 },
        { file: "s3-c3.png", x: 72, y: 1098, t: 3.3, dir: "y", offset: 160, dur: 0.55 },
      ],
    },
    {
      idx: 4, file: "r4.mp3", bgShift: "-14*sin(t*0.5)",
      items: [
        { file: "s4-title.png", x: 72, y: 270, t: 0.1, dir: "y", offset: 110, dur: 0.5 },
        { file: "s4-c1.png", x: 72, y: 684, t: 0.85, dir: "x", offset: -1100, dur: 0.5 },
        { file: "s4-cta.png", x: 72, y: 924, t: 1.75, dir: "y", offset: 220, dur: 0.6 },
      ],
    },
  ];

  const clips = [];
  for (const sc of sceneDefs) {
    const audioPath = path.join(AUDIO, sc.file);
    const totalDur = dur(ffprobe, audioPath) + (sc.idx === 4 ? 0.85 : 0.45);
    const outClip = path.join(TMP, `rclip-${sc.idx}.mp4`);
    renderScene({ ffmpeg, idx: sc.idx, d: totalDur, bgShift: sc.bgShift, items: sc.items, audioPath, outClip });
    clips.push(outClip);
  }

  const listFile = path.join(TMP, "concat.txt");
  fs.writeFileSync(listFile, clips.map((p) => `file '${p.replace(/\\/g, "/")}'`).join("\n"), "utf8");
  execFileSync(
    ffmpeg,
    [
      "-y", "-loglevel", "error",
      "-f", "concat", "-safe", "0", "-i", listFile,
      "-c:v", "copy",
      "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
      "-af", "aresample=async=1:first_pts=0",
      "-movflags", "+faststart",
      FINAL_MP4,
    ],
    { stdio: "inherit" }
  );

  const finalDur = dur(ffprobe, FINAL_MP4);
  const sizeMB = (fs.statSync(FINAL_MP4).size / (1024 * 1024)).toFixed(2);
  console.log(`\n✅ ANIMATED REEL READY: ${FINAL_MP4}`);
  console.log(`   Duration: ${finalDur.toFixed(2)}s | Size: ${sizeMB} MB | 1080x1920 30fps`);
  fs.rmSync(TMP, { recursive: true, force: true });
}

main();
