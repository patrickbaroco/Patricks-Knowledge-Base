const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const {chromium}=require('/tmp/fonts/node_modules/playwright-core');
const F='/tmp/fonts/node_modules/@fontsource/';
const face=(fam,file,w)=>`@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(F+file).toString('base64')}) format("woff2");}`;
const fonts=[face('Spectral','spectral/files/spectral-latin-400-normal.woff2',400),face('Spectral','spectral/files/spectral-latin-600-normal.woff2',600),
face('Public Sans','public-sans/files/public-sans-latin-400-normal.woff2',400),face('Public Sans','public-sans/files/public-sans-latin-600-normal.woff2',600),
face('Public Sans','public-sans/files/public-sans-latin-400-italic.woff2',400).replace('font-weight:400','font-style:italic;font-weight:400')].join('\n');
const css=fs.readFileSync('style.css','utf8');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}); const pg=await b.newPage();
 const files=fs.readdirSync('md').filter(f=>f.endsWith('.md')).filter(f=>!process.argv[2]||f.startsWith(process.argv[2]));
 for(const f of files){
  const n=f.slice(0,-3), title=fs.readFileSync('md/'+n+'.title','utf8');
  const body=execFileSync('pandoc',['-f','markdown-smart+pipe_tables','-t','html5','md/'+f],{maxBuffer:1e8}).toString().replace(/<colgroup>[\s\S]*?<\/colgroup>/g,'');
  const html=`<!doctype html><html><head><meta charset="utf-8"><style>${fonts}\n${css}${(n.startsWith("00")||n.startsWith("01"))?"body{line-height:1.44}":""}${n.startsWith("02")?"@page{margin:0.6in 0.8in 0.7in} body{font-size:9.8pt;line-height:1.42} h1{font-size:19pt} td{padding:3pt 6pt}":""}</style></head><body>${body}</body></html>`;
  await pg.setContent(html,{waitUntil:'load'}); await pg.evaluate(()=>document.fonts.ready);
  const esc=title.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  await pg.pdf({path:'out/'+n+'.pdf',format:'Letter',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<div></div>',
   footerTemplate:`<div style="font-family:sans-serif;font-size:8px;color:#6b7b7e;width:100%;padding:0 0.85in;display:flex;justify-content:space-between"><span>${esc}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`});
  console.log(n);
 }
 await b.close();
})();
