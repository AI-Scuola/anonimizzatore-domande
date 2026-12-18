# Anonimizzatore Domande Docenti

**Autori:** Enrico Bassi e Liceo Norberto Rosa

Scarica [lo ZIP](https://github.com/AI-Scuola/anonimizzatore-domande/archive/refs/heads/main.zip) ed estrailo.

Un unico file, `Anonimizzatore_Domande.html`: si apre con doppio clic in Chrome, Edge o Firefox.
Funziona offline e non invia nessun dato in rete: pdf.js e JSZip sono incorporati e una Content-Security-Policy blocca ogni connessione.

## Flusso
1. **Accesso** con password. La password (PBKDF2-SHA256, 600.000 iterazioni) cifra con AES-256-GCM l'archivio delle *pratiche*, cioè le corrispondenze tra dati veri e dati sintetici.
2. **Anonimizza domanda**: carichi il PDF (vanno bene anche .docx e .txt). Il programma estrae il testo, compresi i campi compilati dei moduli PDF, e propone i dati da sostituire. Li rivedi, li salvi e scarichi il **PDF anonimizzato** (oppure .docx o .txt).
3. Dai all'AI il PDF anonimizzato, il **tuo template .docx** e le istruzioni proposte dall'app. L'AI genera un .docx per ogni istituto da contattare.
4. **Ripristina documenti**: carichi tutti i .docx generati. Il programma riconosce da solo la pratica e rimette i dati veri mantenendo la formattazione del template. Scarichi i file uno per uno o in un .zip.

## Cosa viene sostituito (con dati sintetici verosimili)
| Dato | Esempio di sostituzione |
|---|---|
| Nome e cognome (docente, relatori, referenti) | Chiara Valentini → Silvia Zanardi |
| Luogo di nascita e di residenza, con la provincia | Faenza (RA) → Varese (VA) |
| Indirizzo, CAP | Via Garibaldi 27 → Via Carducci, 83 |
| Codice fiscale | codice inventato ma formalmente valido |
| E-mail / PEC, telefono, IBAN | valori inventati con lo stesso formato |
| N. documento d'identità, matricola | valore casuale con la stessa forma |
| **Tutte le date** | spostate tutte dello stesso numero di giorni (tra 60 e 305, avanti o indietro), così ordine e intervalli restano coerenti |

Per default gli **istituti** (università, licei, istituti, conservatori…) restano in chiaro, perché sono i destinatari delle lettere. Si possono comunque sostituire con nomi fittizi («Università Alfa»).

Al ripristino il programma riconosce i dati sintetici anche se l'AI:
- li ha scritti in MAIUSCOLO;
- ha invertito nome e cognome;
- ha spezzato un nome su più parti con formattazione diversa;
- ha riscritto una data in un altro formato (14/05/1988 ↔ 14 maggio 1988 ↔ 1988-05-14).

## Limiti
- Il PDF anonimizzato contiene il testo della domanda, non l'impaginazione originale.
- I PDF scansionati vanno prima passati in un programma di OCR.
- Il riconoscimento automatico va sempre controllato nella tabella. L'app segnala i dati originali rimasti nel testo e, al ripristino, i dati sintetici non ripristinati.

## Dati e riservatezza
- I documenti restano sul computer. L'archivio delle corrispondenze è cifrato con la password e salvato solo nel browser: esporta un backup, perché cancellando i dati del browser si perde.
- Usa una password lunga e non usata altrove: senza di essa non si recupera nulla.
- La pseudonimizzazione non è anonimizzazione: per il GDPR il testo resta un dato personale. Prima di usare il programma con dati veri, concorda con il DPO della scuola il servizio AI da usare.
- Un nome che il programma non riconosce resta in chiaro senza avviso: rileggi tutta l'anteprima prima di dare il documento all'AI.

## Sviluppo
Il sorgente è `src/app.src.html`. Il comando `node src/build.mjs` incorpora pdf.js 6.5 (Apache-2.0) e JSZip 3.10 (MIT) e rigenera il file unico.
`test/domanda_test.pdf` è una domanda inventata. Per rigenerarla:

```powershell
npm install
node test/genera_domanda_test.mjs test/domanda_test.pdf
```

## Licenza e crediti

Copyright © 2026 Enrico Bassi e Liceo Norberto Rosa.

Anonimizzatore Domande Docenti è software libero, distribuito con licenza [EUPL-1.2](LICENSE) (European Union Public Licence): puoi usarlo, modificarlo e ridistribuirlo. Se distribuisci una versione modificata, o la fai usare ad altri in rete, devi renderne disponibile il codice con la stessa licenza o con una compatibile. Il programma è fornito senza garanzie. Il testo ufficiale in italiano è su [Joinup](https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12).

La licenza non riguarda il logo del Liceo Norberto Rosa, né i componenti di terzi, che mantengono le proprie:

- [pdf.js](https://github.com/mozilla/pdf.js) (Apache-2.0), testo in `src/PDFJS_LICENSE`.
- [JSZip](https://github.com/Stuk/jszip) (MIT), testo in `src/JSZIP_LICENSE.md`.
- Carattere Titillium Web: SIL Open Font License, testo in `src/font/LICENZA-OFL.txt`.
