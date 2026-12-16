// =========================================================================
// 2. ÍNDICE GLOBAL DE CONCORDANCIAS (TEMÁTICO Y LÉXICO)
// =========================================================================
const CONCORDANCE_INDEX = [
  {
    id: "jesus-christ",
    category: "doctrine",
    terms: {
      es: "Jesucristo, el Cristo y Dios Eterno",
      pt: "Jesus Cristo, o Cristo e Deus Eterno",
      fr: "Jésus-Christ, le Christ et Dieu Éternel",
      it: "Gesù Cristo, il Cristo e Dio Eterno",
      de: "Jesus Christus, der Christus und Ewige Gott"
    },
    refs: ["titlepage-1:3", "testimonies-1:2", "1nephi-1:9", "1nephi-1:19"]
  },
  {
    id: "tender-mercies",
    category: "doctrine",
    terms: {
      es: "Entrañables misericordias y liberación del Señor",
      pt: "Ternas misericórdias e libertação do Senhor",
      fr: "Tendres miséricordes et délivrance du Seigneur",
      it: "Tenere misericordie e liberazione del Signore",
      de: "Liebevolle Barmherzigkeit und Befreiung des Herrn"
    },
    refs: ["1nephi-1:14", "1nephi-1:20", "1nephi-2:1", "1nephi-2:19"]
  },
  {
    id: "promised-land",
    category: "doctrine",
    terms: {
      es: "Tierra de promisión (obediencia y prosperidad)",
      pt: "Terra de promissão (obediência e prosperidade)",
      fr: "Terre de promission (obéissance et prospérité)",
      it: "Terra di promessa (obbedienza e prosperità)",
      de: "Verheißenes Land (Gehorsam und Gedeihen)"
    },
    refs: ["1nephi-0:2", "1nephi-2:20", "1nephi-2:21", "1nephi-2:22"]
  },
  {
    id: "rebellion-curse",
    category: "doctrine",
    terms: {
      es: "Rebelión, dureza de corazón y separación del Señor",
      pt: "Rebelião, dureza de coração e separação do Senhor",
      fr: "Rébellion, dureté de cœur et séparation du Seigneur",
      it: "Ribellione, durezza di cuore e separazione dal Signore",
      de: "Auflehnung, Herzenshärte und Trennung vom Herrn"
    },
    refs: ["1nephi-2:11", "1nephi-2:12", "1nephi-2:21", "1nephi-2:23", "1nephi-2:24"]
  },
  {
    id: "lehi",
    category: "people",
    terms: {
      es: "Lehi (profeta en Jerusalén y patriarca en el desierto)",
      pt: "Leí (profeta em Jerusalém e patriarca no deserto)",
      fr: "Léhi (prophète à Jérusalem et patriarche au désert)",
      it: "Lehi (profeta a Gerusalemme e patriarca nel deserto)",
      de: "Lehi (Prophet in Jerusalem und Patriarch in der Wildnis)"
    },
    refs: ["1nephi-1:4", "1nephi-1:6", "1nephi-1:8", "1nephi-1:18", "1nephi-2:1", "1nephi-2:4", "1nephi-2:14"]
  },
  {
    id: "nephi",
    category: "people",
    terms: {
      es: "Nefi (cronista, fe y llamamiento como gobernante y maestro)",
      pt: "Néfi (cronista, fé e chamado como governante e mestre)",
      fr: "Néphi (chroniqueur, foi et appel comme dirigeant et instructeur)",
      it: "Nefi (cronista, fede e chiamata come governante e maestro)",
      de: "Nephi (Chronist, Glaube und Berufung als Herrscher und Lehrer)"
    },
    refs: ["1nephi-1:1", "1nephi-1:2", "1nephi-1:17", "1nephi-2:16", "1nephi-2:19", "1nephi-2:22"]
  },
  {
    id: "laman-lemuel",
    category: "people",
    terms: {
      es: "Lamán y Lemuel (murmuración y consejo de Lehi)",
      pt: "Lamã e Lemuel (murmuração e conselho de Leí)",
      fr: "Laman et Lémuel (murmures et conseil de Léhi)",
      it: "Laman e Lemuele (mormorii e consiglio di Lehi)",
      de: "Laman und Lemuel (Murren und Rat Lehis)"
    },
    refs: ["1nephi-2:5", "1nephi-2:9", "1nephi-2:10", "1nephi-2:11", "1nephi-2:18"]
  },
  {
    id: "plates-records",
    category: "places",
    terms: {
      es: "Planchas, grabados y anales sagrados",
      pt: "Placas, gravações e registros sagrados",
      fr: "Plaques, gravures et annales sacrées",
      it: "Tavole, incisioni e annali sacri",
      de: "Platten, Gravierungen und heilige Aufzeichnungen"
    },
    refs: ["titlepage-1:1", "testimonies-1:2", "testimonies-2:2", "1nephi-1:2", "1nephi-1:17"]
  },
  {
    id: "jerusalem-wilderness",
    category: "places",
    terms: {
      es: "Jerusalén, el Mar Rojo y el valle de Lemuel",
      pt: "Jerusalém, o Mar Vermelho e o vale de Lemuel",
      fr: "Jérusalem, la mer Rouge et la vallée de Lémuel",
      it: "Gerusalemme, il Mar Rosso e la valle di Lemuele",
      de: "Jerusalem, das Rote Meer und das Tal Lemuel"
    },
    refs: ["1nephi-1:4", "1nephi-1:13", "1nephi-2:4", "1nephi-2:5", "1nephi-2:6", "1nephi-2:8"]
  }
];

// =========================================================================
// 3. BASE DE DATOS PRECARGADA (FIGS + PT COMPLETO)
// =========================================================================
const INITIAL_CHAPTERS = [
  // --- PORTADA ---
  {
    book_id: "titlepage",
    chapter: 1,
    titles: {
      en: "The Title Page of the Book of Mormon",
      es: "Portada del Libro de Mormón",
      pt: "Página de Rosto do Livro de Mórmon",
      fr: "Page de titre du Livre de Mormon",
      it: "Frontespizio del Libro di Mormon",
      de: "Titelseite des Buches Mormon"
    },
    verses: [
      {
        v: 1,
        en: "THE BOOK OF MORMON\nAn Account Written\nBY THE HAND OF MORMON\nUPON PLATES\nTAKEN FROM THE PLATES OF NEPHI",
        refs: ["testimonies-1:2", "1nephi-1:17"],
        translations: {
          es: {
            lit: "EL LIBRO DE MORMÓN\nUn relato escrito\nPOR LA MANO DE MORMÓN\nSOBRE PLANCHAS\nTOMADAS DE LAS PLANCHAS DE NEFI",
            dyn: "EL LIBRO DE MORMÓN\nUn relato escrito\nPOR LA MANO DE MORMÓN\nEN PLANCHAS\nTOMADAS DE LAS PLANCHAS DE NEFI",
            note: "Encabezado monumental original que identifica al compilador (Mormón) y la fuente física del compendio (las planchas mayores de Nefi)."
          },
          pt: {
            lit: "O LIVRO DE MÓRMON\nUm relato escrito\nPELA MÃO DE MÓRMON\nSOBRE PLACAS\nTIRADAS DAS PLACAS DE NÉFI",
            dyn: "O LIVRO DE MÓRMON\nUm relato escrito\nPELA MÃO DE MÓRMON\nEM PLACAS\nEXTRAÍDAS DAS PLACAS DE NÉFI"
          },
          fr: {
            lit: "LE LIVRE DE MORMON\nUn récit écrit\nDE LA MAIN DE MORMON\nSUR DES PLAQUES\nTIRÉES DES PLAQUES DE NÉPHI",
            dyn: "LE LIVRE DE MORMON\nUn récit écrit\nDE LA MAIN DE MORMON\nSUR DES PLAQUES\nEXTRAITES DES PLAQUES DE NÉPHI"
          },
          it: {
            lit: "IL LIBRO DI MORMON\nUn resoconto scritto\nPER MANO DI MORMON\nSU TAVOLE\nTRATTE DALLE TAVOLE DI NEFI",
            dyn: "IL LIBRO DI MORMON\nUn resoconto scritto\nDALLA MANO DI MORMON\nSU LAMINE\nRICAVATE DALLE LAMINE DI NEFI"
          },
          de: {
            lit: "DAS BUCH MORMON\nEin Bericht, geschrieben\nVON DER HAND MORMONS\nAUF PLATTEN,\nGENOMMEN VON DEN PLATTEN NEPHIS",
            dyn: "DAS BUCH MORMON\nEin Bericht, verfasst\nVON MORMONS EIGENER HAND\nAUF METALLPLATTEN,\nAUS DEN PLATTEN NEPHIS ZUSAMMENGESTELLT"
          }
        }
      },
      {
        v: 2,
        en: "Wherefore, it is an abridgment of the record of the people of Nephi, and also of the Lamanites—Written to the Lamanites, who are a remnant of the house of Israel; and also to Jew and Gentile—Written by way of commandment, and also by the spirit of prophecy and of revelation—Written and sealed up, and hid up unto the Lord, that they might not be destroyed—To come forth by the gift and power of God unto the interpretation thereof—Sealed by the hand of Moroni, and hid up unto the Lord, to come forth in due time by way of the Gentile—The interpretation thereof by the gift of God.",
        refs: ["testimonies-1:2", "1nephi-1:17"],
        translations: {
          es: {
            lit: "Por tanto, es un compendio de los anales del pueblo de Nefi, y también de los lamanitas —Escrito a los lamanitas, que son un resto de la casa de Israel; y también al judío y al gentil— Escrito por vía de mandamiento, y también por el espíritu de profecía y de revelación —Escrito y sellado, y escondido para el Señor, a fin de que no fuesen destruidos— Para salir a luz por el don y el poder de Dios para su interpretación —Sellado por la mano de Moroni, y escondido para el Señor, para salir a luz a su debido tiempo por medio del gentil— Su interpretación por el don de Dios.",
            dyn: "Es un resumen de la historia del pueblo de Nefi y también de los lamanitas. Está dirigido a los lamanitas, quienes son descendientes sobrevivientes de la casa de Israel, así como a judíos y no judíos por igual. Fue escrito por mandato divino y guiado por el espíritu de profecía y revelación; luego fue sellado y guardado bajo el cuidado del Señor para evitar que fuera destruido, con el propósito de salir a la luz y ser traducido mediante el don y el poder de Dios. Moroni lo selló con su propia mano y lo resguardó para el Señor, a fin de que apareciera en el momento oportuno por medio de los gentiles y fuera interpretado gracias al don de Dios.",
            note: "El cambio de número gramatical ('it is an abridgment... that they might not be destroyed') refleja en inglés el paso conceptual del libro singular a las planchas físicas en plural."
          },
          pt: {
            lit: "Portanto, é um resumo do registro do povo de Néfi e também dos lamanitas — Escrito aos lamanitas, que são um remanescente da casa de Israel; e também ao judeu e ao gentio — Escrito por via de mandamento, e também pelo espírito de profecia e de revelação — Escrito e selado, e escondido para o Senhor, a fim de que não fossem destruídos — Para vir à luz pelo dom e poder de Deus para sua interpretação — Selado pela mão de Morôni e escondido para o Senhor, para vir à luz no devido tempo por meio do gentio — Sua interpretação pelo dom de Deus.",
            dyn: "Trata-se de um resumo da história do povo de Néfi e também dos lamanitas. Foi escrito para os lamanitas, que são um remanescente da casa de Israel, bem como para judeus e gentios. Foi redigido por ordem divina e pelo espírito de profecia e revelação; depois foi selado e guardado sob a proteção do Senhor para que não fosse destruído, a fim de vir à luz e ser traduzido pelo dom e poder de Deus. Foi selado pelas mãos de Morôni e ocultado para o Senhor, para surgir no tempo certo por meio dos gentios, sendo sua interpretação realizada pelo dom de Deus."
          },
          fr: {
            lit: "C'est pourquoi, c'est un abrégé des annales du peuple de Néphi, et aussi des Lamanites — Écrit aux Lamanites, qui sont un reste de la maison d'Israël ; et aussi au Juif et au Gentil — Écrit par voie de commandement, et aussi par l'esprit de prophétie et de révélation — Écrit et scellé, et caché pour le Seigneur, afin qu'elles ne soient pas détruites — Pour paraître par le don et le pouvoir de Dieu en vue de leur interprétation — Scellé de la main de Moroni, et caché pour le Seigneur, pour paraître en temps voulu par l'intermédiaire du Gentil — Son interprétation par le don de Dieu.",
            dyn: "Il s'agit d'un résumé de l'histoire du peuple de Néphi ainsi que des Lamanites. Il s'adresse aux Lamanites, qui sont des descendants subsistants de la maison d'Israël, mais aussi aux Juifs et aux non-Juifs. Rédigé sur commandement divin et sous l'inspiration de l'esprit de prophétie et de révélation, ce récit a été scellé et mis en sûreté auprès du Seigneur afin d'éviter sa destruction, pour paraître un jour et être traduit par le don et la puissance de Dieu. Scellé par la main de Moroni et préservé pour le Seigneur, il devait être révélé au moment fixé par l'intermédiaire des Gentils, et interprété grâce au don de Dieu."
          },
          it: {
            lit: "Pertanto, è un compendio della storia del popolo di Nefi, e anche dei Lamaniti — Scritto ai Lamaniti, che sono un rimanente della casa d'Israele; e anche al Giudeo e al Gentile — Scritto per via di comandamento, e anche per lo spirito di profezia e di rivelazione — Scritto e sigillato, e nascosto per il Signore, affinché non andassero distrutte — Per venire alla luce per dono e potere di Dio per la sua interpretazione — Sigillato per mano di Moroni, e nascosto per il Signore, per venire alla luce a tempo debito per mezzo del Gentile — La sua interpretazione per dono di Dio.",
            dyn: "È un riassunto della storia del popolo di Nefi e anche dei Lamaniti. È rivolto ai Lamaniti, che sono un resto superstite della casa d'Israele, oltre che ai Giudei e ai non Giudei. Scritto per comando divino e sotto la guida dello spirito di profezia e di rivelazione, fu sigillato e custodito presso il Signore affinché non andasse distrutto, per poi venire alla luce ed essere tradotto grazie al dono e alla potenza di Dio. Moroni lo sigillò di propria mano e lo tenne nascosto per il Signore, affinché emergesse al momento stabilito tramite i Gentili e fosse interpretato per dono di Dio."
          },
          de: {
            lit: "Darum ist es ein Auszug aus dem Bericht des Volkes Nephi und auch der Lamaniten — Geschrieben an die Lamaniten, die ein Überrest des Hauses Israel sind; und auch an Jude und Andernationalen — Geschrieben auf dem Wege des Gebots und auch durch den Geist der Prophezeiung und der Offenbarung — Geschrieben und versiegelt und für den Herrn verborgen, damit sie nicht vernichtet würden — Um hervorzukommen durch die Gabe und Macht Gottes zu deren Übersetzung — Versiegelt von der Hand Moronis und für den Herrn verborgen, um zu gegebener Zeit durch den Andernationalen hervorzukommen — Deren Übersetzung durch die Gabe Gottes.",
            dyn: "Es handelt sich um eine Zusammenfassung der Geschichte des Volkes Nephi sowie der Lamaniten. Gerichtet ist sie an die Lamaniten, die ein verbliebener Zweig des Hauses Israel sind, ebenso wie an Juden und Nichtjuden. Verfasst auf göttliches Gebot hin und geleitet vom Geist der Prophezeiung und Offenbarung, wurde dieser Bericht versiegelt und unter dem Schutz des Herrn verborgen, damit er nicht zerstört werde, um eines Tages durch die Gabe und Kraft Gottes ans Licht zu kommen und übersetzt zu werden. Von Moroni eigenhändig versiegelt und für den Herrn bewahrt, sollte er zur rechten Zeit durch die Andernationalen hervortreten und durch die Gabe Gottes gedeutet werden."
          }
        }
      },
      {
        v: 3,
        en: "An abridgment taken from the Book of Ether also, which is a record of the people of Jared, who were scattered at the time the Lord confounded the language of the people, when they were building a tower to get to heaven—Which is to show unto the remnant of the House of Israel what great things the Lord hath done for their fathers; and that they may know the covenants of the Lord, that they are not cast off forever—And also to the convincing of the Jew and Gentile that JESUS is the CHRIST, the ETERNAL GOD, manifesting himself unto all nations—And now, if there are faults they are the mistakes of men; wherefore, condemn not the things of God, that ye may be found spotless at the judgment-seat of Christ.",
        refs: ["testimonies-1:2", "1nephi-1:19"],
        translations: {
          es: {
            lit: "Un compendio tomado también del Libro de Éter, que es una historia del pueblo de Jared, quienes fueron esparcidos en el tiempo en que el Señor confundió la lengua del pueblo, cuando estaban edificando una torre para llegar al cielo —El cual es para mostrar al resto de la Casa de Israel cuán grandes cosas el Señor ha hecho por sus padres; y para que conozcan los convenios del Señor, de que no son desechados para siempre— Y también para convencer al judío y al gentil de que JESÚS es el CRISTO, el DIOS ETERNO, manifestándose a todas las naciones —Y ahora bien, si hay faltas, son los errores de los hombres; por tanto, no condenéis las cosas de Dios, para que seáis hallados sin mancha ante el tribunal de Cristo.",
            dyn: "Incluye también un resumen del Libro de Éter, que relata la historia del pueblo de Jared, dispersado cuando el Señor confundió el idioma de la humanidad mientras construían una torre para alcanzar el cielo. Esta obra tiene como fin mostrar a los descendientes de Israel las grandes maravillas que el Señor hizo por sus antepasados, y hacerles saber que los pactos de Dios siguen vigentes y que no han sido rechazados para siempre. Busca además convencer tanto a judíos como a gentiles de que JESÚS es el CRISTO, el DIOS ETERNO, quien se manifiesta a todas las naciones. Finalmente, si existen imperfecciones en este texto, se deben a errores humanos; por lo tanto, no rechacen las cosas de Dios, para que puedan presentarse sin mancha ante el tribunal de Cristo.",
            note: "Cláusula doctrinal central ('JESUS is the CHRIST, the ETERNAL GOD') seguida de la célebre advertencia de Moroni sobre la falibilidad humana ('mistakes of men')."
          },
          pt: {
            lit: "Um resumo tirado também do Livro de Éter, que é um registro do povo de Jarede, que foi disperso no tempo em que o Senhor confundiu a língua do povo, quando edificavam uma torre para chegar ao céu — O qual é para mostrar ao remanescente da Casa de Israel quão grandes coisas o Senhor fez por seus pais; e para que conheçam os convênios do Senhor, de que não foram rejeitados para sempre — E também para convencer o judeu e o gentio de que JESUS é o CRISTO, o DEUS ETERNO, manifestando-se a todas as nações — E agora, se há falhas, são erros dos homens; portanto, não condeneis as coisas de Deus, para que sejais achados sem mancha no tribunal de Cristo.",
            dyn: "Contém também um resumo do Livro de Éter, que narra a história do povo de Jarede, dispersado na época em que o Senhor confundiu o idioma das pessoas enquanto construíam uma torre para alcançar o céu. Seu objetivo é mostrar aos descendentes da casa de Israel as grandes obras que o Senhor realizou por seus antepassados e fazê-los saber que as alianças do Senhor permanecem e que eles não foram abandonados para sempre. Visa também convencer judeus e gentios de que JESUS é o CRISTO, o DEUS ETERNO, que se revela a todas as nações. E agora, se houver falhas, são erros humanos; portanto, não condenem as coisas de Deus, para que sejam considerados irrepreensíveis diante do tribunal de Cristo."
          },
          fr: {
            lit: "Un abrégé tiré aussi du Livre d'Éther, qui est un récit du peuple de Jared, qui fut dispersé au temps où le Seigneur confondit la langue du peuple, lorsqu'il bâtissait une tour pour atteindre le ciel — Lequel doit montrer au reste de la Maison d'Israël quelles grandes choses le Seigneur a faites pour leurs pères ; et afin qu'ils connaissent les alliances du Seigneur, qu'ils ne sont pas rejetés à jamais — Et aussi pour convaincre le Juif et le Gentil que JÉSUS est le CHRIST, le DIEU ÉTERNEL, se manifestant à toutes les nations — Et maintenant, s'il y a des fautes, ce sont les erreurs des hommes ; c'est pourquoi, ne condamnez pas les choses de Dieu, afin d'être trouvés sans tache au tribunal du Christ.",
            dyn: "Il comprend également un résumé du Livre d'Éther, qui rapporte l'histoire du peuple de Jared, dispersé lorsque le Seigneur brouilla le langage des hommes alors qu'ils construisaient une tour pour monter jusqu'au ciel. Cet ouvrage a pour but de montrer aux descendants de la maison d'Israël les grandes merveilles que le Seigneur a accomplies pour leurs ancêtres, et de leur faire savoir que les alliances divines demeurent et qu'ils ne sont pas rejetés pour toujours. Il vise aussi à convaincre Juifs et Gentils que JÉSUS est le CHRIST, le DIEU ÉTERNEL, qui se manifeste à toutes les nations. Enfin, s'il s'y trouve des imperfections, elles proviennent d'erreurs humaines ; ne rejetez donc pas les œuvres de Dieu, afin de paraître irréprochables devant le tribunal du Christ."
          },
          it: {
            lit: "Un compendio tratto anche dal Libro di Ether, che è una storia del popolo di Giared, che fu disperso al tempo in cui il Signore confuse la lingua del popolo, mentre costruiva una torre per arrivare al cielo — Il quale serve a mostrare al rimanente della Casa d'Israele quali grandi cose il Signore ha fatto per i loro padri; e affinché conoscano le alleanze del Signore, che non sono rigettati per sempre — E anche a convincere il Giudeo e il Gentile che GESÙ è il CRISTO, l'ETERNO DIO, che si manifesta a tutte le nazioni — E ora, se vi sono errori, sono sbagli degli uomini; pertanto, non condannate le cose di Dio, affinché possiate essere trovati senza macchia al tribunale di Cristo.",
            dyn: "Contiene anche un riassunto del Libro di Ether, che narra la vicenda del popolo di Giared, disperso quando il Signore confuse la lingua dell'umanità mentre edificava una torre per raggiungere il cielo. Quest'opera ha lo scopo di mostrare ai discendenti della casa d'Israele le grandi meraviglie compiute dal Signore per i loro antenati e di far loro sapere che i patti del Signore sono ancora validi e che non sono stati abbandonati per sempre. Mira inoltre a convincere Giudei e Gentili che GESÙ è il CRISTO, il DIO ETERNO, che si rivela a tutte le nazioni. Infine, se nel testo vi sono imperfezioni, si tratta di errori umani; non condannate dunque le cose di Dio, affinché possiate presentarvi senza macchia davanti al tribunale di Cristo."
          },
          de: {
            lit: "Ein Auszug, genommen auch aus dem Buch Ether, welches ein Bericht des Volkes Jared ist, das zerstreut wurde zu der Zeit, als der Herr die Sprache des Volkes verwirrte, als sie einen Turm bauten, um in den Himmel zu gelangen — Welcher dem Überrest des Hauses Israel zeigen soll, welch große Dinge der Herr für ihre Väter getan hat; und damit sie die Bündnisse des Herrn kennen, dass sie nicht für immer verstoßen sind — Und auch zur Überzeugung des Juden und des Andernationalen, dass JESUS der CHRISTUS ist, der EWIGE GOTT, der sich allen Nationen kundtut — Und nun, wenn es Fehler gibt, so sind es die Irrtümer von Menschen; darum verurteilt nicht die Dinge Gottes, damit ihr am Richterstuhl Christi fleckenlos befunden werdet.",
            dyn: "Enthalten ist außerdem eine Zusammenfassung des Buches Ether, das die Geschichte des Volkes Jared überliefert, welches zerstreut wurde, als der Herr die Sprache der Menschen verwirrte, während sie einen Turm bis in den Himmel bauten. Dieses Werk soll den Nachkommen des Hauses Israel vor Augen führen, welch große Taten der Herr für ihre Vorfahren vollbracht hat, und ihnen zeigen, dass die Bündnisse Gottes fortbestehen und sie nicht für immer verstoßen sind. Zudem soll es Juden wie Nichtjuden davon überzeugen, dass JESUS der CHRISTUS ist, der EWIGE GOTT, der sich allen Völkern offenbart. Und wenn sich darin Mängel finden, so sind es menschliche Irrtümer; verurteilt darum nicht das Werk Gottes, damit ihr vor dem Richterstuhl Christi makellos bestehen könnt."
          }
        }
      },
      {
        v: 4,
        en: "TRANSLATED BY JOSEPH SMITH, JUN.",
        refs: ["testimonies-2:2"],
        translations: {
          es: { lit: "TRADUCIDO POR JOSEPH SMITH, HIJO", dyn: "TRADUCIDO POR JOSEPH SMITH, HIJO" },
          pt: { lit: "TRADUZIDO POR JOSEPH SMITH JÚNIOR", dyn: "TRADUZIDO POR JOSEPH SMITH JÚNIOR" },
          fr: { lit: "TRADUIT PAR JOSEPH SMITH, FILS", dyn: "TRADUIT PAR JOSEPH SMITH, FILS" },
          it: { lit: "TRADOTTO DA JOSEPH SMITH, JUNIOR", dyn: "TRADOTTO DA JOSEPH SMITH, JUNIOR" },
          de: { lit: "ÜBERSETZT VON JOSEPH SMITH, DEM JÜNGEREN", dyn: "ÜBERSETZT VON JOSEPH SMITH, DEM JÜNGEREN" }
        }
      }
    ]
  },

  // --- TESTIMONIO DE TRES TESTIGOS ---
  {
    book_id: "testimonies",
    chapter: 1,
    titles: {
      en: "The Testimony of Three Witnesses",
      es: "El Testimonio de Tres Testigos",
      pt: "O Testemunho de Três Testemunhas",
      fr: "Le Témoignage de Trois Témoins",
      it: "La Testimonianza di Tre Testimoni",
      de: "Das Zeugnis von Drei Zeugen"
    },
    verses: [
      {
        v: 1,
        en: "THE TESTIMONY OF THREE WITNESSES",
        translations: {
          es: {
            lit: "EL TESTIMONIO DE TRES TESTIGOS",
            dyn: "EL TESTIMONIO DE TRES TESTIGOS",
            note: "Encabezado oficial de la declaración conjunta de Oliver Cowdery, David Whitmer y Martin Harris (junio de 1829)."
          },
          pt: { lit: "O TESTEMUNHO DE TRÊS TESTEMUNHAS", dyn: "O TESTEMUNHO DE TRÊS TESTEMUNHAS" },
          fr: { lit: "LE TÉMOIGNAGE DE TROIS TÉMOINS", dyn: "LE TÉMOIGNAGE DE TROIS TÉMOINS" },
          it: { lit: "LA TESTIMONIANZA DI TRE TESTIMONI", dyn: "LA TESTIMONIANZA DI TRE TESTIMONI" },
          de: { lit: "DAS ZEUGNIS VON DREI ZEUGEN", dyn: "DAS ZEUGNIS DREIER ZEUGEN" }
        }
      },
      {
        v: 2,
        en: "Be it known unto all nations, kindreds, tongues, and people, unto whom this work shall come: That we, through the grace of God the Father, and our Lord Jesus Christ, have seen the plates which contain this record, which is a record of the people of Nephi, and also of the Lamanites, their brethren, and also of the people of Jared, who came from the tower of which hath been spoken. And we also know that they have been translated by the gift and power of God, for his voice hath declared it unto us; wherefore we know of a surety that the work is true. And we also testify that we have seen the engravings which are upon the plates; and they have been shown unto us by the power of God, and not of man. And we declare with words of soberness, that an angel of God came down from heaven, and he brought and laid before our eyes, that we beheld and saw the plates, and the engravings thereon; and we know that it is by the grace of God the Father, and our Lord Jesus Christ, that we beheld and bear record that these things are true. And it is marvelous in our eyes. Nevertheless, the voice of the Lord commanded us that we should bear record of it; wherefore, to be obedient unto the commandments of God, we bear testimony of these things. And we know that if we are faithful in Christ, we shall rid our garments of the blood of all men, and be found spotless before the judgment-seat of Christ, and shall dwell with him eternally in the heavens. And the honor be to the Father, and to the Son, and to the Holy Ghost, which is one God. Amen.",
        refs: ["titlepage-1:2", "titlepage-1:3", "testimonies-2:2"],
        translations: {
          es: {
            lit: "Séales notorio a todas las naciones, tribus, lenguas y pueblos a quienes llegue esta obra: Que nosotros, por la gracia de Dios el Padre, y de nuestro Señor Jesucristo, hemos visto las planchas que contienen esta historia, la cual es una historia del pueblo de Nefi, y también de los lamanitas, sus hermanos, y también del pueblo de Jared, que vino de la torre de la cual se ha hablado. Y también sabemos que han sido traducidas por el don y el poder de Dios, porque su voz nos lo ha declarado; por tanto, sabemos con certeza que la obra es verdadera. Y también testificamos que hemos visto los grabados que hay sobre las planchas; y nos han sido mostrados por el poder de Dios, y no del hombre. Y declaramos con palabras de sobriedad que un ángel de Dios descendió del cielo, y trajo y puso delante de nuestros ojos, de manera que contemplamos y vimos las planchas y los grabados que había sobre ellas; y sabemos que es por la gracia de Dios el Padre, y de nuestro Señor Jesucristo, que contemplamos y damos testimonio de que estas cosas son verdaderas. Y es maravilloso a nuestros ojos. Sin embargo, la voz del Señor nos mandó que diésemos testimonio de ello; por tanto, para ser obedientes a los mandamientos de Dios, damos testimonio de estas cosas. Y sabemos que si somos fieles en Cristo, libraremos nuestros vestidos de la sangre de todos los hombres, y seremos hallados sin mancha ante el tribunal de Cristo, y moraremos con él eternamente en los cielos. Y sea la honra al Padre, y al Hijo, y al Espíritu Santo, que son un Dios. Amén.",
            dyn: "Hacemos saber a todas las naciones, familias, idiomas y pueblos adonde llegue esta obra que nosotros, por la gracia de Dios el Padre y de nuestro Señor Jesucristo, hemos visto las planchas que contienen este relato: la historia del pueblo de Nefi, de sus hermanos los lamanitas y también del pueblo de Jared, que procedía de la torre mencionada anteriormente. Sabemos además que fueron traducidas mediante el don y el poder de Dios, porque su propia voz nos lo confirmó; por eso tenemos la absoluta certeza de que esta obra es verdadera. Asimismo, damos testimonio de que vimos los caracteres grabados en las planchas, los cuales nos fueron mostrados por el poder de Dios y no por intervención humana. Declaramos con total seriedad y mesura que un ángel de Dios bajó del cielo, trajo las planchas y las puso frente a nuestros ojos, de modo que pudimos contemplar y ver tanto las planchas como sus grabados; y reconocemos que fue por la gracia de Dios el Padre y de nuestro Señor Jesucristo que las vimos y damos fe de que todo esto es verdad. Esto resulta extraordinario ante nuestros ojos; sin embargo, la voz del Señor nos ordenó que lo testificáramos, y por eso, en obediencia a los mandamientos de Dios, damos este testimonio. Sabemos que si permanecemos fieles en Cristo, quedaremos limpios de toda responsabilidad por los pecados de la humanidad, nos presentaremos sin mancha ante el tribunal de Cristo y viviremos con él para siempre en los cielos. Sea toda la honra para el Padre, para el Hijo y para el Espíritu Santo, que son un solo Dios. Amén.",
            note: "El modismo bíblico 'words of soberness' ('palabras de sobriedad', cf. Hechos 26:25) expresa seriedad, juicio cabal y ausencia de exaltación; 'rid our garments of the blood of all men' alude a cumplir con el deber profético de advertir."
          },
          pt: {
            lit: "Seja sabido a todas as nações, tribos, línguas e povos a quem esta obra chegar: Que nós, pela graça de Deus, o Pai, e de nosso Senhor Jesus Cristo, vimos as placas que contêm este registro, que é um registro do povo de Néfi e também dos lamanitas, seus irmãos, e também do povo de Jarede, que veio da torre de que se falou. E também sabemos que foram traduzidas pelo dom e poder de Deus, pois sua voz no-lo declarou; portanto, sabemos com certeza que a obra é verdadeira. E também testificamos que vimos as gravações que estão sobre as placas; e foram-nos mostradas pelo poder de Deus, e não do homem. E declaramos com palavras de sobriedade que um anjo de Deus desceu do céu, e trouxe e pôs diante de nossos olhos, de modo que contemplamos e vimos as placas e as gravações nelas contidas; e sabemos que é pela graça de Deus, o Pai, e de nosso Senhor Jesus Cristo, que contemplamos e prestamos testemunho de que estas coisas são verdadeiras. E é maravilhoso a nossos olhos. Contudo, a voz do Senhor ordenou-nos que prestássemos testemunho disso; portanto, para sermos obedientes aos mandamentos de Deus, prestamos testemunho destas coisas. E sabemos que, se formos fiéis em Cristo, livraremos nossas vestes do sangue de todos os homens, e seremos achados sem mancha diante do tribunal de Cristo, e habitaremos com ele eternamente nos céus. E a honra seja dada ao Pai, e ao Filho, e ao Espírito Santo, que são um só Deus. Amém.",
            dyn: "Tornamos público a todas as nações, famílias, línguas e povos a quem esta obra chegar que nós, pela graça de Deus, o Pai, e de nosso Senhor Jesus Cristo, vimos as placas que contêm esta história: o relato do povo de Néfi, de seus irmãos lamanitas e também do povo de Jarede, que veio da torre já mencionada. Sabemos também que elas foram traduzidas pelo dom e poder de Deus, pois sua própria voz nos declarou isso; por isso temos plena certeza de que a obra é verdadeira. Testificamos igualmente que vimos os caracteres gravados nas placas, os quais nos foram mostrados pelo poder de Deus e não por obra humana. Declaramos com toda a seriedade que um anjo de Deus desceu do céu, trouxe as placas e as colocou diante de nossos olhos, para que pudéssemos contemplar e ver tanto as placas quanto suas inscrições; e sabemos que é pela graça de Deus, o Pai, e de nosso Senhor Jesus Cristo, que as vimos e damos testemunho de que estas coisas são verdadeiras. Isso é maravilhoso aos nossos olhos; no entanto, a voz do Senhor nos ordenou que déssemos testemunho disso, e por isso, em obediência aos mandamentos de Deus, deixamos este testemunho. Sabemos que, se permanecermos fiéis em Cristo, livraremos nossas vestes da culpa pelo sangue de todos os homens, seremos considerados irrepreensíveis diante do tribunal de Cristo e viveremos com ele eternamente nos céus. E toda a honra seja dada ao Pai, ao Filho e ao Espírito Santo, que são um só Deus. Amém."
          },
          fr: {
            lit: "Qu'il soit connu de toutes les nations, tribus, langues et peuples auxquels cette œuvre parviendra : Que nous, par la grâce de Dieu le Père et de notre Seigneur Jésus-Christ, avons vu les plaques qui contiennent ces annales, lesquelles sont les annales du peuple de Néphi, et aussi des Lamanites, leurs frères, et aussi du peuple de Jared, qui vint de la tour dont il a été parlé. Et nous savons aussi qu'elles ont été traduites par le don et le pouvoir de Dieu, car sa voix nous l'a déclaré ; c'est pourquoi nous savons avec certitude que l'œuvre est vraie. Et nous témoignons aussi que nous avons vu les gravures qui sont sur les plaques ; et elles nous ont été montrées par le pouvoir de Dieu, et non de l'homme. Et nous déclarons avec des paroles de sobriété qu'un ange de Dieu est descendu du ciel, et qu'il a apporté et placé devant nos yeux, de sorte que nous avons contemplé et vu les plaques et les gravures qui s'y trouvent ; et nous savons que c'est par la grâce de Dieu le Père et de notre Seigneur Jésus-Christ que nous avons contemplé et rendons témoignage que ces choses sont vraies. Et c'est merveilleux à nos yeux. Néanmoins, la voix du Seigneur nous a commandé d'en rendre témoignage ; c'est pourquoi, afin d'être obéissants aux commandements de Dieu, nous rendons témoignage de ces choses. Et nous savons que si nous sommes fidèles dans le Christ, nous débarrasserons nos vêtements du sang de tous les hommes, et serons trouvés sans tache devant le tribunal du Christ, et demeurerons avec lui éternellement dans les cieux. Et que l'honneur soit au Père, et au Fils, et au Saint-Esprit, qui sont un seul Dieu. Amen.",
            dyn: "Que toutes les nations, familles, langues et peuples auxquels parviendra cet ouvrage sachent que nous, par la grâce de Dieu le Père et de notre Seigneur Jésus-Christ, avons vu les plaques renfermant ce récit : l'histoire du peuple de Néphi, de leurs frères les Lamanites, ainsi que du peuple de Jared, venu de la tour dont il a été question. Nous savons également qu'elles ont été traduites par le don et la puissance de Dieu, car sa voix même nous l'a affirmé ; c'est pourquoi nous savons avec une entière certitude que cette œuvre est authentique. Nous attestons aussi avoir vu les inscriptions gravées sur les plaques, qui nous ont été révélées par la puissance de Dieu et non par celle de l'homme. Nous affirmons en toute gravité qu'un ange de Dieu est descendu du ciel, a apporté les plaques et les a déposées sous nos yeux, de sorte que nous avons contemplé et vu les plaques ainsi que leurs gravures ; et nous savons que c'est par la grâce de Dieu le Père et de notre Seigneur Jésus-Christ que nous les avons vues et attestons que tout cela est vrai. Cela est merveilleux à nos yeux ; toutefois, la voix du Seigneur nous a ordonné d'en témoigner, et c'est pourquoi, par obéissance aux commandements de Dieu, nous rendons ce témoignage. Nous savons que si nous demeurons fidèles en Christ, nous dégagerons nos vêtements du sang de tous les hommes, nous paraîtrons irréprochables devant le tribunal du Christ et nous habiterons éternellement avec lui dans les cieux. Que l'honneur revienne au Père, au Fils et au Saint-Esprit, qui sont un seul Dieu. Amen."
          },
          it: {
            lit: "Sia noto a tutte le nazioni, tribù, lingue e popoli ai quali perverrà quest'opera: Che noi, per grazia di Dio Padre e del nostro Signore Gesù Cristo, abbiamo veduto le tavole che contengono questa storia, la quale è una storia del popolo di Nefi, e anche dei Lamaniti, loro fratelli, e anche del popolo di Giared, che venne dalla torre di cui si è parlato. E sappiamo anche che sono state tradotte per dono e potere di Dio, poiché la sua voce ce lo ha dichiarato; pertanto sappiamo con certezza che l'opera è vera. E testimoniamo anche di aver veduto le incisioni che sono sulle tavole; ed esse ci sono state mostrate per potere di Dio, e non d'uomo. E dichiariamo con parole di sobrietà che un angelo di Dio scese dal cielo, e portò e pose davanti ai nostri occhi, cosicché contemplammo e vedemmo le tavole e le incisioni su di esse; e sappiamo che è per grazia di Dio Padre e del nostro Signore Gesù Cristo che contemplammo e rendiamo testimonianza che queste cose sono vere. Ed è meraviglioso ai nostri occhi. Nondimeno, la voce del Signore ci comandò di renderne testimonianza; pertanto, per essere obbedienti ai comandamenti di Dio, rendiamo testimonianza di queste cose. E sappiamo che se saremo fedeli in Cristo, libereremo le nostre vesti dal sangue di tutti gli uomini, e saremo trovati senza macchia davanti al tribunale di Cristo, e dimoreremo con lui eternamente nei cieli. E l'onore sia al Padre, e al Figlio, e allo Spirito Santo, che sono un solo Dio. Amen.",
            dyn: "Sia reso noto a tutte le nazioni, famiglie, lingue e popoli a cui giungerà quest'opera che noi, per grazia di Dio Padre e del nostro Signore Gesù Cristo, abbiamo visto le tavole che contengono questo racconto: la storia del popolo di Nefi, dei loro fratelli Lamaniti e anche del popolo di Giared, giunto dalla torre di cui si è parlato. Sappiamo inoltre che sono state tradotte grazie al dono e alla potenza di Dio, poiché la sua stessa voce ce lo ha confermato; per questo sappiamo con assoluta certezza che l'opera è vera. Testimoniamo anche di aver visto i caratteri incisi sulle tavole, che ci sono stati mostrati per potenza di Dio e non per opera umana. Dichiariamo con piena serietà e lucidità che un angelo di Dio discese dal cielo, portò le tavole e le pose davanti ai nostri occhi, così che potessimo osservare e vedere sia le tavole sia le incisioni su di esse; e sappiamo che è per grazia di Dio Padre e del nostro Signore Gesù Cristo che le abbiamo vedute e attestiamo che queste cose sono vere. Ciò è meraviglioso ai nostri occhi; tuttavia, la voce del Signore ci ha comandato di darne testimonianza e perciò, in obbedienza ai comandamenti di Dio, rendiamo questa testimonianza. Sappiamo che, se rimarremo fedeli in Cristo, libereremo le nostre vesti dalla responsabilità del sangue di tutti gli uomini, ci presenteremo senza macchia davanti al tribunale di Cristo e abiteremo eternamente con lui nei cieli. Sia l'onore al Padre, al Figlio e allo Spirito Santo, che sono un solo Dio. Amen."
          },
          de: {
            lit: "Es sei kundgetan allen Nationen, Geschlechtern, Zungen und Völkern, zu denen dieses Werk gelangen wird: Dass wir durch die Gnade Gottes, des Vaters, und unseres Herrn Jesus Christus die Platten gesehen haben, welche diesen Bericht enthalten, der ein Bericht des Volkes Nephi ist, und auch der Lamaniten, ihrer Brüder, und auch des Volkes Jared, das von dem Turm kam, von dem gesprochen worden ist. Und wir wissen auch, dass sie durch die Gabe und Macht Gottes übersetzt worden sind, denn seine Stimme hat es uns kundgetan; darum wissen wir mit Gewissheit, dass das Werk wahr ist. Und wir bezeugen auch, dass wir die Gravierungen gesehen haben, die auf den Platten sind; und sie sind uns durch die Macht Gottes gezeigt worden und nicht durch die eines Menschen. Und wir erklären mit Worten der Nüchternheit, dass ein Engel Gottes vom Himmel herabkam und sie brachte und vor unsere Augen legte, sodass wir die Platten und die Gravierungen darauf erblickten und sahen; und wir wissen, dass es durch die Gnade Gottes, des Vaters, und unseres Herrn Jesus Christus geschehen ist, dass wir sie erblickten und Zeugnis geben, dass diese Dinge wahr sind. Und es ist wunderbar in unseren Augen. Dennoch gebot uns die Stimme des Herrn, dass wir davon Zeugnis geben sollten; darum geben wir, um den Geboten Gottes gehorsam zu sein, Zeugnis von diesen Dingen. Und wir wissen, wenn wir in Christus treu sind, werden wir unsere Kleider vom Blut aller Menschen reinmachen und fleckenlos vor dem Richterstuhl Christi befunden werden und ewig mit ihm in den Himmeln wohnen. Und die Ehre sei dem Vater und dem Sohn und dem Heiligen Geist, die ein Gott sind. Amen.",
            dyn: "Allen Nationen, Stämmen, Sprachen und Völkern, zu denen dieses Werk gelangt, sei bekannt gegeben: Wir haben durch die Gnade Gottes, des Vaters, und unseres Herrn Jesus Christus die Platten gesehen, die diese Aufzeichnung enthalten — die Geschichte des Volkes Nephi, ihrer Brüder, der Lamaniten, sowie des Volkes Jared, das von dem zuvor erwähnten Turm stammte. Wir wissen außerdem, dass sie durch die Gabe und Kraft Gottes übersetzt wurden, denn seine eigene Stimme hat es uns bestätigt; deshalb wissen wir mit voller Gewissheit, dass dieses Werk wahr ist. Ebenso bezeugen wir, dass wir die Schriftzeichen gesehen haben, die auf den Platten eingraviert sind; sie wurden uns durch die Kraft Gottes und nicht durch Menschenhand gezeigt. Wir erklären mit besonnenen und ernsten Worten, dass ein Engel Gottes vom Himmel herabstieg, die Platten herbeibrachte und vor unsere Augen legte, sodass wir sowohl die Platten als auch die Gravierungen darauf deutlich sahen; und wir wissen, dass es allein der Gnade Gottes, des Vaters, und unseres Herrn Jesus Christus zu verdanken ist, dass wir dies schauen durften und bezeugen können, dass alles wahr ist. Es ist wunderbar in unseren Augen; dennoch gebot uns die Stimme des Herrn, darüber Zeugnis abzulegen, und so bezeugen wir dies aus Gehorsam gegenüber den Geboten Gottes. Wir wissen: Wenn wir in Christus treu bleiben, werden wir unsere Gewänder von der Blutschuld aller Menschen befreien, makellos vor dem Richterstuhl Christi bestehen und ewig bei ihm im Himmel wohnen. Alle Ehre gebührt dem Vater, dem Sohn und dem Heiligen Geist, die ein einziger Gott sind. Amen."
          }
        }
      },
      {
        v: 3,
        en: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS",
        translations: {
          es: { lit: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS", dyn: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS" },
          pt: { lit: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS", dyn: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS" },
          fr: { lit: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS", dyn: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS" },
          it: { lit: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS", dyn: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS" },
          de: { lit: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS", dyn: "OLIVER COWDERY\nDAVID WHITMER\nMARTIN HARRIS" }
        }
      }
    ]
  },

  // --- TESTIMONIO DE OCHO TESTIGOS ---
  {
    book_id: "testimonies",
    chapter: 2,
    titles: {
      en: "The Testimony of Eight Witnesses",
      es: "El Testimonio de Ocho Testigos",
      pt: "O Testemunho de Oito Testemunhas",
      fr: "Le Témoignage de Huit Témoins",
      it: "La Testimonianza di Otto Testimoni",
      de: "Das Zeugnis von Acht Zeugen"
    },
    verses: [
      {
        v: 1,
        en: "THE TESTIMONY OF EIGHT WITNESSES",
        translations: {
          es: {
            lit: "EL TESTIMONIO DE OCHO TESTIGOS",
            dyn: "EL TESTIMONIO DE OCHO TESTIGOS",
            note: "Encabezado oficial de la declaración de los ocho testigos presenciales y táctiles de las planchas (junio de 1829)."
          },
          pt: { lit: "O TESTEMUNHO DE OITO TESTEMUNHAS", dyn: "O TESTEMUNHO DE OITO TESTEMUNHAS" },
          fr: { lit: "LE TÉMOIGNAGE DE HUIT TÉMOINS", dyn: "LE TÉMOIGNAGE DE HUIT TÉMOINS" },
          it: { lit: "LA TESTIMONIANZA DI OTTO TESTIMONI", dyn: "LA TESTIMONIANZA DI OTTO TESTIMONI" },
          de: { lit: "DAS ZEUGNIS VON ACHT ZEUGEN", dyn: "DAS ZEUGNIS ACHT WEITERER ZEUGEN" }
        }
      },
      {
        v: 2,
        en: "Be it known unto all nations, kindreds, tongues, and people, unto whom this work shall come: That Joseph Smith, Jun., the translator of this work, has shown unto us the plates of which hath been spoken, which have the appearance of gold; and as many of the leaves as the said Smith has translated we did handle with our hands; and we also saw the engravings thereon, all of which has the appearance of ancient work, and of curious workmanship. And this we bear record with words of soberness, that the said Smith has shown unto us, for we have seen and hefted, and know of a surety that the said Smith has got the plates of which we have spoken. And we give our names unto the world, to witness unto the world that which we have seen. And we lie not, God bearing witness of it.",
        refs: ["titlepage-1:4", "testimonies-1:2"],
        translations: {
          es: {
            lit: "Séales notorio a todas las naciones, tribus, lenguas y pueblos a quienes llegue esta obra: Que Joseph Smith, hijo, el traductor de esta obra, nos ha mostrado las planchas de que se ha hablado, las cuales tienen la apariencia de oro; y cuantas hojas ha traducido el mencionado Smith, las hemos palpado con nuestras manos; y también vimos los grabados sobre ellas, todo lo cual tiene la apariencia de obra antigua y de mano de obra curiosa. Y de esto damos testimonio con palabras de sobriedad, que el mencionado Smith nos las ha mostrado, pues hemos visto y sopesado, y sabemos con certeza que el mencionado Smith tiene las planchas de que hemos hablado. Y damos nuestros nombres al mundo para testificar al mundo lo que hemos visto. Y no mentimos, siendo Dios testigo de ello.",
            dyn: "Hacemos saber a todas las naciones, familias, idiomas y pueblos adonde llegue esta obra que Joseph Smith hijo, el traductor de este libro, nos mostró las planchas de las que se ha hablado, las cuales tienen apariencia de oro. Sostuvimos y palpamos con nuestras propias manos todas las láminas que dicho Smith tradujo, y vimos también los caracteres grabados en ellas; todo presenta el aspecto de una obra antigua y de una artesanía sumamente minuciosa. Declaramos con total seriedad y mesura que el mencionado Smith nos mostró estas planchas, pues las vimos con nuestros ojos y sentimos su peso al sostenerlas, por lo que sabemos con absoluta certeza que él posee las planchas de las que hemos hablado. Damos nuestros nombres al mundo para ser testigos ante toda la humanidad de lo que hemos presenciado. Y no mentimos; Dios mismo es testigo de ello.",
            note: "El verbo 'hefted' ('sopesado / levantado para sentir el peso') y la locución 'curious workmanship' ('mano de obra curiosa', en el sentido clásico de primorosa o elaborada con gran arte) destacan la experiencia física directa."
          },
          pt: {
            lit: "Seja sabido a todas as nações, tribos, línguas e povos a quem esta obra chegar: Que Joseph Smith Júnior, o tradutor desta obra, nos mostrou as placas de que se falou, as quais têm a aparência de ouro; e tantas folhas quantas o dito Smith traduziu, nós manuseamos com nossas mãos; e também vimos as gravações nelas contidas, tudo o que tem a aparência de obra antiga e de mão de obra curiosa. E disto prestamos testemunho com palavras de sobriedade, que o dito Smith nos mostrou, pois vimos e sopesamos, e sabemos com certeza que o dito Smith tem as placas de que falamos. E damos nossos nomes ao mundo, para testificar ao mundo aquilo que vimos. E não mentimos, sendo Deus testemunha disso.",
            dyn: "Tornamos público a todas as nações, famílias, línguas e povos a quem esta obra chegar que Joseph Smith Júnior, o tradutor deste livro, nos mostrou as placas já mencionadas, as quais têm aparência de ouro. Seguramos e manuseamos com nossas próprias mãos todas as folhas que o referido Smith traduziu, e também vimos os caracteres gravados nelas; tudo apresenta o aspecto de uma obra antiga e de um trabalho artesanal refinado. Declaramos com toda a seriedade que o referido Smith nos mostrou as placas, pois as vimos e sentimos o seu peso nas mãos, sabendo com plena certeza que ele possui as placas de que falamos. Apresentamos nossos nomes ao mundo para testemunhar diante de todos aquilo que presenciamos. E não mentimos; Deus mesmo é testemunha disso."
          },
          fr: {
            lit: "Qu'il soit connu de toutes les nations, tribus, langues et peuples auxquels cette œuvre parviendra : Que Joseph Smith, fils, le traducteur de cette œuvre, nous a montré les plaques dont il a été parlé, lesquelles ont l'apparence de l'or ; et autant de feuillets que ledit Smith a traduits, nous les avons maniés de nos mains ; et nous avons aussi vu les gravures qui s'y trouvent, tout cela ayant l'apparence d'une œuvre ancienne et d'un travail curieux. Et nous en rendons témoignage avec des paroles de sobriété, que ledit Smith nous les a montrées, car nous avons vu et soupesé, et nous savons avec certitude que ledit Smith possède les plaques dont nous avons parlé. Et nous donnons nos noms au monde, pour témoigner au monde de ce que nous avons vu. Et nous ne mentons pas, Dieu en étant témoin.",
            dyn: "Que toutes les nations, familles, langues et peuples auxquels parviendra cet ouvrage sachent que Joseph Smith fils, le traducteur de ce livre, nous a montré les plaques dont il a été question, lesquelles ont l'aspect de l'or. Nous avons touché et manipulé de nos propres mains tous les feuillets que ledit Smith a traduits, et nous avons également vu les inscriptions gravées dessus ; l'ensemble présente l'apparence d'un ouvrage antique et d'une facture remarquable et minutieuse. Nous attestons en toute gravité que ledit Smith nous les a montrées, car nous les avons vues et soupesées, et nous savons avec une entière certitude qu'il détient les plaques dont nous avons parlé. Nous livrons nos noms au monde afin de témoigner devant tous de ce que nous avons vu. Et nous ne mentons pas, Dieu lui-même en est témoin."
          },
          it: {
            lit: "Sia noto a tutte le nazioni, tribù, lingue e popoli ai quali perverrà quest'opera: Che Joseph Smith, junior, il traduttore di quest'opera, ci ha mostrato le tavole di cui si è parlato, le quali hanno l'apparenza dell'oro; e quanti fogli il detto Smith ha tradotto, noi li abbiamo maneggiati con le nostre mani; e abbiamo anche veduto le incisioni su di essi, il tutto avente l'apparenza di opera antica e di fattura curiosa. E di questo rendiamo testimonianza con parole di sobrietà, che il detto Smith ce le ha mostrate, poiché abbiamo veduto e soppesato, e sappiamo con certezza che il detto Smith possiede le tavole di cui abbiamo parlato. E diamo i nostri nomi al mondo, per testimoniare al mondo ciò che abbiamo veduto. E non mentiamo, essendone Dio testimone.",
            dyn: "Sia reso noto a tutte le nazioni, famiglie, lingue e popoli a cui giungerà quest'opera che Joseph Smith junior, il traduttore di questo libro, ci ha mostrato le tavole di cui si è parlato, che hanno l'aspetto dell'oro. Abbiamo tenuto e sfogliato con le nostre stesse mani tutte le lamine che il suddetto Smith ha tradotto, e abbiamo anche visto i caratteri incisi su di esse; tutto mostra l'aspetto di un manufatto antico e di una lavorazione squisita e ingegnosa. Dichiariamo con piena serietà e lucidità che il suddetto Smith ce le ha mostrate, poiché le abbiamo viste e ne abbiamo sentito il peso tra le mani, e sappiamo con assoluta certezza che egli possiede le tavole di cui abbiamo parlato. Offriamo i nostri nomi al mondo per testimoniare davanti a tutti ciò che abbiamo veduto. E non mentiamo; Dio stesso ne è testimone."
          },
          de: {
            lit: "Es sei kundgetan allen Nationen, Geschlechtern, Zungen und Völkern, zu denen dieses Werk gelangen wird: Dass Joseph Smith, der Jüngere, der Übersetzer dieses Werkes, uns die Platten gezeigt hat, von denen gesprochen worden ist, welche das Aussehen von Gold haben; und so viele der Blätter, wie der besagte Smith übersetzt hat, haben wir mit unseren Händen betastet; und wir sahen auch die Gravierungen darauf, was alles das Aussehen eines alten Werkes und kunstvoller Arbeit hat. Und dies bezeugen wir mit Worten der Nüchternheit, dass der besagte Smith sie uns gezeigt hat, denn wir haben gesehen und gewogen und wissen mit Gewissheit, dass der besagte Smith die Platten hat, von denen wir gesprochen haben. Und wir geben unsere Namen der Welt, um der Welt das zu bezeugen, was wir gesehen haben. Und wir lügen nicht, wobei Gott dessen Zeuge ist.",
            dyn: "Allen Nationen, Stämmen, Sprachen und Völkern, zu denen dieses Werk gelangt, sei bekannt gegeben: Joseph Smith der Jüngere, der Übersetzer dieses Buches, hat uns die zuvor erwähnten Platten gezeigt, die wie Gold aussehen. Alle Blätter, die der genannte Smith übersetzt hat, haben wir mit unseren eigenen Händen berührt und gehalten; außerdem sahen wir die darauf eingravierten Schriftzeichen — alles macht den Eindruck eines alten Werkes von außergewöhnlich kunstfertiger Handwerkskunst. Wir bezeugen mit besonnenen und ernsten Worten, dass der genannte Smith sie uns gezeigt hat, denn wir haben sie gesehen und ihr Gewicht in den Händen gespürt und wissen mit voller Gewissheit, dass er die Platten besitzt, von denen wir gesprochen haben. Wir geben der Welt unsere Namen bekannt, um vor der ganzen Welt zu bezeugen, was wir gesehen haben. Und wir lügen nicht — Gott selbst ist Zeuge dafür."
          }
        }
      },
      {
        v: 3,
        en: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, JUN.\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, SEN.\nHYRUM SMITH\nSAMUEL H. SMITH",
        translations: {
          es: { lit: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, HIJO\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, PADRE\nHYRUM SMITH\nSAMUEL H. SMITH", dyn: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, HIJO\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, PADRE\nHYRUM SMITH\nSAMUEL H. SMITH" },
          pt: { lit: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER JÚNIOR\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH SÊNIOR\nHYRUM SMITH\nSAMUEL H. SMITH", dyn: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER JÚNIOR\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH SÊNIOR\nHYRUM SMITH\nSAMUEL H. SMITH" },
          fr: { lit: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, FILS\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, PÈRE\nHYRUM SMITH\nSAMUEL H. SMITH", dyn: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, FILS\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, PÈRE\nHYRUM SMITH\nSAMUEL H. SMITH" },
          it: { lit: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, JUNIOR\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, SENIOR\nHYRUM SMITH\nSAMUEL H. SMITH", dyn: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, JUNIOR\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, SENIOR\nHYRUM SMITH\nSAMUEL H. SMITH" },
          de: { lit: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, DER JÜNGERE\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, DER ÄLTERE\nHYRUM SMITH\nSAMUEL H. SMITH", dyn: "CHRISTIAN WHITMER\nJACOB WHITMER\nPETER WHITMER, DER JÜNGERE\nJOHN WHITMER\nHIRAM PAGE\nJOSEPH SMITH, DER ÄLTERE\nHYRUM SMITH\nSAMUEL H. SMITH" }
        }
      }
    ]
  },

  // --- 1 NEFI PREFACIO (CHAPTER 0) ---
  {
    book_id: "1nephi",
    chapter: 0,
    titles: {
      en: "The First Book of Nephi — His Reign and Ministry",
      es: "El Primer Libro de Nefi — Prefacio",
      pt: "O Primeiro Livro de Néfi — Prefácio",
      fr: "Le Premier Livre de Néphi — Préface",
      it: "Il Primo Libro di Nefi — Prefazione",
      de: "Das Erste Buch Nephi — Vorwort"
    },
    verses: [
      {
        v: 1,
        en: "THE FIRST BOOK OF NEPHI\nHIS REIGN AND MINISTRY (1 Nephi)",
        translations: {
          es: {
            lit: "EL PRIMER LIBRO DE NEFI\nSU REINADO Y MINISTERIO (1 Nefi)",
            dyn: "PRIMER LIBRO DE NEFI\nSU GOBIERNO Y MINISTERIO ESPIRITUAL (1 Nefi)",
            note: "Encabezado original de las planchas menores de Nefi."
          },
          pt: { lit: "O PRIMEIRO LIVRO DE NÉFI\nSEU REINADO E MINISTÉRIO (1 Néfi)", dyn: "PRIMEIRO LIVRO DE NÉFI\nSEU GOVERNO E MINISTÉRIO ESPIRITUAL (1 Néfi)" },
          fr: { lit: "LE PREMIER LIVRE DE NÉPHI\nSON RÈGNE ET SON MINISTÈRE (1 Néphi)", dyn: "PREMIER LIVRE DE NÉPHI\nSON RÈGNE ET SON MINISTÈRE SPIRITUEL (1 Néphi)" },
          it: { lit: "IL PRIMO LIBRO DI NEFI\nIL SUO REGNO E MINISTERO (1 Nefi)", dyn: "PRIMO LIBRO DI NEFI\nIL SUO GOVERNO E MINISTERO SPIRITUALE (1 Nefi)" },
          de: { lit: "DAS ERSTE BUCH NEPHI\nSEINE HERRSCHAFT UND SEIN DIENST (1 Nephi)", dyn: "DAS ERSTE BUCH NEPHI\nSEINE REGIERUNGSZEIT UND SEIN GEISTLICHES WIRKEN (1 Nephi)" }
        }
      },
      {
        v: 2,
        en: "An account of Lehi and his wife Sariah and his four sons, being called, (beginning at the eldest) Laman, Lemuel, Sam, and Nephi. The Lord warns Lehi to depart out of the land of Jerusalem, because he prophesieth unto the people concerning their iniquity and they seek to destroy his life. He taketh three days’ journey into the wilderness with his family. Nephi taketh his brethren and returneth to the land of Jerusalem after the record of the Jews. The account of their sufferings. They take the daughters of Ishmael to wife. They take their families and depart into the wilderness. Their sufferings and afflictions in the wilderness. The course of their travels. They come to the large waters. Nephi’s brethren rebel against him. He confoundeth them, and buildeth a ship. They call the name of the place Bountiful. They cross the large waters into the promised land, and so forth. This is according to the account of Nephi; or in other words, I, Nephi, wrote this record.",
        refs: ["1nephi-2:2", "1nephi-2:6", "1nephi-2:20"],
        translations: {
          es: {
            lit: "Un relato de Lehi y su esposa Saríah, y sus cuatro hijos, llamados (comenzando por el mayor) Lamán, Lemuel, Sam y Nefi. El Señor advierte a Lehi que salga de la tierra de Jerusalén, porque profetiza al pueblo acerca de su iniquidad y procuran quitarle la vida. Emprende un viaje de tres días por el desierto con su familia. Nefi toma a sus hermanos y regresa a la tierra de Jerusalén en busca de los anales de los judíos. El relato de sus padecimientos. Toman por esposas a las hijas de Ismael. Toman a sus familias y parten hacia el desierto. Sus padecimientos y aflicciones en el desierto. El rumbo de sus viajes. Llegan a las grandes aguas. Los hermanos de Nefi se rebelan contra él. Él los confunde y construye un barco. Llaman al lugar Abundancia. Cruzan las grandes aguas hacia la tierra prometida, etcétera. Esto es según el relato de Nefi; o en otras palabras, yo, Nefi, escribí esta historia.",
            dyn: "Historia de Lehi, su esposa Saríah y sus cuatro hijos, llamados de mayor a menor Lamán, Lemuel, Sam y Nefi. El Señor le advierte a Lehi que abandone la región de Jerusalén, porque el pueblo busca matarlo tras sus profecías sobre la maldad de la ciudad. Lehi emprende con su familia un viaje de tres días hacia el desierto. Luego Nefi regresa con sus hermanos a Jerusalén para conseguir las escrituras y registros de los judíos; se narran los sufrimientos que pasaron. Se casan con las hijas de Ismael y parten con sus familias hacia el desierto, donde enfrentan grandes pruebas y penalidades. Se describe la ruta de su travesía hasta llegar al inmenso océano. Allí los hermanos de Nefi se rebelan contra él, pero él los deja sin argumentos y construye un barco. Llaman a aquel lugar Abundancia, cruzan las grandes aguas hasta llegar a la tierra prometida, y continúan otros sucesos. Este es el relato de Nefi; dicho de otro modo, yo, Nefi, escribí este registro.",
            note: "Sumario original grabado por el propio Nefi antes del capítulo 1, en estilo telegráfico con presente histórico ('prophesieth', 'taketh', 'returneth')."
          },
          pt: {
            lit: "Um relato de Leí e sua esposa Saria, e seus quatro filhos, chamados (começando pelo mais velho) Lamã, Lemuel, Sam e Néfi. O Senhor adverte Leí a partir da terra de Jerusalém, porque ele profetiza ao povo acerca de sua iniquidade e procuram tirar-lhe a vida. Ele empreende uma jornada de três dias pelo deserto com sua família. Néfi toma seus irmãos e retorna à terra de Jerusalém em busca do registro dos judeus. O relato de seus sofrimentos. Tomam as filhas de Ismael por esposas. Tomam suas famílias e partem para o deserto. Seus sofrimentos e aflições no deserto. O curso de suas viagens. Chegam às grandes águas. Os irmãos de Néfi rebelam-se contra ele. Ele os confunde e constrói um navio. Chamam o lugar de Abundância. Atravessam as grandes águas para a terra prometida, e assim por diante. Isto é segundo o relato de Néfi; ou, em outras palavras, eu, Néfi, escrevi este registro.",
            dyn: "História de Leí, sua esposa Saria e seus quatro filhos, chamados —do mais velho ao mais novo— Lamã, Lemuel, Sam e Néfi. O Senhor avisa Leí para deixar a região de Jerusalém, pois o povo tenta matá-lo depois que ele profetiza sobre a maldade da cidade. Com sua família, ele viaja três dias deserto adentro. Depois, Néfi volta com seus irmãos a Jerusalém para buscar os registros sagrados dos judeus; relata-se tudo o que sofreram. Eles se casam com as filhas de Ismael e seguem com suas famílias pelo deserto, enfrentando muitas provações e dificuldades. Descreve-se o trajeto da viagem até chegarem ao grande oceano. Lá, os irmãos de Néfi se revoltam contra ele, mas ele os deixa sem palavras e constrói um navio. Dão ao lugar o nome de Abundância, atravessam as grandes águas até a terra prometida e vivem outros acontecimentos. Este é o relato de Néfi; em outras palavras, eu, Néfi, escrevi este registro."
          },
          fr: {
            lit: "Récit de Léhi et de sa femme Sariah, et de ses quatre fils, appelés (en commençant par l'aîné) Laman, Lémuel, Sam et Néphi. Le Seigneur avertit Léhi de quitter le pays de Jérusalem, parce qu'il prophétise au peuple au sujet de son iniquité et qu'on cherche à lui ôter la vie. Il entreprend un voyage de trois jours dans le désert avec sa famille. Néphi prend ses frères et retourne au pays de Jérusalem chercher les annales des Juifs. Récit de leurs souffrances. Ils prennent pour femmes les filles d'Ismaël. Ils prennent leurs familles et partent dans le désert. Leurs souffrances et leurs afflictions dans le désert. Le cours de leurs voyages. Ils arrivent aux grandes eaux. Les frères de Néphi se rebellent contre lui. Il les confond et construit un navire. Ils donnent à l'endroit le nom d'Abondance. Ils traversent les grandes eaux vers la terre promise, et ainsi de suite. Ceci est selon le récit de Néphi ; ou en d'autres termes, moi, Néphi, j'ai écrit ces annales.",
            dyn: "Histoire de Léhi, de sa femme Sariah et de leurs quatre fils, nommés par ordre d'âge Laman, Lémuel, Sam et Néphi. Le Seigneur avertit Léhi de quitter la région de Jérusalem, car la population cherche à le tuer après qu'il a prophétisé sur sa méchanceté. Il part avec sa famille pour trois jours de marche dans le désert. Ensuite, Néphi retourne à Jérusalem avec ses frères afin de récupérer les écrits des Juifs ; le récit rapporte leurs épreuves. Ils épousent les filles d'Ismaël, emmènent leurs familles dans le désert et y endurent de grandes souffrances. L'itinéraire de leur voyage est retracé jusqu'à leur arrivée devant l'immense océan. Là, les frères de Néphi se révoltent contre lui, mais il les réduit au silence et bâtit un navire. Ils nomment ce lieu Abondance, traversent les grandes eaux jusqu'à la terre promise, et d'autres événements s'ensuivent. Tel est le récit de Néphi ; autrement dit, c'est moi, Néphi, qui ai rédigé ces annales."
          },
          it: {
            lit: "Storia di Lehi e di sua moglie Saria e dei suoi quattro figli, chiamati (cominciando dal maggiore) Laman, Lemuele, Sam e Nefi. Il Signore avverte Lehi di partire dal paese di Gerusalemme, perché egli profetizza al popolo riguardo alla sua iniquità ed essi cercano di togliergli la vita. Egli intraprende un viaggio di tre giorni nel deserto con la sua famiglia. Nefi prende i suoi fratelli e ritorna nel paese di Gerusalemme a prendere gli annali dei Giudei. Il racconto delle loro sofferenze. Prendono in moglie le figlie di Ismaele. Prendono le loro famiglie e partono nel deserto. Le loro sofferenze e afflizioni nel deserto. Il percorso dei loro viaggi. Giungono alle grandi acque. I fratelli di Nefi si ribellano contro di lui. Egli li confonde e costruisce una nave. Chiamano quel luogo Abbondanza. Attraversano le grandi acque verso la terra promessa, e così via. Questo è secondo il racconto di Nefi; o in altre parole, io, Nefi, scrissi questa storia.",
            dyn: "Racconto di Lehi, di sua moglie Saria e dei loro quattro figli, chiamati dal più grande al più piccolo Laman, Lemuele, Sam e Nefi. Il Signore avvisa Lehi di lasciare la terra di Gerusalemme, poiché la gente cerca di ucciderlo dopo le sue profezie sulla loro malvagità. Con la sua famiglia compie un cammino di tre giorni nel deserto. Poi Nefi torna con i fratelli a Gerusalemme per recuperare le scritture dei Giudei; si narrano le loro sofferenze. Sposano le figlie di Ismaele e ripartono con le famiglie nel deserto, affrontando dure prove e afflizioni. Viene descritto l'itinerario del viaggio fino all'arrivo davanti al grande oceano. Lì i fratelli di Nefi si ribellano contro di lui, ma egli li mette a tacere e costruisce una nave. Chiamano quel posto Abbondanza, attraversano le grandi acque fino alla terra promessa e seguono altri fatti. Questo è il resoconto di Nefi; in altre parole, sono stato io, Nefi, a scrivere questa cronaca."
          },
          de: {
            lit: "Ein Bericht über Lehi und seine Frau Saria und seine vier Söhne, die (angefangen beim Ältesten) Laman, Lemuel, Sam und Nephi heißen. Der Herr warnt Lehi, aus dem Land Jerusalem wegzuziehen, weil er dem Volk über dessen Übeltaten prophezeit und man ihm nach dem Leben trachtet. Er unternimmt mit seiner Familie eine Reise von drei Tagen in die Wildnis. Nephi nimmt seine Brüder und kehrt in das Land Jerusalem zurück, um die Aufzeichnungen der Juden zu holen. Der Bericht über ihre Leiden. Sie nehmen die Töchter Ismaels zu Frauen. Sie nehmen ihre Familien und ziehen in die Wildnis. Ihre Leiden und Bedrängnisse in der Wildnis. Der Verlauf ihrer Reisen. Sie gelangen an die großen Wasser. Nephis Brüder lehnen sich gegen ihn auf. Er bringt sie zum Schweigen und baut ein Schiff. Sie nennen den Ort Überfluss. Sie überqueren die großen Wasser in das verheißene Land und so weiter. Dies ist gemäß dem Bericht Nephis; oder mit anderen Worten: Ich, Nephi, habe diesen Bericht geschrieben.",
            dyn: "Bericht über Lehi, seine Frau Saria und ihre vier Söhne, die —vom Ältesten zum Jüngsten— Laman, Lemuel, Sam und Nephi heißen. Der Herr warnt Lehi, das Gebiet von Jerusalem zu verlassen, weil die Bewohner ihn töten wollen, nachdem er ihnen wegen ihrer Bosheit prophezeit hat. Mit seiner Familie zieht er drei Tagesreisen weit in die Wüste. Danach kehrt Nephi mit seinen Brüdern nach Jerusalem zurück, um die heiligen Schriften der Juden zu beschaffen; es wird von ihren schweren Leiden berichtet. Sie heiraten die Töchter Ismaels und ziehen mit ihren Familien weiter durch die Wüste, wo sie große Not und Mühsal erdulden. Der Weg ihrer Wanderung wird beschrieben, bis sie das weite Meer erreichen. Dort begehren Nephis Brüder gegen ihn auf, doch er widerlegt sie und baut ein Schiff. Sie geben dem Ort den Namen Überfluss, überqueren das weite Meer bis in das verheißene Land, und weitere Ereignisse folgen. Dies entspricht der Darstellung Nephis; anders gesagt: Ich, Nephi, habe diese Aufzeichnung verfasst."
          }
        }
      }
    ]
  },

  // --- 1 NEFI CAPÍTULO 1 ---
  {
    book_id: "1nephi",
    chapter: 1,
    titles: {
      en: "Nephi begins the record of his people; Lehi's vision of the pillar of fire and the book of prophecy",
      es: "Nefi comienza el relato de su pueblo; la visión de Lehi de la columna de fuego y el libro profético",
      pt: "Néfi inicia o registro de seu povo; a visão de Leí da coluna de fogo e do livro profético",
      fr: "Néphi commence les annales de son peuple ; la vision de Léhi de la colonne de feu et du livre prophétique",
      it: "Nefi inizia la storia del suo popolo; la visione di Lehi della colonna di fuoco e del libro profetico",
      de: "Nephi beginnt den Bericht seines Volkes; Lehis Vision der Feuersäule und des prophetischen Buches"
    },
    verses: [
      {
        v: 1,
        en: "I, Nephi, having been born of goodly parents, therefore I was taught somewhat in all the learning of my father; and having seen many afflictions in the course of my days, nevertheless, having been highly favored of the Lord in all my days; yea, having had a great knowledge of the goodness and the mysteries of God, therefore I make a record of my proceedings in my days.",
        refs: ["1nephi-1:20", "1nephi-2:16"],
        inlineRefs: [
          {
            en: "mysteries of God",
            es: { lit: "misterios de Dios", dyn: "misterios de Dios" },
            pt: { lit: "mistérios de Deus", dyn: "mistérios de Deus" },
            fr: { lit: "mystères de Dieu", dyn: "mystères de Dieu" },
            it: { lit: "misteri di Dio", dyn: "misteri di Dio" },
            de: { lit: "Geheimnisse Gottes", dyn: "Geheimnisse Gottes" },
            refs: ["1nephi-2:16"]
          },
          {
            en: "highly favored of the Lord",
            es: { lit: "altamente favorecido del Señor", dyn: "conté con el favor especial del Señor" },
            pt: { lit: "altamente favorecido pelo Senhor", dyn: "altamente abençoado pelo Senhor" },
            fr: { lit: "hautement favorisé du Seigneur", dyn: "bénéficié de la faveur particulière du Seigneur" },
            it: { lit: "altamente favorito dal Signore", dyn: "profondamente favorito dal Signore" },
            de: { lit: "vom Herrn hoch begünstigt", dyn: "vom Herrn reich gesegnet" },
            refs: ["1nephi-1:20", "1nephi-2:19"]
          }
        ],
        translations: {
          es: {
            lit: "Yo, Nefi, habiendo nacido de buenos padres, fui por tanto instruido algo en toda la ciencia de mi padre; y habiendo visto muchas aflicciones en el curso de mis días, sin embargo, habiendo sido altamente favorecido del Señor en todos mis días; sí, habiendo tenido un gran conocimiento de la bondad y los misterios de Dios, por tanto hago un relato de mis hechos en mis días.",
            dyn: "Yo, Nefi, nací de padres buenos y ejemplares, por lo que recibí instrucción en toda la sabiduría y cultura de mi padre. Aunque sufrí muchas pruebas a lo largo de mi vida, siempre conté con el favor especial del Señor y llegué a conocer profundamente la bondad y los misterios de Dios; por eso escribo este relato de lo que viví en mi tiempo.",
            note: "El adjetivo arcaico 'goodly' ('buenos / nobles / ejemplares') y la construcción participial encadenada imitan el estilo solemne de apertura de anales antiguos."
          },
          pt: {
            lit: "Eu, Néfi, tendo nascido de bons pais, fui, portanto, instruído em alguma medida em toda a ciência de meu pai; e tendo visto muitas aflições no decorrer de meus dias, contudo, tendo sido altamente favorecido pelo Senhor em todos os meus dias; sim, tendo tido um grande conhecimento da bondade e dos mistérios de Deus, portanto faço um registro de meus feitos em meus dias.",
            dyn: "Eu, Néfi, nasci de pais bons e exemplares, e por isso recebi instrução em toda a sabedoria e cultura de meu pai. Embora tenha enfrentado muitas provações ao longo da vida, sempre fui altamente abençoado pelo Senhor e alcancei profundo conhecimento da bondade e dos mistérios de Deus; por isso registro os acontecimentos dos meus dias."
          },
          fr: {
            lit: "Moi, Néphi, étant né de bons parents, j'ai donc été instruit quelque peu dans toute la science de mon père ; et ayant vu beaucoup d'afflictions au cours de mes jours, néanmoins, ayant été hautement favorisé du Seigneur durant tous mes jours ; oui, ayant eu une grande connaissance de la bonté et des mystères de Dieu, c'est pourquoi je fais le récit de mes actes durant mes jours.",
            dyn: "Moi, Néphi, je suis né de parents bons et exemplaires, et j'ai ainsi reçu une formation dans tout le savoir de mon père. Bien que j'aie traversé de nombreuses épreuves au fil de ma vie, j'ai toujours bénéficié de la faveur particulière du Seigneur et acquis une profonde connaissance de la bonté et des mystères de Dieu ; c'est pourquoi je rédige le récit de ce que j'ai vécu."
          },
          it: {
            lit: "Io, Nefi, essendo nato da buoni genitori, fui pertanto istruito alquanto in tutta la scienza di mio padre; e avendo veduto molte afflizioni nel corso dei miei giorni, nondimeno, essendo stato altamente favorito dal Signore in tutti i miei giorni; sì, avendo avuto una grande conoscenza della bontà e dei misteri di Dio, pertanto faccio un resoconto dei miei atti nei miei giorni.",
            dyn: "Io, Nefi, sono nato da genitori buoni ed esemplari, e per questo sono stato istruito in tutta la sapienza e la cultura di mio padre. Pur avendo affrontato molte afflizioni nel corso della mia vita, sono sempre stato profondamente favorito dal Signore e ho acquisito una grande conoscenza della bontà e dei misteri di Dio; perciò scrivo la cronaca delle mie vicende."
          },
          de: {
            lit: "Ich, Nephi, da ich von guten Eltern geboren wurde, wurde darum einigermaßen in aller Gelehrsamkeit meines Vaters unterwiesen; und da ich viele Bedrängnisse im Laufe meiner Tage gesehen habe, dennoch aber vom Herrn hoch begünstigt wurde in allen meinen Tagen; ja, da ich eine große Erkenntnis der Güte und der Geheimnisse Gottes hatte, darum mache ich einen Bericht über meine Begebenheiten in meinen Tagen.",
            dyn: "Ich, Nephi, wurde als Kind rechtschaffener Eltern geboren und deshalb in der gesamten Bildung und Weisheit meines Vaters unterrichtet. Obwohl ich im Laufe meines Lebens viele Nöte erlebte, wurde ich doch all meine Tage vom Herrn reich gesegnet und erlangte tiefe Einsicht in die Güte und die Geheimnisse Gottes; darum verfasse ich diesen Bericht über mein Leben."
          }
        }
      },
      {
        v: 2,
        en: "Yea, I make a record in the language of my father, which consists of the learning of the Jews and the language of the Egyptians.",
        refs: ["titlepage-1:1", "1nephi-1:17"],
        translations: {
          es: {
            lit: "Sí, hago un relato en el lenguaje de mi padre, que consiste en la ciencia de los judíos y el idioma de los egipcios.",
            dyn: "En efecto, escribo este registro en el sistema de escritura de mi padre, que combina la cultura de los judíos con el idioma de los egipcios."
          },
          pt: {
            lit: "Sim, faço um registro na língua de meu pai, que consiste na ciência dos judeus e no idioma dos egípcios.",
            dyn: "Sim, escrevo este registro no sistema de escrita de meu pai, que reúne a cultura dos judeus e o idioma dos egípcios."
          },
          fr: {
            lit: "Oui, je fais un récit dans la langue de mon père, qui consiste en la science des Juifs et la langue des Égyptiens.",
            dyn: "Oui, j'écris ces annales dans le système d'écriture de mon père, qui associe le savoir des Juifs à la langue des Égyptiens."
          },
          it: {
            lit: "Sì, faccio un resoconto nella lingua di mio padre, che consiste nella scienza dei Giudei e nella lingua degli Egiziani.",
            dyn: "Sì, scrivo questo resoconto nel sistema di scrittura di mio padre, che unisce la cultura dei Giudei alla lingua degli Egiziani."
          },
          de: {
            lit: "Ja, ich mache einen Bericht in der Sprache meines Vaters, die aus der Gelehrsamkeit der Juden und der Sprache der Ägypter besteht.",
            dyn: "Ja, ich verfasse diese Aufzeichnung in der Schrift meines Vaters, die das Wissen der Juden mit der Sprache der Ägypter verbindet."
          }
        }
      },
      {
        v: 3,
        en: "And I know that the record which I make is true; and I make it with mine own hand; and I make it according to my knowledge.",
        translations: {
          es: {
            lit: "Y sé que el relato que hago es verdadero; y lo hago con mi propia mano; y lo hago según mi conocimiento.",
            dyn: "Y sé con certeza que lo que escribo es verdadero; lo grabo con mi propia mano y de acuerdo con mi propio conocimiento."
          },
          pt: {
            lit: "E sei que o registro que faço é verdadeiro; e faço-o com minha própria mão; e faço-o segundo o meu conhecimento.",
            dyn: "E sei com certeza que o registro que escrevo é verdadeiro; gravo-o com minhas próprias mãos e de acordo com o meu conhecimento."
          },
          fr: {
            lit: "Et je sais que le récit que je fais est vrai ; et je le fais de ma propre main ; et je le fais selon ma connaissance.",
            dyn: "Et je sais avec certitude que le récit que je rédige est vrai ; je l'écris de ma propre main et selon ma connaissance."
          },
          it: {
            lit: "E so che il resoconto che faccio è vero; e lo faccio di mia propria mano; e lo faccio secondo la mia conoscenza.",
            dyn: "E so per certo che la cronaca che scrivo è vera; la incido di mia propria mano e secondo la mia conoscenza."
          },
          de: {
            lit: "Und ich weiß, dass der Bericht, den ich mache, wahr ist; und ich mache ihn mit meiner eigenen Hand; und ich mache ihn gemäß meiner Erkenntnis.",
            dyn: "Und ich weiß gewiss, dass der Bericht, den ich verfasse, wahr ist; ich schreibe ihn eigenhändig und nach meinem eigenen Wissen."
          }
        }
      },
      {
        v: 4,
        en: "For it came to pass in the commencement of the first year of the reign of Zedekiah, king of Judah, (my father, Lehi, having dwelt at Jerusalem in all his days); and in that same year there came many prophets, prophesying unto the people that they must repent, or the great city Jerusalem must be destroyed.",
        refs: ["1nephi-1:13", "1nephi-2:13"],
        translations: {
          es: {
            lit: "Porque aconteció que al comienzo del primer año del reinado de Sedequías, rey de Judá (habiendo morado mi padre Lehi en Jerusalén todos sus días), en ese mismo año vinieron muchos profetas, profetizando al pueblo que debía arrepentirse, o la gran ciudad de Jerusalén debía ser destruida.",
            dyn: "Sucedió que al iniciar el primer año del reinado de Sedequías, rey de Judá —cuando mi padre, Lehi, había vivido en Jerusalén toda su vida—, llegaron muchos profetas a la ciudad advirtiendo a la gente que debía arrepentirse o, de lo contrario, la gran Jerusalén sería destruida.",
            note: "Referencia histórica precisa: el primer año de Sedequías corresponde aproximadamente al 597 a. C."
          },
          pt: {
            lit: "Pois aconteceu que no começo do primeiro ano do reinado de Zedequias, rei de Judá (tendo meu pai, Leí, habitado em Jerusalém todos os seus dias), nesse mesmo ano vieram muitos profetas, profetizando ao povo que devia arrepender-se, ou a grande cidade de Jerusalém seria destruída.",
            dyn: "Aconteceu que no início do primeiro ano do reinado de Zedequias, rei de Judá —tendo meu pai, Leí, morado em Jerusalém durante toda a sua vida—, vieram muitos profetas anunciando ao povo que precisava se arrepender, ou a grande cidade de Jerusalém seria destruída."
          },
          fr: {
            lit: "Car il arriva qu'au commencement de la première année du règne de Sédécias, roi de Juda (mon père, Léhi, ayant demeuré à Jérusalem durant tous ses jours), en cette même année vinrent beaucoup de prophètes, prophétisant au peuple qu'il devait se repentir, ou que la grande ville de Jérusalem serait détruite.",
            dyn: "Il arriva en effet qu'au début de la première année du règne de Sédécias, roi de Juda — alors que mon père, Léhi, avait habité Jérusalem toute sa vie —, de nombreux prophètes vinrent avertir le peuple qu'il devait se repentir, faute de quoi la grande ville de Jérusalem serait détruite."
          },
          it: {
            lit: "Poiché avvenne che al principio del primo anno del regno di Sedechia, re di Giuda (avendo mio padre, Lehi, dimorato a Gerusalemme per tutti i suoi giorni), in quello stesso anno vennero molti profeti, profetizzando al popolo che doveva pentirsi, oppure la grande città di Gerusalemme doveva essere distrutta.",
            dyn: "Accadde infatti che all'inizio del primo anno del regno di Sedechia, re di Giuda — quando mio padre, Lehi, aveva vissuto a Gerusalemme per tutta la vita —, giunsero molti profeti ad avvertire il popolo che doveva pentirsi, altrimenti la grande città di Gerusalemme sarebbe stata distrutta."
          },
          de: {
            lit: "Denn es begab sich im Anfang des ersten Jahres der Regierung Zedekias, des Königs von Juda (wobei mein Vater Lehi all seine Tage in Jerusalem gewohnt hatte), dass in demselben Jahr viele Propheten kamen und dem Volk prophezeiten, es müsse umkehren, sonst müsse die große Stadt Jerusalem zerstört werden.",
            dyn: "Es geschah nämlich zu Beginn des ersten Regierungsjahres Zedekias, des Königs von Juda — mein Vater Lehi hatte sein ganzes Leben lang in Jerusalem gewohnt —, dass im selben Jahr viele Propheten auftraten und dem Volk verkündeten, es müsse umkehren, sonst werde die große Stadt Jerusalem zerstört werden."
          }
        }
      },
      {
        v: 5,
        en: "Wherefore it came to pass that my father, Lehi, as he went forth prayed unto the Lord, yea, even with all his heart, in behalf of his people.",
        translations: {
          es: {
            lit: "Por tanto aconteció que mi padre Lehi, mientras salía, oró al Señor, sí, con todo su corazón, a favor de su pueblo.",
            dyn: "Por ese motivo, mientras mi padre Lehi iba de camino, oró al Señor con toda el alma intercediendo por su pueblo."
          },
          pt: {
            lit: "Portanto aconteceu que meu pai, Leí, enquanto seguia adiante, orou ao Senhor, sim, de todo o seu coração, em favor de seu povo.",
            dyn: "Por isso, enquanto meu pai, Leí, seguia seu caminho, orou ao Senhor de todo o coração em favor de seu povo."
          },
          fr: {
            lit: "C'est pourquoi il arriva que mon père, Léhi, tandis qu'il s'en allait, pria le Seigneur, oui, de tout son cœur, en faveur de son peuple.",
            dyn: "C'est pourquoi mon père, Léhi, tout en marchant, pria le Seigneur de tout son cœur en faveur de son peuple."
          },
          it: {
            lit: "Pertanto avvenne che mio padre, Lehi, mentre andava avanti, pregò il Signore, sì, con tutto il suo cuore, a favore del suo popolo.",
            dyn: "Perciò mio padre, Lehi, mentre era in cammino, pregò il Signore con tutto il cuore in favore del suo popolo."
          },
          de: {
            lit: "Darum begab es sich, als mein Vater Lehi hinauszog, betete er zum Herrn, ja, von ganzem Herzen, für sein Volk.",
            dyn: "Darum betete mein Vater Lehi, während er unterwegs war, von ganzem Herzen zum Herrn für sein Volk."
          }
        }
      },
      {
        v: 6,
        en: "And it came to pass as he prayed unto the Lord, there came a pillar of fire and dwelt upon a rock before him; and he saw and heard much; and because of the things which he saw and heard he did quake and tremble exceedingly.",
        refs: ["1nephi-1:8"],
        translations: {
          es: {
            lit: "Y aconteció que mientras oraba al Señor, vino una columna de fuego y se posó sobre una roca delante de él; y vio y oyó mucho; y a causa de las cosas que vio y oyó, tembló y se estremeció en extremo.",
            dyn: "Mientras oraba al Señor, apareció una columna de fuego que descendió y se posó sobre una roca frente a él; allí vio y escuchó cosas extraordinarias, y por lo que presenció y oyó se estremeció y tembló profundamente."
          },
          pt: {
            lit: "E aconteceu que, enquanto orava ao Senhor, veio uma coluna de fogo e pousou sobre uma rocha diante dele; e ele viu e ouviu muito; e por causa das coisas que viu e ouviu, tremeu e estremeceu sobremaneira.",
            dyn: "Enquanto orava ao Senhor, surgiu uma coluna de fogo que pousou sobre uma rocha diante dele; ali viu e ouviu muitas coisas e, por tudo o que presenciou e ouviu, tremeu e estremeceu intensamente."
          },
          fr: {
            lit: "Et il arriva que tandis qu'il priait le Seigneur, une colonne de feu vint se poser sur un rocher devant lui ; et il vit et entendit beaucoup de choses ; et à cause des choses qu'il vit et entendit, il frémit et trembla extrêmement.",
            dyn: "Tandis qu'il priait le Seigneur, une colonne de feu apparut et se posa sur un rocher devant lui ; il vit et entendit alors de grandes choses, et ce spectacle le fit frémir et trembler de tout son être."
          },
          it: {
            lit: "E avvenne che mentre pregava il Signore, venne una colonna di fuoco e si posò su una roccia davanti a lui; ed egli vide e udì molto; e a motivo delle cose che vide e udì, tremò e rabbrividì grandemente.",
            dyn: "Mentre pregava il Signore, apparve una colonna di fuoco che si posò su una roccia davanti a lui; egli vide e udì molte cose e, per ciò che aveva visto e udito, tremò e fu scosso profondamente."
          },
          de: {
            lit: "Und es begab sich, als er zum Herrn betete, kam eine Feuersäule und ließ sich auf einem Felsen vor ihm nieder; und er sah und hörte viel; und wegen der Dinge, die er sah und hörte, bebte und zitterte er überaus.",
            dyn: "Während er zum Herrn betete, erschien eine Feuersäule und ließ sich vor ihm auf einem Felsen nieder; er sah und hörte dort vieles, und wegen der Dinge, die er erblickte und vernahm, bebte und zitterte er am ganzen Leib."
          }
        }
      },
      {
        v: 7,
        en: "And it came to pass that he returned to his own house at Jerusalem; and he cast himself upon his bed, being overcome with the Spirit and the things which he had seen.",
        translations: {
          es: {
            lit: "Y aconteció que regresó a su propia casa en Jerusalén; y se arrojó sobre su lecho, vencido por el Espíritu y las cosas que había visto.",
            dyn: "Luego regresó a su casa en Jerusalén y se dejó caer en su cama, agotado por la intensidad del Espíritu y de todo lo que había contemplado."
          },
          pt: {
            lit: "E aconteceu que retornou à sua própria casa em Jerusalém; e lançou-se sobre seu leito, vencido pelo Espírito e pelas coisas que havia visto.",
            dyn: "Depois voltou para sua casa em Jerusalém e lançou-se sobre a cama, dominado pelo Espírito e por tudo o que havia presenciado."
          },
          fr: {
            lit: "Et il arriva qu'il retourna dans sa propre maison à Jérusalem ; et il se jeta sur son lit, accablé par l'Esprit et par les choses qu'il avait vues.",
            dyn: "Il rentra ensuite chez lui à Jérusalem et se jeta sur son lit, submergé par l'Esprit et par tout ce qu'il venait de voir."
          },
          it: {
            lit: "E avvenne che ritornò nella propria casa a Gerusalemme; e si gettò sul suo letto, sopraffatto dallo Spirito e dalle cose che aveva veduto.",
            dyn: "Tornò poi a casa sua a Gerusalemme e si gettò sul letto, sopraffatto dallo Spirito e dalle cose che aveva visto."
          },
          de: {
            lit: "Und es begab sich, dass er in sein eigenes Haus in Jerusalem zurückkehrte; und er warf sich auf sein Bett, überwältigt vom Geist und den Dingen, die er gesehen hatte.",
            dyn: "Daraufhin kehrte er in sein Haus in Jerusalem zurück und warf sich auf sein Bett, überwältigt vom Geist und von dem, was er geschaut hatte."
          }
        }
      },
      {
        v: 8,
        en: "And being thus overcome with the Spirit, he was carried away in a vision, even that he saw the heavens open, and he thought he saw God sitting upon his throne, surrounded with numberless concourses of angels in the attitude of singing and praising their God.",
        refs: ["1nephi-1:14"],
        translations: {
          es: {
            lit: "Y estando así vencido por el Espíritu, fue arrebatado en una visión, de modo que vio abrirse los cielos, y le pareció ver a Dios sentado sobre su trono, rodeado de innumerables concursos de ángeles en actitud de cantar y alabar a su Dios.",
            dyn: "Estando así envuelto por el Espíritu, fue llevado en una visión: vio abrirse los cielos y contempló a Dios sentado en su trono, rodeado de incontables multitudes de ángeles que cantaban y alababan a su Dios."
          },
          pt: {
            lit: "E estando assim vencido pelo Espírito, foi arrebatado em uma visão, de modo que viu os céus se abrirem, e pareceu-lhe ver Deus sentado em seu trono, rodeado de incontáveis multidões de anjos em atitude de cantar e louvar a seu Deus.",
            dyn: "Assim dominado pelo Espírito, foi levado em visão: viu os céus se abrirem e contemplou Deus sentado em seu trono, cercado por incontáveis multidões de anjos que cantavam e louvavam ao seu Deus."
          },
          fr: {
            lit: "Et étant ainsi accablé par l'Esprit, il fut ravi en vision, au point qu'il vit les cieux s'ouvrir, et il crut voir Dieu assis sur son trône, entouré d'innombrables assemblées d'anges dans l'attitude de chanter et de louer leur Dieu.",
            dyn: "Ainsi saisi par l'Esprit, il fut transporté en vision : il vit les cieux s'ouvrir et crut voir Dieu assis sur son trône, entouré de foules innombrables d'anges qui chantaient et louaient leur Dieu."
          },
          it: {
            lit: "Ed essendo così sopraffatto dallo Spirito, fu rapito in visione, tanto che vide i cieli aprirsi, e gli parve di vedere Dio seduto sul suo trono, circondato da innumerevoli schiere di angeli in atteggiamento di cantare e lodare il loro Dio.",
            dyn: "Così sopraffatto dallo Spirito, fu rapito in visione: vide aprirsi i cieli e gli parve di vedere Dio seduto sul suo trono, circondato da schiere innumerevoli di angeli intenti a cantare e lodare il loro Dio."
          },
          de: {
            lit: "Und da er so vom Geist überwältigt war, wurde er in einer Vision entrückt, sodass er die Himmel offen sah, und er meinte, Gott auf seinem Thron sitzen zu sehen, umgeben von zahllosen Scharen von Engeln in der Haltung, ihren Gott zu besingen und zu preisen.",
            dyn: "So vom Geist ergriffen, wurde er in einer Vision entrückt: Er sah den Himmel offen und erblickte Gott auf seinem Thron, umgeben von unzähligen Engelsscharen, die sangen und ihren Gott priesen."
          }
        }
      },
      {
        v: 9,
        en: "And it came to pass that he saw One descending out of the midst of heaven, and he beheld that his luster was above that of the sun at noon-day.",
        refs: ["titlepage-1:3", "1nephi-1:19"],
        translations: {
          es: {
            lit: "Y aconteció que vio a Uno que descendía de en medio del cielo, y vio que su resplandor estaba por encima del del sol al mediodía.",
            dyn: "Entonces vio a Uno que descendía desde lo alto del cielo, cuyo brillo superaba el resplandor del sol al mediodía."
          },
          pt: {
            lit: "E aconteceu que viu Um que descia do meio do céu, e viu que seu resplendor estava acima do brilho do sol ao meio-dia.",
            dyn: "Então viu Um que descia do meio do céu, e percebeu que seu brilho era mais intenso que o do sol ao meio-dia."
          },
          fr: {
            lit: "Et il arriva qu'il vit Un qui descendait du milieu du ciel, et il vit que son éclat surpassait celui du soleil à midi.",
            dyn: "Il vit alors Quelqu'un descendre du milieu du ciel, dont l'éclat surpassait celui du soleil en plein midi."
          },
          it: {
            lit: "E avvenne che vide Uno che scendeva di mezzo al cielo, e vide che il suo splendore superava quello del sole a mezzogiorno.",
            dyn: "Vide poi Uno scendere dal mezzo del cielo, il cui fulgore superava lo splendore del sole a mezzogiorno."
          },
          de: {
            lit: "Und es begab sich, dass er Einen aus der Mitte des Himmels herabsteigen sah, und er erblickte, dass sein Glanz über dem der Sonne am Mittag lag.",
            dyn: "Da sah er Einen mitten aus dem Himmel herabsteigen, dessen Glanz heller strahlte als die Sonne zur Mittagszeit."
          }
        }
      },
      {
        v: 10,
        en: "And he also saw twelve others following him, and their brightness did exceed that of the stars in the firmament.",
        translations: {
          es: {
            lit: "Y también vio a otros doce que lo seguían, y su fulgor excedía al de las estrellas en el firmamento.",
            dyn: "También vio a otros doce que lo seguían, y su luminosidad brillaba más que las estrellas del firmamento."
          },
          pt: {
            lit: "E também viu outros doze que o seguiam, e o brilho deles excedia o das estrelas no firmamento.",
            dyn: "Viu também outros doze que o seguiam, e o fulgor deles superava o das estrelas no firmamento."
          },
          fr: {
            lit: "Et il vit aussi douze autres qui le suivaient, et leur clarté surpassait celle des étoiles au firmament.",
            dyn: "Il vit également douze autres personnes qui le suivaient, dont l'éclat dépassait celui des étoiles du firmament."
          },
          it: {
            lit: "E vide anche altri dodici che lo seguivano, e il loro fulgore superava quello delle stelle nel firmamento.",
            dyn: "Vide inoltre altri dodici che lo seguivano, la cui luce brillava più delle stelle nel firmamento."
          },
          de: {
            lit: "Und er sah auch zwölf andere, die ihm folgten, und ihr Glanz übertraf den der Sterne am Firmament.",
            dyn: "Außerdem sah er zwölf weitere Gestalten, die ihm folgten, deren Leuchten heller war als die Sterne am Firmament."
          }
        }
      },
      {
        v: 11,
        en: "And they came down and went forth upon the face of the earth; and the first came and stood before my father, and gave unto him a book, and bade him that he should read.",
        translations: {
          es: {
            lit: "Y descendieron y salieron sobre la faz de la tierra; y el primero vino y se puso delante de mi padre, y le dio un libro, y le mandó que leyese.",
            dyn: "Descendieron y caminaron sobre la tierra; el primero de ellos se acercó, se detuvo frente a mi padre, le entregó un libro y le indicó que lo leyera."
          },
          pt: {
            lit: "E desceram e foram sobre a face da terra; e o primeiro veio e pôs-se diante de meu pai, e deu-lhe um livro, e ordenou-lhe que lesse.",
            dyn: "Eles desceram e caminharam sobre a terra; o primeiro aproximou-se, parou diante de meu pai, entregou-lhe um livro e pediu-lhe que lesse."
          },
          fr: {
            lit: "Et ils descendirent et s'avancèrent sur la face de la terre ; et le premier vint se tenir devant mon père, lui donna un livre et lui ordonna de lire.",
            dyn: "Ils descendirent et parcoururent la terre ; le premier s'avança, se tint devant mon père, lui remit un livre et lui dit de lire."
          },
          it: {
            lit: "E scesero e andarono sulla faccia della terra; e il primo venne e si pose davanti a mio padre, e gli diede un libro, e gli comandò di leggere.",
            dyn: "Scesero e camminarono sulla terra; il primo si avvicinò, si fermò davanti a mio padre, gli porse un libro e gli disse di leggere."
          },
          de: {
            lit: "Und sie kamen herab und zogen hin auf das Angesicht der Erde; und der Erste kam und trat vor meinen Vater und gab ihm ein Buch und gebot ihm, dass er lesen solle.",
            dyn: "Sie stiegen herab und gingen auf der Erde umher; der Erste trat vor meinen Vater, überreichte ihm ein Buch und forderte ihn auf zu lesen."
          }
        }
      },
      {
        v: 12,
        en: "And it came to pass that as he read, he was filled with the Spirit of the Lord.",
        translations: {
          es: {
            lit: "Y aconteció que mientras leía, fue lleno del Espíritu del Señor.",
            dyn: "A medida que mi padre iba leyendo, quedó completamente lleno del Espíritu del Señor."
          },
          pt: {
            lit: "E aconteceu que, enquanto lia, ficou cheio do Espírito do Senhor.",
            dyn: "À medida que lia, ficou repleto do Espírito do Senhor."
          },
          fr: {
            lit: "Et il arriva que tandis qu'il lisait, il fut rempli de l'Esprit du Seigneur.",
            dyn: "Tandis qu'il lisait, il fut rempli de l'Esprit du Seigneur."
          },
          it: {
            lit: "E avvenne che mentre leggeva, fu riempito dello Spirito del Signore.",
            dyn: "Mentre leggeva, fu ricolmo dello Spirito del Signore."
          },
          de: {
            lit: "Und es begab sich, als er las, wurde er vom Geist des Herrn erfüllt.",
            dyn: "Während er las, wurde er vom Geist des Herrn erfüllt."
          }
        }
      },
      {
        v: 13,
        en: "And he read, saying: Wo, wo, unto Jerusalem, for I have seen thine abominations! Yea, and many things did my father read concerning Jerusalem—that it should be destroyed, and the inhabitants thereof; many should perish by the sword, and many should be carried away captive into Babylon.",
        refs: ["1nephi-1:4", "1nephi-2:13"],
        translations: {
          es: {
            lit: "Y leyó, diciendo: ¡Ay, ay de Jerusalén, porque he visto tus abominaciones! Sí, y muchas cosas leyó mi padre acerca de Jerusalén: que sería destruida, y sus habitantes; muchos perecerían a espada, y muchos serían llevados cautivos a Babilonia.",
            dyn: "Y leyó estas palabras: «¡Ay, ay de Jerusalén, porque he visto tus maldades!». Mi padre leyó muchas profecías sobre Jerusalén: que tanto la ciudad como sus habitantes serían destruidos, que muchos morirían a filo de espada y que muchos otros serían llevados prisioneros a Babilonia."
          },
          pt: {
            lit: "E leu, dizendo: Ai, ai de Jerusalém, pois vi as tuas abominações! Sim, e muitas coisas leu meu pai acerca de Jerusalém — que seria destruída, e seus habitantes; muitos pereceriam à espada, e muitos seriam levados cativos para Babilônia.",
            dyn: "E leu estas palavras: «Ai, ai de Jerusalém, pois vi as tuas abominações!». Meu pai leu muitas profecias sobre Jerusalém: que a cidade e seus moradores seriam destruídos, que muitos morreriam à espada e que muitos outros seriam levados prisioneiros para a Babilônia."
          },
          fr: {
            lit: "Et il lut, disant : Malheur, malheur à Jérusalem, car j'ai vu tes abominations ! Oui, et mon père lut beaucoup de choses concernant Jérusalem — qu'elle serait détruite, ainsi que ses habitants ; beaucoup périraient par l'épée, et beaucoup seraient emmenés captifs à Babylone.",
            dyn: "Et il lut ces paroles : « Malheur, malheur à Jérusalem, car j'ai vu tes abominations ! » Mon père lut bien d'autres prophéties sur Jérusalem : qu'elle serait détruite avec ses habitants, que beaucoup périraient par l'épée et que beaucoup d'autres seraient emmenés en captivité à Babylone."
          },
          it: {
            lit: "E lesse, dicendo: Guai, guai a Gerusalemme, poiché ho veduto le tue abominazioni! Sì, e molte cose lesse mio padre riguardo a Gerusalemme — che sarebbe stata distrutta, e i suoi abitanti; molti sarebbero periti di spada, e molti sarebbero stati condotti prigionieri a Babilonia.",
            dyn: "E lesse queste parole: «Guai, guai a Gerusalemme, perché ho visto le tue abominazioni!». Mio padre lesse molte profezie su Gerusalemme: che la città e i suoi abitanti sarebbero stati distrutti, che molti sarebbero morti di spada e che molti altri sarebbero stati deportati prigionieri a Babilonia."
          },
          de: {
            lit: "Und er las und sprach: Wehe, wehe Jerusalem, denn ich habe deine Gräuel gesehen! Ja, und vieles las mein Vater über Jerusalem — dass es zerstört werden würde samt seinen Bewohnern; viele würden durch das Schwert umkommen und viele würden nach Babylon in die Gefangenschaft weggeführt werden.",
            dyn: "Und er las die Worte: »Wehe, wehe über Jerusalem, denn ich habe deine Gräueltaten gesehen!« Vieles las mein Vater über Jerusalem: dass die Stadt mitsamt ihren Einwohnern zerstört werden würde, dass viele durch das Schwert umkommen und viele andere nach Babylon verschleppt werden würden."
          }
        }
      },
      {
        v: 14,
        en: "And it came to pass that when my father had read and seen many great and marvelous things, he did exclaim many things unto the Lord; such as: Great and marvelous are thy works, O Lord God Almighty! Thy throne is high in the heavens, and thy power, and goodness, and mercy are over all the inhabitants of the earth, and, because thou art merciful, thou wilt not suffer those who come unto thee that they shall perish!",
        refs: ["1nephi-1:8", "1nephi-1:20"],
        translations: {
          es: {
            lit: "Y aconteció que cuando mi padre hubo leído y visto muchas cosas grandes y maravillosas, exclamó muchas cosas al Señor, tales como: ¡Grandes y maravillosas son tus obras, oh Señor Dios Todopoderoso! Tu trono está alto en los cielos, y tu poder, y bondad, y misericordia están sobre todos los habitantes de la tierra; y porque eres misericordioso, no permitirás que perezcan los que vienen a ti.",
            dyn: "Cuando mi padre terminó de leer y contemplar tantas cosas grandiosas y admirables, prorrumpió en alabanzas al Señor diciendo: «¡Grandes y maravillosas son tus obras, oh Señor Dios Todopoderoso! Tu trono se alza en lo alto de los cielos, y tu poder, bondad y misericordia alcanzan a todos los habitantes de la tierra; y como eres compasivo, jamás permitirás que se pierdan quienes acuden a ti»."
          },
          pt: {
            lit: "E aconteceu que, quando meu pai leu e viu muitas coisas grandes e maravilhosas, exclamou muitas coisas ao Senhor, tais como: Grandes e maravilhosas são as tuas obras, ó Senhor Deus Todo-Poderoso! O teu trono está alto nos céus, e o teu poder, e bondade, e misericórdia estão sobre todos os habitantes da terra; e, porque és misericordioso, não permitirás que pereçam os que vêm a ti!",
            dyn: "Quando meu pai terminou de ler e contemplar tantas coisas grandiosas e admiráveis, exclamou em louvor ao Senhor: «Grandes e maravilhosas são as tuas obras, ó Senhor Deus Todo-Poderoso! O teu trono está no alto dos céus, e o teu poder, bondade e misericórdia estendem-se sobre todos os habitantes da terra; e, por seres misericordioso, jamais permitirás que pereçam aqueles que vêm a ti!»"
          },
          fr: {
            lit: "Et il arriva que lorsque mon père eut lu et vu beaucoup de choses grandes et merveilleuses, il s'exclama devant le Seigneur en disant beaucoup de choses, telles que : Grandes et merveilleuses sont tes œuvres, ô Seigneur Dieu Tout-Puissant ! Ton trône est élevé dans les cieux, et ta puissance, et ta bonté, et ta miséricorde s'étendent sur tous les habitants de la terre, et, parce que tu es miséricordieux, tu ne permettras pas que périssent ceux qui viennent à toi !",
            dyn: "Lorsque mon père eut lu et contemplé tant de choses grandes et merveilleuses, il s'écria devant le Seigneur : « Grandes et merveilleuses sont tes œuvres, ô Seigneur Dieu Tout-Puissant ! Ton trône s'élève au plus haut des cieux, et ta puissance, ta bonté et ta miséricorde embrassent tous les habitants de la terre ; et parce que tu es compatissant, tu ne laisseras jamais périr ceux qui viennent à toi ! »"
          },
          it: {
            lit: "E avvenne che quando mio padre ebbe letto e veduto molte cose grandi e meravigliose, esclamò molte cose al Signore, quali: Grandi e meravigliose sono le tue opere, o Signore Dio Onnipotente! Il tuo trono è alto nei cieli, e il tuo potere, e bontà, e misericordia sono sopra tutti gli abitanti della terra, e, poiché sei misericordioso, non permetterai che periscano coloro che vengono a te!",
            dyn: "Quando mio padre ebbe letto e contemplato tante cose grandi e meravigliose, esclamò verso il Signore: «Grandi e meravigliose sono le tue opere, o Signore Dio Onnipotente! Il tuo trono è elevato nei cieli, e la tua potenza, bontà e misericordia si estendono su tutti gli abitanti della terra; e poiché sei misericordioso, non permetterai che periscano quanti vengono a te!»"
          },
          de: {
            lit: "Und es begab sich, als mein Vater viele große und wunderbare Dinge gelesen und gesehen hatte, rief er vieles zum Herrn aus, wie: Groß und wunderbar sind deine Werke, o Herr, allmächtiger Gott! Dein Thron ist hoch in den Himmeln, und deine Macht und Güte und Barmherzigkeit sind über allen Bewohnern der Erde, und weil du barmherzig bist, wirst du nicht zulassen, dass jene zugrunde gehen, die zu dir kommen!",
            dyn: "Als mein Vater so viele große und wunderbare Dinge gelesen und geschaut hatte, rief er voller Ehrfurcht zum Herrn: »Groß und wunderbar sind deine Werke, o Herr, allmächtiger Gott! Dein Thron steht hoch in den Himmeln, und deine Macht, Güte und Barmherzigkeit walten über allen Bewohnern der Erde; und weil du barmherzig bist, wirst du niemals zulassen, dass jene verloren gehen, die zu dir kommen!«"
          }
        }
      },
      {
        v: 15,
        en: "And after this manner was the language of my father in the praising of his God; for his soul did rejoice, and his whole heart was filled, because of the things which he had seen, yea, which the Lord had shown unto him.",
        translations: {
          es: {
            lit: "Y de esta manera era el lenguaje de mi padre al alabar a su Dios; porque su alma se regocijaba, y todo su corazón estaba lleno, a causa de las cosas que había visto, sí, que el Señor le había mostrado.",
            dyn: "Así se expresaba mi padre al alabar a su Dios, pues su alma rebosaba de alegría y su corazón estaba colmado por todo lo que el Señor le había permitido ver."
          },
          pt: {
            lit: "E desta maneira era a linguagem de meu pai ao louvar a seu Deus; pois sua alma se regozijava, e todo o seu coração estava cheio, por causa das coisas que havia visto, sim, que o Senhor lhe havia mostrado.",
            dyn: "Era assim que meu pai se expressava ao louvar a seu Deus, pois sua alma se alegrava e todo o seu coração transbordava por causa das coisas que o Senhor lhe havia mostrado."
          },
          fr: {
            lit: "Et tel était le langage de mon père lorsqu'il louait son Dieu ; car son âme se réjouissait, et tout son cœur était rempli, à cause des choses qu'il avait vues, oui, que le Seigneur lui avait montrées.",
            dyn: "Telles étaient les paroles de mon père lorsqu'il louait son Dieu, car son âme exultait de joie et tout son cœur était comblé par tout ce que le Seigneur lui avait révélé."
          },
          it: {
            lit: "E di questo tenore era il linguaggio di mio padre nel lodare il suo Dio; poiché la sua anima gioiva, e tutto il suo cuore era colmo, a motivo delle cose che aveva veduto, sì, che il Signore gli aveva mostrato.",
            dyn: "Questo era il linguaggio di mio padre nel lodare il suo Dio, poiché la sua anima esultava e tutto il suo cuore era colmo per ciò che il Signore gli aveva mostrato."
          },
          de: {
            lit: "Und von dieser Art war die Sprache meines Vaters beim Preisen seines Gottes; denn seine Seele freute sich, und sein ganzes Herz war erfüllt wegen der Dinge, die er gesehen hatte, ja, die der Herr ihm gezeigt hatte.",
            dyn: "So klangen die Worte meines Vaters, als er seinen Gott pries; denn seine Seele jubelte und sein ganzes Herz war erfüllt von all dem, was der Herr ihm gezeigt hatte."
          }
        }
      },
      {
        v: 16,
        en: "And now I, Nephi, do not make a full account of the things which my father hath written, for he hath written many things which he saw in visions and in dreams; and he also hath written many things which he prophesied and spake unto his children, of which I shall not make a full account.",
        translations: {
          es: {
            lit: "Y ahora bien, yo, Nefi, no hago un relato completo de las cosas que mi padre ha escrito, porque ha escrito muchas cosas que vio en visiones y en sueños; y también ha escrito muchas cosas que profetizó y habló a sus hijos, de las cuales no haré un relato completo.",
            dyn: "Ahora bien, yo, Nefi, no voy a incluir aquí un resumen completo de todo lo que escribió mi padre, porque él anotó muchísimas experiencias que tuvo en visiones y sueños, además de muchas profecías y consejos que dio a sus hijos, que no detallaré por extenso."
          },
          pt: {
            lit: "E agora eu, Néfi, não faço um relato completo das coisas que meu pai escreveu, pois ele escreveu muitas coisas que viu em visões e em sonhos; e também escreveu muitas coisas que profetizou e falou a seus filhos, das quais não farei um relato completo.",
            dyn: "Agora eu, Néfi, não faço um relato completo de tudo o que meu pai escreveu, pois ele registrou muitas coisas que viu em visões e sonhos, além de muitas profecias e palavras dirigidas aos seus filhos, que não relatarei por inteiro."
          },
          fr: {
            lit: "Et maintenant, moi, Néphi, je ne fais pas un récit complet des choses que mon père a écrites, car il a écrit beaucoup de choses qu'il a vues en visions et en songes ; et il a aussi écrit beaucoup de choses qu'il a prophétisées et dites à ses enfants, dont je ne ferai pas un récit complet.",
            dyn: "Or moi, Néphi, je ne donne pas ici un compte rendu intégral de tout ce que mon père a écrit, car il a consigné bien des choses vues en visions et en songes, ainsi que de nombreuses prophéties et paroles adressées à ses enfants, que je ne rapporterai pas en entier."
          },
          it: {
            lit: "E ora io, Nefi, non faccio un resoconto completo delle cose che mio padre ha scritto, poiché egli ha scritto molte cose che vide in visioni e in sogni; e ha anche scritto molte cose che profetizzò e disse ai suoi figli, delle quali non farò un resoconto completo.",
            dyn: "Ora io, Nefi, non faccio un resoconto completo di tutto ciò che mio padre ha scritto, poiché egli annotò molte cose viste in visioni e in sogni, oltre a molte profezie e parole rivolte ai suoi figli, che non riporterò per intero."
          },
          de: {
            lit: "Und nun mache ich, Nephi, keinen vollständigen Bericht über die Dinge, die mein Vater geschrieben hat, denn er hat vieles geschrieben, was er in Visionen und in Träumen sah; und er hat auch vieles geschrieben, was er prophezeite und zu seinen Kindern sprach, worüber ich keinen vollständigen Bericht machen werde.",
            dyn: "Nun gebe ich, Nephi, keinen vollständigen Bericht über alles wieder, was mein Vater aufgeschrieben hat; denn er hat vieles festgehalten, was er in Visionen und Träumen schaute, und auch vieles, was er prophezeite und zu seinen Kindern sprach, was ich hier nicht ausführlich darlegen werde."
          }
        }
      },
      {
        v: 17,
        en: "But I shall make an account of my proceedings in my days. Behold, I make an abridgment of the record of my father, upon plates which I have made with mine own hands; wherefore, after I have abridged the record of my father then will I make an account of mine own life.",
        refs: ["titlepage-1:1", "1nephi-1:2"],
        translations: {
          es: {
            lit: "Mas haré un relato de mis hechos en mis días. He aquí, hago un compendio de los anales de mi padre sobre planchas que he hecho con mis propias manos; por tanto, después que haya compendiado los anales de mi padre, entonces haré un relato de mi propia vida.",
            dyn: "Más bien voy a escribir la historia de lo que sucedió en mi tiempo. Primero hago un resumen de los registros de mi padre sobre estas planchas que fabriqué con mis propias manos; y una vez terminado ese resumen, relataré los sucesos de mi propia vida."
          },
          pt: {
            lit: "Mas farei um relato de meus feitos em meus dias. Eis que faço um resumo do registro de meu pai, sobre placas que fiz com minhas próprias mãos; portanto, depois de ter resumido o registro de meu pai, então farei um relato de minha própria vida.",
            dyn: "Mas farei um relato dos acontecimentos dos meus dias. Eis que faço um resumo dos registros de meu pai em placas que fabriquei com minhas próprias mãos; portanto, depois de resumir os registros de meu pai, escreverei o relato da minha própria vida."
          },
          fr: {
            lit: "Mais je ferai le récit de mes actes durant mes jours. Voici, je fais un abrégé des annales de mon père sur des plaques que j'ai fabriquées de mes propres mains ; c'est pourquoi, après avoir abrégé les annales de mon père, je ferai alors le récit de ma propre vie.",
            dyn: "Mais je vais relater les événements de ma propre époque. Je rédige d'abord un résumé des annales de mon père sur des plaques que j'ai fabriquées de mes propres mains ; puis, une fois ce résumé achevé, j'écrirai le récit de ma propre vie."
          },
          it: {
            lit: "Ma farò un resoconto dei miei atti nei miei giorni. Ecco, faccio un compendio degli annali di mio padre su tavole che ho fabbricato con le mie proprie mani; pertanto, dopo aver compendiato gli annali di mio padre, allora farò un resoconto della mia propria vita.",
            dyn: "Piuttosto scriverò la storia degli eventi dei miei giorni. Ecco, faccio un riassunto degli annali di mio padre su tavole che ho realizzato con le mie stesse mani; perciò, dopo aver riassunto gli annali di mio padre, narrerò la mia stessa vita."
          },
          de: {
            lit: "Sondern ich werde einen Bericht über meine Begebenheiten in meinen Tagen machen. Siehe, ich mache einen Auszug aus dem Bericht meines Vaters auf Platten, die ich mit meinen eigenen Händen gemacht habe; darum werde ich, nachdem ich den Bericht meines Vaters gekürzt habe, einen Bericht über mein eigenes Leben machen.",
            dyn: "Vielmehr werde ich über die Ereignisse meiner eigenen Tage berichten. Siehe, ich verfasse eine Zusammenfassung der Aufzeichnungen meines Vaters auf Platten, die ich mit eigenen Händen angefertigt habe; und sobald ich den Bericht meines Vaters zusammengefasst habe, werde ich mein eigenes Leben beschreiben."
          }
        }
      },
      {
        v: 18,
        en: "Therefore, I would that ye should know, that after the Lord had shown so many marvelous things unto my father, Lehi, yea, concerning the destruction of Jerusalem, behold he went forth among the people, and began to prophesy and to declare unto them concerning the things which he had both seen and heard.",
        translations: {
          es: {
            lit: "Por tanto, quisiera que supieseis que después que el Señor hubo mostrado tantas cosas maravillosas a mi padre Lehi, sí, acerca de la destrucción de Jerusalén, he aquí que salió entre el pueblo y comenzó a profetizar y a declararles acerca de las cosas que había visto y oído.",
            dyn: "Quiero que sepan, pues, que después de que el Señor le mostró a mi padre Lehi tantas revelaciones asombrosas sobre la destrucción de Jerusalén, él salió en medio de la gente y comenzó a profetizar y anunciar abiertamente todo lo que había visto y escuchado."
          },
          pt: {
            lit: "Portanto, quisera que soubésseis que, depois de o Senhor ter mostrado tantas coisas maravilhosas a meu pai, Leí, sim, acerca da destruição de Jerusalém, eis que ele saiu entre o povo e começou a profetizar e a declarar-lhes acerca das coisas que tinha visto e ouvido.",
            dyn: "Quero que saibam, portanto, que depois que o Senhor mostrou a meu pai, Leí, tantas coisas maravilhosas sobre a destruição de Jerusalém, ele saiu entre o povo e começou a profetizar e a anunciar tudo o que havia visto e ouvido."
          },
          fr: {
            lit: "C'est pourquoi je voudrais que vous sachiez qu'après que le Seigneur eut montré tant de choses merveilleuses à mon père, Léhi, oui, concernant la destruction de Jérusalem, voici, il s'en alla parmi le peuple et commença à prophétiser et à leur déclarer les choses qu'il avait vues et entendues.",
            dyn: "Je veux donc que vous sachiez qu'après que le Seigneur eut révélé tant de choses merveilleuses à mon père, Léhi, au sujet de la destruction de Jérusalem, celui-ci alla parmi le peuple et se mit à prophétiser et à leur annoncer tout ce qu'il avait vu et entendu."
          },
          it: {
            lit: "Pertanto, vorrei che sapeste che dopo che il Signore ebbe mostrato tante cose meravigliose a mio padre, Lehi, sì, riguardo alla distruzione di Gerusalemme, ecco, egli andò tra il popolo e cominciò a profetizzare e a dichiarare loro le cose che aveva veduto e udito.",
            dyn: "Vorrei dunque che sapeste che, dopo che il Signore ebbe mostrato tante cose meravigliose a mio padre, Lehi, riguardo alla distruzione di Gerusalemme, egli uscì in mezzo alla gente e cominciò a profetizzare e ad annunciare loro ciò che aveva visto e udito."
          },
          de: {
            lit: "Darum möchte ich, dass ihr wisst, nachdem der Herr meinem Vater Lehi so viele wunderbare Dinge gezeigt hatte, ja, über die Zerstörung Jerusalems, siehe, da ging er unter das Volk hinaus und fing an zu prophezeien und ihnen die Dinge zu verkünden, die er sowohl gesehen als auch gehört hatte.",
            dyn: "Darum sollt ihr wissen: Nachdem der Herr meinem Vater Lehi so viele wunderbare Dinge über die Zerstörung Jerusalems gezeigt hatte, trat er unter das Volk und begann zu prophezeien und ihnen alles zu verkünden, was er gesehen und gehört hatte."
          }
        }
      },
      {
        v: 19,
        en: "And it came to pass that the Jews did mock him because of the things which he testified of them; for he truly testified of their wickedness and their abominations; and he testified that the things which he saw and heard, and also the things which he read in the book, manifested plainly of the coming of the Messiah, and also the redemption of the world.",
        refs: ["titlepage-1:3", "1nephi-1:9"],
        translations: {
          es: {
            lit: "Y aconteció que los judíos se burlaron de él a causa de las cosas que testificó de ellos; porque verdaderamente testificó de su iniquidad y sus abominaciones; y testificó que las cosas que vio y oyó, y también las cosas que leyó en el libro, manifestaban claramente la venida del Mesías, y también la redención del mundo.",
            dyn: "Pero los habitantes de Jerusalén se burlaron de él por lo que denunciaba acerca de ellos, ya que señalaba sin rodeos su maldad y sus pecados; además, testificaba que todo lo que había visto, oído y leído en aquel libro anunciaba con total claridad la venida del Mesías y la redención de la humanidad."
          },
          pt: {
            lit: "E aconteceu que os judeus zombaram dele por causa das coisas que testificou a respeito deles; pois verdadeiramente testificou de sua iniquidade e de suas abominações; e testificou que as coisas que viu e ouviu, e também as coisas que leu no livro, manifestavam claramente a vinda do Messias e também a redenção do mundo.",
            dyn: "E aconteceu que os judeus zombaram dele por causa do que testificou a respeito deles, pois denunciava abertamente sua maldade e suas abominações; e testificou que tudo o que havia visto, ouvido e lido no livro anunciava claramente a vinda do Messias e também a redenção do mundo."
          },
          fr: {
            lit: "Et il arriva que les Juifs se moquèrent de lui à cause des choses dont il témoignait à leur sujet ; car il témoigna véritablement de leur iniquité et de leurs abominations ; et il témoigna que les choses qu'il avait vues et entendues, et aussi les choses qu'il avait lues dans le livre, manifestaient clairement la venue du Messie, et aussi la rédemption du monde.",
            dyn: "Mais les Juifs se moquèrent de lui à cause de ce qu'il attestait à leur sujet, car il dénonçait sans détour leur méchanceté et leurs abominations ; et il témoignait que ce qu'il avait vu, entendu et lu dans le livre annonçait clairement la venue du Messie ainsi que la rédemption du monde."
          },
          it: {
            lit: "E avvenne che i Giudei lo schernirono a motivo delle cose che egli testimoniò di loro; poiché testimoniò veracemente della loro iniquità e delle loro abominazioni; e testimoniò che le cose che aveva veduto e udito, e anche le cose che aveva letto nel libro, manifestavano chiaramente la venuta del Messia, e anche la redenzione del mondo.",
            dyn: "Ma i Giudei lo derisero per ciò che testimoniava sul loro conto, poiché denunciava apertamente la loro malvagità e le loro abominazioni; e testimoniava che ciò che aveva visto, udito e letto nel libro annunciava con chiarezza la venuta del Messia e anche la redenzione del mondo."
          },
          de: {
            lit: "Und es begab sich, dass die Juden seiner spotteten wegen der Dinge, die er über sie bezeugte; denn er bezeugte wahrhaftig ihre Übeltaten und ihre Gräuel; und er bezeugte, dass die Dinge, die er sah und hörte, und auch die Dinge, die er in dem Buch las, deutlich das Kommen des Messias und auch die Erlösung der Welt kundtaten.",
            dyn: "Doch die Juden verspotteten ihn wegen dessen, was er über sie bezeugte, denn er prangerte ihre Bosheit und ihre Gräueltaten ungeschminkt an; und er bezeugte, dass alles, was er gesehen, gehört und in dem Buch gelesen hatte, unmissverständlich das Kommen des Messias sowie die Erlösung der Welt ankündigte."
          }
        }
      },
      {
        v: 20,
        en: "And when the Jews heard these things they were angry with him; yea, even as with the prophets of old, whom they had cast out, and stoned, and slain; and they also sought his life, that they might take it away. But behold, I, Nephi, will show unto you that the tender mercies of the Lord are over all those whom he hath chosen, because of their faith, to make them mighty even unto the power of deliverance.",
        refs: ["1nephi-2:1", "1nephi-2:13", "1nephi-2:19"],
        inlineRefs: [
          {
            en: "sought his life",
            es: { lit: "buscaron su vida", dyn: "buscar la manera de quitarle la vida" },
            pt: { lit: "buscaram a sua vida", dyn: "procurar tirar-lhe a vida" },
            fr: { lit: "cherchèrent aussi sa vie", dyn: "cherchèrent eux aussi à lui ôter la vie" },
            it: { lit: "cercarono anche la sua vita", dyn: "cercarono anche di togliergli la vita" },
            de: { lit: "trachteten ihm auch nach dem Leben", dyn: "trachteten ihm nach dem Leben" },
            refs: ["1nephi-2:1", "1nephi-2:13"]
          },
          {
            en: "tender mercies of the Lord",
            es: { lit: "entrañables misericordias del Señor", dyn: "tierna misericordia del Señor" },
            pt: { lit: "ternas misericórdias do Senhor", dyn: "ternas misericórdias do Senhor" },
            fr: { lit: "tendres miséricordes du Seigneur", dyn: "tendres miséricordes du Seigneur" },
            it: { lit: "tenere misericordie del Signore", dyn: "tenere misericordie del Signore" },
            de: { lit: "liebevolle Barmherzigkeit des Herrn", dyn: "liebevolle Barmherzigkeit des Herrn" },
            refs: ["1nephi-1:14", "1nephi-2:19"]
          }
        ],
        translations: {
          es: {
            lit: "Y cuando los judíos oyeron estas cosas, se enojaron con él; sí, tal como con los profetas de la antigüedad, a quienes habían echado fuera, y apedreado, y matado; y también buscaron su vida para quitársela. Mas he aquí, yo, Nefi, os mostraré que las entrañables misericordias del Señor están sobre todos aquellos a quienes él ha escogido, a causa de su fe, para hacerlos poderosos hasta tener el poder de liberación.",
            dyn: "Al oír estas palabras, los judíos se enfurecieron contra él, tal como habían hecho con los antiguos profetas a quienes expulsaron, apedrearon y mataron; y empezaron a buscar la manera de quitarle la vida. Sin embargo, yo, Nefi, les demostraré que la tierna misericordia del Señor acompaña a todos los que él elige por su fe, haciéndolos fuertes al punto de darles el poder de ser librados.",
            note: "Cláusula tesis de todo el libro de 1 Nefi: 'the tender mercies of the Lord... to make them mighty even unto the power of deliverance'."
          },
          pt: {
            lit: "E quando os judeus ouviram estas coisas, iraram-se contra ele; sim, tal como com os profetas da antiguidade, a quem haviam expulsado, e apedrejado, e matado; e também buscaram a sua vida para tirar-lha. Mas eis que eu, Néfi, vos mostrarei que as ternas misericórdias do Senhor estão sobre todos aqueles a quem ele escolheu, por causa de sua fé, para torná-los poderosos até o poder de libertação.",
            dyn: "Ao ouvirem essas palavras, os judeus ficaram furiosos com ele, exatamente como haviam feito com os antigos profetas, a quem expulsaram, apedrejaram e mataram; e passaram a procurar tirar-lhe a vida. Mas eis que eu, Néfi, mostrarei a vocês que as ternas misericórdias do Senhor acompanham todos aqueles que ele escolhe por causa de sua fé, tornando-os fortes até alcançarem o poder de libertação."
          },
          fr: {
            lit: "Et lorsque les Juifs entendirent ces choses, ils furent irrités contre lui ; oui, tout comme envers les prophètes d'autrefois, qu'ils avaient chassés, et lapidés, et tués ; et ils cherchèrent aussi sa vie, afin de la lui ôter. Mais voici, moi, Néphi, je vous montrerai que les tendres miséricordes du Seigneur sont sur tous ceux qu'il a choisis, à cause de leur foi, pour les rendre puissants jusqu'au pouvoir de délivrance.",
            dyn: "En entendant ces paroles, les Juifs s'emportèrent contre lui, tout comme envers les prophètes d'autrefois qu'ils avaient chassés, lapidés et tués ; et ils cherchèrent eux aussi à lui ôter la vie. Mais moi, Néphi, je vais vous montrer que les tendres miséricordes du Seigneur reposent sur tous ceux qu'il a choisis en raison de leur foi, afin de les rendre forts jusqu'à leur donner le pouvoir d'être délivrés."
          },
          it: {
            lit: "E quando i Giudei udirono queste cose, si adirarono con lui; sì, proprio come con i profeti antichi, che avevano scacciato, e lapidato, e ucciso; e cercarono anche la sua vita, per togliergliela. Ma ecco, io, Nefi, vi mostrerò che le tenere misericordie del Signore sono sopra tutti coloro che egli ha scelto, a motivo della loro fede, per renderli potenti fino al potere di liberazione.",
            dyn: "Quando i Giudei udirono queste parole, si infuriarono contro di lui, proprio come avevano fatto con gli antichi profeti che avevano cacciato, lapidato e ucciso; e cercarono anche di togliergli la vita. Ma ecco, io, Nefi, vi dimostrerò che le tenere misericordie del Signore vegliano su tutti coloro che egli ha scelto per la loro fede, rendendoli forti fino al potere della liberazione."
          },
          de: {
            lit: "Und als die Juden diese Dinge hörten, wurden sie zornig auf ihn; ja, ebenso wie auf die Propheten vor alters, die sie hinausgeworfen und gesteinigt und getötet hatten; und sie trachteten ihm auch nach dem Leben, um es ihm zu nehmen. Doch siehe, ich, Nephi, werde euch zeigen, dass die liebevolle Barmherzigkeit des Herrn über allen waltet, die er erwählt hat, um ihres Glaubens willen, um sie mächtig zu machen bis hin zur Macht der Befreiung.",
            dyn: "Als die Juden dies hörten, wurden sie zornig auf ihn, genau wie einst auf die alten Propheten, die sie hinausgeworfen, gesteinigt und getötet hatten; und sie trachteten ihm nach dem Leben, um ihn umzubringen. Doch siehe, ich, Nephi, werde euch zeigen, dass die liebevolle Barmherzigkeit des Herrn über allen ruht, die er wegen ihres Glaubens erwählt hat, um sie stark zu machen bis hin zur Kraft der Errettung."
          }
        }
      }
    ]
  },

  // --- 1 NEFI CAPÍTULO 2 ---
  {
    book_id: "1nephi",
    chapter: 2,
    titles: {
      en: "Lehi takes his family into the wilderness by the Red Sea; Laman and Lemuel murmur; Nephi seeks the Lord",
      es: "Lehi lleva a su familia al desierto junto al Mar Rojo; Lamán y Lemuel murmuran; Nefi busca al Señor",
      pt: "Leí leva sua família ao deserto junto ao Mar Vermelho; Lamã e Lemuel murmuram; Néfi busca o Senhor",
      fr: "Léhi emmène sa famille dans le désert près de la mer Rouge ; Laman et Lémuel murmurent ; Néphi cherche le Seigneur",
      it: "Lehi conduce la sua famiglia nel deserto presso il Mar Rosso; Laman e Lemuele mormorano; Nefi cerca il Signore",
      de: "Lehi führt seine Familie in die Wildnis am Roten Meer; Laman und Lemuel murren; Nephi sucht den Herrn"
    },
    verses: [
      {
        v: 1,
        en: "For behold, it came to pass that the Lord spake unto my father, yea, even in a dream, and said unto him: Blessed art thou Lehi, because of the things which thou hast done; and because thou hast been faithful and declared unto this people the things which I commanded thee, behold, they seek to take away thy life.",
        refs: ["1nephi-1:20", "1nephi-2:2"],
        translations: {
          es: {
            lit: "Porque he aquí, aconteció que el Señor habló a mi padre, sí, en un sueño, y le dijo: Bendito eres, Lehi, por las cosas que has hecho; y porque has sido fiel y has declarado a este pueblo las cosas que te mandé, he aquí, buscan quitarte la vida.",
            dyn: "Sucedió que el Señor le habló a mi padre en un sueño y le dijo: «Bendito seas, Lehi, por todo lo que has hecho; como has sido fiel y has anunciado a este pueblo lo que te ordené, ahora buscan quitarte la vida»."
          },
          pt: {
            lit: "Pois eis que aconteceu que o Senhor falou a meu pai, sim, em um sonho, e disse-lhe: Bendito és tu, Leí, por causa das coisas que fizeste; e porque foste fiel e declaraste a este povo as coisas que te ordenei, eis que procuram tirar-te a vida.",
            dyn: "Pois aconteceu que o Senhor falou a meu pai em sonho e lhe disse: «Abençoado és tu, Leí, pelo que fizeste; porque foste fiel e anunciaste a este povo o que te ordenei, eis que procuram tirar-te a vida»."
          },
          fr: {
            lit: "Car voici, il arriva que le Seigneur parla à mon père, oui, en songe, et lui dit : Tu es béni, Léhi, à cause des choses que tu as faites ; et parce que tu as été fidèle et as déclaré à ce peuple les choses que je t'ai commandées, voici, ils cherchent à t'ôter la vie.",
            dyn: "Il arriva que le Seigneur parla à mon père en songe et lui dit : « Tu es béni, Léhi, pour ce que tu as accompli ; parce que tu as été fidèle et as annoncé à ce peuple ce que je t'avais ordonné, voici qu'ils cherchent à t'ôter la vie. »"
          },
          it: {
            lit: "Poiché ecco, avvenne che il Signore parlò a mio padre, sì, in sogno, e gli disse: Benedetto sei tu, Lehi, a motivo delle cose che hai fatto; e poiché sei stato fedele e hai dichiarato a questo popolo le cose che ti ho comandato, ecco, essi cercano di toglierti la vita.",
            dyn: "Accadde infatti che il Signore parlò a mio padre in sogno e gli disse: «Benedetto sei tu, Lehi, per ciò che hai compiuto; poiché sei stato fedele e hai annunciato a questo popolo ciò che ti ho comandato, ecco, cercano di toglierti la vita»."
          },
          de: {
            lit: "Denn siehe, es begab sich, dass der Herr zu meinem Vater sprach, ja, in einem Traum, und zu ihm sagte: Gesegnet bist du, Lehi, wegen der Dinge, die du getan hast; und weil du treu gewesen bist und diesem Volk die Dinge verkündet hast, die ich dir geboten habe, siehe, trachten sie danach, dir das Leben zu nehmen.",
            dyn: "Denn siehe, der Herr sprach im Traum zu meinem Vater und sagte zu ihm: »Gesegnet bist du, Lehi, für alles, was du getan hast; weil du treu gewesen bist und diesem Volk verkündet hast, was ich dir aufgetragen habe, trachten sie dir nun nach dem Leben.«"
          }
        }
      },
      {
        v: 2,
        en: "And it came to pass that the Lord commanded my father, even in a dream, that he should take his family and depart into the wilderness.",
        refs: ["1nephi-0:2", "1nephi-2:4"],
        translations: {
          es: {
            lit: "Y aconteció que el Señor mandó a mi padre, en un sueño, que tomase a su familia y partiese hacia el desierto.",
            dyn: "Entonces el Señor le ordenó a mi padre en ese sueño que reuniera a su familia y partiera hacia el desierto."
          },
          pt: {
            lit: "E aconteceu que o Senhor ordenou a meu pai, em um sonho, que tomasse sua família e partisse para o deserto.",
            dyn: "E aconteceu que o Senhor ordenou a meu pai, em sonho, que reunisse sua família e partisse para o deserto."
          },
          fr: {
            lit: "Et il arriva que le Seigneur commanda à mon père, en songe, de prendre sa famille et de partir dans le désert.",
            dyn: "Le Seigneur ordonna alors à mon père, en songe, de prendre sa famille et de partir dans le désert."
          },
          it: {
            lit: "E avvenne che il Signore comandò a mio padre, in sogno, di prendere la sua famiglia e di partire nel deserto.",
            dyn: "E il Signore comandò a mio padre, in sogno, di prendere con sé la sua famiglia e di incamminarsi nel deserto."
          },
          de: {
            lit: "Und es begab sich, dass der Herr meinem Vater in einem Traum gebot, er solle seine Familie nehmen und in die Wildnis ziehen.",
            dyn: "Da gebot der Herr meinem Vater im Traum, seine Familie zu nehmen und in die Wildnis aufzubrechen."
          }
        }
      },
      {
        v: 3,
        en: "And it came to pass that he was obedient unto the word of the Lord, wherefore he did as the Lord commanded him.",
        translations: {
          es: {
            lit: "Y aconteció que fue obediente a la palabra del Señor, por lo cual hizo como el Señor le mandó.",
            dyn: "Mi padre obedeció de inmediato la palabra del Señor e hizo exactamente lo que le había ordenado."
          },
          pt: {
            lit: "E aconteceu que ele foi obediente à palavra do Senhor, pelo que fez como o Senhor lhe ordenara.",
            dyn: "Ele obedeceu prontamente à palavra do Senhor e fez exatamente o que lhe fora ordenado."
          },
          fr: {
            lit: "Et il arriva qu'il fut obéissant à la parole du Seigneur, c'est pourquoi il fit comme le Seigneur le lui avait commandé.",
            dyn: "Il obéit aussitôt à la parole du Seigneur et fit exactement ce que le Seigneur lui avait ordonné."
          },
          it: {
            lit: "E avvenne che egli fu obbediente alla parola del Signore, per cui fece come il Signore gli aveva comandato.",
            dyn: "Egli obbedì prontamente alla parola del Signore e fece esattamente quanto gli era stato comandato."
          },
          de: {
            lit: "Und es begab sich, dass er dem Wort des Herrn gehorsam war, weshalb er tat, wie der Herr ihm geboten hatte.",
            dyn: "Er gehorchte dem Wort des Herrn und tat genau das, was der Herr ihm geboten hatte."
          }
        }
      },
      {
        v: 4,
        en: "And it came to pass that he departed into the wilderness. And he left his house, and the land of his inheritance, and his gold, and his silver, and his precious things, and took nothing with him, save it were his family, and provisions, and tents, and departed into the wilderness.",
        refs: ["1nephi-2:11"],
        translations: {
          es: {
            lit: "Y aconteció que partió hacia el desierto. Y dejó su casa, y la tierra de su herencia, y su oro, y su plata, y sus cosas preciosas, y no llevó nada consigo, salvo su familia, y provisiones, y tiendas, y partió hacia el desierto.",
            dyn: "Así partió hacia el desierto, dejando atrás su casa, las tierras de su herencia, su oro, su plata y todos sus bienes valiosos; no llevó nada consigo excepto a su familia, provisiones y tiendas de campaña."
          },
          pt: {
            lit: "E aconteceu que partiu para o deserto. E deixou sua casa, e a terra de sua herança, e seu ouro, e sua prata, e suas coisas preciosas, e nada levou consigo, salvo sua família, e provisões, e tendas, e partiu para o deserto.",
            dyn: "Partiu então para o deserto, deixando para trás sua casa, a terra de sua herança, seu ouro, sua prata e seus bens preciosos; não levou nada consigo, a não ser sua família, provisões e tendas."
          },
          fr: {
            lit: "Et il arriva qu'il partit dans le désert. Et il laissa sa maison, et la terre de son héritage, et son or, et son argent, et ses choses précieuses, et n'emporta rien avec lui, si ce n'est sa famille, et des provisions, et des tentes, et partit dans le désert.",
            dyn: "Il partit donc dans le désert, abandonnant sa maison, ses terres patrimoniales, son or, son argent et ses biens précieux ; il n'emporta rien avec lui, hormis sa famille, des vivres et des tentes."
          },
          it: {
            lit: "E avvenne che partì nel deserto. E lasciò la sua casa, e la terra della sua eredità, e il suo oro, e il suo argento, e le sue cose preziose, e non prese nulla con sé, salvo la sua famiglia, e provviste, e tende, e partì nel deserto.",
            dyn: "Partì così nel deserto, lasciando la propria casa, la terra della sua eredità, l'oro, l'argento e ogni cosa preziosa; non portò nulla con sé tranne la sua famiglia, provviste e tende."
          },
          de: {
            lit: "Und es begab sich, dass er in die Wildnis zog. Und er verließ sein Haus und das Land seines Erbteils und sein Gold und sein Silber und seine kostbaren Dinge und nahm nichts mit sich außer seiner Familie und Vorräten und Zelten und zog in die Wildnis.",
            dyn: "So zog er in die Wildnis hinaus und ließ sein Haus, seinen ererbten Grundbesitz, sein Gold, sein Silber und alle Kostbarkeiten zurück; er nahm nichts mit sich außer seiner Familie, Proviant und Zelten."
          }
        }
      },
      {
        v: 5,
        en: "And he came down by the borders near the shore of the Red Sea; and he traveled in the wilderness in the borders which are nearer the Red Sea; and he did travel in the wilderness with his family, which consisted of my mother, Sariah, and my elder brothers, who were Laman, Lemuel, and Sam.",
        translations: {
          es: {
            lit: "Y descendió por las fronteras cerca de la costa del Mar Rojo; y viajó por el desierto en las fronteras que están más cerca del Mar Rojo; y viajó por el desierto con su familia, que consistía en mi madre Saríah y mis hermanos mayores, que eran Lamán, Lemuel y Sam.",
            dyn: "Descendió hacia la región cercana a la costa del Mar Rojo y avanzó por el desierto bordeando esa zona junto con toda su familia: mi madre, Saríah, y mis hermanos mayores, Lamán, Lemuel y Sam."
          },
          pt: {
            lit: "E desceu pelas fronteiras perto da costa do Mar Vermelho; e viajou pelo deserto nas fronteiras que estão mais perto do Mar Vermelho; e viajou pelo deserto com sua família, que consistia em minha mãe, Saria, e meus irmãos mais velhos, que eram Lamã, Lemuel e Sam.",
            dyn: "Desceu pela região próxima à costa do Mar Vermelho e viajou pelo deserto acompanhando essa margem com sua família, formada por minha mãe, Saria, e meus irmãos mais velhos: Lamã, Lemuel e Sam."
          },
          fr: {
            lit: "Et il descendit par les frontières près du rivage de la mer Rouge ; et il voyagea dans le désert dans les frontières qui sont plus proches de la mer Rouge ; et il voyagea dans le désert avec sa famille, qui se composait de ma mère, Sariah, et de mes frères aînés, qui étaient Laman, Lémuel et Sam.",
            dyn: "Il descendit vers les régions bordant le rivage de la mer Rouge et avança dans le désert le long de cette côte avec sa famille, composée de ma mère, Sariah, et de mes frères aînés, Laman, Lémuel et Sam."
          },
          it: {
            lit: "E scese lungo i confini vicino alla riva del Mar Rosso; e viaggiò nel deserto nei confini che sono più vicini al Mar Rosso; e viaggiò nel deserto con la sua famiglia, che consisteva di mia madre, Saria, e dei miei fratelli maggiori, che erano Laman, Lemuele e Sam.",
            dyn: "Scese lungo le regioni vicine alla riva del Mar Rosso e camminò nel deserto costeggiando quel tratto insieme alla sua famiglia, composta da mia madre, Saria, e dai miei fratelli maggiori, Laman, Lemuele e Sam."
          },
          de: {
            lit: "Und er zog hinab an den Grenzen nahe dem Ufer des Roten Meeres; und er reiste in der Wildnis in den Grenzgebieten, die näher am Roten Meer liegen; und er reiste in der Wildnis mit seiner Familie, die aus meiner Mutter Saria und meinen älteren Brüdern bestand, welche Laman, Lemuel und Sam waren.",
            dyn: "Er zog hinab in das Gebiet nahe dem Ufer des Roten Meeres und wanderte durch die Wildnis entlang der Küstenregion zusammen mit seiner Familie: meiner Mutter Saria und meinen älteren Brüdern Laman, Lemuel und Sam."
          }
        }
      },
      {
        v: 6,
        en: "And it came to pass that when he had traveled three days in the wilderness, he pitched his tent in a valley by the side of a river of water.",
        refs: ["1nephi-0:2", "1nephi-2:8"],
        translations: {
          es: {
            lit: "Y aconteció que cuando hubo viajado tres días por el desierto, plantó su tienda en un valle junto a un río de agua.",
            dyn: "Después de caminar tres días por el desierto, acampó levantando su tienda en un valle a la orilla de un río."
          },
          pt: {
            lit: "E aconteceu que, quando havia viajado três dias pelo deserto, armou sua tenda em um vale ao lado de um rio de água.",
            dyn: "Depois de viajar três dias pelo deserto, armou sua tenda em um vale à margem de um rio."
          },
          fr: {
            lit: "Et il arriva que lorsqu'il eut voyagé trois jours dans le désert, il dressa sa tente dans une vallée au bord d'une rivière d'eau.",
            dyn: "Après avoir marché trois jours dans le désert, il dressa sa tente dans une vallée au bord d'une rivière."
          },
          it: {
            lit: "E avvenne che quando ebbe viaggiato tre giorni nel deserto, piantò la sua tenda in una valle accanto a un fiume d'acqua.",
            dyn: "Dopo aver camminato tre giorni nel deserto, piantò la sua tenda in una valle lungo la riva di un fiume."
          },
          de: {
            lit: "Und es begab sich, als er drei Tage in der Wildnis gereist war, schlug er sein Zelt in einem Tal an der Seite eines Wasserflusses auf.",
            dyn: "Nachdem er drei Tage durch die Wildnis gewandert war, schlug er sein Zelt in einem Tal am Ufer eines Flusses auf."
          }
        }
      },
      {
        v: 7,
        en: "And it came to pass that he built an altar of stones, and made an offering unto the Lord, and gave thanks unto the Lord our God.",
        translations: {
          es: {
            lit: "Y aconteció que edificó un altar de piedras, e hizo una ofrenda al Señor, y dio gracias al Señor nuestro Dios.",
            dyn: "Allí construyó un altar de piedras, presentó una ofrenda al Señor y expresó su gratitud al Señor nuestro Dios."
          },
          pt: {
            lit: "E aconteceu que edificou um altar de pedras, e fez uma oferta ao Senhor, e deu graças ao Senhor nosso Deus.",
            dyn: "Ali construiu um altar de pedras, apresentou uma oferta ao Senhor e deu graças ao Senhor nosso Deus."
          },
          fr: {
            lit: "Et il arriva qu'il bâtit un autel de pierres, et fit une offrande au Seigneur, et rendit grâces au Seigneur notre Dieu.",
            dyn: "Il bâtit alors un autel de pierres, présenta une offrande au Seigneur et rendit grâce au Seigneur notre Dieu."
          },
          it: {
            lit: "E avvenne che costruì un altare di pietre, e fece un'offerta al Signore, e rese grazie al Signore nostro Dio.",
            dyn: "Lì costruì un altare di pietre, presentò un'offerta al Signore e rese grazie al Signore nostro Dio."
          },
          de: {
            lit: "Und es begab sich, dass er einen Altar aus Steinen baute und dem Herrn ein Opfer darbrachte und dem Herrn, unserem Gott, dankte.",
            dyn: "Dort errichtete er einen Altar aus Steinen, brachte dem Herrn ein Opfer dar und dankte dem Herrn, unserem Gott."
          }
        }
      },
      {
        v: 8,
        en: "And it came to pass that he called the name of the river, Laman, and it emptied into the Red Sea; and the valley was in the borders near the mouth thereof.",
        refs: ["1nephi-2:9", "1nephi-2:10"],
        translations: {
          es: {
            lit: "Y aconteció que llamó el nombre del río Lamán, y desembocaba en el Mar Rojo; y el valle estaba en las fronteras cerca de su desembocadura.",
            dyn: "Puso al río el nombre de Lamán —el cual desembocaba en el Mar Rojo—, y el valle se encontraba precisamente cerca de su desembocadura."
          },
          pt: {
            lit: "E aconteceu que chamou o nome do rio de Lamã, e ele desaguava no Mar Vermelho; e o vale ficava nas fronteiras perto da sua foz.",
            dyn: "Deu ao rio o nome de Lamã, o qual desaguava no Mar Vermelho; e o vale situava-se bem próximo à sua foz."
          },
          fr: {
            lit: "Et il arriva qu'il donna à la rivière le nom de Laman, et elle se jetait dans la mer Rouge ; et la vallée se trouvait dans les frontières près de son embouchure.",
            dyn: "Il nomma cette rivière Laman — elle se jetait dans la mer Rouge — et la vallée s'étendait tout près de son embouchure."
          },
          it: {
            lit: "E avvenne che chiamò il nome del fiume Laman, ed esso sfociava nel Mar Rosso; e la valle era nei confini vicino alla sua foce.",
            dyn: "Diede al fiume il nome di Laman — che sfociava nel Mar Rosso — e la valle si trovava proprio vicino alla sua foce."
          },
          de: {
            lit: "Und es begab sich, dass er den Namen des Flusses Laman nannte, und er mündete in das Rote Meer; und das Tal lag in den Grenzgebieten nahe dessen Mündung.",
            dyn: "Er nannte den Fluss Laman — dieser mündete in das Rote Meer —, und das Tal lag unmittelbar nahe seiner Mündung."
          }
        }
      },
      {
        v: 9,
        en: "And when my father saw that the waters of the river emptied into the fountain of the Red Sea, he spake unto Laman, saying: O that thou mightest be like unto this river, continually running into the fountain of all righteousness!",
        refs: ["1nephi-2:8", "1nephi-2:10"],
        translations: {
          es: {
            lit: "Y cuando mi padre vio que las aguas del río desembocaban en la fuente del Mar Rojo, habló a Lamán, diciendo: ¡Oh, si fueses semejante a este río, corriendo continuamente hacia la fuente de toda rectitud!",
            dyn: "Al contemplar cómo las aguas del río fluían hacia el inmenso Mar Rojo, mi padre le habló a Lamán y le dijo: «¡Ojalá fueras como este río, fluyendo sin cesar hacia la fuente de toda justicia!».",
            note: "Paralelismo poético hebreo: Lehi toma los dos rasgos físicos permanentes del campamento (el río constante y el valle firme) como metáforas morales para sus dos hijos mayores."
          },
          pt: {
            lit: "E quando meu pai viu que as águas do rio desaguavam na fonte do Mar Vermelho, falou a Lamã, dizendo: Oh, pudesses tu ser semelhante a este rio, correndo continuamente para a fonte de toda retidão!",
            dyn: "Ao ver que as águas do rio corriam para a imensidão do Mar Vermelho, meu pai disse a Lamã: «Quem dera fosses como este rio, fluindo continuamente para a fonte de toda retidão!»."
          },
          fr: {
            lit: "Et lorsque mon père vit que les eaux de la rivière se jetaient dans la source de la mer Rouge, il parla à Laman, disant : Oh, puisses-tu être semblable à cette rivière, coulant continuellement vers la source de toute justice !",
            dyn: "En voyant les eaux de la rivière se déverser dans l'immensité de la mer Rouge, mon père s'adressa à Laman : « Ah, puisses-tu être semblable à cette rivière, coulant sans relâche vers la source de toute justice ! »"
          },
          it: {
            lit: "E quando mio padre vide che le acque del fiume sfociavano nella fonte del Mar Rosso, parlò a Laman, dicendo: Oh, potessi tu essere simile a questo fiume, che scorre continuamente verso la fonte di ogni rettitudine!",
            dyn: "Quando mio padre vide che le acque del fiume confluivano nel grande Mar Rosso, disse a Laman: «Oh, fossi tu simile a questo fiume, che scorre senza sosta verso la fonte di ogni rettitudine!»."
          },
          de: {
            lit: "Und als mein Vater sah, dass die Wasser des Flusses in die Quelle des Roten Meeres mündeten, sprach er zu Laman und sagte: O dass du diesem Fluss gleichen möchtest, der beständig in die Quelle aller Rechtschaffenheit fließt!",
            dyn: "Als mein Vater sah, wie die Wasser des Flusses in die Weite des Roten Meeres strömten, sagte er zu Laman: »Ach, wärst du doch wie dieser Fluss, der unaufhörlich der Quelle aller Rechtschaffenheit entgegenströmt!«"
          }
        }
      },
      {
        v: 10,
        en: "And he also spake unto Lemuel: O that thou mightest be like unto this valley, firm and steadfast, and immovable in keeping the commandments of the Lord!",
        refs: ["1nephi-2:9"],
        translations: {
          es: {
            lit: "Y también habló a Lemuel: ¡Oh, si fueses semejante a este valle, firme y constante, e inconmovible en guardar los mandamientos del Señor!",
            dyn: "Y también le dijo a Lemuel: «¡Ojalá fueras como este valle: firme, constante e inamovible en obedecer los mandamientos del Señor!»."
          },
          pt: {
            lit: "E também falou a Lemuel: Oh, pudesses tu ser semelhante a este vale, firme e constante, e inabalável em guardar os mandamentos do Senhor!",
            dyn: "E disse também a Lemuel: «Quem dera fosses como este vale: firme, constante e inabalável em guardar os mandamentos do Senhor!»."
          },
          fr: {
            lit: "Et il parla aussi à Lémuel : Oh, puisses-tu être semblable à cette vallée, ferme et constante, et inébranlable à garder les commandements du Seigneur !",
            dyn: "Il dit également à Lémuel : « Ah, puisses-tu être semblable à cette vallée : ferme, constant et inébranlable dans l'observation des commandements du Seigneur ! »"
          },
          it: {
            lit: "E parlò anche a Lemuele: Oh, potessi tu essere simile a questa valle, saldo e costante, e irremovibile nell'osservare i comandamenti del Signore!",
            dyn: "E disse anche a Lemuele: «Oh, fossi tu simile a questa valle: saldo, costante e incrollabile nell'osservare i comandamenti del Signore!»."
          },
          de: {
            lit: "Und er sprach auch zu Lemuel: O dass du diesem Tal gleichen möchtest, fest und standhaft und unerschütterlich im Halten der Gebote des Herrn!",
            dyn: "Und zu Lemuel sagte er: »Ach, wärst du doch wie dieses Tal: fest, standhaft und unerschütterlich darin, die Gebote des Herrn zu halten!«"
          }
        }
      },
      {
        v: 11,
        en: "Now this he spake because of the stiffneckedness of Laman and Lemuel; for behold they did murmur in many things against their father, because he was a visionary man, and had led them out of the land of Jerusalem, to leave the land of their inheritance, and their gold, and their silver, and their precious things, to perish in the wilderness. And this they said he had done because of the foolish imaginations of his heart.",
        refs: ["1nephi-2:4", "1nephi-2:12", "1nephi-2:18"],
        inlineRefs: [
          {
            en: "stiffneckedness",
            es: { lit: "dura cerviz", dyn: "terquedad" },
            pt: { lit: "obstinação", dyn: "teimosia" },
            fr: { lit: "roideur de cou", dyn: "obstination" },
            it: { lit: "caparbietà", dyn: "ostinazione" },
            de: { lit: "Halsstarrigkeit", dyn: "Sturheit" },
            refs: ["1nephi-2:12", "1nephi-2:18"]
          },
          {
            en: "leave the land of their inheritance",
            es: { lit: "dejar la tierra de su herencia", dyn: "abandonar sus tierras" },
            pt: { lit: "deixarem a terra de sua herança", dyn: "abandonar Jerusalém, suas terras" },
            fr: { lit: "laisser la terre de leur héritage", dyn: "abandonner leurs terres" },
            it: { lit: "lasciare la terra della loro eredità", dyn: "lasciare le loro terre" },
            de: { lit: "das Land ihres Erbteils", dyn: "ihr Erbland" },
            refs: ["1nephi-2:4"]
          }
        ],
        translations: {
          es: {
            lit: "Ahora bien, esto habló a causa de la dura cerviz de Lamán y Lemuel; porque he aquí, murmuraban en muchas cosas contra su padre, porque era un hombre visionario, y los había sacado de la tierra de Jerusalén para dejar la tierra de su herencia, y su oro, y su plata, y sus cosas preciosas, para perecer en el desierto. Y decían que había hecho esto a causa de las necias imaginaciones de su corazón.",
            dyn: "Les dijo esto por la terquedad de Lamán y Lemuel, pues se quejaban constantemente contra su padre: lo tachaban de visionario iluso por haberlos sacado de Jerusalén, obligándolos a abandonar sus tierras, su oro, su plata y sus bienes para ir a morir en el desierto, todo —según ellos— por las fantasías insensatas de su mente.",
            note: "El hebraísmo 'stiffneckedness' ('dura cerviz', metáfora del buey que se resiste al yugo) describe la obstinación voluntaria frente a la guía divina."
          },
          pt: {
            lit: "Ora, isto ele falou por causa da obstinação de Lamã e Lemuel; pois eis que murmuravam em muitas coisas contra seu pai, porque era um homem visionário e os havia tirado da terra de Jerusalém, para deixarem a terra de sua herança, e seu ouro, e sua prata, e suas coisas preciosas, para perecerem no deserto. E diziam que ele fizera isso por causa das tolas imaginações de seu coração.",
            dyn: "Ele falou assim por causa da teimosia de Lamã e Lemuel, pois murmuravam contra o pai em muitas coisas: diziam que ele era um homem visionário que os fizera abandonar Jerusalém, suas terras, seu ouro, sua prata e seus bens preciosos para morrerem no deserto — e afirmavam que tudo isso vinha das fantasias tolas do coração dele."
          },
          fr: {
            lit: "Or il dit cela à cause de la roideur de cou de Laman et de Lémuel ; car voici, ils murmuraient en beaucoup de choses contre leur père, parce qu'il était un homme visionnaire et les avait fait sortir du pays de Jérusalem, pour laisser la terre de leur héritage, et leur or, et leur argent, et leurs choses précieuses, pour périr dans le désert. Et ils disaient qu'il avait fait cela à cause des folles imaginations de son cœur.",
            dyn: "Il leur parla ainsi en raison de l'obstination de Laman et Lémuel, car ils ne cessaient de se plaindre de leur père : ils lui reprochaient d'être un homme visionnaire qui les avait entraînés hors de Jérusalem, leur faisant abandonner leurs terres, leur or, leur argent et leurs biens précieux pour périr dans le désert — tout cela, disaient-ils, par suite des rêveries insensées de son cœur."
          },
          it: {
            lit: "Ora egli disse questo a motivo della caparbietà di Laman e Lemuele; poiché ecco, mormoravano in molte cose contro il loro padre, perché era un uomo visionario e li aveva condotti fuori dal paese di Gerusalemme, per lasciare la terra della loro eredità, e il loro oro, e il loro argento, e le loro cose preziose, per perire nel deserto. E dicevano che aveva fatto questo a motivo delle folli immaginazioni del suo cuore.",
            dyn: "Egli parlò così a causa dell'ostinazione di Laman e Lemuele, poiché si lamentavano continuamente contro il padre: lo accusavano di essere un visionario che li aveva portati via da Gerusalemme, costringendoli a lasciare le loro terre, l'oro, l'argento e i beni preziosi per morire nel deserto — sostenendo che avesse agito spinto dalle folli fantasie del suo cuore."
          },
          de: {
            lit: "Nun sprach er dies wegen der Halsstarrigkeit Lamans und Lemuels; denn siehe, sie murrten in vielen Dingen gegen ihren Vater, weil er ein visionärer Mann war und sie aus dem Land Jerusalem geführt hatte, sodass sie das Land ihres Erbteils und ihr Gold und ihr Silber und ihre kostbaren Dinge verlassen mussten, um in der Wildnis umzukommen. Und sie sagten, er habe dies wegen der törichten Einbildungen seines Herzens getan.",
            dyn: "Das sagte er wegen der Sturheit Lamans und Lemuels, denn sie beklagten sich unablässig über ihren Vater: Sie warfen ihm vor, ein Träumer zu sein, der sie aus Jerusalem weggeführt und gezwungen habe, ihr Erbland, ihr Gold, ihr Silber und ihre Kostbarkeiten aufzugeben, um in der Wildnis zugrunde zu gehen — und behaupteten, er habe das aus den törichten Einbildungen seines Herzens heraus getan."
          }
        }
      },
      {
        v: 12,
        en: "And thus Laman and Lemuel, being the eldest, did murmur against their father. And they did murmur because they knew not the dealings of that God who had created them.",
        refs: ["1nephi-2:11", "1nephi-2:16"],
        translations: {
          es: {
            lit: "Y así Lamán y Lemuel, siendo los mayores, murmuraban contra su padre. Y murmuraban porque no conocían los tratos de aquel Dios que los había creado.",
            dyn: "De este modo, Lamán y Lemuel, por ser los hijos mayores, murmuraban contra su padre; y lo hacían porque no comprendían la manera de obrar del Dios que los había creado."
          },
          pt: {
            lit: "E assim Lamã e Lemuel, sendo os mais velhos, murmuravam contra seu pai. E murmuravam porque não conheciam os procedimentos daquele Deus que os havia criado.",
            dyn: "Assim, Lamã e Lemuel, sendo os mais velhos, murmuravam contra o pai; e murmuravam porque não conheciam o modo de agir do Deus que os havia criado."
          },
          fr: {
            lit: "Et ainsi Laman et Lémuel, étant les aînés, murmuraient contre leur père. Et ils murmuraient parce qu'ils ne connaissaient pas les voies de ce Dieu qui les avait créés.",
            dyn: "C'est ainsi que Laman et Lémuel, étant les aînés, murmuraient contre leur père ; et ils murmuraient parce qu'ils ignoraient la manière d'agir du Dieu qui les avait créés."
          },
          it: {
            lit: "E così Laman e Lemuele, essendo i maggiori, mormoravano contro il loro padre. E mormoravano perché non conoscevano l'operato di quel Dio che li aveva creati.",
            dyn: "Così Laman e Lemuele, essendo i figli maggiori, mormoravano contro il padre; e lo facevano perché non conoscevano il modo di agire di quel Dio che li aveva creati."
          },
          de: {
            lit: "Und so murrten Laman und Lemuel, da sie die Ältesten waren, gegen ihren Vater. Und sie murrten, weil sie die Handlungsweise jenes Gottes nicht kannten, der sie erschaffen hatte.",
            dyn: "So murrten Laman und Lemuel als die Ältesten gegen ihren Vater; und sie murrten, weil sie das Wirken jenes Gottes nicht kannten, der sie erschaffen hatte."
          }
        }
      },
      {
        v: 13,
        en: "Neither did they believe that Jerusalem, that great city, could be destroyed according to the words of the prophets. And they were like unto the Jews who were at Jerusalem, who sought to take away the life of my father.",
        refs: ["1nephi-1:4", "1nephi-1:13", "1nephi-1:20"],
        translations: {
          es: {
            lit: "Tampoco creían que Jerusalén, aquella gran ciudad, pudiese ser destruida según las palabras de los profetas. Y eran semejantes a los judíos que estaban en Jerusalén, quienes buscaban quitarle la vida a mi padre.",
            dyn: "Tampoco creían que Jerusalén, una ciudad tan imponente, pudiera ser destruida como anunciaban los profetas; en su incredulidad pensaban igual que los habitantes de Jerusalén que querían matar a mi padre."
          },
          pt: {
            lit: "Tampouco acreditavam que Jerusalém, aquela grande cidade, pudesse ser destruída segundo as palavras dos profetas. E eram semelhantes aos judeus que estavam em Jerusalém, os quais procuravam tirar a vida de meu pai.",
            dyn: "Tampouco acreditavam que Jerusalém, aquela grande cidade, pudesse ser destruída conforme as palavras dos profetas; pensavam exatamente como os judeus de Jerusalém que procuravam tirar a vida de meu pai."
          },
          fr: {
            lit: "Ils ne croyaient pas non plus que Jérusalem, cette grande ville, pût être détruite selon les paroles des prophètes. Et ils étaient semblables aux Juifs qui étaient à Jérusalem, qui cherchaient à ôter la vie à mon père.",
            dyn: "Ils ne croyaient pas non plus que Jérusalem, cette grande cité, pût être détruite comme l'annonçaient les prophètes ; ils ressemblaient aux habitants de Jérusalem qui cherchaient à ôter la vie à mon père."
          },
          it: {
            lit: "Né credevano che Gerusalemme, quella grande città, potesse essere distrutta secondo le parole dei profeti. Ed erano simili ai Giudei che erano a Gerusalemme, i quali cercavano di togliere la vita a mio padre.",
            dyn: "Né credevano che Gerusalemme, quella grande città, potesse essere distrutta secondo le parole dei profeti; si comportavano proprio come i Giudei di Gerusalemme che cercavano di uccidere mio padre."
          },
          de: {
            lit: "Auch glaubten sie nicht, dass Jerusalem, jene große Stadt, gemäß den Worten der Propheten zerstört werden könnte. Und sie glichen den Juden, die in Jerusalem waren, welche meinem Vater das Leben zu nehmen trachteten.",
            dyn: "Ebenso wenig glaubten sie, dass Jerusalem, jene mächtige Stadt, nach den Worten der Propheten zerstört werden könnte; sie glichen darin den Juden in Jerusalem, die meinem Vater nach dem Leben trachteten."
          }
        }
      },
      {
        v: 14,
        en: "And it came to pass that my father did speak unto them in the valley of Lemuel, with power, being filled with the Spirit, until their frames did shake before him. And he did confound them, that they durst not utter against him; wherefore, they did as he commanded them.",
        translations: {
          es: {
            lit: "Y aconteció que mi padre les habló en el valle de Lemuel, con poder, estando lleno del Espíritu, hasta que sus cuerpos temblaron delante de él. Y los confundió, de modo que no se atrevieron a hablar contra él; por tanto, hicieron como les mandó.",
            dyn: "Entonces mi padre les habló en el valle de Lemuel lleno del Espíritu y con tal autoridad espiritual que se estremecieron delante de él; los dejó sin palabras ni argumentos en su contra, de modo que obedecieron lo que les ordenó."
          },
          pt: {
            lit: "E aconteceu que meu pai lhes falou no vale de Lemuel, com poder, estando cheio do Espírito, até que seus corpos tremeram diante dele. E confundiu-os, de modo que não ousaram falar contra ele; portanto, fizeram como lhes ordenou.",
            dyn: "Então meu pai lhes falou no vale de Lemuel repleto do Espírito e com tal poder que eles tremeram diante dele; deixou-os sem resposta, sem ousarem replicar, e assim fizeram o que lhes ordenou."
          },
          fr: {
            lit: "Et il arriva que mon père leur parla dans la vallée de Lémuel, avec puissance, étant rempli de l'Esprit, jusqu'à ce que tout leur être tremblât devant lui. Et il les confondit, de sorte qu'ils n'osèrent rien dire contre lui ; c'est pourquoi ils firent ce qu'il leur commanda.",
            dyn: "Mon père leur parla alors dans la vallée de Lémuel, rempli de l'Esprit et avec une telle puissance qu'ils tremblèrent devant lui ; il les réduisit au silence au point qu'ils n'osèrent plus le contredire et firent ce qu'il leur commanda."
          },
          it: {
            lit: "E avvenne che mio padre parlò loro nella valle di Lemuele, con potere, essendo riempito dello Spirito, finché le loro membra tremarono davanti a lui. E li confuse, cosicché non osarono proferir parola contro di lui; pertanto fecero come egli comandò loro.",
            dyn: "Allora mio padre parlò loro nella valle di Lemuele, ricolmo dello Spirito e con tale potenza che tremarono davanti a lui; li mise a tacere al punto che non osarono più replicare e fecero quanto aveva comandato."
          },
          de: {
            lit: "Und es begab sich, dass mein Vater im Tal Lemuel mit Macht zu ihnen sprach, erfüllt vom Geist, bis ihre Glieder vor ihm bebten. Und er brachte sie zum Schweigen, sodass sie es nicht wagten, etwas gegen ihn zu äußern; darum taten sie, wie er ihnen gebot.",
            dyn: "Da sprach mein Vater im Tal Lemuel vom Geist erfüllt und mit solcher Vollmacht zu ihnen, dass sie am ganzen Leib vor ihm zitterten; er widerlegte sie so gründlich, dass sie kein Wort mehr gegen ihn vorzubringen wagten und taten, was er ihnen gebot."
          }
        }
      },
      {
        v: 15,
        en: "And my father dwelt in a tent.",
        translations: {
          es: {
            lit: "Y mi padre moró en una tienda.",
            dyn: "Y mi padre vivió en una tienda de campaña.",
            note: "Versículo breve de transición narrativa: marca el cambio definitivo de vida sedentaria en Jerusalén a vida nómada en el desierto."
          },
          pt: { lit: "E meu pai habitou em uma tenda.", dyn: "E meu pai passou a viver em uma tenda." },
          fr: { lit: "Et mon père demeura dans une tente.", dyn: "Et mon père habita sous une tente." },
          it: { lit: "E mio padre dimorò in una tenda.", dyn: "E mio padre visse in una tenda." },
          de: { lit: "Und mein Vater wohnte in einem Zelt.", dyn: "Und mein Vater wohnte fortan in einem Zelt." }
        }
      },
      {
        v: 16,
        en: "And it came to pass that I, Nephi, being exceedingly young, nevertheless being large in stature, and also having great desires to know of the mysteries of God, wherefore, I did cry unto the Lord; and behold he did visit me, and did soften my heart that I did believe all the words which had been spoken by my father; wherefore, I did not rebel against him like unto my brothers.",
        refs: ["1nephi-1:1", "1nephi-2:12", "1nephi-2:17"],
        inlineRefs: [
          {
            en: "mysteries of God",
            es: { lit: "misterios de Dios", dyn: "misterios de Dios" },
            pt: { lit: "mistérios de Deus", dyn: "mistérios de Deus" },
            fr: { lit: "mystères de Dieu", dyn: "mystères de Dieu" },
            it: { lit: "misteri di Dio", dyn: "misteri di Dio" },
            de: { lit: "Geheimnisse Gottes", dyn: "Geheimnisse Gottes" },
            refs: ["1nephi-1:1"]
          },
          {
            en: "soften my heart",
            es: { lit: "enterneció mi corazón", dyn: "ablandó mi corazón" },
            pt: { lit: "abrandou meu coração", dyn: "abrandou meu coração" },
            fr: { lit: "attendrit mon cœur", dyn: "adoucit mon cœur" },
            it: { lit: "intenerì il mio cuore", dyn: "intenerì il mio cuore" },
            de: { lit: "erweichte mein Herz", dyn: "machte mein Herz empfänglich" },
            refs: ["1nephi-2:17", "1nephi-2:19"]
          }
        ],
        translations: {
          es: {
            lit: "Y aconteció que yo, Nefi, siendo sumamente joven, sin embargo siendo grande de estatura, y teniendo también grandes deseos de conocer los misterios de Dios, por tanto clamé al Señor; y he aquí que él me visitó, y enterneció mi corazón de modo que creí todas las palabras que habían sido habladas por mi padre; por tanto, no me rebelé contra él como mis hermanos.",
            dyn: "Por mi parte, yo, Nefi, aunque era muy joven, tenía gran estatura y un profundo deseo de comprender los misterios de Dios; por eso acudí al Señor en oración. Él me visitó y ablandó mi corazón para que creyera todas las palabras que había dicho mi padre, y así no me rebelé contra él como lo hicieron mis hermanos."
          },
          pt: {
            lit: "E aconteceu que eu, Néfi, sendo extremamente jovem, contudo sendo grande em estatura, e tendo também grandes desejos de conhecer os mistérios de Deus, portanto clamei ao Senhor; e eis que ele me visitou e abrandou meu coração, de modo que acreditei em todas as palavras que haviam sido faladas por meu pai; portanto, não me rebelei contra ele como meus irmãos.",
            dyn: "Quanto a mim, Néfi, embora fosse muito jovem, tinha grande estatura e um intenso desejo de conhecer os mistérios de Deus; por isso clamei ao Senhor. Ele me visitou e abrandou meu coração para que eu acreditasse em todas as palavras de meu pai, e assim não me rebelei contra ele como fizeram meus irmãos."
          },
          fr: {
            lit: "Et il arriva que moi, Néphi, étant extrêmement jeune, néanmoins étant grand de stature, et ayant aussi un grand désir de connaître les mystères de Dieu, c'est pourquoi je criai au Seigneur ; et voici, il me visita et attendrit mon cœur de sorte que je crus toutes les paroles qui avaient été dites par mon père ; c'est pourquoi je ne me rebellai pas contre lui comme mes frères.",
            dyn: "Quant à moi, Néphi, bien que très jeune, j'étais de haute stature et animé d'un vif désir de connaître les mystères de Dieu ; c'est pourquoi j'invoquai le Seigneur. Il me visita et adoucit mon cœur afin que je croie toutes les paroles prononcées par mon père, de sorte que je ne me révoltai pas contre lui comme mes frères."
          },
          it: {
            lit: "E avvenne che io, Nefi, essendo estremamente giovane, nondimeno essendo grande di statura, e avendo anche grande desiderio di conoscere i misteri di Dio, pertanto gridai al Signore; ed ecco, egli mi visitò e intenerì il mio cuore cosicché credetti a tutte le parole che erano state dette da mio padre; pertanto non mi ribellai contro di lui come i miei fratelli.",
            dyn: "Quanto a me, Nefi, pur essendo giovanissimo, ero alto di statura e nutrivo un profondo desiderio di conoscere i misteri di Dio; perciò invocai il Signore. Egli mi visitò e intenerì il mio cuore affinché credessi a tutte le parole dette da mio padre, e così non mi ribellai contro di lui come fecero i miei fratelli."
          },
          de: {
            lit: "Und es begab sich, dass ich, Nephi, da ich überaus jung war, dennoch aber groß von Statur, und auch ein großes Verlangen hatte, die Geheimnisse Gottes zu erkennen, darum zum Herrn rief; und siehe, er suchte mich heim und erweichte mein Herz, sodass ich alle Worte glaubte, die von meinem Vater gesprochen worden waren; darum lehnte ich mich nicht gegen ihn auf wie meine Brüder.",
            dyn: "Ich, Nephi, war zwar noch sehr jung, aber von kräftiger Statur und hatte ein tiefes Verlangen, die Geheimnisse Gottes zu erkennen; darum rief ich im Gebet zum Herrn. Er besuchte mich und machte mein Herz empfänglich, sodass ich allen Worten glaubte, die mein Vater gesprochen hatte, und mich nicht wie meine Brüder gegen ihn auflehnte."
          }
        }
      },
      {
        v: 17,
        en: "And I spake unto Sam, making known unto him the things which the Lord had manifested unto me by his Holy Spirit. And it came to pass that he believed in my words.",
        refs: ["1nephi-2:16"],
        translations: {
          es: {
            lit: "Y hablé a Sam, dándole a conocer las cosas que el Señor me había manifestado por su Santo Espíritu. Y aconteció que creyó en mis palabras.",
            dyn: "Luego hablé con mi hermano Sam y le conté todo lo que el Señor me había revelado mediante su Santo Espíritu; y él creyó en mis palabras."
          },
          pt: {
            lit: "E falei a Sam, dando-lhe a conhecer as coisas que o Senhor me havia manifestado por seu Santo Espírito. E aconteceu que ele acreditou em minhas palavras.",
            dyn: "Falei então a Sam, compartilhando com ele o que o Senhor me havia revelado por meio de seu Santo Espírito; e ele acreditou em minhas palavras."
          },
          fr: {
            lit: "Et je parlai à Sam, lui faisant connaître les choses que le Seigneur m'avait manifestées par son Saint-Esprit. Et il arriva qu'il crut en mes paroles.",
            dyn: "Je parlai ensuite à Sam et lui fis connaître ce que le Seigneur m'avait révélé par son Saint-Esprit ; et il crut à mes paroles."
          },
          it: {
            lit: "E parlai a Sam, facendogli conoscere le cose che il Signore mi aveva manifestato mediante il suo Santo Spirito. E avvenne che egli credette alle mie parole.",
            dyn: "Parlai poi a Sam, raccontandogli ciò che il Signore mi aveva rivelato per mezzo del suo Santo Spirito; ed egli credette alle mie parole."
          },
          de: {
            lit: "Und ich sprach zu Sam und tat ihm die Dinge kund, die der Herr mir durch seinen Heiligen Geist offenbart hatte. Und es begab sich, dass er meinen Worten glaubte.",
            dyn: "Daraufhin sprach ich mit Sam und erzählte ihm alles, was der Herr mir durch seinen Heiligen Geist offenbart hatte; und er glaubte meinen Worten."
          }
        }
      },
      {
        v: 18,
        en: "But, behold, Laman and Lemuel would not hearken unto my words; and being grieved because of the hardness of their hearts I cried unto the Lord for them.",
        refs: ["1nephi-2:11", "1nephi-2:19"],
        translations: {
          es: {
            lit: "Mas he aquí, Lamán y Lemuel no quisieron escuchar mis palabras; y afligido a causa de la dureza de sus corazones, clamé al Señor por ellos.",
            dyn: "En cambio, Lamán y Lemuel se negaron a escucharme; profundamente entristecido por la dureza de su corazón, oré al Señor intercediendo por ellos."
          },
          pt: {
            lit: "Mas eis que Lamã e Lemuel não quiseram dar ouvidos às minhas palavras; e aflito por causa da dureza de seus corações, clamei ao Senhor por eles.",
            dyn: "Lamã e Lemuel, porém, não quiseram dar ouvidos às minhas palavras; entristecido pela dureza de coração deles, orei ao Senhor intercedendo por eles."
          },
          fr: {
            lit: "Mais voici, Laman et Lémuel ne voulurent pas écouter mes paroles ; et affligé à cause de la dureté de leur cœur, je criai au Seigneur pour eux.",
            dyn: "En revanche, Laman et Lémuel refusèrent d'écouter mes paroles ; attristé par l'endurcissement de leur cœur, je priai le Seigneur en leur faveur."
          },
          it: {
            lit: "Ma ecco, Laman e Lemuele non vollero dare ascolto alle mie parole; e afflitto a motivo della durezza dei loro cuori, gridai al Signore per loro.",
            dyn: "Ma Laman e Lemuele non vollero ascoltare le mie parole; addolorato per la durezza del loro cuore, pregai il Signore intercedendo per loro."
          },
          de: {
            lit: "Aber siehe, Laman und Lemuel wollten nicht auf meine Worte hören; und betrübt wegen der Härte ihrer Herzen rief ich für sie zum Herrn.",
            dyn: "Doch Laman und Lemuel wollten nicht auf meine Worte hören; tief betrübt über ihre Herzenshärte betete ich für sie zum Herrn."
          }
        }
      },
      {
        v: 19,
        en: "And it came to pass that the Lord spake unto me, saying: Blessed art thou, Nephi, because of thy faith, for thou hast sought me diligently, with lowliness of heart.",
        refs: ["1nephi-1:20", "1nephi-2:20"],
        translations: {
          es: {
            lit: "Y aconteció que el Señor me habló, diciendo: Bendito eres, Nefi, a causa de tu fe, porque me has buscado diligentemente, con humildad de corazón.",
            dyn: "Entonces el Señor me respondió: «Bendito seas, Nefi, por tu fe, porque me has buscado con diligencia y con un corazón humilde»."
          },
          pt: {
            lit: "E aconteceu que o Senhor falou comigo, dizendo: Bendito és tu, Néfi, por causa de tua fé, pois me buscaste diligentemente, com humildade de coração.",
            dyn: "Então o Senhor me falou, dizendo: «Abençoado és tu, Néfi, por causa da tua fé, pois me buscaste com diligência e humildade de coração»."
          },
          fr: {
            lit: "Et il arriva que le Seigneur me parla, disant : Tu es béni, Néphi, à cause de ta foi, car tu m'as cherché diligemment, avec humilité de cœur.",
            dyn: "Alors le Seigneur me parla et dit : « Tu es béni, Néphi, en raison de ta foi, car tu m'as cherché avec diligence et humilité de cœur. »"
          },
          it: {
            lit: "E avvenne che il Signore mi parlò, dicendo: Benedetto sei tu, Nefi, a motivo della tua fede, poiché mi hai cercato diligentemente, con umiltà di cuore.",
            dyn: "Allora il Signore mi parlò e disse: «Benedetto sei tu, Nefi, per la tua fede, poiché mi hai cercato con diligenza e umiltà di cuore»."
          },
          de: {
            lit: "Und es begab sich, dass der Herr zu mir sprach und sagte: Gesegnet bist du, Nephi, wegen deines Glaubens, denn du hast mich eifrig gesucht, mit Demut des Herzens.",
            dyn: "Da sprach der Herr zu mir: »Gesegnet bist du, Nephi, um deines Glaubens willen, denn du hast mich eifrig und mit demütigem Herzen gesucht.«"
          }
        }
      },
      {
        v: 20,
        en: "And inasmuch as ye shall keep my commandments, ye shall prosper, and shall be led to a land of promise; yea, even a land which I have prepared for you; yea, a land which is choice above all other lands.",
        refs: ["1nephi-0:2", "1nephi-2:21", "1nephi-2:22"],
        inlineRefs: [
          {
            en: "inasmuch as ye shall keep my commandments, ye shall prosper",
            es: { lit: "en cuanto guardéis mis mandamientos, prosperaréis", dyn: "En la medida en que obedezcan mis mandamientos, prosperarán" },
            pt: { lit: "na medida em que guardardes os meus mandamentos, prosperareis", dyn: "Na medida em que guardarem os meus mandamentos, vocês prosperarão" },
            fr: { lit: "dans la mesure où vous garderez mes commandements, vous prospérerez", dyn: "Dans la mesure où vous garderez mes commandements, vous prospérerez" },
            it: { lit: "nella misura in cui osserverete i miei comandamenti, prospererete", dyn: "Nella misura in cui osserverete i miei comandamenti, prospererete" },
            de: { lit: "insofern ihr meine Gebote haltet, werdet ihr gedeihen", dyn: "In dem Maße, wie ihr meine Gebote haltet, wird es euch wohlergehen" },
            refs: ["1nephi-2:21", "1nephi-2:22"]
          },
          {
            en: "land of promise",
            es: { lit: "tierra de promisión", dyn: "tierra prometida" },
            pt: { lit: "terra de promissão", dyn: "terra prometida" },
            fr: { lit: "terre de promission", dyn: "terre promise" },
            it: { lit: "terra di promessa", dyn: "terra promessa" },
            de: { lit: "verheißenes Land", dyn: "verheißenes Land" },
            refs: ["1nephi-0:2"]
          }
        ],
        translations: {
          es: {
            lit: "Y en cuanto guardéis mis mandamientos, prosperaréis, y seréis conducidos a una tierra de promisión; sí, una tierra que he preparado para vosotros; sí, una tierra que es escogida sobre todas las demás tierras.",
            dyn: "«En la medida en que obedezcan mis mandamientos, prosperarán y serán guiados hacia una tierra prometida: una tierra que he preparado especialmente para ustedes, escogida por encima de todas las demás».",
            note: "Promesa central del convenio del Libro de Mormón ('inasmuch as ye shall keep my commandments, ye shall prosper'), repetida a lo largo de toda la obra."
          },
          pt: {
            lit: "E na medida em que guardardes os meus mandamentos, prosperareis e sereis conduzidos a uma terra de promissão; sim, uma terra que preparei para vós; sim, uma terra que é escolhida acima de todas as outras terras.",
            dyn: "«Na medida em que guardarem os meus mandamentos, vocês prosperarão e serão guiados a uma terra prometida — uma terra que preparei para vocês, escolhida acima de todas as outras terras»."
          },
          fr: {
            lit: "Et dans la mesure où vous garderez mes commandements, vous prospérerez et serez conduits vers une terre de promission ; oui, une terre que j'ai préparée pour vous ; oui, une terre qui est choisie par-dessus toutes les autres terres.",
            dyn: "« Dans la mesure où vous garderez mes commandements, vous prospérerez et serez conduits vers une terre promise : une terre que j'ai préparée pour vous, choisie au-dessus de toutes les autres terres. »"
          },
          it: {
            lit: "E nella misura in cui osserverete i miei comandamenti, prospererete e sarete condotti verso una terra di promessa; sì, una terra che ho preparato per voi; sì, una terra che è scelta sopra tutte le altre terre.",
            dyn: "«Nella misura in cui osserverete i miei comandamenti, prospererete e sarete guidati verso una terra promessa: una terra che ho preparato per voi, scelta al di sopra di tutte le altre terre»."
          },
          de: {
            lit: "Und insofern ihr meine Gebote haltet, werdet ihr gedeihen und in ein verheißenes Land geführt werden; ja, ein Land, das ich für euch bereitet habe; ja, ein Land, das vor allen anderen Ländern erwählt ist.",
            dyn: "»In dem Maße, wie ihr meine Gebote haltet, wird es euch wohlergehen und ihr werdet in ein verheißenes Land geführt werden — ein Land, das ich für euch bereitet habe und das vor allen anderen Ländern auserwählt ist.«"
          }
        }
      },
      {
        v: 21,
        en: "And inasmuch as thy brethren shall rebel against thee, they shall be cut off from the presence of the Lord.",
        refs: ["1nephi-2:20", "1nephi-2:23"],
        translations: {
          es: {
            lit: "Y en cuanto tus hermanos se rebelen contra ti, serán cortados de la presencia del Señor.",
            dyn: "«Y en la medida en que tus hermanos se rebelen contra ti, quedarán separados de la presencia del Señor»."
          },
          pt: {
            lit: "E na medida em que teus irmãos se rebelarem contra ti, serão cortados da presença do Senhor.",
            dyn: "«E na medida em que teus irmãos se rebelarem contra ti, serão afastados da presença do Senhor»."
          },
          fr: {
            lit: "Et dans la mesure où tes frères se rebelleront contre toi, ils seront retranchés de la présence du Seigneur.",
            dyn: "« Et dans la mesure où tes frères se révolteront contre toi, ils seront retranchés de la présence du Seigneur. »"
          },
          it: {
            lit: "E nella misura in cui i tuoi fratelli si ribelleranno contro di te, saranno recisi dalla presenza del Signore.",
            dyn: "«E nella misura in cui i tuoi fratelli si ribelleranno contro di te, saranno esclusi dalla presenza del Signore»."
          },
          de: {
            lit: "Und insofern deine Brüder sich gegen dich auflehnen, werden sie von der Gegenwart des Herrn abgeschnitten werden.",
            dyn: "»Und in dem Maße, wie sich deine Brüder gegen dich auflehnen, werden sie von der Gegenwart des Herrn abgeschnitten sein.«"
          }
        }
      },
      {
        v: 22,
        en: "And inasmuch as thou shalt keep my commandments, thou shalt be made a ruler and a teacher over thy brethren.",
        refs: ["1nephi-2:20"],
        translations: {
          es: {
            lit: "Y en cuanto guardes mis mandamientos, serás hecho gobernante y maestro sobre tus hermanos.",
            dyn: "«Y si te mantienes fiel a mis mandamientos, serás constituido gobernante y maestro sobre tus hermanos»."
          },
          pt: {
            lit: "E na medida em que guardares os meus mandamentos, serás feito governante e mestre sobre teus irmãos.",
            dyn: "«E se guardares os meus mandamentos, serás constituído governante e mestre sobre teus irmãos»."
          },
          fr: {
            lit: "Et dans la mesure où tu garderas mes commandements, tu seras établi gouverneur et instructeur sur tes frères.",
            dyn: "« Et si tu gardes mes commandements, tu seras établi dirigeant et instructeur sur tes frères. »"
          },
          it: {
            lit: "E nella misura in cui osserverai i miei comandamenti, sarai fatto governante e maestro sopra i tuoi fratelli.",
            dyn: "«E se osserverai i miei comandamenti, sarai costituito governante e maestro sopra i tuoi fratelli»."
          },
          de: {
            lit: "Und insofern du meine Gebote hältst, wirst du zum Herrscher und Lehrer über deine Brüder gemacht werden.",
            dyn: "»Und wenn du meine Gebote hältst, wirst du zum Herrscher und Lehrer über deine Brüder eingesetzt werden.«"
          }
        }
      },
      {
        v: 23,
        en: "For behold, in that day that they shall rebel against me, I will curse them even with a sore curse, and they shall have no power over thy seed except they shall rebel against me also.",
        refs: ["1nephi-2:21", "1nephi-2:24"],
        translations: {
          es: {
            lit: "Porque he aquí, en el día en que se rebelen contra mí, los maldeciré con una penosa maldición, y no tendrán poder sobre tu posteridad a menos que esta se rebele contra mí también.",
            dyn: "«Porque el día en que se rebelen contra mí, recibirán una dura maldición y no tendrán poder alguno sobre tus descendientes, a menos que tus descendientes también se rebelen contra mí»."
          },
          pt: {
            lit: "Pois eis que, no dia em que se rebelarem contra mim, eu os amaldiçoarei com uma severa maldição, e não terão poder sobre a tua semente, a menos que ela também se rebele contra mim.",
            dyn: "«Pois no dia em que se rebelarem contra mim, eu os amaldiçoarei severamente, e não terão poder algum sobre os teus descendentes, a não ser que estes também se rebelem contra mim»."
          },
          fr: {
            lit: "Car voici, le jour où ils se rebelleront contre moi, je les maudirai d'une pénible malédiction, et ils n'auront aucun pouvoir sur ta postérité, à moins qu'elle ne se rebelle aussi contre moi.",
            dyn: "« Car le jour où ils se révolteront contre moi, je les frapperai d'une sévère malédiction et ils n'auront aucun pouvoir sur ta descendance, à moins que celle-ci ne se révolte aussi contre moi. »"
          },
          it: {
            lit: "Poiché ecco, nel giorno in cui si ribelleranno contro di me, li maledirò con una dolorosa maledizione, e non avranno alcun potere sulla tua progenie, a meno che anch'essa non si ribelli contro di me.",
            dyn: "«Poiché nel giorno in cui si ribelleranno contro di me, li colpirò con una severa maledizione ed essi non avranno alcun potere sui tuoi discendenti, a meno che anche questi non si ribellino contro di me»."
          },
          de: {
            lit: "Denn siehe, an dem Tag, da sie sich gegen mich auflehnen, werde ich sie mit einem schweren Fluch verfluchen, und sie werden keine Macht über deine Nachkommen haben, es sei denn, diese lehnen sich ebenfalls gegen mich auf.",
            dyn: "»Denn an dem Tag, an dem sie sich gegen mich auflehnen, werde ich sie mit einem schweren Fluch belegen, und sie werden keinerlei Macht über deine Nachkommen haben, es sei denn, deine Nachkommen lehnen sich ebenfalls gegen mich auf.«"
          }
        }
      },
      {
        v: 24,
        en: "And if it so be that they rebel against me, they shall be a scourge unto thy seed, to stir them up in the ways of remembrance.",
        refs: ["1nephi-2:23"],
        translations: {
          es: {
            lit: "Y si acontece que se rebelan contra mí, serán un azote para tu posteridad, para estimularla en las vías del recuerdo.",
            dyn: "«Y si llegan a rebelarse contra mí, servirán de advertencia y estímulo para tus descendientes, a fin de recordarles que deben volver al Señor»."
          },
          pt: {
            lit: "E se acontecer que se rebelem contra mim, serão um açoite para a tua semente, para incitá-la nos caminhos da lembrança.",
            dyn: "«E se vierem a se rebelar contra mim, servirão de advertência para os teus descendentes, despertando-os para que se lembrem do Senhor»."
          },
          fr: {
            lit: "Et s'il arrive qu'ils se rebellent contre moi, ils seront un fléau pour ta postérité, pour l'exciter dans les voies du souvenir.",
            dyn: "« Et s'ils viennent à se révolter contre moi, ils serviront d'aiguillon à ta descendance pour la rappeler au souvenir du Seigneur. »"
          },
          it: {
            lit: "E se avverrà che si ribellino contro di me, saranno un flagello per la tua progenie, per stimolarla nelle vie del ricordo.",
            dyn: "«E se si ribelleranno contro di me, serviranno da sprone per i tuoi discendenti, affinché si ricordino del Signore»."
          },
          de: {
            lit: "Und wenn es so ist, dass sie sich gegen mich auflehnen, werden sie eine Geißel für deine Nachkommen sein, um sie auf den Wegen des Erinnerns anzuspornen.",
            dyn: "»Und wenn sie sich gegen mich auflehnen, werden sie deinen Nachkommen ein Mahnmal und Ansporn sein, um sie wieder an den Herrn zu erinnern.«"
          }
        }
      }
    ]
  }
];
