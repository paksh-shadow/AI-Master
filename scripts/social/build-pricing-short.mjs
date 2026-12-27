import fs from "fs";
import path from "path";
import sharp from "sharp";
import { execFileSync } from "child_process";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const ART = "C:\\Users\\Heman\\.gemini\\antigravity\\brain\\63cea6fd-f36e-4e7a-a7c5-70f8cf850f7b";
const SLUG = "chatgpt-vs-claude-vs-gemini-india-pricing-2027";
const BASE = path.join(ROOT, "public", "social", SLUG);
const LAYERS = path.join(BASE, "short-layers");
const AUDIO = path.join(BASE, "short-audio");
const TMP = path.join(BASE, "short-tmp");
const LOGO = path.join(ROOT, "public", "logo.svg");
const EBOOK = path.join(ROOT, "public", "ebooks", "topmate-cover-1280x720.png");
const FINAL_MP4 = path.join(BASE, "india-ai-pricing-short.mp4");

const CHAR_SRC = {
  closed: path.join(ART, "indian_tech_creator_3d_1798346569622.jpg"),
  mid: path.join(ART, "indian_tech_creator_3d_slightly_open_1798346654718.jpg"),
  open: path.join(ART, "indian_tech_creator_3d_open_mouth_v2_1798346676977.jpg"),
  blink: path.join(ART, "indian_tech_creator_3d_blink_1798346640848.jpg"),
  point: path.join(ART, "indian_tech_creator_3d_gesture_1798354738849.jpg"),
  explain: path.join(ART, "indian_tech_creator_explaining_3d_1798354740517.jpg"),
};
const FPS = 30;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
async function saveSvg(file, w, h, body) {
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)).png().toFile(path.join(LAYERS, file));
}
async function saveCap(file, segs1, segs2 = [], bc = "#f97316") {
  const rl = (segs, y) => `<text x="490" y="${y}" text-anchor="middle" xml:space="preserve" font-family="Segoe UI, Arial, sans-serif" font-size="31">${segs.map((s) => `<tspan fill="${s.c || "#fff"}" font-weight="${s.b ? 900 : 700}">${esc(s.t).replace(/ /g, "\u00A0")}</tspan>`).join("")}</text>`;
  const h = segs2.length ? 128 : 94;
  await saveSvg(file, 980, h, `<rect width="980" height="${h}" rx="26" fill="rgba(5,8,18,0.92)" stroke="${bc}" stroke-width="2.5"/>${rl(segs1, segs2.length ? 52 : 58)}${segs2.length ? rl(segs2, 98) : ""}`);
}
function findBin(name) {
  try { execFileSync("where.exe", [name], { stdio: "ignore" }); return name; } catch {
    const local = process.env.LOCALAPPDATA || "";
    const link = path.join(local, "Microsoft", "WinGet", "Links", `${name}.exe`);
    if (fs.existsSync(link)) return link;
    for (const e of fs.readdirSync(path.join(local, "Microsoft", "WinGet", "Packages"))) {
      if (!e.toLowerCase().includes("ffmpeg")) continue;
      for (const s of fs.readdirSync(path.join(local, "Microsoft", "WinGet", "Packages", e))) {
        const bp = path.join(local, "Microsoft", "WinGet", "Packages", e, s, "bin", `${name}.exe`);
        if (fs.existsSync(bp)) return bp;
      }
    }
    throw new Error(`Missing ${name}.exe`);
  }
}
function dur(ffprobe, fp) {
  return parseFloat(execFileSync(ffprobe, ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", fp], { encoding: "utf8" }).trim());
}

function buildStates(ffmpeg, wav, totalDur, scIdx, gOff) {
  const sr = 16000;
  const pcm = execFileSync(ffmpeg, ["-v", "error", "-i", wav, "-f", "s16le", "-ac", "1", "-ar", String(sr), "pipe:1"], { maxBuffer: 50 * 1024 * 1024 });
  const totS = Math.floor(pcm.length / 2);
  const spf = Math.floor(sr / FPS);
  const totF = Math.ceil(totalDur * FPS);
  const rawE = [];
  for (let f = 0; f < totF; f++) {
    const s0 = f * spf;
    if (s0 >= totS) { rawE.push(0); continue; }
    const s1 = Math.min(totS, s0 + spf);
    let sq = 0;
    for (let i = s0; i < s1; i++) { const v = pcm.readInt16LE(i * 2) / 32768; sq += v * v; }
    rawE.push(Math.sqrt(sq / Math.max(1, s1 - s0)));
  }
  const en = rawE.map((_, i) => (rawE[Math.max(0, i - 1)] + rawE[i] + rawE[Math.min(rawE.length - 1, i + 1)]) / 3);
  const act = en.filter((e) => e > 0.01).sort((a, b) => a - b);
  const openT = act.length > 5 ? act[Math.floor(act.length * 0.56)] : 0.06;
  const midT = act.length > 5 ? act[Math.floor(act.length * 0.18)] : 0.025;
  const out = []; let last = "closed"; let hold = 0;
  for (let f = 0; f < totF; f++) {
    const t = f / FPS; const gf = gOff + f;
    const isPoint = (scIdx === 1 && t < 2.5) || (scIdx === 3 && t >= 4.0 && t < 8.5) || (scIdx === 4 && t >= 2.8 && t < 7.5);
    const isExplain = (scIdx === 2 && t >= 0.8 && t < 5.5) || (scIdx === 3 && t >= 0.6 && t < 3.5);
    if (isPoint && en[f] >= midT * 0.7) { out.push("point"); last = "point"; continue; }
    if (isExplain && en[f] >= midT * 0.7) { out.push("explain"); last = "explain"; continue; }
    if (gf % 130 >= 92 && gf % 130 < 96) { out.push("blink"); continue; }
    let tgt = "closed"; if (en[f] >= openT) tgt = "open"; else if (en[f] >= midT) tgt = "mid";
    if (tgt !== last && hold >= 3) { last = tgt; hold = 0; } else hold++;
    out.push(last);
  }
  return out;
}

async function makeLayers() {
  fs.mkdirSync(LAYERS, { recursive: true });
  const logoBuf = await sharp(LOGO).resize(60, 60).png().toBuffer();
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="140"><defs><linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#10b981"/><stop offset="50%" stop-color="#f97316"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs><rect width="1080" height="9" fill="url(#hb)"/><text x="140" y="88" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="900" fill="#fff" letter-spacing="1.8">AI MASTER</text><text x="140" y="114" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="#94a3b8">AIMASTERBLOG.IN</text><rect x="756" y="58" width="268" height="44" rx="22" fill="rgba(249,115,22,0.2)" stroke="#fb923c" stroke-width="2"/><text x="890" y="87" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#fb923c">INDIA PRICE 2027</text></svg>`)).composite([{ input: logoBuf, top: 52, left: 64 }]).png().toFile(path.join(LAYERS, "header.png"));

  // Scene-themed top glows
  await saveSvg("bg1.png", 1080, 700, `<defs><radialGradient id="g" cx="50%" cy="28%" r="58%"><stop offset="0%" stop-color="#f97316" stop-opacity="0.3"/><stop offset="100%" stop-color="#f97316" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="700" fill="url(#g)"/>`);
  await saveSvg("bg2.png", 1080, 700, `<defs><radialGradient id="g" cx="35%" cy="28%" r="58%"><stop offset="0%" stop-color="#10b981" stop-opacity="0.28"/><stop offset="100%" stop-color="#10b981" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="700" fill="url(#g)"/>`);
  await saveSvg("bg3.png", 1080, 700, `<defs><radialGradient id="g" cx="65%" cy="28%" r="58%"><stop offset="0%" stop-color="#3b82f6" stop-opacity="0.3"/><stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="700" fill="url(#g)"/>`);

  // Scene 1: Hero Hook Card (3 logos side-by-side price anchor!)
  await saveSvg("s1.png", 952, 410, `<rect width="952" height="410" rx="30" fill="rgba(7,12,26,0.92)" stroke="#fb923c" stroke-width="2.5"/>
    <text x="476" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#fb923c" letter-spacing="1.5">DEC 2026 INDIA PRICING</text>
    <text x="476" y="130" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="900" fill="#fff">₹0 vs ₹399 vs ₹2,399</text>
    <rect x="40" y="176" width="276" height="190" rx="22" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2.5"/>
    <text x="178" y="228" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#34d399">CHATGPT</text>
    <text x="178" y="286" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900" fill="#fff">₹399+</text>
    <text x="178" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">Go · Plus ₹1,999</text>
    <rect x="338" y="176" width="276" height="190" rx="22" fill="rgba(249,115,22,0.16)" stroke="#f97316" stroke-width="2.5"/>
    <text x="476" y="228" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c">CLAUDE</text>
    <text x="476" y="286" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900" fill="#fff">₹2,399</text>
    <text x="476" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">18% GST Included</text>
    <rect x="636" y="176" width="276" height="190" rx="22" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2.5"/>
    <text x="774" y="228" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#60a5fa">GEMINI</text>
    <text x="774" y="286" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900" fill="#fff">₹399+</text>
    <text x="774" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">5 TB on Pro!</text>`);

  // Scene 2: ₹399 Battle Cards
  await saveSvg("s2a.png", 952, 184, `<rect width="952" height="184" rx="26" fill="rgba(7,12,26,0.92)" stroke="#10b981" stroke-width="3"/><text x="40" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="800" fill="#34d399">CHATGPT GO · ₹399/MO</text><text x="40" y="110" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="900" fill="#fff">Zyada Chats + Images</text><text x="40" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#cbd5e1">Best budget daily AI assistant</text>`);
  await saveSvg("s2b.png", 952, 184, `<rect width="952" height="184" rx="26" fill="rgba(7,12,26,0.92)" stroke="#3b82f6" stroke-width="3"/><text x="40" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="800" fill="#60a5fa">GOOGLE AI PLUS · ₹399/MO</text><text x="40" y="110" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="900" fill="#fff">200–400 GB Storage Free!</text><text x="40" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#cbd5e1">Google One + Gmail &amp; Docs bundled</text>`);

  // Scene 3: Pro Tier Comparison Bars
  await saveSvg("s3a.png", 952, 134, `<rect width="952" height="134" rx="22" fill="rgba(7,12,26,0.92)" stroke="#10b981" stroke-width="2.5"/><text x="38" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="900" fill="#34d399">ChatGPT Plus</text><text x="914" y="54" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="36" font-weight="900" fill="#fff">₹1,999/mo</text><text x="38" y="100" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#cbd5e1">Voice, Deep Research &amp; Custom GPTs</text>`);
  await saveSvg("s3b.png", 952, 134, `<rect width="952" height="134" rx="22" fill="rgba(7,12,26,0.92)" stroke="#f97316" stroke-width="2.5"/><text x="38" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="900" fill="#fb923c">Claude Pro (GST incl.)</text><text x="914" y="54" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="36" font-weight="900" fill="#fff">₹2,399/mo</text><text x="38" y="100" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#cbd5e1">Best writing &amp; Claude Code (₹23,999/yr)</text>`);
  await saveSvg("s3c.png", 952, 134, `<rect width="952" height="134" rx="22" fill="rgba(7,12,26,0.92)" stroke="#3b82f6" stroke-width="2.5"/><text x="38" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="900" fill="#60a5fa">Google AI Pro</text><text x="914" y="54" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="36" font-weight="900" fill="#fff">₹1,950/mo</text><text x="38" y="100" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#cbd5e1">MASSIVE 5 TB storage + Gmail/Docs AI!</text>`);

  // Scene 4: Real Playbook Mockup + Clear CTA
  const thumb = await sharp(EBOOK).resize(330, 186, { fit: "cover" }).png().toBuffer();
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="952" height="418"><defs><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#ea580c"/></linearGradient></defs><rect width="952" height="418" rx="30" fill="rgba(7,12,26,0.94)" stroke="#f97316" stroke-width="3"/><text x="396" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#fb923c" letter-spacing="1.4">WORKS ON ALL 3 TOOLS</text><text x="396" y="114" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="900" fill="#fff">1,000 AI Prompts</text><text x="396" y="156" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#cbd5e1">93-Page PDF · Just ₹199</text><text x="396" y="192" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#34d399">✓ Free se shuru karo + smart prompts</text><rect x="34" y="244" width="884" height="66" rx="18" fill="rgba(34,211,238,0.14)" stroke="#22d3ee" stroke-width="2"/><circle cx="78" cy="277" r="19" fill="#22d3ee"/><text x="78" y="285" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="900" fill="#050812">1</text><text x="114" y="287" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="800" fill="#67e8f9">Full Price Guide → aimasterblog.in</text><rect x="34" y="326" width="884" height="68" rx="18" fill="url(#cb)"/><circle cx="128" cy="360" r="19" fill="#fff"/><text x="128" y="368" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="900" fill="#ea580c">2</text><text x="164" y="370" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#fff">Link in Bio → ₹199 Prompts Playbook!</text></svg>`)).composite([{ input: thumb, top: 34, left: 34 }]).png().toFile(path.join(LAYERS, "s4.png"));

  // Word-highlighted captions
  await saveCap("c1.png", [{ t: "Payment se pehle " }, { t: "40 sec", c: "#fbbf24", b: true }, { t: " ye dekh lo!" }], [], "#f97316");
  await saveCap("c2.png", [{ t: "₹399 budget: " }, { t: "ChatGPT Go", c: "#34d399", b: true }, { t: " vs " }, { t: "Google AI Plus", c: "#60a5fa", b: true }], [], "#10b981");
  await saveCap("c3.png", [{ t: "Pro: " }, { t: "₹1,999", c: "#34d399", b: true }, { t: " · " }, { t: "₹2,399 GST", c: "#fb923c", b: true }, { t: " · " }, { t: "₹1,950 (5TB!)", c: "#60a5fa", b: true }], [], "#3b82f6");
  await saveCap("c4.png", [{ t: "Full guide: " }, { t: "aimasterblog.in", c: "#22d3ee", b: true }, { t: " · Follow!" }], [], "#f97316");
}

async function main() {
  const ffmpeg = findBin("ffmpeg");
  const ffprobe = findBin("ffprobe");
  fs.mkdirSync(TMP, { recursive: true });
  await makeLayers();

  const charPng = {};
  for (const [k, s] of Object.entries(CHAR_SRC)) {
    const o = path.join(TMP, `c_${k}.png`);
    await sharp(s).resize(1080, 1920, { fit: "cover" }).png().toFile(o);
    charPng[k] = o;
  }

  let gOff = 0; const states = []; const aLines = []; const wins = [];
  for (const sc of [{ idx: 1, f: "p1.mp3", pad: 0.3 }, { idx: 2, f: "p2.mp3", pad: 0.3 }, { idx: 3, f: "p3.mp3", pad: 0.3 }, { idx: 4, f: "p4.mp3", pad: 0.65 }]) {
    const wOut = path.join(TMP, `w_${sc.idx}.wav`);
    execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", path.join(AUDIO, sc.f), "-af", `silenceremove=start_periods=1:start_threshold=-42dB,highpass=f=75,lowpass=f=9800,equalizer=f=220:t=q:w=1.2:g=1.6,acompressor=threshold=-19dB:ratio=2.2:attack=10:release=140,apad=pad_dur=${sc.pad},loudnorm=I=-14:TP=-1.5:LRA=9`, "-ar", "48000", "-ac", "2", wOut]);
    const td = dur(ffprobe, wOut);
    const st = buildStates(ffmpeg, wOut, td, sc.idx, gOff);
    wins.push({ idx: sc.idx, s: gOff / FPS, e: (gOff + st.length) / FPS });
    states.push(...st); gOff += st.length; aLines.push(`file '${wOut.replace(/\\/g, "/")}'`);
  }
  const aList = path.join(TMP, "al.txt"); fs.writeFileSync(aList, aLines.join("\n"));
  const mWav = path.join(TMP, "master.wav"); execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", aList, "-c", "copy", mWav]);
  const totalDur = dur(ffprobe, mWav);

  const fl = []; let r0 = 0;
  for (let i = 1; i <= states.length; i++) {
    if (i === states.length || states[i] !== states[r0]) {
      fl.push(`file '${charPng[states[r0]].replace(/\\/g, "/")}'`);
      fl.push(`duration ${((i - r0) / FPS).toFixed(6)}`);
      r0 = i;
    }
  }
  fl.push(`file '${charPng.closed.replace(/\\/g, "/")}'`);
  const lc = path.join(TMP, "lc.txt"); fs.writeFileSync(lc, fl.join("\n"));
  const baseBoy = path.join(TMP, "base.mp4");
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lc, "-vf", `fps=${FPS},scale=1112:1978,zoompan=z='1.0+0.015*(1-cos(2*PI*on/190))':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=${FPS},format=yuv420p`, "-t", totalDur.toFixed(3), "-c:v", "libx264", "-preset", "fast", "-crf", "17", baseBoy]);

  const inputs = ["-i", baseBoy, "-i", mWav]; let idx = 2;
  const add = (fp) => { inputs.push("-loop", "1", "-t", totalDur.toFixed(3), "-i", path.join(LAYERS, fp)); return idx++; };
  const bg1 = add("bg1.png"), bg2 = add("bg2.png"), bg3 = add("bg3.png"), hdr = add("header.png");
  const s1 = add("s1.png"), s2a = add("s2a.png"), s2b = add("s2b.png");
  const s3a = add("s3a.png"), s3b = add("s3b.png"), s3c = add("s3c.png"), s4 = add("s4.png");
  const c1 = add("c1.png"), c2 = add("c2.png"), c3 = add("c3.png"), c4 = add("c4.png");

  const [w1, w2, w3, w4] = wins;
  const f = [
    `[0:v][${bg1}:v]overlay=0:0:enable='between(t,0,${w1.e.toFixed(2)})'[g1]`,
    `[g1][${bg2}:v]overlay=0:0:enable='between(t,${w2.s.toFixed(2)},${w2.e.toFixed(2)})'[g2]`,
    `[g2][${bg3}:v]overlay=0:0:enable='between(t,${w3.s.toFixed(2)},${w4.e.toFixed(2)})'[g3]`,
    `[g3][${hdr}:v]overlay=0:0[vh]`,
  ];
  let last = "vh";
  const ov = (im, nm, x, y, s, e, ev = false) => {
    const nx = `o_${nm}`;
    f.push(`[${last}][${im}:v]overlay=x='${x}':y='${y}'${ev ? ":eval=frame" : ""}:enable='between(t,${s.toFixed(2)},${e.toFixed(2)})'[${nx}]`);
    last = nx;
  };
  const ex = (tx, st, off) => `if(lt(t,${st}),W+${Math.abs(off)},if(lt(t,${(st + 0.52).toFixed(2)}),${tx}+${off}*pow(1-(t-${st})/0.52,3),${tx}))`;

  ov(s1, "s1", "64", "162", 0, w1.e - 0.04);
  ov(s2a, "s2a", ex(64, Number(w2.s.toFixed(2)), -1080), "168", w2.s, w2.e - 0.04, true);
  ov(s2b, "s2b", ex(64, Number((w2.s + 2.2).toFixed(2)), 1080), "384", w2.s + 2.2, w2.e - 0.04, true);
  ov(s3a, "s3a", ex(64, Number(w3.s.toFixed(2)), -1080), "162", w3.s, w3.e - 0.04, true);
  ov(s3b, "s3b", ex(64, Number((w3.s + 2.0).toFixed(2)), 1080), "318", w3.s + 2.0, w3.e - 0.04, true);
  ov(s3c, "s3c", ex(64, Number((w3.s + 4.2).toFixed(2)), -1080), "474", w3.s + 4.2, w3.e - 0.04, true);
  ov(s4, "s4", "64", "162", w4.s, w4.e);

  ov(c1, "c1", "50", "1636", 0, w1.e - 0.04);
  ov(c2, "c2", "50", "1636", w2.s, w2.e - 0.04);
  ov(c3, "c3", "50", "1636", w3.s, w3.e - 0.04);
  ov(c4, "c4", "50", "1636", w4.s, w4.e);

  const fo = Math.max(0.2, totalDur - 0.45).toFixed(2);
  f.push(
    `color=c=0xf97316:s=980x8:r=${FPS}:d=${totalDur.toFixed(3)}[pbar]`,
    `[${last}]drawbox=x=50:y=1602:w=980:h=8:color=white@0.2:t=fill[pb0]`,
    `[pb0][pbar]overlay=x='min(50,max(-930,-930+980*(t/${totalDur.toFixed(3)})))':y=1602:eval=frame[pb1]`,
    `[pb1]drawbox=x=0:y=1598:w=50:h=16:color=0x060b18@0.98:t=fill[pb2]`,
    `[pb2]fade=t=out:st=${fo}:d=0.4,format=yuv420p[vout]`
  );

  execFileSync(ffmpeg, ["-y", "-loglevel", "error", ...inputs, "-filter_complex", f.join(";"), "-map", "[vout]", "-map", "1:a", "-t", totalDur.toFixed(3), "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-r", String(FPS), "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart", FINAL_MP4], { stdio: "inherit" });
  const fd = dur(ffprobe, FINAL_MP4);
  console.log(`✅ PRICING SHORT READY: ${FINAL_MP4} (${fd.toFixed(2)}s, ${(fs.statSync(FINAL_MP4).size / 1048576).toFixed(2)} MB)`);
  fs.rmSync(TMP, { recursive: true, force: true });
}
main().catch((e) => { console.error(e); process.exit(1); });
