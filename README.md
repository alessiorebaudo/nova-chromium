# Nova
 
Un browser per macOS, basato su Chromium, pensato per chi cerca un'esperienza ispirata ad Arc: sidebar con spazi, schede fissate e preferiti, una barra Cmd+T al centro di tutto, anteprima dei link e vista divisa.
 
> **Anteprima.** Nova è in sviluppo attivo. Le versioni sono numerate 0.9.x e possono avere difetti. Non usarlo ancora come unico browser per banche e siti sensibili.
 
![Schermata di Nova](docs/schermata.png) <!-- DA AGGIUNGERE -->
 
## Indice
 
- [Cosa è](#cosa-è)
- [Funzioni](#funzioni)
- [Requisiti](#requisiti)
- [Installazione](#installazione)
- [Aggiornamenti](#aggiornamenti)
- [Scorciatoie da tastiera](#scorciatoie-da-tastiera)
- [Impostazioni](#impostazioni)
- [Privacy](#privacy)
- [Problemi noti](#problemi-noti)
- [Segnalare un errore](#segnalare-un-errore)
- [Contatti](#contatti)
- [Contribuire](#contribuire)
- [Licenza](#licenza)
- [Crediti](#crediti)
 
## Cosa è
 
Nova è un browser per Mac costruito con Electron e Chromium. Nasce come progetto personale per avere un'esperienza simile ad Arc, che ha smesso di essere sviluppato, e funziona anche su Mac con processore Intel e su macOS meno recenti.
 
Nova è un progetto indipendente e non è affiliato ad altri prodotti o progetti con lo stesso nome, né a Google, a The Browser Company o ad Arc.
 
## Funzioni
 
- **Sidebar con spazi**: più spazi (per esempio Lavoro, Personale), ognuno con le sue schede e i suoi preferiti; si cambia spazio con lo scorrimento a due dita nella sidebar.
- **Schede fissate e preferiti**, con cartelle.
- **Rinomina** di schede, schede fissate e preferiti con il tasto destro.
- **Barra Cmd+T**: ricerca di schede, cronologia e azioni da un solo punto; cronologia veloce anche con decine di migliaia di voci.
- **Anteprima (Peek)** dei link: si apre sopra la pagina e si trasforma in scheda con Cmd+O.
- **Finestrella ("Little")** per aprire un link senza lasciare la scheda corrente.
- **Vista divisa** con due pagine affiancate, anche trascinando un file o un link.
- **Selettore di schede** con Ctrl+Tab, senza animazioni.
- **Luce e atmosfera**: l'interfaccia può prendere i colori dal sito o dallo spazio. Si può spegnere.
- **Navigazione in incognito.**
- **Blocco pubblicità** (disattivato di fabbrica, si attiva nelle Impostazioni). <!-- DA VERIFICARE -->
- **Rapporto di diagnosi** integrato (Crea rapporto) per segnalare errori senza dati privati.
- **Stampa e PDF**: visualizzatore PDF integrato. <!-- DA VERIFICARE: stato della stampa -->
- Versioni per **Apple Silicon** e per **Intel**.
 
## Requisiti
 
- macOS <!-- DA COMPLETARE: versione minima --> o successivo.
- Mac con Apple Silicon (M1 e successivi) oppure processore Intel.
- Consigliati 8 GB di memoria o più.
 
## Installazione
 
1. Vai alla pagina [Releases](../../releases) e scarica il file `.dmg` giusto:
   - `arm64`: Mac con Apple Silicon (M1, M2, M3, M4);
   - `intel`: Mac con processore Intel.
2. Apri il file e trascina **Nova** nella cartella **Applicazioni**.
3. **Primo avvio.** L'app non è ancora firmata e notarizzata da Apple, quindi macOS la blocca la prima volta:
   - clic destro su Nova, poi **Apri**, poi **Apri** di nuovo nella finestra; oppure
   - **Impostazioni di Sistema, Privacy e sicurezza**, scorri in basso e premi **Apri comunque**.
   Su macOS più recenti il passaggio da Impostazioni è obbligatorio.
 
Se non ti fidi di un'app non firmata, puoi compilarla tu stesso dal codice (vedi sotto).
 
### Compilare dal codice
 
```bash
git clone https://github.com/alessiorebaudo/nova-chromium.git
cd nova-chromium
npm install
npm start
```
 
<!-- DA COMPLETARE: versione di Node richiesta e comando di build (npm run dist) -->
 
## Aggiornamenti
 
Per ora gli aggiornamenti sono manuali: le nuove versioni escono nella pagina [Releases](../../releases). Nova si basa su una versione di Chromium che riceve correzioni di sicurezza ogni poche settimane, quindi conviene aggiornare spesso.
 
## Scorciatoie da tastiera
 
<!-- DA VERIFICARE su Nova: l'elenco deve riflettere le scorciatoie reali -->
 
| Scorciatoia | Azione |
|---|---|
| Cmd+T | Apre la barra di ricerca e dei comandi |
| Cmd+R | Ricarica la pagina |
| Cmd+Maiusc+R | Ricarica senza usare la cache del sito (cookie e accessi restano) |
| Cmd+Y | Apre la cronologia |
| Cmd+F | Cerca nella pagina |
| Cmd+O | Nel peek: apre l'anteprima in una scheda |
| Ctrl+Tab | Selettore di schede |
| Cmd+Opt+Maiusc+D | Segna un difetto nel registro <!-- se confermata --> |
 
## Impostazioni
 
Quasi tutte le impostazioni si raggiungono dalla barra Cmd+T, oltre che dalla finestra Impostazioni. Tra queste: aspetto e luce, blocco pubblicità, riposo delle schede, correzione automatica del testo (spenta di fabbrica), gestione dei permessi e del trascinamento di file. <!-- DA COMPLETARE con elenco reale -->
 
## Privacy
 
- Nova **non invia dati** a server di Nova: non c'è telemetria. <!-- DA VERIFICARE nel codice -->
- Cronologia, schede, preferiti e impostazioni restano sul tuo Mac, nella cartella dati dell'app.
- Nova usa i servizi di Chromium per la navigazione; i siti che visiti ricevono le richieste come in qualsiasi browser.
- Il **rapporto di diagnosi** è un file di testo che crei tu e scegli se condividere. Non contiene password, cookie, token né il contenuto dei campi dei moduli.
 
## Problemi noti
 
<!-- Elenco onesto, da tenere aggiornato -->
- La finestra di stampa di sistema può non funzionare in alcuni casi; Nova ripiega su Anteprima.
- Possibili sfarfallii grafici (alone, ombre) su alcune schede video, dopo un certo tempo di uso: si risolvono riavviando l'app.
- Alcuni siti che richiedono contenuti protetti (DRM) potrebbero non riprodurli. <!-- DA VERIFICARE -->
- Le estensioni di Chrome non sono supportate. <!-- DA VERIFICARE -->
 
## Segnalare un errore
 
1. Apri **Crea rapporto** nel menu di Nova e salva il file di testo.
2. Apri una [segnalazione](../../issues/new) su GitHub e descrivi: cosa stavi facendo, cosa ti aspettavi, cosa è successo, la versione di Nova e di macOS.
3. Allega il rapporto. Prima di condividerlo, guardalo: non dovrebbe contenere dati privati, ma controlla comunque.
 
Per vulnerabilità di sicurezza non aprire una segnalazione pubblica: vedi [SECURITY.md](SECURITY.md).
 
## Contatti
 
- Domande e idee: [Discussions](../../discussions).
- Errori e richieste: [Issues](../../issues).
- Altro: <!-- DA COMPLETARE: indirizzo e-mail dedicato a Nova -->
 
## Contribuire
 
Le proposte sono benvenute. Per cambiamenti grandi, apri prima una discussione. Per le modifiche, fai un fork, crea un ramo, prova la modifica e apri una pull request. Vedi [CONTRIBUTING.md](CONTRIBUTING.md). <!-- DA CREARE -->
 
## Licenza
 
<!-- DA SCEGLIERE: MIT o Apache-2.0, e aggiungere il file LICENSE -->
Vedi il file [LICENSE](LICENSE).
 
## Crediti
 
Nova è costruito con [Electron](https://www.electronjs.org/) e [Chromium](https://www.chromium.org/). Le licenze delle dipendenze sono nel file `THIRD_PARTY_NOTICES`. <!-- DA CREARE -->
 
Chromium è un marchio di Google. Nova non è approvato né sostenuto da Google.
 
Un progetto di @alessiorebaudo.
 
