// Genera Anonimizzatore_Domande.html (unico file offline: JSZip + pdf.js incorporati)
import fs from "node:fs"; import path from "node:path"; import url from "node:url";
const dir=path.dirname(url.fileURLToPath(import.meta.url));
const rd=f=>fs.readFileSync(path.join(dir,f));
// Immagine coordinata: stile.css, font e logo diventano parte del file (nessun collegamento esterno)
const b64=f=>rd(f).toString("base64");
const metti=(testo,a,b)=>{if(!testo.includes(a)) throw new Error("manca nel sorgente: "+a); return testo.replace(a,()=>b);};
const stile=rd("stile.css").toString("utf8")
  .replace(/url\((font\/[\w-]+\.woff2)\)/g,(_,f)=>`url(data:font/woff2;base64,${b64(f)})`)
  .replace("url(profilo.svg)","none"); // illustrazione delle sole pagine di presentazione
if(/url\((?!data:)/.test(stile)) throw new Error("stile.css contiene un collegamento non incorporato");
let html=rd("app.src.html").toString("utf8");
html=metti(html,'<link rel="stylesheet" href="stile.css">',"<style>\n/* Titillium Web: SIL Open Font License 1.1, testo in src/font/LICENZA-OFL.txt */\n"+stile+"</style>");
html=metti(html,'src="logo/logo.png"','src="data:image/png;base64,'+b64("logo/logo.png")+'"');
const jszip=rd("jszip.min.js").toString("utf8");
if(/<\/script/i.test(jszip)) throw new Error("jszip contiene </script>");
html=html.replace("<!--JSZIP-->",()=>"<script>/*! JSZip v3.10.1 - MIT */\n"+jszip+"\n</script>");
html=html.replace("<!--PDFJS-->",()=>
  '<!-- pdf.js (Mozilla, Apache-2.0), codificato base64 e caricato localmente -->\n'+
  '<script type="text/plain" id="pdfjs-lib">'+rd("pdf.min.mjs").toString("base64")+'</script>\n'+
  '<script type="text/plain" id="pdfjs-worker">'+rd("pdf.worker.min.mjs").toString("base64")+'</script>');
fs.writeFileSync(path.join(dir,"..","Anonimizzatore_Domande.html"),html);
if(process.argv[2]) fs.writeFileSync(process.argv[2],html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,""));
console.log("ok",(html.length/1e6).toFixed(2),"MB");
