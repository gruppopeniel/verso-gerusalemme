# Verso Gerusalemme – scelte di progetto

**Perché:** un gioco biblico in presenza per tutta la chiesa (proiettore, animatore, 2-6 squadre), pubblicabile online.

**Vincoli:** italiano; Riveduta 2020 come riferimento, senza citazioni letterali; canone di 66 libri; nessun tema che divide le chiese evangeliche; niente dadi né scommesse; nome e grafica originali; leggero, senza server.

**Storia:** la prima versione (quiz lineare a tappe) è stata scartata perché troppo semplice nella grafica, nelle regole e nelle domande. Tra tre stili (mappa antica, notte dorata, tavolo 3D) è stata scelta la mappa antica.

**Struttura:** `js/questions.js` contenuti, `js/game.js` regole pure e testate, `js/app.js` interfaccia, `img/mappa.webp` terreno; strade, città e pedine sono disegnate sopra in SVG.

**Equilibrio:** nelle simulazioni le partite durano da 10 a 40 turni circa, a seconda di squadre e durata.
