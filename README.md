# In cammino

Il quiz biblico a squadre per tutta la chiesa: un viaggio in 6 tappe dalla Creazione alla nuova Gerusalemme.

## Giocare
Apri `index.html` in un browser: non serve installare nulla e funziona anche senza internet.
Servono un computer, un proiettore, un animatore e i cartelli A/B/C/D (`cartelli.html`, una serie per squadra).

- Da 2 a 6 squadre. A turno si sceglie il livello: Semplice ×1, Intermedio ×2, Esperto ×3 (base 100 punti).
- Rispondono sempre tutte: le squadre non di turno guadagnano 50 punti. Chi sbaglia non perde nulla.
- «Apri la Bibbia»: una volta a partita, 60 secondi per cercare la risposta.
- Domanda finale da 300 punti per tutti. In caso di parità: spareggio o vittoria condivisa.

Impostazioni, nomi, partita in corso e domande già uscite restano salvati solo nel browser usato.

## Pubblicare online
Su GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.

## Modificare le domande
Sono in `js/questions.js`, una per riga, con la risposta giusta sempre per prima:

    domanda|giusta|sbagliata|sbagliata|sbagliata|riferimento|spiegazione

Dopo una modifica: `node --test tests/*.test.js` (il controllo richiede 10 domande per ogni livello).

## Testo biblico
Le domande sono originali e rimandano ai passi, con la Riveduta 2020 come versione di riferimento. Non contengono versetti riportati alla lettera. Prima dell'uso vanno confrontate con quella traduzione, soprattutto per nomi propri e numerazione.

Caratteri Gabarito e Atkinson Hyperlegible: licenze nella cartella `fonts`.
