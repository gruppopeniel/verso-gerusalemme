// DOMANDE DIRETTE. Formato: domanda|risposta giusta|sbagliata|sbagliata|sbagliata|riferimento|spiegazione
// La risposta giusta è sempre la prima: il gioco mescola l'ordine da solo.
(function (root) {
const STAGES = [
{ name: 'Le origini', topic: 'Pentateuco e libri storici', icon: 'tree', q: [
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
Come si chiamava il padre di Abraamo?|Tera|Naor|Aran|Sem|Genesi 11:27|Tera ebbe tre figli: Abramo, Naor e Aran.
Quale giudice d'Israele era mancino?|Eud|Otniel|Iefte|Samgar|Giudici 3:15|Eud liberò Israele dall'oppressione di Eglon, re di Moab.
Quanti anni aveva Ioas quando diventò re di Giuda?|7|8|12|16|2 Cronache 24:1|Era stato nascosto nella casa di Dio e protetto dal sacerdote Ieoiada.
Chi uccise Sisera, capo dell'esercito cananeo?|Iael|Debora|Barac|Dalila|Giudici 4:21|Come annunciato da Debora, la vittoria andò a una donna.
Quale artigiano fu riempito dello Spirito di Dio per i lavori del tabernacolo?|Besaleel|Itamar|Caleb|Core|Esodo 31:2-5|Dio gli diede abilità e intelligenza per ogni sorta di lavori.
Quale profetessa fu consultata quando Giosia ritrovò il libro della legge?|Culda|Debora|Maria|Anna|2 Re 22:14|Il re Giosia si umiliò davanti alla parola di Dio.
Quanti anni visse Metusela?|969|930|950|912|Genesi 5:27|È la vita più lunga riportata nella Bibbia.
Quale nome portava Giosuè prima che Mosè glielo cambiasse?|Osea|Eleazar|Caleb|Fineas|Numeri 13:16|Osea, figlio di Nun, era uno dei dodici esploratori.
Quale re di Persia permise agli esuli di tornare a ricostruire il tempio?|Ciro|Dario|Artaserse|Assuero|Esdra 1:1-3|Dio destò lo spirito di Ciro, compiendo la parola data a Geremia.`,
`Quale re di Giuda morì con una malattia ai piedi, dopo aver cercato i medici e non il Signore?|Asa|Ioas|Uzzia|Ieoram|2 Cronache 16:12-13|All'inizio del regno si era invece appoggiato con fiducia a Dio.
Quale generale fu ucciso da Ioab presso la porta di Ebron?|Abner|Amasa|Absalom|Uria|2 Samuele 3:27|Ioab vendicò così la morte del fratello Asael.
Quale re d'Israele regnò soltanto sette giorni?|Zimri|Tibni|Ela|Omri|1 Re 16:15-18|Aveva preso il potere con una congiura e morì nell'incendio del palazzo.
Quale giudice uccise seicento Filistei con un pungolo da buoi?|Samgar|Sansone|Eud|Tola|Giudici 3:31|La Bibbia gli dedica appena un versetto, più un cenno nel canto di Debora.
Come si chiamavano le due levatrici che disubbidirono al faraone?|Sifra e Pua|Ada e Silla|Bila e Zilpa|Orpa e Rut|Esodo 1:15-17|Temettero Dio e lasciarono vivere i bambini.
Quale figlio di Saul fu proclamato re da Abner?|Is-Boset|Mefiboset|Gionatan|Malchisua|2 Samuele 2:8-9|Regnò su Israele mentre Davide regnava su Giuda.
Quale sacerdote fermò un flagello intervenendo con una lancia?|Fineas|Eleazar|Itamar|Abiatar|Numeri 25:7-8|Era nipote di Aaronne.
Quale re d'Israele era riconoscibile perché guidava il carro all'impazzata?|Ieu|Omri|Acazia|Baasa|2 Re 9:20|La sentinella lo riconobbe da lontano.
Quale popolo ingannò Giosuè con pane ammuffito e abiti logori?|I Gabaoniti|I Gebusei|Gli Amalechiti|Gli Edomiti|Giosuè 9:3-15|Israele fece un patto senza consultare il Signore.
Quale donna usurpò il trono di Giuda per circa sei anni?|Atalia|Izebel|Maaca|Mical|2 Re 11:1-3|Il piccolo Ioas fu nascosto nel tempio e si salvò.`] },

{ name: 'Sapienza e profeti', topic: 'Libri poetici e profetici', icon: 'scroll', q: [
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
Quale parola compare due volte nella scritta sulla parete al banchetto di Baldassar?|Mené|Tèchel|Perès|Sela|Daniele 5:25-26|Dio aveva contato i giorni di quel regno.
Per quanti anni Geremia annunciò la servitù a Babilonia?|70|40|50|120|Geremia 25:11|Dio promise anche che poi avrebbe ricondotto il suo popolo.
Chi scriveva le parole dettate da Geremia?|Baruc|Esdra|Safan|Sofonia|Geremia 36:4|Il re bruciò il rotolo, ma Baruc ne scrisse un altro.
Quale profeta vide quattro carri uscire tra due monti di bronzo?|Zaccaria|Aggeo|Malachia|Naum|Zaccaria 6:1|È una delle visioni notturne ricevute dal profeta.
Quale profeta scrisse che il giusto vivrà per la fede?|Abacuc|Naum|Sofonia|Malachia|Abacuc 2:4; Romani 1:17|Paolo riprende queste parole nella lettera ai Romani.`,
`Quale re bruciò il rotolo delle profezie di Geremia?|Ioiachim|Sedechia|Ioacaz|Manasse|Geremia 36:22-23|Lo tagliò pezzo per pezzo e lo gettò nel braciere.
Quale falso profeta spezzò il giogo dal collo di Geremia?|Anania|Pascur|Semaia|Acab|Geremia 28:10|Aveva promesso una liberazione entro due anni.
Quale figlio di Isaia aveva un nome che significa «un residuo tornerà»?|Sear-Iasub|Emmanuele|Lo-Ammi|Eliachim|Isaia 7:3|Accompagnò il padre all'incontro con il re Acaz.
Come si chiamava la prima delle figlie nate a Giobbe dopo la prova?|Gemima|Chesia|Cheren-Appuc|Dina|Giobbe 42:14-15|Le tre figlie ricevettero un'eredità insieme ai fratelli.
Quale amico di Giobbe prende la parola per primo?|Elifaz|Bildad|Zofar|Eliu|Giobbe 4:1|Era di Teman.
A chi sono attribuite le parole di Proverbi 30?|Agur|Lemuel|Asaf|Eman|Proverbi 30:1|Agur chiede a Dio di non dargli né povertà né ricchezza.
Quale angelo spiegò a Daniele la visione del montone e del capro?|Gabriele|Michele|Un serafino|Un cherubino|Daniele 8:16|Secoli dopo Luca lo nomina negli annunci a Zaccaria e a Maria.
Di quale metallo erano il ventre e le cosce della statua sognata da Nabucodonosor?|Bronzo|Argento|Ferro|Oro|Daniele 2:32|La testa era d'oro, il petto d'argento e le gambe di ferro.
Di quale località era originario Amos?|Tecoa|Anatot|Moreset|Elcos|Amos 1:1|Si trovava in Giuda, ma Amos fu mandato a profetizzare in Israele.
Quale nome fu dato alla figlia di Osea, con il significato di «non compatita»?|Lo-Ruama|Gomer|Oola|Ooliba|Osea 1:6|Dio promise poi di mostrare di nuovo compassione.`] },

{ name: 'Gesù', topic: 'Vita e insegnamenti nei Vangeli', icon: 'boat', q: [
`Chi chiese a Pilato il corpo di Gesù?|Giuseppe d'Arimatea|Simone di Cirene|Iairo|Zaccheo|Matteo 27:57-60|Lo depose nella propria tomba nuova, scavata nella roccia.
Per quanti giorni Gesù digiunò nel deserto?|40|7|12|30|Matteo 4:2|Rispose alla tentazione citando le Scritture.
Su quale albero salì Zaccheo per vedere Gesù?|Un sicomoro|Un olivo|Una palma|Un cedro|Luca 19:4|Gesù lo chiamò per nome e andò a casa sua.
Chi fu risuscitato quando era nel sepolcro già da quattro giorni?|Lazzaro|Il figlio della vedova di Nain|Il servo del centurione|Eutico|Giovanni 11:39-44|Gesù dichiarò di essere la risurrezione e la vita.
Quale fariseo andò a parlare con Gesù di notte?|Nicodemo|Gamaliele|Caiafa|Simone|Giovanni 3:1-2|Gesù gli parlò della necessità di nascere di nuovo.
Chi fu costretto a portare la croce di Gesù?|Simone di Cirene|Barabba|Giuseppe d'Arimatea|Giovanni|Matteo 27:32|Marco ricorda anche i suoi figli, Alessandro e Rufo.
Quanti dei dieci lebbrosi guariti tornarono a ringraziare Gesù?|Uno|Due|Cinque|Nessuno|Luca 17:15-17|Era un Samaritano.
In quale luogo Gesù pregò la notte del suo arresto?|Getsemani|Betania|Gerico|Capernaum|Matteo 26:36-39|Si sottomise pienamente alla volontà del Padre.
Quale prigioniero fu liberato al posto di Gesù?|Barabba|Sila|Giasone|Stefano|Matteo 27:26|La folla scelse Barabba e chiese la crocifissione di Gesù.
Quante volte Pietro rinnegò Gesù?|Tre|Una|Due|Sette|Luca 22:54-61|Dopo la risurrezione Gesù gli affidò di nuovo le sue pecore.`,
`Come si chiamava il servo a cui Pietro tagliò l'orecchio?|Malco|Cleopa|Alfeo|Rufo|Giovanni 18:10|Luca racconta che Gesù lo guarì.
Quanti grossi pesci c'erano nella rete dopo la risurrezione di Gesù?|153|120|144|276|Giovanni 21:11|Nonostante il gran numero, la rete non si strappò.
Quale profetessa parlò del bambino Gesù nel tempio?|Anna|Elisabetta|Susanna|Giovanna|Luca 2:36-38|Serviva Dio notte e giorno con digiuni e preghiere.
Verso quale villaggio camminavano i due discepoli che incontrarono Gesù risorto?|Emmaus|Betania|Betfage|Cana|Luca 24:13-15|Lo riconobbero quando spezzò il pane.
Da quanti anni era infermo l'uomo guarito alla vasca di Betesda?|38|12|18|40|Giovanni 5:5-9|Gesù gli disse di alzarsi, prendere il lettuccio e camminare.
Quale discepolo era detto Didimo?|Tommaso|Matteo|Andrea|Taddeo|Giovanni 11:16|Didimo significa gemello.
Quante ceste avanzarono quando Gesù sfamò i quattromila?|7|12|5|10|Matteo 15:37-38|Le dodici ceste appartengono all'episodio dei cinquemila.
Quanti anni aveva circa la figlia di Iairo?|12|7|10|15|Luca 8:41-42|Gesù la prese per mano e le ridiede la vita.
Come si chiamava il mendicante cieco guarito a Gerico?|Bartimeo|Malco|Cleopa|Natanaele|Marco 10:46-52|Riacquistata la vista, seguì Gesù per la via.
Chi era imperatore quando Giovanni Battista iniziò a predicare?|Tiberio|Augusto|Claudio|Nerone|Luca 3:1-2|Era il quindicesimo anno del suo impero.`,
`Come si chiamava la moglie di Cuza, che sosteneva il ministero di Gesù?|Giovanna|Susanna|Salome|Marta|Luca 8:3|Suo marito era amministratore di Erode.
Chi era tetrarca dell'Abilene quando iniziò a predicare Giovanni Battista?|Lisania|Filippo|Erode|Areta|Luca 3:1|Luca colloca il racconto con precisione nella storia.
Quale soprannome diede Gesù a Giacomo e Giovanni?|Boanerges|Didimo|Zelota|Barsabba|Marco 3:17|Significa figli del tuono.
Di quale città erano Filippo, Andrea e Pietro?|Betsaida|Capernaum|Cana|Corazin|Giovanni 1:44|Gesù la rimproverò perché non si era ravveduta.
Quale uomo fu visto da Gesù sotto il fico?|Natanaele|Filippo|Andrea|Tommaso|Giovanni 1:48|Subito dopo riconobbe Gesù come Figlio di Dio.
Secondo i Giudei che parlarono con Gesù, in quanti anni era stato costruito il tempio?|46|40|38|70|Giovanni 2:20|Gesù parlava però del tempio del suo corpo.
Come si chiamava il suocero di Caiafa?|Anna|Anania|Eli|Zaccaria|Giovanni 18:13|Dopo l'arresto, Gesù fu condotto prima da lui.
Qual era il nome ebraico del luogo detto Lastrico, dove sedette Pilato?|Gabbatà|Golgota|Getsemani|Betesda|Giovanni 19:13|Lì Pilato sedette in tribunale.
A quale classe sacerdotale apparteneva Zaccaria, padre di Giovanni Battista?|Abiia|Sadoc|Itamar|Eleazar|Luca 1:5|Elisabetta era a sua volta discendente di Aaronne.
Quante persone morirono sotto la torre di Siloe?|18|12|30|40|Luca 13:4|Gesù ne parlò per chiamare tutti al ravvedimento.`] },

{ name: 'La chiesa', topic: 'Atti, lettere e Apocalisse', icon: 'flame', q: [
`Chi fu lapidato mentre pregava per i suoi persecutori?|Stefano|Giacomo|Filippo|Barnaba|Atti 7:59-60|Saulo approvava la sua uccisione.
In quale città i discepoli furono chiamati cristiani per la prima volta?|Antiochia|Gerusalemme|Efeso|Corinto|Atti 11:26|Barnaba e Saulo vi insegnarono per un anno intero.
Con chi cantava Paolo nella prigione di Filippi?|Sila|Barnaba|Timoteo|Luca|Atti 16:25|Quella notte il carceriere credette con tutta la sua casa.
Su quale isola Giovanni ricevette la rivelazione dell'Apocalisse?|Patmos|Malta|Cipro|Creta|Apocalisse 1:9|Vi si trovava a causa della testimonianza di Gesù.
Su quale isola arrivò Paolo dopo il naufragio?|Malta|Cipro|Creta|Patmos|Atti 28:1|Gli abitanti accolsero i naufraghi con grande umanità.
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
Quale orefice provocò un tumulto a Efeso?|Demetrio|Alessandro|Erasto|Crispo|Atti 19:24-29|Temeva di perdere il commercio dei tempietti di Diana.
Qual è la prima pietra elencata nelle fondamenta della nuova Gerusalemme?|Diaspro|Zaffiro|Smeraldo|Topazio|Apocalisse 21:19|Le fondamenta sono dodici, adorne di pietre preziose.
Quanti uomini giurarono di non mangiare finché non avessero ucciso Paolo?|Più di 40|Circa 12|Circa 25|Più di 100|Atti 23:12-13|Il nipote di Paolo scoprì il complotto e lo avvertì.`,
`Come si chiamava il mago che perse la vista a Cipro?|Elima|Simone|Sceva|Demetrio|Atti 13:6-11|Era detto anche Bar-Gesù e si opponeva a Paolo.
Quale proconsole di Cipro credette?|Sergio Paolo|Gallione|Felice|Festo|Atti 13:7-12|È descritto come un uomo intelligente.
Quale membro dell'Areopago credette ascoltando Paolo?|Dionisio|Demetrio|Apollo|Crispo|Atti 17:34|Insieme a lui credette anche una donna di nome Damaris.
Quale serva riconobbe la voce di Pietro ma, per la gioia, non gli aprì?|Rode|Lidia|Tabita|Damaris|Atti 12:13-14|I credenti pregavano per Pietro, ma non le credettero.
In quale via di Damasco si trovava Saulo quando arrivò Anania?|La via Diritta|La via Appia|La via Regia|La via del Mare|Atti 9:11|Era ospite nella casa di un uomo di nome Giuda.
Quale profeta si legò mani e piedi con la cintura di Paolo?|Agabo|Anania|Sila|Simeone|Atti 21:10-11|In precedenza aveva predetto una grande carestia.
Chi scrisse materialmente la lettera ai Romani per conto di Paolo?|Terzio|Tichico|Sostene|Timoteo|Romani 16:22|Aggiunse un saluto personale alla fine.
Quale testimone fedele fu ucciso a Pergamo?|Antipa|Stefano|Giacomo|Trofimo|Apocalisse 2:13|Gesù lo chiama il suo testimone fedele.
Quale oratore accusò Paolo davanti al governatore Felice?|Tertullo|Gamaliele|Demetrio|Alessandro|Atti 24:1-2|Iniziò il discorso con molti complimenti al governatore.
Quale capo della sinagoga di Corinto credette con tutta la sua famiglia?|Crispo|Sostene|Giasone|Gaio|Atti 18:8|Paolo ricorda di averlo battezzato personalmente.`] },

{ name: 'I testimoni', topic: 'Personaggi della Bibbia', icon: 'people', q: [
`Quale figlio di Saul fu grande amico di Davide?|Gionatan|Abner|Ioab|Absalom|1 Samuele 18:1-3|Strinse un patto con Davide perché lo amava come sé stesso.
Chi sposò Rut a Betlemme?|Boaz|Elimelec|Obed|Isai|Rut 4:13|Dalla loro discendenza nacque il re Davide.
Quale capo dell'esercito siro guarì dalla lebbra nel Giordano?|Naaman|Sisera|Ben-Adad|Abner|2 Re 5:14|All'inizio si era offeso per l'ordine semplice di Eliseo.
Chi nascose le spie israelite a Gerico?|Raab|Dalila|Iael|Mical|Giosuè 2:1-6|Una cordicella scarlatta alla finestra protesse la sua casa.
Quale compagno di Paolo era medico?|Luca|Marco|Dema|Tito|Colossesi 4:14|Paolo lo chiama il caro medico.
Quale esattore delle imposte diventò apostolo?|Matteo|Andrea|Filippo|Simone|Matteo 9:9|Si alzò subito dal banco delle imposte e seguì Gesù.
Chi era il padre di Giovanni Battista?|Zaccaria|Simeone|Eli|Cleopa|Luca 1:13|Rimase muto fino alla nascita del figlio.
Quale figlio si ribellò al re Davide?|Absalom|Amnon|Salomone|Natan|2 Samuele 15:10-14|Davide pianse amaramente la sua morte.
Quale re sposò Izebel?|Acab|Geroboamo|Ezechia|Giosia|1 Re 16:30-31|Con lei promosse il culto di Baal in Israele.
Chi partì con Paolo per il primo viaggio missionario?|Barnaba|Sila|Luca|Timoteo|Atti 13:2-4|Lo Spirito Santo li mise a parte mentre la chiesa pregava.`,
`Chi era il nonno del re Davide?|Obed|Boaz|Elimelec|Perez|Rut 4:17|Obed, figlio di Rut e Boaz, fu il padre di Isai.
Quale servo di Eliseo fu colpito dalla lebbra?|Gheazi|Abdia|Baruc|Siba|2 Re 5:20-27|Aveva preso con l'inganno i doni di Naaman.
Come si chiamava il padre di Mosè?|Amram|Cheat|Ietro|Gherson|Esodo 6:20|Iochebed gli partorì Aaronne e Mosè.
Quale consigliere di Davide passò dalla parte di Absalom?|Aitofel|Cusai|Natan|Sadoc|2 Samuele 15:12, 31|Davide pregò Dio di rendere vani i suoi consigli.
Chi morì dopo aver steso la mano verso l'arca di Dio?|Uzza|Core|Acan|Nadab|2 Samuele 6:6-7|L'arca doveva essere trasportata come Dio aveva ordinato.
Quale re di Salem benedisse Abramo?|Melchisedec|Abimelec|Ietro|Balac|Genesi 14:18-20|La lettera agli Ebrei lo collega al sacerdozio di Cristo.
Chi nascose nella sua tenda oggetti presi a Gerico?|Acan|Core|Nabal|Datan|Giosuè 7:20-21|La sua disubbidienza ebbe conseguenze per tutto Israele.
Quale Etiope fece tirare Geremia fuori dalla cisterna?|Ebed-Melec|Sefatia|Pascur|Nabal|Geremia 38:7-13|Usò corde e stracci per tirarlo su senza ferirlo.
Di chi era cugino Marco?|Di Barnaba|Di Paolo|Di Sila|Di Timoteo|Colossesi 4:10|Barnaba gli diede una nuova opportunità di servizio.
Chi era il marito della profetessa Debora?|Lappidot|Barac|Eber|Manoà|Giudici 4:4|Debora era giudice d'Israele in quel tempo.`,
`Come si chiamava il padre di Giosuè?|Nun|Gefunne|Cur|Amram|Esodo 33:11|Giosuè apparteneva alla tribù di Efraim.
Come si chiamava la nutrice di Rebecca?|Debora|Bila|Zilpa|Ada|Genesi 35:8|Fu sepolta sotto una quercia presso Betel.
Chi lanciò pietre e maledizioni contro Davide in fuga?|Simei|Siba|Aitofel|Seba|2 Samuele 16:5-13|Davide impedì ad Abisai di ucciderlo.
Quale figlio di Gionatan era zoppo da entrambi i piedi?|Mefiboset|Is-Boset|Mica|Obed|2 Samuele 4:4; 9:6-7|Davide lo accolse per sempre alla sua tavola.
Quale Edomita uccise i sacerdoti di Nob?|Doeg|Uria|Abisai|Adad|1 Samuele 22:18|Le guardie di Saul si erano rifiutate di colpirli.
Come si chiamava la madre di Absalom?|Maaca|Agghit|Abigail|Ainoam|2 Samuele 3:3|Era figlia di Talmai, re di Ghesur.
Quale anziano di Galaad rifornì Davide durante la fuga?|Barzillai|Cusai|Ittai|Achis|2 Samuele 19:31-32|Aveva ottant'anni e rifiutò gli onori della corte.
Chi è ricordato nella Genesi come artefice di strumenti di bronzo e di ferro?|Tubal-Cain|Iubal|Iabal|Metusael|Genesi 4:22|Suo fratellastro Iubal è legato invece alla musica.
Quale eunuco del re Assuero si prese cura di Ester nella casa delle donne?|Egai|Memucan|Bigtan|Carsena|Ester 2:8-9|Le diede il posto migliore e sette ancelle.
Quale uomo di Damasco Abramo considerava suo probabile erede?|Eliezer|Gheazi|Efron|Abimelec|Genesi 15:2-4|Dio promise invece un erede nato da lui.`] },

{ name: 'Luoghi e oggetti', topic: 'Luoghi, numeri e oggetti della Bibbia', icon: 'mount', q: [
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
Dove Paolo tenne il suo discorso agli Ateniesi sul Dio sconosciuto?|Areopago|Teatro|Pretorio|Portico di Salomone|Atti 17:22-23|Partì da un altare dedicato a un dio sconosciuto.`,
`Su quale monte morì Aaronne?|Or|Nebo|Sinai|Ebal|Numeri 20:27-28|Le sue vesti passarono al figlio Eleazar.
Quante sorgenti d'acqua trovò Israele a Elim?|12|7|40|70|Esodo 15:27|C'erano anche settanta palme.
Da quale monte furono pronunciate le maledizioni della legge?|Ebal|Gherizim|Tabor|Ermon|Deuteronomio 27:12-13|Le benedizioni erano associate al monte Gherizim.
Quanto era alto Goliat?|6 cubiti e un palmo|5 cubiti|4 cubiti e mezzo|9 cubiti|1 Samuele 17:4|Sono quasi tre metri.
In quale città cadde la statua di Dagon davanti all'arca?|Asdod|Gat|Ecron|Gaza|1 Samuele 5:1-4|La seconda volta si spezzarono la testa e le mani.
Come si chiamavano le due colonne del tempio di Salomone?|Iachim e Boaz|Urim e Tummim|Ebal e Gherizim|Pison e Ghion|1 Re 7:21|Stavano davanti al portico del tempio.
Quanti cubiti era alta la forca preparata da Aman?|50|20|30|100|Ester 5:14; 7:9-10|Aman l'aveva preparata per Mardocheo, ma vi fu appeso lui.
In quale porto Paolo si fece radere il capo per un voto?|Cencrea|Troas|Mileto|Asso|Atti 18:18|Era il porto orientale di Corinto.
Presso quale torrente Elia fu nutrito dai corvi?|Cherit|Chison|Iabboc|Besor|1 Re 17:3-6|Quando il torrente si seccò, Dio lo mandò a Sarepta.
Quale insegna portava la nave su cui Paolo lasciò Malta?|Castore e Polluce|Diana|Giove|Mercurio|Atti 28:11|Era una nave di Alessandria che aveva svernato nell'isola.`] }
];


// CHI SONO? risposta|sbagliata|sbagliata|sbagliata|riferimento|indizio 1 (difficile) … indizio 5 (facile)
// Per ogni area, nell'ordine: 2 semplici, 2 intermedi, 2 esperti. Lo stesso vale per le prove che seguono.
const CHI = [
`Gedeone|Sansone|Barac|Iefte|Giudici 6–8|La mia famiglia era la più povera di Manasse|Ero nascosto in uno strettoio quando un angelo mi chiamò|Mi fu dato anche il nome Ierubbaal|Chiesi un segno con un vello di lana|Vinsi con trecento uomini, trombe e brocche
Salomone|Davide|Roboamo|Ezechia|2 Samuele 12:24-25; 1 Re 3–11|Il profeta Natan mi chiamò anche Iedidia|Mia madre era Bat-Sceba|Ricevetti legname da Chiram, re di Tiro|Una regina venne da lontano a mettermi alla prova|Costruii il tempio di Gerusalemme
Iefte|Gedeone|Sansone|Eud|Giudici 11–12|I miei fratelli mi cacciarono di casa|Vissi nel paese di Tob|Gli anziani di Galaad vennero a cercarmi|Combattei contro gli Ammoniti|Feci un voto che coinvolse mia figlia
Esdra|Neemia|Zorobabele|Aggeo|Esdra 7–10; Neemia 8|Discendevo da Aaronne|Proclamai un digiuno presso il fiume Aava|Artaserse mi affidò una lettera|Ero uno scriba esperto nella legge di Mosè|Lessi la legge al popolo dal mattino a mezzogiorno
Micaia|Elia|Natan|Sedechia|1 Re 22|Sono figlio di Imla|Il re diceva di odiarmi|Vidi Israele disperso come pecore senza pastore|Un altro profeta mi schiaffeggiò|Annunciai ad Acab la sconfitta a Ramot di Galaad
Ieoiada|Abiatar|Sadoc|Eli|2 Re 11–12; 2 Cronache 22–24|Vissi centotrenta anni|Fui sepolto con i re, pur non essendo re|Mia moglie salvò un bambino della famiglia reale|Ero sacerdote al tempo di Atalia|Misi la corona sul capo del piccolo Ioas`,
`Giona|Naum|Abdia|Osea|Giona 1–4|Sono figlio di Amittai|Pagai il prezzo di un viaggio sbagliato|Dormivo durante una tempesta|Mi arrabbiai per una pianta seccata|Passai tre giorni nel ventre di un pesce
Ezechiele|Geremia|Daniele|Zaccaria|Ezechiele 1–37|Ero un sacerdote, figlio di Buzi|Vivevo tra i deportati presso il fiume Chebar|Mangiai un rotolo dolce come il miele|Fui posto come sentinella per Israele|Vidi delle ossa secche riprendere vita
Osea|Amos|Gioele|Michea|Osea 1–3|Sono figlio di Beeri|Profetizzai ai tempi di Uzzia|Chiamai il mio primo figlio Izreel|Ricomprai mia moglie con argento e orzo|Sposai Gomer
Aggeo|Malachia|Zaccaria|Sofonia|Aggeo 1–2|Parlai nel secondo anno del re Dario|Invitai il popolo a riflettere sulla propria condotta|Parlai di salari messi in una borsa forata|Incoraggiai Zorobabele e il sommo sacerdote Giosuè|Dissi di salire sui monti a prendere legname per la casa di Dio
Eliu|Bildad|Zofar|Elifaz|Giobbe 32–37|Sono figlio di Baracheel|Appartengo alla famiglia di Ram|Aspettai a parlare per rispetto dell'età|Ero più giovane degli altri|Mi adirai contro Giobbe e contro i suoi tre amici
Asaf|Eman|Etan|Agur|1 Cronache 6:39; 16:4-7; Salmi 73–83|Sono figlio di Berechia|Appartenevo ai Leviti|Suonavo i cembali|Davide mi affidò la lode davanti all'arca|Dodici salmi portano il mio nome`,
`Zaccheo|Matteo|Bartimeo|Nicodemo|Luca 19:1-10|Ero ricco|Abitavo a Gerico|Dirigevo gli esattori delle imposte|Promisi di restituire quattro volte tanto|Salii su un albero perché ero piccolo di statura
Marta|Maria di Betania|Elisabetta|Giovanna|Luca 10:38-42; Giovanni 11|Accolsi Gesù in casa mia|Vivevo a Betania|Confessai che Gesù è il Cristo, il Figlio di Dio|Mio fratello fu risuscitato|Ero presa da molte faccende mentre mia sorella ascoltava
Nicodemo|Giuseppe d'Arimatea|Gamaliele|Caiafa|Giovanni 3; 7:50-51; 19:39|Ero un capo dei Giudei|Chiesi che Gesù fosse ascoltato prima di essere giudicato|Portai circa cento libbre di mirra e aloe|Non capivo come si potesse nascere di nuovo|Andai da Gesù di notte
Simeone|Zaccaria|Giuseppe|Eli|Luca 2:25-35|Vivevo a Gerusalemme|Ero giusto e timorato di Dio|Aspettavo la consolazione d'Israele|Sapevo che avrei visto il Cristo prima di morire|Presi il bambino Gesù tra le braccia nel tempio
Cleopa|Natanaele|Malco|Iairo|Luca 24:13-35|Parlavo di fatti dolorosi con un amico|Chiesi a uno straniero se fosse l'unico a non sapere|Raccontai ciò che le donne avevano detto del sepolcro|Il cuore mi ardeva ascoltando le Scritture|Camminavo verso Emmaus
Natanaele|Filippo|Andrea|Tommaso|Giovanni 1:45-51; 21:2|Ero di Cana di Galilea|Fui presente alla pesca dopo la risurrezione|Gesù mi definì un Israelita senza falsità|Dubitai che da Nazaret venisse qualcosa di buono|Gesù mi vide sotto il fico`,
`Stefano|Filippo|Giacomo|Barnaba|Atti 6–7|Fui scelto tra sette uomini|Ero pieno di grazia e di potenza|Il mio volto sembrò quello di un angelo|Ripercorsi la storia d'Israele davanti al Sinedrio|Fui lapidato mentre pregavo per i miei uccisori
Timoteo|Tito|Sila|Luca|Atti 16:1-3; 2 Timoteo 1:5; 3:15|Mio padre era greco|A Listra parlavano bene di me|Conoscevo le Scritture fin da bambino|Mia madre si chiamava Eunice|Paolo mi scrisse due lettere
Apollo|Sila|Tito|Crispo|Atti 18:24-28; 1 Corinzi 3:6|Ero nato ad Alessandria|Ero eloquente e forte nelle Scritture|Conoscevo soltanto il battesimo di Giovanni|Aquila e Priscilla mi spiegarono meglio la via di Dio|Paolo scrisse: lui ha piantato, io ho annaffiato
Tabita|Lidia|Febe|Rode|Atti 9:36-42|Abitavo a Ioppe|Facevo molte opere buone|Confezionavo tuniche e vesti|Le vedove piansero la mia morte|Pietro pregò e tornai in vita
Epafrodito|Epafra|Tichico|Onesimo|Filippesi 2:25-30; 4:18|Paolo mi chiamò suo compagno d'armi|Mi dispiaceva che i miei sapessero della mia malattia|Fui vicino alla morte|Rischiai la vita per il servizio|Portai a Paolo i doni dei Filippesi
Anania di Damasco|Giuda di Damasco|Barnaba|Agabo|Atti 9:10-19; 22:12|Tutti i Giudei del luogo parlavano bene di me|Il Signore mi parlò in visione|Avevo paura di incontrare un uomo|Andai nella via Diritta|Imposi le mani a Saulo, che riacquistò la vista`,
`Rut|Ester|Naomi|Rachele|Rut 1–4|Ero straniera in Israele|Rimasi vedova|Lasciai il paese di Moab|Spigolai in un campo d'orzo|Sposai Boaz
Giuseppe|Beniamino|Daniele|Mosè|Genesi 30:22-24; 37–50|Mia madre era stata a lungo sterile|Fui accusato ingiustamente e incarcerato|Ebbi due figli: Manasse ed Efraim|Mio padre mi donò una veste speciale|Governai l'Egitto durante la carestia
Abigail|Mical|Bat-Sceba|Ainoam|1 Samuele 25|Ero saggia e di bell'aspetto|Preparai in fretta pani, vino e fichi|Il mio primo marito era duro e malvagio|Fermai Davide prima che si vendicasse|Mio marito si chiamava Nabal
Caleb|Giosuè|Fineas|Cur|Numeri 13–14; Giosuè 14|Appartenevo alla tribù di Giuda|A ottantacinque anni ero ancora forte|Ricevetti Ebron in eredità|Fui uno dei dodici esploratori|Con Giosuè invitai il popolo a fidarsi di Dio
Rispa|Merab|Maaca|Agghit|2 Samuele 3:7; 21:8-14|Mio padre si chiamava Aia|Per causa mia litigarono Abner e Is-Boset|Fui concubina di Saul|Stesi un cilicio sulla roccia|Protessi i corpi dei miei figli da uccelli e bestie
Barzillai|Cusai|Ittai|Siba|2 Samuele 17:27-29; 19:31-39|Venivo da Roghelim|Ero molto ricco|Portai cibo a Davide a Maanaim|Avevo ottant'anni|Rifiutai di trasferirmi alla corte di Gerusalemme`,
`Il Giordano|Il Nilo|L'Eufrate|Il Chison|2 Re 2; 5; 6; Giosuè 3; Matteo 3|Elia mi colpì con il suo mantello|Un'ascia di ferro galleggiò su di me|Mi fermai davanti ai sacerdoti con l'arca|Naaman si immerse in me sette volte|Gesù fu battezzato nelle mie acque
Betlemme|Nazaret|Ebron|Betania|Genesi 35:19; Rut 1; 1 Samuele 16; Matteo 2|Ero chiamata anche Efrata|Rachele fu sepolta sulla strada che porta a me|Qui tornò Naomi dal paese di Moab|Qui Samuele unse Davide|Qui nacque Gesù
L'arca del patto|Il candelabro|L'altare di bronzo|La mensa dei pani|Esodo 25; 1 Samuele 4–6; Ebrei 9:4|Fui costruita in legno d'acacia|Mi trasportavano con delle stanghe|Tornai su un carro tirato da due vacche|Fui catturata dai Filistei|Contenevo le tavole della legge
Babilonia|Ninive|Tiro|Susa|2 Re 20:12-18; Salmo 137; Daniele 4–5|Il mio re mandò ambasciatori a Ezechia|Gli esuli piansero presso i miei fiumi|Un re si vantò di avermi costruita|Qui una mano scrisse su una parete|Qui Daniele servì alla corte di Nabucodonosor
Silo|Betel|Mispa|Nob|Giosuè 18:1-10; Giudici 21:19-21; 1 Samuele 1–4|Qui i Beniaminiti rapirono delle fanciulle durante una festa|Qui Giosuè tirò a sorte i territori|Qui fu montata la tenda di convegno|Qui Anna pregò per avere un figlio|Qui Eli era sacerdote
Il serpente di bronzo|Il vitello d'oro|Il bastone di Aaronne|L'efod di Gedeone|Numeri 21:8-9; 2 Re 18:4; Giovanni 3:14|Fui fatto da Mosè|Più tardi gli Israeliti mi offrirono incenso|Ezechia mi fece a pezzi|Gesù parlò di me a Nicodemo|Chi mi guardava, dopo un morso, restava in vita`];

// METTI IN ORDINE: consegna|riferimento|primo|secondo|terzo|quarto
const T = 'Dal primo all\'ultimo avvenimento';
const ORDINE = [
`${T}|Genesi 6–12|Il diluvio|La torre di Babele|La chiamata di Abramo|Il viaggio di Abramo in Egitto
${T}|Esodo 3–20|Il pruno ardente|La notte della Pasqua|Il passaggio del mare|I dieci comandamenti
${T}|Giosuè 2–9|Raab nasconde le spie|Il passaggio del Giordano|La caduta di Gerico|L'inganno dei Gabaoniti
${T}|1 Samuele 10 – 1 Re 12|Saul diventa re|Davide porta l'arca a Gerusalemme|Salomone costruisce il tempio|Il regno si divide
I giudici, dal primo all'ultimo|Giudici 3–11|Otniel|Eud|Gedeone|Iefte
I re di Giuda, dal primo all'ultimo|2 Cronache 17–36|Giosafat|Ezechia|Giosia|Sedechia`,
`${T}|Giona 1–4|Giona viene gettato in mare|Prega dal ventre del pesce|Predica a Ninive|Si adira per la pianta seccata
${T}|Daniele 1–6|Daniele rifiuta i cibi del re|Interpreta il sogno della statua|Legge la scritta sulla parete|È gettato nella fossa dei leoni
I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Isaia|Lamentazioni|Ezechiele|Osea
${T}|Giobbe 1–42|Giobbe perde beni e figli|È colpito da una malattia|Discute con i suoi amici|Dio gli risponde dalla tempesta
I metalli della statua, dalla testa in giù|Daniele 2:32-33|Oro|Argento|Bronzo|Ferro
I profeti, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Abdia|Michea|Abacuc|Malachia`,
`${T}|Matteo 3–21|Il battesimo di Gesù|La tentazione nel deserto|La trasfigurazione|L'ingresso a Gerusalemme
La parabola dei due figli, dall'inizio alla fine|Luca 15:11-32|Il figlio chiede la sua parte|Sperpera i suoi beni|Pascola i porci|Il padre gli corre incontro
${T}|Matteo 26–27; Giovanni 13|Gesù lava i piedi ai discepoli|Prega nel Getsemani|Pietro lo rinnega|Compare davanti a Pilato
I segni raccontati da Giovanni, dal primo all'ultimo|Giovanni 2–11|L'acqua cambiata in vino|Il malato di Betesda|La moltiplicazione dei pani|La risurrezione di Lazzaro
${T}|Luca 1–2|L'annuncio a Zaccaria|L'annuncio a Maria|La nascita di Giovanni|La visita dei pastori
A chi appare Gesù risorto, nel racconto di Giovanni|Giovanni 20–21|A Maria Maddalena|Ai discepoli senza Tommaso|Ai discepoli con Tommaso|Ai discepoli sul lago`,
`${T}|Atti 1–9|L'ascensione|La Pentecoste|La morte di Stefano|La conversione di Saulo
Paolo a Filippi, dal primo all'ultimo avvenimento|Atti 16:14-34|Lidia crede|Una serva è liberata da uno spirito|Paolo e Sila sono in prigione|Il carceriere crede
${T}|Atti 10–15|Pietro va da Cornelio|Un angelo libera Pietro|Paolo e Barnaba partono in missione|L'incontro degli apostoli a Gerusalemme
${T}|Atti 26–28|Paolo parla davanti ad Agrippa|La tempesta in mare|La vipera a Malta|L'arrivo a Roma
Le chiese, nell'ordine dei messaggi|Apocalisse 2–3|Efeso|Smirne|Pergamo|Sardi
Le città del secondo viaggio di Paolo, nell'ordine|Atti 16–18|Filippi|Tessalonica|Atene|Corinto`,
`La vita di Davide, dal primo all'ultimo avvenimento|1 Samuele 16 – 2 Samuele 5|È unto da Samuele|Affronta Goliat|Diventa re a Ebron|Conquista Gerusalemme
La vita di Mosè, dal primo all'ultimo avvenimento|Esodo 2–19|È salvato dalle acque|Fugge in Madian|Affronta il faraone|Incontra il suocero nel deserto
La vita di Giuseppe, dal primo all'ultimo avvenimento|Genesi 37–41|Sogna i covoni|È venduto dai fratelli|Lavora per Potifar|Interpreta i sogni del faraone
La vita di Elia, dal primo all'ultimo avvenimento|1 Re 17–19|È nutrito dai corvi|Aiuta la vedova di Sarepta|Sfida i profeti di Baal|Fugge verso l'Oreb
Gli antenati, dal più antico|Genesi 5|Set|Enoc|Metusela|Noè
I figli di Lea, dal primo nato|Genesi 29:32-35|Ruben|Simeone|Levi|Giuda`,
`I giorni della creazione, nell'ordine|Genesi 1|La luce|L'asciutto e le piante|Sole, luna e stelle|Pesci e uccelli
Dal numero più piccolo al più grande|Esodo 7–12; Luca 6:13|I Vangeli|Le piaghe d'Egitto|Gli apostoli|I libri del Nuovo Testamento
Dal numero più piccolo al più grande|Esodo 34; Genesi 41; Matteo 26:15; Genesi 7:12|Le tavole della legge|Le vacche grasse del sogno|Le monete di Giuda|I giorni di pioggia del diluvio
Le tappe di Abramo, dalla prima all'ultima|Genesi 11:31 – 12:10|Ur|Caran|Sichem|Egitto
Le piaghe d'Egitto, dalla prima all'ultima|Esodo 8–10|Rane|Mosche|Grandine|Tenebre
Dal numero più piccolo al più grande|Salmo 150; Giovanni 21:11; Atti 27:37; Giudici 7:7|I salmi|I pesci nella rete|Le persone sulla nave di Paolo|Gli uomini di Gedeone`];

// L'INTRUSO: intruso|elemento|elemento|elemento|riferimento|perché
const INTRUSO = [
`Neemia|Saul|Ezechia|Giosia|Neemia 1–2|Gli altri furono re; Neemia fu coppiere e poi governatore.
Set|Sem|Cam|Iafet|Genesi 5:3; 5:32|Gli altri sono figli di Noè; Set era figlio di Adamo.
Abner|Eud|Iefte|Samgar|Giudici 3; 11; 1 Samuele 14:50|Gli altri furono giudici; Abner era il capo dell'esercito di Saul.
Il terremoto|Le zanzare|Le locuste|Le ulceri|Esodo 8–10|Le altre sono piaghe d'Egitto.
Giosafat|Omri|Ieu|Baasa|1 Re 15–22; 2 Re 9|Gli altri regnarono su Israele; Giosafat regnò su Giuda.
Ghersom|Nadab|Abiu|Itamar|Esodo 2:22; 6:23|Gli altri sono figli di Aaronne; Ghersom era figlio di Mosè.`,
`Mardocheo|Sadrac|Mesac|Abed-Nego|Daniele 3; Ester 2:7|Gli altri furono gettati nella fornace; Mardocheo era il parente di Ester.
Elia|Amos|Gioele|Naum|1 Re 17|Gli altri danno il nome a un libro della Bibbia; Elia no.
Baruc|Elifaz|Bildad|Zofar|Giobbe 2:11; Geremia 36:4|Gli altri sono gli amici di Giobbe; Baruc scriveva per Geremia.
Rut|Giobbe|Proverbi|Cantico dei Cantici|Rut 1:1|Gli altri sono libri poetici; Rut è un racconto storico.
Amos|Aggeo|Zaccaria|Malachia|Amos 1:1; Aggeo 1:1|Gli altri profetizzarono dopo l'esilio; Amos molto prima.
Sear-Iasub|Izreel|Lo-Ruama|Lo-Ammi|Osea 1:4-9; Isaia 7:3|Gli altri sono figli di Osea; Sear-Iasub era figlio di Isaia.`,
`Nicodemo|Andrea|Filippo|Bartolomeo|Matteo 10:2-4|Gli altri erano tra i dodici apostoli; Nicodemo no.
Nardo|Oro|Incenso|Mirra|Matteo 2:11; Marco 14:3|Gli altri sono i doni dei magi; con il nardo Gesù fu unto a Betania.
Le nozze di Cana|Le dieci vergini|I talenti|Il seminatore|Giovanni 2; Matteo 13; 25|Le altre sono parabole; le nozze di Cana sono un fatto accaduto.
Tabita|Lazzaro|La figlia di Iairo|Il figlio della vedova di Nain|Atti 9:40; Luca 7–8; Giovanni 11|Gli altri furono risuscitati da Gesù; Tabita tornò in vita quando Pietro pregò.
Elisabetta|Maria Maddalena|Giovanna|Maria, madre di Giacomo|Luca 24:10|Le altre portarono la notizia del sepolcro vuoto.
La pietra angolare|La luce del mondo|La porta|La vera vite|Giovanni 8:12; 10:9; 15:1; Atti 4:11|Le altre sono dichiarazioni «Io sono» di Gesù in Giovanni; della pietra parla Pietro.`,
`1 Pietro|Galati|Filippesi|Colossesi|1 Pietro 1:1|Le altre lettere sono di Paolo.
Sapienza|Gioia|Pace|Mansuetudine|Galati 5:22|Gli altri sono aspetti del frutto dello Spirito in Galati 5.
L'arco|Lo scudo|L'elmo|La corazza|Efesini 6:14-17|Gli altri fanno parte dell'armatura di Dio.
Mattia|Sila|Timoteo|Luca|Atti 1:26; 16|Gli altri viaggiarono con Paolo; Mattia fu scelto al posto di Giuda.
Tichico|Procoro|Nicanore|Timone|Atti 6:5; 20:4|Gli altri erano tra i sette scelti per servire; Tichico era collaboratore di Paolo.
Colosse|Smirne|Tiatiri|Filadelfia|Apocalisse 1:11|Le altre sono tra le sette chiese dell'Apocalisse.`,
`Agar|Lea|Rachele|Bila|Genesi 16; 29–30|Le altre diedero figli a Giacobbe; Agar fu la madre di Ismaele.
Gionatan|Eliab|Abinadab|Samma|1 Samuele 14:1; 16:6-9|Gli altri sono fratelli di Davide; Gionatan era il suo amico, figlio di Saul.
Ester|Tamar|Raab|Rut|Matteo 1:3-5|Le altre sono nominate nella genealogia di Gesù in Matteo.
Efraim|Neftali|Gad|Zabulon|Genesi 35:23-26; 41:52|Gli altri sono figli di Giacobbe; Efraim era figlio di Giuseppe.
Doeg|Benaia|Eleazar|Abisai|2 Samuele 23; 1 Samuele 21:7|Gli altri erano tra i valorosi di Davide; Doeg serviva Saul.
Agrippa|Felice|Festo|Pilato|Atti 24–26; Matteo 27:2|Gli altri furono governatori romani; Agrippa era re.`,
`Chidron|Carmelo|Nebo|Tabor|Giovanni 18:1|Gli altri sono monti; il Chidron è un torrente.
Il trono d'avorio|Il candelabro|La mensa dei pani|L'altare dei profumi|Esodo 25; 30; 1 Re 10:18|Gli altri erano nel tabernacolo; il trono fu costruito da Salomone.
Gerico|Gaza|Gat|Asdod|Giosuè 13:3|Le altre erano città dei Filistei.
Giordano|Pison|Ghion|Eufrate|Genesi 2:10-14|Gli altri sono fiumi legati al giardino di Eden.
Betel|Ebron|Sichem|Chedes|Giosuè 20:7|Le altre erano città di rifugio.
La porta Bella|La porta delle Pecore|La porta dei Pesci|La porta del Letame|Neemia 3; Atti 3:2|Le altre sono porte ricostruite al tempo di Neemia; la porta Bella è nel racconto di Atti.`];

// SECONDA RACCOLTA. Stessi formati delle prove precedenti.
// Per ogni area: semplici, intermedie, esperte.
const DIRETTE_2 = [[
`Quale pianta ardeva senza consumarsi quando Dio parlò a Mosè?|Un pruno|Un cedro|Un olivo|Un fico|Esodo 3:2|Dio chiamò Mosè a liberare Israele dall'Egitto.
Quale animale parlò a Balaam?|Un'asina|Un serpente|Un bue|Un agnello|Numeri 22:28|L'asina aveva visto l'angelo del Signore sulla strada.
Che cosa diventò la moglie di Lot voltandosi indietro?|Una statua di sale|Una roccia|Cenere|Polvere|Genesi 19:26|Gli angeli avevano ordinato di non guardare indietro.
Quale figlio nacque ad Abramo da Agar?|Ismaele|Isacco|Esaù|Madian|Genesi 16:15|Abramo aveva ottantasei anni.
Per che cosa Esaù cedette la primogenitura?|Una minestra di lenticchie|Un agnello|Del vino|Dell'argento|Genesi 25:33-34|Così disprezzò il suo diritto di primogenito.
Chi guidò Israele attraverso il Giordano?|Giosuè|Mosè|Caleb|Gedeone|Giosuè 3:7-17|Le acque si fermarono davanti ai sacerdoti che portavano l'arca.
Dove fu deposto il canestro con il piccolo Mosè?|Tra le canne del Nilo|In una grotta|In un pozzo|Sotto una palma|Esodo 2:3|Lo trovò la figlia del faraone.
Quale donna scoprì il segreto della forza di Sansone?|Dalila|Iael|Raab|Debora|Giudici 16:18|I prìncipi dei Filistei le avevano promesso del denaro.
Quale regina mise alla prova la saggezza di Salomone?|La regina di Seba|Izebel|Atalia|Vasti|1 Re 10:1|Rimase senza fiato davanti alla saggezza e all'ordine della sua casa.
Quale idolo fu costruito mentre Mosè era sul monte?|Un vitello d'oro|Un serpente di bronzo|Una statua di Dagon|Un'aquila d'argento|Esodo 32:4|Fu fatto con gli orecchini d'oro del popolo.`,
`Quanti anni aveva Mosè quando morì?|120|110|100|127|Deuteronomio 34:7|La vista non gli si era indebolita e il vigore non gli era venuto meno.
A quanti anni morì Giuseppe?|110|120|100|137|Genesi 50:26|Fece giurare ai figli d'Israele di portare via da lì le sue ossa.
Quale tribù non ebbe un territorio, perché il Signore era la sua eredità?|Levi|Dan|Beniamino|Gad|Deuteronomio 18:1-2|I Leviti vivevano delle offerte e abitavano in città a loro assegnate.
Chi era il padre di Lea e Rachele?|Labano|Betuel|Esaù|Abimelec|Genesi 29:16|Giacobbe lavorò per lui molti anni.
Come si chiamava la moglie egiziana di Giuseppe?|Asenat|Ada|Zilpa|Chetura|Genesi 41:45|Gli partorì Manasse ed Efraim.
Quante volte in tutto gli Israeliti girarono attorno a Gerico?|13|7|12|14|Giosuè 6:3-4|Una volta al giorno per sei giorni e sette volte il settimo giorno.
Presso quale sacerdote crebbe Samuele?|Eli|Sadoc|Abiatar|Eleazar|1 Samuele 2:11; 3:1|Da bambino serviva il Signore a Silo.
Quale malattia colpì il re Uzzia mentre voleva offrire l'incenso?|La lebbra|La cecità|La febbre|Una malattia ai piedi|2 Cronache 26:19|Solo i sacerdoti potevano bruciare l'incenso nel tempio.
A quale re Dio concesse altri quindici anni di vita?|Ezechia|Giosia|Asa|Giosafat|2 Re 20:6|Ezechia aveva pregato e pianto davanti al Signore.
Per quanti anni regnò Davide in tutto?|40|33|50|7|1 Re 2:11|Sette anni a Ebron e trentatré a Gerusalemme.`,
`Quale moglie prese Abraamo dopo la morte di Sara?|Chetura|Agar|Milca|Asenat|Genesi 25:1|Gli partorì sei figli, tra cui Madian.
Quale re di Basan aveva un letto di ferro?|Og|Sicon|Eglon|Balac|Deuteronomio 3:11|Il letto era lungo nove cubiti.
Quali due uomini sostennero le mani di Mosè durante la battaglia contro Amalec?|Aaronne e Cur|Giosuè e Caleb|Nadab e Abiu|Eldad e Medad|Esodo 17:12|Le sue mani rimasero ferme fino al tramonto.
Quali due uomini profetizzarono nell'accampamento senza essere andati alla tenda?|Eldad e Medad|Nadab e Abiu|Datan e Abiram|Ofni e Fineas|Numeri 11:26|Mosè si augurò che tutto il popolo fosse profeta.
Chi ricostruì Gerico, a prezzo della vita di due figli?|Chiel|Omri|Nabot|Semer|1 Re 16:34|Si compì la parola pronunciata da Giosuè.
Quale re di Moab fu ucciso da Eud?|Eglon|Balac|Mesa|Sicon|Giudici 3:17-21|Israele gli era stato sottomesso per diciotto anni.
Quale re di Giuda regnò cinquantacinque anni?|Manasse|Uzzia|Asa|Ioas|2 Re 21:1|Il suo fu il regno più lungo di Giuda.
Da chi Omri comprò il monte su cui costruì Samaria?|Da Semer|Da Nabot|Da Efron|Da Chiel|1 Re 16:24|Lo pagò due talenti d'argento.
Da chi Davide comprò l'aia su cui costruì un altare?|Da Arauna|Da Nabot|Da Efron|Da Semer|2 Samuele 24:24|Non volle offrire al Signore olocausti che non gli costassero nulla.
In casa di chi l'arca rimase tre mesi?|Obed-Edom|Abinadab|Barzillai|Ittai|2 Samuele 6:11|Il Signore benedisse lui e tutta la sua casa.`],[
`A chi è paragonato il Signore nel Salmo 23?|A un pastore|A un vasaio|A un guerriero|A un giudice|Salmo 23:1|È il salmo che parla di verdeggianti pascoli e acque calme.
Quanti amici vennero a consolare Giobbe all'inizio?|3|4|2|7|Giobbe 2:11|Erano Elifaz, Bildad e Zofar.
Quale profeta fu mandato nella casa di un vasaio?|Geremia|Isaia|Ezechiele|Amos|Geremia 18:1-4|Il vasaio rifaceva il vaso riuscito male.
Quale animale è proposto come esempio al pigro?|La formica|L'ape|La cicogna|Il ragno|Proverbi 6:6|D'estate si procura il cibo senza avere capi.
Quante volte al giorno pregava Daniele?|3|7|1|5|Daniele 6:10|Teneva le finestre aperte verso Gerusalemme.
Qual è il principio della saggezza secondo i Proverbi?|Il timore del Signore|L'esperienza|Lo studio|Il silenzio|Proverbi 9:10|È un tema che attraversa tutto il libro.
In quale città Giona doveva predicare?|Ninive|Babilonia|Tiro|Damasco|Giona 1:2|Era una grande città degli Assiri.
Quante persone vide il re nella fornace ardente?|4|3|5|2|Daniele 3:25|Ne erano state gettate tre: Sadrac, Mesac e Abed-Nego.
Quale profeta annunciò la nascita di Emmanuele?|Isaia|Michea|Geremia|Osea|Isaia 7:14; Matteo 1:22-23|Matteo spiega che il nome significa «Dio con noi».
Quale figlio di Davide è nominato nel primo versetto dei Proverbi?|Salomone|Absalom|Adonia|Natan|Proverbi 1:1|Il libro raccoglie anche parole di altri saggi.`,
`Quante pecore possedeva Giobbe prima della prova?|7.000|3.000|10.000|14.000|Giobbe 1:3|Alla fine ne ebbe quattordicimila.
Quale re fece costruire una statua d'oro alta sessanta cubiti?|Nabucodonosor|Dario|Baldassar|Ciro|Daniele 3:1|Tutti dovevano adorarla al suono degli strumenti.
Quale pianta fece ombra a Giona?|Un ricino|Un fico|Una vite|Un cedro|Giona 4:6|Un verme la fece seccare il giorno dopo.
Quale profeta camminò scalzo per tre anni, come segno contro l'Egitto?|Isaia|Geremia|Ezechiele|Michea|Isaia 20:2-3|Era un segno per l'Egitto e per l'Etiopia.
Quale nome babilonese fu dato a Daniele?|Baltazzar|Sadrac|Mesac|Abed-Nego|Daniele 1:7|Glielo diede il capo degli eunuchi.
Quante ali avevano i serafini visti da Isaia?|6|2|4|8|Isaia 6:2|Con due si coprivano la faccia, con due i piedi e con due volavano.
Quale profeta annunciò un re che viene in groppa a un asino?|Zaccaria|Malachia|Michea|Aggeo|Zaccaria 9:9|I Vangeli lo ricordano all'ingresso di Gesù a Gerusalemme.
Quale profeta annunciò che Elia sarebbe stato mandato prima del giorno del Signore?|Malachia|Zaccaria|Gioele|Sofonia|Malachia 4:5|Gesù collegò queste parole a Giovanni il battista.
Contro quale popolo profetizzò Abdia?|Edom|Moab|Ammon|I Filistei|Abdia 1|Gli Edomiti discendevano da Esaù.
Quale profeta nascose una cintura di lino nella fessura di una roccia?|Geremia|Ezechiele|Isaia|Osea|Geremia 13:1-7|Quando la riprese, era marcita e non serviva più a nulla.`,
`Per quanti giorni Ezechiele restò sdraiato sul lato sinistro?|390|40|430|70|Ezechiele 4:4-5|Ogni giorno rappresentava un anno.
Quale re d'Assiria è nominato in Isaia 20?|Sargon|Sennacherib|Tiglat-Pileser|Salmaneser|Isaia 20:1|Mandò il suo generale contro Asdod.
Quale profeta aveva un Ezechia tra i suoi antenati?|Sofonia|Naum|Abacuc|Gioele|Sofonia 1:1|Profetizzò al tempo di Giosia.
Come si chiamava il padre del profeta Gioele?|Petuel|Buzi|Beeri|Berechia|Gioele 1:1|È quasi tutto ciò che sappiamo della sua famiglia.
Di quale località era il profeta Michea?|Moreset|Tecoa|Anatot|Elcos|Michea 1:1|Profetizzò su Samaria e su Gerusalemme.
Quale sacerdote fece mettere Geremia nei ceppi?|Pascur|Amasia|Anania|Sofonia|Geremia 20:1-2|Geremia gli annunciò che il Signore gli dava un altro nome.
Quale sacerdote di Betel ordinò ad Amos di andarsene?|Amasia|Pascur|Chilchia|Abiatar|Amos 7:10-13|Amos rispose che era stato il Signore a mandarlo.
Quanti sicli d'argento pagò Geremia per il campo di Anatot?|17|30|20|50|Geremia 32:9|L'acquisto era un segno di speranza durante l'assedio.
Quale famiglia rifiutò di bere vino per ubbidire a un antenato?|I Recabiti|I Gabaoniti|I figli di Core|I Leviti|Geremia 35:5-6|Dio li indicò come esempio di ubbidienza.
Quale governatore, lasciato dai Babilonesi, fu ucciso da Ismaele?|Ghedalia|Zorobabele|Baruc|Sedechia|Geremia 41:2|Aveva protetto Geremia dopo la caduta di Gerusalemme.`],[
`Quali personaggi apparvero accanto a Gesù trasfigurato?|Mosè ed Elia|Abraamo e Davide|Isaia e Geremia|Elia ed Eliseo|Matteo 17:3|Pietro propose di fare tre tende.
In quale villaggio Gesù cambiò l'acqua in vino?|Cana|Nazaret|Betania|Emmaus|Giovanni 2:1-11|Fu il primo dei suoi segni.
Dove Pietro doveva trovare la moneta per la tassa del tempio?|Nella bocca di un pesce|In un campo|In una giara|Sotto una pietra|Matteo 17:27|Bastava per Gesù e per Pietro.
Quale re cercò di uccidere il bambino Gesù?|Erode|Augusto|Archelao|Agrippa|Matteo 2:13-16|Un angelo avvertì Giuseppe in sogno.
Quale discepolo camminò sull'acqua verso Gesù?|Pietro|Giovanni|Andrea|Tommaso|Matteo 14:29|Quando ebbe paura del vento cominciò ad affondare.
Con quanti pani e pesci Gesù sfamò cinquemila uomini?|5 pani e 2 pesci|7 pani e 2 pesci|2 pani e 5 pesci|12 pani e 3 pesci|Matteo 14:17|Avanzarono dodici ceste piene.
Quale sorella di Marta ascoltava seduta ai piedi di Gesù?|Maria|Salome|Giovanna|Susanna|Luca 10:39|Gesù disse che aveva scelto la parte buona.
A chi affidò Gesù sua madre dalla croce?|Al discepolo che amava|A Pietro|A Giuseppe d'Arimatea|A Maria Maddalena|Giovanni 19:26-27|Da quel momento la prese in casa sua.
A chi apparve per prima Gesù risorto, secondo Marco?|Maria Maddalena|Marta|Salome|Giovanna|Marco 16:9|Andò ad annunciarlo a quelli che erano stati con lui.
In quale città fu allevato Gesù?|Nazaret|Betlemme|Gerico|Gerusalemme|Luca 4:16|Nella sinagoga lesse un passo di Isaia.`,
`Chi disse, davanti alla croce, che Gesù era veramente Figlio di Dio?|Il centurione|Pilato|Un sommo sacerdote|Giuseppe d'Arimatea|Matteo 27:54|Aveva visto il terremoto e le cose avvenute.
A quanti giorni Gesù fu circonciso e ricevette il nome?|8|7|40|12|Luca 2:21|Il nome era stato indicato dall'angelo prima del concepimento.
Quanti anni aveva Gesù quando rimase nel tempio con i maestri?|12|10|13|15|Luca 2:42-46|I genitori lo ritrovarono dopo tre giorni.
Quanti discepoli mandò Gesù a due a due, oltre ai dodici?|70|40|24|120|Luca 10:1|Tornarono pieni di gioia.
Da quanti anni era malata la donna che toccò la veste di Gesù?|12|18|38|7|Luca 8:43-44|Gesù le disse che la sua fede l'aveva salvata.
Presso il pozzo di quale patriarca Gesù parlò con la Samaritana?|Giacobbe|Abraamo|Isacco|Giuseppe|Giovanni 4:6-7|Gesù le parlò dell'acqua che dà vita eterna.
In quante lingue era scritta l'iscrizione sulla croce?|3|2|1|4|Giovanni 19:20|Ebraico, latino e greco.
Quale discepolo chiese a Gesù: «Mostraci il Padre»?|Filippo|Tommaso|Andrea|Pietro|Giovanni 14:8|Gesù rispose che chi ha visto lui ha visto il Padre.
Quanti denari valeva, secondo Giuda, il profumo versato a Betania?|300|30|200|500|Giovanni 12:4-5|Era quasi il salario di un anno.
Quanti porci si gettarono nel mare quando Gesù liberò l'indemoniato?|Circa 2.000|Circa 500|Circa 300|Circa 5.000|Marco 5:13|L'uomo liberato raccontò tutto nella Decapoli.`,
`Come si chiamava il padre di Levi, l'esattore chiamato da Gesù?|Alfeo|Zebedeo|Cleopa|Timeo|Marco 2:14|Matteo racconta lo stesso episodio con il nome Matteo.
Quali parole disse Gesù alla figlia di Iairo?|Talità cum|Effatà|Maranatà|Abbà|Marco 5:41|Significano: «Ragazza, ti dico: àlzati!».
Quale parola disse Gesù guarendo un sordo che parlava a stento?|Effatà|Talità cum|Raca|Osanna|Marco 7:34|Significa: «Apriti!».
In quale città viveva la vedova da cui fu mandato Elia, ricordata da Gesù?|Sarepta|Nain|Tiro|Sunem|Luca 4:26|Era una straniera, nel territorio di Sidone.
Come si chiamavano i figli di Simone di Cirene?|Alessandro e Rufo|Giacomo e Giovanni|Giuseppe e Giuda|Crispo e Gaio|Marco 15:21|Il loro padre fu costretto a portare la croce.
Quale sommo sacerdote nomina Gesù parlando di Davide e dei pani di presentazione?|Abiatar|Eli|Sadoc|Caiafa|Marco 2:26|Gesù rispondeva ai farisei sul sabato.
Quanti stadi distava Emmaus da Gerusalemme?|60|15|25|100|Luca 24:13|Sono circa undici chilometri.
Quanti stadi distava Betania da Gerusalemme?|Circa 15|Circa 60|Circa 30|Circa 5|Giovanni 11:18|Molti Giudei erano andati a consolare Marta e Maria.
Presso quale città della Samaria si trovava il pozzo di Giacobbe?|Sicar|Siloe|Sarepta|Silo|Giovanni 4:5-6|Molti Samaritani di quella città credettero.
In quale luogo battezzava Giovanni, perché c'era molta acqua?|Enon|Cana|Siloe|Betfage|Giovanni 3:23|Si trovava vicino a Salim.`],[
`Quali coniugi mentirono sul prezzo di un terreno?|Anania e Saffira|Aquila e Priscilla|Felice e Drusilla|Filemone e Apfia|Atti 5:1-10|Pietro disse che avevano mentito a Dio.
Quale apostolo fu svegliato in prigione da un angelo?|Pietro|Giacomo|Andrea|Tommaso|Atti 12:7|Le catene gli caddero dalle mani.
Verso quale città andava Saulo quando Gesù gli apparve?|Damasco|Antiochia|Tarso|Efeso|Atti 9:3-5|Voleva arrestare i seguaci di Gesù.
Quanti uomini furono scelti per servire alle mense?|7|12|3|10|Atti 6:3|Tra loro c'erano Stefano e Filippo.
Che cosa si posò sui discepoli il giorno della Pentecoste?|Lingue come di fuoco|Una colomba|Una nuvola|Della cenere|Atti 2:3|Tutti furono riempiti di Spirito Santo.
Per quanti giorni Gesù risorto si fece vedere dagli apostoli?|40|50|3|12|Atti 1:3|Parlava loro delle cose del regno di Dio.
Secondo Paolo, qual è la più grande tra fede, speranza e amore?|L'amore|La fede|La speranza|Nessuna delle tre|1 Corinzi 13:13|È la conclusione del capitolo sull'amore.
A chi si appellò Paolo durante il processo?|A Cesare|Ad Agrippa|A Felice|A Erode|Atti 25:11|Per questo fu mandato a Roma.
Quante persone si aggiunsero ai credenti il giorno della Pentecoste?|Circa 3.000|Circa 5.000|Circa 120|Circa 500|Atti 2:41|Accettarono la parola e furono battezzate.
Quale animale si attaccò alla mano di Paolo a Malta?|Una vipera|Uno scorpione|Un ragno|Un cane|Atti 28:3|Paolo la scosse nel fuoco e non ne ebbe alcun male.`,
`In quale città Paolo e Barnaba furono scambiati per dèi?|Listra|Iconio|Tessalonica|Berea|Atti 14:8-12|Paolo aveva guarito un uomo paralizzato ai piedi.
Come si chiamava la madre di Giovanni, detto Marco?|Maria|Loide|Eunice|Rode|Atti 12:12|Nella sua casa molti erano riuniti in preghiera.
In quale città si esaminavano ogni giorno le Scritture per verificare il messaggio di Paolo?|Berea|Tessalonica|Corinto|Atene|Atti 17:10-11|Molti di loro credettero.
Da quale regione veniva l'uomo che Paolo vide in visione?|Macedonia|Bitinia|Galazia|Acaia|Atti 16:9|Lo pregava di passare in quella regione e soccorrerli.
Chi offrì denaro agli apostoli per avere il potere di dare lo Spirito Santo?|Simone|Elima|Demetrio|Alessandro|Atti 8:18-19|Pietro lo invitò a ravvedersi.
Per quanti anni Paolo abitò a Roma in una casa presa in affitto?|2|3|1|5|Atti 28:30|Predicava il regno di Dio senza impedimento.
Su quale isola Paolo lasciò Tito per ordinare le chiese?|Creta|Cipro|Malta|Patmos|Tito 1:5|Doveva costituire anziani in ogni città.
A chi si oppose Paolo ad Antiochia, faccia a faccia?|A Cefa|A Giacomo|A Giovanni|A Tito|Galati 2:11|Aveva smesso di mangiare con gli stranieri per timore di alcuni.
Quanti anziani siedono attorno al trono nell'Apocalisse?|24|12|7|70|Apocalisse 4:4|Sono vestiti di bianco e portano corone d'oro.
Quale chiesa dell'Apocalisse aveva abbandonato il suo primo amore?|Efeso|Smirne|Sardi|Pergamo|Apocalisse 2:1-4|Gesù la invita a ricordarsi da dove è caduta.`,
`Quale centurione accompagnò Paolo nel viaggio verso Roma?|Giulio|Cornelio|Claudio Lisia|Publio|Atti 27:1|A Sidone trattò Paolo con umanità.
Come si chiamava il vento impetuoso che investì la nave di Paolo?|Euroaquilone|Austro|Scirocco|Libeccio|Atti 27:14|Soffiò dalla parte dell'isola di Creta.
Chi era l'uomo principale dell'isola di Malta?|Publio|Giulio|Gaio|Sergio Paolo|Atti 28:7|Paolo pregò per suo padre, che fu guarito.
Quale tribuno fece condurre Paolo a Cesarea di notte?|Claudio Lisia|Giulio|Cornelio|Publio|Atti 23:23-26|Scrisse anche una lettera al governatore Felice.
Come si chiamava la moglie del governatore Felice?|Drusilla|Berenice|Priscilla|Damaris|Atti 24:24|Ascoltò Paolo insieme al marito.
Quanti erano i figli di Sceva, che facevano esorcismi?|7|3|12|5|Atti 19:14|Lo spirito maligno rispose di non conoscerli.
Nella scuola di chi insegnò Paolo a Efeso?|Di Tiranno|Di Gamaliele|Di Demetrio|Di Apollo|Atti 19:9|Vi parlò ogni giorno per due anni.
Quale proconsole dell'Acaia non volle giudicare Paolo?|Gallione|Sergio Paolo|Felice|Festo|Atti 18:12-16|Disse che era una questione interna alla legge dei Giudei.
Chi ospitò Paolo e Sila a Tessalonica?|Giasone|Crispo|Gaio|Aristarco|Atti 17:5-7|Fu trascinato davanti ai magistrati della città.
Quale ramaio fece molto male a Paolo?|Alessandro|Demetrio|Imeneo|Dema|2 Timoteo 4:14|Paolo avvertì Timoteo di guardarsi da lui.`],[
`Chi era il fratello gemello di Giacobbe?|Esaù|Labano|Ismaele|Lot|Genesi 25:25-26|Era un cacciatore esperto.
Quale donna pregò a Silo per avere un figlio?|Anna|Peninna|Naomi|Sara|1 Samuele 1:10-11|Il sacerdote Eli credette che fosse ubriaca.
Quale regina chiese al re di salvare il popolo ebraico?|Ester|Vasti|Atalia|Izebel|Ester 7:3-4|Smascherò il piano di Aman durante un banchetto.
Chi era la sorella di Aaronne?|Maria|Debora|Sefora|Lea|Esodo 15:20|Guidò le donne con il timpano dopo il passaggio del mare.
Chi era la madre di Giovanni il battista?|Elisabetta|Anna|Salome|Susanna|Luca 1:57-60|Era parente di Maria.
Chi condusse Simon Pietro da Gesù?|Andrea|Filippo|Giacomo|Natanaele|Giovanni 1:40-42|Gli disse di aver trovato il Messia.
Chi camminò con Dio e poi scomparve, perché Dio lo prese?|Enoc|Noè|Set|Lamec|Genesi 5:24|Era il padre di Metusela.
Quale profeta rimproverò Davide raccontandogli la storia di un'agnellina?|Natan|Gad|Samuele|Elia|2 Samuele 12:1-7|Davide riconobbe di aver peccato contro il Signore.
Chi prese il mantello di Elia e continuò la sua opera?|Eliseo|Gheazi|Abdia|Micaia|2 Re 2:13-15|Con quel mantello percosse le acque del Giordano.
Quale fratello uccise Abele?|Caino|Set|Lamec|Enoc|Genesi 4:8|Dio non aveva guardato con favore la sua offerta.`,
`Come si chiamava la moglie che Mosè prese in Madian?|Sefora|Chetura|Ada|Asenat|Esodo 2:21|Era figlia del sacerdote di Madian.
Come si chiamava il padre di Davide?|Isai|Obed|Chis|Boaz|1 Samuele 17:12|Aveva otto figli.
Come si chiamava il padre di Saul?|Chis|Ner|Isai|Elcana|1 Samuele 9:1-3|Mandò Saul a cercare le sue asine smarrite.
Quale moglie di Elcana umiliava Anna?|Peninna|Orpa|Milca|Abigail|1 Samuele 1:2-6|Peninna aveva figli, Anna invece non ne aveva.
Chi era il marito di Naomi?|Elimelec|Boaz|Malon|Chilion|Rut 1:2|Morì nelle campagne di Moab.
Quale nuora di Naomi tornò dal suo popolo?|Orpa|Rut|Milca|Lea|Rut 1:14-15|Rut, invece, non si staccò da lei.
Quale sovrintendente di Acab nascose cento profeti?|Abdia|Naaman|Gheazi|Nabot|1 Re 18:3-4|Li nutrì con pane e acqua in due spelonche.
Come si chiamava il padre di Sansone?|Manoà|Lappidot|Elcana|Gefunne|Giudici 13:2, 24|Un angelo aveva annunciato la nascita del bambino.
Quale ufficiale del faraone comprò Giuseppe?|Potifar|Labano|Efron|Abimelec|Genesi 39:1|Gli affidò tutta la sua casa.
Chi era il padre di Caleb?|Gefunne|Nun|Cur|Core|Numeri 13:6|Caleb rappresentava la tribù di Giuda tra gli esploratori.`,
`Chi era il padre di Lot?|Aran|Naor|Tera|Betuel|Genesi 11:27|Morì in Ur, prima di suo padre Tera.
Quale figlio di Giuda e Tamar fu antenato di Davide?|Perez|Zerac|Sela|Onan|Genesi 38:29; Rut 4:18-22|Alla nascita si fece strada davanti al gemello.
Quale figlio di Davide cercò di farsi re prima di Salomone?|Adonia|Amnon|Absalom|Chileab|1 Re 1:5|Natan e Bat-Sceba avvertirono il vecchio re.
Quale uomo di Gat rimase fedele a Davide durante la fuga?|Ittai|Cusai|Uria|Achis|2 Samuele 15:19-21|Comandò poi un terzo dell'esercito.
Quale figlia di Caleb chiese al padre delle sorgenti d'acqua?|Acsa|Tirsa|Abigail|Noa|Giosuè 15:16-19|Era stata data in moglie a Otniel.
Quale valoroso di Davide uccise un leone in una fossa, in un giorno di neve?|Benaia|Abisai|Eleazar|Asael|2 Samuele 23:20|Divenne poi capo dell'esercito di Salomone.
Quale ribelle fu consegnato a Ioab dalla città di Abel?|Seba|Simei|Aitofel|Amasa|2 Samuele 20:21-22|Una donna saggia salvò così la città.
Come si chiamava la moglie di Aman?|Zeres|Vasti|Ester|Milca|Ester 5:14|Suggerì di preparare una forca per Mardocheo.
Quale segretario lesse al re Giosia il libro ritrovato?|Safan|Chilchia|Baruc|Sebna|2 Re 22:10|Il re si stracciò le vesti.
Quale re d'Israele fu ucciso da Zimri mentre era ubriaco?|Ela|Baasa|Nadab|Omri|1 Re 16:8-10|Zimri comandava la metà dei suoi carri.`],[
`In quale paese si rifugiò la famiglia di Gesù?|Egitto|Siria|Moab|Fenicia|Matteo 2:13-14|Vi rimase fino alla morte di Erode.
Su quale monte Dio diede la legge a Mosè?|Sinai|Nebo|Carmelo|Sion|Esodo 19:20|Il monte era coperto di fumo.
Quanti libri ha l'Antico Testamento?|39|27|46|36|Da Genesi a Malachia|Con i ventisette del Nuovo formano i sessantasei libri della Bibbia.
Quante pietre scelse Davide dal torrente per affrontare Goliat?|5|1|3|7|1 Samuele 17:40|Gliene bastò una.
In quale mare furono travolti i carri del faraone?|Il mar Rosso|Il mar Morto|Il mare di Galilea|Il mar Mediterraneo|Esodo 15:4|Mosè e gli Israeliti cantarono un cantico al Signore.
Che cosa portò la colomba a Noè nel becco?|Una foglia d'olivo|Un ramo di palma|Una spiga|Un fico|Genesi 8:11|Noè capì che le acque erano diminuite.
Quale città fu distrutta insieme a Sodoma?|Gomorra|Gerico|Ninive|Tiro|Genesi 19:24|Lot si rifugiò a Soar.
Quale strumento suonava Davide per calmare Saul?|La cetra|Il flauto|La tromba|I cembali|1 Samuele 16:23|Allora Saul si sentiva sollevato.
Di che cosa era fatto il vestito di Giovanni il battista?|Pelo di cammello|Lana di pecora|Lino|Pelle di leone|Matteo 3:4|Portava anche una cintura di cuoio.
In quale luogo fu crocifisso Gesù?|Golgota|Getsemani|Betania|Siloe|Giovanni 19:17-18|Il nome significa «luogo del teschio».`,
`Quanti cubiti era lungo il tempio di Salomone?|60|30|100|20|1 Re 6:2|Era largo venti cubiti e alto trenta.
Di quale città filistea Sansone portò via le porte?|Gaza|Asdod|Gat|Ecron|Giudici 16:1-3|Le portò fino in cima a un monte.
In quale località Saul consultò una donna che evocava gli spiriti?|En-Dor|Nob|Rama|Mispa|1 Samuele 28:7|Vi andò di notte, travestito.
Quante lampade aveva il candelabro del tabernacolo?|7|12|6|3|Esodo 25:37|Era fatto d'oro puro.
Quante pietre preziose c'erano sul pettorale del sommo sacerdote?|12|10|7|4|Esodo 28:21|Ognuna portava il nome di una tribù.
Su quale monte morirono Saul e i suoi figli?|Ghilboa|Tabor|Carmelo|Ebal|1 Samuele 31:8|I Filistei li trovarono il giorno dopo la battaglia.
Quante pietre furono prese dal Giordano come ricordo?|12|7|10|40|Giosuè 4:3|Una per ogni tribù d'Israele.
Di quale città era Goliat?|Gat|Gaza|Ecron|Asdod|1 Samuele 17:4|Era una delle cinque città dei Filistei.
In quale paese viveva Giobbe?|Uz|Ur|Edom|Madian|Giobbe 1:1|Era un uomo integro e retto.
In quale città Davide regnò prima di conquistare Gerusalemme?|Ebron|Betlemme|Gabaon|Rama|2 Samuele 5:5|Vi regnò sette anni e sei mesi su Giuda.`,
`Quanti cubiti misurava da un orlo all'altro il mare di metallo fuso di Salomone?|10|5|20|30|1 Re 7:23|Poggiava su dodici buoi.
In quale paese Abraamo doveva offrire Isacco?|Moria|Edom|Madian|Galaad|Genesi 22:2|Dio provvide un montone al posto del ragazzo.
Come furono chiamate le acque presso cui Mosè colpì la roccia due volte?|Meriba|Mara|Elim|Siloe|Numeri 20:11-13|Mosè e Aaronne non entrarono nel paese promesso.
In quale luogo l'acqua era amara e fu resa dolce con un legno?|Mara|Elim|Refidim|Cades|Esodo 15:23-25|Poco dopo il popolo si accampò a Elim.
Quante erano le città di rifugio?|6|3|12|7|Numeri 35:6|Proteggevano chi aveva ucciso qualcuno involontariamente.
In quale città, oltre a Betel, Geroboamo mise un vitello d'oro?|Dan|Samaria|Silo|Sichem|1 Re 12:28-29|Voleva evitare che il popolo andasse a Gerusalemme.
Quante città ricevettero in tutto i Leviti?|48|12|24|40|Numeri 35:7|Sei di queste erano città di rifugio.
In quale città Paolo salutò gli anziani di Efeso?|Mileto|Troas|Asso|Cencrea|Atti 20:17|Piansero perché non avrebbero più visto la sua faccia.
Su quale valle si fermò la luna al tempo di Giosuè?|Aialon|Acor|Escol|Siddim|Giosuè 10:12|Il sole, invece, si fermò su Gabaon.
In quale valle gli esploratori tagliarono un grappolo d'uva enorme?|Escol|Acor|Aialon|Siddim|Numeri 13:23|Lo portarono in due con una stanga.`]];

const CHI_2 = [
`Sansone|Gedeone|Iefte|Samgar|Giudici 13–16|Mio padre si chiamava Manoà|Proposi un enigma durante le mie nozze|Trovai del miele nella carcassa di un leone|Uccisi mille uomini con una mascella d'asino|Persi la forza quando mi tagliarono i capelli
Noè|Enoc|Abraamo|Set|Genesi 5–9|Mio padre si chiamava Lamec|Piantai una vigna|Dio stabilì con me un patto|Mandai fuori un corvo e una colomba|Costruii un'arca
Giosia|Ezechia|Ioas|Manasse|2 Re 22–23|Mio padre si chiamava Amon|Diventai re a otto anni|Fui ucciso a Meghiddo|Feci celebrare una grande Pasqua|Durante il mio regno fu ritrovato il libro della legge
Debora|Iael|Culda|Maria|Giudici 4–5|Sedevo sotto una palma|Mio marito si chiamava Lappidot|Mandai a chiamare Barac|Cantai la vittoria su Sisera|Fui profetessa e giudice d'Israele
Otniel|Eud|Samgar|Barac|Giudici 1:12-13; 3:7-11|Mio padre si chiamava Chenaz|Conquistai Chiriat-Sefer|Sposai Acsa, figlia di Caleb|Sotto di me il paese ebbe pace per quarant'anni|Fui il primo giudice d'Israele
Geroboamo|Roboamo|Omri|Baasa|1 Re 11–14|Mio padre si chiamava Nebat|Mi rifugiai in Egitto presso il re Sisac|Un profeta strappò un mantello in dodici pezzi davanti a me|La mia mano si seccò presso un altare|Feci due vitelli d'oro`,
`Daniele|Ezechiele|Geremia|Mardocheo|Daniele 1–6|Chiesi di mangiare legumi e bere acqua|Avevo tre amici coraggiosi|Spiegai a un re il suo sogno|Pregavo con le finestre aperte verso Gerusalemme|Passai una notte tra i leoni
Geremia|Isaia|Ezechiele|Baruc|Geremia 1–38|Venivo da Anatot|Dissi di essere troppo giovane per parlare|Il Signore mi ordinò di non sposarmi|Comprai un campo durante un assedio|Fui calato in una cisterna piena di fango
Isaia|Geremia|Amos|Michea|Isaia 1–38|Mio padre si chiamava Amots|Andai incontro al re Acaz con mio figlio|Feci mettere un impiastro di fichi sull'ulcera di un re|Vidi il Signore seduto su un trono alto|Risposi: «Eccomi, manda me!»
Amos|Osea|Gioele|Abdia|Amos 1–9|Parlai due anni prima del terremoto|Venivo da Tecoa|Vidi un paniere di frutti maturi|Mi ordinarono di lasciare Betel|Ero un mandriano e coltivavo sicomori
Elifaz|Bildad|Zofar|Eliu|Giobbe 2–42|Venivo da Teman|Raccontai una visione notturna che mi fece rabbrividire|Rimasi seduto in silenzio sette giorni e sette notti|Fui il primo degli amici a rispondere|Dio mi ordinò di offrire un sacrificio, mentre Giobbe pregava per noi
Abacuc|Naum|Sofonia|Aggeo|Abacuc 1–3|Chiesi al Signore fino a quando avrei gridato|Mi misi al mio posto di guardia|Seppi che stavano per arrivare i Caldei|Ricevetti l'ordine di scrivere una visione su tavole|Dissi che mi sarei rallegrato anche senza frutti nelle vigne`,
`Pietro|Andrea|Giovanni|Giacomo|Giovanni 1:42-44; Matteo 8:14; 14:29; 26:69-75|Ero di Betsaida|Mia suocera fu guarita dalla febbre|Mio fratello mi condusse da Gesù|Camminai sull'acqua|Un gallo mi fece piangere
Giovanni il battista|Elia|Giacomo|Filippo|Luca 1; Matteo 3; 14:1-12|I miei genitori erano anziani|Mi nutrivo di cavallette e miele selvatico|Dissi a un re che la sua unione non era lecita|Fui decapitato in prigione|Battezzai Gesù nel Giordano
Maria Maddalena|Marta|Salome|Giovanna|Luca 8:2-3; Giovanni 19:25; 20:1-18|Sette demòni erano usciti da me|Seguivo Gesù con altre donne|Ero presso la croce|Piangevo vicino al sepolcro|Scambiai Gesù per l'ortolano
Pilato|Erode|Caiafa|Festo|Matteo 27; Luca 23; Giovanni 18–19|Quel giorno diventai amico di un altro governante|Mia moglie mi parlò di un sogno|Chiesi che cosa fosse la verità|Feci mettere un'iscrizione in tre lingue|Mi lavai le mani davanti alla folla
Giuseppe d'Arimatea|Nicodemo|Simone di Cirene|Cleopa|Matteo 27:57-60; Luca 23:50-53; Giovanni 19:38|Ero membro del consiglio|Non avevo approvato la decisione degli altri|Aspettavo il regno di Dio|Ero discepolo in segreto|Misi il corpo di Gesù nella mia tomba nuova
Iairo|Nicodemo|Alfeo|Malco|Marco 5:22-43|Ero uno dei capi della sinagoga|Mi gettai ai piedi di Gesù|Mentre andavamo, una donna toccò la sua veste|Mi dissero di non disturbare più il Maestro|Mia figlia di dodici anni tornò in vita`,
`Paolo|Pietro|Barnaba|Sila|Filippesi 3:5; Atti 9; 22|Ero della tribù di Beniamino|Fui educato ai piedi di Gamaliele|Ero cittadino romano|Fui calato dalle mura in una cesta|Una luce mi fermò sulla via di Damasco
Lidia|Febe|Priscilla|Tabita|Atti 16:13-15, 40|Venivo da Tiatiri|Temevo già Dio|Ascoltai Paolo vicino a un fiume|Aprii la mia casa a Paolo e ai suoi compagni|Commerciavo in porpora
Barnaba|Sila|Tito|Marco|Atti 4:36-37; 9:27; 13–15|Ero un levita, nato a Cipro|Vendetti un campo per aiutare la chiesa|Presentai Saulo agli apostoli|Mi separai da Paolo a causa di Marco|Partii con Paolo per il primo viaggio missionario
Priscilla|Lidia|Febe|Damaris|Atti 18; Romani 16:3-4|Lasciai Roma per un ordine di Claudio|Fabbricavo tende|Paolo abitò in casa mia a Corinto|Spiegai meglio ad Apollo la via di Dio|Mio marito si chiamava Aquila
Cornelio|Giulio|Claudio Lisia|Sergio Paolo|Atti 10|Appartenevo alla coorte Italica|Facevo molte elemosine|Un angelo mi parlò mentre pregavo|Mandai a chiamare un uomo a Ioppe|Pietro entrò in casa mia a Cesarea
Tito|Timoteo|Tichico|Epafra|Galati 2:1-3; 2 Corinzi 7:6; 8:6; Tito 1:5|Ero greco|Non fui costretto a farmi circoncidere|Consolai Paolo con il mio arrivo|Mi occupai dell'offerta dei Corinzi|Paolo mi lasciò a Creta`,
`Ester|Vasti|Rut|Abigail|Ester 2–8|Il mio altro nome era Adassa|Ero orfana di padre e di madre|Mi allevò un mio parente|Feci digiunare il popolo per tre giorni|Diventai regina al posto di Vasti
Samuele|Eli|Natan|Davide|1 Samuele 1–16|Mia madre mi portava ogni anno una piccola tunica|Sentii chiamare il mio nome di notte|Rimproverai un re per il bottino di guerra|Servivo il Signore a Silo|Unsi Saul e Davide
Giacobbe|Esaù|Isacco|Labano|Genesi 25–35|Nacqui tenendo il calcagno di mio fratello|Servii quattordici anni per due mogli|Sognai una scala|Lottai fino all'alba e rimasi zoppo|Ebbi dodici figli
Eliseo|Elia|Gheazi|Micaia|1 Re 19:19-21; 2 Re 2–6|Aravo con dodici paia di buoi|Feci galleggiare una scure|Aiutai una vedova con dell'olio|Mandai Naaman a lavarsi nel Giordano|Raccolsi il mantello di Elia
Mardocheo|Aman|Neemia|Zorobabele|Ester 2–10|Ero della tribù di Beniamino|Scoprii una congiura contro il re|Stavo seduto alla porta del re|Fui condotto a cavallo per la città con vesti reali|Rifiutai di inchinarmi davanti ad Aman
Ioab|Abner|Amasa|Benaia|2 Samuele 2–20; 1 Re 2:28-34|Mia madre si chiamava Seruia|Abisai e Asael erano miei fratelli|Uria mi portò una lettera del re|Mi aggrappai ai corni dell'altare|Fui capo dell'esercito di Davide`,
`Gerico|Ai|Ebron|Betel|Deuteronomio 34:3; Giosuè 2; 6; 2 Re 2:18-22; Luca 19:1|Sono chiamata città delle palme|Eliseo risanò le mie acque|Zaccheo viveva qui|Raab nascose qui due spie|Le mie mura crollarono al suono delle trombe
Il mare di Galilea|Il mar Morto|Il mar Rosso|Il Giordano|Luca 5:1; Giovanni 6:1; 21:1-11; Matteo 4:18; 8:24-26; 14:25|Mi chiamano anche lago di Gennesaret|Ho anche il nome di Tiberiade|Qui gettavano le reti Simone e Andrea|Una mia tempesta si calmò con una parola|Gesù camminò su di me
Damasco|Antiochia|Tiro|Tarso|Isaia 7:8; 2 Re 5:12; Atti 9|Sono la capitale della Siria|Abana e Parpar sono i miei fiumi|Nelle mie mura passò un uomo in una cesta|Anania viveva qui|Qui Saulo riacquistò la vista
Il tempio di Salomone|Il tabernacolo|La torre di Babele|Il palazzo di Assuero|1 Re 5–8; 2 Re 25:9|Fui costruito in sette anni|Durante i lavori non si udì rumore di martello|Fui rivestito di legno di cedro|Avevo due colonne di bronzo davanti al portico|I Babilonesi mi incendiarono
La manna|La rugiada|La mirra|La farina|Esodo 16; Ebrei 9:4|Ero bianca e simile al seme di coriandolo|Avevo il gusto di schiacciata fatta col miele|Marcivo se mi conservavano fino al mattino|Fui conservata in un vaso d'oro|Cadevo nel deserto, ma non di sabato
Antiochia di Siria|Efeso|Corinto|Filippi|Atti 11:19-30; 13:1-3|Barnaba fu mandato a visitare la mia chiesa|Agabo venne qui ad annunciare una carestia|Mandai aiuti ai fratelli della Giudea|Da me partirono in missione Barnaba e Saulo|Qui i discepoli furono chiamati cristiani per la prima volta`];

const ORDINE_2 = [
`${T}|Genesi 4–8|Caino uccide Abele|Enoc è preso da Dio|Noè costruisce l'arca|La colomba torna con una foglia d'olivo
${T}|Esodo 14–40|Il passaggio del mare|La prima manna|Il vitello d'oro|Il tabernacolo è completato
${T}|Numeri 13–21|Gli esploratori in Canaan|La rivolta di Core|La morte di Aaronne|Il serpente di bronzo
${T}|Esdra 1 – Neemia 8|Ciro permette il ritorno|Il tempio è ricostruito|Le mura sono completate|Esdra legge la legge al popolo
I re d'Israele, dal primo all'ultimo|1 Re 12 – 2 Re 9|Geroboamo|Omri|Acab|Ieu
${T}|2 Re 17–25|La caduta di Samaria|Sennacherib minaccia Gerusalemme|Il ritrovamento del libro della legge|L'incendio del tempio`,
`I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Giobbe|Salmi|Proverbi|Ecclesiaste
La visione delle ossa secche, dall'inizio alla fine|Ezechiele 37:7-10|Le ossa si accostano|Ricevono muscoli e carne|Si coprono di pelle|Lo spirito entra e rivivono
I profeti, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Gioele|Amos|Giona|Naum
Le bestie viste da Daniele, dalla prima all'ultima|Daniele 7:4-7|Simile a un leone|Simile a un orso|Simile a un leopardo|Con denti di ferro
I re nominati nel libro di Daniele, dal primo all'ultimo|Daniele 1–10|Nabucodonosor|Baldassar|Dario|Ciro
La vita di Geremia, dal primo all'ultimo avvenimento|Geremia 1; 36; 38–39|Riceve la chiamata|Il re brucia il suo rotolo|È calato nella cisterna|Gerusalemme è conquistata`,
`${T}|Matteo 2|I magi adorano il bambino|La famiglia fugge in Egitto|Erode muore|La famiglia va ad abitare a Nazaret
La parabola del buon Samaritano, dall'inizio alla fine|Luca 10:30-34|Un uomo è assalito dai briganti|Passa un sacerdote|Passa un Levita|Un Samaritano si ferma
${T}|Luca 24|Le donne vanno al sepolcro|Due discepoli vanno a Emmaus|Gesù appare agli undici|Gesù è portato in cielo
Dove cade il seme, nell'ordine della parabola|Matteo 13:4-8|Lungo la strada|In luoghi rocciosi|Tra le spine|Nella buona terra
Gli antenati di Gesù in Matteo, dal più antico|Matteo 1:2-16|Giuda|Boaz|Ezechia|Zorobabele
I beati, nell'ordine in cui Gesù li nomina|Matteo 5:3-9|I poveri in spirito|I mansueti|I misericordiosi|Quelli che si adoperano per la pace`,
`${T}|Atti 1–5|Mattia è scelto|Scende lo Spirito Santo|Pietro guarisce uno zoppo|Anania e Saffira mentono
I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Atti|Romani|Ebrei|Apocalisse
La conversione di Saulo, dall'inizio alla fine|Atti 9:3-25|Una luce sfolgora attorno a lui|Resta tre giorni senza vedere|Anania gli impone le mani|Fugge in una cesta
Le lettere, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Galati|Colossesi|Tito|Giacomo
Le tappe del primo viaggio di Paolo, nell'ordine|Atti 13–14|Cipro|Antiochia di Pisidia|Iconio|Listra
I cavalli dell'Apocalisse, dal primo all'ultimo|Apocalisse 6:2-8|Bianco|Rosso|Nero|Giallastro`,
`La storia di Ester, dall'inizio alla fine|Ester 2–7|Ester diventa regina|Aman ottiene un decreto contro i Giudei|Ester invita il re a un banchetto|Aman è appeso alla forca
La vita di Sansone, dal primo all'ultimo avvenimento|Giudici 14–16|Uccide un leone|Propone un enigma|È tradito da Dalila|Fa crollare la casa sui Filistei
La vita di Abraamo, dal primo all'ultimo avvenimento|Genesi 13–22|Si separa da Lot|Nasce Ismaele|Nasce Isacco|Sale sul monte con Isacco
La vita di Giacobbe, dal primo all'ultimo avvenimento|Genesi 27–33|Ottiene la benedizione con l'inganno|Sogna una scala|Sposa Rachele|Si riconcilia con Esaù
Gli antenati di Davide, dal più antico|Rut 4:18-22|Perez|Boaz|Obed|Isai
La vita di Saul, dal primo all'ultimo avvenimento|1 Samuele 9–31|Cerca le asine del padre|Risparmia il re Agag|Consulta una donna a En-Dor|Muore sul monte Ghilboa`,
`Dal numero più piccolo al più grande|Matteo 12:40; Apocalisse 1:11; Genesi 49:28|I giorni di Giona nel pesce|I libri di Mosè|Le chiese dell'Apocalisse|Le tribù d'Israele
Le piaghe d'Egitto, dalla prima all'ultima|Esodo 7–12|L'acqua mutata in sangue|Le zanzare|Le locuste|La morte dei primogeniti
Le tappe dell'esodo, dalla prima all'ultima|Esodo 12:37; 15:23-27; 17:1|Ramses|Mara|Elim|Refidim
Dal numero più piccolo al più grande|Numeri 13:1-16; Apocalisse 4:4; Esodo 15:27; 1 Re 18:4|Gli esploratori di Canaan|Gli anziani attorno al trono|Le palme di Elim|I profeti nascosti da Abdia
Dal numero più piccolo al più grande|Atti 19:14; Numeri 35:7; Neemia 6:15; Isaia 66|I figli di Sceva|Le città dei Leviti|I giorni per completare le mura|I capitoli di Isaia
Chi visse più a lungo? Dalla vita più breve alla più lunga|Giosuè 24:29; Deuteronomio 34:7; Genesi 23:1; 35:28|Giosuè|Mosè|Sara|Isacco`];

const INTRUSO_2 = [
`Giosuè|Genesi|Levitico|Numeri|Giosuè 1:1|Gli altri sono tra i cinque libri di Mosè; Giosuè viene subito dopo.
Izebel|Sara|Rebecca|Rachele|1 Re 16:31; Genesi 17:15; 24:67; 29:28|Le altre furono mogli dei patriarchi; Izebel era moglie del re Acab.
Eleazar|Core|Datan|Abiram|Numeri 16:1; 20:28|Gli altri si ribellarono a Mosè; Eleazar succedette ad Aaronne.
Acab|Giosafat|Asa|Ezechia|1 Re 15:9; 16:29; 22:41; 2 Re 18:1|Gli altri regnarono su Giuda; Acab regnò su Israele.
Og|Balac|Eglon|Mesa|Deuteronomio 3:11; Numeri 22:4; Giudici 3:12; 2 Re 3:4|Gli altri furono re di Moab; Og era re di Basan.
Zorobabele|Samballat|Tobia|Ghesem|Esdra 3:2; Neemia 2:19|Gli altri si opposero a Neemia; Zorobabele guidò il ritorno degli esuli.`,
`Giona|Isaia|Geremia|Ezechiele|Giona 1:1|Gli altri sono tra i profeti maggiori; Giona è tra i dodici minori.
Atti|Salmi|Proverbi|Ecclesiaste|Atti 1:1|Gli altri sono libri poetici dell'Antico Testamento; Atti racconta la chiesa.
Un cammello|Un leone|Un orso|Un leopardo|Daniele 7:4-6|Gli altri compaiono nella visione delle bestie di Daniele.
Nabucodonosor|Acaz|Ezechia|Uzzia|Isaia 1:1; Daniele 1:1|Gli altri sono re di Giuda al tempo di Isaia; Nabucodonosor era re di Babilonia.
Safan|Chilchia|Buzi|Petuel|2 Re 22:8; Geremia 1:1; Ezechiele 1:3; Gioele 1:1|Gli altri furono padri di profeti; Safan era il segretario del re Giosia.
Anatot|Ninive|Babilonia|Tiro|Geremia 1:1; Naum 1:1; Isaia 13:1; 23:1|Le altre sono città straniere giudicate dai profeti; Anatot era la città di Geremia.`,
`Stefano|Pietro|Giacomo|Giovanni|Matteo 17:1; Atti 6:5|Gli altri salirono con Gesù sul monte della trasfigurazione.
La manna|L'acqua cambiata in vino|I pani moltiplicati|La pesca abbondante|Esodo 16:31; Giovanni 2:9; 6:11; Luca 5:6|Gli altri sono miracoli di Gesù; la manna fu data al tempo di Mosè.
Tiro|Corazin|Betsaida|Capernaum|Matteo 11:21-23|Le altre videro i miracoli di Gesù senza ravvedersi; Tiro è nominata come confronto.
Il seminatore|Il buon Samaritano|Il figlio prodigo|Il giudice e la vedova|Matteo 13; Marco 4; Luca 8; 10; 15; 18|Le altre parabole si trovano solo in Luca; il seminatore è in tre Vangeli.
Zebedeo|Giacomo|Giuseppe|Simone|Matteo 4:21; 13:55|Gli altri nomi sono quelli di fratelli di Gesù ricordati da Matteo; Zebedeo era un pescatore.
Ezechiele|Salomone|Giosia|Zorobabele|Matteo 1:6-12|Gli altri sono nominati nella genealogia di Gesù in Matteo.`,
`Barabba|Barnaba|Sila|Timoteo|Matteo 27:16; Atti 13:2; 15:40; 16:3|Gli altri viaggiarono con Paolo; Barabba fu liberato al posto di Gesù.
Filippi|Cipro|Malta|Patmos|Atti 13:4; 16:12; 28:1; Apocalisse 1:9|Le altre sono isole; Filippi era una città della Macedonia.
Tito|Romani|Galati|Efesini|Tito 1:4|Le altre lettere sono indirizzate a chiese; Tito era un collaboratore di Paolo.
Un orso|Un leone|Un vitello|Un'aquila|Apocalisse 4:7|Gli altri descrivono le creature viventi attorno al trono.
Dema|Luca|Marco|Timoteo|2 Timoteo 1:2; 4:10-11|Gli altri rimasero collaboratori di Paolo; Dema lo abbandonò.
Corinto|Iconio|Listra|Derba|Atti 14:1-6; 18:1|Le altre furono visitate nel primo viaggio di Paolo; Corinto nel secondo.`,
`Beniamino|Caino|Abele|Set|Genesi 4:1-2, 25; 35:18|Gli altri erano figli di Adamo; Beniamino era figlio di Giacobbe.
Marta|Anna|Sara|Elisabetta|Luca 1:57; 10:38; 1 Samuele 1:20; Genesi 21:2|Le altre ebbero un figlio dopo una lunga attesa.
Absalom|Saul|Davide|Salomone|2 Samuele 15:10; 1 Samuele 13:1; 2 Samuele 5:3; 1 Re 4:1|Gli altri furono i primi tre re d'Israele; Absalom si ribellò a suo padre Davide.
Aman|Mardocheo|Neemia|Daniele|Ester 3:1; 8:2; Neemia 2:1; Daniele 6:2|Gli altri erano ebrei al servizio di re stranieri; Aman era nemico dei Giudei.
Mefiboset|Amnon|Adonia|Chileab|2 Samuele 3:2-4; 4:4|Gli altri erano figli di Davide; Mefiboset era figlio di Gionatan.
Acsa|Noa|Cogla|Tirsa|Numeri 27:1; Giosuè 15:16|Le altre erano figlie di Selofead; Acsa era figlia di Caleb.`,
`Il Sinai|Il Nilo|Il Giordano|L'Eufrate|Esodo 19:20|Gli altri sono fiumi; il Sinai è un monte.
La fionda|La cetra|La tromba|I cembali|1 Samuele 17:50; Salmo 150:3-5|Gli altri sono strumenti musicali; con la fionda Davide colpì Goliat.
Damasco|Gaza|Asdod|Gat|1 Samuele 6:17; 1 Re 11:24|Le altre erano città dei Filistei.
Il ferro|L'oro|L'argento|Il bronzo|Esodo 25:3|Gli altri metalli furono chiesti come offerta per il tabernacolo.
Purim|Nisan|Adar|Chisleu|Ester 3:7; 9:26; Neemia 1:1; 2:1|Gli altri sono mesi del calendario ebraico; Purim è una festa.
Il siclo|Il cubito|Il palmo|La canna|Ezechiele 40:5; Genesi 23:15|Gli altri sono misure di lunghezza; il siclo era un peso.`];

// TERZA RACCOLTA. Stessi formati; per ogni area: semplici, intermedie, esperte.
const DIRETTE_3 = [[
`Quale segno del patto diede Dio dopo il diluvio?|L'arco nella nuvola|Una stella|Una colonna di fuoco|Una pietra incisa|Genesi 9:13|Dio promise di non mandare più un diluvio a distruggere la terra.
Che cosa legò Raab alla finestra per farsi riconoscere?|Una cordicella rossa|Una lampada|Un velo bianco|Un ramo di palma|Giosuè 2:18|Grazie a quel segno la sua famiglia fu risparmiata.`,
`Quale fratello propose di vendere Giuseppe invece di ucciderlo?|Giuda|Ruben|Simeone|Levi|Genesi 37:26-27|Ruben avrebbe voluto salvarlo e riportarlo al padre.
Davanti a quale re Davide si finse pazzo?|Achis|Agag|Chiram|Eglon|1 Samuele 21:12-15|Achis era il re filisteo di Gat.`,
`Quali figli di Aaronne morirono per aver offerto un fuoco estraneo?|Nadab e Abiu|Eleazar e Itamar|Ofni e Fineas|Eldad e Medad|Levitico 10:1-2|Il culto richiedeva riverenza verso la santità di Dio.
Quale figlio di Gedeone si fece proclamare re a Sichem?|Abimelec|Iotam|Ieter|Zeba|Giudici 9:6|Suo fratello Iotam lo denunciò con la parabola degli alberi.`], [
`Quale re, a malincuore, fece gettare Daniele nella fossa dei leoni?|Dario|Ciro|Nabucodonosor|Baldassar|Daniele 6:14-16|Passò la notte in digiuno e all'alba corse alla fossa.
Con che cosa si grattava Giobbe seduto nella cenere?|Un coccio|Una pietra|Un ramo|Un osso|Giobbe 2:8|Era coperto di ulcere dalla testa ai piedi.`,
`Quale profeta vide un rotolo che volava?|Zaccaria|Ezechiele|Daniele|Geremia|Zaccaria 5:1|Era lungo venti cubiti e largo dieci.
Quale nome babilonese ebbe Azaria, compagno di Daniele?|Abed-Nego|Sadrac|Mesac|Baltazzar|Daniele 1:7|I nuovi nomi non cambiarono la loro fede.`,
`Quale profeta fu ucciso dal re Ioiachim dopo una fuga in Egitto?|Uria|Anania|Michea|Baruc|Geremia 26:20-23|Aveva annunciato le stesse cose di Geremia.
Quale sommo sacerdote vide Zaccaria con vesti sudicie?|Giosuè|Esdra|Chilchia|Eliasib|Zaccaria 3:1-4|Le vesti sudicie furono cambiate con abiti magnifici.`], [
`Che cosa offrì la vedova povera nel tempio?|Due spiccioli|Una tortora|Un siclo|Una misura di farina|Marco 12:42|Gesù disse che aveva dato più di tutti.
Quante vergini della parabola portarono olio di riserva?|5|10|7|3|Matteo 25:1-4|Le altre cinque trovarono la porta chiusa.`,
`Dove Gesù mandò a lavarsi l'uomo nato cieco?|Nella vasca di Siloe|Nel Giordano|Nella vasca di Betesda|Nel mare di Galilea|Giovanni 9:7|Andò, si lavò e tornò che ci vedeva.
A chi Pilato mandò Gesù durante il processo?|A Erode|A Cesare|A Lisania|A Nicodemo|Luca 23:7|Erode sperava di vedere un miracolo, ma Gesù non gli rispose.`,
`Quanti anni visse con il marito la profetessa Anna prima di restare vedova?|7|3|10|12|Luca 2:36|Poi servì Dio nel tempio con digiuni e preghiere.
Quale figlio di Erode regnava in Giudea quando Giuseppe tornò dall'Egitto?|Archelao|Filippo|Agrippa|Lisania|Matteo 2:22|Per timore di lui la famiglia si stabilì a Nazaret.`], [
`Ai piedi di chi furono deposti i mantelli di chi lapidava Stefano?|Saulo|Barnaba|Gamaliele|Nicolao|Atti 7:58|Quel giovane sarebbe diventato l'apostolo Paolo.
Che cosa vide scendere dal cielo Pietro, pieno di animali?|Un grande lenzuolo|Una scala|Un carro di fuoco|Un'arca|Atti 10:11|Dio lo preparava a entrare in casa di Cornelio.`,
`Chi avvertì Paolo del complotto per ucciderlo?|Il figlio di sua sorella|Suo fratello|Un centurione|Timoteo|Atti 23:16|Il tribuno lo ascoltò e fece partire Paolo di notte.
Chi lasciò Paolo e i suoi compagni a Perga per tornare a Gerusalemme?|Giovanni, detto Marco|Sila|Tito|Luca|Atti 13:13|Anni dopo Paolo scrisse che gli era utile per il ministero.`,
`Chi fu proposto insieme a Mattia per prendere il posto di Giuda?|Giuseppe, detto Barsabba|Stefano|Barnaba|Sila|Atti 1:23|Era soprannominato Giusto.
Chi voleva avere il primato, secondo la terza lettera di Giovanni?|Diotrefe|Demetrio|Gaio|Dema|3 Giovanni 9|Nella stessa lettera Demetrio riceve invece una buona testimonianza.`], [
`Chi allevò Ester dopo la morte dei suoi genitori?|Mardocheo|Aman|Egai|Esdra|Ester 2:7|Era suo cugino.
Quale figlia di Saul diventò moglie di Davide?|Mical|Merab|Abigail|Tamar|1 Samuele 18:27|Lo salvò calandolo dalla finestra.`,
`Chi era il ricco e sgarbato marito di Abigail?|Nabal|Uria|Boaz|Achis|1 Samuele 25:3|Rifiutò di aiutare Davide e i suoi uomini.
Come si chiamavano i due figli del sacerdote Eli?|Ofni e Fineas|Nadab e Abiu|Eleazar e Itamar|Eldad e Medad|1 Samuele 1:3|Morirono lo stesso giorno in cui fu presa l'arca.`,
`Chi fu messo da Absalom a capo dell'esercito al posto di Ioab?|Amasa|Abisai|Abner|Benaia|2 Samuele 17:25|Più tardi fu ucciso a tradimento da Ioab.
Quale donna nascose il piccolo Ioas da Atalia?|Ioseba|Culda|Izebel|Abisag|2 Re 11:2|Era sorella del re Acazia.`], [
`In quale città Paolo trovò un altare dedicato a un dio sconosciuto?|Atene|Corinto|Roma|Efeso|Atti 17:22-23|Da lì cominciò il suo discorso.
In quale paese fuggì Mosè dopo aver ucciso un Egiziano?|Madian|Moab|Edom|Canaan|Esodo 2:15|Là incontrò la sua futura moglie presso un pozzo.`,
`Presso quale torrente Giacobbe lottò tutta la notte?|Iabboc|Cherit|Chison|Chidron|Genesi 32:22-24|All'alba ricevette il nome d'Israele.
In quale città Pietro abitò presso Simone, conciatore di pelli?|Ioppe|Cesarea|Lidda|Antiochia|Atti 9:43|Là aveva risuscitato Tabita.`,
`In quale pianura fu eretta la statua d'oro di Nabucodonosor?|Dura|Scinear|Ono|Meghiddo|Daniele 3:1|Si trovava nella provincia di Babilonia.
In quale valle fu lapidato Acan?|Acor|Escol|Aialon|Siddim|Giosuè 7:24-26|Osea la trasformerà in un'immagine di speranza.`]];

const CHI_3 = [
`Mosè|Aaronne|Giosuè|Samuele|Esodo 2–34; Numeri 12:3|Chiamai mio figlio Ghersom|Ero più umile di ogni altro uomo sulla terra|Difesi delle ragazze presso un pozzo in Madian|Avevo un fratello di nome Aaronne|Ricevetti le tavole della legge
Giosuè|Caleb|Mosè|Gedeone|Numeri 13; Giosuè 1–10|Ero della tribù di Efraim|Combattei contro Amalec mentre altri pregavano sul colle|Fui uno dei dodici esploratori|Chiesi al sole di fermarsi|Guidai Israele nella terra promessa
Ezechia|Giosia|Acaz|Manasse|2 Re 18–20|Feci a pezzi il serpente di bronzo|Mostrai i miei tesori agli ambasciatori di Babilonia|Distesi una lettera minacciosa davanti al Signore|Il profeta Isaia mi parlava|Ricevetti altri quindici anni di vita
Zorobabele|Neemia|Esdra|Ghedalia|Esdra 2–5; Aggeo 1–2|Mio padre si chiamava Sealtiel|Matteo mi nomina tra gli antenati di Gesù|Ero governatore di Giuda|Tornai da Babilonia con i primi esuli|Ricostruii il tempio con Giosuè, il sacerdote
Asa|Giosafat|Ezechia|Ioas|1 Re 15; 2 Cronache 14–16|Tolsi a Maaca la dignità di regina|Un esercito etiope marciò contro di me|Regnai quarantun anni|Mandai argento e oro al re di Siria|Mi ammalai gravemente ai piedi
Ieu|Zimri|Omri|Acab|2 Re 9–10|Fui unto da un giovane profeta mandato da Eliseo|I miei compagni stesero i mantelli sotto di me|Guidavo il carro come un pazzo|Uccisi il re Ioram con una freccia|Feci gettare Izebel dalla finestra`,
`Giobbe|Eliu|Elifaz|Bildad|Giobbe 1–42|Offrivo sacrifici per i miei figli al mattino presto|Vivevo nel paese di Uz|Maledissi il giorno della mia nascita|Tre amici sedettero con me per sette giorni|Persi tutto, ma non rinnegai Dio
Nabucodonosor|Baldassar|Dario|Ciro|Daniele 2–4|Persi il sonno per colpa di un sogno|Passeggiavo sul palazzo reale vantandomi|Vissi con le bestie e mangiai erba come i buoi|Feci innalzare una grande statua d'oro|Feci accendere una fornace sette volte più calda
Baldassar|Dario|Nabucodonosor|Assuero|Daniele 5|Offrii un banchetto a mille dei miei grandi|Feci portare i vasi presi dal tempio|Le mie ginocchia battevano una contro l'altra|Promisi porpora e una collana d'oro|Vidi una mano scrivere sulla parete
Baruc|Ebed-Melec|Ghedalia|Safan|Geremia 32; 36; 45|Mio padre si chiamava Neria|Conservai un atto d'acquisto in un vaso di terra|Dio mi disse di non cercare cose grandi per me|Lessi un rotolo ad alta voce nel tempio|Scrivevo sotto dettatura di Geremia
Ebed-Melec|Baruc|Ghedalia|Pascur|Geremia 38–39|Servivo nella casa del re|Ero etiope|Il Signore promise di salvarmi, perché avevo avuto fiducia in lui|Mi feci accompagnare da alcuni uomini con stracci e corde|Tirai Geremia fuori dalla cisterna
Sedechia|Ioiachim|Ioiachin|Giosia|2 Re 24–25; Geremia 37–39|Prima mi chiamavo Mattania|Diventai re a ventun anni|Interrogavo Geremia di nascosto|Fuggii di notte, ma fui raggiunto presso Gerico|Fui l'ultimo re di Giuda`,
`Lazzaro|Iairo|Simone il lebbroso|Nicodemo|Giovanni 11–12|Vivevo a Betania|Ero a tavola quando un profumo riempì la casa|I capi volevano far morire anche me|Le mie sorelle mandarono a chiamare Gesù|Uscii dal sepolcro dopo quattro giorni
Tommaso|Filippo|Bartolomeo|Andrea|Giovanni 11:16; 14:5; 20:24-28; 21:2|Ero pronto a morire con Gesù|Dissi a Gesù che non sapevamo la via|Tornai a pescare con Pietro|Mi chiamavano Didimo|Volli vedere il segno dei chiodi
Zaccaria|Simeone|Giuseppe|Cleopa|Luca 1|Ero della classe di Abiia|Offrivo il profumo quando vidi un angelo|Restai muto per mesi|Scrissi un nome su una tavoletta|Diventai il padre di Giovanni il battista
Bartimeo|Malco|Zaccheo|Iairo|Marco 10:46-52|Il mio nome ricorda quello di mio padre|Molti mi sgridavano perché stessi zitto|Gettai via il mantello|Mendicavo lungo la strada, vicino a Gerico|Gridai a Gesù, figlio di Davide, e tornai a vedere
Caiafa|Anna|Pilato|Gamaliele|Matteo 26; Giovanni 11:49-50; 18:13|Ero genero di un uomo molto influente|Dissi che conveniva la morte di uno solo|Mi strappai le vesti|Nel mio palazzo si riunì il consiglio|Ero sommo sacerdote al processo di Gesù
Simone di Cirene|Giuseppe d'Arimatea|Malco|Barabba|Marco 15:21; Luca 23:26|Venivo dalla campagna|Avevo due figli, Alessandro e Rufo|La mia città era in Africa|Dei soldati mi fermarono lungo la strada|Portai la croce dietro a Gesù`,
`Filippo l'evangelista|Stefano|Sila|Apollo|Atti 6; 8; 21:8-9|Avevo quattro figlie|Ero uno dei sette scelti per servire alle mense|Annunciai Cristo in Samaria|Un angelo mi mandò sulla strada di Gaza|Battezzai un funzionario etiope
Giovanni l'apostolo|Giacomo|Pietro|Andrea|Giovanni 20:4; Atti 3–4; 12:2; Galati 2:9; Apocalisse 1:9|Ero reputato una colonna della chiesa|Fui arrestato dopo la guarigione di uno zoppo|Mio fratello Giacomo fu ucciso da Erode|Corsi al sepolcro più veloce di Pietro|Ricevetti una rivelazione a Patmos
Onesimo|Tichico|Epafra|Archippo|Filemone 10-18; Colossesi 4:9|Il mio nome significa «utile»|Viaggiai con Tichico verso Colosse|Paolo mi chiamava figlio, generato nelle sue catene|Un tempo ero stato inutile al mio padrone|Ero lo schiavo di Filemone
Aquila|Apollo|Crispo|Tito|Atti 18; Romani 16:3-5|Ero originario del Ponto|Una chiesa si riuniva in casa mia|Lasciai Roma per ordine di Claudio|Fabbricavo tende con Paolo|Mia moglie era Priscilla
Agabo|Sila|Anania|Simeone detto Niger|Atti 11:28; 21:10-11|Scesi da Gerusalemme ad Antiochia|Venni dalla Giudea a Cesarea|Annunciai una grande carestia|Ero un profeta|Mi legai con la cintura di Paolo
Porcio Festo|Felice|Agrippa|Gallione|Atti 25–26|Trovai un prigioniero lasciato dal mio predecessore|Non sapevo che cosa scrivere all'imperatore|Feci ascoltare Paolo ad Agrippa e Berenice|Dissi a Paolo che era pazzo|Mandai Paolo da Cesare`,
`Davide|Saul|Salomone|Gionatan|1 Samuele 16 – 2 Samuele 5|Ero il più giovane di otto fratelli|Portai pani e formaggi al campo di battaglia|Risparmiai un re in una grotta|Suonavo la cetra|Affrontai Goliat con una fionda
Esaù|Ismaele|Giacobbe|Labano|Genesi 25–33|Mi chiamarono anche Edom|Ero un esperto cacciatore|Ero molto peloso|Abbracciai mio fratello dopo anni di odio|Vendetti la primogenitura per una minestra
Naaman|Gheazi|Abner|Ben-Adad|2 Re 5|Portai via della terra d'Israele su due muli|Mi arrabbiai perché il rimedio sembrava troppo semplice|Una ragazzina israelita mi diede speranza|Comandavo l'esercito del re di Siria|Mi immersi sette volte nel Giordano
Gionatan|Is-Boset|Abner|Adonia|1 Samuele 14; 18–20; 31|Mangiai del miele senza sapere di un giuramento|Assalii un presidio filisteo con il mio scudiero|Usai delle frecce come segnale|Morii sul monte Ghilboa|Ero figlio di Saul e amico di Davide
Cusai|Aitofel|Sadoc|Ittai|2 Samuele 15–17|Andai incontro al re con la tunica stracciata|Ero un Archita|Avrei potuto essere di peso durante la fuga|Mandai notizie tramite i sacerdoti|Feci fallire il consiglio di Aitofel
Vasti|Zeres|Izebel|Atalia|Ester 1–2|Offrii un banchetto alle donne nel palazzo reale|Ero molto bella|Sette eunuchi vennero a chiamarmi|Rifiutai di presentarmi al re|Ester prese il mio posto`,
`L'arca di Noè|L'arca del patto|Il tabernacolo|Il canestro di Mosè|Genesi 6–8|Ero lunga trecento cubiti|Fui spalmata di pece|Avevo tre piani|Mi fermai sui monti di Ararat|Ospitai animali di ogni specie
Il Sinai|Il Nebo|Il Carmelo|Il Tabor|Esodo 19; 34; 1 Re 19|Nessuno doveva toccarmi, pena la morte|Mi chiamo anche Oreb|Elia camminò quaranta giorni per arrivare da me|Fui coperto di fumo e tremai|Su di me Dio diede la legge
Efeso|Corinto|Filippi|Atene|Atti 19; Apocalisse 2:1-7|Nel mio teatro la folla gridò per due ore|Qui furono bruciati libri di magia|Paolo insegnò qui nella scuola di Tiranno|Fui la prima delle sette chiese a ricevere un messaggio|Ero famosa per il tempio di Diana
Samaria|Gerusalemme|Betel|Sichem|1 Re 16:24; 2 Re 17:5-6; Atti 8:5|Fui costruita su un monte comprato per due talenti|Il mio nome viene da Semer|Subii un assedio di tre anni|Filippo predicò qui con grande gioia di molti|Fui capitale del regno d'Israele
Ebron|Betlemme|Sichem|Gerico|Genesi 23:2, 19; Giosuè 14:13-15; 2 Samuele 2:11|Mi chiamavano Chiriat-Arba|Fui data in eredità a Caleb|Vicino a me c'è la grotta di Macpela|Absalom si fece proclamare re qui|Davide regnò qui sette anni e sei mesi
Il bastone di Aaronne|Il bastone di Mosè|Il candelabro|Il pettorale|Esodo 7:10-12; Numeri 17:8; Ebrei 9:4|Inghiottii altri simili a me|Passai una notte nella tenda con quelli delle altre tribù|Sono ricordato nella lettera agli Ebrei|Appartenevo alla tribù di Levi|Fiorii e produssi mandorle`];

const ORDINE_3 = [
`Dal primo all'ultimo avvenimento|Esodo 1–14|Il faraone opprime Israele|Mosè è salvato dalle acque|Mosè vede il pruno ardente|Israele attraversa il mare
Dal primo all'ultimo avvenimento|Giosuè 2–6|Raab nasconde le spie|Israele attraversa il Giordano|Israele celebra la Pasqua a Ghilgal|Cadono le mura di Gerico
La storia di Gedeone, dal primo all'ultimo avvenimento|Giudici 6–7|Un angelo appare a Gedeone|Gedeone demolisce l'altare di Baal|Gedeone chiede il segno del vello|I trecento suonano le trombe
La vita di Salomone, dal primo all'ultimo avvenimento|1 Re 1–10|Salomone diventa re|Salomone chiede saggezza a Gabaon|Il tempio è inaugurato|Arriva la regina di Seba
Il viaggio dell'arca, dal primo all'ultimo avvenimento|1 Samuele 4–7|L'arca è presa dai Filistei|La statua di Dagon cade|L'arca torna a Bet-Semes|L'arca è accolta a Chiriat-Iearim
Gli ultimi re di Giuda, dal primo all'ultimo|2 Re 22–24|Giosia|Ioacaz|Ioiachim|Sedechia`,
`La fuga di Giona, dall'inizio alla fine|Giona 1|Giona sale sulla nave|Si scatena una tempesta|I marinai tirano a sorte|Giona è gettato in mare
La prova della fornace, dall'inizio alla fine|Daniele 3|Il re innalza una statua d'oro|Tre giovani rifiutano di adorarla|I tre sono gettati nel fuoco|Il re vede quattro uomini nella fornace
La notte di Baldassar, dall'inizio alla fine|Daniele 5|Il re offre un banchetto|Una mano scrive sulla parete|Daniele spiega la scritta|Dario riceve il regno
Chi parla a Giobbe, nell'ordine|Giobbe 4; 8; 11; 32|Elifaz|Bildad|Zofar|Eliu
Il rotolo di Geremia, dall'inizio alla fine|Geremia 36|Geremia detta le parole a Baruc|Baruc legge il rotolo nel tempio|Il re brucia il rotolo|Baruc scrive un altro rotolo
Le visioni di Zaccaria, dalla prima all'ultima|Zaccaria 1–5|I cavalli tra i mirti|L'uomo con la corda per misurare|Il candelabro d'oro|Il rotolo che vola`,
`La passione di Gesù, dal primo all'ultimo avvenimento|Matteo 26–27|Gesù è arrestato|Gesù è condotto da Pilato|Gesù è crocifisso|Gesù è deposto nel sepolcro
L'incontro con Zaccheo, dall'inizio alla fine|Luca 19:1-10|Zaccheo sale su un sicomoro|Gesù alza gli occhi e lo chiama|Zaccheo accoglie Gesù con gioia|Zaccheo promette di restituire
La tentazione di Gesù in Matteo, dall'inizio alla fine|Matteo 4:3-11|Le pietre da trasformare in pani|Il salto dal tempio|I regni del mondo|Gli angeli servono Gesù
Iairo e la donna malata, dall'inizio alla fine|Marco 5:22-42|Iairo supplica Gesù|Una donna tocca la veste di Gesù|Annunciano che la figlia di Iairo è morta|La bambina si alza e cammina
Gli apostoli, nell'ordine in cui li elenca Matteo|Matteo 10:2-4|Andrea|Filippo|Tommaso|Taddeo
Il cieco nato, dall'inizio alla fine|Giovanni 9|Gesù gli mette del fango sugli occhi|L'uomo si lava nella vasca di Siloe|I Giudei interrogano i suoi genitori|L'uomo è cacciato fuori`,
`Pietro liberato, dall'inizio alla fine|Atti 12:4-14|Pietro è messo in prigione|Un angelo lo sveglia|La porta di ferro si apre|Rode riconosce la sua voce
Filippo e l'Etiope, dall'inizio alla fine|Atti 8:26-39|Filippo va sulla strada di Gaza|Filippo sente leggere Isaia|Filippo gli annuncia Gesù|L'Etiope è battezzato
Pietro e Cornelio, dall'inizio alla fine|Atti 10|Cornelio vede un angelo|Pietro vede un grande lenzuolo|Pietro entra in casa di Cornelio|Lo Spirito Santo scende su chi ascolta
Dal primo all'ultimo avvenimento|Atti 19–20|Paolo insegna nella scuola di Tiranno|Demetrio provoca un tumulto|Eutico cade dalla finestra|Paolo saluta gli anziani di Efeso
Il processo di Paolo, dal primo all'ultimo avvenimento|Atti 21–25|Paolo è arrestato nel tempio|Paolo parla davanti al sinedrio|Paolo compare davanti a Felice|Paolo si appella a Cesare
Che cosa colpiscono le prime trombe, dalla prima alla quarta|Apocalisse 8:7-12|La terra|Il mare|I fiumi|Il sole`,
`La storia di Rut, dall'inizio alla fine|Rut 1–4|Rut segue Naomi|Rut spigola nei campi|Rut va all'aia di Boaz|Nasce Obed
L'infanzia di Samuele, dall'inizio alla fine|1 Samuele 1–3|Anna prega a Silo|Nasce Samuele|Samuele è affidato a Eli|Dio chiama Samuele di notte
Davide re, dal primo all'ultimo avvenimento|2 Samuele 11–18|Davide pecca con Bat-Sceba|Natan rimprovera Davide|Davide fugge da Gerusalemme|Absalom muore
La vita di Eliseo, dal primo all'ultimo avvenimento|2 Re 2–6|Raccoglie il mantello di Elia|Moltiplica l'olio della vedova|Manda Naaman al Giordano|Fa galleggiare il ferro di una scure
I figli di Davide nati a Ebron, dal primo nato|2 Samuele 3:2-4|Amnon|Chileab|Absalom|Adonia
Gli antenati, dal più antico|Esodo 6:16-20|Levi|Cheat|Amram|Mosè`,
`Dal numero più piccolo al più grande|Esodo 34:28-29; Genesi 49:28; 7:12|Le tavole della legge|I comandamenti|Le tribù d'Israele|I giorni di pioggia del diluvio
Dal numero più piccolo al più grande|Giovanni 6:9-13; 2:6; Matteo 15:37|I pani d'orzo del ragazzo|I recipienti di Cana|I panieri avanzati dopo i quattromila|Le ceste avanzate dopo i cinquemila
I libri, dal più breve al più lungo per numero di capitoli|Indice della Bibbia|Abdia|Giona|Daniele|Genesi
I luoghi di Gesù in Matteo, dal primo all'ultimo|Matteo 2:1-23; 4:13|Betlemme|L'Egitto|Nazaret|Capernaum
Dalla misura più corta alla più lunga|Esodo 25:10; Deuteronomio 3:11; 1 Re 6:2; Genesi 6:15|L'arca del patto|Il letto di Og|Il tempio di Salomone|L'arca di Noè
L'ultimo viaggio di Paolo, dalla prima tappa all'ultima|Atti 28:12-16|Siracusa|Reggio|Pozzuoli|Roma`];

const INTRUSO_3 = [
`Esaù|Ruben|Giuda|Levi|Genesi 25:25; 35:23|Gli altri erano figli di Giacobbe; Esaù era suo fratello.
Davide|Gedeone|Sansone|Debora|Giudici 4:4; 8:28; 16:31; 2 Samuele 5:3|Gli altri furono giudici d'Israele; Davide fu re.
Saul|Davide|Salomone|Roboamo|1 Samuele 9:1-2; 16:1; 1 Re 14:21|Gli altri erano della tribù di Giuda; Saul era di Beniamino.
Ninive|Betel|Sichem|Silo|Genesi 12:6-8; Giosuè 18:1; Giona 1:2|Le altre erano nella terra d'Israele; Ninive era una città assira.
Ezechia|Manasse|Amon|Ioiachim|2 Re 18:3; 21:2, 20; 23:37|Gli altri fecero ciò che è male agli occhi del Signore; Ezechia fece ciò che è giusto.
Abimelec|Tola|Iair|Elon|Giudici 9:6; 10:1-3; 12:11|Gli altri furono giudici d'Israele; Abimelec si fece proclamare re a Sichem.`,
`Proverbi|Osea|Gioele|Amos|Proverbi 1:1; Osea 1:1; Gioele 1:1; Amos 1:1|Gli altri sono libri profetici; Proverbi è un libro di sapienza.
Daniele|Sadrac|Mesac|Abed-Nego|Daniele 3:20; 6:16|Gli altri furono gettati nella fornace; Daniele nella fossa dei leoni.
Ezechiele|Isaia|Osea|Michea|Isaia 1:1; Osea 1:1; Michea 1:1; Ezechiele 1:1-3|Gli altri profetizzarono al tempo di Ezechia; Ezechiele durante la deportazione.
Cavalli|Pecore|Cammelli|Buoi|Giobbe 1:3|Gli altri animali sono nell'elenco dei beni di Giobbe.
Ninive|Damasco|Gaza|Tiro|Amos 1:3-9; Naum 1:1|Le altre sono giudicate nel primo capitolo di Amos; contro Ninive parla Naum.
Zofar|Gemima|Chesia|Cheren-Appuc|Giobbe 2:11; 42:14|Le altre erano figlie di Giobbe; Zofar era un suo amico.`,
`Barabba|Andrea|Filippo|Tommaso|Matteo 10:2-3; 27:16|Gli altri erano apostoli.
Una spada|Una moneta|Una pecora|Un figlio|Luca 15:4-24|Gli altri sono perduti e ritrovati nelle parabole di Luca 15.
Zaccheo|Bartimeo|Malco|La suocera di Pietro|Marco 10:46-52; Luca 22:50-51; Giovanni 18:10; Matteo 8:14-15; Luca 19:2|Gli altri furono guariti da Gesù; Zaccheo era un capo degli esattori.
Luca|Matteo|Giovanni|Pietro|Matteo 10:2-3; Colossesi 4:14|Gli altri erano fra i dodici apostoli; Luca era un medico, collaboratore di Paolo.
Berea|Nain|Cana|Betsaida|Luca 7:11; Giovanni 2:11; 12:21; Atti 17:10|Le altre sono località visitate da Gesù; Berea è nel viaggio di Paolo.
Gamaliele|Anna|Caiafa|Abiatar|Atti 5:34; Luca 3:2; Marco 2:26|Gli altri sono ricordati come sommi sacerdoti; Gamaliele era un dottore della legge.`,
`Marco|Romani|Efesini|Colossesi|Marco 1:1; Romani 1:1; Efesini 1:1; Colossesi 1:1|Gli altri sono lettere di Paolo; Marco è un Vangelo.
Erode|Pietro|Giovanni|Paolo|Atti 4:3; 12:4; 16:23|Gli altri furono messi in prigione per il vangelo; Erode vi fece rinchiudere Pietro.
Epafra|Felice|Festo|Gallione|Atti 18:12; 24:24; 25:1; Colossesi 1:7|Gli altri erano autorità romane; Epafra era un servitore di Cristo.
Smirne|Corinto|Filippi|Tessalonica|1 Corinzi 1:2; Filippesi 1:1; Atti 17:1; Apocalisse 2:8|Alle chiese delle altre città scrisse Paolo; a Smirne è rivolto un messaggio dell'Apocalisse.
Sostene|Crispo|Gaio|Stefana|1 Corinzi 1:1-16|Gli altri furono battezzati da Paolo a Corinto; Sostene è il fratello nominato con lui all'inizio della lettera.
Tichico|Imeneo|Alessandro|Fileto|1 Timoteo 1:20; 2 Timoteo 2:17; 4:12|Gli altri turbarono la fede di alcuni; Tichico era un fedele collaboratore.`,
`Lot|Sem|Cam|Iafet|Genesi 6:10; 11:27|Gli altri erano figli di Noè; Lot era nipote di Abraamo.
Erodiade|Maria|Elisabetta|Anna|Luca 1:41-46; 2:36-38; Marco 6:17|Le altre lodarono Dio per la venuta di Gesù; Erodiade odiava Giovanni il battista.
Uria|Ioab|Abisai|Asael|2 Samuele 2:18; 11:3|Gli altri erano fratelli, figli di Seruia; Uria era il marito di Bat-Sceba.
Elcana|Eli|Sadoc|Fineas|1 Samuele 1:1-9; 2 Samuele 8:17; Numeri 25:7|Gli altri erano sacerdoti; Elcana era il marito di Anna.
Abisag|Ainoam|Agghit|Maaca|2 Samuele 3:2-4; 1 Re 1:3-4|Le altre diedero dei figli a Davide; Abisag lo assistette nella vecchiaia.
Ieter|Perez|Zerac|Sela|Genesi 38:5, 29-30; Giudici 8:20|Gli altri erano figli di Giuda; Ieter era figlio di Gedeone.`,
`Roma|Betlemme|Nazaret|Capernaum|Matteo 2:1, 23; 4:13; Atti 28:16|Nelle altre visse Gesù; a Roma fu portato Paolo.
Il vitello d'oro|L'arca|Il candelabro|La tavola dei pani|Esodo 25:10, 23, 31; 32:4|Gli altri furono fatti per ordine di Dio; il vitello fu un idolo.
Il Chison|Il Tabor|Il Nebo|L'Ermon|Giudici 4:6-7; Deuteronomio 34:1; Salmo 133:3|Gli altri sono monti; il Chison è un torrente.
Il grano|Il nardo|La mirra|L'incenso|Cantico dei Cantici 4:14; Rut 2:23|Gli altri sono profumi; il grano è un cereale.
L'Abana|Il Cherit|Il Chison|Lo Iabboc|2 Re 5:12; 1 Re 17:3; 18:40; Genesi 32:22|Gli altri sono corsi d'acqua della terra d'Israele; l'Abana è un fiume di Damasco.
Gaza|Sodoma|Gomorra|Seboim|Genesi 14:2; Giosuè 13:3|Le altre erano città alleate al tempo di Abramo; Gaza era una città filistea.`];

// INDOVINA IL VERSO: il versetto raccontato con parole nostre (mai alla lettera)|riferimento|sbagliato|sbagliato|sbagliato|dove cercare
// Per ogni area: semplici (si dice il capitolo), intermedie (si dice il libro), esperte (si dice solo la zona della Bibbia).
// Vale anche il versetto subito prima o subito dopo: i riferimenti sbagliati devono distare almeno due versetti.
const VERSO = [[
`Dio dice che per l'uomo non va bene restare senza compagnia e promette un aiuto adatto a lui|Genesi 2:18|Genesi 2:7|Genesi 2:15|Genesi 2:24|Genesi, capitolo 2
L'animale più astuto apre bocca e mette in dubbio ciò che Dio ha detto|Genesi 3:1|Genesi 3:6|Genesi 3:13|Genesi 3:19|Genesi, capitolo 3
Dio promette a un uomo che, grazie a lui, la benedizione arriverà a tutte le famiglie del mondo|Genesi 12:3|Genesi 12:1|Genesi 12:7|Genesi 12:10|Genesi, capitolo 12
Mosè assicura al popolo spaventato che a combattere sarà il Signore|Esodo 14:14|Esodo 14:10|Esodo 14:21|Esodo 14:27|Esodo, capitolo 14
Il comandamento legato alla promessa di una vita lunga|Esodo 20:12|Esodo 20:3|Esodo 20:8|Esodo 20:15|Esodo, capitolo 20
Un capo d'Israele dichiara che lui e la sua famiglia hanno deciso chi servire|Giosuè 24:15|Giosuè 24:2|Giosuè 24:19|Giosuè 24:27|Giosuè, capitolo 24`,
`Un padre risponde al figlio che sarà Dio a procurare l'agnello|Genesi 22:8|Genesi 22:2|Genesi 15:6|Genesi 18:14|Il libro della Genesi
Un fratello perdona: il male progettato contro di lui, Dio lo ha trasformato in bene|Genesi 50:20|Genesi 37:28|Genesi 41:16|Genesi 48:11|Il libro della Genesi
Dio rivela a Mosè il proprio nome, legato al verbo «essere»|Esodo 3:14|Esodo 4:11|Esodo 19:5|Esodo 34:28|Il libro dell'Esodo
La benedizione dei sacerdoti comincia chiedendo al Signore di proteggere il popolo|Numeri 6:24|Numeri 12:3|Numeri 14:18|Numeri 23:19|Il libro dei Numeri
Il comando di amare Dio con tutto se stessi: cuore, anima e forze|Deuteronomio 6:5|Deuteronomio 8:3|Deuteronomio 30:19|Deuteronomio 31:6|Il libro del Deuteronomio
Dio vuole un esercito più piccolo, perché il popolo non si vanti di essersi salvato da solo|Giudici 7:2|Giudici 4:9|Giudici 6:15|Giudici 16:28|Il libro dei Giudici`,
`Un profeta rimprovera un re: per Dio ascoltare la sua voce vale più dei sacrifici|1 Samuele 15:22|Giosuè 1:8|2 Samuele 7:12|1 Re 8:27|I libri storici dell'Antico Testamento
Dio guarda al cuore, mentre gli esseri umani si fermano all'aspetto|1 Samuele 16:7|1 Samuele 10:23|1 Re 3:9|2 Cronache 16:9|I libri storici dell'Antico Testamento
Non è un giorno per essere tristi: la forza del popolo sta nella gioia che viene da Dio|Neemia 8:10|Esdra 3:11|Neemia 4:14|2 Cronache 20:21|I libri storici dell'Antico Testamento
Se il popolo si umilia, prega e cambia strada, Dio perdona e guarisce il paese|2 Cronache 7:14|1 Re 8:27|2 Re 17:13|Esdra 9:6|I libri storici dell'Antico Testamento
Dio non è come noi: non mente e non cambia idea|Numeri 23:19|Esodo 33:11|Levitico 19:18|Deuteronomio 7:9|I primi cinque libri della Bibbia
Nel deserto si impara che non si vive soltanto di cibo|Deuteronomio 8:3|Genesi 3:19|Esodo 16:4|Numeri 11:4|I primi cinque libri della Bibbia`], [
`Anche attraversando una valle buia, il poeta non ha paura|Salmo 23:4|Salmo 23:1|Salmo 23:2|Salmo 23:6|Il Salmo 23
Fidarsi del Signore con tutto il cuore, invece di contare sulla propria intelligenza|Proverbi 3:5|Proverbi 3:1|Proverbi 3:9|Proverbi 3:27|Proverbi, capitolo 3
Ogni cosa sotto il cielo ha il suo momento|Ecclesiaste 3:1|Ecclesiaste 3:12|Ecclesiaste 3:14|Ecclesiaste 3:20|Ecclesiaste, capitolo 3
Ci siamo persi tutti come un gregge, e la colpa di tutti è ricaduta su uno solo|Isaia 53:6|Isaia 53:3|Isaia 53:9|Isaia 53:12|Isaia, capitolo 53
Anche se Dio non li salvasse, tre uomini non si inchineranno alla statua|Daniele 3:18|Daniele 3:6|Daniele 3:14|Daniele 3:25|Daniele, capitolo 3
Dio chiede se non sia giusto avere pietà di una città piena di gente e di animali|Giona 4:11|Giona 4:2|Giona 4:5|Giona 4:8|Giona, capitolo 4`,
`Il poeta guarda verso i monti e si chiede da dove arriverà l'aiuto|Salmo 121:1|Salmo 27:1|Salmo 42:1|Salmo 90:12|Il libro dei Salmi
La parola di Dio fa luce ai passi di chi cammina|Salmo 119:105|Salmo 119:11|Salmo 19:1|Salmo 1:3|Il libro dei Salmi
Rispondere con dolcezza spegne la rabbia|Proverbi 15:1|Proverbi 10:12|Proverbi 18:10|Proverbi 22:6|Il libro dei Proverbi
Chi spera nel Signore ritrova le forze e si alza in volo come un'aquila|Isaia 40:31|Isaia 6:8|Isaia 9:5|Isaia 55:8|Il libro di Isaia
Dio conosce i progetti che ha per il suo popolo: pace e un futuro|Geremia 29:11|Geremia 1:5|Geremia 17:9|Geremia 31:33|Il libro di Geremia
In mezzo al dolore, un uomo è certo che il suo Redentore vive|Giobbe 19:25|Giobbe 1:21|Giobbe 38:4|Giobbe 42:5|Il libro di Giobbe`,
`Le compassioni di Dio si rinnovano ogni mattina|Lamentazioni 3:23|Osea 6:3|Gioele 2:13|Naum 1:7|I profeti, da Isaia a Malachia
Che cosa Dio chiede davvero: giustizia, misericordia e umiltà nel camminare con lui|Michea 6:8|Amos 5:24|Osea 6:6|Abacuc 2:4|I dodici profeti minori
Un messaggio per Zorobabele: non servono potenza o forza, ma lo Spirito di Dio|Zaccaria 4:6|Aggeo 2:9|Gioele 2:13|Sofonia 3:17|I dodici profeti minori
Anche se campi e stalle restano vuoti, il profeta vuole rallegrarsi nel Signore|Abacuc 3:18|Osea 6:3|Gioele 1:4|Malachia 3:10|I dodici profeti minori
Le persone si migliorano a vicenda, come il ferro che affila altro ferro|Proverbi 27:17|Proverbi 17:17|Ecclesiaste 7:9|Giobbe 5:17|I libri poetici, da Giobbe al Cantico dei cantici
Due resistono meglio di uno, e una corda a tre capi non si spezza facilmente|Ecclesiaste 4:12|Proverbi 18:24|Proverbi 27:17|Cantico dei Cantici 8:7|I libri poetici, da Giobbe al Cantico dei cantici`], [
`Chi si impegna per la pace sarà chiamato figlio di Dio|Matteo 5:9|Matteo 5:5|Matteo 5:13|Matteo 5:37|Matteo, capitolo 5
Un neonato viene fasciato e messo dove mangiano gli animali, perché altrove non c'è posto|Luca 2:7|Luca 2:4|Luca 2:14|Luca 2:19|Luca, capitolo 2
Gesù piange|Giovanni 11:35|Giovanni 11:5|Giovanni 11:25|Giovanni 11:43|Giovanni, capitolo 11
Gesù spiega a Tommaso qual è l'unica via per arrivare al Padre|Giovanni 14:6|Giovanni 14:2|Giovanni 14:15|Giovanni 14:27|Giovanni, capitolo 14
Il cuore di una persona sta dove si trova il suo tesoro|Matteo 6:21|Matteo 6:9|Matteo 6:24|Matteo 6:33|Matteo, capitolo 6
Un padre vede il figlio da lontano, gli corre incontro e lo abbraccia|Luca 15:20|Luca 15:7|Luca 15:13|Luca 15:29|Luca, capitolo 15`,
`Gesù invita chi è stanco e affaticato ad andare da lui per trovare riposo|Matteo 11:28|Matteo 7:7|Matteo 16:18|Matteo 28:20|Il Vangelo di Matteo
Gesù spiega che è venuto per servire, non per farsi servire, e per dare la vita|Marco 10:45|Marco 1:17|Marco 8:36|Marco 12:31|Il Vangelo di Marco
Sulla croce Gesù chiede al Padre di perdonare chi non si rende conto di ciò che fa|Luca 23:34|Luca 6:31|Luca 12:15|Luca 22:42|Il Vangelo di Luca
Da un segno tutti riconosceranno i discepoli di Gesù: l'amore che hanno tra loro|Giovanni 13:35|Giovanni 3:16|Giovanni 8:32|Giovanni 15:5|Il Vangelo di Giovanni
Gesù dice di essere venuto a cercare e a salvare chi era perduto|Luca 19:10|Luca 4:18|Luca 9:58|Luca 10:20|Il Vangelo di Luca
Un padre grida che crede e, nello stesso tempo, chiede aiuto perché la sua fede è debole|Marco 9:24|Marco 2:5|Marco 5:36|Marco 7:28|Il Vangelo di Marco`,
`La gioia più grande non è avere potere sugli spiriti, ma avere il proprio nome scritto in cielo|Luca 10:20|Matteo 10:8|Marco 6:12|Giovanni 15:11|Uno dei quattro Vangeli
Se si raccontasse tutto ciò che Gesù ha fatto, il mondo non basterebbe a contenere i libri|Giovanni 21:25|Matteo 13:52|Marco 1:1|Luca 1:3|Uno dei quattro Vangeli
Bastano due o tre persone riunite nel nome di Gesù perché lui sia lì con loro|Matteo 18:20|Marco 3:35|Luca 24:36|Giovanni 17:21|Uno dei quattro Vangeli
Chi comincia ad arare e poi si volta indietro non è adatto al regno di Dio|Luca 9:62|Matteo 8:22|Marco 10:25|Giovanni 12:24|Uno dei quattro Vangeli
Un chicco che non muore resta solo; se muore, porta molto frutto|Giovanni 12:24|Matteo 13:31|Marco 4:28|Luca 8:11|Uno dei quattro Vangeli
Il giorno di riposo è stato fatto per le persone, e non il contrario|Marco 2:27|Matteo 12:8|Luca 13:15|Giovanni 5:17|Uno dei quattro Vangeli`], [
`L'amore sa aspettare, fa del bene, non è invidioso e non si vanta|1 Corinzi 13:4|1 Corinzi 13:1|1 Corinzi 13:8|1 Corinzi 13:12|1 Corinzi, capitolo 13
Per chi ama Dio, ogni cosa contribuisce al bene|Romani 8:28|Romani 8:1|Romani 8:18|Romani 8:38|Romani, capitolo 8
La salvezza arriva per grazia, mediante la fede: è un dono di Dio|Efesini 2:8|Efesini 2:1|Efesini 2:14|Efesini 2:19|Efesini, capitolo 2
Le quattro abitudini dei primi credenti: insegnamento, comunione, pane spezzato e preghiere|Atti 2:42|Atti 2:4|Atti 2:17|Atti 2:38|Atti, capitolo 2
Invece di angosciarsi, portare a Dio ogni richiesta, ringraziando|Filippesi 4:6|Filippesi 4:3|Filippesi 4:13|Filippesi 4:19|Filippesi, capitolo 4
La definizione della fede: certezza di ciò che si spera e non si vede ancora|Ebrei 11:1|Ebrei 11:6|Ebrei 11:8|Ebrei 11:31|Ebrei, capitolo 11`,
`Non prendere la forma di questo mondo, ma lasciarsi trasformare rinnovando la mente|Romani 12:2|Romani 3:23|Romani 5:8|Romani 10:17|La lettera ai Romani
Paolo dice che non è più lui a vivere, ma Cristo in lui|Galati 2:20|Galati 3:28|Galati 5:1|Galati 6:2|La lettera ai Galati
Meglio essere svelti ad ascoltare, ma lenti a parlare e ad arrabbiarsi|Giacomo 1:19|Giacomo 1:5|Giacomo 2:17|Giacomo 4:7|La lettera di Giacomo
Dio non permette tentazioni superiori alle forze e apre sempre una via d'uscita|1 Corinzi 10:13|1 Corinzi 3:16|1 Corinzi 6:19|1 Corinzi 15:55|La prima lettera ai Corinzi
Qualcuno sta fuori, bussa e promette di cenare con chi gli apre|Apocalisse 3:20|Apocalisse 1:8|Apocalisse 2:10|Apocalisse 21:4|Il libro dell'Apocalisse
A un carceriere spaventato viene detto che cosa fare per essere salvato, lui e la sua famiglia|Atti 16:31|Atti 1:8|Atti 4:12|Atti 20:35|Il libro degli Atti`,
`Tutta la Scrittura viene da Dio ed è utile per insegnare e correggere|2 Timoteo 3:16|1 Timoteo 3:16|Ebrei 4:12|2 Pietro 1:21|Una lettera del Nuovo Testamento
Scaricare su Dio ogni preoccupazione, perché lui si prende cura di noi|1 Pietro 5:7|Giacomo 5:13|Ebrei 13:5|1 Giovanni 4:18|Una lettera del Nuovo Testamento
Quando l'amore è perfetto, manda via la paura|1 Giovanni 4:18|Romani 8:15|2 Timoteo 1:7|Ebrei 2:15|Una lettera del Nuovo Testamento
La parola di Dio è viva e più tagliente di una spada a due tagli|Ebrei 4:12|Efesini 6:17|1 Pietro 1:23|Giacomo 1:22|Una lettera del Nuovo Testamento
Il Signore risponde a Paolo che la grazia gli basta: la potenza si mostra nella debolezza|2 Corinzi 12:9|Romani 8:26|1 Corinzi 1:27|Filippesi 4:13|Una lettera del Nuovo Testamento
Qualunque lavoro si faccia, farlo di cuore, come per il Signore e non per le persone|Colossesi 3:23|Efesini 4:28|1 Tessalonicesi 4:11|2 Tessalonicesi 3:10|Una lettera del Nuovo Testamento`], [
`Una nuora promette alla suocera di seguirla ovunque e di avere il suo stesso Dio|Rut 1:16|Rut 1:4|Rut 1:12|Rut 1:20|Rut, capitolo 1
Di notte un ragazzo si sente chiamare e risponde che è pronto ad ascoltare|1 Samuele 3:10|1 Samuele 3:1|1 Samuele 3:13|1 Samuele 3:18|1 Samuele, capitolo 3
Un giovane dice al gigante che non viene con spada e lancia, ma nel nome del Signore|1 Samuele 17:45|1 Samuele 17:4|1 Samuele 17:28|1 Samuele 17:50|1 Samuele, capitolo 17
Un parente fa notare alla regina che forse è salita al trono proprio per quel momento|Ester 4:14|Ester 4:1|Ester 4:8|Ester 4:16|Ester, capitolo 4
Una giovane accetta ciò che l'angelo le ha annunciato e si dichiara serva del Signore|Luca 1:38|Luca 1:13|Luca 1:28|Luca 1:63|Luca, capitolo 1
Nonostante il divieto, un uomo continua a pregare tre volte al giorno|Daniele 6:10|Daniele 6:3|Daniele 6:16|Daniele 6:22|Daniele, capitolo 6`,
`Un uomo cammina con Dio e poi non si trova più, perché Dio lo ha preso con sé|Genesi 5:24|Genesi 4:26|Genesi 5:27|Genesi 6:9|Il libro della Genesi
Dopo una notte di lotta, un uomo non vuole lasciare andare l'altro senza una benedizione|Genesi 32:26|Genesi 28:16|Genesi 33:4|Genesi 35:10|Il libro della Genesi
Una madre racconta: era proprio questo il bambino che aveva chiesto in preghiera|1 Samuele 1:27|1 Samuele 1:13|1 Samuele 2:19|1 Samuele 3:1|Il primo libro di Samuele
Un profeta svela al re che il colpevole della storia è proprio lui|2 Samuele 12:7|2 Samuele 7:12|2 Samuele 18:33|2 Samuele 24:10|Il secondo libro di Samuele
Dio definisce un persecutore uno strumento scelto per portare il suo nome|Atti 9:15|Atti 4:36|Atti 8:31|Atti 11:24|Il libro degli Atti
Un discepolo chiede di ricevere una parte doppia dello spirito del suo maestro|2 Re 2:9|2 Re 4:2|2 Re 5:10|2 Re 6:17|Il secondo libro dei Re`,
`Un uomo chiamato da Dio obietta: la sua famiglia è la più povera e lui è il più piccolo|Giudici 6:15|Giudici 11:1|Giosuè 1:9|Rut 2:10|I libri di Giosuè, Giudici e Rut
A ottantacinque anni un uomo si sente forte come quando era esploratore|Giosuè 14:11|Giosuè 24:29|Giudici 1:13|Rut 4:15|I libri di Giosuè, Giudici e Rut
Alla fine della vita, un apostolo dice di avere combattuto bene, finito la corsa e conservato la fede|2 Timoteo 4:7|1 Corinzi 9:24|Filippesi 3:14|1 Timoteo 6:12|Una lettera di Paolo
Dopo il terremoto e il fuoco, un profeta sente soltanto un suono leggero|1 Re 19:12|1 Re 17:4|1 Re 18:38|2 Re 2:11|I due libri dei Re
Paolo ricorda la fede sincera di una nonna e di una madre|2 Timoteo 1:5|2 Timoteo 3:15|1 Timoteo 4:12|Tito 1:5|Le lettere di Paolo a Timoteo e a Tito
Un uomo riconosce che prima di Dio aveva solo sentito parlare, mentre ora lo ha visto|Giobbe 42:5|Giobbe 19:25|Salmo 34:8|Proverbi 30:5|I libri poetici, da Giobbe al Cantico dei cantici`], [
`Dio chiede di togliersi i sandali, perché quel luogo è santo|Esodo 3:5|Esodo 3:2|Esodo 3:8|Esodo 3:12|Esodo, capitolo 3
Le trombe suonano, il popolo grida e le mura crollano|Giosuè 6:20|Giosuè 6:4|Giosuè 6:10|Giosuè 6:26|Giosuè, capitolo 6
Camminando per la città, un apostolo ha visto un altare dedicato a un dio che nessuno conosce|Atti 17:23|Atti 17:11|Atti 17:18|Atti 17:34|Atti, capitolo 17
Il popolo dà un nome al cibo bianco del deserto, che sa di focaccia al miele|Esodo 16:31|Esodo 16:3|Esodo 16:18|Esodo 16:33|Esodo, capitolo 16
Gesù promette un'acqua che toglie la sete per sempre e diventa una sorgente|Giovanni 4:14|Giovanni 4:6|Giovanni 4:9|Giovanni 4:24|Giovanni, capitolo 4
Le porte della città sono perle, una per ciascuna, e la piazza è d'oro|Apocalisse 21:21|Apocalisse 21:2|Apocalisse 21:12|Apocalisse 21:16|Apocalisse, capitolo 21`,
`Dopo un sogno, un uomo ha paura e chiama quel posto casa di Dio e porta del cielo|Genesi 28:17|Genesi 11:9|Genesi 19:26|Genesi 35:19|Il libro della Genesi
Dio mette nelle nuvole il segno del suo patto con la terra|Genesi 9:13|Genesi 1:16|Genesi 8:4|Genesi 15:5|Il libro della Genesi
Chi era stato morso guardava un oggetto di bronzo e restava in vita|Numeri 21:9|Numeri 13:23|Numeri 17:8|Numeri 20:11|Il libro dei Numeri
Trecento uomini ricevono trombe, brocche vuote e fiaccole|Giudici 7:16|Giudici 3:31|Giudici 15:15|Giudici 16:3|Il libro dei Giudici
Gesù chiede a un pescatore di andare al largo e di calare le reti|Luca 5:4|Luca 8:24|Luca 19:4|Luca 21:2|Il Vangelo di Luca
Per paura degli scogli i marinai gettano quattro ancore da poppa e aspettano il giorno|Atti 27:29|Atti 20:9|Atti 27:14|Atti 28:3|Il libro degli Atti`,
`Un pezzo di legno gettato nell'acqua fa tornare a galla il ferro di una scure|2 Re 6:6|1 Re 17:14|2 Re 4:6|2 Re 20:7|I due libri dei Re
Una pietra viene messa in piedi per ricordare che fin lì il Signore ha dato soccorso|1 Samuele 7:12|1 Samuele 17:40|2 Samuele 6:6|2 Samuele 18:18|I due libri di Samuele
Dio chiede al profeta se quelle ossa possano tornare a vivere|Ezechiele 37:3|Isaia 6:6|Geremia 13:7|Daniele 5:5|I profeti maggiori, da Isaia a Daniele
L'elenco di ciò che era nell'arca: il vaso d'oro con la manna, il bastone fiorito e le tavole|Ebrei 9:4|Ebrei 11:30|1 Corinzi 10:4|1 Pietro 3:20|Una lettera del Nuovo Testamento
Dio promette a Mosè di incontrarlo sopra il coperchio dell'arca, fra i due cherubini|Esodo 25:22|Esodo 40:34|Numeri 10:35|Deuteronomio 10:5|I primi cinque libri della Bibbia
Un albero dà frutto ogni mese e le sue foglie servono a guarire le nazioni|Apocalisse 22:2|Apocalisse 2:7|Apocalisse 4:6|Apocalisse 7:9|L'ultimo libro della Bibbia`]];

const LEVEL_IDS = ['semplice', 'intermedio', 'esperto'];
const TYPES = {
  diretta: ([question, right, w1, w2, w3, ref, note]) => ({ question, options: [right, w1, w2, w3], ref, note }),
  chi: ([right, w1, w2, w3, ref, ...clues]) => ({ options: [right, w1, w2, w3], ref, clues }),
  ordine: ([question, ref, ...options]) => ({ question, ref, options }),
  verso: ([question, right, w1, w2, w3, where]) => ({ question, options: [right, w1, w2, w3], ref: right, where }),
  intruso: ([odd, a, b, c, ref, note]) => ({ options: [odd, a, b, c], ref, note })
};
const byLevel = (src, i) => Array.isArray(src) ? src[i].split('\n') : src.split('\n').slice(i * 2, i * 2 + 2);
// Dai testi alle prove: serve anche a questions.en.js, così le due lingue hanno le stesse prove con gli stessi id
function build(stages, sources, events) {
  const items = {}; // items[tipo][area][livello] = [prove]
  Object.entries({ diretta: [stages.map(s => s.q), ...sources.diretta], chi: sources.chi, ordine: sources.ordine, intruso: sources.intruso, verso: sources.verso }).forEach(([type, [first, ...more]]) => {
    items[type] = first.map((src, area) => Object.fromEntries(LEVEL_IDS.map((level, i) => {
      const lines = byLevel(src, i).concat(...more.map(m => byLevel(m[area], i)));
      return [level, lines.map((l, n) => ({ id: `${type}-${area}-${level}-${n}`, type, area, level, ...TYPES[type](l.split('|')) }))];
    })));
  });
  return { events, areas: stages.map(({ name, topic, icon }) => ({ name, topic, icon })), items };
}
// SORPRESE LUNGO LA STRADA. Una voce per riga, si possono aggiungere o togliere liberamente.
const lines = t => t.split('\n');
const events = {
  // Passi da trovare e leggere ad alta voce
  corsa: lines(`Sofonia 3:17
Michea 6:8
Rut 1:16
Lamentazioni 3:22-23
Neemia 8:10
2 Timoteo 1:7
Abacuc 3:18
Ebrei 4:12
Zaccaria 4:6
Ecclesiaste 4:12
Tito 3:5
Naum 1:7
Ester 4:14
3 Giovanni 4
Esdra 7:10
Filippesi 4:13
Salmo 46:1
Isaia 40:31
Aggeo 2:4
Ebrei 11:1
Lamentazioni 3:22
Colossesi 3:16
Abdia 21
Giacomo 1:5
2 Cronache 7:14
Romani 8:28
Sofonia 3:17
1 Pietro 5:7`),
  // Scene da mimare senza parlare
  mimo: lines(`Davide affronta Goliat
Noè fa entrare gli animali nell'arca
Giona e il grande pesce
Zaccheo sale sul sicomoro
Sansone abbatte le colonne
Mosè davanti al pruno ardente
Daniele nella fossa dei leoni
Elia nutrito dai corvi
Balaam e l'asina che parla
Pietro cammina sull'acqua
Il figlio prodigo tra i maiali
Eutico si addormenta alla finestra
Il buon Samaritano soccorre il ferito
Il giro attorno alle mura di Gerico
Adamo dà un nome agli animali
Gedeone e il vello di lana
Giacobbe lotta fino all'alba
Mosè tiene le mani alzate durante la battaglia
La vedova riempie i vasi di olio
Naaman si immerge sette volte nel Giordano
Gesù calma la tempesta
La donna cerca la moneta perduta
Quattro amici calano un malato dal tetto
Paolo scuote la vipera nel fuoco
Il pastore ritrova la pecora perduta
Giuseppe interpreta i sogni del faraone
Gesù lava i piedi ai discepoli
Neemia ricostruisce le mura`),
  // Categorie per la catena: decide l'animatore se la parola vale
  catena: lines(`Libri della Bibbia
Donne della Bibbia
Animali nominati nella Bibbia
Miracoli di Gesù
Parabole di Gesù
Città e paesi della Bibbia
Re di Israele e di Giuda
Profeti
Cibi e bevande nominati nella Bibbia
Mestieri nominati nella Bibbia
Monti, fiumi e laghi della Bibbia
Piante e alberi nominati nella Bibbia
Oggetti nominati nella Bibbia
Persone che hanno incontrato Gesù
Persone nominate nella Genesi
Persone nominate negli Atti`),
  // Elenchi da completare tutti insieme: titolo|riferimento|voci
  coro: lines(`I dodici apostoli|Matteo 10:2-4|Pietro|Andrea|Giacomo di Zebedeo|Giovanni|Filippo|Bartolomeo|Tommaso|Matteo|Giacomo d'Alfeo|Taddeo|Simone|Giuda Iscariota
Le dieci piaghe d'Egitto|Esodo 7–12|Sangue|Rane|Zanzare|Mosche|Morte del bestiame|Ulceri|Grandine|Locuste|Tenebre|Morte dei primogeniti
I dodici figli di Giacobbe|Genesi 35:23-26|Ruben|Simeone|Levi|Giuda|Issacar|Zabulon|Giuseppe|Beniamino|Dan|Neftali|Gad|Ascer
Il frutto dello Spirito|Galati 5:22-23|Amore|Gioia|Pace|Pazienza|Benevolenza|Bontà|Fedeltà|Mansuetudine|Autocontrollo
Le sette chiese dell'Apocalisse|Apocalisse 1:11|Efeso|Smirne|Pergamo|Tiatiri|Sardi|Filadelfia|Laodicea
I dodici profeti minori|Da Osea a Malachia|Osea|Gioele|Amos|Abdia|Giona|Michea|Naum|Abacuc|Sofonia|Aggeo|Zaccaria|Malachia
A chi scrisse Paolo?|Da Romani a Filemone|Romani|Corinzi|Galati|Efesini|Filippesi|Colossesi|Tessalonicesi|Timoteo|Tito|Filemone
I libri storici|Da Giosuè a Ester|Giosuè|Giudici|Rut|1 Samuele|2 Samuele|1 Re|2 Re|1 Cronache|2 Cronache|Esdra|Neemia|Ester
Gli ultimi libri della Bibbia|Da Ebrei ad Apocalisse|Ebrei|Giacomo|1 Pietro|2 Pietro|1 Giovanni|2 Giovanni|3 Giovanni|Giuda|Apocalisse
Gli arredi del tabernacolo|Esodo 25–30|L'arca|La tavola dei pani|Il candelabro|L'altare degli olocausti|L'altare dei profumi|La conca di bronzo|La cortina`).map(l => { const [title, ref, ...items] = l.split('|'); return { title, ref, items }; })
};
const bank = build(STAGES, { diretta: [DIRETTE_2, DIRETTE_3], chi: [CHI, CHI_2, CHI_3], ordine: [ORDINE, ORDINE_2, ORDINE_3], intruso: [INTRUSO, INTRUSO_2, INTRUSO_3], verso: [VERSO] }, events);
bank.build = build;
if (typeof module !== 'undefined') module.exports = bank; else root.BANK = bank;
})(typeof window !== 'undefined' ? window : globalThis);
