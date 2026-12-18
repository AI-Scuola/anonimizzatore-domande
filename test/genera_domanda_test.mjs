import {PDFDocument,StandardFonts} from "pdf-lib"; import fs from "node:fs";
const out=process.argv[2];
const doc=await PDFDocument.create(); const f=await doc.embedFont(StandardFonts.Helvetica), fb=await doc.embedFont(StandardFonts.HelveticaBold);
const L=[
["b","AL DIRIGENTE SCOLASTICO"],["b","Liceo Scientifico Statale \"Enrico Fermi\" di Bologna"],[" ",""],
["b","DOMANDA DI CANDIDATURA PER INCARICO DI DOCENZA - CLASSE DI CONCORSO A027 (Matematica e Fisica)"],
["b","DOCUMENTO DI TEST - DATI INTERAMENTE INVENTATI"],[" ",""],
["","Il/La sottoscritto/a Chiara Valentini nata a Faenza (RA) il 14/05/1988,"],
["","codice fiscale VLNCHR88E54Z999K, residente a Imola (BO) in Via Garibaldi 27, CAP 40026,"],
["","tel. 300 123 4567, e-mail chiara.valentini88@posta.example, PEC chiara.valentini@pec.example,"],
["","documento di riconoscimento: carta d'identità n. CA12345BX rilasciata dal Comune di Imola il 03/02/2021,"],
["b","CHIEDE"],
["","di essere ammessa alla procedura di selezione per l'a.s. 2026/2027. A tal fine, consapevole delle sanzioni penali"],
["","previste dall'art. 76 del D.P.R. 445/2000,"],
["b","DICHIARA"],
["","1. di aver conseguito la Laurea Magistrale in Matematica (LM-40) presso l'Università degli Studi di Bologna"],
["","   il 21/07/2012 con votazione 110/110 e lode, relatore Prof. Marco Ferretti;"],
["","2. di aver conseguito il Dottorato di Ricerca in Matematica presso l'Università degli Studi di Padova il 15 marzo 2016;"],
["","3. di essere in possesso dell'abilitazione all'insegnamento per la classe A027 conseguita presso"],
["","   l'Università degli Studi di Ferrara il 30/06/2018;"],
["","4. di aver conseguito il Master di II livello in Didattica della Matematica presso l'Università Ca' Foscari Venezia"],
["","   il 10/12/2019;"],
["","5. di possedere la certificazione linguistica Cambridge C1 Advanced rilasciata dal British Council di Milano il 05/04/2017;"],
["","6. di aver prestato servizio come docente di Matematica e Fisica:"],
["","   - presso l'Istituto di Istruzione Superiore \"Alessandro Volta\" di Lodi dal 01/09/2019 al 30/06/2021;"],
["","   - presso il Liceo Classico \"Marco Minghetti\" di Bologna dal 01/09/2021 al 31/08/2025;"],
["","7. di aver svolto attività di tutor universitario presso il Politecnico di Milano nel 2015."],
[" ",""],
["","Referente per informazioni sul servizio: Dott.ssa Laura Bassi, dirigente del Liceo Classico \"Marco Minghetti\"."],
["","IBAN per eventuali rimborsi: IT60 X054 2811 1010 0000 0123 456"],
[" ",""],
["","Imola, 02/12/2026"],
["","Firma: Chiara Valentini"]];
let page=doc.addPage([595,842]), y=800;
for(const [t,s] of L){ if(y<60){page=doc.addPage([595,842]);y=800;} if(s) page.drawText(s,{x:40,y,size:9.5,font:t==="b"?fb:f}); y-=t===" "?10:15; }
// pagina 2 con modulo compilabile
const p2=doc.addPage([595,842]); p2.drawText("ALLEGATO A - Scheda anagrafica",{x:40,y:800,size:12,font:fb});
const form=doc.getForm();
[["Cognome","VALENTINI",760],["Nome","CHIARA",730],["Comune di nascita","Faenza",700],["Data di nascita","14/05/1988",670],["Cellulare","300 123 4567",640]].forEach(([lab,val,yy])=>{
  p2.drawText(lab+":",{x:40,y:yy+5,size:10,font:f}); const tf=form.createTextField("f_"+lab.replace(/\W/g,"")); tf.setText(val); tf.addToPage(p2,{x:180,y:yy,width:200,height:18,font:f});});
fs.writeFileSync(out,await doc.save()); console.log("ok");
