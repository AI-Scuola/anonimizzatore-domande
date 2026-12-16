// Genera Anonimizzatore_Domande.html (unico file offline: JSZip + pdf.js incorporati)
import fs from "node:fs"; import path from "node:path"; import url from "node:url";
const dir=path.dirname(url.fileURLToPath(import.meta.url));
const rd=f=>fs.readFileSync(path.join(dir,f));
let html=rd("app.src.html").toString("utf8");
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
