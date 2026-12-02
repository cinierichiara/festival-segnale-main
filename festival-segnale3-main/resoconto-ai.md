## Sessione N.8

- Ho chiesto all’AI aiuto per rendere dinamica la pagina `programma.html` usando `eventi.json` e `sedi.json`, e per aggiungere a `info.html` una sezione con il meteo attuale di Torino tramite Open-Meteo.
- Ho usato e adattato il codice proposto per `programma.js` e `meteo.js`, aggiunto i contenitori HTML necessari e mantenuto le classi CSS già presenti per lo stile delle schede.
- Ho verificato il caricamento con Live Preview e provato i casi di test: cambio del nome di una sede, nessun evento, file `sedi.json` non disponibile, `sede_id` inesistente ed errore nella richiesta meteo. Dopo le prove ho ripristinato i file.
- Inizialmente la sezione meteo non appariva; ho controllato il file e ricaricato la pagina con le modifiche salvate. In seguito i dati meteo e le informazioni richieste sono comparsi correttamente.



## Sessione N.9

- Ho chiesto all’AI di aggiornare programma.html per caricare gli eventi in modo dinamico dai CSV pubblicati su Google Sheets, usando Papa Parse.
- Ho inserito in `programma.js` i link CSV dei fogli eventi e sedi. Il codice carica entrambi i file, collega gli eventi alle sedi tramite `sede_id` e mostra il nome della sede nelle schede; prevede anche messaggi di caricamento ed errore.
- Ho chiarito che le righe che iniziano con // in `programma.js` sono commenti e possono restare così. Indicano le intestazioni attese nei CSV: per gli eventi titolo, data, ora, tipo, descrizione, `sede_id`, immagine, alt; per le sedi id, nome.
- Ho precisato che le intestazioni nella prima riga dei fogli devono corrispondere a quelle attese dal codice, altrimenti bisogna adattare il codice ai nomi effettivamente usati.