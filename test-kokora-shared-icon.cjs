const assert=require('node:assert/strict'),fs=require('node:fs');
const publicPages=['index.html','account.html','topics.html','dictionary-sources.html','voice-offline-test.html','voice-test.html','voice-time-pilot.html'];
for(const name of publicPages){
 const html=fs.readFileSync(name,'utf8');
 assert.match(html,/<link rel="icon" type="image\/png" sizes="16x16" href="favicon-kokora-rounded-16.png">/,name);
 assert.match(html,/<link rel="icon" type="image\/png" sizes="32x32" href="favicon-kokora-rounded-32.png">/,name);
 assert.match(html,/<link rel="icon" type="image\/svg\+xml" sizes="any" href="favicon-kokora-rounded.svg">/,name);
 assert.match(html,/<link rel="apple-touch-icon" sizes="180x180" href="icon-chick-cream-180.png">/,name);
}
assert.match(fs.readFileSync('privacy.html','utf8'), /href="favicon-chick\.png\?v=54\.21"/);
assert(fs.existsSync('favicon-chick.png'));
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.deepEqual(manifest.icons,[{src:'icon-chick-cream-192.png',sizes:'192x192',type:'image/png'},{src:'icon-chick-cream-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]);
const sw=fs.readFileSync('sw.js','utf8');
assert(sw.includes('./favicon-chick.png?v=54.21'));
for(const name of ['favicon-kokora-rounded-16.png','favicon-kokora-rounded-32.png','favicon-kokora-rounded.svg']){
 assert(fs.existsSync(name),name);
 assert(sw.includes('./'+name),name);
}
console.log('All Kokora pages use one rounded icon, and original home-screen manifest is unchanged.');
