import {readFile, writeFile, readdir, mkdir, copyFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const app=path.dirname(fileURLToPath(import.meta.url));
const site=path.resolve(app,'../../site'), out=path.join(site,'decimal-shopping');
const portal=path.join(site,'portal-assets');
await mkdir(out,{recursive:true});
await mkdir(portal,{recursive:true});
for(const file of ['index.html','gsap.min.js','stage.js','market.js','match.js','refund.js','director.js']){
  await copyFile(path.join(app,file),path.join(out,file));
}
// Keep the art and audio local. Two cacheable bundles avoid 102 separate requests.
const files={}, pictures={}, sounds={};
for(const folder of ['art','audio']){
  const audio=folder==='audio';
  for(const file of (await readdir(path.join(app,folder))).sort()){
    if(!file.endsWith(audio?'.mp3':'.webp'))continue;
    const key=(audio?'s_':'')+path.parse(file).name;
    const data=await readFile(path.join(app,folder,file));
    if(!data.length || files[key])throw new Error('Invalid classroom asset: '+file);
    files[key]=folder+'/'+file;
    if(audio)sounds[key]=data.toString('base64');
    else pictures[key]='data:image/webp;base64,'+data.toString('base64');
  }
}
if(Object.keys(pictures).length!==79||Object.keys(sounds).length!==23)throw new Error('Incomplete shopping lesson');
await writeFile(path.join(out,'media.js'),'const files='+JSON.stringify(files)+',sounds='+JSON.stringify(sounds)+';\n');
await writeFile(path.join(out,'art.js'),'window.bundle='+JSON.stringify(pictures)+';\n');
for(const [src,dst] of [['cover','game-decimal-shopping'],['cashier','shopping-cashier']]){
  await copyFile(path.join(app,src+'.webp'),path.join(portal,dst+'.webp'));
}
console.log('Built decimal-shopping, 79 images, 23 audio clips and two portal images.');
