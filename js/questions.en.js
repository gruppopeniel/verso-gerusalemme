// ENGLISH QUESTIONS. Same formats, same order and same number of lines as js/questions.js:
// line N here translates line N there, so a game can change language half-way through.
// The correct answer always comes first. Names follow common English Bibles (NIV, ESV); verses are never quoted word for word.
(function (root) {
const STAGES = [
{ name: 'The beginnings', topic: 'The Law and the historical books', icon: 'tree', q: [
`How old was Abraham when Isaac was born?|100|75|90|120|Genesis 21:5|God kept his promise when it seemed humanly impossible.
What did Solomon ask God for at Gibeon?|Wisdom to govern|Great riches|A long life|Victory over his enemies|1 Kings 3:5-14|God was pleased with the request and added riches and honour too.
What was the first plague of Egypt?|Water turned to blood|The frogs|The hail|The darkness|Exodus 7:20|The waters of the Nile were struck in front of Pharaoh.
With how many men did Gideon defeat the Midianites?|300|100|1,000|3,000|Judges 7:7|God reduced the army so that Israel would not boast of its own strength.
Who was the first king of Israel?|Saul|David|Solomon|Samuel|1 Samuel 10:24|Samuel presented him to the people at Mizpah.
Who led the rebuilding of the walls of Jerusalem?|Nehemiah|Ezra|Zerubbabel|Haggai|Nehemiah 2:17-18|Nehemiah, cupbearer to the king of Persia, encouraged the people to rebuild.
What was the name of Ruth's mother-in-law?|Naomi|Orpah|Hannah|Peninnah|Ruth 1:3-8|Ruth chose to stay with Naomi and to serve her God.
Which prophet anointed David as king?|Samuel|Nathan|Elijah|Gad|1 Samuel 16:13|People look at the outside, but God looks at the heart.
Who was taken up to heaven in a whirlwind?|Elijah|Elisha|Moses|Isaiah|2 Kings 2:11|A chariot and horses of fire separated him from Elisha.
For how many years did the Israelites eat manna?|40|7|12|70|Exodus 16:35|God provided every day until they reached the border of Canaan.`,
`In how many days were the walls of Jerusalem completed in Nehemiah's time?|52|40|70|120|Nehemiah 6:15|Even their enemies recognised that it was God's work.
What was the name of Abraham's father?|Terah|Nahor|Haran|Shem|Genesis 11:27|Terah had three sons: Abram, Nahor and Haran.
Which judge of Israel was left-handed?|Ehud|Othniel|Jephthah|Shamgar|Judges 3:15|Ehud freed Israel from the oppression of Eglon, king of Moab.
How old was Joash when he became king of Judah?|7|8|12|16|2 Chronicles 24:1|He had been hidden in the house of God and protected by the priest Jehoiada.
Who killed Sisera, commander of the Canaanite army?|Jael|Deborah|Barak|Delilah|Judges 4:21|As Deborah had announced, the victory went to a woman.
Which craftsman was filled with the Spirit of God for the work on the tabernacle?|Bezalel|Ithamar|Caleb|Korah|Exodus 31:2-5|God gave him skill and understanding for every kind of work.
Which prophetess was consulted when the book of the law was found in Josiah's time?|Huldah|Deborah|Miriam|Anna|2 Kings 22:14|King Josiah humbled himself before the word of God.
How many years did Methuselah live?|969|930|950|912|Genesis 5:27|It is the longest life recorded in the Bible.
What was Joshua's name before Moses changed it?|Hoshea|Eleazar|Caleb|Phinehas|Numbers 13:16|Hoshea, son of Nun, was one of the twelve spies.
Which king of Persia allowed the exiles to return and rebuild the temple?|Cyrus|Darius|Artaxerxes|Ahasuerus|Ezra 1:1-3|God stirred the spirit of Cyrus, fulfilling the word given to Jeremiah.`,
`Which king of Judah died of a foot disease, having turned to doctors and not to the Lord?|Asa|Joash|Uzziah|Jehoram|2 Chronicles 16:12-13|At the start of his reign, however, he had relied on God.
Which general was killed by Joab at the gate of Hebron?|Abner|Amasa|Absalom|Uriah|2 Samuel 3:27|In this way Joab avenged the death of his brother Asahel.
Which king of Israel reigned for only seven days?|Zimri|Tibni|Elah|Omri|1 Kings 16:15-18|He had seized power by conspiracy and died in the burning palace.
Which judge killed six hundred Philistines with an ox goad?|Shamgar|Samson|Ehud|Tola|Judges 3:31|The Bible gives him just one verse, plus a mention in Deborah's song.
What were the names of the two midwives who disobeyed Pharaoh?|Shiphrah and Puah|Adah and Zillah|Bilhah and Zilpah|Orpah and Ruth|Exodus 1:15-17|They feared God and let the children live.
Which son of Saul was proclaimed king by Abner?|Ish-bosheth|Mephibosheth|Jonathan|Malchishua|2 Samuel 2:8-9|He reigned over Israel while David reigned over Judah.
Which priest stopped a plague by using a spear?|Phinehas|Eleazar|Ithamar|Abiathar|Numbers 25:7-8|He was a grandson of Aaron.
Which king of Israel was recognisable because he drove his chariot like a madman?|Jehu|Omri|Ahaziah|Baasha|2 Kings 9:20|The watchman recognised him from a distance.
Which people deceived Joshua with mouldy bread and worn-out clothes?|The Gibeonites|The Jebusites|The Amalekites|The Edomites|Joshua 9:3-15|Israel made a treaty without consulting the Lord.
Which woman usurped the throne of Judah for about six years?|Athaliah|Jezebel|Maacah|Michal|2 Kings 11:1-3|Little Joash was hidden in the temple and survived.`] },

{ name: 'Wisdom and prophets', topic: 'Poetry and prophecy', icon: 'scroll', q: [
`Which prophet saw a valley full of dry bones?|Ezekiel|Daniel|Jeremiah|Zechariah|Ezekiel 37:1-10|God showed that he could give life back to his people.
To which city did Jonah try to flee?|Tarshish|Tyre|Caesarea|Damascus|Jonah 1:3|Jonah went the opposite way from Nineveh, but God reached him.
Who interpreted Nebuchadnezzar's dream of the great statue?|Daniel|Jeremiah|Ezra|Mordecai|Daniel 2:26-45|Daniel gave the glory to God, who reveals secrets.
Which prophet named Bethlehem as the birthplace of the future ruler?|Micah|Joel|Amos|Habakkuk|Micah 5:2; Matthew 2:5-6|The prophecy is recalled in the story of Jesus' birth.
Which book opens by declaring that everything is vanity?|Ecclesiastes|Proverbs|Job|Lamentations|Ecclesiastes 1:2|The book ends by calling us to fear God and keep his commandments.
Which prophet married Gomer?|Hosea|Amos|Joel|Nahum|Hosea 1:2-3|His family story pictures God's faithful love for Israel.
Which prophet was lowered into a cistern full of mud?|Jeremiah|Isaiah|Ezekiel|Micah|Jeremiah 38:6|He suffered because he faithfully announced the word of God.
What touched Isaiah's lips in his vision?|A burning coal|Oil|Water|A scroll|Isaiah 6:6-7|Once cleansed, Isaiah answered God's call.
Which is the longest psalm?|119|23|100|150|Psalm 119|It has 176 verses and is devoted to the word of God.
Which prophet's words did Peter quote on the day of Pentecost?|Joel|Malachi|Haggai|Jonah|Acts 2:16-17; Joel 2:28-32|Joel had announced that God would pour out his Spirit.`,
`What kind of trees did Amos tend before he prophesied?|Sycamore figs|Olive trees|Pomegranates|Palm trees|Amos 7:14-15|He was a herdsman: God took him while he was following the flock.
Which is the shortest psalm?|117|131|133|134|Psalm 117|In just two verses it calls all nations to praise God.
Which psalm is attributed to Moses?|90|1|23|110|Psalm 90|It is a prayer about how short life is and how eternal God is.
Which prophet wrote the shortest book in the Old Testament?|Obadiah|Haggai|Nahum|Joel|Obadiah 1|Its single chapter is addressed mainly to Edom.
How many children, sons and daughters together, did Job have after his trial?|10|7|12|14|Job 42:13|He had seven sons and three daughters.
Which word appears twice in the writing on the wall at Belshazzar's feast?|Mene|Tekel|Peres|Selah|Daniel 5:25-26|God had numbered the days of that kingdom.
For how many years did Jeremiah say they would serve Babylon?|70|40|50|120|Jeremiah 25:11|God also promised to bring his people back afterwards.
Who wrote down the words dictated by Jeremiah?|Baruch|Ezra|Shaphan|Zephaniah|Jeremiah 36:4|The king burned the scroll, but Baruch wrote another one.
Which prophet saw four chariots coming out between two bronze mountains?|Zechariah|Haggai|Malachi|Nahum|Zechariah 6:1|It is one of the night visions the prophet received.
Which prophet wrote that the righteous will live by faith?|Habakkuk|Nahum|Zephaniah|Malachi|Habakkuk 2:4; Romans 1:17|Paul takes up these words in his letter to the Romans.`,
`Which king burned the scroll of Jeremiah's prophecies?|Jehoiakim|Zedekiah|Jehoahaz|Manasseh|Jeremiah 36:22-23|He cut it up piece by piece and threw it into the fire.
Which false prophet broke the yoke from Jeremiah's neck?|Hananiah|Pashhur|Shemaiah|Ahab|Jeremiah 28:10|He had promised freedom within two years.
Which son of Isaiah had a name meaning "a remnant will return"?|Shear-jashub|Immanuel|Lo-ammi|Eliakim|Isaiah 7:3|He went with his father to meet King Ahaz.
What was the name of the first daughter born to Job after his trial?|Jemimah|Keziah|Keren-happuch|Dinah|Job 42:14-15|The three daughters received an inheritance along with their brothers.
Which of Job's friends speaks first?|Eliphaz|Bildad|Zophar|Elihu|Job 4:1|He came from Teman.
To whom are the words of Proverbs 30 attributed?|Agur|Lemuel|Asaph|Heman|Proverbs 30:1|Agur asks God to give him neither poverty nor riches.
Which angel explained to Daniel the vision of the ram and the goat?|Gabriel|Michael|A seraph|A cherub|Daniel 8:16|Centuries later Luke names him in the announcements to Zechariah and Mary.
Of which metal were the belly and thighs of the statue in Nebuchadnezzar's dream?|Bronze|Silver|Iron|Gold|Daniel 2:32|The head was gold, the chest silver and the legs iron.
Where did Amos come from?|Tekoa|Anathoth|Moresheth|Elkosh|Amos 1:1|It was in Judah, but Amos was sent to prophesy in Israel.
What name, meaning "not shown mercy", was given to Hosea's daughter?|Lo-ruhamah|Gomer|Oholah|Oholibah|Hosea 1:6|God later promised to show mercy again.`] },

{ name: 'Jesus', topic: 'Life and teaching in the Gospels', icon: 'boat', q: [
`Who asked Pilate for the body of Jesus?|Joseph of Arimathea|Simon of Cyrene|Jairus|Zacchaeus|Matthew 27:57-60|He laid it in his own new tomb, cut into the rock.
For how many days did Jesus fast in the desert?|40|7|12|30|Matthew 4:2|He answered temptation by quoting the Scriptures.
Which tree did Zacchaeus climb to see Jesus?|A sycamore fig|An olive tree|A palm tree|A cedar|Luke 19:4|Jesus called him by name and went to his house.
Who was raised after already being in the tomb for four days?|Lazarus|The son of the widow of Nain|The centurion's servant|Eutychus|John 11:39-44|Jesus declared that he is the resurrection and the life.
Which Pharisee went to talk with Jesus at night?|Nicodemus|Gamaliel|Caiaphas|Simon|John 3:1-2|Jesus spoke to him about the need to be born again.
Who was forced to carry the cross of Jesus?|Simon of Cyrene|Barabbas|Joseph of Arimathea|John|Matthew 27:32|Mark also mentions his sons, Alexander and Rufus.
How many of the ten healed lepers came back to thank Jesus?|One|Two|Five|None|Luke 17:15-17|He was a Samaritan.
Where did Jesus pray on the night of his arrest?|Gethsemane|Bethany|Jericho|Capernaum|Matthew 26:36-39|He submitted fully to the Father's will.
Which prisoner was released instead of Jesus?|Barabbas|Silas|Jason|Stephen|Matthew 27:26|The crowd chose Barabbas and called for Jesus to be crucified.
How many times did Peter deny Jesus?|Three|Once|Twice|Seven|Luke 22:54-61|After the resurrection Jesus entrusted his sheep to him again.`,
`What was the name of the servant whose ear Peter cut off?|Malchus|Cleopas|Alphaeus|Rufus|John 18:10|Luke tells us that Jesus healed him.
How many large fish were in the net after Jesus' resurrection?|153|120|144|276|John 21:11|Even with so many, the net did not tear.
Which prophetess spoke about the child Jesus in the temple?|Anna|Elizabeth|Susanna|Joanna|Luke 2:36-38|She served God night and day with fasting and prayer.
To which village were the two disciples walking when they met the risen Jesus?|Emmaus|Bethany|Bethphage|Cana|Luke 24:13-15|They recognised him when he broke the bread.
How many years had the man healed at the pool of Bethesda been ill?|38|12|18|40|John 5:5-9|Jesus told him to get up, pick up his mat and walk.
Which disciple was called Didymus?|Thomas|Matthew|Andrew|Thaddaeus|John 11:16|Didymus means twin.
How many baskets were left over when Jesus fed the four thousand?|7|12|5|10|Matthew 15:37-38|The twelve baskets belong to the feeding of the five thousand.
About how old was Jairus' daughter?|12|7|10|15|Luke 8:41-42|Jesus took her by the hand and gave her back her life.
What was the name of the blind beggar healed at Jericho?|Bartimaeus|Malchus|Cleopas|Nathanael|Mark 10:46-52|Once he could see, he followed Jesus along the road.
Who was emperor when John the Baptist began to preach?|Tiberius|Augustus|Claudius|Nero|Luke 3:1-2|It was the fifteenth year of his reign.`,
`What was the name of Chuza's wife, who supported Jesus' ministry?|Joanna|Susanna|Salome|Martha|Luke 8:3|Her husband was Herod's steward.
Who was tetrarch of Abilene when John the Baptist began to preach?|Lysanias|Philip|Herod|Aretas|Luke 3:1|Luke places his account precisely in history.
What nickname did Jesus give to James and John?|Boanerges|Didymus|Zealot|Barsabbas|Mark 3:17|It means sons of thunder.
Which town did Philip, Andrew and Peter come from?|Bethsaida|Capernaum|Cana|Chorazin|John 1:44|Jesus rebuked it because it had not repented.
Which man did Jesus see under the fig tree?|Nathanael|Philip|Andrew|Thomas|John 1:48|Straight afterwards he recognised Jesus as the Son of God.
According to the Jews who spoke with Jesus, how many years had it taken to build the temple?|46|40|38|70|John 2:20|But Jesus was speaking of the temple of his body.
What was the name of Caiaphas' father-in-law?|Annas|Ananias|Eli|Zechariah|John 18:13|After the arrest, Jesus was taken to him first.
What was the Hebrew name of the place called the Stone Pavement, where Pilate sat?|Gabbatha|Golgotha|Gethsemane|Bethesda|John 19:13|There Pilate sat on the judgement seat.
To which priestly division did Zechariah, John the Baptist's father, belong?|Abijah|Zadok|Ithamar|Eleazar|Luke 1:5|Elizabeth was also a descendant of Aaron.
How many people died under the tower of Siloam?|18|12|30|40|Luke 13:4|Jesus spoke of it to call everyone to repentance.`] },

{ name: 'The church', topic: 'Acts, letters and Revelation', icon: 'flame', q: [
`Who was stoned while praying for his persecutors?|Stephen|James|Philip|Barnabas|Acts 7:59-60|Saul approved of his killing.
In which city were the disciples first called Christians?|Antioch|Jerusalem|Ephesus|Corinth|Acts 11:26|Barnabas and Saul taught there for a whole year.
With whom did Paul sing in the prison at Philippi?|Silas|Barnabas|Timothy|Luke|Acts 16:25|That night the jailer believed, with his whole household.
On which island did John receive the vision of Revelation?|Patmos|Malta|Cyprus|Crete|Revelation 1:9|He was there because of the testimony of Jesus.
On which island did Paul land after the shipwreck?|Malta|Cyprus|Crete|Patmos|Acts 28:1|The islanders welcomed the survivors with great kindness.
Which seller of purple cloth believed at Philippi?|Lydia|Priscilla|Tabitha|Phoebe|Acts 16:14-15|The Lord opened her heart and she opened her home.
To how many churches in Asia is Revelation addressed?|7|3|10|12|Revelation 1:11|Each church receives a message in chapters 2 and 3.
What trade did Paul, Aquila and Priscilla share?|Tentmakers|Fishermen|Carpenters|Potters|Acts 18:2-3|In Corinth Paul lived and worked with them.
Who took Judas' place among the twelve?|Matthias|Barnabas|Silas|Titus|Acts 1:26|He had to be a witness of the resurrection of Jesus.
Who explained the book of Isaiah to the Ethiopian official?|Philip|Peter|Apollos|Ananias|Acts 8:30-35|Starting from that passage, he told him about Jesus.`,
`What was the name of the young man who fell from the window while Paul was speaking?|Eutychus|Tychicus|Trophimus|Epaphroditus|Acts 20:9-12|He was brought back alive, and everyone was greatly comforted.
For which slave did Paul write to Philemon?|Onesimus|Archippus|Epaphras|Tychicus|Philemon 10-16|Paul asks him to welcome him as a dear brother.
What was the name of Timothy's grandmother?|Lois|Eunice|Phoebe|Chloe|2 Timothy 1:5|Paul remembers the sincere faith of his grandmother and mother.
Which sister of the church in Cenchreae does Paul commend?|Phoebe|Lydia|Euodia|Chloe|Romans 16:1-2|She had helped many people, including Paul.
Which centurion welcomed Peter in Caesarea?|Cornelius|Julius|Publius|Claudius Lysias|Acts 10:1, 24-25|The Holy Spirit also came upon the Gentiles who were listening.
Which teacher of the law urged the Sanhedrin to be cautious?|Gamaliel|Nicodemus|Caiaphas|Tertullus|Acts 5:34-39|He said that a work of God cannot be destroyed by people.
Which church in Revelation is neither cold nor hot?|Laodicea|Ephesus|Smyrna|Sardis|Revelation 3:14-16|To this church Jesus says that he stands at the door and knocks.
Which silversmith started a riot in Ephesus?|Demetrius|Alexander|Erastus|Crispus|Acts 19:24-29|He feared losing the trade in little shrines of Artemis.
Which is the first stone listed in the foundations of the new Jerusalem?|Jasper|Sapphire|Emerald|Topaz|Revelation 21:19|There are twelve foundations, adorned with precious stones.
How many men swore not to eat until they had killed Paul?|More than 40|About 12|About 25|More than 100|Acts 23:12-13|Paul's nephew discovered the plot and warned him.`,
`What was the name of the magician who lost his sight in Cyprus?|Elymas|Simon|Sceva|Demetrius|Acts 13:6-11|He was also called Bar-Jesus and opposed Paul.
Which proconsul of Cyprus believed?|Sergius Paulus|Gallio|Felix|Festus|Acts 13:7-12|He is described as an intelligent man.
Which member of the Areopagus believed when he heard Paul?|Dionysius|Demetrius|Apollos|Crispus|Acts 17:34|A woman named Damaris believed with him.
Which servant girl recognised Peter's voice but was too happy to open the door?|Rhoda|Lydia|Tabitha|Damaris|Acts 12:13-14|The believers were praying for Peter, but they did not believe her.
In which street in Damascus was Saul when Ananias came?|Straight Street|The Appian Way|The King's Highway|The Way of the Sea|Acts 9:11|He was staying in the house of a man named Judas.
Which prophet bound his own hands and feet with Paul's belt?|Agabus|Ananias|Silas|Simeon|Acts 21:10-11|Earlier he had foretold a great famine.
Who wrote down the letter to the Romans for Paul?|Tertius|Tychicus|Sosthenes|Timothy|Romans 16:22|He added a greeting of his own at the end.
Which faithful witness was killed in Pergamum?|Antipas|Stephen|James|Trophimus|Revelation 2:13|Jesus calls him his faithful witness.
Which orator accused Paul before the governor Felix?|Tertullus|Gamaliel|Demetrius|Alexander|Acts 24:1-2|He began his speech with many compliments to the governor.
Which synagogue leader in Corinth believed with his whole family?|Crispus|Sosthenes|Jason|Gaius|Acts 18:8|Paul remembers baptising him personally.`] },

{ name: 'The witnesses', topic: 'People of the Bible', icon: 'people', q: [
`Which son of Saul was a close friend of David?|Jonathan|Abner|Joab|Absalom|1 Samuel 18:1-3|He made a covenant with David because he loved him as himself.
Who married Ruth in Bethlehem?|Boaz|Elimelech|Obed|Jesse|Ruth 4:13|King David was one of their descendants.
Which Syrian army commander was healed of leprosy in the Jordan?|Naaman|Sisera|Ben-hadad|Abner|2 Kings 5:14|At first he had been offended by Elisha's simple instructions.
Who hid the Israelite spies in Jericho?|Rahab|Delilah|Jael|Michal|Joshua 2:1-6|A scarlet cord in the window protected her house.
Which companion of Paul was a doctor?|Luke|Mark|Demas|Titus|Colossians 4:14|Paul calls him the beloved doctor.
Which tax collector became an apostle?|Matthew|Andrew|Philip|Simon|Matthew 9:9|He got up from the tax booth at once and followed Jesus.
Who was the father of John the Baptist?|Zechariah|Simeon|Eli|Cleopas|Luke 1:13|He could not speak until his son was born.
Which son rebelled against King David?|Absalom|Amnon|Solomon|Nathan|2 Samuel 15:10-14|David wept bitterly over his death.
Which king married Jezebel?|Ahab|Jeroboam|Hezekiah|Josiah|1 Kings 16:30-31|With her he promoted the worship of Baal in Israel.
Who set out with Paul on the first missionary journey?|Barnabas|Silas|Luke|Timothy|Acts 13:2-4|The Holy Spirit set them apart while the church was praying.`,
`Who was King David's grandfather?|Obed|Boaz|Elimelech|Perez|Ruth 4:17|Obed, son of Ruth and Boaz, was the father of Jesse.
Which servant of Elisha was struck with leprosy?|Gehazi|Obadiah|Baruch|Ziba|2 Kings 5:20-27|He had taken Naaman's gifts by deceit.
What was the name of Moses' father?|Amram|Kohath|Jethro|Gershon|Exodus 6:20|Jochebed bore him Aaron and Moses.
Which adviser of David went over to Absalom's side?|Ahithophel|Hushai|Nathan|Zadok|2 Samuel 15:12, 31|David prayed that God would make his advice useless.
Who died after reaching out his hand to the ark of God?|Uzzah|Korah|Achan|Nadab|2 Samuel 6:6-7|The ark was meant to be carried the way God had commanded.
Which king of Salem blessed Abram?|Melchizedek|Abimelech|Jethro|Balak|Genesis 14:18-20|The letter to the Hebrews links him with the priesthood of Christ.
Who hid things taken from Jericho in his tent?|Achan|Korah|Nabal|Dathan|Joshua 7:20-21|His disobedience had consequences for all Israel.
Which Ethiopian had Jeremiah pulled out of the cistern?|Ebed-melech|Shephatiah|Pashhur|Nabal|Jeremiah 38:7-13|He used ropes and rags to pull him up without hurting him.
Whose cousin was Mark?|Barnabas'|Paul's|Silas'|Timothy's|Colossians 4:10|Barnabas gave him a new opportunity to serve.
Who was the husband of the prophetess Deborah?|Lappidoth|Barak|Heber|Manoah|Judges 4:4|Deborah was judging Israel at that time.`,
`What was the name of Joshua's father?|Nun|Jephunneh|Hur|Amram|Exodus 33:11|Joshua belonged to the tribe of Ephraim.
What was the name of Rebekah's nurse?|Deborah|Bilhah|Zilpah|Adah|Genesis 35:8|She was buried under an oak near Bethel.
Who threw stones and curses at David as he fled?|Shimei|Ziba|Ahithophel|Sheba|2 Samuel 16:5-13|David stopped Abishai from killing him.
Which son of Jonathan was lame in both feet?|Mephibosheth|Ish-bosheth|Micah|Obed|2 Samuel 4:4; 9:6-7|David gave him a permanent place at his table.
Which Edomite killed the priests of Nob?|Doeg|Uriah|Abishai|Hadad|1 Samuel 22:18|Saul's guards had refused to strike them.
What was the name of Absalom's mother?|Maacah|Haggith|Abigail|Ahinoam|2 Samuel 3:3|She was the daughter of Talmai, king of Geshur.
Which elderly man of Gilead provided for David during his flight?|Barzillai|Hushai|Ittai|Achish|2 Samuel 19:31-32|He was eighty and turned down the honours of the court.
Who is remembered in Genesis as a maker of bronze and iron tools?|Tubal-cain|Jubal|Jabal|Methushael|Genesis 4:22|His half-brother Jubal is linked with music instead.
Which eunuch of King Ahasuerus looked after Esther in the women's quarters?|Hegai|Memucan|Bigthan|Carshena|Esther 2:8-9|He gave her the best place and seven maids.
Which man of Damascus did Abram think would be his heir?|Eliezer|Gehazi|Ephron|Abimelech|Genesis 15:2-4|God promised him an heir of his own instead.`] },

{ name: 'Places and objects', topic: 'Places, numbers and objects of the Bible', icon: 'mount', q: [
`Which city did Paul come from?|Tarsus|Damascus|Antioch|Ephesus|Acts 21:39|Tarsus was in Cilicia.
On which mountain did Elijah challenge the prophets of Baal?|Carmel|Sinai|Nebo|Tabor|1 Kings 18:19-20|The fire of the Lord consumed the burnt offering and even the water.
How many silver coins did Judas receive for betraying Jesus?|30|20|12|50|Matthew 26:15|Later, filled with remorse, he gave them back.
How many books are in the New Testament?|27|22|24|39|From Matthew to Revelation|Four Gospels, Acts, twenty-one letters and Revelation.
For how many shekels of silver was Joseph sold?|20|10|30|40|Genesis 37:28|God turned the harm done by his brothers into good.
Which object held the tablets of the law?|The ark of the covenant|The lampstand|The altar of incense|The table of the bread|1 Kings 8:9|It was placed in the Most Holy Place.
On which mountains did Noah's ark come to rest?|Ararat|Sinai|Moriah|Ebal|Genesis 8:4|It came to rest there in the seventh month.
From which mountain did Moses see the promised land?|Nebo|Carmel|Hermon|Zion|Deuteronomy 34:1-4|He saw it from afar but did not enter it.
How many times did Naaman dip himself in the Jordan?|7|3|5|10|2 Kings 5:14|His skin became like that of a child again.
From which city did Abram set out with his father Terah?|Ur|Shechem|Hebron|Bethel|Genesis 11:31|On the way they settled in Haran.`,
`How many cubits long was Noah's ark?|300|50|150|500|Genesis 6:15|It was 50 cubits wide and 30 high.
By which river did Ezekiel have his first visions?|Chebar|Tigris|Abana|Ulai|Ezekiel 1:1|He was in Babylonia among the exiles.
In how many years did Solomon build the temple?|7|3|13|20|1 Kings 6:38|He took thirteen years over his own palace.
In which valley did the Israelites camp to face Goliath?|Valley of Elah|Valley of Achor|Valley of Jehoshaphat|Valley of Siddim|1 Samuel 17:2|Goliath challenged the army for forty days.
In which cave were Sarah and Abraham buried?|Machpelah|Adullam|En-gedi|Makkedah|Genesis 23:19; 25:9-10|Abraham bought the field from Ephron the Hittite.
How many people were on Paul's ship before the wreck?|276|120|153|300|Acts 27:37, 44|They all reached land safely.
How long did Paul stay in Corinth after the Lord's vision?|A year and six months|Three months|Two years|Three years|Acts 18:9-11|The Lord encouraged him to speak without fear.
What name did Jacob give to the place where he dreamed of the ladder?|Bethel|Peniel|Mizpah|Shechem|Genesis 28:12-19|Bethel means house of God.
What wood was the ark of the covenant made of?|Acacia|Cedar|Cypress|Olive|Exodus 25:10-11|It was covered with pure gold inside and out.
Where did Paul speak to the Athenians about the unknown God?|The Areopagus|The theatre|The praetorium|Solomon's Colonnade|Acts 17:22-23|He started from an altar dedicated to an unknown god.`,
`On which mountain did Aaron die?|Hor|Nebo|Sinai|Ebal|Numbers 20:27-28|His garments passed to his son Eleazar.
How many springs of water did Israel find at Elim?|12|7|40|70|Exodus 15:27|There were also seventy palm trees.
From which mountain were the curses of the law pronounced?|Ebal|Gerizim|Tabor|Hermon|Deuteronomy 27:12-13|The blessings were linked with Mount Gerizim.
How tall was Goliath?|6 cubits and a span|5 cubits|4 and a half cubits|9 cubits|1 Samuel 17:4|That is almost three metres, more than nine feet.
In which city did the statue of Dagon fall before the ark?|Ashdod|Gath|Ekron|Gaza|1 Samuel 5:1-4|The second time, its head and hands broke off.
What were the two pillars of Solomon's temple called?|Jachin and Boaz|Urim and Thummim|Ebal and Gerizim|Pishon and Gihon|1 Kings 7:21|They stood in front of the temple porch.
How many cubits high was the gallows prepared by Haman?|50|20|30|100|Esther 5:14; 7:9-10|Haman had prepared it for Mordecai, but was hanged on it himself.
In which port did Paul have his hair cut because of a vow?|Cenchreae|Troas|Miletus|Assos|Acts 18:18|It was the eastern port of Corinth.
By which brook was Elijah fed by ravens?|Cherith|Kishon|Jabbok|Besor|1 Kings 17:3-6|When the brook dried up, God sent him to Zarephath.
Which figurehead was on the ship Paul took from Malta?|Castor and Pollux|Artemis|Zeus|Hermes|Acts 28:11|It was a ship of Alexandria that had wintered at the island.`] }
];

// WHO AM I? answer|wrong|wrong|wrong|reference|clue 1 (hard) … clue 5 (easy)
const CHI = [
`Gideon|Samson|Barak|Jephthah|Judges 6–8|My family was the poorest in Manasseh|I was hiding in a winepress when an angel called me|I was also given the name Jerubbaal|I asked for a sign with a fleece|I won with three hundred men, trumpets and jars
Solomon|David|Rehoboam|Hezekiah|2 Samuel 12:24-25; 1 Kings 3–11|The prophet Nathan also called me Jedidiah|My mother was Bathsheba|I received timber from Hiram, king of Tyre|A queen came from far away to test me|I built the temple in Jerusalem
Jephthah|Gideon|Samson|Ehud|Judges 11–12|My brothers drove me out of the house|I lived in the land of Tob|The elders of Gilead came to fetch me|I fought against the Ammonites|I made a vow that involved my daughter
Ezra|Nehemiah|Zerubbabel|Haggai|Ezra 7–10; Nehemiah 8|I was descended from Aaron|I proclaimed a fast by the river Ahava|Artaxerxes entrusted me with a letter|I was a scribe skilled in the law of Moses|I read the law to the people from dawn until midday
Micaiah|Elijah|Nathan|Zedekiah|1 Kings 22|I am the son of Imlah|The king said he hated me|I saw Israel scattered like sheep without a shepherd|Another prophet slapped me|I told Ahab he would be defeated at Ramoth-gilead
Jehoiada|Abiathar|Zadok|Eli|2 Kings 11–12; 2 Chronicles 22–24|I lived a hundred and thirty years|I was buried with the kings, though I was not a king|My wife saved a child of the royal family|I was a priest in the time of Athaliah|I put the crown on little Joash's head`,
`Jonah|Nahum|Obadiah|Hosea|Jonah 1–4|I am the son of Amittai|I paid the fare for a journey in the wrong direction|I was asleep during a storm|I got angry over a withered plant|I spent three days inside a fish
Ezekiel|Jeremiah|Daniel|Zechariah|Ezekiel 1–37|I was a priest, the son of Buzi|I lived among the exiles by the river Chebar|I ate a scroll as sweet as honey|I was made a watchman for Israel|I saw dry bones come back to life
Hosea|Amos|Joel|Micah|Hosea 1–3|I am the son of Beeri|I prophesied in the days of Uzziah|I called my first son Jezreel|I bought back my wife with silver and barley|I married Gomer
Haggai|Malachi|Zechariah|Zephaniah|Haggai 1–2|I spoke in the second year of King Darius|I urged the people to think about their ways|I spoke of wages put into a purse with holes|I encouraged Zerubbabel and the high priest Joshua|I told them to go up the hills and fetch timber for the house of God
Elihu|Bildad|Zophar|Eliphaz|Job 32–37|I am the son of Barachel|I belong to the family of Ram|I waited to speak out of respect for age|I was younger than the others|I was angry with Job and with his three friends
Asaph|Heman|Ethan|Agur|1 Chronicles 6:39; 16:4-7; Psalms 73–83|I am the son of Berechiah|I was a Levite|I played the cymbals|David put me in charge of praise before the ark|Twelve psalms bear my name`,
`Zacchaeus|Matthew|Bartimaeus|Nicodemus|Luke 19:1-10|I was rich|I lived in Jericho|I was a chief tax collector|I promised to pay back four times as much|I climbed a tree because I was short
Martha|Mary of Bethany|Elizabeth|Joanna|Luke 10:38-42; John 11|I welcomed Jesus into my home|I lived in Bethany|I confessed that Jesus is the Christ, the Son of God|My brother was raised from the dead|I was busy with many tasks while my sister listened
Nicodemus|Joseph of Arimathea|Gamaliel|Caiaphas|John 3; 7:50-51; 19:39|I was a leader of the Jews|I asked that Jesus be heard before being judged|I brought about a hundred pounds of myrrh and aloes|I did not understand how anyone could be born again|I went to Jesus at night
Simeon|Zechariah|Joseph|Eli|Luke 2:25-35|I lived in Jerusalem|I was righteous and devout|I was waiting for the consolation of Israel|I knew I would see the Christ before I died|I took the child Jesus in my arms in the temple
Cleopas|Nathanael|Malchus|Jairus|Luke 24:13-35|I was talking about sad events with a friend|I asked a stranger if he was the only one who did not know|I told him what the women had said about the tomb|My heart burned as I listened to the Scriptures|I was walking to Emmaus
Nathanael|Philip|Andrew|Thomas|John 1:45-51; 21:2|I was from Cana in Galilee|I was there for the catch of fish after the resurrection|Jesus called me an Israelite with no deceit|I doubted that anything good could come from Nazareth|Jesus saw me under the fig tree`,
`Stephen|Philip|James|Barnabas|Acts 6–7|I was one of seven chosen men|I was full of grace and power|My face looked like that of an angel|I retold the history of Israel before the Sanhedrin|I was stoned while praying for my killers
Timothy|Titus|Silas|Luke|Acts 16:1-3; 2 Timothy 1:5; 3:15|My father was Greek|People in Lystra spoke well of me|I had known the Scriptures since childhood|My mother's name was Eunice|Paul wrote me two letters
Apollos|Silas|Titus|Crispus|Acts 18:24-28; 1 Corinthians 3:6|I was born in Alexandria|I was eloquent and knew the Scriptures well|I knew only the baptism of John|Aquila and Priscilla explained the way of God to me more fully|Paul wrote that he planted and I watered
Tabitha|Lydia|Phoebe|Rhoda|Acts 9:36-42|I lived in Joppa|I did many good works|I made tunics and other clothes|The widows wept over my death|Peter prayed and I came back to life
Epaphroditus|Epaphras|Tychicus|Onesimus|Philippians 2:25-30; 4:18|Paul called me his fellow soldier|I was distressed that my friends knew about my illness|I came close to death|I risked my life for the work|I took the Philippians' gifts to Paul
Ananias of Damascus|Judas of Damascus|Barnabas|Agabus|Acts 9:10-19; 22:12|All the Jews living there spoke well of me|The Lord spoke to me in a vision|I was afraid to meet a certain man|I went to Straight Street|I laid my hands on Saul, and he could see again`,
`Ruth|Esther|Naomi|Rachel|Ruth 1–4|I was a foreigner in Israel|I became a widow|I left the land of Moab|I gleaned in a barley field|I married Boaz
Joseph|Benjamin|Daniel|Moses|Genesis 30:22-24; 37–50|My mother had been childless for a long time|I was falsely accused and put in prison|I had two sons: Manasseh and Ephraim|My father gave me a special robe|I governed Egypt during the famine
Abigail|Michal|Bathsheba|Ahinoam|1 Samuel 25|I was wise and beautiful|I quickly prepared bread, wine and figs|My first husband was harsh and wicked|I stopped David before he took revenge|My husband's name was Nabal
Caleb|Joshua|Phinehas|Hur|Numbers 13–14; Joshua 14|I belonged to the tribe of Judah|At eighty-five I was still strong|I received Hebron as my inheritance|I was one of the twelve spies|With Joshua I urged the people to trust God
Rizpah|Merab|Maacah|Haggith|2 Samuel 3:7; 21:8-14|My father's name was Aiah|Abner and Ish-bosheth quarrelled over me|I was Saul's concubine|I spread sackcloth on the rock|I protected my sons' bodies from birds and wild animals
Barzillai|Hushai|Ittai|Ziba|2 Samuel 17:27-29; 19:31-39|I came from Rogelim|I was very wealthy|I brought food to David at Mahanaim|I was eighty years old|I declined to move to the court in Jerusalem`,
`The Jordan|The Nile|The Euphrates|The Kishon|2 Kings 2; 5; 6; Joshua 3; Matthew 3|Elijah struck me with his cloak|An iron axe head floated on me|I stopped before the priests carrying the ark|Naaman dipped himself in me seven times|Jesus was baptised in my waters
Bethlehem|Nazareth|Hebron|Bethany|Genesis 35:19; Ruth 1; 1 Samuel 16; Matthew 2|I was also called Ephrath|Rachel was buried on the road to me|Naomi came back here from the land of Moab|Here Samuel anointed David|Here Jesus was born
The ark of the covenant|The lampstand|The bronze altar|The table of the bread|Exodus 25; 1 Samuel 4–6; Hebrews 9:4|I was made of acacia wood|I was carried on poles|I came back on a cart drawn by two cows|I was captured by the Philistines|I held the tablets of the law
Babylon|Nineveh|Tyre|Susa|2 Kings 20:12-18; Psalm 137; Daniel 4–5|My king sent envoys to Hezekiah|The exiles wept by my rivers|A king boasted that he had built me|Here a hand wrote on a wall|Here Daniel served at Nebuchadnezzar's court
Shiloh|Bethel|Mizpah|Nob|Joshua 18:1-10; Judges 21:19-21; 1 Samuel 1–4|Here the Benjamites carried off young women during a festival|Here Joshua cast lots for the territories|Here the tent of meeting was set up|Here Hannah prayed for a son|Here Eli was priest
The bronze serpent|The golden calf|Aaron's staff|Gideon's ephod|Numbers 21:8-9; 2 Kings 18:4; John 3:14|I was made by Moses|Later the Israelites burned incense to me|Hezekiah broke me into pieces|Jesus spoke about me to Nicodemus|Anyone who was bitten and looked at me lived`];

// PUT IN ORDER: task|reference|first|second|third|fourth
const T = 'From the first event to the last';
const ORDINE = [
`${T}|Genesis 6–12|The flood|The tower of Babel|The call of Abram|Abram's journey to Egypt
${T}|Exodus 3–20|The burning bush|The night of the Passover|The crossing of the sea|The ten commandments
${T}|Joshua 2–9|Rahab hides the spies|The crossing of the Jordan|The fall of Jericho|The Gibeonites' deception
${T}|1 Samuel 10 – 1 Kings 12|Saul becomes king|David brings the ark to Jerusalem|Solomon builds the temple|The kingdom is divided
The judges, from first to last|Judges 3–11|Othniel|Ehud|Gideon|Jephthah
The kings of Judah, from first to last|2 Chronicles 17–36|Jehoshaphat|Hezekiah|Josiah|Zedekiah`,
`${T}|Jonah 1–4|Jonah is thrown into the sea|He prays from inside the fish|He preaches in Nineveh|He gets angry over the withered plant
${T}|Daniel 1–6|Daniel refuses the king's food|He interprets the dream of the statue|He reads the writing on the wall|He is thrown into the lions' den
The books, in the order they appear in the Bible|Contents page of the Bible|Isaiah|Lamentations|Ezekiel|Hosea
${T}|Job 1–42|Job loses his goods and children|He is struck by an illness|He argues with his friends|God answers him from the storm
The metals of the statue, from the head down|Daniel 2:32-33|Gold|Silver|Bronze|Iron
The prophets, in the order they appear in the Bible|Contents page of the Bible|Obadiah|Micah|Habakkuk|Malachi`,
`${T}|Matthew 3–21|The baptism of Jesus|The temptation in the desert|The transfiguration|The entry into Jerusalem
The parable of the two sons, from beginning to end|Luke 15:11-32|The son asks for his share|He squanders his wealth|He feeds the pigs|The father runs to meet him
${T}|Matthew 26–27; John 13|Jesus washes the disciples' feet|He prays in Gethsemane|Peter denies him|He appears before Pilate
The signs told by John, from first to last|John 2–11|Water turned into wine|The sick man at Bethesda|The multiplying of the loaves|The raising of Lazarus
${T}|Luke 1–2|The announcement to Zechariah|The announcement to Mary|The birth of John|The shepherds' visit
To whom the risen Jesus appears, in John's account|John 20–21|To Mary Magdalene|To the disciples without Thomas|To the disciples with Thomas|To the disciples by the lake`,
`${T}|Acts 1–9|The ascension|Pentecost|The death of Stephen|The conversion of Saul
Paul in Philippi, from the first event to the last|Acts 16:14-34|Lydia believes|A slave girl is freed from a spirit|Paul and Silas are in prison|The jailer believes
${T}|Acts 10–15|Peter goes to Cornelius|An angel frees Peter|Paul and Barnabas set out on mission|The apostles' meeting in Jerusalem
${T}|Acts 26–28|Paul speaks before Agrippa|The storm at sea|The viper on Malta|The arrival in Rome
The churches, in the order of the messages|Revelation 2–3|Ephesus|Smyrna|Pergamum|Sardis
The cities of Paul's second journey, in order|Acts 16–18|Philippi|Thessalonica|Athens|Corinth`,
`The life of David, from the first event to the last|1 Samuel 16 – 2 Samuel 5|He is anointed by Samuel|He faces Goliath|He becomes king in Hebron|He conquers Jerusalem
The life of Moses, from the first event to the last|Exodus 2–19|He is saved from the water|He flees to Midian|He confronts Pharaoh|He meets his father-in-law in the desert
The life of Joseph, from the first event to the last|Genesis 37–41|He dreams of the sheaves|He is sold by his brothers|He works for Potiphar|He interprets Pharaoh's dreams
The life of Elijah, from the first event to the last|1 Kings 17–19|He is fed by ravens|He helps the widow of Zarephath|He challenges the prophets of Baal|He flees to Horeb
The ancestors, from the oldest|Genesis 5|Seth|Enoch|Methuselah|Noah
Leah's sons, from the firstborn|Genesis 29:32-35|Reuben|Simeon|Levi|Judah`,
`The days of creation, in order|Genesis 1|Light|Dry land and plants|Sun, moon and stars|Fish and birds
From the smallest number to the largest|Exodus 7–12; Luke 6:13|The Gospels|The plagues of Egypt|The apostles|The books of the New Testament
From the smallest number to the largest|Exodus 34; Genesis 41; Matthew 26:15; Genesis 7:12|The tablets of the law|The fat cows in the dream|Judas' coins|The days of rain in the flood
Abram's stops, from first to last|Genesis 11:31 – 12:10|Ur|Haran|Shechem|Egypt
The plagues of Egypt, from first to last|Exodus 8–10|Frogs|Flies|Hail|Darkness
From the smallest number to the largest|Psalm 150; John 21:11; Acts 27:37; Judges 7:7|The psalms|The fish in the net|The people on Paul's ship|Gideon's men`];

// ODD ONE OUT: odd one|item|item|item|reference|why
const INTRUSO = [
`Nehemiah|Saul|Hezekiah|Josiah|Nehemiah 1–2|The others were kings; Nehemiah was a cupbearer and then governor.
Seth|Shem|Ham|Japheth|Genesis 5:3; 5:32|The others are sons of Noah; Seth was a son of Adam.
Abner|Ehud|Jephthah|Shamgar|Judges 3; 11; 1 Samuel 14:50|The others were judges; Abner commanded Saul's army.
The earthquake|The gnats|The locusts|The boils|Exodus 8–10|The others are plagues of Egypt.
Jehoshaphat|Omri|Jehu|Baasha|1 Kings 15–22; 2 Kings 9|The others reigned over Israel; Jehoshaphat reigned over Judah.
Gershom|Nadab|Abihu|Ithamar|Exodus 2:22; 6:23|The others are sons of Aaron; Gershom was a son of Moses.`,
`Mordecai|Shadrach|Meshach|Abednego|Daniel 3; Esther 2:7|The others were thrown into the furnace; Mordecai was Esther's relative.
Elijah|Amos|Joel|Nahum|1 Kings 17|The others give their name to a book of the Bible; Elijah does not.
Baruch|Eliphaz|Bildad|Zophar|Job 2:11; Jeremiah 36:4|The others are Job's friends; Baruch wrote for Jeremiah.
Ruth|Job|Proverbs|Song of Songs|Ruth 1:1|The others are poetry books; Ruth is a historical account.
Amos|Haggai|Zechariah|Malachi|Amos 1:1; Haggai 1:1|The others prophesied after the exile; Amos long before.
Shear-jashub|Jezreel|Lo-ruhamah|Lo-ammi|Hosea 1:4-9; Isaiah 7:3|The others are Hosea's children; Shear-jashub was a son of Isaiah.`,
`Nicodemus|Andrew|Philip|Bartholomew|Matthew 10:2-4|The others were among the twelve apostles; Nicodemus was not.
Nard|Gold|Frankincense|Myrrh|Matthew 2:11; Mark 14:3|The others are the gifts of the Magi; Jesus was anointed with nard at Bethany.
The wedding at Cana|The ten virgins|The talents|The sower|John 2; Matthew 13; 25|The others are parables; the wedding at Cana really happened.
Tabitha|Lazarus|Jairus' daughter|The son of the widow of Nain|Acts 9:40; Luke 7–8; John 11|The others were raised by Jesus; Tabitha came back to life when Peter prayed.
Elizabeth|Mary Magdalene|Joanna|Mary, mother of James|Luke 24:10|The others brought the news of the empty tomb.
The cornerstone|The light of the world|The door|The true vine|John 8:12; 10:9; 15:1; Acts 4:11|The others are "I am" sayings of Jesus in John; Peter speaks of the stone.`,
`1 Peter|Galatians|Philippians|Colossians|1 Peter 1:1|The other letters are by Paul.
Wisdom|Joy|Peace|Gentleness|Galatians 5:22-23|The others are part of the fruit of the Spirit in Galatians 5.
The bow|The shield|The helmet|The breastplate|Ephesians 6:14-17|The others are part of the armour of God.
Matthias|Silas|Timothy|Luke|Acts 1:26; 16|The others travelled with Paul; Matthias was chosen to replace Judas.
Tychicus|Prochorus|Nicanor|Timon|Acts 6:5; 20:4|The others were among the seven chosen to serve; Tychicus was Paul's co-worker.
Colossae|Smyrna|Thyatira|Philadelphia|Revelation 1:11|The others are among the seven churches of Revelation.`,
`Hagar|Leah|Rachel|Bilhah|Genesis 16; 29–30|The others bore children to Jacob; Hagar was the mother of Ishmael.
Jonathan|Eliab|Abinadab|Shammah|1 Samuel 14:1; 16:6-9|The others are David's brothers; Jonathan was his friend, a son of Saul.
Esther|Tamar|Rahab|Ruth|Matthew 1:3-5|The others are named in the genealogy of Jesus in Matthew.
Ephraim|Naphtali|Gad|Zebulun|Genesis 35:23-26; 41:52|The others are sons of Jacob; Ephraim was a son of Joseph.
Doeg|Benaiah|Eleazar|Abishai|2 Samuel 23; 1 Samuel 21:7|The others were among David's mighty men; Doeg served Saul.
Agrippa|Felix|Festus|Pilate|Acts 24–26; Matthew 27:2|The others were Roman governors; Agrippa was a king.`,
`Kidron|Carmel|Nebo|Tabor|John 18:1|The others are mountains; the Kidron is a brook.
The ivory throne|The lampstand|The table of the bread|The altar of incense|Exodus 25; 30; 1 Kings 10:18|The others were in the tabernacle; the throne was made by Solomon.
Jericho|Gaza|Gath|Ashdod|Joshua 13:3|The others were Philistine cities.
Jordan|Pishon|Gihon|Euphrates|Genesis 2:10-14|The others are rivers linked with the garden of Eden.
Bethel|Hebron|Shechem|Kedesh|Joshua 20:7|The others were cities of refuge.
The Beautiful Gate|The Sheep Gate|The Fish Gate|The Dung Gate|Nehemiah 3; Acts 3:2|The others are gates rebuilt in Nehemiah's time; the Beautiful Gate appears in Acts.`];

// SECOND COLLECTION. For each area: easy, medium, expert.
const DIRETTE_2 = [[
`Which plant burned without being consumed when God spoke to Moses?|A bush|A cedar|An olive tree|A fig tree|Exodus 3:2|God called Moses to free Israel from Egypt.
Which animal spoke to Balaam?|A donkey|A snake|An ox|A lamb|Numbers 22:28|The donkey had seen the angel of the Lord on the road.
What did Lot's wife become when she looked back?|A pillar of salt|A rock|Ashes|Dust|Genesis 19:26|The angels had told them not to look back.
Which son was born to Abram by Hagar?|Ishmael|Isaac|Esau|Midian|Genesis 16:15|Abram was eighty-six years old.
For what did Esau give up his birthright?|A lentil stew|A lamb|Some wine|Some silver|Genesis 25:33-34|In this way he despised his rights as the firstborn.
Who led Israel across the Jordan?|Joshua|Moses|Caleb|Gideon|Joshua 3:7-17|The waters stopped before the priests carrying the ark.
Where was the basket with baby Moses placed?|Among the reeds of the Nile|In a cave|In a well|Under a palm tree|Exodus 2:3|Pharaoh's daughter found it.
Which woman discovered the secret of Samson's strength?|Delilah|Jael|Rahab|Deborah|Judges 16:18|The Philistine rulers had promised her money.
Which queen tested Solomon's wisdom?|The queen of Sheba|Jezebel|Athaliah|Vashti|1 Kings 10:1|His wisdom and the order of his house left her breathless.
Which idol was made while Moses was on the mountain?|A golden calf|A bronze serpent|A statue of Dagon|A silver eagle|Exodus 32:4|It was made from the people's gold earrings.`,
`How old was Moses when he died?|120|110|100|127|Deuteronomy 34:7|His sight had not weakened and his strength had not gone.
At what age did Joseph die?|110|120|100|137|Genesis 50:26|He made the sons of Israel swear to take his bones away from there.
Which tribe had no territory, because the Lord was its inheritance?|Levi|Dan|Benjamin|Gad|Deuteronomy 18:1-2|The Levites lived on the offerings and in towns assigned to them.
Who was the father of Leah and Rachel?|Laban|Bethuel|Esau|Abimelech|Genesis 29:16|Jacob worked for him for many years.
What was the name of Joseph's Egyptian wife?|Asenath|Adah|Zilpah|Keturah|Genesis 41:45|She bore him Manasseh and Ephraim.
How many times in all did the Israelites march around Jericho?|13|7|12|14|Joshua 6:3-4|Once a day for six days and seven times on the seventh day.
With which priest did Samuel grow up?|Eli|Zadok|Abiathar|Eleazar|1 Samuel 2:11; 3:1|As a boy he served the Lord at Shiloh.
Which disease struck King Uzziah as he tried to burn incense?|Leprosy|Blindness|Fever|A foot disease|2 Chronicles 26:19|Only the priests could burn incense in the temple.
To which king did God grant fifteen more years of life?|Hezekiah|Josiah|Asa|Jehoshaphat|2 Kings 20:6|Hezekiah had prayed and wept before the Lord.
For how many years did David reign in all?|40|33|50|7|1 Kings 2:11|Seven years in Hebron and thirty-three in Jerusalem.`,
`Which wife did Abraham take after Sarah's death?|Keturah|Hagar|Milcah|Asenath|Genesis 25:1|She bore him six sons, including Midian.
Which king of Bashan had an iron bed?|Og|Sihon|Eglon|Balak|Deuteronomy 3:11|The bed was nine cubits long.
Which two men held up Moses' hands during the battle against Amalek?|Aaron and Hur|Joshua and Caleb|Nadab and Abihu|Eldad and Medad|Exodus 17:12|His hands stayed steady until sunset.
Which two men prophesied in the camp without having gone to the tent?|Eldad and Medad|Nadab and Abihu|Dathan and Abiram|Hophni and Phinehas|Numbers 11:26|Moses wished that all the people were prophets.
Who rebuilt Jericho at the cost of two sons' lives?|Hiel|Omri|Naboth|Shemer|1 Kings 16:34|The word spoken by Joshua was fulfilled.
Which king of Moab was killed by Ehud?|Eglon|Balak|Mesha|Sihon|Judges 3:17-21|Israel had been subject to him for eighteen years.
Which king of Judah reigned for fifty-five years?|Manasseh|Uzziah|Asa|Joash|2 Kings 21:1|His was the longest reign in Judah.
From whom did Omri buy the hill on which he built Samaria?|Shemer|Naboth|Ephron|Hiel|1 Kings 16:24|He paid two talents of silver for it.
From whom did David buy the threshing floor on which he built an altar?|Araunah|Naboth|Ephron|Shemer|2 Samuel 24:24|He would not offer the Lord sacrifices that cost him nothing.
In whose house did the ark stay for three months?|Obed-edom's|Abinadab's|Barzillai's|Ittai's|2 Samuel 6:11|The Lord blessed him and his whole household.`],[
`To whom is the Lord compared in Psalm 23?|A shepherd|A potter|A warrior|A judge|Psalm 23:1|It is the psalm that speaks of green pastures and still waters.
How many friends came to comfort Job at the beginning?|3|4|2|7|Job 2:11|They were Eliphaz, Bildad and Zophar.
Which prophet was sent to a potter's house?|Jeremiah|Isaiah|Ezekiel|Amos|Jeremiah 18:1-4|The potter reworked the pot that had been spoiled.
Which animal is held up as an example to the lazy?|The ant|The bee|The stork|The spider|Proverbs 6:6|In summer it stores its food without having a ruler.
How many times a day did Daniel pray?|3|7|1|5|Daniel 6:10|He kept his windows open towards Jerusalem.
What is the beginning of wisdom according to Proverbs?|The fear of the Lord|Experience|Study|Silence|Proverbs 9:10|This theme runs through the whole book.
In which city was Jonah to preach?|Nineveh|Babylon|Tyre|Damascus|Jonah 1:2|It was a great city of the Assyrians.
How many people did the king see in the fiery furnace?|4|3|5|2|Daniel 3:25|Three had been thrown in: Shadrach, Meshach and Abednego.
Which prophet announced the birth of Immanuel?|Isaiah|Micah|Jeremiah|Hosea|Isaiah 7:14; Matthew 1:22-23|Matthew explains that the name means "God with us".
Which son of David is named in the first verse of Proverbs?|Solomon|Absalom|Adonijah|Nathan|Proverbs 1:1|The book also gathers sayings of other wise people.`,
`How many sheep did Job own before his trial?|7,000|3,000|10,000|14,000|Job 1:3|In the end he had fourteen thousand.
Which king had a golden statue sixty cubits high made?|Nebuchadnezzar|Darius|Belshazzar|Cyrus|Daniel 3:1|Everyone had to worship it at the sound of the instruments.
Which plant gave Jonah shade?|A gourd|A fig tree|A vine|A cedar|Jonah 4:6|Some Bibles simply say a leafy plant. A worm made it wither the next day.
Which prophet walked barefoot for three years as a sign against Egypt?|Isaiah|Jeremiah|Ezekiel|Micah|Isaiah 20:2-3|It was a sign for Egypt and for Cush.
What Babylonian name was given to Daniel?|Belteshazzar|Shadrach|Meshach|Abednego|Daniel 1:7|The chief of the eunuchs gave it to him.
How many wings did the seraphim seen by Isaiah have?|6|2|4|8|Isaiah 6:2|With two they covered their faces, with two their feet, and with two they flew.
Which prophet announced a king who comes riding on a donkey?|Zechariah|Malachi|Micah|Haggai|Zechariah 9:9|The Gospels recall it when Jesus enters Jerusalem.
Which prophet announced that Elijah would be sent before the day of the Lord?|Malachi|Zechariah|Joel|Zephaniah|Malachi 4:5|Jesus linked these words with John the Baptist.
Against which people did Obadiah prophesy?|Edom|Moab|Ammon|The Philistines|Obadiah 1|The Edomites were descended from Esau.
Which prophet hid a linen belt in a crack in the rocks?|Jeremiah|Ezekiel|Isaiah|Hosea|Jeremiah 13:1-7|When he took it back it was ruined and good for nothing.`,
`For how many days did Ezekiel lie on his left side?|390|40|430|70|Ezekiel 4:4-5|Each day stood for a year.
Which king of Assyria is named in Isaiah 20?|Sargon|Sennacherib|Tiglath-pileser|Shalmaneser|Isaiah 20:1|He sent his general against Ashdod.
Which prophet had a Hezekiah among his ancestors?|Zephaniah|Nahum|Habakkuk|Joel|Zephaniah 1:1|He prophesied in the time of Josiah.
What was the name of the prophet Joel's father?|Pethuel|Buzi|Beeri|Berechiah|Joel 1:1|It is almost all we know about his family.
Where was the prophet Micah from?|Moresheth|Tekoa|Anathoth|Elkosh|Micah 1:1|He prophesied about Samaria and Jerusalem.
Which priest had Jeremiah put in the stocks?|Pashhur|Amaziah|Hananiah|Zephaniah|Jeremiah 20:1-2|Jeremiah told him that the Lord was giving him another name.
Which priest of Bethel ordered Amos to leave?|Amaziah|Pashhur|Hilkiah|Abiathar|Amos 7:10-13|Amos answered that it was the Lord who had sent him.
How many shekels of silver did Jeremiah pay for the field at Anathoth?|17|30|20|50|Jeremiah 32:9|The purchase was a sign of hope during the siege.
Which family refused to drink wine in obedience to an ancestor?|The Rechabites|The Gibeonites|The sons of Korah|The Levites|Jeremiah 35:5-6|God pointed to them as an example of obedience.
Which governor, appointed by the Babylonians, was killed by Ishmael?|Gedaliah|Zerubbabel|Baruch|Zedekiah|Jeremiah 41:2|He had protected Jeremiah after the fall of Jerusalem.`],[
`Who appeared beside Jesus at the transfiguration?|Moses and Elijah|Abraham and David|Isaiah and Jeremiah|Elijah and Elisha|Matthew 17:3|Peter offered to put up three shelters.
In which village did Jesus turn water into wine?|Cana|Nazareth|Bethany|Emmaus|John 2:1-11|It was the first of his signs.
Where was Peter to find the coin for the temple tax?|In the mouth of a fish|In a field|In a jar|Under a stone|Matthew 17:27|It was enough for Jesus and for Peter.
Which king tried to kill the child Jesus?|Herod|Augustus|Archelaus|Agrippa|Matthew 2:13-16|An angel warned Joseph in a dream.
Which disciple walked on the water towards Jesus?|Peter|John|Andrew|Thomas|Matthew 14:29|When the wind frightened him he began to sink.
With how many loaves and fish did Jesus feed five thousand men?|5 loaves and 2 fish|7 loaves and 2 fish|2 loaves and 5 fish|12 loaves and 3 fish|Matthew 14:17|Twelve full baskets were left over.
Which sister of Martha sat listening at the feet of Jesus?|Mary|Salome|Joanna|Susanna|Luke 10:39|Jesus said she had chosen the good part.
To whom did Jesus entrust his mother from the cross?|The disciple he loved|Peter|Joseph of Arimathea|Mary Magdalene|John 19:26-27|From that time on he took her into his home.
To whom did the risen Jesus appear first, according to Mark?|Mary Magdalene|Martha|Salome|Joanna|Mark 16:9|She went and told those who had been with him.
In which town did Jesus grow up?|Nazareth|Bethlehem|Jericho|Jerusalem|Luke 4:16|In the synagogue he read a passage from Isaiah.`,
`Who said at the cross that Jesus was truly the Son of God?|The centurion|Pilate|A high priest|Joseph of Arimathea|Matthew 27:54|He had seen the earthquake and what had happened.
On which day after his birth was Jesus circumcised and named?|The 8th|The 7th|The 40th|The 12th|Luke 2:21|The angel had given the name before he was conceived.
How old was Jesus when he stayed in the temple with the teachers?|12|10|13|15|Luke 2:42-46|His parents found him after three days.
How many disciples did Jesus send out two by two, besides the twelve?|70|40|24|120|Luke 10:1|Some Bibles say 72. They came back full of joy.
How many years had the woman who touched Jesus' garment been ill?|12|18|38|7|Luke 8:43-44|Jesus told her that her faith had saved her.
At which patriarch's well did Jesus talk with the Samaritan woman?|Jacob's|Abraham's|Isaac's|Joseph's|John 4:6-7|Jesus spoke to her about the water that gives eternal life.
In how many languages was the inscription on the cross written?|3|2|1|4|John 19:20|Hebrew, Latin and Greek.
Which disciple asked Jesus to show them the Father?|Philip|Thomas|Andrew|Peter|John 14:8|Jesus answered that whoever has seen him has seen the Father.
According to Judas, how many denarii was the perfume poured out at Bethany worth?|300|30|200|500|John 12:4-5|It was almost a year's wages.
How many pigs rushed into the sea when Jesus freed the possessed man?|About 2,000|About 500|About 300|About 5,000|Mark 5:13|The man who was freed told everything in the Decapolis.`,
`What was the name of the father of Levi, the tax collector called by Jesus?|Alphaeus|Zebedee|Cleopas|Timaeus|Mark 2:14|Matthew tells the same story using the name Matthew.
Which words did Jesus say to Jairus' daughter?|Talitha koum|Ephphatha|Maranatha|Abba|Mark 5:41|He was telling the girl to get up.
Which word did Jesus say when he healed a deaf man who could hardly speak?|Ephphatha|Talitha koum|Raca|Hosanna|Mark 7:34|It means "Be opened!".
In which town did the widow live to whom Elijah was sent, as Jesus recalled?|Zarephath|Nain|Tyre|Shunem|Luke 4:26|She was a foreigner, in the region of Sidon.
What were the names of Simon of Cyrene's sons?|Alexander and Rufus|James and John|Joseph and Judas|Crispus and Gaius|Mark 15:21|Their father was forced to carry the cross.
Which high priest does Jesus name when speaking of David and the consecrated bread?|Abiathar|Eli|Zadok|Caiaphas|Mark 2:26|Jesus was answering the Pharisees about the Sabbath.
How many stadia was Emmaus from Jerusalem?|60|15|25|100|Luke 24:13|That is about eleven kilometres, or seven miles.
How many stadia was Bethany from Jerusalem?|About 15|About 60|About 30|About 5|John 11:18|Many Jews had gone to comfort Martha and Mary.
Near which town in Samaria was Jacob's well?|Sychar|Siloam|Zarephath|Shiloh|John 4:5-6|Many Samaritans from that town believed.
Where was John baptising because there was plenty of water?|Aenon|Cana|Siloam|Bethphage|John 3:23|It was near Salim.`],[
`Which couple lied about the price of a piece of land?|Ananias and Sapphira|Aquila and Priscilla|Felix and Drusilla|Philemon and Apphia|Acts 5:1-10|Peter said they had lied to God.
Which apostle was woken in prison by an angel?|Peter|James|Andrew|Thomas|Acts 12:7|The chains fell from his hands.
To which city was Saul going when Jesus appeared to him?|Damascus|Antioch|Tarsus|Ephesus|Acts 9:3-5|He wanted to arrest the followers of Jesus.
How many men were chosen to serve at the tables?|7|12|3|10|Acts 6:3|Stephen and Philip were among them.
What rested on the disciples on the day of Pentecost?|Tongues like fire|A dove|A cloud|Ashes|Acts 2:3|They were all filled with the Holy Spirit.
For how many days did the risen Jesus appear to the apostles?|40|50|3|12|Acts 1:3|He spoke to them about the kingdom of God.
According to Paul, which is the greatest: faith, hope or love?|Love|Faith|Hope|None of the three|1 Corinthians 13:13|It is the conclusion of the chapter on love.
To whom did Paul appeal during his trial?|To Caesar|To Agrippa|To Felix|To Herod|Acts 25:11|That is why he was sent to Rome.
How many people joined the believers on the day of Pentecost?|About 3,000|About 5,000|About 120|About 500|Acts 2:41|They accepted the message and were baptised.
Which animal fastened itself on Paul's hand on Malta?|A viper|A scorpion|A spider|A dog|Acts 28:3|Paul shook it off into the fire and was not harmed.`,
`In which city were Paul and Barnabas mistaken for gods?|Lystra|Iconium|Thessalonica|Berea|Acts 14:8-12|Paul had healed a man who could not use his feet.
What was the name of the mother of John, also called Mark?|Mary|Lois|Eunice|Rhoda|Acts 12:12|Many people had gathered in her house to pray.
In which city did people examine the Scriptures every day to check Paul's message?|Berea|Thessalonica|Corinth|Athens|Acts 17:10-11|Many of them believed.
From which region was the man Paul saw in a vision?|Macedonia|Bithynia|Galatia|Achaia|Acts 16:9|He begged Paul to come over to that region and help them.
Who offered the apostles money for the power to give the Holy Spirit?|Simon|Elymas|Demetrius|Alexander|Acts 8:18-19|Peter urged him to repent.
For how many years did Paul live in Rome in a rented house?|2|3|1|5|Acts 28:30|He preached the kingdom of God without hindrance.
On which island did Paul leave Titus to put the churches in order?|Crete|Cyprus|Malta|Patmos|Titus 1:5|He was to appoint elders in every town.
Whom did Paul oppose face to face in Antioch?|Cephas|James|John|Titus|Galatians 2:11|He had stopped eating with the Gentiles because he was afraid of some people.
How many elders sit around the throne in Revelation?|24|12|7|70|Revelation 4:4|They are dressed in white and wear golden crowns.
Which church in Revelation had left its first love?|Ephesus|Smyrna|Sardis|Pergamum|Revelation 2:1-4|Jesus asks it to remember from where it has fallen.`,
`Which centurion went with Paul on the journey to Rome?|Julius|Cornelius|Claudius Lysias|Publius|Acts 27:1|At Sidon he treated Paul kindly.
What was the name of the violent wind that struck Paul's ship?|Euroclydon, the northeaster|Auster, the south wind|Zephyr, the west wind|Boreas, the north wind|Acts 27:14|It swept down from the island of Crete.
Who was the leading man on the island of Malta?|Publius|Julius|Gaius|Sergius Paulus|Acts 28:7|Paul prayed for his father, who was healed.
Which commander had Paul taken to Caesarea by night?|Claudius Lysias|Julius|Cornelius|Publius|Acts 23:23-26|He also wrote a letter to the governor Felix.
What was the name of the governor Felix's wife?|Drusilla|Bernice|Priscilla|Damaris|Acts 24:24|She listened to Paul together with her husband.
How many sons of Sceva were trying to drive out spirits?|7|3|12|5|Acts 19:14|The evil spirit answered that it did not know them.
In whose lecture hall did Paul teach in Ephesus?|Tyrannus'|Gamaliel's|Demetrius'|Apollos'|Acts 19:9|He spoke there every day for two years.
Which proconsul of Achaia refused to judge Paul?|Gallio|Sergius Paulus|Felix|Festus|Acts 18:12-16|He said it was a matter of the Jews' own law.
Who gave Paul and Silas lodging in Thessalonica?|Jason|Crispus|Gaius|Aristarchus|Acts 17:5-7|He was dragged before the city officials.
Which coppersmith did Paul much harm?|Alexander|Demetrius|Hymenaeus|Demas|2 Timothy 4:14|Paul warned Timothy to be on his guard against him.`],[
`Who was Jacob's twin brother?|Esau|Laban|Ishmael|Lot|Genesis 25:25-26|He was a skilful hunter.
Which woman prayed at Shiloh to have a son?|Hannah|Peninnah|Naomi|Sarah|1 Samuel 1:10-11|The priest Eli thought she was drunk.
Which queen asked the king to save the Jewish people?|Esther|Vashti|Athaliah|Jezebel|Esther 7:3-4|She exposed Haman's plan during a banquet.
Who was Aaron's sister?|Miriam|Deborah|Zipporah|Leah|Exodus 15:20|She led the women with a tambourine after the crossing of the sea.
Who was the mother of John the Baptist?|Elizabeth|Anna|Salome|Susanna|Luke 1:57-60|She was a relative of Mary.
Who brought Simon Peter to Jesus?|Andrew|Philip|James|Nathanael|John 1:40-42|He told him that he had found the Messiah.
Who walked with God and then disappeared, because God took him?|Enoch|Noah|Seth|Lamech|Genesis 5:24|He was the father of Methuselah.
Which prophet rebuked David by telling him the story of a little lamb?|Nathan|Gad|Samuel|Elijah|2 Samuel 12:1-7|David admitted that he had sinned against the Lord.
Who took Elijah's cloak and continued his work?|Elisha|Gehazi|Obadiah|Micaiah|2 Kings 2:13-15|With that cloak he struck the waters of the Jordan.
Which brother killed Abel?|Cain|Seth|Lamech|Enoch|Genesis 4:8|God had not looked with favour on his offering.`,
`What was the name of the wife Moses took in Midian?|Zipporah|Keturah|Adah|Asenath|Exodus 2:21|She was the daughter of the priest of Midian.
What was the name of David's father?|Jesse|Obed|Kish|Boaz|1 Samuel 17:12|He had eight sons.
What was the name of Saul's father?|Kish|Ner|Jesse|Elkanah|1 Samuel 9:1-3|He sent Saul to look for his lost donkeys.
Which wife of Elkanah used to humiliate Hannah?|Peninnah|Orpah|Milcah|Abigail|1 Samuel 1:2-6|Peninnah had children, but Hannah had none.
Who was Naomi's husband?|Elimelech|Boaz|Mahlon|Chilion|Ruth 1:2|He died in the land of Moab.
Which daughter-in-law of Naomi went back to her people?|Orpah|Ruth|Milcah|Leah|Ruth 1:14-15|Ruth, however, would not leave her.
Which palace steward of Ahab hid a hundred prophets?|Obadiah|Naaman|Gehazi|Naboth|1 Kings 18:3-4|He fed them with bread and water in two caves.
What was the name of Samson's father?|Manoah|Lappidoth|Elkanah|Jephunneh|Judges 13:2, 24|An angel had announced the child's birth.
Which of Pharaoh's officers bought Joseph?|Potiphar|Laban|Ephron|Abimelech|Genesis 39:1|He put him in charge of his whole house.
Who was Caleb's father?|Jephunneh|Nun|Hur|Korah|Numbers 13:6|Caleb represented the tribe of Judah among the spies.`,
`Who was Lot's father?|Haran|Nahor|Terah|Bethuel|Genesis 11:27|He died in Ur, before his father Terah.
Which son of Judah and Tamar was an ancestor of David?|Perez|Zerah|Shelah|Onan|Genesis 38:29; Ruth 4:18-22|At birth he pushed his way out ahead of his twin.
Which son of David tried to make himself king before Solomon?|Adonijah|Amnon|Absalom|Chileab|1 Kings 1:5|Nathan and Bathsheba warned the old king.
Which man of Gath stayed loyal to David during his flight?|Ittai|Hushai|Uriah|Achish|2 Samuel 15:19-21|He later commanded a third of the army.
Which daughter of Caleb asked her father for springs of water?|Achsah|Tirzah|Abigail|Noah|Joshua 15:16-19|She had been given in marriage to Othniel.
Which of David's mighty men killed a lion in a pit on a snowy day?|Benaiah|Abishai|Eleazar|Asahel|2 Samuel 23:20|He later became commander of Solomon's army.
Which rebel was handed over to Joab by the town of Abel?|Sheba|Shimei|Ahithophel|Amasa|2 Samuel 20:21-22|A wise woman saved the town in this way.
What was the name of Haman's wife?|Zeresh|Vashti|Esther|Milcah|Esther 5:14|She suggested preparing a gallows for Mordecai.
Which secretary read the rediscovered book to King Josiah?|Shaphan|Hilkiah|Baruch|Shebna|2 Kings 22:10|The king tore his clothes.
Which king of Israel was killed by Zimri while he was drunk?|Elah|Baasha|Nadab|Omri|1 Kings 16:8-10|Zimri commanded half of his chariots.`],[
`In which country did Jesus' family take refuge?|Egypt|Syria|Moab|Phoenicia|Matthew 2:13-14|They stayed there until Herod's death.
On which mountain did God give the law to Moses?|Sinai|Nebo|Carmel|Zion|Exodus 19:20|The mountain was covered with smoke.
How many books are in the Old Testament?|39|27|46|36|From Genesis to Malachi|With the twenty-seven of the New, they make the sixty-six books of the Bible.
How many stones did David choose from the stream to face Goliath?|5|1|3|7|1 Samuel 17:40|One was enough.
In which sea were Pharaoh's chariots swept away?|The Red Sea|The Dead Sea|The Sea of Galilee|The Mediterranean Sea|Exodus 15:4|Moses and the Israelites sang a song to the Lord.
What did the dove bring Noah in its beak?|An olive leaf|A palm branch|An ear of corn|A fig|Genesis 8:11|Noah understood that the waters had gone down.
Which city was destroyed together with Sodom?|Gomorrah|Jericho|Nineveh|Tyre|Genesis 19:24|Lot took refuge in Zoar.
Which instrument did David play to soothe Saul?|The lyre|The flute|The trumpet|The cymbals|1 Samuel 16:23|Then Saul would feel better.
What were John the Baptist's clothes made of?|Camel hair|Sheep's wool|Linen|Lion skin|Matthew 3:4|He also wore a leather belt.
At which place was Jesus crucified?|Golgotha|Gethsemane|Bethany|Siloam|John 19:17-18|The name means "place of the skull".`,
`How many cubits long was Solomon's temple?|60|30|100|20|1 Kings 6:2|It was twenty cubits wide and thirty high.
From which Philistine city did Samson carry off the gates?|Gaza|Ashdod|Gath|Ekron|Judges 16:1-3|He carried them to the top of a hill.
In which place did Saul consult a medium?|En-dor|Nob|Ramah|Mizpah|1 Samuel 28:7|He went there at night, in disguise.
How many lamps did the lampstand of the tabernacle have?|7|12|6|3|Exodus 25:37|It was made of pure gold.
How many precious stones were on the high priest's breastpiece?|12|10|7|4|Exodus 28:21|Each bore the name of a tribe.
On which mountain did Saul and his sons die?|Gilboa|Tabor|Carmel|Ebal|1 Samuel 31:8|The Philistines found them the day after the battle.
How many stones were taken from the Jordan as a memorial?|12|7|10|40|Joshua 4:3|One for each tribe of Israel.
Which city was Goliath from?|Gath|Gaza|Ekron|Ashdod|1 Samuel 17:4|It was one of the five Philistine cities.
In which land did Job live?|Uz|Ur|Edom|Midian|Job 1:1|He was a blameless and upright man.
In which city did David reign before he conquered Jerusalem?|Hebron|Bethlehem|Gibeon|Ramah|2 Samuel 5:5|He reigned there over Judah for seven years and six months.`,
`How many cubits from rim to rim was Solomon's sea of cast metal?|10|5|20|30|1 Kings 7:23|It stood on twelve oxen.
In which land was Abraham to offer Isaac?|Moriah|Edom|Midian|Gilead|Genesis 22:2|God provided a ram in place of the boy.
What was the name given to the waters where Moses struck the rock twice?|Meribah|Marah|Elim|Siloam|Numbers 20:11-13|Moses and Aaron did not enter the promised land.
In which place was the water bitter and then made sweet with a piece of wood?|Marah|Elim|Rephidim|Kadesh|Exodus 15:23-25|Soon afterwards the people camped at Elim.
How many cities of refuge were there?|6|3|12|7|Numbers 35:6|They protected anyone who had killed someone unintentionally.
In which city, besides Bethel, did Jeroboam set up a golden calf?|Dan|Samaria|Shiloh|Shechem|1 Kings 12:28-29|He wanted to stop the people going to Jerusalem.
How many cities did the Levites receive in all?|48|12|24|40|Numbers 35:7|Six of these were cities of refuge.
In which city did Paul say goodbye to the elders of Ephesus?|Miletus|Troas|Assos|Cenchreae|Acts 20:17|They wept because they would not see his face again.
Over which valley did the moon stop in Joshua's time?|Aijalon|Achor|Eshcol|Siddim|Joshua 10:12|The sun, meanwhile, stopped over Gibeon.
In which valley did the spies cut an enormous bunch of grapes?|Eshcol|Achor|Aijalon|Siddim|Numbers 13:23|Two of them carried it on a pole.`]];

const CHI_2 = [
`Samson|Gideon|Jephthah|Shamgar|Judges 13–16|My father's name was Manoah|I set a riddle at my wedding|I found honey in the carcass of a lion|I killed a thousand men with a donkey's jawbone|I lost my strength when my hair was cut
Noah|Enoch|Abraham|Seth|Genesis 5–9|My father's name was Lamech|I planted a vineyard|God made a covenant with me|I sent out a raven and a dove|I built an ark
Josiah|Hezekiah|Joash|Manasseh|2 Kings 22–23|My father's name was Amon|I became king at the age of eight|I was killed at Megiddo|I had a great Passover celebrated|During my reign the book of the law was found
Deborah|Jael|Huldah|Miriam|Judges 4–5|I used to sit under a palm tree|My husband's name was Lappidoth|I sent for Barak|I sang of the victory over Sisera|I was a prophetess and a judge of Israel
Othniel|Ehud|Shamgar|Barak|Judges 1:12-13; 3:7-11|My father's name was Kenaz|I captured Kiriath-sepher|I married Achsah, Caleb's daughter|Under me the land had peace for forty years|I was the first judge of Israel
Jeroboam|Rehoboam|Omri|Baasha|1 Kings 11–14|My father's name was Nebat|I took refuge in Egypt with King Shishak|A prophet tore a cloak into twelve pieces in front of me|My hand withered beside an altar|I made two golden calves`,
`Daniel|Ezekiel|Jeremiah|Mordecai|Daniel 1–6|I asked to eat vegetables and drink water|I had three brave friends|I explained a king's dream to him|I prayed with my windows open towards Jerusalem|I spent a night among the lions
Jeremiah|Isaiah|Ezekiel|Baruch|Jeremiah 1–38|I came from Anathoth|I said I was too young to speak|The Lord told me not to marry|I bought a field during a siege|I was lowered into a cistern full of mud
Isaiah|Jeremiah|Amos|Micah|Isaiah 1–38|My father's name was Amoz|I went to meet King Ahaz with my son|I had a poultice of figs put on a king's boil|I saw the Lord seated on a high throne|When God asked whom to send, I offered to go
Amos|Hosea|Joel|Obadiah|Amos 1–9|I spoke two years before the earthquake|I came from Tekoa|I saw a basket of ripe fruit|I was ordered to leave Bethel|I was a herdsman and tended sycamore figs
Eliphaz|Bildad|Zophar|Elihu|Job 2–42|I came from Teman|I told of a night vision that made me shudder|I sat in silence for seven days and seven nights|I was the first of the friends to answer|God told me to offer a sacrifice while Job prayed for us
Habakkuk|Nahum|Zephaniah|Haggai|Habakkuk 1–3|I asked the Lord how long I would have to cry out|I took my place at my watch post|I learned that the Chaldeans were coming|I was told to write a vision on tablets|I said I would rejoice even with no fruit on the vines`,
`Peter|Andrew|John|James|John 1:42-44; Matthew 8:14; 14:29; 26:69-75|I was from Bethsaida|My mother-in-law was healed of a fever|My brother brought me to Jesus|I walked on the water|A rooster made me weep
John the Baptist|Elijah|James|Philip|Luke 1; Matthew 3; 14:1-12|My parents were elderly|I ate locusts and wild honey|I told a king that his marriage was unlawful|I was beheaded in prison|I baptised Jesus in the Jordan
Mary Magdalene|Martha|Salome|Joanna|Luke 8:2-3; John 19:25; 20:1-18|Seven demons had gone out of me|I followed Jesus with other women|I was near the cross|I wept beside the tomb|I mistook Jesus for the gardener
Pilate|Herod|Caiaphas|Festus|Matthew 27; Luke 23; John 18–19|That day I became friends with another ruler|My wife told me about a dream|I asked what truth is|I had an inscription put up in three languages|I washed my hands in front of the crowd
Joseph of Arimathea|Nicodemus|Simon of Cyrene|Cleopas|Matthew 27:57-60; Luke 23:50-53; John 19:38|I was a member of the council|I had not agreed with the others' decision|I was waiting for the kingdom of God|I was a disciple in secret|I laid the body of Jesus in my new tomb
Jairus|Nicodemus|Alphaeus|Malchus|Mark 5:22-43|I was one of the synagogue leaders|I fell at the feet of Jesus|As we went, a woman touched his garment|They told me not to trouble the Teacher any more|My twelve-year-old daughter came back to life`,
`Paul|Peter|Barnabas|Silas|Philippians 3:5; Acts 9; 22|I was of the tribe of Benjamin|I was educated at the feet of Gamaliel|I was a Roman citizen|I was lowered from the walls in a basket|A light stopped me on the road to Damascus
Lydia|Phoebe|Priscilla|Tabitha|Acts 16:13-15, 40|I came from Thyatira|I already worshipped God|I listened to Paul beside a river|I opened my home to Paul and his companions|I sold purple cloth
Barnabas|Silas|Titus|Mark|Acts 4:36-37; 9:27; 13–15|I was a Levite, born in Cyprus|I sold a field to help the church|I introduced Saul to the apostles|I parted from Paul because of Mark|I set out with Paul on the first missionary journey
Priscilla|Lydia|Phoebe|Damaris|Acts 18; Romans 16:3-4|I left Rome because of an order from Claudius|I made tents|Paul stayed in my home in Corinth|I explained the way of God more fully to Apollos|My husband's name was Aquila
Cornelius|Julius|Claudius Lysias|Sergius Paulus|Acts 10|I belonged to the Italian Regiment|I gave generously to the poor|An angel spoke to me while I was praying|I sent for a man in Joppa|Peter came into my house in Caesarea
Titus|Timothy|Tychicus|Epaphras|Galatians 2:1-3; 2 Corinthians 7:6; 8:6; Titus 1:5|I was Greek|I was not compelled to be circumcised|My arrival comforted Paul|I looked after the Corinthians' collection|Paul left me in Crete`,
`Esther|Vashti|Ruth|Abigail|Esther 2–8|My other name was Hadassah|I had lost both father and mother|A relative brought me up|I asked the people to fast for three days|I became queen in place of Vashti
Samuel|Eli|Nathan|David|1 Samuel 1–16|Every year my mother brought me a little robe|I heard my name called at night|I rebuked a king over the spoils of war|I served the Lord at Shiloh|I anointed Saul and David
Jacob|Esau|Isaac|Laban|Genesis 25–35|I was born holding my brother's heel|I served fourteen years for two wives|I dreamed of a ladder|I wrestled until dawn and was left limping|I had twelve sons
Elisha|Elijah|Gehazi|Micaiah|1 Kings 19:19-21; 2 Kings 2–6|I was ploughing with twelve pairs of oxen|I made an axe head float|I helped a widow with some oil|I sent Naaman to wash in the Jordan|I picked up Elijah's cloak
Mordecai|Haman|Nehemiah|Zerubbabel|Esther 2–10|I was of the tribe of Benjamin|I uncovered a plot against the king|I used to sit at the king's gate|I was led through the city on horseback in royal robes|I refused to bow down to Haman
Joab|Abner|Amasa|Benaiah|2 Samuel 2–20; 1 Kings 2:28-34|My mother's name was Zeruiah|Abishai and Asahel were my brothers|Uriah brought me a letter from the king|I took hold of the horns of the altar|I was commander of David's army`,
`Jericho|Ai|Hebron|Bethel|Deuteronomy 34:3; Joshua 2; 6; 2 Kings 2:18-22; Luke 19:1|I am called the city of palm trees|Elisha healed my waters|Zacchaeus lived here|Rahab hid two spies here|My walls fell at the sound of the trumpets
The Sea of Galilee|The Dead Sea|The Red Sea|The Jordan|Luke 5:1; John 6:1; 21:1-11; Matthew 4:18; 8:24-26; 14:25|I am also called the lake of Gennesaret|I also have the name Tiberias|Here Simon and Andrew cast their nets|A storm on me was calmed with a word|Jesus walked on me
Damascus|Antioch|Tyre|Tarsus|Isaiah 7:8; 2 Kings 5:12; Acts 9|I am the capital of Syria|Abana and Pharpar are my rivers|A man was let down through my walls in a basket|Ananias lived here|Here Saul regained his sight
Solomon's temple|The tabernacle|The tower of Babel|The palace of Ahasuerus|1 Kings 5–8; 2 Kings 25:9|I was built in seven years|No sound of a hammer was heard during the work|I was lined with cedar wood|I had two bronze pillars in front of my porch|The Babylonians set me on fire
Manna|Dew|Myrrh|Flour|Exodus 16; Hebrews 9:4|I was white and looked like coriander seed|I tasted like wafers made with honey|I went bad if I was kept until morning|I was kept in a golden jar|I fell in the desert, but not on the Sabbath
Antioch in Syria|Ephesus|Corinth|Philippi|Acts 11:19-30; 13:1-3|Barnabas was sent to visit my church|Agabus came here to announce a famine|I sent help to the brothers in Judea|Barnabas and Saul set out on mission from me|Here the disciples were first called Christians`];

const ORDINE_2 = [
`${T}|Genesis 4–8|Cain kills Abel|Enoch is taken by God|Noah builds the ark|The dove returns with an olive leaf
${T}|Exodus 14–40|The crossing of the sea|The first manna|The golden calf|The tabernacle is completed
${T}|Numbers 13–21|The spies in Canaan|Korah's rebellion|The death of Aaron|The bronze serpent
${T}|Ezra 1 – Nehemiah 8|Cyrus allows the return|The temple is rebuilt|The walls are completed|Ezra reads the law to the people
The kings of Israel, from first to last|1 Kings 12 – 2 Kings 9|Jeroboam|Omri|Ahab|Jehu
${T}|2 Kings 17–25|The fall of Samaria|Sennacherib threatens Jerusalem|The book of the law is found|The temple is burned`,
`The books, in the order they appear in the Bible|Contents page of the Bible|Job|Psalms|Proverbs|Ecclesiastes
The vision of the dry bones, from beginning to end|Ezekiel 37:7-10|The bones come together|They receive tendons and flesh|They are covered with skin|Breath enters them and they live
The prophets, in the order they appear in the Bible|Contents page of the Bible|Joel|Amos|Jonah|Nahum
The beasts seen by Daniel, from first to last|Daniel 7:4-7|Like a lion|Like a bear|Like a leopard|With iron teeth
The kings named in the book of Daniel, from first to last|Daniel 1–10|Nebuchadnezzar|Belshazzar|Darius|Cyrus
The life of Jeremiah, from the first event to the last|Jeremiah 1; 36; 38–39|He receives his call|The king burns his scroll|He is lowered into the cistern|Jerusalem is captured`,
`${T}|Matthew 2|The Magi worship the child|The family flees to Egypt|Herod dies|The family goes to live in Nazareth
The parable of the good Samaritan, from beginning to end|Luke 10:30-34|A man is attacked by robbers|A priest passes by|A Levite passes by|A Samaritan stops
${T}|Luke 24|The women go to the tomb|Two disciples go to Emmaus|Jesus appears to the eleven|Jesus is taken up to heaven
Where the seed falls, in the order of the parable|Matthew 13:4-8|Along the path|On rocky places|Among thorns|On good soil
The ancestors of Jesus in Matthew, from the oldest|Matthew 1:2-16|Judah|Boaz|Hezekiah|Zerubbabel
The blessed, in the order Jesus names them|Matthew 5:3-9|The poor in spirit|The meek|The merciful|The peacemakers`,
`${T}|Acts 1–5|Matthias is chosen|The Holy Spirit comes|Peter heals a lame man|Ananias and Sapphira lie
The books, in the order they appear in the Bible|Contents page of the Bible|Acts|Romans|Hebrews|Revelation
The conversion of Saul, from beginning to end|Acts 9:3-25|A light flashes around him|He is blind for three days|Ananias lays hands on him|He escapes in a basket
The letters, in the order they appear in the Bible|Contents page of the Bible|Galatians|Colossians|Titus|James
The stops on Paul's first journey, in order|Acts 13–14|Cyprus|Antioch in Pisidia|Iconium|Lystra
The horses of Revelation, from first to last|Revelation 6:2-8|White|Red|Black|Pale`,
`The story of Esther, from beginning to end|Esther 2–7|Esther becomes queen|Haman obtains a decree against the Jews|Esther invites the king to a banquet|Haman is hanged on the gallows
The life of Samson, from the first event to the last|Judges 14–16|He kills a lion|He sets a riddle|He is betrayed by Delilah|He brings the house down on the Philistines
The life of Abraham, from the first event to the last|Genesis 13–22|He parts from Lot|Ishmael is born|Isaac is born|He goes up the mountain with Isaac
The life of Jacob, from the first event to the last|Genesis 27–33|He gets the blessing by deceit|He dreams of a ladder|He marries Rachel|He is reconciled with Esau
The ancestors of David, from the oldest|Ruth 4:18-22|Perez|Boaz|Obed|Jesse
The life of Saul, from the first event to the last|1 Samuel 9–31|He looks for his father's donkeys|He spares King Agag|He consults a woman at En-dor|He dies on Mount Gilboa`,
`From the smallest number to the largest|Matthew 12:40; Revelation 1:11; Genesis 49:28|Jonah's days in the fish|The books of Moses|The churches of Revelation|The tribes of Israel
The plagues of Egypt, from first to last|Exodus 7–12|Water turned to blood|The gnats|The locusts|The death of the firstborn
The stops of the exodus, from first to last|Exodus 12:37; 15:23-27; 17:1|Rameses|Marah|Elim|Rephidim
From the smallest number to the largest|Numbers 13:1-16; Revelation 4:4; Exodus 15:27; 1 Kings 18:4|The spies in Canaan|The elders around the throne|The palm trees at Elim|The prophets hidden by Obadiah
From the smallest number to the largest|Acts 19:14; Numbers 35:7; Nehemiah 6:15; Isaiah 66|The sons of Sceva|The cities of the Levites|The days taken to complete the walls|The chapters of Isaiah
Who lived longest? From the shortest life to the longest|Joshua 24:29; Deuteronomy 34:7; Genesis 23:1; 35:28|Joshua|Moses|Sarah|Isaac`];

const INTRUSO_2 = [
`Joshua|Genesis|Leviticus|Numbers|Joshua 1:1|The others are among the five books of Moses; Joshua comes straight after.
Jezebel|Sarah|Rebekah|Rachel|1 Kings 16:31; Genesis 17:15; 24:67; 29:28|The others were wives of the patriarchs; Jezebel was King Ahab's wife.
Eleazar|Korah|Dathan|Abiram|Numbers 16:1; 20:28|The others rebelled against Moses; Eleazar succeeded Aaron.
Ahab|Jehoshaphat|Asa|Hezekiah|1 Kings 15:9; 16:29; 22:41; 2 Kings 18:1|The others reigned over Judah; Ahab reigned over Israel.
Og|Balak|Eglon|Mesha|Deuteronomy 3:11; Numbers 22:4; Judges 3:12; 2 Kings 3:4|The others were kings of Moab; Og was king of Bashan.
Zerubbabel|Sanballat|Tobiah|Geshem|Ezra 3:2; Nehemiah 2:19|The others opposed Nehemiah; Zerubbabel led the return of the exiles.`,
`Jonah|Isaiah|Jeremiah|Ezekiel|Jonah 1:1|The others are major prophets; Jonah is one of the twelve minor prophets.
Acts|Psalms|Proverbs|Ecclesiastes|Acts 1:1|The others are poetry books of the Old Testament; Acts tells of the church.
A camel|A lion|A bear|A leopard|Daniel 7:4-6|The others appear in Daniel's vision of the beasts.
Nebuchadnezzar|Ahaz|Hezekiah|Uzziah|Isaiah 1:1; Daniel 1:1|The others are kings of Judah in Isaiah's time; Nebuchadnezzar was king of Babylon.
Shaphan|Hilkiah|Buzi|Pethuel|2 Kings 22:8; Jeremiah 1:1; Ezekiel 1:3; Joel 1:1|The others were fathers of prophets; Shaphan was King Josiah's secretary.
Anathoth|Nineveh|Babylon|Tyre|Jeremiah 1:1; Nahum 1:1; Isaiah 13:1; 23:1|The others are foreign cities judged by the prophets; Anathoth was Jeremiah's town.`,
`Stephen|Peter|James|John|Matthew 17:1; Acts 6:5|The others went up the mountain of the transfiguration with Jesus.
The manna|The water turned into wine|The multiplied loaves|The great catch of fish|Exodus 16:31; John 2:9; 6:11; Luke 5:6|The others are miracles of Jesus; the manna was given in Moses' time.
Tyre|Chorazin|Bethsaida|Capernaum|Matthew 11:21-23|The others saw the miracles of Jesus without repenting; Tyre is named as a comparison.
The sower|The good Samaritan|The prodigal son|The judge and the widow|Matthew 13; Mark 4; Luke 8; 10; 15; 18|The other parables are found only in Luke; the sower is in three Gospels.
Zebedee|James|Joseph|Simon|Matthew 4:21; 13:55|The other names are those of Jesus' brothers given by Matthew; Zebedee was a fisherman.
Ezekiel|Solomon|Josiah|Zerubbabel|Matthew 1:6-12|The others are named in the genealogy of Jesus in Matthew.`,
`Barabbas|Barnabas|Silas|Timothy|Matthew 27:16; Acts 13:2; 15:40; 16:3|The others travelled with Paul; Barabbas was released instead of Jesus.
Philippi|Cyprus|Malta|Patmos|Acts 13:4; 16:12; 28:1; Revelation 1:9|The others are islands; Philippi was a city in Macedonia.
Titus|Romans|Galatians|Ephesians|Titus 1:4|The other letters are addressed to churches; Titus was Paul's co-worker.
A bear|A lion|A calf|An eagle|Revelation 4:7|The others describe the living creatures around the throne.
Demas|Luke|Mark|Timothy|2 Timothy 1:2; 4:10-11|The others remained Paul's co-workers; Demas deserted him.
Corinth|Iconium|Lystra|Derbe|Acts 14:1-6; 18:1|The others were visited on Paul's first journey; Corinth on the second.`,
`Benjamin|Cain|Abel|Seth|Genesis 4:1-2, 25; 35:18|The others were sons of Adam; Benjamin was a son of Jacob.
Martha|Hannah|Sarah|Elizabeth|Luke 1:57; 10:38; 1 Samuel 1:20; Genesis 21:2|The others had a son after a long wait.
Absalom|Saul|David|Solomon|2 Samuel 15:10; 1 Samuel 13:1; 2 Samuel 5:3; 1 Kings 4:1|The others were the first three kings of Israel; Absalom rebelled against his father David.
Haman|Mordecai|Nehemiah|Daniel|Esther 3:1; 8:2; Nehemiah 2:1; Daniel 6:2|The others were Jews serving foreign kings; Haman was an enemy of the Jews.
Mephibosheth|Amnon|Adonijah|Chileab|2 Samuel 3:2-4; 4:4|The others were sons of David; Mephibosheth was a son of Jonathan.
Achsah|Noah|Hoglah|Tirzah|Numbers 27:1; Joshua 15:16|The others were daughters of Zelophehad; Achsah was a daughter of Caleb.`,
`Sinai|The Nile|The Jordan|The Euphrates|Exodus 19:20|The others are rivers; Sinai is a mountain.
The sling|The lyre|The trumpet|The cymbals|1 Samuel 17:50; Psalm 150:3-5|The others are musical instruments; David struck Goliath with the sling.
Damascus|Gaza|Ashdod|Gath|1 Samuel 6:17; 1 Kings 11:24|The others were Philistine cities.
Iron|Gold|Silver|Bronze|Exodus 25:3|The other metals were requested as an offering for the tabernacle.
Purim|Nisan|Adar|Chislev|Esther 3:7; 9:26; Nehemiah 1:1; 2:1|The others are months of the Hebrew calendar; Purim is a festival.
The shekel|The cubit|The span|The reed|Ezekiel 40:5; Genesis 23:15|The others are measures of length; the shekel was a weight.`];

// THIRD COLLECTION. Same formats; for each area: easy, medium, expert.
const DIRETTE_3 = [[
`What sign of the covenant did God give after the flood?|The rainbow in the clouds|A star|A pillar of fire|An engraved stone|Genesis 9:13|God promised never again to send a flood to destroy the earth.
What did Rahab tie in her window so she would be recognised?|A scarlet cord|A lamp|A white veil|A palm branch|Joshua 2:18|Thanks to that sign her family was spared.`,
`Which brother suggested selling Joseph instead of killing him?|Judah|Reuben|Simeon|Levi|Genesis 37:26-27|Reuben had wanted to save him and take him back to their father.
In front of which king did David pretend to be mad?|Achish|Agag|Hiram|Eglon|1 Samuel 21:12-15|Achish was the Philistine king of Gath.`,
`Which sons of Aaron died for offering unauthorised fire?|Nadab and Abihu|Eleazar and Ithamar|Hophni and Phinehas|Eldad and Medad|Leviticus 10:1-2|Worship called for reverence before the holiness of God.
Which son of Gideon had himself proclaimed king at Shechem?|Abimelech|Jotham|Jether|Zebah|Judges 9:6|His brother Jotham exposed him with the parable of the trees.`], [
`Which king reluctantly had Daniel thrown into the lions' den?|Darius|Cyrus|Nebuchadnezzar|Belshazzar|Daniel 6:14-16|He spent the night fasting and ran to the den at dawn.
What did Job scrape himself with as he sat in the ashes?|A piece of broken pottery|A stone|A branch|A bone|Job 2:8|He was covered with sores from head to foot.`,
`Which prophet saw a flying scroll?|Zechariah|Ezekiel|Daniel|Jeremiah|Zechariah 5:1|It was twenty cubits long and ten wide.
What Babylonian name was given to Azariah, Daniel's companion?|Abednego|Shadrach|Meshach|Belteshazzar|Daniel 1:7|The new names did not change their faith.`,
`Which prophet was killed by King Jehoiakim after fleeing to Egypt?|Uriah|Hananiah|Micah|Baruch|Jeremiah 26:20-23|He had announced the same things as Jeremiah.
Which high priest did Zechariah see in filthy clothes?|Joshua|Ezra|Hilkiah|Eliashib|Zechariah 3:1-4|The filthy clothes were replaced with splendid ones.`], [
`What did the poor widow offer in the temple?|Two small coins|A dove|A shekel|A measure of flour|Mark 12:42|Jesus said she had given more than everyone else.
How many virgins in the parable took extra oil?|5|10|7|3|Matthew 25:1-4|The other five found the door shut.`,
`Where did Jesus send the man born blind to wash?|The pool of Siloam|The Jordan|The pool of Bethesda|The Sea of Galilee|John 9:7|He went, washed and came back able to see.
To whom did Pilate send Jesus during the trial?|To Herod|To Caesar|To Lysanias|To Nicodemus|Luke 23:7|Herod hoped to see a miracle, but Jesus did not answer him.`,
`How many years did the prophetess Anna live with her husband before she was widowed?|7|3|10|12|Luke 2:36|After that she served God in the temple with fasting and prayer.
Which son of Herod ruled Judea when Joseph came back from Egypt?|Archelaus|Philip|Agrippa|Lysanias|Matthew 2:22|For fear of him the family settled in Nazareth.`], [
`At whose feet did those stoning Stephen lay their cloaks?|Saul's|Barnabas'|Gamaliel's|Nicolas'|Acts 7:58|That young man would become the apostle Paul.
What did Peter see coming down from heaven, full of animals?|A large sheet|A ladder|A chariot of fire|An ark|Acts 10:11|God was preparing him to enter the house of Cornelius.`,
`Who warned Paul of the plot to kill him?|His sister's son|His brother|A centurion|Timothy|Acts 23:16|The commander listened to him and sent Paul away by night.
Who left Paul and his companions at Perga to go back to Jerusalem?|John, also called Mark|Silas|Titus|Luke|Acts 13:13|Years later Paul wrote that he was useful to him in his ministry.`,
`Who was proposed along with Matthias to take the place of Judas?|Joseph, called Barsabbas|Stephen|Barnabas|Silas|Acts 1:23|He was also known as Justus.
Who loved to be first, according to the third letter of John?|Diotrephes|Demetrius|Gaius|Demas|3 John 9|In the same letter Demetrius, instead, is well spoken of.`], [
`Who brought up Esther after her parents died?|Mordecai|Haman|Hegai|Ezra|Esther 2:7|He was her cousin.
Which daughter of Saul became David's wife?|Michal|Merab|Abigail|Tamar|1 Samuel 18:27|She saved him by letting him down from the window.`,
`Who was Abigail's rich and rude husband?|Nabal|Uriah|Boaz|Achish|1 Samuel 25:3|He refused to help David and his men.
What were the names of the priest Eli's two sons?|Hophni and Phinehas|Nadab and Abihu|Eleazar and Ithamar|Eldad and Medad|1 Samuel 1:3|They died on the same day the ark was captured.`,
`Whom did Absalom put in command of the army in place of Joab?|Amasa|Abishai|Abner|Benaiah|2 Samuel 17:25|Later he was treacherously killed by Joab.
Which woman hid little Joash from Athaliah?|Jehosheba|Huldah|Jezebel|Abishag|2 Kings 11:2|She was the sister of King Ahaziah.`], [
`In which city did Paul find an altar dedicated to an unknown god?|Athens|Corinth|Rome|Ephesus|Acts 17:22-23|That is where he began his speech.
To which land did Moses flee after killing an Egyptian?|Midian|Moab|Edom|Canaan|Exodus 2:15|There he met his future wife by a well.`,
`By which river did Jacob wrestle all night?|Jabbok|Cherith|Kishon|Kidron|Genesis 32:22-24|At dawn he was given the name Israel.
In which city did Peter stay with Simon the tanner?|Joppa|Caesarea|Lydda|Antioch|Acts 9:43|He had raised Tabitha there.`,
`On which plain was Nebuchadnezzar's golden statue set up?|Dura|Shinar|Ono|Megiddo|Daniel 3:1|It was in the province of Babylon.
In which valley was Achan stoned?|Achor|Eshcol|Aijalon|Siddim|Joshua 7:24-26|Hosea would turn it into an image of hope.`]];

const CHI_3 = [
`Moses|Aaron|Joshua|Samuel|Exodus 2–34; Numbers 12:3|I named my son Gershom|I was more humble than anyone else on earth|I defended some girls by a well in Midian|I had a brother named Aaron|I received the tablets of the law
Joshua|Caleb|Moses|Gideon|Numbers 13; Joshua 1–10|I was of the tribe of Ephraim|I fought Amalek while others prayed on the hill|I was one of the twelve spies|I asked the sun to stop|I led Israel into the promised land
Hezekiah|Josiah|Ahaz|Manasseh|2 Kings 18–20|I broke the bronze serpent into pieces|I showed my treasures to the envoys from Babylon|I spread out a threatening letter before the Lord|The prophet Isaiah used to speak to me|I was given fifteen more years of life
Zerubbabel|Nehemiah|Ezra|Gedaliah|Ezra 2–5; Haggai 1–2|My father's name was Shealtiel|Matthew names me among the ancestors of Jesus|I was governor of Judah|I came back from Babylon with the first exiles|I rebuilt the temple with Joshua the priest
Asa|Jehoshaphat|Hezekiah|Joash|1 Kings 15; 2 Chronicles 14–16|I removed Maacah from her position as queen mother|An Ethiopian army marched against me|I reigned for forty-one years|I sent silver and gold to the king of Syria|I had a severe disease in my feet
Jehu|Zimri|Omri|Ahab|2 Kings 9–10|I was anointed by a young prophet sent by Elisha|My companions spread their cloaks under me|I drove my chariot like a madman|I killed King Joram with an arrow|I had Jezebel thrown from the window`,
`Job|Elihu|Eliphaz|Bildad|Job 1–42|I offered sacrifices for my children early in the morning|I lived in the land of Uz|I cursed the day I was born|Three friends sat with me for seven days|I lost everything, but I did not deny God
Nebuchadnezzar|Belshazzar|Darius|Cyrus|Daniel 2–4|I lost sleep over a dream|I walked on the roof of my palace boasting|I lived with the animals and ate grass like an ox|I had a great golden statue set up|I had a furnace heated seven times hotter
Belshazzar|Darius|Nebuchadnezzar|Ahasuerus|Daniel 5|I gave a banquet for a thousand of my nobles|I sent for the cups taken from the temple|My knees knocked together|I promised purple robes and a gold chain|I saw a hand writing on the wall
Baruch|Ebed-melech|Gedaliah|Shaphan|Jeremiah 32; 36; 45|My father's name was Neriah|I kept a deed of purchase in a clay jar|God told me not to seek great things for myself|I read a scroll aloud in the temple|I wrote down what Jeremiah dictated
Ebed-melech|Baruch|Gedaliah|Pashhur|Jeremiah 38–39|I served in the king's palace|I was an Ethiopian|The Lord promised to save me because I had trusted in him|I took some men with me, and rags and ropes|I pulled Jeremiah out of the cistern
Zedekiah|Jehoiakim|Jehoiachin|Josiah|2 Kings 24–25; Jeremiah 37–39|I used to be called Mattaniah|I became king at the age of twenty-one|I questioned Jeremiah in secret|I fled by night but was caught near Jericho|I was the last king of Judah`,
`Lazarus|Jairus|Simon the leper|Nicodemus|John 11–12|I lived in Bethany|I was at the table when a perfume filled the house|The leaders wanted to have me killed too|My sisters sent for Jesus|I came out of the tomb after four days
Thomas|Philip|Bartholomew|Andrew|John 11:16; 14:5; 20:24-28; 21:2|I was ready to die with Jesus|I told Jesus that we did not know the way|I went back to fishing with Peter|They called me Didymus|I wanted to see the mark of the nails
Zechariah|Simeon|Joseph|Cleopas|Luke 1|I was from the division of Abijah|I was offering incense when I saw an angel|I could not speak for months|I wrote a name on a tablet|I became the father of John the Baptist
Bartimaeus|Malchus|Zacchaeus|Jairus|Mark 10:46-52|My name recalls my father's|Many people told me to be quiet|I threw off my cloak|I begged by the roadside near Jericho|I called out to Jesus, son of David, and I could see again
Caiaphas|Annas|Pilate|Gamaliel|Matthew 26; John 11:49-50; 18:13|I was the son-in-law of a very influential man|I said it was better for one man to die|I tore my robes|The council met in my palace|I was high priest at the trial of Jesus
Simon of Cyrene|Joseph of Arimathea|Malchus|Barabbas|Mark 15:21; Luke 23:26|I was coming in from the country|I had two sons, Alexander and Rufus|My city was in Africa|Some soldiers stopped me on the road|I carried the cross behind Jesus`,
`Philip the evangelist|Stephen|Silas|Apollos|Acts 6; 8; 21:8-9|I had four daughters|I was one of the seven chosen to serve at the tables|I proclaimed Christ in Samaria|An angel sent me to the road to Gaza|I baptised an Ethiopian official
John the apostle|James|Peter|Andrew|John 20:4; Acts 3–4; 12:2; Galatians 2:9; Revelation 1:9|I was regarded as a pillar of the church|I was arrested after a lame man was healed|My brother James was killed by Herod|I ran to the tomb faster than Peter|I received a revelation on Patmos
Onesimus|Tychicus|Epaphras|Archippus|Philemon 10-18; Colossians 4:9|My name means "useful"|I travelled with Tychicus to Colossae|Paul called me the child he had fathered in chains|Once I had been useless to my master|I was Philemon's slave
Aquila|Apollos|Crispus|Titus|Acts 18; Romans 16:3-5|I was originally from Pontus|A church met in my house|I left Rome because of an order from Claudius|I made tents with Paul|My wife was Priscilla
Agabus|Silas|Ananias|Simeon called Niger|Acts 11:28; 21:10-11|I came down from Jerusalem to Antioch|I went from Judea to Caesarea|I announced a great famine|I was a prophet|I tied myself up with Paul's belt
Porcius Festus|Felix|Agrippa|Gallio|Acts 25–26|I found a prisoner left by the man before me|I did not know what to write to the emperor|I had Agrippa and Bernice listen to Paul|I told Paul he was out of his mind|I sent Paul to Caesar`,
`David|Saul|Solomon|Jonathan|1 Samuel 16 – 2 Samuel 5|I was the youngest of eight brothers|I took bread and cheese to the battlefield|I spared a king in a cave|I played the lyre|I faced Goliath with a sling
Esau|Ishmael|Jacob|Laban|Genesis 25–33|I was also called Edom|I was a skilful hunter|I was very hairy|I embraced my brother after years of hatred|I sold my birthright for some stew
Naaman|Gehazi|Abner|Ben-hadad|2 Kings 5|I took away soil from Israel on two mules|I got angry because the cure seemed too simple|A young Israelite girl gave me hope|I commanded the army of the king of Syria|I dipped myself seven times in the Jordan
Jonathan|Ish-bosheth|Abner|Adonijah|1 Samuel 14; 18–20; 31|I ate some honey without knowing about an oath|I attacked a Philistine outpost with my armour-bearer|I used arrows as a signal|I died on Mount Gilboa|I was Saul's son and David's friend
Hushai|Ahithophel|Zadok|Ittai|2 Samuel 15–17|I went to meet the king with my robe torn|I was an Archite|I might have been a burden during the flight|I sent news through the priests|I made Ahithophel's advice fail
Vashti|Zeresh|Jezebel|Athaliah|Esther 1–2|I gave a banquet for the women in the royal palace|I was very beautiful|Seven eunuchs came to call me|I refused to appear before the king|Esther took my place`,
`Noah's ark|The ark of the covenant|The tabernacle|Moses' basket|Genesis 6–8|I was three hundred cubits long|I was coated with pitch|I had three decks|I came to rest on the mountains of Ararat|I gave shelter to animals of every kind
Sinai|Nebo|Carmel|Tabor|Exodus 19; 34; 1 Kings 19|No one was to touch me, on pain of death|I am also called Horeb|Elijah walked forty days to reach me|I was covered with smoke and trembled|On me God gave the law
Ephesus|Corinth|Philippi|Athens|Acts 19; Revelation 2:1-7|In my theatre the crowd shouted for two hours|Books of magic were burned here|Paul taught here in the hall of Tyrannus|I was the first of the seven churches to receive a message|I was famous for the temple of Artemis
Samaria|Jerusalem|Bethel|Shechem|1 Kings 16:24; 2 Kings 17:5-6; Acts 8:5|I was built on a hill bought for two talents|My name comes from Shemer|I was besieged for three years|Philip preached here, to the great joy of many|I was the capital of the kingdom of Israel
Hebron|Bethlehem|Shechem|Jericho|Genesis 23:2, 19; Joshua 14:13-15; 2 Samuel 2:11|I was called Kiriath-arba|I was given to Caleb as an inheritance|The cave of Machpelah is near me|Absalom had himself proclaimed king here|David reigned here for seven years and six months
Aaron's staff|Moses' staff|The lampstand|The breastpiece|Exodus 7:10-12; Numbers 17:8; Hebrews 9:4|I swallowed up others like me|I spent a night in the tent with those of the other tribes|I am mentioned in the letter to the Hebrews|I belonged to the tribe of Levi|I blossomed and produced almonds`];

const ORDINE_3 = [
`${T}|Exodus 1–14|Pharaoh oppresses Israel|Moses is saved from the water|Moses sees the burning bush|Israel crosses the sea
${T}|Joshua 2–6|Rahab hides the spies|Israel crosses the Jordan|Israel celebrates the Passover at Gilgal|The walls of Jericho fall
The story of Gideon, from the first event to the last|Judges 6–7|An angel appears to Gideon|Gideon tears down the altar of Baal|Gideon asks for the sign of the fleece|The three hundred blow their trumpets
The life of Solomon, from the first event to the last|1 Kings 1–10|Solomon becomes king|Solomon asks for wisdom at Gibeon|The temple is dedicated|The queen of Sheba arrives
The journey of the ark, from the first event to the last|1 Samuel 4–7|The ark is captured by the Philistines|The statue of Dagon falls|The ark returns to Beth-shemesh|The ark is received at Kiriath-jearim
The last kings of Judah, from first to last|2 Kings 22–24|Josiah|Jehoahaz|Jehoiakim|Zedekiah`,
`Jonah's flight, from beginning to end|Jonah 1|Jonah boards the ship|A storm breaks out|The sailors cast lots|Jonah is thrown into the sea
The trial of the furnace, from beginning to end|Daniel 3|The king sets up a golden statue|Three young men refuse to worship it|The three are thrown into the fire|The king sees four men in the furnace
Belshazzar's night, from beginning to end|Daniel 5|The king gives a banquet|A hand writes on the wall|Daniel explains the writing|Darius receives the kingdom
Who speaks to Job, in order|Job 4; 8; 11; 32|Eliphaz|Bildad|Zophar|Elihu
Jeremiah's scroll, from beginning to end|Jeremiah 36|Jeremiah dictates the words to Baruch|Baruch reads the scroll in the temple|The king burns the scroll|Baruch writes another scroll
Zechariah's visions, from first to last|Zechariah 1–5|The horses among the myrtles|The man with the measuring line|The golden lampstand|The flying scroll`,
`The passion of Jesus, from the first event to the last|Matthew 26–27|Jesus is arrested|Jesus is taken to Pilate|Jesus is crucified|Jesus is laid in the tomb
The meeting with Zacchaeus, from beginning to end|Luke 19:1-10|Zacchaeus climbs a sycamore fig|Jesus looks up and calls him|Zacchaeus welcomes Jesus gladly|Zacchaeus promises to pay back
The temptation of Jesus in Matthew, from beginning to end|Matthew 4:3-11|The stones to turn into bread|The leap from the temple|The kingdoms of the world|The angels serve Jesus
Jairus and the sick woman, from beginning to end|Mark 5:22-42|Jairus begs Jesus|A woman touches Jesus' garment|News comes that Jairus' daughter is dead|The girl gets up and walks
The apostles, in the order Matthew lists them|Matthew 10:2-4|Andrew|Philip|Thomas|Thaddaeus
The man born blind, from beginning to end|John 9|Jesus puts mud on his eyes|The man washes in the pool of Siloam|The Jews question his parents|The man is thrown out`,
`Peter set free, from beginning to end|Acts 12:4-14|Peter is put in prison|An angel wakes him|The iron gate opens|Rhoda recognises his voice
Philip and the Ethiopian, from beginning to end|Acts 8:26-39|Philip goes to the road to Gaza|Philip hears Isaiah being read|Philip tells him about Jesus|The Ethiopian is baptised
Peter and Cornelius, from beginning to end|Acts 10|Cornelius sees an angel|Peter sees a large sheet|Peter enters Cornelius' house|The Holy Spirit comes on those listening
${T}|Acts 19–20|Paul teaches in the hall of Tyrannus|Demetrius starts a riot|Eutychus falls from the window|Paul says goodbye to the elders of Ephesus
Paul's trial, from the first event to the last|Acts 21–25|Paul is arrested in the temple|Paul speaks before the Sanhedrin|Paul appears before Felix|Paul appeals to Caesar
What the first trumpets strike, from the first to the fourth|Revelation 8:7-12|The earth|The sea|The rivers|The sun`,
`The story of Ruth, from beginning to end|Ruth 1–4|Ruth follows Naomi|Ruth gleans in the fields|Ruth goes to Boaz' threshing floor|Obed is born
Samuel's childhood, from beginning to end|1 Samuel 1–3|Hannah prays at Shiloh|Samuel is born|Samuel is entrusted to Eli|God calls Samuel at night
King David, from the first event to the last|2 Samuel 11–18|David sins with Bathsheba|Nathan rebukes David|David flees from Jerusalem|Absalom dies
The life of Elisha, from the first event to the last|2 Kings 2–6|He picks up Elijah's cloak|He multiplies the widow's oil|He sends Naaman to the Jordan|He makes an iron axe head float
David's sons born in Hebron, from the firstborn|2 Samuel 3:2-4|Amnon|Chileab|Absalom|Adonijah
The ancestors, from the oldest|Exodus 6:16-20|Levi|Kohath|Amram|Moses`,
`From the smallest number to the largest|Exodus 34:28-29; Genesis 49:28; 7:12|The tablets of the law|The commandments|The tribes of Israel|The days of rain in the flood
From the smallest number to the largest|John 6:9-13; 2:6; Matthew 15:37|The boy's barley loaves|The water jars at Cana|The baskets left after the four thousand|The baskets left after the five thousand
The books, from shortest to longest by number of chapters|Contents page of the Bible|Obadiah|Jonah|Daniel|Genesis
The places of Jesus in Matthew, from first to last|Matthew 2:1-23; 4:13|Bethlehem|Egypt|Nazareth|Capernaum
From the shortest measurement to the longest|Exodus 25:10; Deuteronomy 3:11; 1 Kings 6:2; Genesis 6:15|The ark of the covenant|Og's bed|Solomon's temple|Noah's ark
Paul's last journey, from the first stop to the last|Acts 28:12-16|Syracuse|Rhegium|Puteoli|Rome`];

const INTRUSO_3 = [
`Esau|Reuben|Judah|Levi|Genesis 25:25; 35:23|The others were sons of Jacob; Esau was his brother.
David|Gideon|Samson|Deborah|Judges 4:4; 8:28; 16:31; 2 Samuel 5:3|The others were judges of Israel; David was king.
Saul|David|Solomon|Rehoboam|1 Samuel 9:1-2; 16:1; 1 Kings 14:21|The others were from the tribe of Judah; Saul was from Benjamin.
Nineveh|Bethel|Shechem|Shiloh|Genesis 12:6-8; Joshua 18:1; Jonah 1:2|The others were in the land of Israel; Nineveh was an Assyrian city.
Hezekiah|Manasseh|Amon|Jehoiakim|2 Kings 18:3; 21:2, 20; 23:37|The others did evil in the eyes of the Lord; Hezekiah did what was right.
Abimelech|Tola|Jair|Elon|Judges 9:6; 10:1-3; 12:11|The others were judges of Israel; Abimelech had himself proclaimed king at Shechem.`,
`Proverbs|Hosea|Joel|Amos|Proverbs 1:1; Hosea 1:1; Joel 1:1; Amos 1:1|The others are prophetic books; Proverbs is a book of wisdom.
Daniel|Shadrach|Meshach|Abednego|Daniel 3:20; 6:16|The others were thrown into the furnace; Daniel into the lions' den.
Ezekiel|Isaiah|Hosea|Micah|Isaiah 1:1; Hosea 1:1; Micah 1:1; Ezekiel 1:1-3|The others prophesied in Hezekiah's time; Ezekiel during the exile.
Horses|Sheep|Camels|Oxen|Job 1:3|The other animals are in the list of Job's possessions.
Nineveh|Damascus|Gaza|Tyre|Amos 1:3-9; Nahum 1:1|The others are judged in the first chapter of Amos; Nahum speaks against Nineveh.
Zophar|Jemimah|Keziah|Keren-happuch|Job 2:11; 42:14|The others were Job's daughters; Zophar was one of his friends.`,
`Barabbas|Andrew|Philip|Thomas|Matthew 10:2-3; 27:16|The others were apostles.
A sword|A coin|A sheep|A son|Luke 15:4-24|The others are lost and found in the parables of Luke 15.
Zacchaeus|Bartimaeus|Malchus|Peter's mother-in-law|Mark 10:46-52; Luke 22:50-51; John 18:10; Matthew 8:14-15; Luke 19:2|The others were healed by Jesus; Zacchaeus was a chief tax collector.
Luke|Matthew|John|Peter|Matthew 10:2-3; Colossians 4:14|The others were among the twelve apostles; Luke was a doctor and Paul's co-worker.
Berea|Nain|Cana|Bethsaida|Luke 7:11; John 2:11; 12:21; Acts 17:10|The others are places Jesus visited; Berea belongs to Paul's journey.
Gamaliel|Annas|Caiaphas|Abiathar|Acts 5:34; Luke 3:2; Mark 2:26|The others are named as high priests; Gamaliel was a teacher of the law.`,
`Mark|Romans|Ephesians|Colossians|Mark 1:1; Romans 1:1; Ephesians 1:1; Colossians 1:1|The others are letters of Paul; Mark is a Gospel.
Herod|Peter|John|Paul|Acts 4:3; 12:4; 16:23|The others were put in prison for the gospel; Herod had Peter locked up.
Epaphras|Felix|Festus|Gallio|Acts 18:12; 24:24; 25:1; Colossians 1:7|The others were Roman authorities; Epaphras was a servant of Christ.
Smyrna|Corinth|Philippi|Thessalonica|1 Corinthians 1:2; Philippians 1:1; Acts 17:1; Revelation 2:8|Paul wrote to the churches in the other cities; Smyrna receives a message in Revelation.
Sosthenes|Crispus|Gaius|Stephanas|1 Corinthians 1:1-16|The others were baptised by Paul in Corinth; Sosthenes is the brother named with him at the start of the letter.
Tychicus|Hymenaeus|Alexander|Philetus|1 Timothy 1:20; 2 Timothy 2:17; 4:12|The others upset the faith of some; Tychicus was a faithful co-worker.`,
`Lot|Shem|Ham|Japheth|Genesis 6:10; 11:27|The others were sons of Noah; Lot was Abraham's nephew.
Herodias|Mary|Elizabeth|Anna|Luke 1:41-46; 2:36-38; Mark 6:17|The others praised God for the coming of Jesus; Herodias hated John the Baptist.
Uriah|Joab|Abishai|Asahel|2 Samuel 2:18; 11:3|The others were brothers, sons of Zeruiah; Uriah was Bathsheba's husband.
Elkanah|Eli|Zadok|Phinehas|1 Samuel 1:1-9; 2 Samuel 8:17; Numbers 25:7|The others were priests; Elkanah was Hannah's husband.
Abishag|Ahinoam|Haggith|Maacah|2 Samuel 3:2-4; 1 Kings 1:3-4|The others bore David sons; Abishag cared for him in his old age.
Jether|Perez|Zerah|Shelah|Genesis 38:5, 29-30; Judges 8:20|The others were sons of Judah; Jether was a son of Gideon.`,
`Rome|Bethlehem|Nazareth|Capernaum|Matthew 2:1, 23; 4:13; Acts 28:16|Jesus lived in the others; Paul was taken to Rome.
The golden calf|The ark|The lampstand|The table of the bread|Exodus 25:10, 23, 31; 32:4|The others were made at God's command; the calf was an idol.
The Kishon|Tabor|Nebo|Hermon|Judges 4:6-7; Deuteronomy 34:1; Psalm 133:3|The others are mountains; the Kishon is a river.
Wheat|Nard|Myrrh|Frankincense|Song of Songs 4:14; Ruth 2:23|The others are perfumes; wheat is a grain.
The Abana|The Cherith|The Kishon|The Jabbok|2 Kings 5:12; 1 Kings 17:3; 18:40; Genesis 32:22|The others are streams in the land of Israel; the Abana is a river of Damascus.
Gaza|Sodom|Gomorrah|Zeboiim|Genesis 14:2; Joshua 13:3|The others were allied cities in Abram's time; Gaza was a Philistine city.`];

// FIND THE VERSE: the verse retold in our own words (never quoted)|reference|wrong|wrong|wrong|where to look
// For each area: easy (the chapter is given), medium (the book is given), expert (only the part of the Bible is given).
// The verse just before or after also counts: wrong references must be at least two verses away.
const VERSO = [[
`God says it is no good for the man to be without company, and promises a helper suited to him|Genesis 2:18|Genesis 2:7|Genesis 2:15|Genesis 2:24|Genesis, chapter 2
The craftiest animal speaks up and casts doubt on what God has said|Genesis 3:1|Genesis 3:6|Genesis 3:13|Genesis 3:19|Genesis, chapter 3
God promises a man that, thanks to him, blessing will reach every family in the world|Genesis 12:3|Genesis 12:1|Genesis 12:7|Genesis 12:10|Genesis, chapter 12
Moses assures the frightened people that the Lord himself will do the fighting|Exodus 14:14|Exodus 14:10|Exodus 14:21|Exodus 14:27|Exodus, chapter 14
The commandment that comes with the promise of a long life|Exodus 20:12|Exodus 20:3|Exodus 20:8|Exodus 20:15|Exodus, chapter 20
A leader of Israel declares that he and his family have decided whom to serve|Joshua 24:15|Joshua 24:2|Joshua 24:19|Joshua 24:27|Joshua, chapter 24`,
`A father answers his son that God is the one who will see to the lamb|Genesis 22:8|Genesis 22:2|Genesis 15:6|Genesis 18:14|The book of Genesis
A brother forgives: God has turned the harm planned against him into good|Genesis 50:20|Genesis 37:28|Genesis 41:16|Genesis 48:11|The book of Genesis
God reveals his own name to Moses, linked to the verb "to be"|Exodus 3:14|Exodus 4:11|Exodus 19:5|Exodus 34:28|The book of Exodus
The priests' blessing begins by asking the Lord to protect the people|Numbers 6:24|Numbers 12:3|Numbers 14:18|Numbers 23:19|The book of Numbers
The command to love God with everything you are: heart, soul and strength|Deuteronomy 6:5|Deuteronomy 8:3|Deuteronomy 30:19|Deuteronomy 31:6|The book of Deuteronomy
God wants a smaller army, so that the people will not boast of having saved themselves|Judges 7:2|Judges 4:9|Judges 6:15|Judges 16:28|The book of Judges`,
`A prophet rebukes a king: to God, listening to his voice matters more than sacrifices|1 Samuel 15:22|Joshua 1:8|2 Samuel 7:12|1 Kings 8:27|The historical books of the Old Testament
God sees what is inside a person, while human beings stop at appearances|1 Samuel 16:7|1 Samuel 10:23|1 Kings 3:9|2 Chronicles 16:9|The historical books of the Old Testament
This is not a day to be sad: the people's strength lies in the joy that comes from God|Nehemiah 8:10|Ezra 3:11|Nehemiah 4:14|2 Chronicles 20:21|The historical books of the Old Testament
If the people humble themselves, pray and change their ways, God forgives and heals the land|2 Chronicles 7:14|1 Kings 8:27|2 Kings 17:13|Ezra 9:6|The historical books of the Old Testament
God is not like us: he tells no lies and does not go back on his decisions|Numbers 23:19|Exodus 33:11|Leviticus 19:18|Deuteronomy 7:9|The first five books of the Bible
In the desert people learn that food is not all they need to live|Deuteronomy 8:3|Genesis 3:19|Exodus 16:4|Numbers 11:4|The first five books of the Bible`], [
`Even when crossing a dark valley, the poet is not afraid|Psalm 23:4|Psalm 23:1|Psalm 23:2|Psalm 23:6|Psalm 23
Relying wholeheartedly on the Lord instead of counting on your own intelligence|Proverbs 3:5|Proverbs 3:1|Proverbs 3:9|Proverbs 3:27|Proverbs, chapter 3
Everything that happens under heaven has its right moment|Ecclesiastes 3:1|Ecclesiastes 3:12|Ecclesiastes 3:14|Ecclesiastes 3:20|Ecclesiastes, chapter 3
We have all got lost like a flock, and everyone's guilt has fallen on one alone|Isaiah 53:6|Isaiah 53:3|Isaiah 53:9|Isaiah 53:12|Isaiah, chapter 53
Even if God did not save them, three men would not bow to the statue|Daniel 3:18|Daniel 3:6|Daniel 3:14|Daniel 3:25|Daniel, chapter 3
God asks whether it is not right to have pity on a city full of people and animals|Jonah 4:11|Jonah 4:2|Jonah 4:5|Jonah 4:8|Jonah, chapter 4`,
`The poet looks towards the mountains and wonders where help will come from|Psalm 121:1|Psalm 27:1|Psalm 42:1|Psalm 90:12|The book of Psalms
God's word lights the steps of the person walking|Psalm 119:105|Psalm 119:11|Psalm 19:1|Psalm 1:3|The book of Psalms
A kind reply puts out anger|Proverbs 15:1|Proverbs 10:12|Proverbs 18:10|Proverbs 22:6|The book of Proverbs
Those who hope in the Lord find new energy and take flight like an eagle|Isaiah 40:31|Isaiah 6:8|Isaiah 9:6|Isaiah 55:8|The book of Isaiah
God knows what he has in mind for his people: peace and a future|Jeremiah 29:11|Jeremiah 1:5|Jeremiah 17:9|Jeremiah 31:33|The book of Jeremiah
In the midst of pain, a man is certain that his Redeemer is alive|Job 19:25|Job 1:21|Job 38:4|Job 42:5|The book of Job`,
`Every morning God's compassion is fresh again|Lamentations 3:23|Hosea 6:3|Joel 2:13|Nahum 1:7|The prophets, from Isaiah to Malachi
What God really asks for: justice, mercy and humility in walking with him|Micah 6:8|Amos 5:24|Hosea 6:6|Habakkuk 2:4|The twelve minor prophets
A message for Zerubbabel: what is needed is God's Spirit, not strength or force|Zechariah 4:6|Haggai 2:9|Joel 2:13|Zephaniah 3:17|The twelve minor prophets
Even if fields and stables stay empty, the prophet wants to be glad in the Lord|Habakkuk 3:18|Hosea 6:3|Joel 1:4|Malachi 3:10|The twelve minor prophets
People improve one another, like a blade being sharpened by another blade|Proverbs 27:17|Proverbs 17:17|Ecclesiastes 7:9|Job 5:17|The poetry books, from Job to Song of Songs
Two hold out better than one, and a rope with three strands does not snap easily|Ecclesiastes 4:12|Proverbs 18:24|Proverbs 27:17|Song of Songs 8:7|The poetry books, from Job to Song of Songs`], [
`Those who work for peace will be called God's children|Matthew 5:9|Matthew 5:5|Matthew 5:13|Matthew 5:37|Matthew, chapter 5
A newborn is wrapped up and laid where animals eat, because there is no space elsewhere|Luke 2:7|Luke 2:4|Luke 2:14|Luke 2:19|Luke, chapter 2
Jesus bursts into tears|John 11:35|John 11:5|John 11:25|John 11:43|John, chapter 11
Jesus explains to Thomas which is the only way to reach the Father|John 14:6|John 14:2|John 14:15|John 14:27|John, chapter 14
A person's heart is found wherever they keep what they treasure|Matthew 6:21|Matthew 6:9|Matthew 6:24|Matthew 6:33|Matthew, chapter 6
A father sees his son from far away, runs to meet him and hugs him|Luke 15:20|Luke 15:7|Luke 15:13|Luke 15:29|Luke, chapter 15`,
`Jesus invites those who are tired and burdened to come to him and find rest|Matthew 11:28|Matthew 7:7|Matthew 16:18|Matthew 28:20|The Gospel of Matthew
Jesus explains that he has come to serve others, not to have servants, and to give his life|Mark 10:45|Mark 1:17|Mark 8:36|Mark 12:31|The Gospel of Mark
On the cross Jesus asks the Father to pardon those who do not realise what is happening|Luke 23:34|Luke 6:31|Luke 12:15|Luke 22:42|The Gospel of Luke
One sign will let everyone recognise the disciples of Jesus: their love for each other|John 13:35|John 3:16|John 8:32|John 15:5|The Gospel of John
Jesus says he has come to look for and save those who were lost|Luke 19:10|Luke 4:18|Luke 9:58|Luke 10:20|The Gospel of Luke
A father cries out that he believes and, at the same time, asks for help because his faith is weak|Mark 9:24|Mark 2:5|Mark 5:36|Mark 7:28|The Gospel of Mark`,
`The greatest joy is not having power over spirits, but having your own name written in heaven|Luke 10:20|Matthew 10:8|Mark 6:12|John 15:11|One of the four Gospels
If everything Jesus did were told, the world would not be big enough for the books|John 21:25|Matthew 13:52|Mark 1:1|Luke 1:3|One of the four Gospels
Just a few people meeting in the name of Jesus are enough for him to be there with them|Matthew 18:20|Mark 3:35|Luke 24:36|John 17:21|One of the four Gospels
Anyone who starts ploughing and then turns round is not suited to God's kingdom|Luke 9:62|Matthew 8:22|Mark 10:25|John 12:24|One of the four Gospels
A grain that does not die stays alone; if it dies, it bears a great harvest|John 12:24|Matthew 13:31|Mark 4:28|Luke 8:11|One of the four Gospels
The day of rest was made for people, and not the other way round|Mark 2:27|Matthew 12:8|Luke 13:15|John 5:17|One of the four Gospels`], [
`Love knows how to wait, does good, is not jealous and does not show off|1 Corinthians 13:4|1 Corinthians 13:1|1 Corinthians 13:8|1 Corinthians 13:12|1 Corinthians, chapter 13
For those who love God, everything contributes to what is good|Romans 8:28|Romans 8:1|Romans 8:18|Romans 8:38|Romans, chapter 8
Salvation comes by grace, by means of faith: it is a present from God|Ephesians 2:8|Ephesians 2:1|Ephesians 2:14|Ephesians 2:19|Ephesians, chapter 2
The four habits of the first believers: teaching, fellowship, broken bread and prayers|Acts 2:42|Acts 2:4|Acts 2:17|Acts 2:38|Acts, chapter 2
Instead of worrying, bring every request to God, with thanks|Philippians 4:6|Philippians 4:3|Philippians 4:13|Philippians 4:19|Philippians, chapter 4
The definition of faith: being sure of what is hoped for and not yet seen|Hebrews 11:1|Hebrews 11:6|Hebrews 11:8|Hebrews 11:31|Hebrews, chapter 11`,
`Do not take the shape of this world, but let yourself be changed by a new way of thinking|Romans 12:2|Romans 3:23|Romans 5:8|Romans 10:17|The letter to the Romans
Paul says that it is Christ, and no longer he himself, who is living in him|Galatians 2:20|Galatians 3:28|Galatians 5:1|Galatians 6:2|The letter to the Galatians
Better to be swift at listening, but in no hurry to talk or lose your temper|James 1:19|James 1:5|James 2:17|James 4:7|The letter of James
God does not allow temptations beyond our strength and always opens a way out|1 Corinthians 10:13|1 Corinthians 3:16|1 Corinthians 6:19|1 Corinthians 15:55|The first letter to the Corinthians
Someone waits outside, knocks and promises to have supper with whoever opens|Revelation 3:20|Revelation 1:8|Revelation 2:10|Revelation 21:4|The book of Revelation
A frightened jailer is told what to do so that he and his family will be saved|Acts 16:31|Acts 1:8|Acts 4:12|Acts 20:35|The book of Acts`,
`The whole of Scripture comes from God and helps in teaching and correcting|2 Timothy 3:16|1 Timothy 3:16|Hebrews 4:12|2 Peter 1:21|A letter of the New Testament
Unload every worry onto God, because he looks after us|1 Peter 5:7|James 5:13|Hebrews 13:5|1 John 4:18|A letter of the New Testament
When love is complete, it chases fear away|1 John 4:18|Romans 8:15|2 Timothy 1:7|Hebrews 2:15|A letter of the New Testament
God's word is alive and cuts better than a sword with two edges|Hebrews 4:12|Ephesians 6:17|1 Peter 1:23|James 1:22|A letter of the New Testament
The Lord answers Paul that grace is enough for him: power shows itself where we are weak|2 Corinthians 12:9|Romans 8:26|1 Corinthians 1:27|Philippians 4:13|A letter of the New Testament
Whatever job you do, put your heart into it, as if for the Lord and not for people|Colossians 3:23|Ephesians 4:28|1 Thessalonians 4:11|2 Thessalonians 3:10|A letter of the New Testament`], [
`A daughter-in-law promises her mother-in-law to follow her everywhere and to share her God|Ruth 1:16|Ruth 1:4|Ruth 1:12|Ruth 1:20|Ruth, chapter 1
At night a boy hears his name called and answers that he is ready to listen|1 Samuel 3:10|1 Samuel 3:1|1 Samuel 3:13|1 Samuel 3:18|1 Samuel, chapter 3
A young man tells the giant that he comes in the Lord's name, not relying on sword and spear|1 Samuel 17:45|1 Samuel 17:4|1 Samuel 17:28|1 Samuel 17:50|1 Samuel, chapter 17
A relative points out to the queen that perhaps she came to the throne for this very moment|Esther 4:14|Esther 4:1|Esther 4:8|Esther 4:16|Esther, chapter 4
A young woman accepts what the angel has announced and calls herself the Lord's servant|Luke 1:38|Luke 1:13|Luke 1:28|Luke 1:63|Luke, chapter 1
In spite of the ban, a man goes on praying three times a day|Daniel 6:10|Daniel 6:3|Daniel 6:16|Daniel 6:22|Daniel, chapter 6`,
`A man walks with God and then cannot be found, because God has taken him to himself|Genesis 5:24|Genesis 4:26|Genesis 5:27|Genesis 6:9|The book of Genesis
After a night of wrestling, a man refuses to release the other without a blessing|Genesis 32:26|Genesis 28:16|Genesis 33:4|Genesis 35:10|The book of Genesis
A mother explains: this is the very child she had asked for in prayer|1 Samuel 1:27|1 Samuel 1:13|1 Samuel 2:19|1 Samuel 3:1|The first book of Samuel
A prophet reveals to the king that he himself is the guilty one in the story|2 Samuel 12:7|2 Samuel 7:12|2 Samuel 18:33|2 Samuel 24:10|The second book of Samuel
God calls a persecutor an instrument chosen to carry his name|Acts 9:15|Acts 4:36|Acts 8:31|Acts 11:24|The book of Acts
A disciple asks to receive a double share of his master's spirit|2 Kings 2:9|2 Kings 4:2|2 Kings 5:10|2 Kings 6:17|The second book of Kings`,
`A man called by God objects: his family is the poorest and he is the youngest|Judges 6:15|Judges 11:1|Joshua 1:9|Ruth 2:10|The books of Joshua, Judges and Ruth
At eighty-five a man feels as strong as when he was a spy|Joshua 14:11|Joshua 24:29|Judges 1:13|Ruth 4:15|The books of Joshua, Judges and Ruth
At the end of his life, an apostle says he has fought well, completed the race and held on to his faith|2 Timothy 4:7|1 Corinthians 9:24|Philippians 3:14|1 Timothy 6:12|A letter of Paul
After the earthquake and the fire, a prophet hears only a gentle sound|1 Kings 19:12|1 Kings 17:4|1 Kings 18:38|2 Kings 2:11|The two books of Kings
Paul remembers the sincere faith of a grandmother and a mother|2 Timothy 1:5|2 Timothy 3:15|1 Timothy 4:12|Titus 1:5|Paul's letters to Timothy and Titus
A man admits that before he had only heard about God, while now he has seen him|Job 42:5|Job 19:25|Psalm 34:8|Proverbs 30:5|The poetry books, from Job to Song of Songs`], [
`God asks for sandals to be removed, because that place is holy|Exodus 3:5|Exodus 3:2|Exodus 3:8|Exodus 3:12|Exodus, chapter 3
The trumpets sound, the people shout and the walls collapse|Joshua 6:20|Joshua 6:4|Joshua 6:10|Joshua 6:26|Joshua, chapter 6
Walking through the city, an apostle has seen an altar dedicated to a god nobody knows|Acts 17:23|Acts 17:11|Acts 17:18|Acts 17:34|Acts, chapter 17
The people give a name to the white food of the desert, which tastes of honey cakes|Exodus 16:31|Exodus 16:3|Exodus 16:18|Exodus 16:33|Exodus, chapter 16
Jesus promises a water that takes thirst away for good and becomes a spring|John 4:14|John 4:6|John 4:9|John 4:24|John, chapter 4
The city's gates are pearls, one for each, and the main street is gold|Revelation 21:21|Revelation 21:2|Revelation 21:12|Revelation 21:16|Revelation, chapter 21`,
`After a dream, a man is afraid and calls that place God's house and heaven's gate|Genesis 28:17|Genesis 11:9|Genesis 19:26|Genesis 35:19|The book of Genesis
God puts the sign of his covenant with the earth in the clouds|Genesis 9:13|Genesis 1:16|Genesis 8:4|Genesis 15:5|The book of Genesis
Anyone who had been bitten looked at a bronze object and stayed alive|Numbers 21:9|Numbers 13:23|Numbers 17:8|Numbers 20:11|The book of Numbers
Three hundred men are given trumpets, empty jars and torches|Judges 7:16|Judges 3:31|Judges 15:15|Judges 16:3|The book of Judges
Jesus asks a fisherman to go out to deep water and lower the nets|Luke 5:4|Luke 8:24|Luke 19:4|Luke 21:2|The Gospel of Luke
Afraid of the rocks, the sailors drop four anchors from the stern and wait for daylight|Acts 27:29|Acts 20:9|Acts 27:14|Acts 28:3|The book of Acts`,
`A piece of wood thrown into the water brings an iron axe head back to the surface|2 Kings 6:6|1 Kings 17:14|2 Kings 4:6|2 Kings 20:7|The two books of Kings
A stone is set up as a reminder that the Lord has given help up to this point|1 Samuel 7:12|1 Samuel 17:40|2 Samuel 6:6|2 Samuel 18:18|The two books of Samuel
God asks the prophet whether those bones could come back to life|Ezekiel 37:3|Isaiah 6:6|Jeremiah 13:7|Daniel 5:5|The major prophets, from Isaiah to Daniel
The list of what was in the ark: the golden jar of manna, the staff that blossomed and the tablets|Hebrews 9:4|Hebrews 11:30|1 Corinthians 10:4|1 Peter 3:20|A letter of the New Testament
God promises to meet Moses above the cover of the ark, between the two cherubim|Exodus 25:22|Exodus 40:34|Numbers 10:35|Deuteronomy 10:5|The first five books of the Bible
A tree bears fruit every month and its leaves serve to heal the nations|Revelation 22:2|Revelation 2:7|Revelation 4:6|Revelation 7:9|The last book of the Bible`]];

// SURPRISES ALONG THE ROAD. Same order as in Italian; one entry per line.
const lines = t => t.split('\n');
const events = {
  // Passages to find and read aloud
  corsa: lines(`Zephaniah 3:17
Micah 6:8
Ruth 1:16
Lamentations 3:22-23
Nehemiah 8:10
2 Timothy 1:7
Habakkuk 3:18
Hebrews 4:12
Zechariah 4:6
Ecclesiastes 4:12
Titus 3:5
Nahum 1:7
Esther 4:14
3 John 4
Ezra 7:10
Philippians 4:13
Psalm 46:1
Isaiah 40:31
Haggai 2:4
Hebrews 11:1
Lamentations 3:22
Colossians 3:16
Obadiah 21
James 1:5
2 Chronicles 7:14
Romans 8:28
Zephaniah 3:17
1 Peter 5:7`),
  // Scenes to act out without speaking
  mimo: lines(`David faces Goliath
Noah brings the animals into the ark
Jonah and the great fish
Zacchaeus climbs the sycamore fig
Samson pulls down the pillars
Moses at the burning bush
Daniel in the lions' den
Elijah fed by the ravens
Balaam and the talking donkey
Peter walks on the water
The prodigal son among the pigs
Eutychus falls asleep at the window
The good Samaritan helps the wounded man
Marching around the walls of Jericho
Adam names the animals
Gideon and the fleece
Jacob wrestles until dawn
Moses keeps his hands raised during the battle
The widow fills the jars with oil
Naaman dips himself seven times in the Jordan
Jesus calms the storm
The woman looks for the lost coin
Four friends lower a sick man through the roof
Paul shakes the viper into the fire
The shepherd finds the lost sheep
Joseph interprets Pharaoh's dreams
Jesus washes the disciples' feet
Nehemiah rebuilds the walls`),
  // Categories for the chain: the host decides whether a word counts
  catena: lines(`Books of the Bible
Women of the Bible
Animals named in the Bible
Miracles of Jesus
Parables of Jesus
Cities and countries of the Bible
Kings of Israel and Judah
Prophets
Food and drink named in the Bible
Jobs named in the Bible
Mountains, rivers and lakes of the Bible
Plants and trees named in the Bible
Objects named in the Bible
People who met Jesus
People named in Genesis
People named in Acts`),
  // Lists to complete all together: title|reference|entries
  coro: lines(`The twelve apostles|Matthew 10:2-4|Peter|Andrew|James, son of Zebedee|John|Philip|Bartholomew|Thomas|Matthew|James, son of Alphaeus|Thaddaeus|Simon|Judas Iscariot
The ten plagues of Egypt|Exodus 7–12|Blood|Frogs|Gnats|Flies|Death of the livestock|Boils|Hail|Locusts|Darkness|Death of the firstborn
The twelve sons of Jacob|Genesis 35:23-26|Reuben|Simeon|Levi|Judah|Issachar|Zebulun|Joseph|Benjamin|Dan|Naphtali|Gad|Asher
The fruit of the Spirit|Galatians 5:22-23|Love|Joy|Peace|Patience|Kindness|Goodness|Faithfulness|Gentleness|Self-control
The seven churches of Revelation|Revelation 1:11|Ephesus|Smyrna|Pergamum|Thyatira|Sardis|Philadelphia|Laodicea
The twelve minor prophets|From Hosea to Malachi|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi
To whom did Paul write?|From Romans to Philemon|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon
The historical books|From Joshua to Esther|Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|2 Kings|1 Chronicles|2 Chronicles|Ezra|Nehemiah|Esther
The last books of the Bible|From Hebrews to Revelation|Hebrews|James|1 Peter|2 Peter|1 John|2 John|3 John|Jude|Revelation
The furnishings of the tabernacle|Exodus 25–30|The ark|The table of the bread|The lampstand|The altar of burnt offering|The altar of incense|The bronze basin|The curtain`).map(l => { const [title, ref, ...items] = l.split('|'); return { title, ref, items }; })
};
const IT = typeof module !== 'undefined' ? require('./questions.js') : root.BANK;
const bank = IT.build(STAGES, { diretta: [DIRETTE_2, DIRETTE_3], chi: [CHI, CHI_2, CHI_3], ordine: [ORDINE, ORDINE_2, ORDINE_3], intruso: [INTRUSO, INTRUSO_2, INTRUSO_3], verso: [VERSO] }, events);
if (typeof module !== 'undefined') module.exports = bank; else root.BANK_EN = bank;
})(typeof window !== 'undefined' ? window : globalThis);
