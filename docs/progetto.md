# In cammino – progetto e piano

**Perché:** un quiz biblico da giocare in presenza con tutta la chiesa (proiettore, animatore, 2-6 squadre), pubblicabile online.

**Vincoli:** italiano; riferimento Riveduta 2020, solo riferimenti e nessuna citazione letterale; canone di 66 libri; nessun tema che divide le chiese evangeliche; niente dadi né scommesse; nome e grafica originali; leggero, senza server, funziona anche aprendo `index.html` senza internet.

**Approcci valutati:** A) viaggio a tappe con risposta collettiva (scelto: giocano sempre tutti); B) griglia di caselle (chi non è di turno si annoia); C) risposte dal telefono (richiede rete, esclude anziani e bambini).

**Regole:** 6 tappe (breve: 3). A turno ogni squadra sceglie Semplice ×1, Intermedio ×2, Esperto ×3 su base 100. Rispondono tutte con i cartelli A/B/C/D: le altre squadre prendono 50. Chi sbaglia non perde punti. "Apri la Bibbia": una volta a squadra, 60 secondi. Finale da 300 per tutti. Parità: spareggio o vittoria condivisa.

**Salvataggio locale:** impostazioni, squadre, partita in corso, domande già uscite.

## Piano
1. `js/questions.js` (dati), `js/game.js` (regole pure), test con `node --test`.
2. `index.html`, `css/style.css`, `js/app.js`: schermate, mappa, spiegazione, suoni, salvataggio.
3. `cartelli.html`: cartelli da stampare.
4. Partita completa automatica nel browser, controllo visivo su proiettore e telefono.
