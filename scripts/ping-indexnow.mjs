const HOST = "www.aimasterblog.in";
const KEY = "617bde9f27bb043a3acf7b63a3380b94";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

const args = process.argv.slice(2).filter((a) => a.startsWith("http"));

async function getUrls() {
  if (args.length > 0) return args;
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) throw new Error(`Failed to fetch sitemap: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
}

const urlList = await getUrls();
console.log(`Submitting ${urlList.length} URL(s) to IndexNow...`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`IndexNow status: HTTP ${res.status} ${res.statusText}`);
const body = await res.text();
if (body) console.log(body.slice(0, 400));
if (![200, 202].includes(res.status)) process.exit(1);
