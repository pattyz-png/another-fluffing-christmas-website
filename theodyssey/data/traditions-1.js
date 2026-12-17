/* Theodyssey: tradition profiles, part 1 (early Christianity and the Eastern churches).
   Fields: id, n name, f family, p parent, s start year, e end year (null = continues today),
   d date label, i icon, aka other names, sh one-line summary, ov overview,
   b beliefs [topic, text], h history [year label, event], pr practice and worship,
   ad adherents (approximate), fig key figure ids, src further reading.
   Language is descriptive: "X teaches", "adherents hold", never an endorsement. */
window.TRAD = window.TRAD || [];
TRAD.push(
{
  id:"jesus", n:"Jesus movement", f:"early", p:null, s:30, e:135, d:"c. 30 – 135 CE", i:"fish",
  aka:"Earliest followers of Jesus; the Jerusalem community",
  sh:"Jewish followers of Jesus of Nazareth who proclaimed him Messiah after his execution.",
  ov:"The Christian traditions trace their origins to the followers of Jesus of Nazareth, a Jewish teacher from Galilee who was executed by crucifixion under the Roman prefect Pontius Pilate around 30–33 CE. Most historians of antiquity accept that Jesus existed, was baptized by John the Baptist, gathered disciples, and was crucified; the earliest written sources are the letters of Paul (c. 50–60 CE), followed by the Gospels (Mark c. 70; Matthew and Luke c. 80–90; John c. 90–110), with brief references in Josephus (c. 93) and Tacitus (c. 116). His followers proclaimed that God had raised him from the dead and that he was the Messiah (Greek: Christos). The first community, centered in Jerusalem, remained within Judaism: members attended the Temple, kept Jewish law, and expected Jesus’ imminent return.",
  b:[
    ["God","Members shared the Jewish belief in one God, the God of Israel, while giving Jesus an exalted status. How early devotion to Jesus as divine developed is a central debate in New Testament scholarship (e.g. Larry Hurtado and Bart Ehrman take different views)."],
    ["Christ","Jesus was proclaimed as Messiah, ‘Lord’ (Kyrios) and ‘Son of Man’, raised by God and expected to return to inaugurate the Kingdom of God."],
    ["Scripture","Their scriptures were the Jewish scriptures, read largely in Hebrew, Aramaic and Greek (Septuagint). Sayings of Jesus circulated orally."],
    ["Practice","Baptism, prayer, communal meals (the ‘breaking of bread’), shared property according to Acts 2–4, and continued Temple worship."],
    ["Last things","Strong apocalyptic expectation that the present age would soon end with Jesus’ return and a general resurrection."]
  ],
  h:[
    ["c. 30–33","Crucifixion of Jesus in Jerusalem under Pontius Pilate (prefect 26–36 CE)."],
    ["c. 35","Peter, John and James ‘the brother of the Lord’ lead the Jerusalem community; Paul later calls them ‘pillars’ (Galatians 2:9)."],
    ["c. 48–50","Meeting in Jerusalem (Acts 15; Galatians 2) agrees that Gentile converts need not be circumcised."],
    ["62","James is executed in Jerusalem, as recorded by Josephus."],
    ["70","Roman destruction of the Temple at the end of the First Jewish–Roman War."],
    ["132–135","Bar Kokhba revolt; Jerusalem is refounded as Aelia Capitolina and Jews are barred. Its church afterward has Gentile bishops."]
  ],
  pr:"Gatherings in homes for prayer and shared meals; Temple attendance; baptism ‘in the name of Jesus’; the Aramaic prayer ‘Maranatha’ (‘Our Lord, come’) preserved in 1 Corinthians 16:22.",
  ad:"A few hundred to a few thousand people in the first decades (scholarly estimates, e.g. Rodney Stark’s model of c. 1,000 Christians by 40 CE).",
  fig:["jesusn","peter","james"],
  src:"E. P. Sanders, The Historical Figure of Jesus (1993); J. D. G. Dunn, Beginning from Jerusalem (2009)."
},
{
  id:"jewchr", n:"Jewish-Christian groups", f:"early", p:"jesus", s:70, e:450, d:"c. 70 – 5th century", i:"lamp",
  aka:"Ebionites, Nazarenes, Elkasaites",
  sh:"Torah-observant followers of Jesus who did not join the predominantly Gentile church.",
  ov:"After 70 CE some Jewish followers of Jesus continued to keep the Law of Moses and maintained distinct communities, mainly in Syria and Transjordan. Church writers such as Irenaeus, Origen, Epiphanius and Jerome describe several groups, chiefly the Ebionites and the Nazarenes. Our knowledge comes almost entirely from their critics, so their beliefs are reconstructed with caution. They were gradually marginalized by both the emerging rabbinic Judaism and the Gentile church, and disappear from records by the fifth century.",
  b:[
    ["Christ","According to Irenaeus, the Ebionites regarded Jesus as a human being, the son of Joseph and Mary, chosen by God; the Nazarenes reportedly accepted the virgin birth."],
    ["Law","Circumcision, Sabbath and dietary laws remained binding for them."],
    ["Scripture","They used a Gospel in Hebrew or Aramaic (variously called the Gospel of the Hebrews, of the Ebionites or of the Nazarenes, known only in fragments). Ebionites are reported to have rejected Paul’s letters."]
  ],
  h:[
    ["c. 180","Irenaeus describes the Ebionites in Against Heresies."],
    ["c. 375","Epiphanius’ Panarion describes the Nazarenes and Ebionites."],
    ["5th c.","The groups are no longer attested."]
  ],
  pr:"Observance of the Jewish law together with baptism and faith in Jesus.",
  ad:"No longer extant.",
  fig:["james"],
  src:"O. Skarsaune & R. Hvalvik (eds.), Jewish Believers in Jesus (2007)."
},
{
  id:"gentile", n:"Pauline and Gentile churches", f:"early", p:"jesus", s:45, e:150, d:"c. 45 – 150 CE", i:"scroll",
  aka:"The Pauline mission; Hellenistic Christianity",
  sh:"Communities across the Roman East founded by Paul and other missionaries, open to non-Jews.",
  ov:"Paul of Tarsus, a Pharisee who reported a vision of the risen Jesus (c. 33–36 CE), became the best-documented early missionary. His letters, the oldest surviving Christian writings, address house churches in cities such as Corinth, Thessalonica, Philippi, Galatia and Rome. Paul argued that non-Jews could belong to God’s people through faith in Christ without adopting the full Jewish law. In Antioch the followers were first called ‘Christians’ (Acts 11:26). By the early second century churches were found across the eastern Mediterranean, led by bishops, presbyters and deacons, as the letters of Ignatius of Antioch (c. 110) attest. Historians describe the separation of Christianity and Judaism as a gradual ‘parting of the ways’ that took place at different times in different places.",
  b:[
    ["Christ","Paul’s letters present Jesus as the crucified and risen Lord, whose death was ‘for our sins’ (1 Corinthians 15:3), and who pre-existed in ‘the form of God’ (Philippians 2:6)."],
    ["Salvation","Justification ‘by faith in Christ, not by works of the law’ (Galatians 2:16). How Paul understood the law is debated, notably between traditional Lutheran readings and the ‘New Perspective on Paul’ (E. P. Sanders, J. D. G. Dunn, N. T. Wright)."],
    ["Church","The church as the ‘body of Christ’ with varied spiritual gifts (charismata), including prophecy and tongues (1 Corinthians 12–14)."],
    ["Rites","Baptism as dying and rising with Christ (Romans 6); the Lord’s Supper repeating Jesus’ words over bread and cup (1 Corinthians 11)."],
    ["Last things","Expectation of Christ’s return (parousia) and the resurrection of the dead, possibly within Paul’s lifetime (1 Thessalonians 4)."]
  ],
  h:[
    ["c. 46–58","Paul’s missionary journeys in Asia Minor and Greece."],
    ["c. 50","1 Thessalonians, probably the earliest surviving Christian text."],
    ["64","Fire of Rome; Nero blames and executes Christians (Tacitus, Annals 15.44)."],
    ["c. 64–67","Traditional date of the deaths of Peter and Paul in Rome."],
    ["c. 70–110","The four canonical Gospels and other New Testament texts are written."],
    ["c. 110","Ignatius of Antioch writes letters stressing the authority of a single bishop."],
    ["c. 112","Pliny the Younger, governor of Bithynia, describes Christians to Emperor Trajan."]
  ],
  pr:"House-church meetings on the first day of the week with readings, prayer, hymns and a shared meal; collection for the Jerusalem poor.",
  ad:"Perhaps several thousand by 100 CE (estimates vary widely).",
  fig:["paul","peter","ignatius"],
  src:"W. Meeks, The First Urban Christians (1983); P. Fredriksen, Paul: The Pagans’ Apostle (2017)."
},
{
  id:"proto", n:"Proto-orthodox ‘Great Church’", f:"early", p:"gentile", s:100, e:325, d:"c. 100 – 325 CE", i:"chirho",
  aka:"Early catholic church; ante-Nicene church",
  sh:"The network of episcopal churches whose views on canon, creed and office later became normative.",
  ov:"‘Proto-orthodox’ is a scholarly label for the second- and third-century Christians whose teachings later became the basis of orthodoxy. These churches stressed apostolic succession of bishops, a ‘rule of faith’ summarizing belief, and a growing list of authoritative Christian writings that became the New Testament. Writers such as Justin Martyr, Irenaeus of Lyon, Tertullian, Clement and Origen of Alexandria and Cyprian of Carthage defended Christianity against critics and argued against rival Christian groups. Christianity spread unevenly and faced sporadic, then empire-wide, persecution (Decius 250, Valerian 257–260, Diocletian 303–311). Walter Bauer (1934) argued that ‘heresy’ often came before ‘orthodoxy’ in some regions; this thesis remains influential and contested.",
  b:[
    ["God","One God, creator of heaven and earth, who is also the Father of Jesus Christ, against groups that separated the two. Tertullian first used the Latin term trinitas (c. 200)."],
    ["Christ","Jesus is both truly divine and truly human; he was born of the Virgin Mary, truly suffered (against docetism) and was raised bodily."],
    ["Authority","Scripture (Jewish scriptures plus apostolic writings) read according to the rule of faith, guaranteed by bishops in succession from the apostles (Irenaeus)."],
    ["Sacraments","Baptism after a period of instruction (catechumenate); Sunday Eucharist described by Justin Martyr (c. 150) as ‘the flesh and blood of that Jesus who was made flesh’."],
    ["Ministry","Threefold order of bishop, presbyter and deacon becomes standard by the late second century."],
    ["Last things","Bodily resurrection; several writers (Papias, Justin, Irenaeus) held a literal thousand-year reign (chiliasm), which others such as Origen rejected."]
  ],
  h:[
    ["c. 150","Justin Martyr’s First Apology describes Christian worship."],
    ["c. 180","Irenaeus’ Against Heresies argues for apostolic succession and four Gospels."],
    ["c. 190","Quartodeciman (Easter date) controversy between Rome and Asia Minor."],
    ["c. 200–250","Origen of Alexandria pioneers biblical scholarship (Hexapla) and systematic theology."],
    ["250","Emperor Decius requires sacrifice to the gods; the question of readmitting the ‘lapsed’ divides churches."],
    ["303–311","Great Persecution under Diocletian and Galerius."]
  ],
  pr:"Sunday Eucharist; Easter as the principal feast; baptism usually at Easter after catechesis; veneration of martyrs at their tombs.",
  ad:"Rough estimates suggest some 5–10% of the empire’s population (perhaps 5–6 million) by 300 CE.",
  fig:["justin","irenaeus","tertullian","origen","cyprian"],
  src:"B. Ehrman, Lost Christianities (2003); H. Chadwick, The Early Church (1967)."
},
{
  id:"gnostic", n:"Gnostic Christian movements", f:"early", p:"gentile", s:120, e:400, d:"c. 120 – 4th century", i:"monad",
  aka:"Valentinians, Sethians, Basilidians",
  sh:"Diverse groups that taught salvation through secret knowledge (gnosis) of a transcendent God.",
  ov:"Several second-century teachers, including Basilides and Valentinus, developed Christian systems that their opponents grouped under the name ‘Gnostic’. Until 1945 they were known mainly from hostile church writers; the discovery of the Nag Hammadi library in Egypt (thirteen fourth-century Coptic codices) made many of their own texts available, including the Gospel of Thomas, the Gospel of Truth and the Apocryphon of John. Scholars such as Michael Williams (1996) and Karen King (2003) have questioned whether ‘Gnosticism’ describes a single movement at all. Valentinians in particular often worshipped alongside other Christians while teaching a deeper interpretation for the initiated.",
  b:[
    ["God","A supreme, unknowable God beyond the material world, from whom a series of divine beings (aeons) emanate. In many texts the world was made by a lesser and ignorant creator (the demiurge), sometimes identified with the creator of Genesis."],
    ["Humanity","Some humans carry a divine spark trapped in matter; the Valentinians spoke of spiritual, psychic and material people."],
    ["Christ","A revealer sent from the divine realm to awaken knowledge. Some texts present a docetic Christ who only seemed to suffer."],
    ["Salvation","Through gnosis: knowledge of one’s divine origin, leading to the soul’s return to the divine fullness (pleroma)."],
    ["Scripture","Used many Christian writings, both later-canonical and others, with allegorical interpretation."]
  ],
  h:[
    ["c. 120–140","Basilides teaches in Alexandria; Valentinus in Alexandria and then Rome."],
    ["c. 180","Irenaeus writes Against Heresies, chiefly against Valentinians."],
    ["4th c.","Nag Hammadi codices are copied and later buried."],
    ["1945","Nag Hammadi library discovered in Upper Egypt."]
  ],
  pr:"Initiation rites (Valentinian ‘bridal chamber’ and ‘redemption’ rites are mentioned); study of esoteric teaching.",
  ad:"No continuous institutional descendants. The Mandaeans, a separate non-Christian gnostic religion, survive in Iraq, Iran and the diaspora.",
  fig:["valentinus","irenaeus"],
  src:"E. Pagels, The Gnostic Gospels (1979); K. King, What Is Gnosticism? (2003)."
},
{
  id:"marcion", n:"Marcionite churches", f:"early", p:"gentile", s:144, e:500, d:"144 – c. 5th century", i:"bookslash",
  aka:"Marcionism",
  sh:"Churches following Marcion, who distinguished the God of Jesus from the creator God and compiled the first known Christian canon.",
  ov:"Marcion of Sinope, a wealthy shipowner, broke with the Roman church in 144 and founded a network of churches that spread widely in the second and third centuries. He taught that the God revealed by Jesus was a previously unknown God of love, distinct from the just creator God of the Jewish scriptures. He rejected the Jewish scriptures for Christian use and compiled a canon of one Gospel (closely related to Luke) and ten letters of Paul. Many scholars, following Adolf von Harnack (1921), see Marcion’s canon as a stimulus to the formation of the New Testament, though the extent is debated. Marcionite churches persisted in Syria into the fifth century.",
  b:[
    ["God","Two Gods: the creator and lawgiver of the Hebrew Bible, and the higher ‘alien’ God of goodness revealed in Christ."],
    ["Christ","Christ appeared suddenly in Capernaum as an adult with a body that only appeared to be fleshly (docetism)."],
    ["Scripture","A Gospel and an ‘Apostolikon’ of ten Pauline letters, edited to remove what Marcion considered later Judaizing additions; his Antitheses set out contrasts between the two Gods."],
    ["Ethics","Strict asceticism: baptized members were expected to be celibate and to avoid meat and wine."]
  ],
  h:[
    ["c. 140","Marcion arrives in Rome."],
    ["144","Marcion breaks with the Roman church and is excluded."],
    ["c. 207","Tertullian writes Against Marcion in five books."],
    ["c. 450","Theodoret of Cyrrhus reports converting Marcionite villages in Syria."]
  ],
  pr:"Episcopal churches with their own clergy, sacraments and martyrs, outwardly similar to other Christian congregations.",
  ad:"No longer extant.",
  fig:["marcionf","tertullian"],
  src:"J. Lieu, Marcion and the Making of a Heretic (2015)."
},
{
  id:"montan", n:"Montanism (New Prophecy)", f:"early", p:"proto", s:156, e:600, d:"c. 156 – 6th century", i:"spark",
  aka:"The New Prophecy; Cataphrygians",
  sh:"A prophetic movement from Phrygia that claimed new revelation from the Holy Spirit.",
  ov:"Around 156–172 CE (dates are debated), Montanus and the prophetesses Priscilla and Maximilla began speaking in ecstatic prophecy in Phrygia, Asia Minor, presenting their words as the voice of the Holy Spirit (the Paraclete promised in John’s Gospel). The movement called for stricter discipline in light of the coming end and expected the New Jerusalem to descend at Pepuza. It was condemned by synods in Asia Minor, but the North African writer Tertullian associated himself with it. Montanist communities survived until the sixth century, when Emperor Justinian moved against them.",
  b:[
    ["Revelation","The Spirit continues to speak through prophets, adding disciplinary (not doctrinal) revelation to that of the apostles."],
    ["Ethics","Rigorous fasting, no remarriage after a spouse’s death, and acceptance of martyrdom without flight."],
    ["Ministry","Women served as prophets and, according to later reports, as clergy."],
    ["Last things","Imminent descent of the heavenly Jerusalem at Pepuza in Phrygia."]
  ],
  h:[
    ["c. 156–172","Montanus begins prophesying in Phrygia."],
    ["c. 177","Churches of Lyon and Vienne write to Rome about the movement."],
    ["c. 207","Tertullian writes in support of the New Prophecy."],
    ["c. 550","Justinian’s measures against the remaining Montanists."]
  ],
  pr:"Ecstatic prophecy in worship, extended fasts, pilgrimage to Pepuza.",
  ad:"No longer extant.",
  fig:["montanus","tertullian"],
  src:"C. Trevett, Montanism: Gender, Authority and the New Prophecy (1996)."
},
{
  id:"donat", n:"Donatist church", f:"early", p:"proto", s:311, e:700, d:"311 – c. 7th century", i:"shield",
  aka:"Donatism; ‘the church of the martyrs’",
  sh:"A North African church that held that sacraments performed by clergy who had compromised under persecution were invalid.",
  ov:"After the Diocletianic persecution, some North African Christians refused to accept Caecilian as bishop of Carthage (311/312) because one of his consecrators was accused of having been a traditor, someone who had handed over scriptures to the authorities. They elected a rival bishop, soon succeeded by Donatus, after whom the movement is named. For a century North Africa had two parallel churches, often of similar size. Augustine of Hippo argued against the Donatists, and the imperial government suppressed them after the Conference of Carthage (411). They survived until the Islamic conquest of North Africa in the late seventh century.",
  b:[
    ["Church","The church must be a pure community of the holy; it cannot contain those who betrayed the faith."],
    ["Sacraments","The validity of sacraments depends on the worthiness of the minister. Converts from the Catholic party were rebaptized. (Augustine’s reply, that sacraments are Christ’s acts and valid regardless of the minister, became standard Western teaching.)"],
    ["Church and state","Strong suspicion of imperial involvement in church affairs (‘What has the emperor to do with the church?’, attributed to Donatus)."]
  ],
  h:[
    ["311/312","Consecration of Caecilian; rival bishop Majorinus elected."],
    ["313–316","Appeals to Constantine; the councils of Rome (313) and Arles (314) rule against the Donatists."],
    ["411","Conference of Carthage under an imperial commissioner rules against them; suppression follows."],
    ["late 7th c.","Last traces vanish with the Islamic conquest."]
  ],
  pr:"Strong cult of martyrs; rebaptism of converts.",
  ad:"No longer extant.",
  fig:["augustine"],
  src:"W. H. C. Frend, The Donatist Church (1952); B. Shaw, Sacred Violence (2011)."
},
{
  id:"arian", n:"Arian and Homoian churches", f:"early", p:"proto", s:318, e:700, d:"c. 318 – late 7th century", i:"hier",
  aka:"Arianism; Homoians; Gothic Christianity",
  sh:"Christians who held that the Son is subordinate to the Father and not of the same substance.",
  ov:"Around 318 Arius, a presbyter in Alexandria, taught that the Son of God was generated by the Father and therefore not co-eternal with him (‘there was when he was not’). The Council of Nicaea (325) rejected this, declaring the Son homoousios (‘of the same substance’) with the Father. Debate continued for decades and produced several parties: Homoians (the Son is ‘like’ the Father), Homoiousians (‘of like substance’) and Anomoeans (‘unlike’). Emperor Constantius II favored Homoian theology, and the missionary Ulfilas brought it to the Goths. Several Germanic kingdoms (Visigoths, Ostrogoths, Vandals, Burgundians, Lombards) were Homoian until they adopted Nicene Christianity between the late fifth and seventh centuries. Modern scholars (R. P. C. Hanson, Lewis Ayres, Rowan Williams) note that ‘Arianism’ was a label applied by opponents to a range of non-Nicene theologies.",
  b:[
    ["God","The Father alone is unbegotten and eternal; the Son is the first and highest of God’s works, through whom all else was made."],
    ["Christ","The Son is divine in a derived sense and subordinate to the Father; the Spirit is subordinate to the Son."],
    ["Scripture","Appealed to verses such as Proverbs 8:22 (‘The Lord created me at the beginning of his work’) and John 14:28 (‘the Father is greater than I’)."]
  ],
  h:[
    ["c. 318","Dispute between Arius and Bishop Alexander of Alexandria."],
    ["325","Council of Nicaea condemns Arius."],
    ["341","Ulfilas consecrated bishop for the Goths; later translates the Bible into Gothic."],
    ["359–360","Councils of Ariminum and Seleucia adopt Homoian creeds under Constantius II."],
    ["381","Council of Constantinople reaffirms Nicaea; Homoianism declines within the empire."],
    ["589","Third Council of Toledo: the Visigothic kingdom adopts Nicene Christianity."],
    ["c. 671","Last Lombard Arian king; Lombards become Nicene."]
  ],
  pr:"Liturgy and clergy similar to Nicene churches; in Germanic kingdoms, worship often in Gothic.",
  ad:"No longer extant as churches; some later nontrinitarian groups have historically been compared to Arianism.",
  fig:["arius","athanasius","ulfilas"],
  src:"R. P. C. Hanson, The Search for the Christian Doctrine of God (1988); L. Ayres, Nicaea and Its Legacy (2004)."
},
{
  id:"nicene", n:"Nicene imperial church", f:"early", p:"proto", s:325, e:451, d:"325 – 451 CE", i:"labarum",
  aka:"The church of the first ecumenical councils; post-Constantinian church",
  sh:"The church that became the established religion of the Roman Empire and defined the Trinity in councils.",
  ov:"Emperor Constantine’s support for Christianity after 312 transformed the church’s position. The Edict of Milan (313) granted toleration; the emperor convened the first ecumenical council at Nicaea (325). In 380 Theodosius I made Nicene Christianity the official religion of the empire. In this period, the doctrine of the Trinity was formulated (Nicaea 325, Constantinople 381), the New Testament canon was largely settled, monasticism spread from Egypt and Syria, and theologians later called the Church Fathers, including Athanasius, the Cappadocians, John Chrysostom, Ambrose, Jerome and Augustine, produced foundational works. Disputes over how Christ’s divinity and humanity relate led to the Council of Ephesus (431) and the first lasting divisions.",
  b:[
    ["God","One God in three persons (hypostases), Father, Son and Holy Spirit, of one substance (ousia), as stated in the Niceno-Constantinopolitan Creed (381)."],
    ["Christ","Fully divine, ‘true God from true God, begotten not made’, who became incarnate. Ephesus (431) affirmed Mary as Theotokos (‘God-bearer’)."],
    ["Authority","Scripture, interpreted through apostolic tradition and the decisions of councils of bishops. Athanasius’ Festal Letter of 367 lists the 27 books of the New Testament."],
    ["Salvation","Common Eastern emphasis on deification (‘God became human so that humans might become god’, Athanasius); in the West, Augustine’s teaching on original sin and the priority of grace, developed against Pelagius."],
    ["Church","Bishops of major cities (Rome, Alexandria, Antioch, later Constantinople and Jerusalem) gain wide authority, later called the Pentarchy."]
  ],
  h:[
    ["312","Constantine’s victory at the Milvian Bridge, which he credits to the Christian God."],
    ["313","Edict of Milan grants religious toleration."],
    ["325","First Council of Nicaea: Nicene Creed; condemnation of Arius; rules for the date of Easter."],
    ["c. 356","Athanasius’ Life of Antony popularizes desert monasticism."],
    ["380","Edict of Thessalonica: Nicene Christianity becomes the state religion."],
    ["381","First Council of Constantinople expands the creed concerning the Holy Spirit."],
    ["c. 382–405","Jerome’s Latin translation of the Bible (later called the Vulgate)."],
    ["431","Council of Ephesus condemns Nestorius and affirms ‘Theotokos’."]
  ],
  pr:"Public basilicas, developed liturgies (Antiochene, Alexandrian, Roman), the liturgical year, pilgrimage to the Holy Land, monastic communities.",
  ad:"Christians became a majority of the empire’s population by about 400 (estimates vary).",
  fig:["constantine","athanasius","basil","gregnaz","gregnyssa","chrysostom","augustine","jerome","macrina"],
  src:"P. Brown, The Rise of Western Christendom (3rd ed. 2013); J. Pelikan, The Emergence of the Catholic Tradition (1971)."
},
{
  id:"chalc", n:"Chalcedonian church (Byzantine and Latin)", f:"early", p:"nicene", s:451, e:1054, d:"451 – 1054", i:"twocircles",
  aka:"The imperial church; the undivided church of East and West",
  sh:"The Greek- and Latin-speaking churches that accepted the Council of Chalcedon, before the East–West schism.",
  ov:"The Council of Chalcedon (451) defined Christ as one person ‘in two natures, without confusion, change, division or separation’. Churches accepting it included the Greek-speaking East centered on Constantinople and the Latin West centered on Rome. Over six centuries the two halves drifted apart in language, liturgy, theology and politics: the West collapsed politically and was rebuilt under Frankish rulers, while the Byzantine East faced the Islamic conquests from the 630s. Points of friction included papal authority, the addition of the filioque (‘and the Son’) to the creed in the West, the Photian controversy (860s) and differing practices such as unleavened bread and clerical celibacy. Further ecumenical councils (553, 680–681, 787) completed the set of seven recognized by both the later Orthodox and Catholic churches.",
  b:[
    ["Christ","One person in two natures (Chalcedon 451); two wills, divine and human (Constantinople III, 680–681), against monothelitism."],
    ["Images","Nicaea II (787) affirmed that icons may be venerated (honor passing to the one depicted) but not worshipped, ending the first phase of Byzantine iconoclasm."],
    ["Holy Spirit","In the West, the Spirit was increasingly said to proceed ‘from the Father and the Son’ (filioque), added at Toledo (589) and in the Roman Mass by 1014. The East held to ‘from the Father’."],
    ["Authority","The West stressed the bishop of Rome as successor of Peter with universal jurisdiction; the East favored the authority of councils and the Pentarchy of patriarchs."]
  ],
  h:[
    ["451","Council of Chalcedon; Oriental churches reject it."],
    ["537","Hagia Sophia dedicated by Justinian I."],
    ["590–604","Pope Gregory the Great; mission to England (597)."],
    ["726–843","Byzantine iconoclasm; icons restored in 843 (‘Triumph of Orthodoxy’)."],
    ["800","Charlemagne crowned emperor in Rome."],
    ["863","Cyril and Methodius begin mission to the Slavs; Photian controversy."],
    ["988","Baptism of Kyivan Rus’ under Prince Volodymyr (Vladimir)."],
    ["1054","Mutual excommunications between papal legates and Patriarch Michael Cerularius."]
  ],
  pr:"Byzantine and Latin liturgies, monasticism (Benedictine Rule in the West, Studite in the East), veneration of relics and icons.",
  ad:"Continues as the Eastern Orthodox and Catholic churches.",
  fig:["leo1","justinian","gregory1","maximus","johndamascus","benedict","photius","cyrilmeth"],
  src:"J. Herrin, Byzantium (2007); C. Wickham, The Inheritance of Rome (2009)."
},
{
  id:"coe", n:"Church of the East", f:"east", p:"nicene", s:410, e:null, d:"410 – present", i:"lotuscross",
  aka:"Assyrian Church of the East; East Syriac church; historically called ‘Nestorian’ by others (a label it rejects)",
  sh:"The church of the Persian Empire, which spread across Asia to China and India and follows East Syriac tradition.",
  ov:"Christianity in Mesopotamia and Persia organized itself at the Synod of Seleucia-Ctesiphon (410) under its own catholicos, and declared independence from the bishops of the Roman Empire in 424. It did not accept the Council of Ephesus (431) and adopted the theology of Theodore of Mopsuestia, which opponents associated with Nestorius. Between the sixth and fourteenth centuries it became geographically the largest church in the world, with dioceses from Syria to China (the Xi’an Stele of 781 records a mission arriving in 635) and among the St. Thomas Christians of India. It declined sharply after the Mongol and Timurid upheavals of the fourteenth century. A union with Rome in 1552 created what became the Chaldean Catholic Church. Today the Assyrian Church of the East and the Ancient Church of the East (separated in 1968 over the calendar and succession) continue the tradition, largely among Assyrians in Iraq, Iran, Syria and the diaspora.",
  b:[
    ["God","Nicene Trinitarian faith, using the Nicene Creed in an East Syriac form."],
    ["Christ","Christ has two natures (kyane) and two qnome (a Syriac term often translated ‘hypostases’ or ‘individual natures’) united in one parsopa (person). The church historically preferred ‘Mother of Christ’ for Mary to ‘Mother of God’. The 1994 Common Christological Declaration with the Catholic Church stated that the two churches share the same faith in Christ despite different formulas."],
    ["Authority","Scripture (the Peshitta Syriac Bible, traditionally with a shorter New Testament canon), the synods and the Greek and Syriac Fathers, especially Theodore of Mopsuestia, Ephrem and Narsai."],
    ["Salvation","Christ as the ‘second Adam’ leads humanity from mortality to immortality; strong emphasis on the moral transformation of the human being."],
    ["Sacraments","Traditionally counts seven ‘mysteries’, a list that differs from the Western one and includes the Holy Leaven (malka) and the sign of the cross. The Anaphora of Addai and Mari, used in the Eucharist, contains no explicit words of institution; the Catholic Church recognized it as valid in 2001."],
    ["Images","Historically sparing use of images; the unadorned cross is the central symbol."],
    ["Church","Led by a catholicos-patriarch; the patriarchate was hereditary within one family from the 15th century until 1973."]
  ],
  h:[
    ["410","Synod of Seleucia-Ctesiphon organizes the church in the Sasanian Empire."],
    ["424","Synod of Markabta declares independence from Western patriarchs."],
    ["484","Synod of Beth Lapat adopts Theodore of Mopsuestia’s Christology."],
    ["635","Monk Alopen reaches Chang’an, capital of Tang China."],
    ["781","Xi’an Stele erected, recording 150 years of Christianity in China."],
    ["c. 1300","Greatest geographic extent; Rabban Sauma travels from China to Europe (1287)."],
    ["1552","Schism leads to a union with Rome (later the Chaldean Catholic Church)."],
    ["1968","Ancient Church of the East separates over calendar reform and hereditary succession."],
    ["1994","Common Christological Declaration with Pope John Paul II."],
    ["2015","The patriarchal see moves to Erbil, Iraq (after decades in the United States)."]
  ],
  pr:"East Syriac liturgy in Classical Syriac with three anaphoras (Addai and Mari, Theodore, Nestorius); churches with a raised bema; Assyrian Neo-Aramaic is widely spoken by members.",
  ad:"A few hundred thousand members (the Assyrian Church of the East is often estimated at 300,000–400,000; figures are uncertain).",
  fig:["theodoremops","nestorius","ephrem","alopen"],
  src:"C. Baumer, The Church of the East (2nd ed. 2016); W. Baum & D. Winkler, The Church of the East (2003)."
},
{
  id:"oo", n:"Oriental Orthodox churches", f:"east", p:"nicene", s:451, e:null, d:"451 – present", i:"coptcross",
  aka:"Non-Chalcedonian or Miaphysite churches: Coptic, Syriac, Armenian Apostolic, Ethiopian and Eritrean Tewahedo, Malankara (India)",
  sh:"Six autocephalous churches in communion with one another that did not accept the Council of Chalcedon (451).",
  ov:"The Oriental Orthodox churches accept the first three ecumenical councils (Nicaea 325, Constantinople 381, Ephesus 431) but not Chalcedon (451). Following Cyril of Alexandria, they confess ‘one incarnate nature of God the Word’, a position they call Miaphysite (one united nature), distinguishing it from Eutychian Monophysitism, which they also reject. The family includes the Coptic Orthodox Church of Alexandria, the Syriac Orthodox Church of Antioch, the Armenian Apostolic Church, the Ethiopian Orthodox Tewahedo Church, the Eritrean Orthodox Tewahedo Church and the Malankara Orthodox Syrian Church of India. Armenia traditionally dates its adoption of Christianity as a state religion to 301, and the Ethiopian kingdom of Aksum adopted it under King Ezana in the fourth century. Since the 1960s, theological dialogues with Eastern Orthodox and Catholic churches have concluded that the Christological differences are largely terminological, although full communion has not been restored.",
  b:[
    ["God","Nicene Trinitarian faith; the Nicene Creed without the filioque."],
    ["Christ","One nature (mia physis) of the incarnate Word, formed from divinity and humanity ‘without mingling, confusion or alteration’. The Ethiopian word Tewahedo means ‘made one’."],
    ["Authority","Scripture and Holy Tradition, the first three ecumenical councils, and the Fathers, especially Cyril of Alexandria and Severus of Antioch. The Ethiopian and Eritrean churches have the broadest biblical canon of any church (traditionally 81 books, including 1 Enoch and Jubilees)."],
    ["Salvation","Salvation as healing and deification through grace with human cooperation, received in the church’s sacramental life."],
    ["Sacraments","Seven sacraments, including infant baptism with immediate chrismation and communion. The Ethiopian and Eritrean churches also keep practices such as circumcision, Saturday as a day of rest alongside Sunday, and dietary rules."],
    ["Mary and saints","Mary venerated as Theotokos; extensive veneration of saints, martyrs and angels."],
    ["Church","Each church is self-governing, led by a patriarch or catholicos; the Coptic Pope of Alexandria, the Syriac Patriarch of Antioch and the Armenian Catholicos of All Armenians are among the main leaders."]
  ],
  h:[
    ["301 (trad.)","Armenia adopts Christianity under King Tiridates III and Gregory the Illuminator."],
    ["c. 330s","King Ezana of Aksum adopts Christianity through Frumentius."],
    ["451","Council of Chalcedon is rejected by much of Egypt and Syria."],
    ["c. 543–578","Jacob Baradaeus ordains clergy who form the Syriac Orthodox hierarchy (hence the older term ‘Jacobite’)."],
    ["639–642","Arab conquest of Egypt; Copts gradually become a minority under Islamic rule."],
    ["1915–1923","Armenian Genocide and massacres of Syriac (Assyrian) Christians in the Ottoman Empire."],
    ["1959","Ethiopian church becomes autocephalous from the Coptic Church."],
    ["1964–1971","Unofficial consultations with Eastern Orthodox theologians (Aarhus, Bristol, Geneva, Addis Ababa)."],
    ["1973","Common declaration of Pope Paul VI and Coptic Pope Shenouda III on Christology."],
    ["1993–1998","Eritrean church becomes autocephalous after Eritrea’s independence."]
  ],
  pr:"Ancient liturgies in Coptic, Classical Syriac, Classical Armenian (Grabar) and Ge’ez; long fasting seasons (the Coptic Church has over 200 fast days a year); monasticism with roots in the Egyptian desert.",
  ad:"About 50–60 million (estimates vary); the Ethiopian Orthodox Tewahedo Church is the largest, with roughly 35–45 million members.",
  fig:["cyrilalex","severus","gregillum","jacobbaradaeus"],
  src:"C. Chaillot, The Ancient Oriental Churches (2009); A. O’Mahony & E. Loosley (eds.), Eastern Christianity in the Modern Middle East (2010)."
},
{
  id:"eo", n:"Eastern Orthodox Church", f:"east", p:"chalc", s:1054, e:null, d:"1054 – present", i:"orthcross",
  aka:"Orthodox Catholic Church; Greek Orthodox; Russian Orthodox and other national churches",
  sh:"A communion of self-governing churches that hold the faith of the seven ecumenical councils and the Byzantine liturgical tradition.",
  ov:"Orthodox teaching holds that the Eastern Orthodox Church is the continuation of the church of the apostles, with its doctrine preserved unchanged; historians describe its development within the Greek-speaking Byzantine world. It consists of autocephalous (self-governing) churches in communion, including the Ecumenical Patriarchate of Constantinople, which holds a primacy of honor, the ancient patriarchates of Alexandria, Antioch and Jerusalem, and national churches such as those of Russia, Serbia, Romania, Bulgaria, Georgia, Cyprus, Greece, Poland, Albania and the Czech Lands and Slovakia. Separation from Rome is conventionally dated to 1054, though historians see it as a process culminating in the sack of Constantinople by the Fourth Crusade (1204) and the failure of the union of Florence (1439). After the fall of Constantinople (1453) most Orthodox lived under Ottoman rule, while Muscovy emerged as a major Orthodox power. In the twentieth century Orthodoxy experienced Soviet persecution, diaspora growth and theological renewal. Disputes over jurisdiction, notably over the autocephaly granted to the Orthodox Church of Ukraine (2019), have led to a break in communion between Moscow and Constantinople.",
  b:[
    ["God","One God in three persons; the Holy Spirit proceeds from the Father alone (the filioque is rejected). Following Gregory Palamas, a distinction is drawn between God’s unknowable essence and his uncreated energies, in which humans can participate."],
    ["Christ","The Christology of the seven ecumenical councils: one divine person in two natures and two wills."],
    ["Authority","Holy Tradition, of which Scripture is the highest expression, together with the creed, the councils, the Fathers, the liturgy and the canons. The Old Testament is read in the Septuagint, which includes books that Protestants regard as apocryphal."],
    ["Salvation","Theosis (deification): the restoration of the image of God and union with God by grace, with human freedom cooperating (synergy). Ancestral sin is understood as inherited mortality and a tendency to sin rather than inherited guilt."],
    ["Sacraments","Called ‘mysteries’, commonly counted as seven: baptism (by triple immersion, including infants), chrismation, Eucharist, confession, ordination, marriage and anointing of the sick. The bread and wine become the body and blood of Christ, a change affirmed as a mystery without the philosophical definition of transubstantiation."],
    ["Mary and saints","Mary venerated as Theotokos and ‘ever-virgin’; her Dormition is celebrated. Saints and icons are venerated; prayers for the dead are offered, without a doctrine of purgatory."],
    ["Church","Conciliar and episcopal. Bishops are drawn from the monastic clergy; parish priests may marry before ordination. Women are not ordained as priests; the diaconate of women has been discussed and revived in a limited way by the Patriarchate of Alexandria (2017, 2024)."],
    ["Last things","The particular judgment at death, the general resurrection and final judgment. Some Orthodox theologians have discussed the hope for universal restoration, which is not official teaching."]
  ],
  h:[
    ["1054","Mutual excommunications in Constantinople."],
    ["1204","Fourth Crusade sacks Constantinople; a Latin patriarch is installed."],
    ["1341–1351","Councils in Constantinople affirm Gregory Palamas’ hesychast theology."],
    ["1439","Council of Florence proclaims union with Rome; rejected in the East."],
    ["1453","Fall of Constantinople to the Ottomans."],
    ["1589","Moscow becomes a patriarchate."],
    ["1666–1667","Nikon’s liturgical reforms upheld; Old Believers separate."],
    ["1782","Philokalia, an anthology of ascetic texts, published in Venice."],
    ["1917–1991","Persecution under the Soviet Union and other communist states."],
    ["1965","Patriarch Athenagoras and Pope Paul VI lift the excommunications of 1054."],
    ["2016","Holy and Great Council in Crete, attended by ten of the fourteen autocephalous churches."],
    ["2018–2019","Constantinople grants autocephaly to the Orthodox Church of Ukraine; the Moscow Patriarchate breaks communion with it."]
  ],
  pr:"The Divine Liturgy of St. John Chrysostom (or of St. Basil on certain days), largely sung; icons and the iconostasis; the Jesus Prayer; four main fasting periods; the Julian or Revised Julian calendar; Easter (Pascha) calculated by the Julian calendar.",
  ad:"About 220–260 million (Pew Research Center, 2017, counted about 260 million Orthodox, including the Oriental churches); the Russian Orthodox Church is the largest.",
  fig:["palamas","photius","nikon","seraphim","schmemann","lossky"],
  src:"T. Ware (Kallistos), The Orthodox Church (new ed. 2015); J. A. McGuckin, The Orthodox Church (2008)."
},
{
  id:"oldbel", n:"Old Believers", f:"east", p:"eo", s:1666, e:null, d:"1666 – present", i:"orthdot",
  aka:"Old Ritualists (Staroobryadtsy); Priestly (Popovtsy) and Priestless (Bespopovtsy) branches",
  sh:"Russian Orthodox Christians who rejected Patriarch Nikon’s 17th-century liturgical reforms.",
  ov:"Patriarch Nikon of Moscow revised Russian liturgical books and rituals in the 1650s to match contemporary Greek practice. Those who refused the changes, led by figures such as Archpriest Avvakum (burned in 1682), were condemned by the Moscow councils of 1666–1667 and faced severe persecution. Unable to obtain bishops for a time, the movement divided into priestly groups (who later gained a hierarchy, notably the Belokrinitskaya line from 1846) and priestless groups who live without ordained clergy. Many fled to remote areas of Russia and abroad, including Romania (the Lipovans), the Americas and Australia. The Russian Orthodox Church lifted its anathemas on the old rites in 1971.",
  b:[
    ["Doctrine","Doctrinally Eastern Orthodox; the dispute concerns rite, which they regard as inseparable from faith."],
    ["Ritual","The sign of the cross with two fingers (not three), a double rather than triple ‘Alleluia’, processions with the sun, the older spelling ‘Isus’ and pre-Nikonian service books."],
    ["Priestless view","Priestless groups hold that a valid priesthood ended with the Nikonian reforms; lay elders lead services and baptize."]
  ],
  h:[
    ["1653","Nikon begins reforms."],
    ["1666–1667","Great Moscow Council condemns the old rites."],
    ["1682","Avvakum burned at the stake."],
    ["1846","Belokrinitskaya hierarchy established for priestly Old Believers."],
    ["1905","Edict of toleration in Russia."],
    ["1971","Moscow Patriarchate lifts the anathemas of 1666–1667."]
  ],
  pr:"Pre-1650s liturgy, znamenny chant, strict fasting, traditional dress; many communities avoid alcohol and tobacco.",
  ad:"Estimates range widely, from several hundred thousand to about two million.",
  fig:["avvakum","nikon"],
  src:"R. O. Crummey, Old Believers in a Changing World (2011)."
},
{
  id:"bogomil", n:"Bogomils", f:"east", p:"chalc", s:930, e:1450, d:"c. 930 – 15th century", i:"halfmoon",
  aka:"Bogomilism",
  sh:"A dualist movement in medieval Bulgaria and the Balkans that rejected the material world and church hierarchy.",
  ov:"The Bogomil movement arose in the First Bulgarian Empire in the tenth century, named after a priest called Bogomil (‘dear to God’). Influenced by earlier Paulician dualism, it taught that the visible world was the work of an evil power and rejected the sacraments, icons and church hierarchy of the Byzantine church. It spread to Byzantium, Serbia and Bosnia and is often seen as an influence on the Cathars of Western Europe. Byzantine authorities executed the Bogomil leader Basil in Constantinople around 1100. The movement declined after the Ottoman conquest of the Balkans.",
  b:[
    ["God","A moderate or absolute dualism: the good God of the spiritual world and an evil power (Satanael) responsible for the material world."],
    ["Practice","Rejected baptism by water, the Eucharist, icons, the cross and church buildings; prayed the Lord’s Prayer; strict ascetics avoided meat, wine and marriage."],
    ["Scripture","Accepted the New Testament and parts of the Old; used the apocryphal Interrogatio Iohannis."]
  ],
  h:[
    ["c. 970","The priest Cosmas writes a treatise against the Bogomils."],
    ["c. 1100","Bogomil leader Basil burned in Constantinople."],
    ["1211","Bulgarian Tsar Boril convenes a council against them."]
  ],
  pr:"Ascetic ‘perfect’ members; simple prayer meetings.",
  ad:"No longer extant.",
  fig:[],
  src:"D. Obolensky, The Bogomils (1948); Y. Stoyanov, The Other God (2000)."
}
);
