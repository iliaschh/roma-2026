/* ============================================================
   DÍA 2 — MARTES 14 — COLISEO + PARQUE ARQUEOLÓGICO + TRASTEVERE
   El Tour 2 está dividido en tres minitours con sus puntos:
     2.1 El corazón del Foro
     2.2 La Vía Sacra alta
     2.3 El Palatino
   Si tu My Maps agrupa los puntos de otra forma, basta con
   mover los objetos entre los arrays "places" de cada minitour.
   ============================================================ */

window.ROMA_DATA.push({
  day: 2,
  title: "Día 2",
  date: "Martes 14",
  subtitle: "Coliseo, Foro y Trastevere",
  tours: [
    {
      id: "d2-principal",
      kicker: "Visita principal",
      nombre: "Coliseo",
      descripcion: "El anfiteatro más famoso del mundo. Reserva de tiempo generosa: es la visita estrella del día.",
      minitours: [],
      places: [
        {
          id: "coliseo",
          nombre: "Coliseo",
          tipo: "Anfiteatro",
          dia: 2,
          tour: "Coliseo",
          resumenCorto: "El Anfiteatro Flavio: la mayor máquina de espectáculos de la Antigüedad, levantada por Vespasiano sobre el lago privado de Nerón y capaz de acoger a unas 50.000 personas.",
          datoClave: "Su nombre oficial es Anfiteatro Flavio. «Coliseo» viene probablemente del Coloso, la estatua gigante de bronce de Nerón que se alzaba al lado, no del tamaño del edificio.",
          queMirar: "El hipogeo (los sótanos bajo la arena), los números romanos grabados sobre los arcos de entrada, los agujeros que dejó el expolio de las grapas de bronce, y la sección de gradas reconstruida para imaginar el conjunto.",
          mitoOLeyenda: "La imagen de miles de cristianos martirizados sistemáticamente en la arena es tradición piadosa más que hecho documentado: no hay evidencia firme de ejecuciones masivas de cristianos aquí en concreto. Hubo ejecuciones públicas, sí, pero el Coliseo como gran altar del martirio es una construcción posterior.",
          textoNarrativo: [
            "Imagina que estás aquí en el verano del año 80 después de Cristo. El emperador Tito inaugura el edificio con cien días de juegos. Sobre tu cabeza, un toldo gigantesco —el velario— manejado por marineros de la flota imperial te protege del sol. A tu alrededor, unas cincuenta mil personas, sentadas estrictamente por clase social: senadores abajo, mujeres y pobres arriba del todo. Huele a comida, a sudor, a azafrán perfumado que se rocía sobre la multitud. Y abajo, en la arena dorada, un hombre espera a que se abra una trampilla sin saber qué saldrá de ella: ¿un leopardo?, ¿un gladiador?, ¿un decorado de bosque entero que emerge desde los sótanos? Eso era el Coliseo: la máquina de espectáculos más sofisticada que el mundo había visto, y que en muchos sentidos no volvió a ver hasta el siglo XX.",
            "Para entender por qué existe, hay que entender sobre qué está construido. Tras el gran incendio del 64, Nerón se apropió de un enorme trozo del centro de Roma para construirse la Domus Aurea, un palacio con lago artificial privado incluido. Cuando Nerón cayó y se suicidó, la nueva dinastía, los Flavios, necesitaba borrar su memoria y ganarse al pueblo. Vespasiano tuvo un golpe de genio político: drenó el lago privado del tirano y construyó en su lugar un estadio para el pueblo. El mensaje no podía ser más claro: donde uno solo se divertía, ahora se divierte Roma entera. Se financió, además, con el botín del saqueo de Jerusalén del año 70. Empezado hacia el 72, inaugurado por Tito en el 80 y rematado por Domiciano, el edificio es propaganda pura convertida en travertino: ochenta arcos de entrada numerados que permitían llenar y vaciar el aforo en minutos, cuatro pisos, y bajo la arena un laberinto de dos niveles —el hipogeo— con jaulas, montacargas y trampillas movidas a fuerza de brazos y contrapesos.",
            "¿Y los cristianos? Aquí conviene ser honestos. La imagen de multitudes de mártires devorados por leones en esta arena es enormemente poderosa, pero los historiadores no han encontrado evidencia firme de ejecuciones masivas de cristianos en el Coliseo en concreto; los martirios documentados de Roma ocurrieron sobre todo en otros lugares, como los circos. La tradición del Coliseo como santuario de mártires creció siglos después y, paradójicamente, fue su salvación: en el siglo XVIII el papa Benedicto XIV lo consagró a la Pasión de Cristo, frenando su uso como cantera. Porque ese había sido su destino durante siglos: tras los terremotos —especialmente el de 1349, que derribó todo el lado sur—, el Coliseo se convirtió en la ferretería y cantera de Roma. Sus bloques viajaron al palacio Farnesio, al palacio de la Cancillería y a media ciudad. Los miles de agujeros que ves en la piedra son las cicatrices del expolio: ahí estaban las grapas de bronce que unían los bloques, arrancadas para fundir el metal.",
            "Cuando estés dentro, haz tres cosas. Primero, mira los números romanos aún grabados sobre algunos arcos exteriores: eran las «puertas de embarque» que figuraban en la tésera de cada espectador. Segundo, asómate al hipogeo y piensa que ese laberinto hoy descubierto estaba entonces oculto bajo la madera y la arena, funcionando como la tramoya de un teatro gigante: los animales aparecían en escena como por magia. Y tercero, busca la gran cruz y el sector de gradas reconstruido, y multiplica mentalmente esas gradas por todo el anillo.",
            "Una última cosa sobre el nombre. Oficialmente esto es el Anfiteatro Flavio. «Coliseo» no viene de su tamaño colosal, sino —según la interpretación más aceptada— del Coloso: la estatua de bronce de más de treinta metros que Nerón se había dedicado a sí mismo y que se alzaba aquí al lado, reconvertida en dios Sol. La estatua desapareció hace siglos; su nombre se comió al del edificio. Un monje del siglo VIII, quizá Beda, dejó escrita una profecía: «Mientras el Coliseo siga en pie, Roma seguirá en pie; cuando caiga el Coliseo, caerá Roma; y cuando caiga Roma, caerá el mundo». De momento, aguanta."
          ]
        },
        {
          id: "arco-constantino",
          nombre: "Arco de Constantino",
          tipo: "Arco triunfal",
          dia: 2,
          tour: "Coliseo",
          resumenCorto: "El mayor arco triunfal de Roma, levantado en el 315 para celebrar la victoria de Constantino... y decorado en gran parte con piezas recicladas de emperadores anteriores.",
          datoClave: "Gran parte de sus relieves y estatuas fueron arrancados de monumentos de Trajano, Adriano y Marco Aurelio. Es reciclaje imperial a la vista de todos.",
          queMirar: "Compara los relieves antiguos reutilizados (finos, clásicos) con los tallados en el siglo IV (figuras más toscas y rechonchas): la diferencia de estilo salta a la vista y cuenta una época entera.",
          mitoOLeyenda: "Celebra la batalla del Puente Milvio (312), antes de la cual, según cuentan los autores cristianos, Constantino vio una señal en el cielo con la frase «con este signo vencerás». La inscripción del arco, más prudente, habla solo de «inspiración de la divinidad», sin decir cuál.",
          textoNarrativo: [
            "Este arco es un truco de magia imperial, y cuando sepas dónde mirar, no podrás dejar de verlo. Estamos en el año 315. Constantino acaba de ganar una guerra civil brutal: en la batalla del Puente Milvio, su rival Majencio terminó ahogado en el Tíber con su ejército. El Senado le dedica el arco triunfal más grande de Roma. Pero hay prisa, el imperio lleva un siglo de crisis y los grandes talleres de escultores ya no son lo que eran. ¿La solución? Reciclar. Los constructores desmontaron relieves y estatuas de monumentos de los emperadores «buenos» del siglo II —Trajano, Adriano, Marco Aurelio— y los incrustaron aquí, retocando alguna cabeza para que pareciera Constantino.",
            "Ahora haz la prueba, porque se ve a simple vista. Los medallones redondos y los grandes paneles superiores son piezas antiguas recicladas: figuras elegantes, proporcionadas, con pliegues de ropa que parecen tela de verdad. Justo debajo, las franjas talladas en época de Constantino: personajes más bajitos, cabezones, alineados en filas rígidas como fichas. Durante siglos se leyó esa diferencia como pura decadencia; hoy los historiadores del arte lo ven también como un cambio de lenguaje: menos naturalismo, más jerarquía, el estilo que anuncia el arte medieval. Sea como sea, tienes delante dos mundos artísticos en el mismo muro, a un metro de distancia.",
            "Y luego está lo que el arco no se atreve a decir. Según los escritores cristianos, antes de la batalla Constantino vio una señal en el cielo —la tradición más famosa dice que con las palabras «con este signo vencerás»— y mandó pintar el símbolo de Cristo en los escudos. ¿Ocurrió de verdad? Imposible saberlo: las fuentes son posteriores y no se ponen de acuerdo ni en los detalles. Lo delicioso es la inscripción del propio arco, arriba del todo: atribuye la victoria a «instinctu divinitatis», la inspiración de la divinidad... sin especificar cuál. Roma seguía siendo mayoritariamente pagana, y el Senado eligió unas palabras que valían para todos los dioses. Es posiblemente la ambigüedad diplomática más famosa de la historia de Roma, grabada en piedra a cuatro metros de altura.",
            "Piensa en lo que marca este arco: el emperador que celebró aquí su triunfo legalizó el cristianismo, fundó Constantinopla y empezó a vaciar Roma de poder. Los arcos triunfales llevaban siglos contando victorias; este, sin querer, cuenta una despedida."
          ]
        }
      ]
    },
    {
      id: "tour-2",
      kicker: "Tour 2",
      nombre: "Parque Arqueológico",
      descripcion: "Foro Romano y Palatino en tres minitours: el corazón político del Foro, la subida de la Vía Sacra y la colina de los palacios.",
      minitours: [
        {
          id: "mt-2-1",
          nombre: "Minitour 2.1 · El corazón del Foro",
          descripcion: "La plaza política de Roma: Senado, tribunas, templos del Estado y la casa de las Vestales.",
          places: [
            {
              id: "foro-romano",
              nombre: "El Foro Romano — visión general",
              tipo: "Sitio arqueológico",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.1",
              resumenCorto: "El corazón político, religioso y judicial de Roma durante más de mil años: un valle pantanoso drenado que se convirtió en el centro del mundo. Escucha esta introducción al entrar y luego recorre los puntos uno a uno.",
              datoClave: "Todo empezó con una obra de fontanería: la Cloaca Máxima, el gran desagüe atribuido a los reyes etruscos, secó el pantano entre colinas y lo hizo edificable. Aún funciona.",
              queMirar: "Antes de nada, oriéntate: la Via Sacra atraviesa el valle de punta a punta. A un extremo, el Capitolio; al otro, el Arco de Tito y el Coliseo. Todos los puntos del minitour cuelgan de esa calle.",
              mitoOLeyenda: "El Lapis Niger, una losa de piedra negra, marcaba un lugar tan antiguo que los propios romanos ya no sabían qué era: la tradición decía que la tumba de Rómulo. Bajo ella apareció una de las inscripciones latinas más antiguas conocidas, aún no descifrada del todo.",
              textoNarrativo: [
                "Si ahora miras a tu alrededor, lo que estás viendo no es solo piedra: es el suelo donde se decidió, durante siglos, el destino de millones de personas que jamás pisaron Roma. En este valle pequeño y hoy caótico de columnas rotas se declararon guerras, se proclamaron leyes, se juzgó, se enterró, se mintió y se gobernó medio mundo. Cicerón pronunció aquí sus discursos. El cuerpo de Julio César fue incinerado aquí por una multitud fuera de sí. Los generales triunfantes desfilaban por la calle que quizá estés pisando, la Via Sacra, la calle más importante de la historia de Occidente.",
                "Y sin embargo, todo empezó con un pantano. Hacia el siglo VIII antes de Cristo, esto era una hondonada húmeda e insalubre entre aldeas de cabañas encaramadas a las colinas, usada como cementerio. El Foro nace de una obra de fontanería: la Cloaca Máxima, el gran canal de drenaje que la tradición atribuye a los reyes etruscos de Roma, secó el valle y lo volvió edificable. Piensa en ello: el centro del mundo antiguo existe gracias a una alcantarilla. Que, por cierto, todavía funciona, veintisiete siglos después.",
                "¿Y cómo acabó todo esto enterrado? Cuando el imperio se apagó, el Foro se fue hundiendo bajo sedimentos y escombros, y en el Renacimiento era un pastizal llamado Campo Vaccino, el campo de las vacas, donde los mármoles asomaban del barro y los papas los cosechaban como cantera. Los viajeros del Grand Tour dibujaban vacas pastando entre las columnas. Las excavaciones sistemáticas no empezaron hasta el siglo XIX, y en muchos rincones siguen. Ese es el arco completo de este lugar: pantano, centro del universo, pastizal, y ahora esto: un libro de piedra abierto por todas sus páginas a la vez.",
                "Un consejo antes de empezar el recorrido punto a punto: no intentes reconstruirlo todo. Elige un detalle en cada parada —una inscripción, una grieta, un umbral gastado— y pregúntate quién lo tocó. En el Foro, la emoción no está en los edificios: está en la certeza de que por este metro cuadrado pasó todo el mundo antiguo."
              ]
            },
            {
              id: "curia-julia",
              nombre: "Curia Julia y Lapis Niger",
              tipo: "Edificio del Senado",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.1",
              resumenCorto: "La sede del Senado romano, empezada por Julio César, y a su lado la misteriosa piedra negra que los propios romanos ya no sabían interpretar.",
              datoClave: "La Curia sobrevivió casi intacta porque en el siglo VII se convirtió en iglesia. Dentro se conserva el suelo original de mármoles de colores del siglo III.",
              queMirar: "La sobriedad exterior de ladrillo frente al lujo del pavimento interior; las tres gradas laterales donde se sentaban unos 300 senadores; y fuera, la zona del Lapis Niger.",
              mitoOLeyenda: "Ojo al malentendido más famoso del Foro: a César NO lo mataron aquí. Fue asesinado en la Curia de Pompeyo, en el Campo de Marte, donde el Senado se reunía temporalmente porque este edificio estaba en obras... precisamente por orden suya.",
              textoNarrativo: [
                "Ese edificio de ladrillo, alto y serio como un granero, es probablemente la sala de reuniones más importante de la historia. Es la Curia, la sede del Senado de Roma. Y que siga en pie, con su techo y sus puertas, es un pequeño milagro con explicación de siempre: en el siglo VII se convirtió en iglesia, y nadie derriba una iglesia. Lo que ves es la versión que empezó Julio César y que Diocleciano reconstruyó tras un incendio en el siglo III; las puertas de bronce originales, por cierto, siguen existiendo: se las llevaron en el siglo XVII a la basílica de San Juan de Letrán, donde aún giran sobre sus goznes.",
                "Entra si está abierta, porque el interior sorprende: un espacio desnudo, casi moderno, con un suelo espectacular de mármoles verdes y morados incrustados en dibujos geométricos, el original del siglo III. A los lados, tres gradas bajas de piedra: ahí se sentaban unos trescientos senadores, en bancos de madera, cara a cara como en un parlamento británico. Sin micrófonos, sin papeles obligatorios: la política romana era voz, memoria y teatro. Desde esas gradas se declaró la guerra a Cartago, se debatió el destino de provincias enteras y se aduló a emperadores a los que todos temían.",
                "Y aquí, el error que todo el mundo comete, y que tú ya no cometerás: a Julio César no lo asesinaron en este edificio. Aquella mañana de marzo del 44 antes de Cristo, el Senado se reunía en la Curia de Pompeyo, al otro lado de la ciudad, precisamente porque esta estaba en obras por orden del propio César. El destino tiene ironías así: murió acuchillado a los pies de la estatua de Pompeyo, su gran rival derrotado.",
                "Antes de seguir, busca junto a la Curia una zona protegida a ras de suelo: el Lapis Niger, «la piedra negra». Es un pavimento de mármol oscuro que ya en época de Augusto marcaba algo tan antiguo que los propios romanos discutían qué era; la tradición más repetida decía que la tumba de Rómulo. Cuando se excavó en 1899 apareció debajo un santuario arcaico con una piedra grabada en un latín tan primitivo —escrito en líneas que alternan dirección, como quien ara un campo— que aún hoy no se ha descifrado del todo. Se distingue una maldición contra quien profane el lugar. Piénsalo un segundo: estás ante un texto que era ilegible y sagrado para gente que vivió hace dos mil años. Roma tiene capas de antigüedad incluso para los antiguos."
              ]
            },
            {
              id: "arco-septimio",
              nombre: "Arco de Septimio Severo",
              tipo: "Arco triunfal",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.1",
              resumenCorto: "El gran arco de tres vanos que celebra las victorias de Septimio Severo contra los partos... y que esconde la damnatio memoriae más famosa de Roma.",
              datoClave: "En la inscripción superior, la cuarta línea fue retallada: ahí estaba el nombre de Geta, el hijo asesinado por su hermano Caracalla, borrado de la historia por decreto.",
              queMirar: "Mira la inscripción de arriba con atención: en la cuarta línea aún se ven los agujeros de las letras de bronce originales bajo el texto nuevo. Es un asesinato visible en la piedra.",
          mitoOLeyenda: "",
              textoNarrativo: [
                "Este arco esconde un crimen, y se puede ver a simple vista. Pero empecemos por el principio. Año 203: el emperador Septimio Severo, un africano de Leptis Magna que llegó al trono tras una guerra civil, celebra sus victorias contra los partos —los enemigos orientales de siempre— con este arcazo de tres vanos cubierto de batallas talladas. En los grandes paneles puedes ver asedios, prisioneros, ciudades cayendo: son casi cómics de piedra, probablemente basados en los rollos ilustrados que se exhibían en los desfiles triunfales.",
                "Ahora, el crimen. Levanta la vista hacia la gran inscripción de arriba. Cuando se dedicó el arco, nombraba a Septimio Severo y a sus dos hijos: Caracalla y Geta. Los dos hermanos heredaron el imperio juntos y se odiaron desde el primer día; en el 211, Caracalla hizo asesinar a Geta —según las fuentes antiguas, el chico murió en brazos de su madre— y decretó su damnatio memoriae: la condena de la memoria. El nombre de Geta fue cincelado y borrado de todos los monumentos del imperio, incluida la cuarta línea de esta inscripción, que se rellenó con títulos adicionales de Caracalla. Pero la piedra tiene memoria: fíjate bien en esa línea y verás los agujeritos donde se anclaban las letras de bronce originales. Los arqueólogos han podido leer ahí, en negativo, el nombre del hermano asesinado. Caracalla quiso borrar a Geta de la historia y consiguió lo contrario: convertir su arco familiar en la prueba del fratricidio, expuesta en el centro de Roma desde hace mil ochocientos años.",
                "Un detalle más antes de seguir: mira la base del arco. Está varios metros por encima del nivel antiguo de la plaza en algunos puntos y semienterrada respecto a otros; durante la Edad Media, el Foro se rellenó tanto de sedimentos que de este arco solo asomaba la parte superior, y llegó a tener una barbería instalada en uno de sus vanos. Los monumentos de Roma no solo sobreviven: sobreviven trabajando."
              ]
            },
            {
              id: "templo-saturno",
              nombre: "Templo de Saturno",
              tipo: "Templo romano",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.1",
              resumenCorto: "Las ocho columnas grises al pie del Capitolio: uno de los templos más antiguos de Roma y, durante siglos, la caja fuerte del Estado.",
              datoClave: "En su podio se guardaba el aerarium, el tesoro público de Roma: el oro del Estado dormía bajo la protección del dios.",
              queMirar: "Las ocho columnas de granito gris del pórtico (recicladas de otros edificios en la última reconstrucción) y la inscripción del frontón, que confiesa un incendio.",
              mitoOLeyenda: "En las Saturnales de diciembre, la fiesta de este dios, el mundo se ponía del revés: los esclavos comían con sus amos y se intercambiaban regalos. Muchos historiadores ven en esa fiesta uno de los ingredientes paganos que se fundieron en nuestras Navidades.",
              textoNarrativo: [
                "Esas ocho columnas grises que aguantan de milagro son la fachada de un banco. Del banco, en realidad: bajo este templo, en su enorme podio, estaba el aerarium, el tesoro público de Roma. Lingotes, monedas, los estandartes de las legiones y los documentos del Estado dormían aquí, custodiados no por un ejército, sino por un dios. Roma entera sabía que robar el tesoro era robarle a Saturno. Cuando Julio César cruzó el Rubicón y entró en Roma, una de sus primeras paradas fue exactamente esta: necesitaba el oro para su guerra, y un tribuno llamado Metelo se plantó ante la puerta para impedírselo. César, según cuentan las fuentes, le dijo algo así como: «apártate, muchacho; me es más fácil matarte que discutir contigo». Metelo se apartó.",
                "El templo es de los más viejos de Roma: la tradición sitúa su dedicación hacia el 497 antes de Cristo, recién estrenada la República. Lo que ves, sin embargo, es mucho más tardío, y lo confiesa la propia inscripción del frontón si sabes latín: «el Senado y el pueblo romano lo restauraron tras ser consumido por un incendio». Fue hacia el siglo IV después de Cristo, con el paganismo ya de retirada, y se nota la prisa: las ocho columnas de granito gris no hacen juego del todo entre sí porque fueron recicladas de otros edificios. Hasta los capiteles se tallaron con cierta desgana. Es un templo remendado, y precisamente por eso cuenta más historia que uno perfecto.",
                "Y luego está la fiesta. Saturno era un dios extraño: el señor de una edad dorada perdida, cuando no existían ni la propiedad ni la esclavitud. Cada diciembre, en las Saturnales, Roma jugaba a recuperar ese mundo: los esclavos comían con sus amos —o eran servidos por ellos—, se intercambiaban regalos, se encendían velas, se jugaba y se bebía durante días. ¿Te suena? Muchos historiadores ven en las Saturnales uno de los ingredientes que, siglos después, se fundieron en la celebración de la Navidad. Cuando mires estas columnas, recuérdalo: aquí se guardaba el oro de Roma y nació media Navidad. No está mal para ocho columnas descabaladas."
              ]
            },
            {
              id: "templo-cesar",
              nombre: "Templo del Divino Julio",
              tipo: "Templo romano",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.1",
              resumenCorto: "El punto donde la multitud incineró el cuerpo de Julio César en el 44 a.C. Todavía hoy hay flores frescas sobre el altar.",
              datoClave: "Fue el primer templo de Roma dedicado a un romano convertido en dios: aquí empieza, literalmente, el culto imperial.",
              queMirar: "Bajo el tejadillo moderno, el núcleo del altar. Y las flores: fíjate en quién las deja. Dos mil años después, César sigue recibiendo visitas.",
              mitoOLeyenda: "Durante los juegos fúnebres en su honor apareció un cometa, y el pueblo lo tomó como el alma de César subiendo al cielo. Augusto, que no desaprovechaba una señal, lo hizo acuñar en monedas: el «sidus Iulium», la estrella de César.",
              textoNarrativo: [
                "No parece gran cosa: un montículo de piedra con un tejadillo moderno. Pero acércate, porque estás en el lugar exacto donde Roma perdió la cabeza. Marzo del año 44 antes de Cristo: César acaba de ser asesinado a puñaladas por un grupo de senadores. Su cuerpo llega al Foro para el funeral. Marco Antonio pronuncia el elogio fúnebre y muestra a la multitud la toga acuchillada y ensangrentada. La plaza estalla. La gente arranca bancos, mesas, ramas, cualquier cosa que arda, y monta una pira improvisada aquí mismo, saltándose todas las normas funerarias de Roma: los muertos se incineraban fuera de la ciudad, siempre. Aquella noche no hubo normas. Los veteranos arrojaban sus armas al fuego; las mujeres, sus joyas. Roma quemó a César en su propia plaza, como se quema a un dios.",
                "Y en dios se convirtió, oficialmente. Poco después, durante unos juegos en su honor, apareció un cometa visible a plena luz del día, y el pueblo decidió que era el alma de César ascendiendo al cielo. Su hijo adoptivo Octavio —el futuro Augusto— entendió el regalo político y lo exprimió: acuñó monedas con la estrella, puso una sobre la frente de las estatuas de César, y en el 42 antes de Cristo el Senado proclamó a César divus, divino. En el 29, Augusto inauguró este templo sobre el punto exacto de la pira. Piensa en lo que significa: por primera vez, un romano de carne y hueso tenía templo en el Foro, entre Júpiter y Vesta. Aquí nace el culto imperial, la idea de que el poder puede ser divino, que acompañará a Europa durante siglos.",
                "El templo fue desmontado durante el Renacimiento —sus mármoles acabaron, como tantos, en palacios e iglesias— y solo quedó el núcleo de cemento del altar. Y sin embargo, mira: flores. Casi cualquier día del año encontrarás ramos frescos depositados sobre la piedra, y cada 15 de marzo, en el aniversario del asesinato, muchos más. Nadie los organiza; simplemente aparecen. Es posiblemente el culto continuo más extraño del mundo moderno: un dictador muerto hace más de dos mil años que sigue recibiendo flores de gente que nunca sabrá su nombre completo. Quédate un momento y míralo. La historia, a veces, no termina."
              ]
            },
            {
              id: "templo-castor",
              nombre: "Templo de Cástor y Pólux",
              tipo: "Templo romano",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.1",
              resumenCorto: "Las tres columnas más elegantes del Foro, restos del templo de los gemelos divinos que —según la leyenda— combatieron por Roma y trajeron la noticia de la victoria.",
              datoClave: "Las tres columnas corintias que quedan, del siglo I, son de las imágenes más reproducidas de Roma: durante siglos los artistas del Grand Tour las dibujaron asomando de un pastizal.",
              queMirar: "La esbeltez de las columnas y el fragmento de entablamento que sostienen: es la esquina de un edificio entero que tienes que completar con la imaginación.",
              mitoOLeyenda: "La leyenda cuenta que en la batalla del lago Regilo (hacia 496 a.C.) dos jinetes misteriosos lucharon junto a los romanos y, esa misma tarde, se les vio abrevar sus caballos en la fuente del Foro anunciando la victoria. Eran los Dioscuros. El templo se levantó donde bebieron sus caballos.",
              textoNarrativo: [
                "Tres columnas solas, sosteniendo un trocito de friso contra el cielo. Puede que sea la imagen más famosa del Foro, y desde luego es la más elegante. Para los romanos, esto era el templo de los Dioscuros: Cástor y Pólux, los gemelos hijos de Zeus, hermanos de Helena de Troya, protectores de los jinetes y de los que están en apuros.",
                "Su historia fundacional es puro cine. Hacia el 496 antes de Cristo, la joven República se jugaba la vida en la batalla del lago Regilo contra los latinos y el rey expulsado de Roma, que quería volver. En el momento crítico, cuenta la leyenda, aparecieron entre la caballería romana dos jinetes altísimos sobre caballos blancos, que cargaron al frente y decidieron la batalla. Esa misma tarde, a kilómetros del combate, dos jinetes con las armas aún húmedas fueron vistos abrevando sus caballos en la fuente Juturna, aquí al lado —la verás, es el estanque rectangular—, anunciando la victoria antes de que llegara ningún mensajero. Después desaparecieron. Roma entendió al instante: los gemelos divinos habían luchado por ella, y se les construyó este templo en el sitio exacto donde bebieron sus caballos. ¿Historia? Por supuesto que no: es la leyenda patriótica perfecta. Pero define algo muy romano: la convicción absoluta de que los dioses estaban de su parte.",
                "El templo tuvo una segunda vida muy terrenal: su alto podio se usó como tribuna de oradores, dentro se reunió a veces el Senado, y en él se custodiaban los pesos y medidas oficiales; en los huecos del podio hubo incluso oficinas bancarias. Muy típico del Foro: el mito arriba, el dinero abajo. Las tres columnas que quedan, de la reconstrucción de época de Tiberio, llevan siglos siendo modelos profesionales: los viajeros del Grand Tour las dibujaron mil veces emergiendo del barro del Campo Vaccino, con vacas pastando alrededor. Si hoy media Europa tiene columnas corintias en sus bancos y parlamentos, en parte es porque estas tres nunca se cayeron."
              ]
            },
            {
              id: "casa-vestales",
              nombre: "Templo de Vesta y Casa de las Vestales",
              tipo: "Santuario",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.1",
              resumenCorto: "El hogar del fuego eterno de Roma y de las seis sacerdotisas que lo custodiaban: las mujeres más poderosas y más vigiladas del mundo antiguo.",
              datoClave: "Las vestales servían 30 años con voto de castidad. A cambio tenían privilegios únicos: patrimonio propio, asientos de honor y capacidad de indultar. Romper el voto se castigaba con el entierro en vida.",
              queMirar: "El templo redondo parcialmente reconstruido, el patio ajardinado con los estanques y la fila de estatuas de las grandes vestales; fíjate en la estatua cuyo nombre fue borrado del pedestal.",
              mitoOLeyenda: "Según la tradición, la vestal Tuccia, acusada injustamente, demostró su inocencia llevando agua del Tíber en un cedazo sin derramarla. Y la madre de Rómulo y Remo, Rea Silvia, era una vestal forzada: Roma entera desciende, en su mito, de un voto roto.",
              textoNarrativo: [
                "Este patio tranquilo con estanques y rosales fue el hogar de las mujeres más extraordinarias de Roma: seis sacerdotisas de las que dependía, según creía la ciudad entera, la existencia misma del Estado. Eran las vestales, y su trabajo cabe en una frase: que el fuego no se apague. En el templo redondo de ahí al lado —esa reconstrucción parcial con columnas— ardía el fuego sagrado de Vesta, la diosa del hogar. No había estatua dentro: la diosa era la llama. Si se apagaba, Roma quedaba en peligro; los desastres se achacaban a un descuido de las vestales. Imagina la presión: seis mujeres cuidando la llama piloto de un imperio.",
                "El trato era este. Se las elegía niñas, entre los seis y los diez años, de buenas familias. Servían treinta años con voto de castidad absoluta. A cambio recibían poderes que ninguna otra mujer romana soñaba: se emancipaban de la autoridad paterna, administraban su propio patrimonio, hacían testamento, tenían asientos reservados en los espectáculos, y si un condenado a muerte se cruzaba con una vestal camino de la ejecución, era indultado en el acto. Custodiaban además los testamentos y documentos más delicados de Roma, incluido, en su día, el de Julio César. Eran, en términos modernos, la caja fuerte moral del Estado.",
                "Pero el reverso era terrible. La vestal que rompía su voto de castidad no podía ser ejecutada —derramar su sangre era sacrilegio—, así que Roma inventó un tecnicismo escalofriante: se la enterraba viva en una cámara subterránea con un pan, agua y una lámpara, y se dejaba que los dioses «decidieran». Las fuentes registran solo un puñado de casos en mil años, a menudo coincidiendo, sospechosamente, con crisis políticas que pedían culpables. La leyenda, en cambio, protegía a las inocentes: se contaba que la vestal Tuccia, acusada en falso, demostró su pureza llevando agua del Tíber en un cedazo sin que cayera una gota.",
                "Pasea ahora entre las estatuas del patio: son las grandes vestales, las directoras del colegio, honradas con retratos e inscripciones. Y busca un pedestal concreto: hay uno donde el nombre fue cuidadosamente borrado. No sabemos con certeza quién era ni qué hizo; una hipótesis sugiere que se convirtió al cristianismo. Sea cual sea la verdad, ahí está el resumen de este lugar: mil años de honor tallado en mármol, y una sola línea raspada que sigue haciendo preguntas. El fuego, por cierto, lo apagó definitivamente un decreto del emperador Teodosio en el año 394. Roma occidental cayó ochenta y dos años después. Saca tus propias conclusiones, decían los antiguos."
              ]
            }
          ]
        },
        {
          id: "mt-2-2",
          nombre: "Minitour 2.2 · La Vía Sacra alta",
          descripcion: "La subida desde el Foro hacia el Coliseo: templos convertidos en iglesias, la mayor bóveda de Roma y el arco del botín de Jerusalén.",
          places: [
            {
              id: "templo-antonino",
              nombre: "Templo de Antonino y Faustina",
              tipo: "Templo / iglesia",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.2",
              resumenCorto: "Un templo del siglo II con una iglesia barroca incrustada dentro: la fusión de la Roma antigua y la cristiana en un solo vistazo.",
              datoClave: "Fíjate en la puerta verde de la iglesia, suspendida a metros de altura: marca el nivel del suelo medieval. Todo lo que hay por debajo estuvo enterrado.",
              queMirar: "Las diez columnas monolíticas de mármol con ranuras diagonales cerca de los capiteles: son las cicatrices de las cuerdas con las que en la Edad Media intentaron, sin éxito, derribarlas.",
              mitoOLeyenda: "",
              textoNarrativo: [
                "Si tuvieras que explicar Roma con una sola imagen, probablemente sería esta: un templo romano del siglo II con una iglesia barroca metida dentro, y una puerta flotando en el aire. Vamos por partes, porque este edificio es un sándwich de mil setecientos años.",
                "Primera capa: el año 141, el emperador Antonino Pío pierde a su esposa Faustina y el Senado la diviniza; se le dedica este templo. Cuando el propio Antonino muere veinte años después —tras uno de los reinados más pacíficos de la historia de Roma—, su nombre se suma al frontón. Las diez columnas del pórtico son monolitos de mármol cipollino de diecisiete metros, traídos de la isla griega de Eubea. Segunda capa: siglos después, el templo se consagra como iglesia de San Lorenzo in Miranda —la tradición sitúa aquí la condena del diácono Lorenzo—, y eso lo salva de la demolición. Tercera capa: en el siglo XVII se le añade la fachada barroca que asoma entre las columnas antiguas, como un barco embotellado.",
                "Ahora, los dos detalles que hacen especial la parada. Uno: mira las columnas cerca de los capiteles y verás unas ranuras diagonales profundas. Son marcas de cuerdas. En la Edad Media alguien —no sabemos exactamente quién ni cuándo— intentó derribar estas columnas atándolas con maromas y tirando, seguramente para trocearlas y hacer cal o reutilizar el mármol. Las columnas ganaron el pulso, y las cicatrices del intento siguen ahí, como las marcas de un secuestro fallido. Dos: la puerta verde de la iglesia, elevada varios metros sobre el suelo del pórtico. No es un capricho: cuando se construyó, el Foro estaba enterrado hasta ese nivel, y la puerta daba a la calle de su época. Los arqueólogos del siglo XIX vaciaron el terreno hasta el nivel antiguo y dejaron la puerta colgada en el aire. Esa puerta imposible es el mejor diagrama de Roma que existe: cada metro hacia abajo es un salto de siglos, y la ciudad vive siempre en el último piso de sí misma."
              ]
            },
            {
              id: "basilica-majencio",
              nombre: "Basílica de Majencio y Constantino",
              tipo: "Basílica civil",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.2",
              resumenCorto: "Las tres bóvedas colosales que ves son solo la nave lateral del mayor edificio del Foro: un tribunal del siglo IV que inspiró a los arquitectos de San Pedro.",
              datoClave: "De su ábside procede la cabeza gigante de Constantino de los Museos Capitolinos: la estatua sedente completa medía unos 12 metros.",
              queMirar: "Ponte bajo las bóvedas y busca los arranques rotos del muro sur: te dicen que faltan dos tercios del edificio. Los casetones octogonales del techo reaparecen en la arquitectura de medio mundo.",
              mitoOLeyenda: "",
              textoNarrativo: [
                "Prepárate para un truco de escala. Esas tres bóvedas de hormigón que te aplastan de puro grandes —cada una podría tragarse una iglesia entera— no son el edificio. Son el pasillo lateral del edificio. La nave central, hoy desaparecida, era todavía más alta: treinta y cinco metros, la altura de un edificio de doce plantas, cubierta por bóvedas de crucería que no se sostenían sobre bosques de columnas, sino sobre pura ingeniería de hormigón romano. Fue el último gran grito de la arquitectura antigua, y en cierto modo su testamento.",
                "La historia tiene su ironía habitual. La empezó Majencio hacia el 306, el emperador que gobernaba Roma cuando Roma ya casi no importaba. La terminó el hombre que lo derrotó y lo dejó ahogarse en el Tíber: Constantino. Como era costumbre, el vencedor se quedó con el edificio del vencido, le cambió detalles y le puso su nombre. En el ábside occidental instaló una estatua colosal de sí mismo, sentado, de unos doce metros: la cabeza, un pie y una mano —enormes, hipnóticos, con esos ojos que miran a otro mundo— aparecieron en 1487 y hoy reciben a los visitantes en el patio de los Museos Capitolinos. Los viste ayer si pasaste por el Campidoglio; ahora ya sabes de qué cuerpo eran.",
                "¿Y para qué servía semejante hangar? Era una basílica, pero cuidado con la palabra: antes de ser un tipo de iglesia, «basílica» era un edificio civil, un tribunal y lonja donde se juzgaba, se negociaba y se paseaba a cubierto. Los primeros cristianos, cuando pudieron construir en grande, no copiaron los templos paganos —demasiado pequeños por dentro, demasiado comprometidos—, sino exactamente esto: la basílica civil, el gran espacio público techado. Por eso media cristiandad reza hoy en «basílicas». Y la influencia no acabó ahí: se cuenta que los arquitectos del Renacimiento estudiaron estas bóvedas obsesivamente para levantar San Pedro; Bramante habría prometido poner «el Panteón sobre la basílica de Majencio». Mira los casetones octogonales del techo, esos huecos decorativos que aligeran el hormigón: los reencontrarás en bancos, estaciones y parlamentos de medio mundo. Este esqueleto lleva diecisiete siglos siendo copiado, y no se queja."
              ]
            },
            {
              id: "arco-tito",
              nombre: "Arco de Tito",
              tipo: "Arco triunfal",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.2",
              resumenCorto: "El arco más antiguo conservado de Roma y el más cargado de historia: dentro está tallado el saqueo del Templo de Jerusalén del año 70.",
              datoClave: "El relieve de la menorá es la representación más antigua y detallada que existe del candelabro del Templo: el emblema del actual Estado de Israel se diseñó mirando este arco.",
              queMirar: "Los dos relieves interiores: el desfile con la menorá y las trompetas de plata a un lado; Tito en su cuadriga al otro. Y en la bóveda, la apoteosis: Tito subiendo al cielo a lomos de un águila.",
              mitoOLeyenda: "Durante siglos, la tradición judía de Roma evitó pasar bajo este arco, símbolo de la destrucción del Templo. Se cuenta que en 1948, con la fundación del Estado de Israel, parte de la comunidad lo cruzó simbólicamente en dirección contraria a la del desfile triunfal.",
              textoNarrativo: [
                "Hay pocos lugares donde puedas mirar un acontecimiento que sigue doliendo dos mil años después. Este es uno. Pasa bajo el arco —o asómate a su interior— y mira el relieve del lado sur: soldados romanos coronados de laurel cargan a hombros un candelabro gigante de siete brazos. Es la menorá del Templo de Jerusalén, junto con las trompetas de plata y la mesa de los panes sagrados, desfilando por Roma como botín. Estás viendo el saqueo del Segundo Templo en el año 70, el acontecimiento que dispersó al pueblo judío por el mundo durante diecinueve siglos. Y lo estás viendo en la única «fotografía» que existe: este relieve es la imagen más antigua y precisa que se conserva de la menorá. Cuando el moderno Estado de Israel diseñó su escudo nacional, sus artistas vinieron a copiar el candelabro exactamente de aquí, del monumento de sus vencedores. Pocas veces la historia ha dado una vuelta tan completa.",
                "El arco lo levantó Domiciano hacia el año 81 para honrar a su hermano Tito, recién fallecido, el general que había aplastado la rebelión de Judea y luego reinado apenas dos años. En el otro relieve interior, Tito desfila en su cuadriga coronado por la Victoria; y en el centro de la bóveda, si levantas la vista, lo verás volando al cielo a lomos de un águila: es su apoteosis, su transformación oficial en dios. El arco es, por tanto, dos cosas a la vez: un monumento funerario y el certificado de divinidad de un emperador.",
                "La comunidad judía de Roma —la más antigua de Europa, anterior incluso a la destrucción del Templo— convivió durante siglos con este monumento incómodo, y la tradición cuenta que sus miembros evitaban pasar por debajo. Se dice que en 1948, al fundarse el Estado de Israel, hubo quien lo cruzó por fin, simbólicamente, en sentido contrario al del desfile de Tito: deshaciendo el camino del exilio. Es una tradición contemporánea difícil de documentar con precisión, pero se cuenta en la propia Roma judía, y pocas historias resumen mejor lo que este arco significa.",
                "Un apunte final para el ojo: el arco que ves está muy restaurado. En la Edad Media quedó embutido en una fortaleza familiar, y en el siglo XIX el arquitecto Valadier lo liberó y completó las partes perdidas en travertino liso, sin imitar el mármol original, para que siempre se distinga lo antiguo de lo repuesto. Fue una decisión pionera: hoy es la regla de oro de la restauración mundial, y se ensayó aquí, sobre el arco más triste de Roma."
              ]
            },
            {
              id: "templo-venus-roma",
              nombre: "Templo de Venus y Roma",
              tipo: "Templo romano",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.2",
              resumenCorto: "El templo más grande de la Roma antigua, diseñado por el propio emperador Adriano: dos diosas sentadas espalda contra espalda mirando, una al Foro y otra al Coliseo.",
              datoClave: "Su nombre esconde un palíndromo sagrado: ROMA leída al revés es AMOR, la esfera de Venus. Dos cultos, un juego de palabras, un solo templo doble.",
              queMirar: "Desde la explanada junto al Arco de Tito se ve el gran ábside con su bóveda de casetones en forma de rombo. Imagina el conjunto: 145 metros de largo sobre una plataforma artificial.",
              mitoOLeyenda: "Cuando el arquitecto Apolodoro de Damasco criticó el diseño de Adriano —dijo que las diosas, sentadas, se darían con la cabeza en el techo si se levantaban—, el emperador, según Dión Casio, lo mandó ejecutar. Los historiadores dudan de la anécdota, pero retrata la fama de ambos.",
              textoNarrativo: [
                "Este fue el templo más grande que Roma construyó jamás, y lo diseñó un emperador con ínfulas de arquitecto. Adriano —el del mausoleo que visitarás mañana, el del Panteón— no se conformaba con encargar edificios: los dibujaba. Hacia el año 121 concibió este coloso de ciento cuarenta y cinco metros sobre la terraza donde antes estaba el vestíbulo del palacio de Nerón, e ideó un concepto elegantísimo: un templo doble, dos cámaras espalda contra espalda. En una, la diosa Roma, mirando hacia el Foro, hacia la ciudad. En la otra, Venus, madre mítica del pueblo romano, mirando hacia el Coliseo. Y aquí el guiño que encantaba a los antiguos: Roma leída al revés es Amor, el dominio de Venus. El templo entero es un palíndromo de piedra: la ciudad y el amor, reflejados.",
                "Con el diseño viene la anécdota más venenosa de la arquitectura romana. Dión Casio cuenta que Apolodoro de Damasco —el gran arquitecto de Trajano, el del mercado que viste el primer día— se burló del proyecto: las estatuas de las diosas, sentadas, eran demasiado grandes para sus cámaras; «si quieren levantarse», habría dicho, «se darán con la cabeza en el techo». Adriano, siempre según Dión, no encajó bien la crítica: primero lo desterró y luego lo hizo ejecutar. ¿Es verdad? Los historiadores modernos tienen serias dudas —Dión escribía un siglo después y Adriano tenía mala prensa senatorial—, pero la anécdota sobrevive porque retrata algo creíble: el choque entre el mejor arquitecto del imperio y el único cliente al que no se le podía decir que no.",
                "Del gigante queda la plataforma, columnas recolocadas y, sobre todo, el gran ábside con su bóveda de casetones romboidales, de la reconstrucción de Majencio tras un incendio en el 307. Su agonía fue larga y muy romana: en el siglo VII, el papa obtuvo permiso del emperador de Bizancio para arrancarle las tejas de bronce dorado y ponerlas en la vieja San Pedro. El templo del Amor y de Roma acabó, como casi todo aquí, donando sus órganos. Pero quédate con la imagen de Adriano: un emperador que gobernaba medio mundo y encontraba tiempo para dibujar un juego de palabras de ciento cuarenta y cinco metros. Roma se tomaba en serio hasta sus bromas."
              ]
            }
          ]
        },
        {
          id: "mt-2-3",
          nombre: "Minitour 2.3 · El Palatino",
          descripcion: "La colina donde nació Roma y donde vivieron sus emperadores: de la cabaña de Rómulo al palacio que dio nombre a todos los palacios.",
          places: [
            {
              id: "cabanas-romulo",
              nombre: "Cabañas de Rómulo y Casa de Augusto",
              tipo: "Zona arqueológica",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.3",
              resumenCorto: "En la esquina suroeste del Palatino conviven los agujeros de unas cabañas de la Edad del Hierro y la casa, sorprendentemente modesta, del primer emperador.",
              datoClave: "Los arqueólogos encontraron aquí huellas de cabañas del siglo VIII a.C., la época exacta en que la tradición sitúa la fundación de Roma (753 a.C.). Augusto compró su casa justo al lado: vivir junto al fundador era su mejor propaganda.",
              queMirar: "Los agujeros de postes tallados en la roca (las «cabañas de Rómulo») y, si están abiertas, las habitaciones pintadas de la Casa de Augusto y la Casa de Livia: frescos de primera calidad en casas de tamaño humano.",
              mitoOLeyenda: "La loba, la cesta en el río, los gemelos: la leyenda sitúa en esta ladera la cueva Lupercal donde la loba amamantó a Rómulo y Remo. En 2007 se anunció el hallazgo de una gruta decorada bajo la casa de Augusto que algunos identificaron con el Lupercal; buena parte de los arqueólogos lo discute.",
              textoNarrativo: [
                "Aquí arriba hay unos agujeros en la roca que valen más que todos los mármoles de la colina. Son redondos, modestos, fáciles de pasar de largo: los huecos donde se clavaban los postes de unas cabañas de pastores de la Edad del Hierro. Los arqueólogos las dataron en el siglo VIII antes de Cristo. Ahora recuerda la fecha que la tradición romana daba para la fundación de la ciudad por Rómulo: 753 antes de Cristo. Encajan. Eso no convierte a Rómulo en personaje histórico —la loba, los gemelos y el fratricidio son mitología—, pero significa algo asombroso: cuando los romanos señalaban esta esquina de la colina y decían «aquí empezó todo», la arqueología moderna les da, en lo esencial, la razón. Aquí hubo de verdad una aldea en el siglo de la fundación. Los romanos lo sabían tan bien que conservaron durante todo el imperio una «cabaña de Rómulo» reconstruida una y otra vez, con su techo de paja, entre los palacios de mármol: el equivalente a guardar el garaje donde se fundó la empresa.",
                "Y justo al lado, la jugada política más elegante de la historia romana. Cuando Octavio —el futuro Augusto— empezó su ascenso, compró casa exactamente aquí, pared con pared con las cabañas sagradas. El mensaje subliminal era perfecto: el nuevo fundador vive junto al primero. Pero la casa en sí era el otro golpe de genio: modesta. Suetonio cuenta que durmió cuarenta años en el mismo dormitorio, con muebles sencillos que en su época ya parecían anticuados. Nada de palacio: el hombre más poderoso del mundo vivía «como un ciudadano más». Era teatro, por supuesto —controlaba un imperio—, pero teatro brillante: César había muerto acuchillado por parecer un rey; Augusto reinó cuarenta años pareciendo un vecino.",
                "Si las casas están abiertas, entra: las habitaciones de la Casa de Augusto y la vecina Casa de Livia, su mujer, conservan frescos deslumbrantes —jardines, máscaras, arquitecturas pintadas— con los rojos y azules casi recién puestos. Y una capa más de mito bajo tus pies: en 2007 se anunció el hallazgo de una gruta decorada a varios metros de profundidad, que algunos identificaron con el Lupercal, la cueva sagrada donde la loba amamantó a los gemelos. Otros arqueólogos respondieron que es probablemente un ninfeo, una gruta ornamental del palacio. La discusión sigue abierta, y es la más romana de las discusiones: dos mil ochocientos años después, todavía se pelean por la loba."
              ]
            },
            {
              id: "domus-flavia",
              nombre: "Domus Flavia y Domus Augustana",
              tipo: "Palacio imperial",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.3",
              resumenCorto: "El palacio de los emperadores que coronó el Palatino durante tres siglos: tan definitivo que la palabra «palacio» viene de esta colina.",
              datoClave: "De «Palatium», el nombre de esta colina, salen «palacio», «palace», «palais», «palazzo»... El edificio se comió al monte, y el monte dio nombre a todos los palacios del mundo.",
              queMirar: "La sala del trono (Aula Regia) por sus dimensiones, el patio con la fuente octogonal laberíntica, el comedor de Estado con suelo de mármoles, y los muros cóncavos donde algunos ven paranoia arquitectónica.",
              mitoOLeyenda: "Se repite que Domiciano forró los pórticos con piedra reflectante para ver a los asesinos acercarse por la espalda. Lo cuenta Suetonio; de poco le sirvió: murió apuñalado en el 96, en una conspiración que incluía a gente de su casa.",
              textoNarrativo: [
                "Estás caminando por el interior de una palabra. Esta colina se llama Palatium; el palacio de los emperadores la cubrió tan por completo que el nombre del monte pasó a significar el edificio, y de ahí salió «palacio» en castellano, «palace», «palais», «palazzo», «Palast». Cada vez que alguien, en cualquier idioma, dice que un hotel parece un palacio, está citando sin saberlo el lugar donde estás ahora.",
                "El responsable fue Domiciano, el tercer emperador flavio, hacia el año 92. Su arquitecto Rabirio arrasó y rellenó construcciones anteriores para plantar un complejo doble: la Domus Flavia, el ala oficial —recepciones, tribunal, banquetes—, y la Domus Augustana, la residencia privada, con patios hundidos y estanques. Las dimensiones eran una declaración: la sala del trono, el Aula Regia, tenía techos de unos treinta metros; el visitante recorría cientos de metros de mármoles antes de llegar al emperador, que aparecía al fondo, en un ábside, como una estatua viva. Después de Augusto y su casita de vecino ilustre, el mensaje había cambiado por completo: el emperador ya no fingía ser un ciudadano; era un dios doméstico, y su casa, un templo habitado.",
                "Con Domiciano viene siempre la misma historia, y vale la pena contarla bien. Suetonio escribe que el emperador, aterrorizado por las conspiraciones, hizo revestir los pórticos donde paseaba con piedra «fengita», tan pulida que reflejaba como un espejo: así veía lo que ocurría a su espalda. Arquitectura de la paranoia. ¿Funcionó? En absoluto: en el año 96 murió apuñalado en su dormitorio, en un complot que incluía a sirvientes y quizá a su propia esposa. El Senado, que lo odiaba, decretó su damnatio memoriae y martilleó su nombre por todo el imperio. Pero su palacio era demasiado bueno para borrarlo: los emperadores siguientes lo habitaron y ampliaron durante trescientos años, y hasta los reyes godos y los papas medievales acamparon en sus ruinas.",
                "Hoy el palacio es un esqueleto de ladrillo al sol, y ese es su encanto: sin mármoles ni cortesanos, se ve el hueso de la ambición. Busca el patio de la gran fuente octogonal, un laberinto acuático donde el agua giraba entre muretes curvos; imagina los banquetes en el comedor de Estado, con el suelo de mármoles de cuatro continentes que en parte se conserva. Y quédate con la ironía del lugar: la colina donde Augusto actuó de hombre corriente acabó dando nombre a la idea misma de vivir como un rey."
              ]
            },
            {
              id: "estadio-palatino",
              nombre: "Estadio Palatino",
              tipo: "Jardín palaciego",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.3",
              resumenCorto: "Un enorme rectángulo hundido con forma de circo dentro del palacio: probablemente el jardín privado de paseo de los emperadores.",
              datoClave: "Pese a su forma de pista, es demasiado pequeño para carreras de cuadrigas: la interpretación más aceptada es un «hipódromo-jardín», un paseo monumental privado a la moda helenística.",
              queMirar: "La visión de conjunto desde el borde superior, la exedra semicircular (¿palco?) del lado este y el recinto ovalado tardío del extremo sur, quizá de época ostrogoda.",
              mitoOLeyenda: "",
              textoNarrativo: [
                "Esto parece un circo romano en miniatura, y ese es exactamente el enigma. Un rectángulo hundido de ciento sesenta metros, rodeado de lo que fue un pórtico de dos pisos, con extremos curvos y una gran tribuna semicircular a un lado. Todo pide cuadrigas... pero no cabrían: es demasiado estrecho para girar, demasiado corto para correr. Entonces, ¿qué es?",
                "La respuesta más aceptada es deliciosa: un jardín con disfraz. Los ricos del mundo helenístico y romano pusieron de moda los «hipódromos de jardín»: paseos monumentales con forma de pista donde no corría nadie; se caminaba, se conversaba, se hacía ejercicio suave entre setos, fuentes y estatuas. Plinio el Joven describe uno en su villa con total naturalidad. Este sería la versión imperial: el jardín privado de Domiciano y sus sucesores, un lugar donde el dueño del mundo podía dar un paseo sin testigos, quizá en litera, quizá a caballo, rodeado de un pórtico que lo protegía del sol y de las miradas. La exedra del lado este pudo ser su palco o mirador. Es decir: estás viendo el equivalente romano del jardín trasero, solo que del tamaño de dos campos de fútbol y con columnas de mármol.",
                "El recinto tuvo vida después del imperio: fíjate en el extraño óvalo de muretes bajos del extremo sur. Es tardío, probablemente del siglo VI, cuando el rey ostrogodo Teodorico mantenía las ruinas del palacio; quizá un pequeño recinto para ejercicios o espectáculos modestos, nadie lo sabe con certeza. Hay algo conmovedor en esa imagen: el imperio caído, el palacio medio en ruinas, y alguien todavía trazando un círculo en el jardín de los emperadores para seguir jugando a algo. Las casas mueren despacio, y las de los dioses domésticos, más despacio todavía."
              ]
            },
            {
              id: "mirador-circo",
              nombre: "Mirador del Circo Máximo",
              tipo: "Mirador",
              dia: 2,
              tour: "Parque Arqueológico",
              minitour: "Minitour 2.3",
              resumenCorto: "El balcón sur del Palatino, asomado al valle del mayor estadio de la historia: el Circo Máximo, con aforo para unas 150.000 personas.",
              datoClave: "El palacio y el circo formaban un solo sistema: los emperadores veían las carreras desde su palco privado sin salir de casa. El césped alargado de ahí abajo conserva exacta la huella de la pista.",
              queMirar: "La forma completa del circo dibujada en el césped (la espina central, las curvas), la torre medieval del extremo, y al fondo, las ruinas de las termas de Caracalla.",
              mitoOLeyenda: "Según la leyenda, en este valle ocurrió el rapto de las sabinas: los primeros romanos, sin mujeres, invitaron a sus vecinos a unos juegos y secuestraron a sus hijas. Mito fundacional, no historia; pero los romanos situaban aquí, en su estadio, el origen violento de sus familias.",
              textoNarrativo: [
                "Asómate. Ese valle alargado de césped, donde ahora la gente pasea perros, fue el estadio más grande que ha construido la humanidad. El Circo Máximo: seiscientos metros de largo, gradas para —según las estimaciones antiguas y modernas— entre ciento cincuenta mil y doscientas cincuenta mil personas. El Coliseo, con sus cincuenta mil, era el recinto pequeño de la ciudad. Aquí corrían las cuadrigas: doce carros lanzados a la vez, siete vueltas en torno a la espina central erizada de obeliscos y estatuas, curvas cerradas donde los accidentes —los «naufragios», los llamaban— eran parte del espectáculo esperado. Los aurigas estrella, esclavos y libertos en su mayoría, ganaban fortunas escandalosas: de uno de ellos, Diocles, una inscripción presume de ganancias que lo convertirían en el deportista mejor pagado de todos los tiempos.",
                "Ahora entiende por qué estás viendo esto desde aquí arriba: no es casualidad. El palacio imperial se asomaba al circo con un palco monumental, y ambos formaban un solo sistema arquitectónico: el emperador veía las carreras desde casa, y las doscientas mil personas de las gradas lo veían a él, diminuto y divino, en su balcón. Ningún estadio moderno ha logrado esa fusión de poder y espectáculo: es como si el palacio presidencial tuviera un palco colgado dentro del estadio olímpico. Cuando el pueblo quería pedir algo —pan más barato, un indulto, la cabeza de un ministro—, lo coreaba aquí, y el emperador, quisiera o no, escuchaba. Los historiadores llaman a esto «la política del circo»: el único parlamento donde cabía Roma entera.",
                "No queda casi piedra —el circo fue cantera durante siglos, y sus obeliscos presiden hoy dos plazas de Roma—, pero queda algo mejor: la forma. El césped conserva la huella exacta de la pista, la espina, las curvas; es una fotografía en negativo, a escala real. Y una capa de mito para cerrar: la leyenda sitúa en este valle el rapto de las sabinas, cuando los hombres de Rómulo, faltos de mujeres, invitaron a sus vecinos a unos juegos y secuestraron a sus hijas. Historia, no es; los propios romanos la contaban como leyenda fundacional. Pero elige bien la imagen al despedirte: este valle empezó, en el mito, con unos juegos que eran una trampa, y terminó siendo el lugar donde un imperio entero se sentaba junto a su amo a gritar. En Roma, hasta el deporte fue siempre política."
              ]
            }
          ]
        }
      ],
      places: []
    },
    {
      id: "tour-3",
      kicker: "Tour 3",
      nombre: "Trastevere",
      descripcion: "La otra orilla del Tíber: el barrio popular y medieval de Roma, con su gran basílica dorada, su santa mártir y su plaza junto al puente.",
      minitours: [],
      places: [
        {
          id: "santa-maria-trastevere",
          nombre: "Basílica de Santa Maria in Trastevere",
          tipo: "Basílica",
          dia: 2,
          tour: "Trastevere",
          resumenCorto: "Posiblemente el lugar de culto cristiano más antiguo de Roma y una de sus iglesias más bellas: mosaicos dorados medievales sobre una plaza que es el salón del barrio.",
          datoClave: "Sus 22 columnas antiguas fueron arrancadas de edificios romanos, probablemente en parte de las termas de Caracalla: la iglesia está literalmente construida con piezas del imperio.",
          queMirar: "Los mosaicos de la fachada (las vírgenes con lámparas), el ábside dorado del siglo XII con la Virgen entronizada junto a Cristo, los mosaicos de Cavallini con escenas de la vida de María, y el techo artesonado de Domenichino.",
          mitoOLeyenda: "La tradición cuenta que en el año 38 a.C. brotó aquí del suelo un chorro de aceite que manó durante un día entero; los cristianos lo reinterpretaron como anuncio de la venida de Cristo. Una capilla lateral marca el punto del «fons olei». Leyenda, por supuesto, pero con dos mil años de antigüedad.",
          textoNarrativo: [
            "Llega a esta plaza al atardecer, cuando se encienden las luces y los mosaicos de la fachada empiezan a arder en dorado, y entenderás por qué los romanos dicen que Trastevere es un pueblo dentro de la ciudad, y esta iglesia, su corazón. Pero lo que tienes delante no es solo bonito: según la tradición, es el lugar donde los cristianos de Roma celebraron culto abiertamente por primera vez. Las fuentes eclesiásticas cuentan que hacia el año 220 el papa Calixto fundó aquí una casa de oración, cuando el cristianismo era todavía una religión de inmigrantes y estibadores; y este era exactamente el barrio de los inmigrantes y los estibadores, la orilla «del otro lado», trans Tiberim, donde vivían marineros, judíos, sirios y todos los que descargaban los barcos del puerto fluvial.",
            "La basílica que ves es del siglo XII, reconstruida por el papa Inocencio II, hijo del barrio, y guarda un secreto estructural delicioso: entra y mira las veintidós columnas de la nave. No hay dos exactamente iguales. Granito de Egipto, capiteles distintos, tamaños ajustados con bases diferentes: todas son piezas romanas antiguas arrancadas de edificios en ruinas —se ha señalado a menudo a las termas de Caracalla como cantera principal—. Durante siglos, algunos capiteles conservaron incluso caritas de dioses paganos, hasta que una restauración del siglo XIX las raspó por escrúpulo religioso. La iglesia madre de Trastevere es, materialmente, un edificio del imperio recompuesto en clave cristiana: Roma reciclándose a sí misma, una vez más.",
            "El tesoro está al fondo, en el ábside: un cielo de mosaico dorado del siglo XII donde Cristo y María comparten trono, y él le pasa el brazo por los hombros. Ese gesto, tan doméstico, era casi revolucionario en el arte de su tiempo: la Virgen no está a los pies de su hijo, sino sentada a su lado, como una reina consorte. Debajo, un siglo más tarde, Pietro Cavallini añadió seis escenas de la vida de María que anuncian ya el naturalismo de Giotto: fíjate en la Natividad, con su cabaña y sus pastores con ovejas de verdad. Y en la fachada, el mosaico de las vírgenes con lámparas procesionando hacia la Virgen entronizada: llevan ochocientos años iluminando la plaza.",
            "Queda la leyenda fundacional, que es de las buenas. La tradición cuenta que en el año 38 antes de Cristo, en este punto exacto, brotó del suelo un manantial de aceite que corrió durante un día entero hasta el Tíber. Los judíos y luego los cristianos de Roma lo leyeron como señal: el aceite, con el que se unge a los reyes, anunciaba la llegada del Ungido, el Mesías. Dentro de la iglesia, una inscripción junto al coro marca el lugar del «fons olei», la fuente del aceite. ¿Ocurrió algo así? Quizá hubo un vertido, quizá nada; es leyenda piadosa. Pero es una leyenda que este barrio lleva contando dos mil años seguidos, y eso, a su manera, también es un monumento."
          ]
        },
        {
          id: "santa-cecilia",
          nombre: "Basílica de Santa Cecilia in Trastevere",
          tipo: "Basílica",
          dia: 2,
          tour: "Trastevere",
          resumenCorto: "La iglesia levantada sobre la casa de la mártir patrona de la música, con una de las esculturas más estremecedoras de Roma bajo el altar.",
          datoClave: "En 1599 se abrió el sarcófago de Cecilia y el escultor Stefano Maderno, testigo, talló el cuerpo exactamente como se encontró: tendido de lado, con el rostro vuelto hacia el suelo. La estatua está bajo el altar mayor.",
          queMirar: "La estatua de Maderno (y el corte en el cuello), las excavaciones de la casa romana bajo la iglesia, y —si está abierto el coro de las monjas— el Juicio Final de Cavallini, obra maestra de la pintura medieval romana.",
          mitoOLeyenda: "La pasión de Santa Cecilia es un relato del siglo V sin base histórica verificable: condenada a morir por los vapores del baño de su casa, salió ilesa; el verdugo falló tres veces el golpe de espada y ella agonizó tres días cantando a Dios en su corazón. De ahí viene su patronazgo de la música.",
          textoNarrativo: [
            "Hay una estatua en Roma que no se olvida, y está aquí, bajo el altar de esta iglesia tranquila escondida entre callejones. Una muchacha de mármol yace de lado, como dormida, con las rodillas recogidas y el rostro vuelto contra el suelo, oculto. En el cuello, una línea fina: el corte de la espada. No es una postura inventada: en 1599, durante unas obras, se abrió el sarcófago de Santa Cecilia y —según los testigos de la época— el cuerpo apareció incorrupto, tendido exactamente así. El cardenal encargó al joven escultor Stefano Maderno que lo tallara tal cual se había visto, sin componer la figura, sin darle la vuelta al rostro. Una inscripción en el suelo lo jura: «he aquí la imagen de la santísima virgen Cecilia, tal como yo mismo la vi yacer incorrupta en su sepulcro». Cuatro siglos después, la estatua sigue produciendo el mismo silencio a su alrededor.",
            "¿Quién era Cecilia? Aquí conviene separar capas. La tradición —un relato de pasión escrito hacia el siglo V, sin valor histórico verificable— cuenta que era una joven aristócrata cristiana del siglo III, casada contra su voluntad, que convirtió a su marido Valeriano y murió mártir: primero intentaron asfixiarla con los vapores del caldarium de su propia casa; al salir ilesa, un verdugo le asestó tres golpes de espada —el máximo legal— sin lograr decapitarla, y agonizó tres días. El relato añade que mientras sonaba la música de su boda, ella «cantaba a Dios en su corazón»: de esa frase, siglos después, nació su patronazgo sobre la música y los músicos. Histórica o no, Cecilia existió para Roma desde muy pronto: una fundadora con ese nombre dio título a esta iglesia ya en el siglo V, y en el IX el papa Pascual I trasladó aquí desde las catacumbas un cuerpo que identificó como el suyo.",
            "La casa, en cambio, es tangible: baja a las excavaciones y caminarás entre los muros de una vivienda romana con restos de baños —los del suplicio, dice la tradición— y hasta un pequeño santuario doméstico anterior. Sea o no la casa de Cecilia, es un documento precioso: así vivía la burguesía del Trastevere antiguo, sobre cuyas casas, literalmente, se construyeron las iglesias del barrio.",
            "Y un último tesoro, este con horario caprichoso: en el coro de las monjas, sobre la entrada, sobrevive el Juicio Final de Pietro Cavallini, pintado hacia 1293. Cristo entre apóstoles sentados, con alas de ángel en colores tornasolados que parecen de otro siglo: es de lo mejor de la pintura medieval de Roma y hay que verlo casi pidiendo permiso, en la visita de media mañana que gestionan las benedictinas. Ese es el espíritu de Santa Cecilia: una iglesia que no exhibe, guarda. En el barrio más ruidoso de Roma, la parada más callada."
          ]
        },
        {
          id: "piazza-trilussa",
          nombre: "Piazza Trilussa y Ponte Sisto",
          tipo: "Plaza y puente",
          dia: 2,
          tour: "Trastevere",
          resumenCorto: "La puerta de entrada al Trastevere nocturno: una fuente-escalinata donde se sienta medio barrio y el puente peatonal renacentista que lo une al centro.",
          datoClave: "El Ponte Sisto lo levantó el papa Sixto IV para el Jubileo de 1475 reutilizando los cimientos de un puente romano antiguo; fue el primer puente nuevo de Roma en más de mil años.",
          queMirar: "La fuente del Acqua Paola presidiendo la escalinata, la estatua del poeta Trilussa con sus versos, y desde el centro del Ponte Sisto, la vista del río con la cúpula de San Pedro al fondo.",
          mitoOLeyenda: "",
          textoNarrativo: [
            "Toda ciudad tiene una escalinata donde la juventud se sienta a ver pasar la noche, y la de Roma es esta. La Piazza Trilussa es la puerta del Trastevere: de día, un cruce con una fuente monumental; de noche, un teatro al aire libre donde el barrio entero se cita, con músicos callejeros, botellas de cerveza y ese rumor de conversaciones que es el verdadero himno de Roma. Pero incluso aquí, en la plaza más despreocupada de la ciudad, hay dos mil años de historia haciendo equilibrios.",
            "Empieza por la fuente que preside la escalinata: es la boca terminal del Acqua Paola, el acueducto que el papa Pablo V restauró a principios del siglo XVII para dar agua a esta orilla —era, en esencia, el viejo acueducto de Trajano puesto de nuevo en marcha—. La fuente estaba originalmente al otro lado del río y se trasladó aquí piedra a piedra a finales del XIX, cuando se construyeron los muros altos que encajonaron el Tíber. Esos muros, que hoy nos parecen eternos, cambiaron Roma para siempre: la salvaron de las inundaciones que la ahogaban cada pocos años, pero la separaron de su río. El Trastevere que conocemos, con la espalda vuelta al agua, nació entonces.",
            "Y luego está la estatua de la esquina: un señor con sombrero apoyado en un parapeto de mármol. Es Trilussa, el gran poeta en dialecto romanesco, muerto en 1950, el hombre que se pasó la vida retratando con sorna a curas, políticos y taberneros de esta ciudad. La plaza lleva su nombre, y en el monumento hay versos suyos grabados. Los romanos le tienen una devoción que no le tienen a ningún emperador: los emperadores hablaban latín; Trilussa hablaba como ellos.",
            "Cruza ahora el Ponte Sisto, despacio, que es peatonal y para eso está. Lo construyó Sixto IV —el papa de la Capilla Sixtina, que le debe el nombre— para el Jubileo de 1475, aprovechando los arranques de un puente romano arruinado; fue el primer puente que Roma lograba construir sobre su río en más de mil años, y esa cifra lo dice todo sobre la Edad Media romana. Párate en el centro, mira río abajo: la cúpula de San Pedro flota sobre el agua, sobre todo al atardecer, en una de las vistas más fotografiadas de la ciudad. Estás en el punto exacto donde el barrio del pueblo mira al barrio de los papas, con el Tíber de por medio, como llevan haciendo quinientos años. La foto sale sola; la historia, ya la sabes."
          ]
        },
        {
          id: "san-pietro-montorio",
          nombre: "San Pietro in Montorio y el Tempietto",
          tipo: "Iglesia / mirador",
          dia: 2,
          tour: "Trastevere",
          opcional: true,
          resumenCorto: "En lo alto del Gianicolo, sobre Trastevere: el pequeño templo redondo de Bramante que inauguró la arquitectura del Renacimiento pleno, y una de las mejores vistas de Roma. Subida opcional.",
          datoClave: "El Tempietto (h. 1502) se construyó donde la tradición —errónea— situaba la crucifixión de San Pedro. Se considera el manifiesto del Renacimiento pleno: Bramante ensayó aquí lo que luego propuso para San Pedro del Vaticano.",
          queMirar: "El Tempietto en su patio (mira las proporciones: es un edificio diminuto que fotografía como si fuera enorme) y, unos metros más arriba, la terraza del Gianicolo con Roma entera a los pies.",
          mitoOLeyenda: "La tradición medieval situó la crucifixión de Pedro «entre las dos metas» y la interpretó como este monte (Montorio, «monte de oro»). Hoy se considera un error: el martirio se sitúa en el circo de Nerón, en el Vaticano. El Tempietto conmemora, con perfección absoluta, un lugar equivocado.",
          textoNarrativo: [
            "Si te quedan piernas, esta subida paga bien: arriba esperan el edificio más perfecto del Renacimiento y la mejor vista de Roma. En el patio del convento junto a la iglesia de San Pietro in Montorio hay un templo diminuto y redondo, de apenas unos metros de diámetro, rodeado de dieciséis columnas de granito. Es el Tempietto de Bramante, construido hacia 1502, y los historiadores de la arquitectura lo tratan como se trata un manifiesto: es el momento exacto en que el Renacimiento deja de imitar detalles antiguos y aprende a pensar como los antiguos. Proporciones, ritmo, sobriedad dórica: todo está tan medido que el edificio parece mucho más grande en foto que en persona, un truco de escala que sigue desconcertando a los arquitectos. Cuando unos años después Bramante propuso reconstruir San Pedro del Vaticano, su idea era, en esencia, este templito elevado a coloso. El Tempietto es la semilla de la basílica que viste... o verás mañana.",
            "¿Y por qué aquí? Por un error espléndido. La tradición medieval contaba que San Pedro había sido crucificado «entre las dos metas» —los dos hitos cónicos de un circo— y alguien interpretó que se refería a este monte, el Montorio. Los Reyes Católicos, Isabel y Fernando, financiaron el conjunto para conmemorar el martirio (por eso verás escudos españoles: la iglesia sigue siendo del Estado español, sede de su Academia en Roma). Hoy los estudiosos coinciden en que Pedro murió en el circo de Nerón, junto al Vaticano, y no aquí. Así que el edificio más perfecto del Renacimiento señala, con precisión milimétrica, el sitio equivocado. Hay algo muy romano en eso: la belleza, una vez construida, no necesita tener razón.",
            "La iglesia guarda más historias —aquí estuvo enterrada Beatrice Cenci, la joven ajusticiada por parricidio en 1599 que Roma convirtió en heroína trágica, y ante su altar mayor colgó durante siglos la Transfiguración de Rafael, hoy en el Vaticano—, pero el final del paseo está unos metros más arriba: la terraza del Gianicolo. Roma entera, de cúpula en cúpula, del Vaticano al Palatino. Los romanos suben aquí al mediodía, cuando un cañón dispara una salva —de verdad, cada día desde el siglo XIX, para sincronizar los relojes de la ciudad— y los turistas dan un respingo. Si llegas al atardecer, no hará falta que nadie te explique nada más."
          ]
        }
      ]
    }
  ]
});
