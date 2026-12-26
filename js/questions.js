// Formato: domanda|risposta giusta|sbagliata|sbagliata|sbagliata|riferimento|spiegazione
// La risposta giusta è sempre la prima: il gioco mescola l'ordine da solo.
(function (root) {
const STAGES = [
{ name: 'Le origini', topic: 'Pentateuco e libri storici', icon: 'tree', q: [
`Chi costruì l'arca?|Noè|Mosè|Abraamo|Davide|Genesi 6:13-22|Noè ubbidì a Dio: nell'arca si salvarono la sua famiglia e gli animali.
Secondo il racconto della Genesi, in quale giorno Dio si riposò?|Il settimo|Il primo|Il terzo|Il quinto|Genesi 2:2-3|Dio benedisse il settimo giorno e lo santificò.
Come si chiamava la moglie di Adamo?|Eva|Sara|Lea|Ada|Genesi 3:20|Adamo la chiamò Eva perché è stata la madre di tutti i viventi.
Quale mare si aprì davanti agli Israeliti in fuga dall'Egitto?|Il Mar Rosso|Il Mar Morto|Il mare di Galilea|Il Mar Mediterraneo|Esodo 14:21-22|Il popolo attraversò all'asciutto, con le acque a destra e a sinistra.
Chi sconfisse il gigante Goliat?|Davide|Saul|Gionatan|Sansone|1 Samuele 17:48-50|Il giovane pastore affrontò Goliat confidando nel nome del Signore.
Su quale monte Dio diede i dieci comandamenti?|Sinai|Carmelo|Sion|Ararat|Esodo 19:20|Mosè salì sul monte Sinai, dove Dio parlò al suo popolo.
Quanti comandamenti furono scritti sulle tavole di pietra?|Dieci|Sette|Dodici|Quattro|Esodo 34:28|Le dieci parole del patto furono scritte su due tavole.
Attorno a quale città marciarono gli Israeliti finché le mura crollarono?|Gerico|Gerusalemme|Ninive|Betel|Giosuè 6:15-20|Il settimo giorno fecero sette giri, poi il popolo gridò e le mura caddero.
Come si chiamava il fratello che uccise Abele?|Caino|Set|Cam|Esaù|Genesi 4:8|Dio aveva avvertito Caino di dominare il peccato.
Quale segno pose Dio nelle nuvole dopo il diluvio?|L'arcobaleno|Una stella|Un lampo|La luna|Genesi 9:13-15|L'arco nelle nuvole è il segno del patto di Dio con la terra.`,
`Quanti anni aveva Abraamo quando nacque Isacco?|100|75|90|120|Genesi 21:5|Dio mantenne la promessa quando umanamente sembrava impossibile.
Che cosa chiese Salomone a Dio a Gabaon?|Saggezza per governare|Grandi ricchezze|Una lunga vita|La vittoria sui nemici|1 Re 3:5-14|Dio gradì la richiesta e aggiunse anche ricchezza e gloria.
Quale fu la prima piaga d'Egitto?|L'acqua mutata in sangue|Le rane|La grandine|Le tenebre|Esodo 7:20|Le acque del Nilo furono colpite davanti al faraone.
Con quanti uomini Gedeone sconfisse i Madianiti?|300|100|1.000|3.000|Giudici 7:7|Dio ridusse l'esercito perché Israele non si vantasse della propria forza.
Chi fu il primo re d'Israele?|Saul|Davide|Salomone|Samuele|1 Samuele 10:24|Samuele lo presentò al popolo a Mispa.
Chi guidò la ricostruzione delle mura di Gerusalemme?|Neemia|Esdra|Zorobabele|Aggeo|Neemia 2:17-18|Neemia, coppiere del re di Persia, incoraggiò il popolo a ricostruire.
Come si chiamava la suocera di Rut?|Naomi|Orpa|Anna|Peninna|Rut 1:3-8|Rut scelse di restare con Naomi e di servire il suo Dio.
Quale profeta unse Davide come re?|Samuele|Natan|Elia|Gad|1 Samuele 16:13|Gli uomini guardano all'apparenza, ma Dio guarda al cuore.
Chi salì al cielo in un turbine?|Elia|Eliseo|Mosè|Isaia|2 Re 2:11|Un carro e dei cavalli di fuoco lo separarono da Eliseo.
Per quanti anni gli Israeliti mangiarono la manna?|40|7|12|70|Esodo 16:35|Dio provvide ogni giorno fino all'arrivo ai confini di Canaan.`,
`In quanti giorni furono completate le mura di Gerusalemme al tempo di Neemia?|52|40|70|120|Neemia 6:15|Perfino i nemici riconobbero che era un'opera di Dio.
Come si chiamava il padre di Abraamo?|Tera|Nacor|Aran|Sem|Genesi 11:27|Tera ebbe tre figli: Abramo, Nacor e Aran.
Quale giudice d'Israele era mancino?|Eud|Otniel|Iefte|Samgar|Giudici 3:15|Eud liberò Israele dall'oppressione di Eglon, re di Moab.
Quanti anni aveva Ioas quando diventò re di Giuda?|7|8|12|16|2 Cronache 24:1|Era stato nascosto nella casa di Dio e protetto dal sacerdote Ieoiada.
Chi uccise Sisera, capo dell'esercito cananeo?|Iael|Debora|Barac|Dalila|Giudici 4:21|Come annunciato da Debora, la vittoria andò a una donna.
Quale artigiano fu riempito dello Spirito di Dio per i lavori del tabernacolo?|Besaleel|Itamar|Caleb|Core|Esodo 31:2-5|Dio gli diede abilità e intelligenza per ogni sorta di lavori.
Quale profetessa fu consultata quando Giosia ritrovò il libro della legge?|Culda|Debora|Maria|Anna|2 Re 22:14|Il re Giosia si umiliò davanti alla parola di Dio.
Quanti anni visse Metusela?|969|930|950|912|Genesi 5:27|È la vita più lunga riportata nella Bibbia.
Quale nome portava Giosuè prima che Mosè glielo cambiasse?|Osea|Eleazar|Caleb|Finea|Numeri 13:16|Osea, figlio di Nun, era uno dei dodici esploratori.
Quale re di Persia permise agli esuli di tornare a ricostruire il tempio?|Ciro|Dario|Artaserse|Assuero|Esdra 1:1-3|Dio destò lo spirito di Ciro, compiendo la parola data a Geremia.`] },

{ name: 'Sapienza e profeti', topic: 'Libri poetici e profetici', icon: 'scroll', q: [
`Chi fu gettato nella fossa dei leoni?|Daniele|Geremia|Ezechiele|Isaia|Daniele 6:16-22|Dio mandò il suo angelo e chiuse la bocca ai leoni.
Chi fu inghiottito da un grande pesce?|Giona|Amos|Elia|Osea|Giona 1–2|Dal ventre del pesce Giona pregò il Signore.
Con quale immagine è presentato il Signore all'inizio del Salmo 23?|Pastore|Roccia|Scudo|Fuoco|Salmo 23:1|Chi è guidato da lui non manca di nulla.
Quale libro della Bibbia raccoglie 150 canti e preghiere?|Salmi|Proverbi|Lamentazioni|Ecclesiaste|Salmo 150|I Salmi si concludono con un invito universale alla lode.
Verso quale città Dio mandò Giona a predicare?|Ninive|Babilonia|Gerusalemme|Damasco|Giona 1:1-2|Quando Giona infine predicò, la città si ravvide.
Quanti amici di Daniele furono gettati nella fornace ardente?|Tre|Due|Quattro|Sette|Daniele 3:23-25|Il re ne vide quattro camminare nel fuoco: non erano soli.
Chi perse figli e beni ma continuò ad adorare Dio?|Giobbe|Salomone|Isaia|Amos|Giobbe 1:20-22|In tutto questo Giobbe non peccò contro Dio.
Secondo Proverbi 1:7, qual è il principio della conoscenza?|Il timore del Signore|L'esperienza|La ricchezza|L'età avanzata|Proverbi 1:7|La vera sapienza parte da un cuore che onora Dio.
A quale re è attribuita gran parte dei Proverbi?|Salomone|Saul|Ezechia|Acab|Proverbi 1:1|Salomone, figlio di Davide, era noto per la sua sapienza.
Nel Salmo 119:105, a che cosa è paragonata la parola di Dio?|A una lampada|A una spada|A un fiume|A una torre|Salmo 119:105|La parola di Dio illumina i passi e il sentiero.`,
`Quale profeta vide una valle piena di ossa secche?|Ezechiele|Daniele|Geremia|Zaccaria|Ezechiele 37:1-10|Dio mostrò di poter ridare vita al suo popolo.
Verso quale città cercò di fuggire Giona?|Tarsis|Tiro|Cesarea|Damasco|Giona 1:3|Giona andò nella direzione opposta a Ninive, ma Dio lo raggiunse.
Chi interpretò il sogno della grande statua di Nabucodonosor?|Daniele|Geremia|Esdra|Mardocheo|Daniele 2:26-45|Daniele diede gloria a Dio, che rivela i segreti.
Quale profeta indicò Betlemme come luogo d'origine del futuro dominatore?|Michea|Gioele|Amos|Abacuc|Michea 5:1-2; Matteo 2:5-6|La profezia è ricordata nel racconto della nascita di Gesù.
Quale libro si apre proclamando che tutto è vanità?|Ecclesiaste|Proverbi|Giobbe|Lamentazioni|Ecclesiaste 1:2|Il libro si conclude invitando a temere Dio e osservare i suoi comandamenti.
Quale profeta sposò Gomer?|Osea|Amos|Gioele|Naum|Osea 1:2-3|La sua storia familiare illustra l'amore fedele di Dio per Israele.
Quale profeta fu calato in una cisterna piena di fango?|Geremia|Isaia|Ezechiele|Michea|Geremia 38:6|Soffrì perché annunciava fedelmente la parola di Dio.
Che cosa toccò le labbra di Isaia nella sua visione?|Un carbone ardente|Dell'olio|Dell'acqua|Un rotolo|Isaia 6:6-7|Dopo essere stato purificato, Isaia rispose alla chiamata di Dio.
Qual è il salmo più lungo?|119|23|100|150|Salmo 119|Ha 176 versetti ed è dedicato alla parola di Dio.
Le parole di quale profeta citò Pietro il giorno di Pentecoste?|Gioele|Malachia|Aggeo|Giona|Atti 2:16-17; Gioele 2:28-32|Gioele aveva annunciato che Dio avrebbe sparso il suo Spirito.`,
`Di quali alberi si occupava Amos prima di profetizzare?|Sicomori|Olivi|Melograni|Palme|Amos 7:14-15|Era un mandriano: Dio lo prese mentre seguiva il gregge.
Qual è il salmo più breve?|117|131|133|134|Salmo 117|In due soli versetti invita tutte le nazioni a lodare Dio.
Quale salmo è attribuito a Mosè?|90|1|23|110|Salmo 90|È una preghiera sulla brevità della vita e l'eternità di Dio.
Quale profeta scrisse il libro più breve dell'Antico Testamento?|Abdia|Aggeo|Naum|Gioele|Abdia 1|Il suo unico capitolo è rivolto soprattutto a Edom.
Quanti figli, tra maschi e femmine, ebbe Giobbe dopo la prova?|10|7|12|14|Giobbe 42:13|Ebbe sette figli e tre figlie.
Quale parola compare due volte nella scritta sulla parete al banchetto di Baldassar?|Mené|Tekel|Peres|Sela|Daniele 5:25-26|Dio aveva contato i giorni di quel regno.
Per quanti anni Geremia annunciò la servitù a Babilonia?|70|40|50|120|Geremia 25:11|Dio promise anche che poi avrebbe ricondotto il suo popolo.
Chi scriveva le parole dettate da Geremia?|Baruc|Esdra|Safan|Sofonia|Geremia 36:4|Il re bruciò il rotolo, ma Baruc ne scrisse un altro.
Quale profeta vide quattro carri uscire tra due monti di bronzo?|Zaccaria|Aggeo|Malachia|Naum|Zaccaria 6:1|È una delle visioni notturne ricevute dal profeta.
Quale profeta scrisse che il giusto vivrà per la fede?|Abacuc|Naum|Sofonia|Malachia|Abacuc 2:4; Romani 1:17|Paolo riprende queste parole nella lettera ai Romani.`] },

{ name: 'Gesù', topic: 'Vita e insegnamenti nei Vangeli', icon: 'boat', q: [
`In quale città nacque Gesù?|Betlemme|Nazaret|Gerusalemme|Cafarnao|Matteo 2:1|Crebbe poi a Nazaret, in Galilea.
Come si chiamava la madre di Gesù?|Maria|Marta|Elisabetta|Anna|Luca 1:30-31|L'angelo Gabriele le annunciò la nascita di Gesù.
Chi battezzò Gesù?|Giovanni Battista|Pietro|Andrea|Giacomo|Matteo 3:13-17|Lo Spirito scese come una colomba e il Padre parlò dal cielo.
Quanti apostoli scelse Gesù?|12|7|10|40|Luca 6:13|Prima di sceglierli passò la notte in preghiera.
Quanti pani e pesci aveva il ragazzo quando Gesù sfamò la folla?|5 pani e 2 pesci|7 pani e 3 pesci|2 pani e 5 pesci|3 pani e 3 pesci|Giovanni 6:9-13|Tutti furono saziati e avanzarono dodici ceste.
Quale discepolo tradì Gesù?|Giuda Iscariota|Pietro|Tommaso|Filippo|Matteo 26:14-16|Lo consegnò ai capi dei sacerdoti in cambio di denaro.
In quale giorno risuscitò Gesù?|Il terzo|Il secondo|Il settimo|Il decimo|Luca 24:46|La tomba vuota è al centro della nostra speranza.
In che cosa Gesù trasformò l'acqua alle nozze di Cana?|Vino|Olio|Latte|Miele|Giovanni 2:7-11|Fu il primo dei suoi segni miracolosi.
Come raggiunse Gesù i discepoli sulla barca, in una notte di vento?|Camminando sul mare|Con un'altra barca|A nuoto|Lungo la riva|Matteo 14:25|Anche Pietro camminò sull'acqua finché guardò a Gesù.
Quale animale si smarrì nella parabola del pastore con cento capi?|Una pecora|Un asino|Un cammello|Un bue|Luca 15:4-7|C'è gioia in cielo per un solo peccatore che si ravvede.`,
`Chi chiese a Pilato il corpo di Gesù?|Giuseppe d'Arimatea|Simone di Cirene|Giairo|Zaccheo|Matteo 27:57-60|Lo depose nella propria tomba nuova, scavata nella roccia.
Per quanti giorni Gesù digiunò nel deserto?|40|7|12|30|Matteo 4:2|Rispose alla tentazione citando le Scritture.
Su quale albero salì Zaccheo per vedere Gesù?|Un sicomoro|Un olivo|Una palma|Un cedro|Luca 19:4|Gesù lo chiamò per nome e andò a casa sua.
Chi fu risuscitato quando era nel sepolcro già da quattro giorni?|Lazzaro|Il figlio della vedova di Nain|Il servo del centurione|Eutico|Giovanni 11:39-44|Gesù dichiarò di essere la risurrezione e la vita.
Quale fariseo andò a parlare con Gesù di notte?|Nicodemo|Gamaliele|Caiafa|Simone|Giovanni 3:1-2|Gesù gli parlò della necessità di nascere di nuovo.
Chi fu costretto a portare la croce di Gesù?|Simone di Cirene|Barabba|Giuseppe d'Arimatea|Giovanni|Matteo 27:32|Marco ricorda anche i suoi figli, Alessandro e Rufo.
Quanti dei dieci lebbrosi guariti tornarono a ringraziare Gesù?|Uno|Due|Cinque|Nessuno|Luca 17:15-17|Era un Samaritano.
In quale luogo Gesù pregò la notte del suo arresto?|Getsemani|Betania|Gerico|Cafarnao|Matteo 26:36-39|Si sottomise pienamente alla volontà del Padre.
Quale prigioniero fu liberato al posto di Gesù?|Barabba|Sila|Giasone|Stefano|Matteo 27:26|La folla scelse Barabba e chiese la crocifissione di Gesù.
Quante volte Pietro rinnegò Gesù?|Tre|Una|Due|Sette|Luca 22:54-61|Dopo la risurrezione Gesù gli affidò di nuovo le sue pecore.`,
`Come si chiamava il servo a cui Pietro tagliò l'orecchio?|Malco|Cleopa|Alfeo|Rufo|Giovanni 18:10|Luca racconta che Gesù lo guarì.
Quanti grossi pesci c'erano nella rete dopo la risurrezione di Gesù?|153|120|144|276|Giovanni 21:11|Nonostante il gran numero, la rete non si strappò.
Quale profetessa parlò del bambino Gesù nel tempio?|Anna|Elisabetta|Susanna|Giovanna|Luca 2:36-38|Serviva Dio notte e giorno con digiuni e preghiere.
Verso quale villaggio camminavano i due discepoli che incontrarono Gesù risorto?|Emmaus|Betania|Betfage|Cana|Luca 24:13-15|Lo riconobbero quando spezzò il pane.
Da quanti anni era infermo l'uomo guarito alla vasca di Betesda?|38|12|18|40|Giovanni 5:5-9|Gesù gli disse di alzarsi, prendere il lettuccio e camminare.
Quale discepolo era detto Didimo?|Tommaso|Matteo|Andrea|Taddeo|Giovanni 11:16|Didimo significa gemello.
Quante ceste avanzarono quando Gesù sfamò i quattromila?|7|12|5|10|Matteo 15:37-38|Le dodici ceste appartengono all'episodio dei cinquemila.
Quanti anni aveva circa la figlia di Giairo?|12|7|10|15|Luca 8:41-42|Gesù la prese per mano e le ridiede la vita.
Come si chiamava il mendicante cieco guarito a Gerico?|Bartimeo|Malco|Cleopa|Natanaele|Marco 10:46-52|Riacquistata la vista, seguì Gesù per la via.
Chi era imperatore quando Giovanni Battista iniziò a predicare?|Tiberio|Augusto|Claudio|Nerone|Luca 3:1-2|Era il quindicesimo anno del suo impero.`] },

{ name: 'La chiesa', topic: 'Atti, lettere e Apocalisse', icon: 'flame', q: [
`Chi incontrò Gesù sulla via di Damasco?|Saulo|Pietro|Stefano|Barnaba|Atti 9:3-5|Il persecutore della chiesa diventò l'apostolo Paolo.
Durante quale festa lo Spirito Santo scese sui discepoli?|Pentecoste|Pasqua|Capanne|Purim|Atti 2:1-4|Quel giorno circa tremila persone si aggiunsero ai credenti.
Qual è l'ultimo libro della Bibbia?|Apocalisse|Giuda|Ebrei|Malachia|Apocalisse 22:20-21|Si conclude con l'attesa del ritorno del Signore Gesù.
Quale aspetto del frutto dello Spirito è elencato per primo?|Amore|Pace|Pazienza|Autocontrollo|Galati 5:22|Lo Spirito forma in noi il carattere di Cristo.
Che cosa è più grande tra quelle che durano, secondo 1 Corinzi 13?|L'amore|La fede|La speranza|La conoscenza|1 Corinzi 13:13|Senza amore anche i doni più grandi non servono a nulla.
Chi scrisse la lettera ai Romani?|Paolo|Pietro|Giovanni|Giacomo|Romani 1:1|Paolo la dettò a Terzio, che aggiunse i suoi saluti.
Secondo Efesini 2:8, mediante la fede siamo salvati per che cosa?|Per grazia|Per opere|Per nascita|Per conoscenza|Efesini 2:8-9|La salvezza è dono di Dio, perché nessuno se ne vanti.
Nell'armatura di Dio, che cos'è la spada dello Spirito?|La parola di Dio|La fede|La giustizia|La pace|Efesini 6:17|La fede è lo scudo, la giustizia è la corazza.
Chi fece uscire Pietro dalla prigione?|Un angelo|Un soldato|Paolo|Erode|Atti 12:7-10|Intanto la chiesa pregava intensamente per lui.
Che cosa nascose Gesù alla vista dei discepoli durante l'ascensione?|Una nuvola|Un turbine|Un fuoco|Un velo|Atti 1:9-11|Due uomini in vesti bianche annunciarono il suo ritorno.`,
`Chi fu lapidato mentre pregava per i suoi persecutori?|Stefano|Giacomo|Filippo|Barnaba|Atti 7:59-60|Saulo approvava la sua uccisione.
In quale città i discepoli furono chiamati cristiani per la prima volta?|Antiochia|Gerusalemme|Efeso|Corinto|Atti 11:26|Barnaba e Saulo vi insegnarono per un anno intero.
Con chi cantava Paolo nella prigione di Filippi?|Sila|Barnaba|Timoteo|Luca|Atti 16:25|Quella notte il carceriere credette con tutta la sua casa.
Su quale isola Giovanni ricevette la rivelazione dell'Apocalisse?|Patmo|Malta|Cipro|Creta|Apocalisse 1:9|Vi si trovava a causa della testimonianza di Gesù.
Su quale isola arrivò Paolo dopo il naufragio?|Malta|Cipro|Creta|Patmo|Atti 28:1|Gli abitanti accolsero i naufraghi con grande umanità.
Quale commerciante di porpora credette a Filippi?|Lidia|Priscilla|Tabita|Febe|Atti 16:14-15|Il Signore le aprì il cuore e lei aprì la sua casa.
A quante chiese dell'Asia è indirizzata l'Apocalisse?|7|3|10|12|Apocalisse 1:11|Ogni chiesa riceve un messaggio nei capitoli 2 e 3.
Quale mestiere avevano in comune Paolo, Aquila e Priscilla?|Fabbricanti di tende|Pescatori|Falegnami|Vasai|Atti 18:2-3|A Corinto Paolo abitò e lavorò con loro.
Chi prese il posto di Giuda tra i dodici?|Mattia|Barnaba|Sila|Tito|Atti 1:26|Doveva essere stato testimone della risurrezione di Gesù.
Chi spiegò il libro di Isaia al funzionario etiope?|Filippo|Pietro|Apollo|Anania|Atti 8:30-35|Partendo da quel testo, gli annunciò Gesù.`,
`Come si chiamava il giovane che cadde dalla finestra durante il discorso di Paolo?|Eutico|Tichico|Trofimo|Epafrodito|Atti 20:9-12|Fu ricondotto vivo e tutti ne furono molto consolati.
Per quale schiavo Paolo scrisse a Filemone?|Onesimo|Archippo|Epafra|Tichico|Filemone 10-16|Paolo chiede di accoglierlo come un fratello caro.
Come si chiamava la nonna di Timoteo?|Loide|Eunice|Febe|Cloe|2 Timoteo 1:5|Paolo ricorda la fede sincera della nonna e della madre.
Quale sorella della chiesa di Cencrea è raccomandata da Paolo?|Febe|Lidia|Evodia|Cloe|Romani 16:1-2|Aveva prestato aiuto a molti, anche a Paolo.
Quale centurione accolse Pietro a Cesarea?|Cornelio|Giulio|Publio|Claudio Lisia|Atti 10:1, 24-25|Lo Spirito Santo scese anche sugli stranieri che ascoltavano.
Quale dottore della legge invitò il Sinedrio alla prudenza?|Gamaliele|Nicodemo|Caiafa|Tertullo|Atti 5:34-39|Disse che un'opera di Dio non può essere distrutta dagli uomini.
Quale chiesa dell'Apocalisse non è né fredda né fervente?|Laodicea|Efeso|Smirne|Sardi|Apocalisse 3:14-16|A questa chiesa Gesù dice di stare alla porta e bussare.
Quale orefice provocò un tumulto a Efeso?|Demetrio|Alessandro|Erasto|Crispo|Atti 19:24-29|Temeva di perdere il commercio dei tempietti di Artemide.
Qual è la prima pietra elencata nelle fondamenta della nuova Gerusalemme?|Diaspro|Zaffiro|Smeraldo|Topazio|Apocalisse 21:19|Le fondamenta sono dodici, adorne di pietre preziose.
Quanti uomini giurarono di non mangiare finché non avessero ucciso Paolo?|Più di 40|Circa 12|Circa 25|Più di 100|Atti 23:12-13|Il nipote di Paolo scoprì il complotto e lo avvertì.`] },

{ name: 'I testimoni', topic: 'Personaggi della Bibbia', icon: 'people', q: [
`A quale figlio Giacobbe donò una veste speciale?|Giuseppe|Beniamino|Ruben|Giuda|Genesi 37:3|La preferenza del padre suscitò la gelosia dei fratelli.
Chi perse la forza quando gli furono tagliati i capelli?|Sansone|Gedeone|Assalonne|Goliat|Giudici 16:19-20|La sua forza veniva da Dio, non dai capelli.
Chi guidò Israele fuori dall'Egitto?|Mosè|Giosuè|Samuele|Giacobbe|Esodo 3:10|Dio lo chiamò dal pruno ardente.
Quale regina intercedette per salvare il popolo ebraico?|Ester|Rut|Izebel|Vasti|Ester 7:3-4|Rischiò la vita presentandosi al re.
Quale lavoro faceva Pietro prima di seguire Gesù?|Pescatore|Medico|Esattore|Falegname|Matteo 4:18-20|Gesù lo chiamò a diventare pescatore di uomini.
Chi era il fratello gemello di Giacobbe?|Esaù|Labano|Ismaele|Giuseppe|Genesi 25:24-26|Vendette la primogenitura per una minestra.
Quale moglie di Abraamo fu la madre di Isacco?|Sara|Rebecca|Rachele|Lea|Genesi 21:2-3|Partorì in vecchiaia, nel tempo che Dio aveva indicato.
Quale ragazzo sentì Dio chiamarlo di notte?|Samuele|Davide|Giosia|Timoteo|1 Samuele 3:4-10|Eli gli insegnò a rispondere al Signore con ascolto.
Quale discepolo volle vedere i segni dei chiodi?|Tommaso|Andrea|Matteo|Giovanni|Giovanni 20:25-28|Davanti a Gesù confessò: è il mio Signore e il mio Dio.
Chi guidò Israele dopo la morte di Mosè?|Giosuè|Caleb|Aaronne|Gedeone|Giosuè 1:1-2|Dio gli promise di essere con lui ovunque.`,
`Quale figlio di Saul fu grande amico di Davide?|Gionatan|Abner|Ioab|Assalonne|1 Samuele 18:1-3|Strinse un patto con Davide perché lo amava come sé stesso.
Chi sposò Rut a Betlemme?|Boaz|Elimelec|Obed|Isai|Rut 4:13|Dalla loro discendenza nacque il re Davide.
Quale capo dell'esercito siro guarì dalla lebbra nel Giordano?|Naaman|Sisera|Ben-Adad|Abner|2 Re 5:14|All'inizio si era offeso per l'ordine semplice di Eliseo.
Chi nascose le spie israelite a Gerico?|Raab|Dalila|Iael|Micol|Giosuè 2:1-6|Una cordicella scarlatta alla finestra protesse la sua casa.
Quale compagno di Paolo era medico?|Luca|Marco|Dema|Tito|Colossesi 4:14|Paolo lo chiama il caro medico.
Quale esattore delle imposte diventò apostolo?|Matteo|Andrea|Filippo|Simone|Matteo 9:9|Si alzò subito dal banco delle imposte e seguì Gesù.
Chi era il padre di Giovanni Battista?|Zaccaria|Simeone|Eli|Cleopa|Luca 1:13|Rimase muto fino alla nascita del figlio.
Quale figlio si ribellò al re Davide?|Assalonne|Amnon|Salomone|Natan|2 Samuele 15:10-14|Davide pianse amaramente la sua morte.
Quale re sposò Izebel?|Acab|Geroboamo|Ezechia|Giosia|1 Re 16:30-31|Con lei promosse il culto di Baal in Israele.
Chi partì con Paolo per il primo viaggio missionario?|Barnaba|Sila|Luca|Timoteo|Atti 13:2-4|Lo Spirito Santo li mise a parte mentre la chiesa pregava.`,
`Chi era il nonno del re Davide?|Obed|Boaz|Elimelec|Fares|Rut 4:17|Obed, figlio di Rut e Boaz, fu il padre di Isai.
Quale servo di Eliseo fu colpito dalla lebbra?|Gheazi|Abdia|Baruc|Siba|2 Re 5:20-27|Aveva preso con l'inganno i doni di Naaman.
Come si chiamava il padre di Mosè?|Amram|Cheat|Itro|Gherson|Esodo 6:20|Iochebed gli partorì Aaronne e Mosè.
Quale consigliere di Davide passò dalla parte di Assalonne?|Aitofel|Cusai|Natan|Sadoc|2 Samuele 15:12, 31|Davide pregò Dio di rendere vani i suoi consigli.
Chi morì dopo aver steso la mano verso l'arca di Dio?|Uzza|Core|Acan|Nadab|2 Samuele 6:6-7|L'arca doveva essere trasportata come Dio aveva ordinato.
Quale re di Salem benedisse Abramo?|Melchisedec|Abimelec|Itro|Balac|Genesi 14:18-20|La lettera agli Ebrei lo collega al sacerdozio di Cristo.
Chi nascose nella sua tenda oggetti presi a Gerico?|Acan|Core|Nabal|Datan|Giosuè 7:20-21|La sua disubbidienza ebbe conseguenze per tutto Israele.
Quale Etiope fece tirare Geremia fuori dalla cisterna?|Ebed-Melec|Sefatia|Pascur|Nabal|Geremia 38:7-13|Usò corde e stracci per tirarlo su senza ferirlo.
Di chi era cugino Marco?|Di Barnaba|Di Paolo|Di Sila|Di Timoteo|Colossesi 4:10|Barnaba gli diede una nuova opportunità di servizio.
Chi era il marito della profetessa Debora?|Lappidot|Barac|Eber|Manoà|Giudici 4:4|Debora era giudice d'Israele in quel tempo.`] },

{ name: 'La mappa', topic: 'Luoghi, numeri e oggetti', icon: 'mount', q: [
`Per quanti anni Israele rimase nel deserto?|40|7|12|100|Numeri 14:33-34|Un anno per ogni giorno dell'esplorazione di Canaan.
In quale fiume fu battezzato Gesù?|Giordano|Nilo|Eufrate|Tigri|Matteo 3:13|Nello stesso fiume si era immerso Naaman.
Quante erano le tribù d'Israele?|12|7|10|24|Genesi 49:28|Discendevano dai figli di Giacobbe.
Con che cosa Davide colpì Goliat alla fronte?|Una pietra|Una lancia|Una freccia|Un bastone|1 Samuele 17:49|La lanciò con la sua fionda da pastore.
Per quanti giorni e notti cadde la pioggia del diluvio?|40|7|12|100|Genesi 7:12|Le acque restarono poi alte sulla terra per 150 giorni.
Che cosa misero i soldati sul capo di Gesù?|Una corona di spine|Un turbante|Un elmo|Una corona d'alloro|Matteo 27:29|Lo schernivano come re, senza sapere chi avevano davanti.
In quale giardino Dio pose Adamo?|Eden|Getsemani|Saron|Carmelo|Genesi 2:15|Lo pose lì perché lo coltivasse e lo custodisse.
Dove fu confusa la lingua degli uomini che costruivano una torre?|Babele|Ninive|Gerico|Tiro|Genesi 11:9|Da lì il Signore li disperse su tutta la terra.
Quanti libri ha la Bibbia usata nelle chiese evangeliche?|66|27|39|73|Da Genesi ad Apocalisse|Sono 39 nell'Antico Testamento e 27 nel Nuovo.
Dove fu adagiato Gesù appena nato?|In una mangiatoia|In una cesta|Su una barca|In una culla d'oro|Luca 2:7|Non c'era posto per loro nell'albergo.`,
`Di quale città era originario Paolo?|Tarso|Damasco|Antiochia|Efeso|Atti 21:39|Tarso si trovava in Cilicia.
Su quale monte Elia sfidò i profeti di Baal?|Carmelo|Sinai|Nebo|Tabor|1 Re 18:19-20|Il fuoco del Signore consumò l'olocausto e perfino l'acqua.
Quante monete d'argento ricevette Giuda per tradire Gesù?|30|20|12|50|Matteo 26:15|Preso dal rimorso, poi le restituì.
Quanti libri ha il Nuovo Testamento?|27|22|24|39|Da Matteo ad Apocalisse|Quattro Vangeli, gli Atti, ventuno lettere e l'Apocalisse.
Per quanti sicli d'argento fu venduto Giuseppe?|20|10|30|40|Genesi 37:28|Dio trasformò in bene il male compiuto dai fratelli.
Quale oggetto custodiva le tavole della legge?|L'arca del patto|Il candelabro|L'altare dei profumi|La mensa dei pani|1 Re 8:9|Era collocata nel luogo santissimo.
Su quali monti si fermò l'arca di Noè?|Ararat|Sinai|Moria|Ebal|Genesi 8:4|Vi si posò nel settimo mese.
Da quale monte Mosè vide la terra promessa?|Nebo|Carmelo|Ermon|Sion|Deuteronomio 34:1-4|La vide da lontano, ma non vi entrò.
Quante volte Naaman si immerse nel Giordano?|7|3|5|10|2 Re 5:14|La sua pelle tornò come quella di un bambino.
Da quale città partì Abramo con suo padre Tera?|Ur|Sichem|Ebron|Betel|Genesi 11:31|Lungo il viaggio si fermarono a Caran.`,
`Quanti cubiti era lunga l'arca di Noè?|300|50|150|500|Genesi 6:15|Era larga 50 cubiti e alta 30.
Presso quale fiume Ezechiele ebbe le sue prime visioni?|Chebar|Tigri|Abana|Ulai|Ezechiele 1:1|Si trovava in Babilonia tra i deportati.
In quanti anni Salomone costruì il tempio?|7|3|13|20|1 Re 6:38|Per il proprio palazzo ne impiegò tredici.
In quale valle si accamparono gli Israeliti per affrontare Goliat?|Valle dei Terebinti|Valle di Acor|Valle di Iosafat|Valle di Siddim|1 Samuele 17:2|Goliat sfidò l'esercito per quaranta giorni.
In quale grotta furono sepolti Sara e Abraamo?|Macpela|Adullam|En-Ghedi|Maccheda|Genesi 23:19; 25:9-10|Abraamo comprò il campo da Efron l'Ittita.
Quante persone erano sulla nave di Paolo prima del naufragio?|276|120|153|300|Atti 27:37, 44|Tutte giunsero a terra sane e salve.
Per quanto tempo Paolo si fermò a Corinto dopo la visione del Signore?|Un anno e sei mesi|Tre mesi|Due anni|Tre anni|Atti 18:9-11|Il Signore lo incoraggiò a parlare senza temere.
Quale nome diede Giacobbe al luogo in cui sognò la scala?|Betel|Peniel|Mispa|Sichem|Genesi 28:12-19|Betel significa casa di Dio.
Di quale legno era fatta l'arca del patto?|Acacia|Cedro|Cipresso|Olivo|Esodo 25:10-11|Era rivestita d'oro puro dentro e fuori.
Dove Paolo tenne il suo discorso agli Ateniesi sul Dio sconosciuto?|Areopago|Teatro|Pretorio|Portico di Salomone|Atti 17:22-23|Partì da un altare dedicato a un dio sconosciuto.`] }
];

// Finale e spareggi
const FINAL = `A quale re Dio aggiunse quindici anni di vita?|Ezechia|Giosia|Asa|Manasse|2 Re 20:5-6|Dio ascoltò la sua preghiera e vide le sue lacrime.
Chi si lavò le mani davanti alla folla durante il processo a Gesù?|Pilato|Felice|Festo|Erode|Matteo 27:24|Dichiarò la propria innocenza, ma consegnò Gesù alla croce.
Quale animale parlò a Balaam?|Un'asina|Un cammello|Un bue|Un leone|Numeri 22:28|L'asina aveva visto l'angelo prima di lui.
Quale uccello portò a Noè una foglia d'olivo?|Una colomba|Un corvo|Un'aquila|Un passero|Genesi 8:11|Noè capì che le acque erano diminuite.
Come si chiamava la sorella di Mosè e Aaronne?|Maria|Sefora|Debora|Iochebed|Esodo 15:20; Numeri 26:59|Guidò le donne nel canto dopo il passaggio del mare.
Presso quale porta del tempio fu guarito lo zoppo?|La porta Bella|La porta del Pesce|La porta delle Acque|La porta di Beniamino|Atti 3:2-8|Fu guarito nel nome di Gesù ed entrò lodando Dio.
Quali uccelli portarono cibo a Elia?|Corvi|Quaglie|Colombe|Aquile|1 Re 17:4-6|Dio provvide a lui presso il torrente Cherit.
Che cosa chiese Eliseo prima che Elia fosse portato via?|Una doppia parte del suo spirito|Una lunga vita|Il trono d'Israele|Il dono delle lingue|2 Re 2:9|Poi raccolse il mantello caduto a Elia.
Quale sommo sacerdote interrogò Gesù davanti al Sinedrio?|Caiafa|Eli|Zaccaria|Sadoc|Matteo 26:57-64|Gesù confermò di essere il Cristo, il Figlio di Dio.
Quante furono le piaghe d'Egitto?|10|7|9|12|Esodo 7–12|L'ultima fu la morte dei primogeniti, nella notte della Pasqua.
La moglie di chi diventò una statua di sale?|Lot|Noè|Giobbe|Potifar|Genesi 19:26|Si era voltata indietro durante la fuga da Sodoma.
Chi interpretò i sogni del faraone?|Giuseppe|Daniele|Mosè|Giacobbe|Genesi 41:25-32|Annunciò sette anni di abbondanza e sette di carestia.`;

const LEVEL_IDS = ['semplice', 'intermedio', 'esperto'];
const parse = (text, prefix) => text.split('\n').map((line, i) => {
  const [question, right, w1, w2, w3, ref, note] = line.split('|');
  return { id: `${prefix}-${i}`, question, options: [right, w1, w2, w3], ref, note };
});
const bank = {
  stages: STAGES.map((s, i) => ({ name: s.name, topic: s.topic, icon: s.icon,
    questions: Object.fromEntries(LEVEL_IDS.map((l, j) => [l, parse(s.q[j], `${i}-${l}`)])) })),
  final: parse(FINAL, 'finale')
};
if (typeof module !== 'undefined') module.exports = bank; else root.BANK = bank;
})(typeof window !== 'undefined' ? window : globalThis);
