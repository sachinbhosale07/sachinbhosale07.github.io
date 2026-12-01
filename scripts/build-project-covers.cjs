const fs=require('node:fs/promises'),path=require('node:path'),sharp=require('sharp');
const root=path.resolve(__dirname,'..'),out=path.join(root,'public/covers'),artDir=path.join(root,'asset-sources/cover-art');
const artwork={"fitness":true,"seller":true,"esim":true,"ai-brain":true,"music":true,"conference":true,"fashion":true,"quiz":true,"agency-growth":true,"affiliate-publishing":true,"campaign-target":true,"chat":true,"price-tag":true,"shield":true};
const covers=[
 ['fitness-buddy',['MY FITNESS','BUDDY'],'GYM MANAGEMENT APP','Memberships. Teams. Everyday operations.','fitness','fitness'],
 ['affdude',['AFFDUDE'],'HEADLESS WORDPRESS','A directory built for discovery.','affdude','search-orbit'],
 ['seller-tools-hub',['SELLER','TOOLS HUB'],'TOOLS & COMPARISONS','Find the tools. Build the seller stack.','seller','seller'],
 ['esimtweaks',['eSIMTWEAKS'],'HEADLESS PUBLISHING','Useful comparisons. Better journeys.','esimtweaks','esim'],
 ['affinco',['AFFINCO'],'COMPANY WEBSITE','Development. Technical SEO. Ongoing care.','affinco','agency-growth'],
 ['affmaven',['AFFMAVEN'],'PUBLISHING WEBSITE','Practical systems for content at scale.','affmaven','affiliate-publishing'],
 ['affninja',['AFFNINJA'],'PUBLISHING WEBSITE','Fast pages. Focused publishing.','affninja','campaign-target'],
 ['aimojo',['AIMOJO'],'AI TOOLS DIRECTORY','Helping readers discover useful tools.','aimojo','ai-brain'],
 ['dynamic-dates',['DYNAMIC','SEO DATES'],'WORDPRESS PLUGIN','One small plugin. Less repetitive work.','dates','dynamic-dates'],
 ['affmashup',['AFFMASHUP'],'AFFILIATE EVENTS & COMMUNITY','Conferences. Side events. Better connections.','affmashup','conference'],
 ['affdigest',['AFFDIGEST'],'AFFILIATE NETWORK INTELLIGENCE','Facts with a source and a date.','affdigest','plugin-block'],
 ['esimaddict',['eSIMADDICT'],'PRICE-PER-GB COMPARISON','Know what a gigabyte actually costs.','esimaddict','price-tag'],
 ['esimninja',['eSIMNINJA'],'TRAVEL eSIM COMPARISON','Current plans for every destination.','esimninja','speed-bolt'],
 ['hostingscale',['HOSTING','SCALE'],'HOSTING COMPARISON','Renewal prices beside every deal.','hostingscale','hosting-nodes'],
 ['proxymojo',['PROXYMOJO'],'PROXY & PRIVACY TOOLS','Choose on evidence, not hype.','proxymojo','shield'],
 ['spotify',['SPOTIFY','CLONE'],'EARLY WEB PROJECT','A music player made for learning.','github','music'],
 ['ichat',['iCHAT'],'REAL-TIME CHAT APP','Small messages. Real-time connections.','github','chat'],
 ['animewear',['ANIMEWEAR'],'EARLY E-COMMERCE PROJECT','An exercise in building a storefront.','github','fashion'],
 ['quiz',['QUIZ APP'],'EARLY WEB PROJECT','Questions. Answers. A little JavaScript.','github','quiz'],
];
const xml=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
async function buildCover([id,lines,category,description,logo,art]){
 const title=lines.map((line,i)=>`<text x="62" y="${lines.length===1?326:280+i*105}" font-size="${line.length>10?78:92}" font-weight="900" letter-spacing="-4" fill="url(#silver)">${xml(line)}</text>`).join('');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f0f6f7"/><stop offset="1" stop-color="#a1b6c0"/></linearGradient><radialGradient id="glow"><stop stop-color="#9fe5c9" stop-opacity=".12"/><stop offset="1" stop-color="#0c0c0c" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="#0c0c0c"/><circle cx="950" cy="320" r="360" fill="url(#glow)"/><circle cx="940" cy="330" r="225" fill="none" stroke="#d7e2ea" stroke-opacity=".12"/><circle cx="940" cy="330" r="245" fill="none" stroke="#9fe5c9" stroke-opacity=".08"/><path d="M62 531H1138" stroke="#d7e2ea" stroke-opacity=".18"/><rect x="60" y="59" width="64" height="64" rx="17" fill="#f4f7f5"/><g font-family="Arial,Helvetica,sans-serif"><text x="148" y="98" font-size="15" letter-spacing="2.5" fill="#9fe5c9">${xml(category)}</text>${title}<text x="65" y="464" font-size="21" fill="#bbc4ca">${xml(description)}</text><text x="64" y="578" font-size="15" letter-spacing="2" fill="#cbd8de">SACHIN BHOSALE</text><text x="1137" y="578" text-anchor="end" font-size="13" letter-spacing="2" fill="#8f9ca4">SELECTED WORK</text></g></svg>`;
 const artPath=artwork[art]?path.join(artDir,art+'.webp'):path.join(root,'public/art',art+'.webp');
 const rendered=await sharp(artPath).resize(460,420,{fit:'inside'}).png().toBuffer({resolveWithObject:true});
 let object=rendered.data;
 const {width,height}=rendered.info;
 if(!artwork[art]){
  const mask=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="x"><stop stop-color="white" stop-opacity="0"/><stop offset=".16" stop-color="white"/><stop offset=".84" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".16" stop-color="white"/><stop offset=".84" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient><mask id="vertical"><rect width="100%" height="100%" fill="url(#y)"/></mask></defs><rect width="100%" height="100%" fill="url(#x)" mask="url(#vertical)"/></svg>`);
  object=await sharp(object).composite([{input:mask,blend:'dest-in'}]).png().toBuffer();
 }
 const icon=await sharp(path.join(out,'logos',logo+'.png')).resize(44,44).png().toBuffer();
 const image=sharp(Buffer.from(svg)).composite([{input:object,left:710+Math.round((460-width)/2),top:110+Math.round((420-height)/2)},{input:icon,left:70,top:69}]);
 await image.clone().webp({quality:88}).toFile(path.join(out,id+'.webp'));
 await image.clone().jpeg({quality:91,mozjpeg:true}).toFile(path.join(out,id+'.jpg'));
 return {id,width:1200,height:630,art,logo};
}

(async()=>{if(new Set(covers.map(cover=>cover[5])).size!==covers.length)throw new Error('Every project must use distinct artwork.');const records=[];for(const cover of covers)records.push(await buildCover(cover));const file=path.join(root,'asset-sources/project-covers.json');const manifest=JSON.parse(await fs.readFile(file,'utf8'));manifest.covers=records;manifest.uniqueIllustrations=records.length;await fs.writeFile(file,JSON.stringify(manifest,null,2));console.log(`Rebuilt ${records.length} unique niche-specific project covers.`);})().catch(error=>{console.error(error.message);process.exitCode=1;});
