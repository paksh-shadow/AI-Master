const fs = require('fs');
const content = fs.readFileSync('public/sitemap.xml', 'utf-8');
const lines = content.split('\n');

let total = 0;
let blog = 0;
let staticUrls = 0;

lines.forEach(line => {
  if (line.includes('<loc>')) total++;
  if (line.match(/https?:\/\/.*\/blog\//)) blog++;
  // Static URLs: aimasterblog.in without /blog/ path
  if (line.match(/https?:\/\/aimasterblog\.in[^\/]/) && !line.includes('/blog/')) staticUrls++;
});

console.log(`Total <loc> entries: ${total}`);
console.log(`Blog post URLs: ${blog}`);
console.log(`Static URLs: ${staticUrls}`);
console.log('---');
console.log('Blog URLs:');
lines.forEach(line => {
  if (line.match(/https?:\/\/.*\/blog\//)) console.log(line.match(/<loc>(.+)<\/loc>/)[1]);
});