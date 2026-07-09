/* ============================================================
   DÍA 1 — LUNES 13 — TOUR 1: ROMA CLÁSICA
   Para añadir un punto nuevo, copia un objeto de "places" y
   edita sus campos. El campo textoNarrativo es un array de
   párrafos (strings).
   ============================================================ */

window.ROMA_DATA.push({
  day: 1,
  title: "Día 1",
  date: "Lunes 13",
  subtitle: "Roma Clásica",
  tours: [
    {
      id: "tour-1",
      kicker: "Tour 1",
      nombre: "Roma Clásica",
      descripcion: "Del Foro de Trajano al Tíber: mercados imperiales, la colina sagrada del Capitolio, los templos del Foro Boario y la isla del dios de la medicina.",
      minitours: [],
      places: [
        {
          id: "mercado-trajano",
          nombre: "Mercado de Trajano",
          tipo: "Complejo arqueológico",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "Una de las grandes obras de ingeniería de la Roma imperial, asociada al Foro de Trajano y tradicionalmente interpretada como mercado, aunque hoy se entiende también como complejo administrativo.",
          datoClave: "No debe presentarse simplemente como «el primer centro comercial de la historia»: la interpretación moderna apunta a un complejo mixto de oficinas, almacenes y locales, ligado a la administración del Foro de Trajano.",
          queMirar: "La Via Biberatica, las tabernae, la gran fachada semicircular de ladrillo, el aula central abovedada y la forma en que todo el edificio se encaja en la pendiente excavada del Quirinal.",
          mitoOLeyenda: "Durante décadas se popularizó la idea de que era «el primer centro comercial del mundo». Es una etiqueta atractiva, pero la arqueología actual la considera una simplificación: probablemente combinaba funciones administrativas, de almacenaje y comerciales.",
          textoNarrativo: [
            "Imagina Roma hacia el año 110 después de Cristo. El emperador Trajano acaba de conquistar la Dacia, la actual Rumanía, y el oro capturado fluye hacia la capital en cantidades que nadie había visto jamás. Con ese dinero, Trajano decide construir el foro más grande y espectacular de todos los foros imperiales. Pero hay un problema: no queda sitio. El valle entre las colinas está lleno. Así que sus ingenieros hacen algo asombroso: cortan literalmente la ladera de la colina del Quirinal, retiran decenas de metros de tierra y roca, y en esa herida abierta levantan el edificio que tienes delante.",
            "El resultado es una cascada de ladrillo de seis niveles que trepa por la pendiente, con más de ciento cincuenta salas abovedadas. La tradición atribuye el proyecto a Apolodoro de Damasco, el arquitecto de confianza de Trajano, el mismo genio que construyó un puente sobre el Danubio que dejó boquiabierta a la Antigüedad. Aquí no usó mármol para presumir: usó ladrillo y hormigón romano, los materiales del trabajo diario, y con ellos consiguió algo que dos mil años de terremotos, saqueos y reciclajes no han logrado derribar. Hay edificios que sobreviven no por su belleza, sino porque fueron útiles. Este sobrevivió por las dos cosas.",
            "Durante décadas, las guías repitieron una frase seductora: «el primer centro comercial de la historia». Imagínalo: ciento cincuenta tiendas, seis plantas, pasillos llenos de gente... un centro comercial romano. La verdad, como casi siempre, es más interesante que el eslogan. Los arqueólogos creen hoy que muchas de estas salas no eran tiendas, sino oficinas de la administración imperial, almacenes y archivos vinculados al funcionamiento del gigantesco Foro de Trajano que se extendía a sus pies. Es decir: probablemente estás mirando algo más parecido a un ministerio con locales comerciales que a un centro comercial puro. La interpretación exacta sigue debatiéndose, y eso también forma parte del encanto: el edificio guarda silencio sobre su propio propósito.",
            "Fíjate en la calle que atraviesa el complejo a media altura: es la Via Biberatica, una calle romana auténtica, con su pavimento y sus fachadas, congelada en el tiempo. Su nombre quizá venga de «bibere», beber, lo que ha hecho pensar en tabernas y bebidas, aunque tampoco eso es seguro. Recorre con la mirada las tabernae, esos locales de una sola sala con puerta ancha que eran la unidad básica del comercio romano, y busca la gran fachada semicircular: esa curva no es capricho estético, sino la solución de ingeniería para contener la presión de la colina cortada.",
            "El edificio nunca murió del todo. En la Edad Media se convirtió en fortaleza, y sobre él creció la Torre delle Milizie, esa torre medieval inclinada que ves asomar por arriba. Fue convento, cuartel y hoy es museo de los Foros Imperiales. Pocas construcciones del mundo pueden presumir de casi mil novecientos años de uso continuo.",
            "Antes de seguir, haz una cosa: mira la línea donde el ladrillo del mercado se encuentra con la roca de la colina. Ahí está la verdadera lección de este lugar. Roma no se adaptaba al terreno; adaptaba el terreno a Roma. Y cuando el imperio cayó y el mármol de los foros fue arrancado para hacer cal, esta estructura de ladrillo humilde y perfecta siguió en pie, trabajando, cambiando de oficio siglo tras siglo. La belleza se saquea. La utilidad sobrevive."
          ]
        },
        {
          id: "plaza-venezia",
          nombre: "Plaza Venezia",
          tipo: "Plaza",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "El gran nudo del centro de Roma: un palacio renacentista veneciano, el balcón desde el que habló Mussolini y el colosal monumento blanco a Víctor Manuel II.",
          datoClave: "El Vittoriano se inauguró en 1911 para celebrar los 50 años de la unificación de Italia, y desde 1921 alberga la tumba del Soldado Desconocido con su llama perpetua.",
          queMirar: "El contraste entre el mármol blanco botticino del Vittoriano y los tonos cálidos del resto de Roma; el balcón central del Palazzo Venezia; la tumba del Soldado Desconocido con sus dos centinelas.",
          mitoOLeyenda: "Los romanos llevan un siglo burlándose del Vittoriano con apodos como «la máquina de escribir» o «la tarta nupcial». El desprecio inicial fue real —se demolió un barrio medieval entero para construirlo—, aunque hoy la relación de la ciudad con el monumento se ha suavizado.",
          textoNarrativo: [
            "Si ahora miras a tu alrededor, estás en el punto donde Roma entera cambia de marcha. Aquí desembocan la Via del Corso, que sigue el trazado de la antigua Via Flaminia, y las avenidas que llevan al Coliseo y al Vaticano. Durante siglos, quien quería controlar Roma tenía que controlar este cruce. Y por eso esta plaza está llena de capas de poder, una encima de otra, como casi todo en esta ciudad.",
            "La capa más antigua visible es el Palazzo Venezia, ese palacio severo de aspecto casi militar en el lado oeste. Lo levantó a mediados del siglo XV el cardenal veneciano Pietro Barbo, que luego sería el papa Pablo II, y es uno de los primeros grandes edificios renacentistas de Roma, construido —según la tradición— en parte con travertino arrancado del Coliseo, que entonces funcionaba como cantera pública. Siglos después, ese palacio dio nombre a la plaza y acabó siendo escenario de uno de los capítulos más oscuros del siglo XX: Benito Mussolini instaló allí su despacho, y desde el balcón central proclamó el imperio fascista en 1936 y la entrada de Italia en la Segunda Guerra Mundial en 1940. Ese balcón discreto que quizá ni habías notado fue, durante veinte años, el escenario político de Italia.",
            "Y luego está el gigante blanco. El Vittoriano, el monumento a Víctor Manuel II, primer rey de la Italia unificada. Cuando Italia se unificó en 1861, Roma ni siquiera formaba parte del país; la ciudad fue tomada en 1870, y la nueva nación necesitaba desesperadamente demostrar que era heredera legítima de la Roma antigua. La respuesta fue este altar colosal de mármol blanco botticino, iniciado en 1885 sobre proyecto de Giuseppe Sacconi e inaugurado en 1911. Para construirlo se demolió un barrio medieval entero en la ladera del Capitolio, incluida una torre de Pablo III. Los romanos nunca se lo perdonaron del todo: lo llamaron «la máquina de escribir», «la tarta nupcial», «la dentadura postiza». El mármol blanco, traído de Brescia, ni siquiera es del tono dorado del travertino romano: brilla frío entre una ciudad ocre.",
            "Pero hay un rincón del monumento ante el que nadie bromea. Bajo la estatua ecuestre del rey, flanqueada por dos centinelas y una llama que no se apaga, está la tumba del Soldado Desconocido. En 1921, una madre que había perdido a su hijo en la Primera Guerra Mundial, Maria Bergamas, eligió uno entre once ataúdes de soldados sin identificar. Ese cuerpo anónimo viajó en tren desde Aquileia hasta Roma entre multitudes arrodilladas, y descansa aquí desde entonces, representando a los seiscientos mil italianos caídos.",
            "Quédate un momento en el centro de este caos de autobuses y turistas y piensa en lo que tienes alrededor: un palacio papal del Renacimiento, el balcón de un dictador, el altar de una nación joven que quería parecer eterna, y debajo de todo, invisibles, las calles de la Roma antigua. Esta plaza no es bonita en el sentido clásico. Es algo mejor: es un resumen de dos mil años de ambición en trescientos metros."
          ]
        },
        {
          id: "campidoglio",
          nombre: "Plaza del Campidoglio",
          tipo: "Plaza monumental",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "La cima de la colina sagrada de Roma, rediseñada por Miguel Ángel en el siglo XVI: una de las plazas más perfectas jamás proyectadas.",
          datoClave: "La estatua ecuestre de Marco Aurelio sobrevivió a la Edad Media porque durante siglos se creyó que representaba a Constantino, el emperador cristiano. La del centro de la plaza es una copia; el original está protegido en los Museos Capitolinos.",
          queMirar: "El pavimento estrellado diseñado por Miguel Ángel, la escalinata cordonata, la estatua ecuestre, las fachadas de los tres palacios y el hecho sutil de que la plaza da la espalda al Foro y mira hacia la ciudad papal.",
          mitoOLeyenda: "Según la tradición recogida por Tito Livio, en el año 390 a.C. los gansos sagrados de Juno, criados en esta colina, despertaron a los defensores durante el asalto nocturno de los galos y salvaron la ciudadela. Es un relato legendario patriótico, no un hecho verificable.",
          textoNarrativo: [
            "Antes de subir esta escalinata, piensa en cuánta gente ha subido aquí a lo largo de dos mil quinientos años, y a qué venía. Porque esta colina, el Capitolio, la más pequeña de las siete colinas de Roma, fue durante toda la Antigüedad el lugar más sagrado del mundo romano. Aquí arriba estaba el templo de Júpiter Óptimo Máximo, el corazón religioso del Estado. Aquí terminaban los desfiles triunfales: el general victorioso, con la cara pintada de rojo como el propio Júpiter, subía entre multitudes para depositar su corona de laurel ante el dios. La palabra «capitolio» que hoy usan parlamentos de medio mundo nace exactamente aquí, bajo tus pies.",
            "Y sin embargo, la plaza que ves no es antigua. Es del Renacimiento, y tiene una fecha y un motivo muy concretos. En 1536, el emperador Carlos V anunció su visita a Roma, y el papa Pablo III miró la cima del Capitolio y sintió vergüenza: aquello era un descampado embarrado entre edificios medievales, donde pastaban cabras. Así que llamó al artista más famoso vivo: Miguel Ángel Buonarroti. Le encargó convertir aquel barrizal en el centro simbólico de la Roma cristiana. Miguel Ángel, que ya pasaba de los sesenta años, diseñó todo lo que ves: la suave rampa de subida, la cordonata, pensada para poder subirla a caballo; las fachadas de los palacios; y ese hipnótico pavimento con una estrella de doce puntas que parece expandirse desde el centro. Murió mucho antes de verlo terminado —la plaza se completó siglos después—, pero se siguió su diseño.",
            "Hay un detalle genial que casi nadie nota: la plaza da la espalda al Foro Romano. Durante toda la Antigüedad, el Capitolio miraba hacia el Foro, hacia la Roma de los emperadores. Miguel Ángel giró el eje entero de la colina hacia el otro lado, hacia San Pedro y la ciudad de los papas. Es una declaración política hecha con arquitectura: la Roma antigua queda atrás; el poder ahora mira al Vaticano.",
            "En el centro, la estatua ecuestre de Marco Aurelio, el emperador filósofo. Que exista es casi un milagro. Roma estaba llena de estatuas ecuestres de bronce, y prácticamente todas fueron fundidas en la Edad Media para hacer monedas y campanas. Esta se salvó por un malentendido magnífico: durante siglos se creyó que el jinete era Constantino, el primer emperador cristiano, y destruirla habría sido sacrilegio. Cuando los estudiosos comprendieron que era Marco Aurelio, la estatua ya era intocable por otra razón: era demasiado querida. La que ves en la plaza es una copia de 1981; el original, dorado y frágil, vive protegido dentro de los Museos Capitolinos, en los palacios que te rodean, junto a la Loba Capitolina y el coloso de Constantino.",
            "Y una leyenda para terminar, de las que fundan ciudades. Cuentan las fuentes antiguas —Tito Livio entre ellas— que cuando los galos asaltaron Roma de noche en el año 390 antes de Cristo, los perros no ladraron, pero los gansos sagrados de Juno, criados aquí arriba, graznaron y batieron las alas, despertando a los defensores. Roma se salvó por unos gansos. ¿Ocurrió de verdad? No lo sabemos; suena a cuento patriótico pulido durante siglos. Pero los romanos lo creyeron tanto que cada año paseaban un ganso en andas. Antes de irte, busca la vista lateral hacia el Foro desde los laterales de la plaza: el mejor balcón gratuito sobre mil años de historia."
          ]
        },
        {
          id: "piazzale-caffarelli",
          nombre: "Piazzale Caffarelli",
          tipo: "Mirador y jardín",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "Una terraza tranquila en la cima del Capitolio, junto al lugar donde se alzó el templo más importante de la Roma antigua.",
          datoClave: "Bajo el vecino Palazzo Caffarelli sobreviven restos de la plataforma del templo de Júpiter Óptimo Máximo, el santuario supremo del Estado romano, consagrado según la tradición hacia el 509 a.C.",
          queMirar: "La vista sobre los tejados hacia el Tíber y el Trastevere, y —dentro de los Museos Capitolinos— los enormes bloques de toba de los cimientos del templo de Júpiter.",
          mitoOLeyenda: "La tradición cuenta que al excavar los cimientos del templo apareció una cabeza humana intacta, interpretada como presagio de que Roma sería «cabeza del mundo»: de ahí, se decía, el nombre «Capitolium». Es una etimología legendaria, no histórica.",
          textoNarrativo: [
            "Durante siglos, miles de personas han pasado por esta terraza sin saber que estaban caminando junto al edificio más importante de la Roma antigua. No el más grande, ni el más bello: el más importante. Porque aquí, en esta esquina suroeste del Capitolio, se alzaba el templo de Júpiter Óptimo Máximo, «el mejor y el más grande». Consagrado, según la tradición, en el 509 antes de Cristo, el mismo año en que Roma expulsó a sus reyes y fundó la República, fue durante mil años el centro religioso del Estado: aquí juraban los cónsules, aquí terminaban los triunfos militares, aquí se guardaban los libros proféticos de la Sibila.",
            "Del templo casi no queda nada a la vista, y esa ausencia cuenta su propia historia: fue tan saqueado, tan reutilizado, que se lo tragó la ciudad. Pero no desapareció del todo. Bajo el Palazzo Caffarelli —el palacio que da nombre a esta terraza, construido en el siglo XVI por una familia noble romana y que llegó a ser embajada de Prusia y de Alemania— los arqueólogos encontraron tramos imponentes de la plataforma de cimentación: bloques de toba gris apilados en muros de dimensiones casi absurdas, hoy visibles dentro de los Museos Capitolinos. Cuando los veas, piensa que sostuvieron un templo con tres cámaras, para Júpiter, Juno y Minerva, coronado por una cuadriga de terracota y, más tarde, reconstruido con mármol y oro tras varios incendios.",
            "La tradición romana contaba algo curioso sobre este lugar: al excavar los cimientos, los obreros habrían encontrado una cabeza humana en perfecto estado, y los adivinos lo interpretaron como señal de que Roma sería «caput mundi», la cabeza del mundo. De esa cabeza, «caput», vendría el nombre Capitolium. Es casi seguro una leyenda etimológica inventada a posteriori, pero dice mucho de cómo los romanos entendían esta colina: no como un lugar con historia, sino como un lugar con destino.",
            "Hoy el Piazzale Caffarelli es un respiro: una terraza ajardinada, silenciosa, donde los romanos vienen a casarse por lo civil. Asómate a la balaustrada y deja que la vista haga el resto: los tejados, las cúpulas, el Tíber, el Trastevere al fondo. Estás mirando la ciudad desde el punto exacto donde los antiguos creían que Júpiter la protegía. El dios se fue, el templo cayó, y la vista sigue siendo divina."
          ]
        },
        {
          id: "teatro-marcelo",
          nombre: "Teatro Marcelo",
          tipo: "Teatro antiguo",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "El gran teatro de piedra de Augusto, hermano mayor arquitectónico del Coliseo, que sobrevivió convirtiéndose en fortaleza y palacio, y donde todavía hoy vive gente.",
          datoClave: "Se terminó hacia el 13-11 a.C., casi un siglo antes que el Coliseo, cuyo sistema de arcadas superpuestas anticipa claramente. En sus pisos superiores hay apartamentos habitados en la actualidad.",
          queMirar: "Los dos órdenes de arcadas conservados (dórico y jónico), la línea donde el travertino antiguo se convierte en palacio renacentista, y las tres columnas del vecino templo de Apolo Sosiano.",
          mitoOLeyenda: "A menudo se le llama «el pequeño Coliseo» y algunos visitantes creen que es una copia. Es al revés: el teatro es anterior, y fue el Coliseo el que heredó su lenguaje arquitectónico.",
          textoNarrativo: [
            "A primera vista parece un Coliseo a medias, y muchos pasan de largo pensando exactamente eso. Error: estás mirando al maestro, no al alumno. Este teatro se terminó hacia el año 13 antes de Cristo, casi un siglo antes de que se pusiera la primera piedra del Coliseo. Sus dos pisos de arcadas —dórico abajo, jónico arriba— son el ensayo general del lenguaje arquitectónico que el anfiteatro Flavio convertiría en icono mundial. Cuando los arquitectos del Coliseo buscaron un modelo, miraron aquí.",
            "La historia del edificio empieza con Julio César, que quiso construir un teatro de piedra que rivalizara con el de Pompeyo, su gran enemigo. Fue asesinado antes de verlo apenas empezado, y el proyecto lo heredó y terminó Augusto, que lo dedicó a la persona cuya muerte más le dolió en la vida: su sobrino Marcelo, el joven que todos señalaban como su sucesor, muerto a los diecinueve años. Este teatro es, entre otras cosas, el monumento funerario de una dinastía que pudo ser y no fue. Aquí cabían, según los cálculos antiguos y modernos, entre quince mil y veinte mil espectadores viendo comedias, tragedias y mimos, con el Tíber a la espalda.",
            "Y entonces llega la parte asombrosa: este edificio nunca dejó de usarse. Cuando el imperio cayó y los espectáculos cesaron, el teatro era demasiado sólido para derribarlo y demasiado valioso para ignorarlo. En la Edad Media, la poderosa familia Pierleoni lo convirtió en fortaleza que controlaba el paso del río. En el siglo XVI, los Savelli encargaron a Baldassarre Peruzzi —uno de los grandes arquitectos del Renacimiento— construir un palacio elegante directamente encima de las arcadas antiguas. Después pasó a los Orsini. Mira hacia arriba y verás la costura: travertino romano de dos mil años en los pisos bajos y, sobre él, sin interrupción, un palacio renacentista con sus ventanas. Y dentro de ese palacio, hoy, hay apartamentos privados. Hay romanos que vuelven a casa cada noche atravesando un teatro de Augusto.",
            "Antes de irte, fíjate en las tres columnas corintias esbeltas que se alzan a un lado, sobre un podio: son del templo de Apolo Sosiano, un santuario mucho más antiguo que el teatro, reconstruido en época de Augusto. Sus frontones guardaban esculturas griegas traídas como botín de guerra.",
            "Este rincón enseña la regla secreta de Roma mejor que ningún museo: aquí nada se demuele, todo se reutiliza. Un teatro se hace fortaleza, la fortaleza se hace palacio, el palacio se hace vivienda. Dos mil años de historia inmobiliaria en un solo edificio que sigue, tercamente, habitado."
          ]
        },
        {
          id: "templo-portuno",
          nombre: "Templo de Portuno",
          tipo: "Templo romano",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "Un pequeño templo rectangular junto al Tíber, dedicado al dios del puerto fluvial, y uno de los edificios romanos republicanos mejor conservados del mundo.",
          datoClave: "Sobrevivió casi intacto porque en el año 872 fue consagrado como iglesia (Santa Maria Egiziaca). La conversión en iglesia fue el mejor seguro de vida de la arquitectura antigua.",
          queMirar: "El podio elevado con su escalinata frontal única, las columnas jónicas exentas del pórtico y las semicolumnas adosadas a los muros: el ejemplo de libro del templo «pseudoperíptero».",
          mitoOLeyenda: "Durante siglos se le llamó erróneamente «templo de la Fortuna Viril». El nombre se popularizó sin base firme; hoy la identificación más aceptada es Portuno, dios de puertos y puertas, por su posición junto al antiguo puerto fluvial.",
          textoNarrativo: [
            "Antes de que este lugar fuera una postal, fue un puerto. Donde ahora pasan coches, atracaban barcazas cargadas de grano, vino y aceite que subían por el Tíber desde Ostia. Esto era el Foro Boario, el mercado de ganado de Roma, el puerto comercial más antiguo de la ciudad, un caos de cuerdas, animales, estibadores y comerciantes de medio Mediterráneo. Y presidiendo ese caos, este pequeño templo perfecto, dedicado con toda lógica a Portuno: el dios que protegía los puertos y las puertas, el guardián de las llegadas y las salidas.",
            "El edificio que ves tomó su forma actual en el siglo I antes de Cristo, en plena República, aunque hubo templos anteriores en el mismo sitio. Y es un pequeño manual de arquitectura romana en tres dimensiones. Los griegos rodeaban sus templos de columnas por los cuatro lados y los hacían accesibles desde cualquier ángulo. Los romanos no: un templo romano es un escenario. Se alza sobre un podio alto, se entra solo por delante, por una única escalinata frontal, y todo está pensado para mirar hacia la plaza donde se reunía la gente. Fíjate: las cuatro columnas jónicas del pórtico son exentas, de travertino, pero las de los lados y la parte trasera son semicolumnas embebidas en el muro. Es lo que los especialistas llaman «pseudoperíptero»: la elegancia griega convertida en fachada, el pragmatismo romano por debajo. Este templo aparece en los manuales de historia de la arquitectura de todo el mundo precisamente por eso.",
            "¿Y cómo es posible que un templo pagano de dos mil años esté tan entero, con su techo, sus muros y sus columnas? La respuesta es la de casi siempre en Roma: se hizo cristiano. En el año 872 fue consagrado como iglesia dedicada a Santa María Egipciaca, una prostituta de Alejandría convertida en ermitaña del desierto, curiosamente venerada en un barrio que entonces tenía fama dudosa. Ser iglesia lo salvó del destino de sus hermanos: nadie arranca columnas de una casa de Dios. Los frescos medievales de aquel uso aún sobreviven en su interior.",
            "Durante siglos, eso sí, se le llamó con un nombre equivocado: «templo de la Fortuna Viril». Los anticuarios del Renacimiento repartían nombres con más entusiasmo que pruebas, y este se quedó pegado hasta hace poco. Hoy los arqueólogos prefieren Portuno, por pura lógica topográfica: era el dios del puerto y esto era el puerto.",
            "Míralo una última vez antes de cruzar hacia su vecino redondo: pequeño, serio, funcional, en pie desde antes de Julio César. Los foros imperiales, cubiertos de oro, son ruinas. El templito del puerto sigue entero. En Roma, la supervivencia rara vez premia al más grande."
          ]
        },
        {
          id: "templo-hercules",
          nombre: "Templo de Hércules Víctor",
          tipo: "Templo romano",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "El edificio de mármol más antiguo que se conserva en Roma: un templo circular griego en pleno corazón del mercado romano, del siglo II a.C.",
          datoClave: "Está construido en mármol pentélico traído desde Grecia, el mismo de la Acrópolis de Atenas, en una época en la que Roma todavía construía en toba y ladrillo.",
          queMirar: "El anillo de veinte columnas corintias, la celda circular central, y las diferencias de material en las reparaciones (una columna y capiteles repuestos en mármol de Luni).",
          mitoOLeyenda: "Durante siglos se le llamó «templo de Vesta» por su forma redonda, que recordaba al templo de las vestales del Foro. El nombre es un error clásico de los anticuarios: nunca tuvo relación con Vesta.",
          textoNarrativo: [
            "Hay un momento, en el siglo II antes de Cristo, en que Roma se mira al espejo y decide que quiere parecer griega. Acaba de conquistar Grecia, y como escribió el poeta Horacio, «la Grecia conquistada conquistó a su fiero vencedor». Los generales vuelven con barcos llenos de estatuas, los ricos aprenden griego, y alguien con muchísimo dinero encarga este templo: redondo como un templo griego, con veinte columnas corintias esbeltas y, sobre todo, hecho de mármol pentélico, traído por mar desde las canteras de Atenas, el mismo mármol del Partenón. Para que te hagas una idea del gesto: en esa época, Roma entera era una ciudad de toba volcánica, ladrillo y madera. Esto era como levantar un edificio de titanio en un pueblo de adobe. Es, muy probablemente, el edificio de mármol más antiguo que sobrevive en toda la ciudad.",
            "¿Quién lo pagó? La hipótesis más aceptada apunta a Marco Octavio Herenio, un rico mercader de aceite, y no es casualidad: Hércules era el patrón de los comerciantes de aceite, y estamos en pleno Foro Boario, el gran mercado junto al puerto. Algunos estudiosos atribuyen el diseño a Hermodoro de Salamina, un arquitecto griego que trabajaba en Roma por entonces. Nada de esto es seguro al cien por cien —los arqueólogos lo debaten desde hace más de un siglo—, pero la combinación encaja: dinero de comerciante, dios de comerciantes, arquitecto griego, mármol griego, en el mercado más activo de Roma.",
            "Y aquí viene el malentendido que lo acompañó durante siglos: como es redondo, todo el mundo lo llamó «templo de Vesta», porque el famoso templo de las vestales del Foro Romano también lo era. El nombre aparece en grabados, en guías antiguas, en cuadros. Es completamente falso: nunca tuvo nada que ver con Vesta ni con su fuego sagrado. La forma redonda aquí no es romana ni vestal: es griega, el tipo de edificio llamado tholos. Que un error de identificación pueda durar quinientos años dice mucho sobre cómo se escribe —y se corrige— la historia.",
            "Como su vecino Portuno, sobrevivió gracias al bautismo: en la Edad Media fue consagrado como iglesia, y eso mantuvo el anillo de columnas en pie. Fíjate bien y verás las cicatrices del tiempo: una de las veinte columnas desapareció y algunos capiteles fueron repuestos con mármol de Luni, más blanco, en restauraciones antiguas. El tejado actual tampoco es el original, que probablemente remataba en una cubierta cónica con friso de mármol.",
            "Dos templos, uno cuadrado y uno redondo, uno romano y uno griego de espíritu, a veinte metros el uno del otro, los dos vivos tras veintidós siglos. Pocas esquinas del mundo resumen tan bien una civilización entera."
          ]
        },
        {
          id: "bocca-verita",
          nombre: "Bocca della Verità",
          tipo: "Escultura / lugar legendario",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "Un enorme disco de mármol con rostro barbudo en el pórtico de Santa Maria in Cosmedin: probablemente una tapa de desagüe romana convertida en el detector de mentiras más famoso del mundo.",
          datoClave: "La hipótesis más aceptada es que fue una tapa de drenaje o boca de fuente romana, quizá con el rostro del dios Océano. Está en el pórtico de la iglesia desde 1632.",
          queMirar: "El rostro del disco (ojos, boca y nariz perforados), y ya que estás: el interior medieval de Santa Maria in Cosmedin, con su pavimento cosmatesco, una de las iglesias medievales más auténticas de Roma.",
          mitoOLeyenda: "La leyenda medieval dice que la boca muerde la mano de quien jura en falso. Se contaba ya en el siglo XI y se usaba como prueba moral para esposas sospechosas de adulterio. Es pura leyenda —magnífica— amplificada en 1953 por la película «Vacaciones en Roma».",
          textoNarrativo: [
            "Piensa en lo absurdo y maravilloso de lo que estás a punto de hacer: guardar cola para meter la mano en la boca de una tapa de alcantarilla romana. Porque eso es, casi con seguridad, este disco de mármol de casi dos metros: los arqueólogos creen que fue una tapa de drenaje o la boca de una fuente monumental de la Roma antigua, tallada con el rostro de una divinidad de las aguas, probablemente Océano, con sus ojos, nariz y boca perforados para dejar pasar el agua. Una pieza de fontanería imperial. De primera calidad, eso sí.",
            "Nadie sabe con certeza cuándo ni cómo empezó la leyenda, pero en la Edad Media ya estaba en marcha: se decía que quien metiera la mano en la boca y jurara en falso, la perdería de un mordisco. La «Boca de la Verdad» se convirtió en un detector de mentiras de piedra, y las crónicas medievales cuentan que se usaba especialmente en un tipo de juicio muy concreto: maridos que traían aquí a sus esposas sospechosas de adulterio. Hay una versión picaresca de la historia, repetida durante siglos, sobre una mujer astuta que organizó que su amante, disfrazado de loco, la abrazara delante de todos justo antes de la prueba; así pudo jurar, técnicamente sin mentir, que ningún hombre la había abrazado salvo su marido y aquel pobre loco. La boca, dicen, no tuvo más remedio que dejarle la mano intacta. Es una fábula, claro, pero una fábula con mil años de rodaje.",
            "El disco no siempre estuvo aquí. Anduvo por los alrededores del Foro Boario —esta zona fue el puerto y mercado de la Roma antigua— y en 1632 se colocó en el pórtico de la iglesia de Santa Maria in Cosmedin, donde sigue. En 1953, una escena improvisada lo convirtió en estrella mundial: en «Vacaciones en Roma», Gregory Peck mete la mano, finge que la boca se la ha arrancado, y Audrey Hepburn grita de verdad, porque —según se cuenta— el actor no le había avisado de la broma. Esa risa espontánea está en la película, y desde entonces la cola no ha parado.",
            "Un consejo: no dejes que la tapa de alcantarilla te eclipse la iglesia. Santa Maria in Cosmedin es una joya medieval de verdad, austera y hermosa, con su campanario románico de siete pisos y un pavimento cosmatesco que parece un tapiz de piedra. Sirvió a la comunidad griega de Roma —«Cosmedin» probablemente viene del griego, «adornada»— y bajo el altar se venera, según la tradición, el cráneo de San Valentín. Hechos, hipótesis y leyendas conviven aquí puerta con puerta, como en toda Roma. Mete la mano si quieres. Pero di la verdad, por si acaso."
          ]
        },
        {
          id: "isla-tiberina",
          nombre: "Isla Tiberina",
          tipo: "Isla",
          dia: 1,
          tour: "Roma Clásica",
          resumenCorto: "La única isla del Tíber en Roma: consagrada al dios de la medicina desde el 293 a.C., lleva más de dos mil años dedicada a curar enfermos.",
          datoClave: "El Ponte Fabricio, que la une a la orilla izquierda, se construyó en el 62 a.C. y es el puente romano más antiguo de la ciudad que sigue en uso en su forma original.",
          queMirar: "La inscripción de Lucio Fabricio repetida en el puente, los restos del revestimiento de travertino con forma de proa de barco en la punta de la isla, y el hospital Fatebenefratelli aún en funcionamiento.",
          mitoOLeyenda: "La leyenda fundacional cuenta que la serpiente sagrada de Esculapio, traída en barco desde Grecia durante una peste, saltó al agua y nadó hasta la isla, eligiéndola como sede del dios. Los romanos llegaron a revestir la isla de travertino para darle forma de nave, con un obelisco como mástil.",
          textoNarrativo: [
            "Corre el año 293 antes de Cristo y Roma se muere. Una peste devasta la ciudad, los dioses locales no responden, y el Senado, desesperado, consulta los libros proféticos de la Sibila. La respuesta: hay que traer a Esculapio, el dios griego de la medicina, desde su santuario de Epidauro. Una embajada zarpa hacia Grecia y vuelve con el dios en su forma sagrada: una serpiente viva. Y aquí la tradición cuenta el momento mágico: cuando el barco remontaba el Tíber, la serpiente se deslizó por la borda, nadó hasta esta isla y se enroscó entre los juncos. El dios había elegido casa. Roma construyó aquí su templo, y —esto es lo extraordinario— la peste cesó.",
            "¿Ocurrió así? Es una leyenda fundacional, por supuesto, contada por las fuentes antiguas con todo el aparato del milagro. Pero lo que vino después es historia sólida y casi increíble: esta isla lleva desde entonces, más de veintitrés siglos, dedicada a curar gente. Al templo de Esculapio acudían los enfermos a dormir, esperando que el dios les revelara la cura en sueños. Los esclavos enfermos, abandonados aquí por amos que no querían pagar su cuidado, fueron protegidos por un edicto del emperador Claudio: si sanaban, quedaban libres. En 1584 se fundó el hospital Fatebenefratelli, «hermanos, haced el bien», que sigue funcionando hoy: los romanos siguen naciendo en la isla de Esculapio. Y en la iglesia de San Bartolomé, levantada hacia el año 1000 por el emperador Otón III sobre las ruinas mismas del templo, un pozo medieval ocupa quizá el lugar de la fuente sagrada del dios.",
            "Los romanos, que no hacían nada a medias, decidieron además convertir la metáfora en piedra: si el dios había llegado en barco, la isla sería un barco. Revistieron las puntas de la isla con muros de travertino tallados como proa y popa de nave, y plantaron un obelisco en el centro a modo de mástil. Baja a la punta sur de la isla, hacia el río, y todavía podrás ver un fragmento de aquella proa de piedra, con la serpiente de Esculapio esculpida, navegando desde hace dos mil años contra la corriente.",
            "Y luego están los puentes. El Ponte Fabricio, el que une la isla con la orilla del centro, se construyó en el año 62 antes de Cristo —el año después de que Cicerón desmontara la conjura de Catilina— y es el puente más antiguo de Roma que sigue usándose tal cual. Su constructor, Lucio Fabricio, hizo grabar su nombre en la piedra cuatro veces, por si quedaban dudas de quién merecía el crédito. Cruzarlo es hacer exactamente lo que hacía un romano de la República, por el mismo suelo, sobre los mismos arcos.",
            "Una isla-barco, un dios serpiente, un hospital de dos mil años y el puente más viejo de la ciudad. Todo en doscientos setenta metros de largo. Si Roma entera es un milagro de continuidad, esta isla es su versión concentrada."
          ]
        }
      ]
    }
  ]
});
