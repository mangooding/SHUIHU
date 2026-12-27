// Local web browsers block uploading file: textures to WebGL. Inline just these assets.
const fs=require('node:fs');
const webp=path=>'data:image/webp;base64,'+fs.readFileSync(path).toString('base64');
const art=Array.from({length:109},(_,i)=>webp(i?'art/stars/'+i+'.webp':'art/sky.webp'));
fs.writeFileSync('art/offline.js','window.offlineArt='+JSON.stringify(art)+';\n');
