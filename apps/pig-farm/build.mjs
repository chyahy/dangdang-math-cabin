import {readFile,writeFile,copyFile,readdir,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const app=path.dirname(fileURLToPath(import.meta.url));
const site=path.resolve(app,'../../site'),out=path.join(site,'pig-farm');
await mkdir(out,{recursive:true});
for(const file of ['index.html','control.js','scenes.js','sound.js','stage.js','gsap.min.js'])
  await copyFile(path.join(app,file),path.join(out,file));
// A single cacheable bundle avoids a burst of nearly a hundred requests on classroom Wi-Fi.
const pictures={},embedded={};
for(const file of (await readdir(path.join(app,'assets'))).sort()){
  if(!file.endsWith('.webp'))continue;
  const key=path.basename(file,'.webp');
  pictures[key]=file;
  embedded[key]='data:image/webp;base64,'+(await readFile(path.join(app,'assets',file))).toString('base64');
}
if(Object.keys(pictures).length!==92)throw Error('Incomplete pig-farm artwork');
await writeFile(path.join(out,'art.js'),'const pictures='+JSON.stringify(pictures)+';\nwindow.embedded='+JSON.stringify(embedded)+';\n');
await mkdir(path.join(site,'portal-assets'),{recursive:true});
await copyFile(path.join(app,'cover.webp'),path.join(site,'portal-assets/game-pig-farm.webp'));
console.log('Built pig-farm, 92 illustrations and gallery cover.');
