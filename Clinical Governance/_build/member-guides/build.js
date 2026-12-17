const fs=require('fs'),{execFileSync}=require('child_process');
const {chromium}=require('/tmp/fonts/node_modules/playwright-core');
const F='/tmp/fonts/node_modules/@fontsource/';
const face=(fam,file,w,it)=>`@font-face{font-family:"${fam}";font-weight:${w};${it?'font-style:italic;':''}src:url(data:font/woff2;base64,${fs.readFileSync(F+file).toString('base64')}) format("woff2");}`;
const fonts=[face('Spectral','spectral/files/spectral-latin-400-normal.woff2',400),face('Spectral','spectral/files/spectral-latin-600-normal.woff2',600),
face('Public Sans','public-sans/files/public-sans-latin-400-normal.woff2',400),face('Public Sans','public-sans/files/public-sans-latin-600-normal.woff2',600),
face('Public Sans','public-sans/files/public-sans-latin-400-italic.woff2',400,1),face('Public Sans','public-sans/files/public-sans-latin-600-italic.woff2',600,1)].join('\n');
const css=fs.readFileSync('style.css','utf8');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const pg=await b.newPage();
for(const [src,out,title] of JSON.parse(process.argv[2])){
 const body=execFileSync('pandoc',['-f','markdown-smart+pipe_tables','-t','html5',src],{maxBuffer:1e8}).toString().replace(/<colgroup>[\s\S]*?<\/colgroup>/g,'');
 await pg.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${fonts}\n${css}</style></head><body><div class="lbl">FOR COMMITTEE MEMBERS · DECEMBER 2026</div>${body}</body></html>`,{waitUntil:'load'});
 await pg.evaluate(()=>document.fonts.ready);
 await pg.pdf({path:out,format:'Letter',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<div></div>',
 footerTemplate:`<div style="font-family:sans-serif;font-size:8px;color:#6b7b7e;width:100%;padding:0 0.85in;display:flex;justify-content:space-between"><span>${title}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`});
 console.log(out);}
await b.close();})();
