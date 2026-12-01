const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const { sources } = require('../asset-sources/illustrations/manifest.json');
const root = path.resolve(__dirname, '..');
(async () => {
  const output = path.join(root, 'public/illustrations');
  await fs.mkdir(output, { recursive: true });
  let bytes = 0;
  for (const [id, source] of Object.entries(sources)) {
    const file = path.join(output, `${id}.webp`);
    await sharp(path.join(root, source)).trim({background:'#00000000',threshold:8}).resize(224,224,{fit:'contain',background:'#00000000'}).extend({top:16,bottom:16,left:16,right:16,background:'#00000000'}).webp({quality:90,alphaQuality:100}).toFile(file);
    bytes += (await fs.stat(file)).size;
  }
  console.log(`Built ${Object.keys(sources).length} illustrated icons (${Math.round(bytes/1024)} KB total).`);
})().catch(error => { console.error(error); process.exitCode = 1; });
