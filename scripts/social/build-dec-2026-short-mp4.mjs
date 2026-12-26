import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const BASE = path.join(ROOT, "public", "social", "december-2026-ai-models-comparison");
const FRAMES_DIR = path.join(BASE, "short-frames");
const AUDIO_DIR = path.join(BASE, "short-audio-v2");
const TMP_DIR = path.join(BASE, "short-tmp");
const FINAL_MP4 = path.join(BASE, "dec-2026-ai-models-short.mp4");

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
    throw new Error(`Could not locate ${name}.exe`);
  }
}

function getDuration(ffprobe, filePath) {
  const out = execFileSync(
    ffprobe,
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", filePath],
    { encoding: "utf8" }
  ).trim();
  return parseFloat(out);
}

function main() {
  const ffmpeg = findBin("ffmpeg");
  const ffprobe = findBin("ffprobe");
  fs.mkdirSync(TMP_DIR, { recursive: true });

  const clipPaths = [];
  const totalScenes = 5;

  for (let i = 1; i <= totalScenes; i++) {
    const img = path.join(FRAMES_DIR, `scene-${i}.png`);
    const audio = path.join(AUDIO_DIR, `scene-${i}.mp3`);
    const clip = path.join(TMP_DIR, `clip-${i}.mp4`);

    const rawDur = getDuration(ffprobe, audio);
    const padSec = i === totalScenes ? 0.5 : 0.22;
    const totalDur = rawDur + padSec;
    const frames = Math.ceil(totalDur * 30);
    const fadeOutStart = Math.max(0.1, totalDur - 0.3).toFixed(2);

    console.log(`Rendering scene ${i}/5 (${totalDur.toFixed(2)}s, ${frames} frames)...`);

    const vf = [
      `scale=1134:2016`,
      `zoompan=z='min(zoom+0.00035,1.05)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=30`,
      `fade=t=in:st=0:d=0.22`,
      `fade=t=out:st=${fadeOutStart}:d=0.25`,
      `format=yuv420p`,
    ].join(",");

    const af = `apad=pad_dur=${padSec},loudnorm=I=-14:TP=-1.5:LRA=11`;

    execFileSync(
      ffmpeg,
      [
        "-y",
        "-loglevel", "error",
        "-loop", "1",
        "-i", img,
        "-i", audio,
        "-vf", vf,
        "-af", af,
        "-t", totalDur.toFixed(3),
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "20",
        "-r", "30",
        "-c:a", "aac",
        "-b:a", "192k",
        "-ar", "48000",
        "-ac", "2",
        clip,
      ],
      { stdio: "inherit" }
    );

    clipPaths.push(clip);
  }

  // Clean concat with audio re-encode (prevents Non-monotonic DTS timestamp warnings)
  const listFile = path.join(TMP_DIR, "concat.txt");
  fs.writeFileSync(
    listFile,
    clipPaths.map((p) => `file '${p.replace(/\\/g, "/")}'`).join("\n"),
    "utf8"
  );

  console.log("Muxing final YouTube Short MP4...");
  execFileSync(
    ffmpeg,
    [
      "-y",
      "-loglevel", "error",
      "-f", "concat",
      "-safe", "0",
      "-i", listFile,
      "-c:v", "copy",
      "-c:a", "aac",
      "-b:a", "192k",
      "-ar", "48000",
      "-af", "aresample=async=1:first_pts=0",
      "-movflags", "+faststart",
      FINAL_MP4,
    ],
    { stdio: "inherit" }
  );

  const finalDur = getDuration(ffprobe, FINAL_MP4);
  const sizeMB = (fs.statSync(FINAL_MP4).size / (1024 * 1024)).toFixed(2);
  console.log(`\n✅ FINAL SHORT READY: ${FINAL_MP4}`);
  console.log(`   Duration: ${finalDur.toFixed(2)}s | Size: ${sizeMB} MB | 1080x1920 30fps`);

  fs.rmSync(TMP_DIR, { recursive: true, force: true });
}

main();
