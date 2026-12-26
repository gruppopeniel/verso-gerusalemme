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
Come si chiamava il padre di Abraamo?|Tera|Nacor|Aran|Sem|Genesi 11:27|Tera ebbe tre figli: Abramo, Nacor e Aran.
Quale giudice d'Israele era mancino?|Eud|Otniel|Iefte|Samgar|Giudici 3:15|Eud liberò Israele dall'oppressione di Eglon, re di Moab.
Quanti anni aveva Ioas quando diventò re di Giuda?|7|8|12|16|2 Cronache 24:1|Era stato nascosto nella casa di Dio e protetto dal sacerdote Ieoiada.
Chi uccise Sisera, capo dell'esercito cananeo?|Iael|Debora|Barac|Dalila|Giudici 4:21|Come annunciato da Debora, la vittoria andò a una donna.
Quale artigiano fu riempito dello Spirito di Dio per i lavori del tabernacolo?|Besaleel|Itamar|Caleb|Core|Esodo 31:2-5|Dio gli diede abilità e intelligenza per ogni sorta di lavori.
Quale profetessa fu consultata quando Giosia ritrovò il libro della legge?|Culda|Debora|Maria|Anna|2 Re 22:14|Il re Giosia si umiliò davanti alla parola di Dio.
Quanti anni visse Metusela?|969|930|950|912|Genesi 5:27|È la vita più lunga riportata nella Bibbia.
Quale nome portava Giosuè prima che Mosè glielo cambiasse?|Osea|Eleazar|Caleb|Fineas|Numeri 13:16|Osea, figlio di Nun, era uno dei dodici esploratori.
Quale re di Persia permise agli esuli di tornare a ricostruire il tempio?|Ciro|Dario|Artaserse|Assuero|Esdra 1:1-3|Dio destò lo spirito di Ciro, compiendo la parola data a Geremia.`,
`Quale re di Giuda morì con una malattia ai piedi, dopo aver cercato i medici e non il Signore?|Asa|Ioas|Uzzia|Ieoram|2 Cronache 16:12-13|All'inizio del regno si era invece appoggiato con fiducia a Dio.
Quale generale fu ucciso da Ioab presso la porta di Ebron?|Abner|Amasa|Assalonne|Uria|2 Samuele 3:27|Ioab vendicò così la morte del fratello Asael.
Quale re d'Israele regnò soltanto sette giorni?|Zimri|Tibni|Ela|Omri|1 Re 16:15-18|Aveva preso il potere con una congiura e morì nell'incendio del palazzo.
Quale giudice uccise seicento Filistei con un pungolo da buoi?|Samgar|Sansone|Eud|Tola|Giudici 3:31|La Bibbia gli dedica appena un versetto, più un cenno nel canto di Debora.
Come si chiamavano le due levatrici che disubbidirono al faraone?|Sifra e Pua|Ada e Silla|Bila e Zilpa|Orpa e Rut|Esodo 1:15-17|Temettero Dio e lasciarono vivere i bambini.
Quale figlio di Saul fu proclamato re da Abner?|Is-Boset|Mefiboset|Gionatan|Malchisua|2 Samuele 2:8-9|Regnò su Israele mentre Davide regnava su Giuda.
Quale sacerdote fermò un flagello intervenendo con una lancia?|Fineas|Eleazar|Itamar|Abiatar|Numeri 25:7-8|Era nipote di Aaronne.
Quale re d'Israele era riconoscibile perché guidava il carro all'impazzata?|Ieu|Omri|Acazia|Baasa|2 Re 9:20|La sentinella lo riconobbe da lontano.
Quale popolo ingannò Giosuè con pane ammuffito e abiti logori?|I Gabaoniti|I Gebusei|Gli Amalechiti|Gli Edomiti|Giosuè 9:3-15|Israele fece un patto senza consultare il Signore.
Quale donna usurpò il trono di Giuda per circa sei anni?|Atalia|Izebel|Maaca|Micol|2 Re 11:1-3|Il piccolo Ioas fu nascosto nel tempio e si salvò.`] },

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
Quale parola compare due volte nella scritta sulla parete al banchetto di Baldassar?|Mené|Tekel|Peres|Sela|Daniele 5:25-26|Dio aveva contato i giorni di quel regno.
Per quanti anni Geremia annunciò la servitù a Babilonia?|70|40|50|120|Geremia 25:11|Dio promise anche che poi avrebbe ricondotto il suo popolo.
Chi scriveva le parole dettate da Geremia?|Baruc|Esdra|Safan|Sofonia|Geremia 36:4|Il re bruciò il rotolo, ma Baruc ne scrisse un altro.
Quale profeta vide quattro carri uscire tra due monti di bronzo?|Zaccaria|Aggeo|Malachia|Naum|Zaccaria 6:1|È una delle visioni notturne ricevute dal profeta.
Quale profeta scrisse che il giusto vivrà per la fede?|Abacuc|Naum|Sofonia|Malachia|Abacuc 2:4; Romani 1:17|Paolo riprende queste parole nella lettera ai Romani.`,
`Quale re bruciò il rotolo delle profezie di Geremia?|Ioiachim|Sedechia|Ioacaz|Manasse|Geremia 36:22-23|Lo tagliò pezzo per pezzo e lo gettò nel braciere.
Quale falso profeta spezzò il giogo dal collo di Geremia?|Anania|Pascur|Semaia|Acab|Geremia 28:10|Aveva promesso una liberazione entro due anni.
Quale figlio di Isaia aveva un nome che significa «un residuo tornerà»?|Sear-Iasub|Emmanuele|Maer-Salal-Cas-Baz|Eliachim|Isaia 7:3|Accompagnò il padre all'incontro con il re Acaz.
Come si chiamava la prima delle figlie nate a Giobbe dopo la prova?|Iemima|Chesia|Cheren-Appuc|Dina|Giobbe 42:14-15|Le tre figlie ricevettero un'eredità insieme ai fratelli.
Quale amico di Giobbe prende la parola per primo?|Elifaz|Bildad|Zofar|Eliu|Giobbe 4:1|Era di Teman.
A chi sono attribuite le parole di Proverbi 30?|Agur|Lemuel|Asaf|Eman|Proverbi 30:1|Agur chiede a Dio di non dargli né povertà né ricchezza.
Quale angelo spiegò a Daniele la visione del montone e del capro?|Gabriele|Michele|Un serafino|Un cherubino|Daniele 8:16|Secoli dopo Luca lo nomina negli annunci a Zaccaria e a Maria.
Di quale metallo erano il ventre e le cosce della statua sognata da Nabucodonosor?|Bronzo (o rame)|Argento|Ferro|Oro|Daniele 2:32|La testa era d'oro, il petto d'argento e le gambe di ferro.
Di quale località era originario Amos?|Tecoa|Anatot|Moreset|Elcos|Amos 1:1|Si trovava in Giuda, ma Amos fu mandato a profetizzare in Israele.
Quale nome fu dato alla figlia di Osea, con il significato di «non compatita»?|Lo-Ruama|Gomer|Oola|Ooliba|Osea 1:6|Dio promise poi di mostrare di nuovo compassione.`] },

{ name: 'Gesù', topic: 'Vita e insegnamenti nei Vangeli', icon: 'boat', q: [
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
Chi era imperatore quando Giovanni Battista iniziò a predicare?|Tiberio|Augusto|Claudio|Nerone|Luca 3:1-2|Era il quindicesimo anno del suo impero.`,
`Come si chiamava la moglie di Cuza, che sosteneva il ministero di Gesù?|Giovanna|Susanna|Salome|Marta|Luca 8:3|Suo marito era amministratore di Erode.
Chi era tetrarca dell'Abilene quando iniziò a predicare Giovanni Battista?|Lisania|Filippo|Erode|Areta|Luca 3:1|Luca colloca il racconto con precisione nella storia.
Quale soprannome diede Gesù a Giacomo e Giovanni?|Boanerghes|Didimo|Zelota|Barsabba|Marco 3:17|Significa figli del tuono.
Di quale città erano Filippo, Andrea e Pietro?|Betsaida|Cafarnao|Cana|Corazin|Giovanni 1:44|Gesù la rimproverò perché non si era ravveduta.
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
Chi era il marito della profetessa Debora?|Lappidot|Barac|Eber|Manoà|Giudici 4:4|Debora era giudice d'Israele in quel tempo.`,
`Come si chiamava il padre di Giosuè?|Nun|Gefunne|Cur|Amram|Esodo 33:11|Giosuè apparteneva alla tribù di Efraim.
Come si chiamava la nutrice di Rebecca?|Debora|Bila|Zilpa|Ada|Genesi 35:8|Fu sepolta sotto una quercia presso Betel.
Chi lanciò pietre e maledizioni contro Davide in fuga?|Simei|Siba|Aitofel|Seba|2 Samuele 16:5-13|Davide impedì ad Abisai di ucciderlo.
Quale figlio di Gionatan era zoppo da entrambi i piedi?|Mefiboset|Is-Boset|Mica|Obed|2 Samuele 4:4; 9:6-7|Davide lo accolse per sempre alla sua tavola.
Quale Edomita uccise i sacerdoti di Nob?|Doeg|Uria|Abisai|Adad|1 Samuele 22:18|Le guardie di Saul si erano rifiutate di colpirli.
Come si chiamava la madre di Assalonne?|Maaca|Agghit|Abigail|Ainoam|2 Samuele 3:3|Era figlia di Talmai, re di Ghesur.
Quale anziano di Galaad rifornì Davide durante la fuga?|Barzillai|Cusai|Ittai|Achis|2 Samuele 19:31-32|Aveva ottant'anni e rifiutò gli onori della corte.
Chi è ricordato nella Genesi come artefice di strumenti di rame e di ferro?|Tubal-Cain|Iubal|Iabal|Metusael|Genesi 4:22|Suo fratellastro Iubal è legato invece alla musica.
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
Come si chiamavano le due colonne del tempio di Salomone?|Iachin e Boaz|Urim e Tummim|Ebal e Gherizim|Pison e Ghion|1 Re 7:21|Stavano davanti al portico del tempio.
Quanti cubiti era alta la forca preparata da Aman?|50|20|30|100|Ester 5:14; 7:9-10|Aman l'aveva preparata per Mardocheo, ma vi fu appeso lui.
In quale porto Paolo si fece radere il capo per un voto?|Cencrea|Troas|Mileto|Assos|Atti 18:18|Era il porto orientale di Corinto.
Presso quale torrente Elia fu nutrito dai corvi?|Cherit|Chison|Iabboc|Besor|1 Re 17:3-6|Quando il torrente si seccò, Dio lo mandò a Sarepta.
Quale insegna portava la nave su cui Paolo lasciò Malta?|I Dioscuri (Castore e Polluce)|Artemide|Zeus|Ermes|Atti 28:11|Era una nave di Alessandria che aveva svernato nell'isola.`] }
];


// CHI SONO? risposta|sbagliata|sbagliata|sbagliata|riferimento|indizio 1 (difficile) … indizio 5 (facile)
// Per ogni area, nell'ordine: 2 semplici, 2 intermedi, 2 esperti. Lo stesso vale per le prove che seguono.
const CHI = [
`Gedeone|Sansone|Barac|Iefte|Giudici 6–8|La mia famiglia era la più povera di Manasse|Ero nascosto in uno strettoio quando un angelo mi chiamò|Mi fu dato anche il nome Ierubbaal|Chiesi un segno con un vello di lana|Vinsi con trecento uomini, trombe e brocche
Salomone|Davide|Roboamo|Ezechia|2 Samuele 12:24-25; 1 Re 3–11|Il profeta Natan mi chiamò anche Iedidia|Mia madre era Bat-Seba|Ricevetti legname da Chiram, re di Tiro|Una regina venne da lontano a mettermi alla prova|Costruii il tempio di Gerusalemme
Iefte|Gedeone|Sansone|Eud|Giudici 11–12|I miei fratelli mi cacciarono di casa|Vissi nel paese di Tob|Gli anziani di Galaad vennero a cercarmi|Combattei contro gli Ammoniti|Feci un voto che coinvolse mia figlia
Esdra|Neemia|Zorobabele|Aggeo|Esdra 7–10; Neemia 8|Discendevo da Aaronne|Proclamai un digiuno presso il fiume Aava|Artaserse mi affidò una lettera|Ero uno scriba esperto nella legge di Mosè|Lessi la legge al popolo dal mattino a mezzogiorno
Micaia|Elia|Natan|Sedechia|1 Re 22|Sono figlio di Imla|Il re diceva di odiarmi|Vidi Israele disperso come pecore senza pastore|Un altro profeta mi schiaffeggiò|Annunciai ad Acab la sconfitta a Ramot di Galaad
Ieoiada|Abiatar|Sadoc|Eli|2 Re 11–12; 2 Cronache 22–24|Vissi centotrenta anni|Fui sepolto con i re, pur non essendo re|Mia moglie salvò un bambino della famiglia reale|Ero sacerdote al tempo di Atalia|Misi la corona sul capo del piccolo Ioas`,
`Giona|Naum|Abdia|Osea|Giona 1–4|Sono figlio di Amittai|Pagai il prezzo di un viaggio sbagliato|Dormivo durante una tempesta|Mi arrabbiai per una pianta seccata|Passai tre giorni nel ventre di un pesce
Ezechiele|Geremia|Daniele|Zaccaria|Ezechiele 1–37|Ero un sacerdote, figlio di Buzi|Vivevo tra i deportati presso il fiume Chebar|Mangiai un rotolo dolce come il miele|Fui posto come sentinella per Israele|Vidi delle ossa secche riprendere vita
Osea|Amos|Gioele|Michea|Osea 1–3|Sono figlio di Beeri|Profetizzai ai tempi di Uzzia|Chiamai il mio primo figlio Izreel|Ricomprai mia moglie con argento e orzo|Sposai Gomer
Aggeo|Malachia|Zaccaria|Sofonia|Aggeo 1–2|Parlai nel secondo anno del re Dario|Invitai il popolo a riflettere sulla propria condotta|Parlai di salari messi in una borsa forata|Incoraggiai Zorobabele e il sommo sacerdote Giosuè|Dissi di salire sui monti a prendere legname per la casa di Dio
Eliu|Bildad|Zofar|Elifaz|Giobbe 32–37|Sono figlio di Barachel|Appartengo alla famiglia di Ram|Aspettai a parlare per rispetto dell'età|Ero più giovane degli altri|Mi adirai contro Giobbe e contro i suoi tre amici
Asaf|Eman|Etan|Agur|1 Cronache 6:39; 16:4-7; Salmi 73–83|Sono figlio di Berechia|Appartenevo ai Leviti|Suonavo i cembali|Davide mi affidò la lode davanti all'arca|Dodici salmi portano il mio nome`,
`Zaccheo|Matteo|Bartimeo|Nicodemo|Luca 19:1-10|Ero ricco|Abitavo a Gerico|Dirigevo gli esattori delle imposte|Promisi di restituire quattro volte tanto|Salii su un albero perché ero piccolo di statura
Marta|Maria di Betania|Elisabetta|Giovanna|Luca 10:38-42; Giovanni 11|Accolsi Gesù in casa mia|Vivevo a Betania|Confessai che Gesù è il Cristo, il Figlio di Dio|Mio fratello fu risuscitato|Ero presa da molte faccende mentre mia sorella ascoltava
Nicodemo|Giuseppe d'Arimatea|Gamaliele|Caiafa|Giovanni 3; 7:50-51; 19:39|Ero un capo dei Giudei|Chiesi che Gesù fosse ascoltato prima di essere giudicato|Portai circa cento libbre di mirra e aloe|Non capivo come si potesse nascere di nuovo|Andai da Gesù di notte
Simeone|Zaccaria|Giuseppe|Eli|Luca 2:25-35|Vivevo a Gerusalemme|Ero giusto e timorato di Dio|Aspettavo la consolazione d'Israele|Sapevo che avrei visto il Cristo prima di morire|Presi il bambino Gesù tra le braccia nel tempio
Cleopa|Natanaele|Malco|Giairo|Luca 24:13-35|Parlavo di fatti dolorosi con un amico|Chiesi a uno straniero se fosse l'unico a non sapere|Raccontai ciò che le donne avevano detto del sepolcro|Il cuore mi ardeva ascoltando le Scritture|Camminavo verso Emmaus
Natanaele|Filippo|Andrea|Tommaso|Giovanni 1:45-51; 21:2|Ero di Cana di Galilea|Fui presente alla pesca dopo la risurrezione|Gesù mi definì un Israelita senza falsità|Dubitai che da Nazaret venisse qualcosa di buono|Gesù mi vide sotto il fico`,
`Stefano|Filippo|Giacomo|Barnaba|Atti 6–7|Fui scelto tra sette uomini|Ero pieno di grazia e di potenza|Il mio volto sembrò quello di un angelo|Ripercorsi la storia d'Israele davanti al Sinedrio|Fui lapidato mentre pregavo per i miei uccisori
Timoteo|Tito|Sila|Luca|Atti 16:1-3; 2 Timoteo 1:5; 3:15|Mio padre era greco|A Listra parlavano bene di me|Conoscevo le Scritture fin da bambino|Mia madre si chiamava Eunice|Paolo mi scrisse due lettere
Apollo|Sila|Tito|Crispo|Atti 18:24-28; 1 Corinzi 3:6|Ero nato ad Alessandria|Ero eloquente e forte nelle Scritture|Conoscevo soltanto il battesimo di Giovanni|Aquila e Priscilla mi spiegarono meglio la via di Dio|Paolo scrisse: lui ha piantato, io ho annaffiato
Tabita|Lidia|Febe|Rode|Atti 9:36-42|Abitavo a Ioppe|Facevo molte opere buone|Confezionavo tuniche e vesti|Le vedove piansero la mia morte|Pietro pregò e tornai in vita
Epafrodito|Epafra|Tichico|Onesimo|Filippesi 2:25-30; 4:18|Paolo mi chiamò suo compagno d'armi|Mi dispiaceva che i miei sapessero della mia malattia|Fui vicino alla morte|Rischiai la vita per il servizio|Portai a Paolo i doni dei Filippesi
Anania di Damasco|Giuda di Damasco|Barnaba|Agabo|Atti 9:10-19; 22:12|Tutti i Giudei del luogo parlavano bene di me|Il Signore mi parlò in visione|Avevo paura di incontrare un uomo|Andai nella via Diritta|Imposi le mani a Saulo, che riacquistò la vista`,
`Rut|Ester|Naomi|Rachele|Rut 1–4|Ero straniera in Israele|Rimasi vedova|Lasciai il paese di Moab|Spigolai in un campo d'orzo|Sposai Boaz
Giuseppe|Beniamino|Daniele|Mosè|Genesi 30:22-24; 37–50|Mia madre era stata a lungo sterile|Fui accusato ingiustamente e incarcerato|Ebbi due figli: Manasse ed Efraim|Mio padre mi donò una veste speciale|Governai l'Egitto durante la carestia
Abigail|Micol|Bat-Seba|Ainoam|1 Samuele 25|Ero saggia e di bell'aspetto|Preparai in fretta pani, vino e fichi|Il mio primo marito era duro e malvagio|Fermai Davide prima che si vendicasse|Mio marito si chiamava Nabal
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
Tabita|Lazzaro|La figlia di Giairo|Il figlio della vedova di Nain|Atti 9:40; Luca 7–8; Giovanni 11|Gli altri furono risuscitati da Gesù; Tabita tornò in vita quando Pietro pregò.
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
`Cedron|Carmelo|Nebo|Tabor|Giovanni 18:1|Gli altri sono monti; il Cedron è un torrente.
Il trono d'avorio|Il candelabro|La mensa dei pani|L'altare dei profumi|Esodo 25; 30; 1 Re 10:18|Gli altri erano nel tabernacolo; il trono fu costruito da Salomone.
Gerico|Gaza|Gat|Asdod|Giosuè 13:3|Le altre erano città dei Filistei.
Giordano|Pison|Ghion|Eufrate|Genesi 2:10-14|Gli altri sono fiumi legati al giardino di Eden.
Betel|Ebron|Sichem|Chedes|Giosuè 20:7|Le altre erano città di rifugio.
La porta Bella|La porta delle Pecore|La porta dei Pesci|La porta del Letame|Neemia 3; Atti 3:2|Le altre sono porte ricostruite al tempo di Neemia; la porta Bella è nel racconto di Atti.`];

const LEVEL_IDS = ['semplice', 'intermedio', 'esperto'];
const TYPES = {
  diretta: ([question, right, w1, w2, w3, ref, note]) => ({ question, options: [right, w1, w2, w3], ref, note }),
  chi: ([right, w1, w2, w3, ref, ...clues]) => ({ options: [right, w1, w2, w3], ref, clues }),
  ordine: ([question, ref, ...options]) => ({ question, ref, options }),
  intruso: ([odd, a, b, c, ref, note]) => ({ options: [odd, a, b, c], ref, note })
};
const items = {}; // items[tipo][area][livello] = [prove]
Object.entries({ diretta: STAGES.map(s => s.q), chi: CHI, ordine: ORDINE, intruso: INTRUSO }).forEach(([type, areas]) => {
  items[type] = areas.map((src, area) => Object.fromEntries(LEVEL_IDS.map((level, i) => {
    const lines = Array.isArray(src) ? src[i].split('\n') : src.split('\n').slice(i * 2, i * 2 + 2);
    return [level, lines.map((l, n) => ({ id: `${type}-${area}-${level}-${n}`, type, area, level, ...TYPES[type](l.split('|')) }))];
  })));
});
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
Filippesi 4:13`),
  // Scene da mimare senza parlare
  mimo: lines(`Davide affronta Golia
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
Gedeone e il vello di lana`),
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
Mestieri nominati nella Bibbia`),
  // Elenchi da completare tutti insieme: titolo|riferimento|voci
  coro: lines(`I dodici apostoli|Matteo 10:2-4|Pietro|Andrea|Giacomo di Zebedeo|Giovanni|Filippo|Bartolomeo|Tommaso|Matteo|Giacomo d'Alfeo|Taddeo|Simone|Giuda Iscariota
Le dieci piaghe d'Egitto|Esodo 7–12|Sangue|Rane|Zanzare|Mosche|Morte del bestiame|Ulceri|Grandine|Locuste|Tenebre|Morte dei primogeniti
I dodici figli di Giacobbe|Genesi 35:23-26|Ruben|Simeone|Levi|Giuda|Issacar|Zabulon|Giuseppe|Beniamino|Dan|Neftali|Gad|Aser
Il frutto dello Spirito|Galati 5:22-23|Amore|Gioia|Pace|Pazienza|Benevolenza|Bontà|Fedeltà|Mansuetudine|Autocontrollo
Le sette chiese dell'Apocalisse|Apocalisse 1:11|Efeso|Smirne|Pergamo|Tiatiri|Sardi|Filadelfia|Laodicea
I dodici profeti minori|Da Osea a Malachia|Osea|Gioele|Amos|Abdia|Giona|Michea|Naum|Abacuc|Sofonia|Aggeo|Zaccaria|Malachia
A chi scrisse Paolo?|Da Romani a Filemone|Romani|Corinzi|Galati|Efesini|Filippesi|Colossesi|Tessalonicesi|Timoteo|Tito|Filemone`).map(l => { const [title, ref, ...items] = l.split('|'); return { title, ref, items }; })
};
const bank = { events, areas: STAGES.map(({ name, topic, icon }) => ({ name, topic, icon })), items };
if (typeof module !== 'undefined') module.exports = bank; else root.BANK = bank;
})(typeof window !== 'undefined' ? window : globalThis);
