// Página Vodou, parte P: la religión en sí (creencias, nanchon, lwa, clero, ritual, mitos). Traducción al español.
DATA.vodou_P = {
  blocks: [
  {
    id: "p_bondye",
    name: "Bondye: un solo Dios, lejano",
    summary: `<p>El vudú no es politeísmo en sentido simple. Los practicantes creen en <b>un Dios supremo, Bondye</b> (del francés <i>Bon Dieu</i>, "Buen Dios"), también llamado <i>Gran Mèt</i> ("el Gran Maestro"). Bondye creó el mundo y los espíritus, pero está <b>lejos</b>: no hay altar, ni ritmo de tambor, ni posesión para Bondye. La gente se dirige a Bondye directamente en la oración y en el habla cotidiana ("si Bondye vle", "si Dios quiere"), pero el trabajo práctico de la religión se hace con los <b>lwa</b>, los espíritus que actúan como intermediarios.</p>
<p>Los estudiosos comparan esta estructura con las religiones de África occidental y central, donde un dios supremo lejano (Mawu-Lisa entre los fon, Nzambi entre los kongo, Olodumare entre los yoruba) está por encima de muchas deidades activas. En Haití, el Dios supremo tomó el nombre cristiano y fue identificado con el Dios de la Iglesia católica, a la que también asisten la mayoría de los practicantes del vudú. Esta es una de las razones por las que muchos haitianos no viven el vudú y el catolicismo como dos "religiones" separadas.</p>`,
    links: [
      { what: "El nombre viene del francés", detail: "Bondye es la forma en criollo haitiano de Bon Dieu; Gran Mèt (\"Gran Maestro\") es un sinónimo común. El propio vocabulario muestra la capa católica de la religión haitiana.", src: ["P21", "P19"] },
      { what: "Un creador lejano", detail: "Los textos introductorios y académicos coinciden en que Bondye está lejos de la humanidad y canaliza su poder a través de los lwa, que fueron creados para ayudar a gobernar a las personas y la naturaleza.", src: ["P19", "P16", "P8"] },
      { what: "Paralelos con los dioses supremos africanos", detail: "Desmangles analiza la teología haitiana como un encuentro de cosmologías africanas (fon, yoruba, kongo) y católicas, con un creador lejano por encima de espíritus activos, un patrón presente en toda África occidental y central.", src: ["P4"] },
      { what: "Ningún culto a Bondye", detail: "Métraux observó que los campesinos haitianos tienen a Dios en gran respeto, pero no le sirven con ritos: las ceremonias, ofrendas y posesiones conciernen a los lwa y a los muertos.", src: ["P2"] },
      { what: "Si Bondye vle", detail: "Las referencias a la voluntad de Dios forman parte del habla cotidiana haitiana en todas las religiones, vudú, católica y protestante; la creencia común en un solo Dios es un puente entre los practicantes del vudú y sus vecinos cristianos.", src: ["P3", "P8"] },
      { what: "El vudú como monoteísmo", detail: "El estudioso haitiano Gerdes Fleurant describe el vudú como una religión monoteísta con un único Dios supremo, frente al estereotipo de un culto \"pagano\".", src: ["P41"] }
    ],
    see: ["p_lwa", "p_chromos"]
  },

  {
    id: "p_lwa",
    name: "Los lwa: espíritus intermediarios",
    summary: `<p>Los <b>lwa</b> (también llamados <i>mistè</i>, <i>zanj</i>, <i>sen</i> o simplemente "los espíritus") son las potencias activas del vudú. Cada lwa tiene una personalidad, un dominio (el mar, el hierro y la guerra, el amor, la agricultura, la muerte), colores, comidas, bebidas, días, cantos y ritmos de tambor preferidos, y un dibujo ritual (<i>vèvè</i>). Pertenecen a "naciones" (<i>nanchon</i>) que llevan nombres de pueblos y lugares africanos, y muchos tienen varias "caras" en distintas naciones.</p>
<p>A los lwa no se les rinde culto desde lejos: <b>vienen</b>. En las ceremonias "montan" a personas iniciadas y no iniciadas (posesión) para hablar, aconsejar, curar, regañar y bailar. Muchos lwa se <b>heredan</b> en las familias, ligados a la tierra de una familia (el lakou) y transmitidos con ella. La palabra fon <i>vodún</i>, que significa "espíritu" o "deidad", dio su nombre a la religión. Desde la época colonial, los lwa se asocian con <b>santos católicos</b> cuyas estampas impresas están en los altares del vudú.</p>`,
    links: [
      { what: "La palabra vudú es fon", detail: "Vodou viene de la palabra fon (Benín) vodún, \"espíritu\" o \"deidad\"; la religión surgió del vodun de África occidental combinado con el catolicismo en la colonia de Saint-Domingue.", src: ["P16"] },
      { what: "Hechos por Dios para ayudar a gobernar el mundo", detail: "Los lwa se entienden como espíritus hechos por Dios para ayudar a gobernar a la humanidad y la naturaleza; por eso son ellos, y no Bondye, quienes reciben el servicio.", src: ["P16", "P19"] },
      { what: "Imperfectos, exigentes, cercanos", detail: "Los lwa se describen como seres cambiantes e imperfectos que sirven y acompañan a las personas en una relación de reciprocidad, no como dioses morales lejanos.", src: ["P19", "P3"] },
      { what: "Nombres que remiten a África", detail: "Los trabajos lingüísticos muestran que muchos nombres de lwa corresponden a palabras fon, yoruba y kongo (Danbala, Ayida, Legba, Loko, Ayizan, Simbi), prueba de una transmisión directa por africanos esclavizados.", src: ["P14", "P26"] },
      { what: "Los espíritus migran entre naciones", detail: "Hebblethwaite documenta la \"migración de espíritus\": lwa de los ritos del golfo de Benín (Rada, Nago) aparecen también en ritos de origen kongo como el Petwo, a veces con nuevos epítetos.", src: ["P14"] },
      { what: "Heredados con la tierra", detail: "Los lwa de familia (lwa rasin, lwa eritaj) se sirven en la tierra de la familia; las obligaciones hacia ellos pasan de generación en generación con el lakou y su cementerio.", src: ["P2", "P44"] },
      { what: "Asociados con santos", detail: "El año ritual del vudú sigue el calendario católico: Ogou se celebra el día de Santiago, Danbala el día de San Patricio, los antepasados en Todos los Santos y el Día de los Fieles Difuntos.", src: ["P16", "P4"] },
      { what: "Cada lwa tiene su vèvè", detail: "Cada lwa tiene un dibujo ritual, el vèvè, que recuerda sus atributos y se traza en el suelo para llamarlo.", src: ["P41", "P25"] }
    ],
    see: ["p_nanchon", "p_possession", "p_chromos", "p_sosyete_lakou", "h2"]
  },

  {
    id: "p_lemo",
    name: "Lemò: los muertos y los antepasados",
    summary: `<p>Junto a los lwa, el vudú sirve a <b>los muertos</b> (<i>lemò</i>, <i>zansèt</i>). Los muertos no se han ido: siguen siendo miembros de la familia, deben ser enterrados como corresponde, alimentados y recordados, y pueden proteger o castigar a los vivos. Los funerales incluyen varios ritos, entre ellos el <i>desounen</i>, que separa las partes espirituales de la persona del cuerpo, y, un año y un día después, la ceremonia que "saca al muerto de debajo del agua" (<i>wete mò anba dlo</i>), tras la cual un antepasado puede ser honrado como espíritu, y algunos incluso pueden convertirse en lwa.</p>
<p>En el Haití rural, el cementerio familiar se encuentra dentro del lakou, el conjunto habitacional de la familia extensa. Los historiadores señalan su doble significado: las personas esclavizadas no podían conservar tumbas familiares, así que un cementerio familiar en la tierra propia es también un signo de libertad. A los muertos se les honra especialmente el <b>1 y 2 de noviembre</b> (Todos los Santos, Fieles Difuntos), época de la <b>Fèt Gede</b>.</p>`,
    links: [
      { what: "Fiestas el 1 y 2 de noviembre", detail: "Los espíritus de los antepasados y de los muertos recientes se honran con fiestas en el Día de Todos los Santos y el Día de los Fieles Difuntos, en consonancia con el calendario católico.", src: ["P16", "P28"] },
      { what: "El desounen al morir", detail: "El rito del desounen separa los elementos del alma del cadáver; Deren y Métraux lo describen en detalle.", src: ["P18", "P1", "P2"] },
      { what: "Un año y un día bajo el agua", detail: "Un año y un día después de la muerte, la ceremonia nocturna de wete mò anba dlo trae de vuelta de las aguas el espíritu del difunto para que pueda servir a la familia.", src: ["P17", "P18"] },
      { what: "Alimentar a los muertos", detail: "Métraux describe el manje mò, la comida ofrecida a los muertos de la familia, como una obligación cuyo descuido trae desgracias.", src: ["P2", "P18"] },
      { what: "Paralelos en Benín", detail: "Desmangles señala que las ceremonias fon de recuperación de los muertos en Benín son paralelas al rito haitiano de recuperar a los muertos.", src: ["P18", "P4"] },
      { what: "El cementerio familiar como libertad", detail: "En el lakou, el cementerio familiar une a los descendientes con sus orígenes y su tierra; como los esclavizados no podían mantener tumbas, también simboliza la libertad.", src: ["P44"] },
      { what: "La genealogía recitada en el ritual", detail: "Al comienzo de los rituales en un lakou, el grupo de descendencia recita la genealogía de sus espíritus y antepasados, manteniendo viva oralmente la historia familiar.", src: ["P44"] }
    ],
    see: ["p_nanm", "p_gede", "p_paket_govi", "p_sosyete_lakou"]
  },

  {
    id: "p_nanm",
    name: "El alma: gwo bonnanj y ti bonnanj",
    summary: `<p>El vudú enseña que la persona está hecha de varias partes. El <b>kò kadav</b> es el cuerpo físico. El <b>gwo bonnanj</b> ("gran ángel bueno") y el <b>ti bonnanj</b> ("pequeño ángel bueno") son dos componentes espirituales; muchos relatos mencionan también el <i>nanm</i> (alma vital) y el <i>zetwal</i> (la estrella o el destino de cada uno). A grandes rasgos, uno de los bonnanj es la fuerza vital y la sede del yo, el otro la conciencia y la personalidad.</p>
<p>Qué parte hace qué <b>no es uniforme</b>: estudiosos y practicantes describen la división de distintas maneras, y no coinciden en cuál parte va a Ginen "bajo el agua" y cuál regresa a Dios tras la muerte. Lo que comparten todos los relatos es que las partes espirituales deben separarse ritualmente del cuerpo al morir, y que durante la posesión un lwa desplaza temporalmente parte del espíritu de la persona. Esta teoría del alma explica también las creencias sobre el "zombi" como alma robada o cuerpo sin su espíritu.</p>`,
    links: [
      { what: "Tres componentes", detail: "La entrada de Britannica resume la teología vudú como cuerpo, ti bonnanj (personalidad y conciencia) y gwo bonnanj (de origen divino).", src: ["P17"] },
      { what: "Los relatos difieren", detail: "Britannica envía el gwo bonnanj a Ginen bajo las aguas, mientras que otra síntesis académica dice que el ti bonnanj pasa un año y un día bajo el agua y que el gwo bonnanj vuelve a Dios: los términos no se usan de manera uniforme. Conviene tomar con cautela cualquier esquema único.", src: ["P17", "P18"] },
      { what: "La definición de Deren", detail: "Maya Deren dio una de las primeras descripciones sistemáticas del gros-bon-ange y el ti-bon-ange como partes de la persona.", src: ["P1", "P18"] },
      { what: "La posesión desplaza el espíritu", detail: "Deren y Métraux explican la posesión como el lwa que ocupa el lugar del gwo bonnanj de la persona; por eso el \"caballo\" normalmente no recuerda nada.", src: ["P1", "P2"] },
      { what: "El nanm y el \"zombi del alma\"", detail: "El nanm es una fuerza anímica más amplia, presente en las personas y en la naturaleza; se cree que un alma capturada (zonbi nanm, \"zombi astral\") puede usarse en la brujería, contraparte del zombi corporal.", src: ["P18"] },
      { what: "Paralelos africanos", detail: "Desmangles relaciona el alma múltiple con ideas fon y yoruba de una persona compuesta por varios principios espirituales.", src: ["P4"] }
    ],
    see: ["p_lemo", "p_possession", "p_zonbi"]
  },

  {
    id: "p_ginen",
    name: "Ginen: África como hogar espiritual",
    summary: `<p><b>Ginen</b> (de "Guinea", el antiguo nombre europeo de la costa de África occidental) es a la vez un lugar y un valor. Es <b>África</b>, la patria de los antepasados; es la morada de los lwa y de los muertos, imaginada "<b>lòt bò dlo</b>" (al otro lado del agua) o <b>bajo el agua</b>, en un mundo debajo del mar; y es una norma moral. Los practicantes se llaman a sí mismos <i>pitit Ginen</i>, "hijos de Ginen", y muchos describen el vudú correcto, basado en la familia, como <i>Vodou Ginen</i>, por oposición a prácticas que consideran dañinas.</p>
<p>La idea guarda la memoria de la travesía del Atlántico: el océano que se llevó a los cautivos se convirtió en el camino por el que las almas de los muertos regresan a casa. Los espíritus llegan "de Ginen" durante las ceremonias, y los cantos hablan de Ginen como el lugar adonde todos van.</p>`,
    links: [
      { what: "Ginen es África", detail: "Ginen designa a África, hogar de los lwa y destino de una parte del alma; lòt bò dlo, \"el otro lado del agua\", se refiere al lugar donde moran los espíritus y los antepasados, por lo general al otro lado del Atlántico.", src: ["P18"] },
      { what: "El abismo acuático", detail: "Tras la muerte, una parte de la persona viaja al \"abismo acuático del mundo ancestral, Ginen\", y debe ser recuperada ritualmente un año y un día después.", src: ["P17"] },
      { what: "La isla bajo el mar", detail: "Robert Farris Thompson relacionó la imagen vudú de una isla bajo el mar, donde viven los muertos, con las ideas kongo de una tierra de los muertos al otro lado del agua o bajo ella (kalunga).", src: ["P12", "P26"] },
      { what: "Hijos de Ginen", detail: "Brown y Deren registran a practicantes que se describen como hijos de Ginen y a su religión como una herencia de África.", src: ["P3", "P1"] },
      { what: "El Vodou Ginen como ortodoxia", detail: "\"Ginen\" sirve también como frontera moral: servir a los lwa de Ginen \"con una sola mano\" se contrapone a la brujería y a los espíritus que se \"compran\" en lugar de heredarse.", src: ["P2", "P10"] },
      { what: "Un ideal nacional y cultural", detail: "Desde Price-Mars (1928), los intelectuales haitianos han usado la herencia africana que lleva el vudú para defender una identidad nacional arraigada en África más que en Francia.", src: ["P47", "P8"] }
    ],
    see: ["p_nanm", "p_lemo", "p_bokor", "h2"]
  },

  {
    id: "p_sevi",
    name: "Sèvi lwa: servir a los espíritus",
    summary: `<p>La mayoría de los haitianos que lo practican no dicen "practico el vudú". Dicen <b>"m sèvi lwa"</b>, "sirvo a los espíritus", y se llaman a sí mismos <b>sèvitè</b>, servidores. (En partes del Haití rural, la palabra <i>vodou</i> designaba tradicionalmente un baile y un ritmo concretos; su uso para toda la religión se debe en gran medida a estudiosos y forasteros.) El servicio es una relación de <b>reciprocidad</b>: la gente alimenta, honra y entretiene a los lwa; los lwa protegen, curan, aconsejan y traen suerte. El descuido trae enfermedad o desgracia, que un sacerdote puede diagnosticar como señal de que un lwa o los muertos "quieren algo".</p>
<p>El servicio suele organizarse por familias y sociedades de templo, y la mayoría de los servidores se consideran también católicos. Históricamente, muchos conversos al protestantismo explicaron su conversión como una forma de escapar de la carga, los costos y los peligros de las obligaciones hacia los lwa, lo que muestra con qué seriedad se toman esas obligaciones.</p>`,
    links: [
      { what: "\"Soy un servidor de los espíritus\"", detail: "El antropólogo Ira Lowenthal registró que los practicantes se describen como servidores de los espíritus y no como adeptos del \"vudú\".", src: ["P19"] },
      { what: "Sèvitè", detail: "Los practicantes del vudú se llaman a sí mismos sèvitè para subrayar que sirven a los lwa.", src: ["P21"] },
      { what: "Reciprocidad", detail: "El estudio de Brown sobre una sacerdotisa haitiana en Nueva York muestra el servicio como una relación duradera de obligación mutua con los espíritus, comparable a las relaciones familiares.", src: ["P3"] },
      { what: "Preocupaciones prácticas de la vida", detail: "Las enseñanzas y servicios del vudú tratan de la salud, el matrimonio, los negocios y los viajes, las preocupaciones cotidianas de las familias haitianas.", src: ["P41"] },
      { what: "Católico y vudú a la vez", detail: "Métraux observó que los servidores de los lwa se consideraban buenos católicos e iban a misa; Desmangles analiza esta doble participación como \"simbiosis\".", src: ["P2", "P4"] },
      { what: "El protestantismo como escape", detail: "Métraux describió la conversión al protestantismo como una estrategia para escapar de lwa que se habían vuelto demasiado exigentes; estudios posteriores sobre los protestantes haitianos confirman la oposición entre ambos.", src: ["P2", "P31"] }
    ],
    see: ["p_offerings", "p_sosyete_lakou", "p_oungan_manbo"]
  },

  {
    id: "p_nanchon",
    name: "Nanchon: las naciones de espíritus",
    summary: `<p>Los lwa se agrupan en <b>nanchon</b> ("naciones"), cada una con sus propios ritmos, tambores, cantos, colores, temperamento y orden ritual. Los nombres son un mapa de la trata de esclavos: <b>Rada</b> (Allada, en el actual Benín), <b>Nago</b> (yoruba), <b>Ibo</b> (igbo), <b>Kongo</b>, <b>Gede</b> (el pueblo gedevi de Dahomey) y otras como Wangol (Angola), Mondong, Bambara o Mahi. Los practicantes hablan de muchas naciones, a menudo de "21 naciones", servidas en un orden llamado <i>regleman</i>.</p>
<p>La división más profunda separa a los espíritus <b>Rada</b>, descritos como "frescos" (<i>dous</i>), de los espíritus <b>Petwo</b>, descritos como "calientes" (<i>cho</i>). Muchos lwa tienen una cara en ambos. Distintos templos y lakou ponen el acento en distintos ritos: algunos lakou antiguos conservan un solo rito africano, mientras que la mayoría de los templos urbanos sirven a varias naciones en una misma ceremonia.</p>`,
    links: [
      { what: "Los nombres de los ritos son etnónimos", detail: "Hebblethwaite remonta Rada a Allada (Dahomey), Nago al término fon anagó para los yoruba, y Gede al pueblo gedevi: los ritos conservan los nombres de las patrias africanas.", src: ["P14"] },
      { what: "Fresco y caliente", detail: "Brown explica el contraste Rada/Petwo: los espíritus Rada son de carácter dulce y confiables; los espíritus Petwo son calientes, rápidos y peligrosos, pero eficaces.", src: ["P3", "P19"] },
      { what: "Un lakou, un rito", detail: "Algunos lakou conservan un solo rito: Souvenance el rito dahomeyano, Soukri Danach el rito kongo, Nan Badjo el rito nago.", src: ["P14"] },
      { what: "Migración de espíritus", detail: "Espíritus de los ritos del golfo de Benín migraron a ritos de África centro-occidental, de modo que un mismo lwa puede aparecer en varias naciones.", src: ["P14"] },
      { what: "Orden ritual", detail: "Las ceremonias saludan a las naciones en un orden fijo, que empieza con Legba y los espíritus Rada y termina con Petwo y Gede; Métraux y Rigaud registran el orden en detalle.", src: ["P2", "P6"] },
      { what: "Variación según región y linaje", detail: "No hay una iglesia única: los ritos difieren entre el norte y el sur, entre lakou y templos urbanos, y entre linajes de iniciación.", src: ["P7", "P9"] }
    ],
    see: ["p_rada", "p_petwo", "p_kongo", "p_nago", "p_ibo", "p_gede", "p_endyen", "h2"]
  },

  {
    id: "p_rada",
    name: "Rada: el rito de Dahomey y Allada",
    summary: `<p>El rito <b>Rada</b> toma su nombre de <b>Allada</b>, un reino de los pueblos aja-fon en el actual Benín, y lleva el legado más fuerte de la religión <i>vodun</i> fon. Sus lwa (Legba, los Marasa, Danbala y Ayida, Ezili Freda, Agwe, Loko, Ayizan, entre otros) se consideran "frescos", benévolos y antiguos, los espíritus de Ginen.</p>
<p>Las ceremonias Rada usan tres tambores con parches sujetos con clavijas y tocados con palos, la sonaja sagrada <b>ason</b> y el grito jubiloso <i>Ayibobo</i>. Ya en 1797 Moreau de Saint-Méry describió un culto "Vaudoux" entre los "Arada" en el que un sacerdote y una sacerdotisa hablaban en nombre de una serpiente: una de las descripciones escritas detalladas más antiguas de la religión. Hoy el lakou de <b>Souvenance</b>, cerca de Gonaïves, conserva el rito dahomeyano; en 2017 una delegación encabezada por un alto dignatario del vodun de Benín asistió allí a las ceremonias.</p>`,
    links: [
      { what: "Desde Allada", detail: "Rada deriva de Allada, en Dahomey; el grito Ayibobo marca el rito Rada, que procede del golfo de Benín.", src: ["P14"] },
      { what: "1797: el culto arada de la serpiente", detail: "Moreau de Saint-Méry describió el Vaudoux \"arada\" como el culto de una serpiente no venenosa, con un rey y una reina que transmitían sus órdenes; lo veía como un arma potencial contra el orden colonial.", src: ["P13"] },
      { what: "Nombres fon", detail: "Los haitianos Danbala Wèdo y Ayida Wèdo corresponden a las formas fon Danbadahwɛɖó y Ayìɖohuɛɖó.", src: ["P14"] },
      { what: "Tambores con clavijas tocados con palos", detail: "Los tambores Rada tienen tres tamaños (manman, segon, boula), con parches sujetos con clavijas, y se tocan con palos.", src: ["P24"] },
      { what: "El ason pertenece al Rada", detail: "El ason (sonaja sagrada) lo usan los oungan y las manbo para convocar a los lwa en las ceremonias Rada.", src: ["P21"] },
      { what: "Lakou Souvenance", detail: "Lakou Souvenance mantiene el rito dahomeyano y es uno de los centros vudú más famosos de Haití.", src: ["P14", "P43"] },
      { what: "Benín y Haití se reencuentran", detail: "En abril de 2017, Daagbo Hounon Houna II, descrito como la máxima autoridad del vodun de Benín, participó en ceremonias en Lakou Souvenance y se reunió con los lakou de Badjo y Soukri.", src: ["P43"] }
    ],
    see: ["p_nanchon", "p_danbala", "p_legba", "p_ason", "p_drums", "p_sosyete_lakou", "h2", "h3"]
  },

  {
    id: "p_petwo",
    name: "Petwo: el rito caliente (y Don Pedro)",
    summary: `<p>El rito <b>Petwo</b> (Petro) es el lado "caliente" del vudú: ritmos rápidos, chasquidos de látigo, silbatos, destellos de pólvora, fuego, ron mezclado con ají y lwa poderosos como Ezili Dantò, Ti Jan Petwo, Simbi Makaya o Bawon en algunas formas. Su música usa dos tambores tocados con las manos, con parches atados con cuerdas.</p>
<p>Sus orígenes son <b>debatidos</b>. La fuente más antigua, Moreau de Saint-Méry (1797), atribuye un baile más rápido a <b>"Don Pèdre"</b>, un hombre "de origen español" de Petit-Goâve, en 1768; los bailarines bebían ron mezclado con pólvora y las autoridades lo prohibieron. Hoy la mayoría de los estudiosos ve el Petwo como de origen en gran parte <b>kongo</b> (de África centro-occidental), remodelado en la colonia; Maya Deren propuso que era una creación del Nuevo Mundo nacida de la violencia de la esclavitud, y algunos añaden elementos taínos. El Petwo se asocia ampliamente con la <b>Revolución</b>: la tradición sostiene que la ceremonia de Bois Caïman de 1791 fue un servicio Petwo, una asociación que encaja con el carácter ardiente del rito pero que se basa en la tradición oral y no en documentos de la época.</p>`,
    links: [
      { what: "Don Pèdre, Petit-Goâve, 1768", detail: "Moreau de Saint-Méry escribió que en 1768 un hombre negro \"de origen español\" en Petit-Goâve introdujo un baile parecido al Vaudoux pero más rápido, en el que los participantes bebían ron con pólvora triturada; fue prohibido con penas severas.", src: ["P13"] },
      { what: "¿Quién fue Don Pedro? Se desconoce", detail: "El relato de Moreau es de segunda mano, y no se sabe nada más de ese hombre; la derivación de \"Petwo\" a partir de \"Don Pèdre\" es la explicación tradicional, pero el rito es más antiguo y más amplio que cualquier fundador individual.", src: ["P13", "P14"] },
      { what: "Origen kongo", detail: "Hebblethwaite lee el \"Don Pèdre\" de Moreau como una probable referencia a un rito Petwo de origen kongo, y señala que hacia 1720 los africanos centro-occidentales ya eran una parte importante de la población esclavizada.", src: ["P14"] },
      { what: "Deren: nacido en el Nuevo Mundo", detail: "Deren sostuvo que el Petwo surgió en América como respuesta a la brutalidad de la esclavitud, con una posible contribución indígena; esta tesis es debatida.", src: ["P45", "P1"] },
      { what: "Caliente frente a fresco", detail: "Los espíritus Petwo son \"calientes\": feroces, rápidos, eficaces, a veces peligrosos; los espíritus Rada son \"frescos\" y confiables.", src: ["P3", "P19"] },
      { what: "Tambores atados, tocados a mano", detail: "Los tambores Petro y Congo tienen parches de piel de cabra atados con cuerdas y se tocan en pareja, solo con las manos.", src: ["P24"] },
      { what: "El tcha-tcha", detail: "En lugar del ason, las ceremonias Petwo suelen usar la sonaja tcha-tcha.", src: ["P21"] },
      { what: "Revolución y memoria", detail: "Deren, Dayan y otros vinculan la rabia y el fuego del Petwo con la memoria de la esclavitud y de la guerra de independencia; la ceremonia de Bois Caïman se recuerda como Petwo, aunque las fuentes de la época no nombran el rito.", src: ["P1", "P11", "P9"] }
    ],
    see: ["p_kongo", "p_danto", "p_drums", "p_endyen", "h3", "h4"]
  },

  {
    id: "p_kongo",
    name: "Kongo: la herencia de África centro-occidental",
    summary: `<p>Los cautivos del <b>Reino del Kongo</b> y de las regiones vecinas de África centro-occidental (las actuales Angola y las dos Repúblicas del Congo) formaron uno de los grupos más numerosos de Saint-Domingue en el siglo XVIII, sobre todo en la época de la Revolución. Su herencia atraviesa el vudú: la nación <b>Kongo</b> de lwa, buena parte del <b>Petwo</b>, los espíritus de las aguas <b>Simbi</b>, los <b>pakèt Kongo</b> (atados de amuletos que descienden de los <i>minkisi</i> kongo), la bolsa de paja (<i>makout</i>) de Kouzen Zaka y, posiblemente, la lógica de cosmograma de algunos vèvè.</p>
<p>Muchos kongoleses ya conocían el catolicismo, pues el reino del Kongo era cristiano desde finales del siglo XV; esto ayudó a dar forma a la capa católica de la religión haitiana. El lakou de <b>Soukri Danach</b>, cerca de Gonaïves, conserva hoy el rito kongo.</p>`,
    links: [
      { what: "Una población numerosa hacia 1720", detail: "Hacia 1720, los cautivos de África centro-occidental ya eran una parte importante de la población esclavizada de Saint-Domingue.", src: ["P14"] },
      { what: "Lakou Soukri Danach", detail: "Lakou Soukri Danach mantiene el rito kongo.", src: ["P14", "P43"] },
      { what: "Simbi y los bisimbi", detail: "Thompson y estudiosos posteriores vinculan a Simbi con los bisimbi kongo, espíritus del agua y de la tierra; el primer trazo de algunos vèvè se asocia con el \"Señor Simbi\".", src: ["P12", "P26"] },
      { what: "Amuletos derivados de los minkisi", detail: "El atado pakèt Kongo continúa la tradición kongo de los minkisi, recipientes que contienen poder espiritual.", src: ["P12", "P5"] },
      { what: "La bolsa de Zaka", detail: "Thompson remontó la bolsa makout de Kouzen Zaka al nkutu kongo y relacionó su cordón entrelazado con las bolsas nkisi.", src: ["P42"] },
      { what: "Ideas políticas kongo", detail: "John Thornton sostiene que las personas del Reino del Kongo constituían una parte considerable de la población de Saint-Domingue en la época de la Revolución, que las guerras civiles del Kongo alimentaron la trata de esclavos y que las ideas kongoleñas sobre el poder legítimo y la realeza moldearon la visión de los insurgentes, como alternativa a una inspiración puramente revolucionaria francesa.", src: ["P53"] },
      { what: "Cosmograma en el vèvè", detail: "Un estudio reciente sostiene que los vèvè reflejan la cosmología bakongo de la comunicación entre los vivos y los muertos (un argumento que no todos comparten).", src: ["P26"] }
    ],
    see: ["p_petwo", "p_simbi", "p_paket_govi", "p_veve", "h2"]
  },

  {
    id: "p_nago",
    name: "Nago: la nación yoruba",
    summary: `<p><b>Nago</b> es el nombre fon (<i>anagó</i>) de los pueblos <b>yoruba</b> de las actuales Nigeria y Benín. En Haití la nación Nago es ante todo la familia de <b>Ogou</b>, los espíritus del hierro, la guerra y la política, que descienden de la deidad yoruba <b>Ògún</b>, junto con espíritus como Chango (del yoruba Ṣàngó).</p>
<p>Como Ogou es un soldado, el rito Nago quedó estrechamente ligado a la memoria de la guerra de independencia. Una tradición registrada por estudiosos haitianos sostiene que <b>Dessalines</b> "era Nago" y que su espíritu principal era un Ogou. El lakou <b>Nan Badjo</b>, cerca de Gonaïves, del que se dice que tiene más de doscientos años, conserva el rito Nago.</p>`,
    links: [
      { what: "Anagó = yoruba", detail: "El nombre del rito viene del término fon anagó, que designa al pueblo yoruba.", src: ["P14"] },
      { what: "Ogou viene de Ògún", detail: "La familia Ogou continúa al orisha yoruba Ògún, deidad del hierro y guerrera, venerada también en Cuba y Brasil como Ogún/Ogum.", src: ["P9", "P5"] },
      { what: "Ogou en varios ritos", detail: "Ogou pertenece a los espíritus del golfo de Benín y aparece en el rito Nago y en el Petwo Fran.", src: ["P14"] },
      { what: "Nan Badjo", detail: "Lakou Nan Badjo conserva el rito Nago y se dice que tiene más de doscientos años.", src: ["P14", "P43"] },
      { what: "Dessalines \"era Nago\"", detail: "Emmanuel C. Paul registró la tradición según la cual Dessalines era Nago y su dios principal era un Ogou.", src: ["P15"] },
      { what: "Ogou Chango y el ardor del guerrero", detail: "Milo Rigaud escribió que \"Hogoun Chango, el más poderoso de los Nagos\", dio a Dessalines el ardor del guerrero.", src: ["P15", "P6"] }
    ],
    people: ["dessalines"],
    see: ["p_ogou", "p_desalin", "h2", "h4"]
  },

  {
    id: "p_ibo",
    name: "Ibo: la nación igbo",
    summary: `<p>La nación <b>Ibo</b> lleva el nombre de los pueblos <b>igbo</b> del golfo de Biafra (sureste de Nigeria), que estuvieron entre los africanos llevados a Saint-Domingue. Sus espíritus, como <b>Ibo Lele</b> y Grann Ibo, se describen en algunas casas como orgullosos y dignos; los cantos y bailes Ibo forman un segmento propio en muchas ceremonias.</p>
<p>La nación Ibo ilustra cómo el vudú conservó la memoria de distintos pueblos africanos como "naciones" diferenciadas, incluso después de que sus lenguas desaparecieran en la colonia. El artista y sacerdote André Pierre describió a Grann Ibo caminando con Kouzen Zaka (identificado con San Isidro), señal de cómo las naciones se entrelazan en la práctica.</p>`,
    links: [
      { what: "Una nación con nombre de pueblo", detail: "Como Rada, Nago y Kongo, el rito Ibo conserva el nombre de un pueblo africano, aquí los igbo del sur de Nigeria (golfo de Biafra).", src: ["P2", "P14"] },
      { what: "Bailes y cantos Ibo", detail: "Métraux y Deren incluyen a los Ibo entre los ritos saludados en las ceremonias haitianas, con sus propios cantos y pasos de baile.", src: ["P2", "P1"] },
      { what: "Grann Ibo camina con Zaka", detail: "El pintor y sacerdote André Pierre dijo que Azaka, equivalente a San Isidro en la Iglesia, \"camina con la abuela Ibo\".", src: ["P42"] },
      { what: "Las naciones como memoria", detail: "Los estudiosos leen la supervivencia de las \"naciones\" como una forma de memoria histórica de los múltiples orígenes africanos del pueblo haitiano.", src: ["P7", "P14"] }
    ],
    see: ["p_nanchon", "p_zaka", "h2"]
  },

  {
    id: "p_gede",
    name: "Gede: la nación y familia de los muertos",
    summary: `<p>Los <b>Gede</b> (Guédé) son los espíritus de los muertos y una nación en sí mismos, posiblemente llamada así por los <b>gedevi</b>, un antiguo pueblo de la meseta de Abomey, en Dahomey. Encabezados por <b>Bawon Samdi</b> y <b>Grann Brijit</b>, los Gede incluyen muchas figuras (Gede Nibo, Brav Gede, Gede Zarenyen y otros). Visten de negro, morado y blanco, llevan gafas oscuras, hablan con voz nasal, hacen bromas obscenas, se burlan de los poderosos y beben <i>kleren</i> macerado con ajíes picantes.</p>
<p>Detrás del humor hay un trabajo serio: los Gede guardan la frontera entre la vida y la muerte, protegen a los niños y curan; se dice que nadie muere si Gede se niega a "cavar la tumba". Su gran fiesta, la <b>Fèt Gede</b>, se celebra el 1 y 2 de noviembre en los cementerios de todo Haití. Como Mama Lola le dijo a Karen McCarthy Brown, "todo el mundo tiene Gede": la muerte es la única experiencia que todos comparten.</p>`,
    links: [
      { what: "De los gedevi", detail: "Hebblethwaite remonta el nombre del rito Gede a la palabra que el pueblo gedevi de Dahomey usaba para designar a una deidad.", src: ["P14"] },
      { what: "Fèt Gede, 1 y 2 de noviembre", detail: "La Fèt Gede coincide con Todos los Santos y los Fieles Difuntos; los fieles vestidos de blanco llevan velas, comida, café y dinero a los cementerios y beben kleren con ajíes picantes.", src: ["P28", "P16"] },
      { what: "\"Todo el mundo tiene Gede\"", detail: "Brown cita a la manbo Alourdes (Mama Lola), que dice que todo el mundo tiene Gede, y describe cómo Gede se multiplica en muchos personajes, incluso un dentista o un misionero protestante.", src: ["P18", "P3"] },
      { what: "Sátira del poder", detail: "Las bromas sexuales y las burlas de Gede son una forma autorizada de crítica social: durante las posesiones de Gede se ríen de los poderosos, los beatos y los ricos.", src: ["P3", "P5"] },
      { what: "Curandero de niños", detail: "Brown y Cosentino destacan el papel de Gede como curandero y protector de los niños, el lado dador de vida del señor de la muerte.", src: ["P3", "P5"] },
      { what: "Liderazgo en una crisis", detail: "Durante la Fèt Gede de 2021, un sacerdote en el cementerio de Puerto Príncipe dijo a los periodistas que Baron Samedi era su líder \"porque este país no tiene líder\".", src: ["P28"] }
    ],
    see: ["p_bawon", "p_brigitte", "p_lemo"]
  },

  {
    id: "p_endyen",
    name: "Nanchon Endyen: ¿espíritus taínos?",
    summary: `<p>Algunas casas de vudú sirven a una nación de <b>espíritus "indios"</b> (<i>lwa Endyen</i>), asociados con los taínos, los primeros habitantes de Ayiti, que fueron destruidos por la conquista española en el siglo XVI. Las hachas de piedra taínas halladas en los campos se guardan en los altares como <i>pyè loray</i> ("piedras de trueno") que albergan lwa; las cuevas y los sitios de arte rupestre taíno se visitan como moradas de espíritus; y el propio nombre "Ayiti", elegido en 1804, es taíno.</p>
<p>Cuánto de esto es una <b>supervivencia directa</b> es <b>objeto de debate</b>. Los africanos llegaron cuando las comunidades taínas ya estaban diezmadas, aunque hubo contactos en la colonia temprana y entre los cimarrones. Deren defendió la existencia de un elemento indígena en el Petwo; la antropóloga haitiana Rachel Beauvoir-Dominique subraya un intercambio complejo y rasgos nativos en la cultura haitiana; muchos otros estudiosos ven la mayoría de los elementos "indios" como reinterpretaciones posteriores, en las que los haitianos honran a los taínos como compañeros de sufrimiento y antepasados de la tierra.</p>`,
    links: [
      { what: "La tesis de Deren", detail: "Deren sugirió que el Petwo tenía un origen americano, en parte como la \"venganza\" de los indios por la desaparición de su raza; los estudiosos lo consideran especulativo.", src: ["P45", "P1"] },
      { what: "Beauvoir-Dominique: rasgos nativos", detail: "Rachel Beauvoir-Dominique (2009) defiende la existencia de un intercambio cultural complejo entre las poblaciones nativas y africanas, y de rasgos nativos en la cultura haitiana moderna.", src: ["P40"] },
      { what: "El arte rupestre como morada de espíritus", detail: "En el sitio de Roche à l'Inde, cerca de Limbé, los habitantes consideran el arte rupestre indígena como morada de espíritus indígenas y africanos y dejan allí velas.", src: ["P40"] },
      { what: "El vudú de las cuevas", detail: "El estudio de Wilkinson sobre las cuevas rituales describe el vudú de las cuevas como un intento de reconectar con las \"míticas raíces taínas\" de Haití.", src: ["P49"] },
      { what: "Piedras de trueno", detail: "Métraux registró que las \"piedras de trueno\", a menudo hachas amerindias prehistóricas halladas en el suelo, se asocian con determinados lwa y se guardan en aceite para conservar su poder (Voodoo in Haiti, p. 166): una reinterpretación de objetos indígenas.", src: ["P2"] },
      { what: "Ecos taínos en la música", detail: "El etnomusicólogo haitiano Eddy Lubin describe la música haitiana como una síntesis de música taína, africana y europea, y el caracol y la sonaja como recuerdos de la música taína.", src: ["P41"] },
      { what: "El debate sigue abierto", detail: "Fernández Olmos y Paravisini-Gebert señalan la contribución taína, pero subrayan que la estructura del vudú es abrumadoramente africana; la continuidad directa es difícil de documentar.", src: ["P9", "P2"] }
    ],
    see: ["p_petwo", "p_veve", "p_ason", "h1"]
  },

  {
    id: "p_legba",
    name: "Papa Legba: guardián de la puerta",
    summary: `<p><b>Legba</b> es el primer lwa saludado en toda ceremonia Rada: sin él ningún espíritu puede pasar. El canto de apertura pide <i>"Papa Legba, louvri baryè a pou mwen"</i> ("Papa Legba, ábreme la barrera"). Es el señor de las encrucijadas, las puertas y la comunicación, imaginado en Haití como un anciano apoyado en una muleta, que fuma pipa y lleva una bolsa de paja. Su imagen católica es con mayor frecuencia <b>San Pedro</b> con las llaves del cielo; también se usan <b>San Lázaro</b> (el viejo mendigo con perros) y San Antonio.</p>
<p>En Benín, el <b>Legba</b> fon es un mensajero joven, fálico y travieso que guarda cada casa y cada mercado. Haití conservó su papel de guardián e intérprete, pero lo convirtió en un anciano, una transformación que los estudiosos han discutido ampliamente. En el Petwo, su contraparte más caliente es <b>Met Kalfou</b> (Señor de la Encrucijada).</p>`,
    links: [
      { what: "Desde el golfo de Benín", detail: "Legba es originario del golfo de Benín; en Haití, el Legba Rada y Nago migra también a ritos de África centro-occidental, por ejemplo como Legba Bwa en el Petwo Fran.", src: ["P14"] },
      { what: "El primero en ser saludado", detail: "Toda ceremonia empieza con Legba, que \"abre la puerta\" entre el mundo humano y el de los espíritus.", src: ["P1", "P2"] },
      { what: "De la juventud a la vejez", detail: "Desmangles y Cosentino comparan al Legba joven y viril de Dahomey con el Legba anciano y lisiado de Haití, y discuten por qué cambió la imagen.", src: ["P4", "P5"] },
      { what: "San Pedro, San Lázaro, San Antonio", detail: "Métraux (p. 101) y Desmangles (p. 11) asocian a Legba con San Pedro, portador de las llaves; también se registran San Lázaro y San Antonio como imágenes suyas.", src: ["P2", "P4", "P57"] },
      { what: "Kalfou, la cara Petwo", detail: "Met Kalfou, señor de las encrucijadas en el rito Petwo, se describe como la contraparte caliente de Legba.", src: ["P1", "P2"] },
      { what: "Encrucijadas en la vida diaria", detail: "Las ofrendas en las encrucijadas rurales (kalfou) y la protección de portones y puertas mantienen a Legba presente en el paisaje haitiano.", src: ["P3", "P5"] }
    ],
    see: ["p_rada", "p_chromos"]
  },

  {
    id: "p_marasa",
    name: "Los Marasa: los gemelos sagrados",
    summary: `<p>Los <b>Marasa</b> son los gemelos divinos, saludados justo después de Legba al inicio de las ceremonias. Representan la abundancia, el misterio del desdoblamiento y los niños; son glotones y deben ser alimentados con generosidad con dulces y comida de niños servida en platos especiales unidos entre sí. Una tercera figura, <b>Dosou</b> o <b>Dosa</b> (el niño nacido después de los gemelos), se considera aún más fuerte: los <i>Marasa twa</i>. Sus imágenes católicas son los mártires gemelos <b>San Cosme y San Damián</b>.</p>
<p>El culto continúa las tradiciones de gemelos de África occidental (<i>ibeji</i> yoruba, <i>hohovi</i> fon), donde se cree que los gemelos tienen poderes especiales. En Haití, las familias con gemelos les ofrecen fiestas, y los niños del barrio comen en su nombre. Maya Deren hizo de los Marasa un elemento central de su interpretación de la cosmología vudú, como figura de la naturaleza dual de la existencia.</p>`,
    links: [
      { what: "Saludados después de Legba", detail: "Los Marasa son honrados al inicio de los servicios, inmediatamente después de Legba, en el orden Rada.", src: ["P2", "P1"] },
      { what: "Cultos de gemelos de África occidental", detail: "Thompson y Cosentino relacionan a los Marasa con los ibeji yoruba y los cultos fon de gemelos.", src: ["P12", "P5"] },
      { what: "San Cosme y San Damián", detail: "Las imágenes católicas de los santos médicos gemelos Cosme y Damián representan a los Marasa en los altares (Métraux, p. 146; Houlberg en Cosentino 1995, p. 271).", src: ["P2", "P5", "P9"] },
      { what: "Dosou, Dosa: el tercero", detail: "El niño nacido después de los gemelos se llama Dosou (niño) o Dosa (niña) y se cree que reúne el poder combinado de los gemelos.", src: ["P2", "P3"] },
      { what: "Alimentar a los niños", detail: "El manje Marasa, una fiesta en la que los niños del barrio comen la comida de los gemelos, hace del culto un momento de solidaridad comunitaria.", src: ["P2", "P3"] },
      { what: "La cosmología de Deren", detail: "Deren interpretó a los Marasa como el principio de la dualidad y su resolución en el pensamiento vudú.", src: ["P1"] }
    ],
    see: ["p_legba", "p_offerings"]
  },

  {
    id: "p_danbala",
    name: "Danbala Wedo y Ayida Wedo: serpiente y arcoíris",
    summary: `<p><b>Danbala Wedo</b> es la gran serpiente blanca, el más antiguo y pacífico de los lwa, asociado con el agua, la lluvia, la fertilidad y la pureza. Cuando posee a alguien, la persona se arrastra, sisea y no puede hablar. Recibe ofrendas blancas: huevos, leche, arroz, gallinas blancas. Su esposa <b>Ayida Wedo</b> es el arcoíris; juntos rodean el mundo. Su imagen católica es <b>San Patricio</b> expulsando a las serpientes de Irlanda.</p>
<p>El culto viene de los fon y sus vecinos, donde se honraba al vodun pitón, sobre todo en Ouidah, y el "Wedo" de sus nombres probablemente recuerda al reino de Hueda (Whydah). El autor colonial Moreau de Saint-Méry describió el culto de la serpiente en 1797. Danbala y Ayida están ligados a manantiales y cascadas, entre ellas <b>Saut-d'Eau</b>, donde los peregrinos se bañan cada julio.</p>`,
    links: [
      { what: "Nombres fon", detail: "Danbala Wèdo y Ayida Wèdo corresponden a los fon Danbadahwɛɖó y Ayìɖohuɛɖó.", src: ["P14"] },
      { what: "La serpiente en 1797", detail: "Moreau de Saint-Méry describió el culto arada a una serpiente no venenosa como el corazón del culto Vaudoux.", src: ["P13"] },
      { what: "San Patricio", detail: "Danbala se celebra el día de San Patricio (17 de marzo), a través de la imagen del santo que expulsó a las serpientes; Brown y Desmangles registran la misma asociación.", src: ["P16", "P3", "P4"] },
      { what: "Los tambores son sus orejas", detail: "Una leyenda dahomeyana registrada entre los tamboreros dice que los parches de los tambores se hicieron con la oreja de Danbala, de modo que los tambores hablan directamente a los antiguos lwa.", src: ["P24"] },
      { what: "Las aguas de Saut-d'Eau", detail: "Las aguas de Saut-d'Eau son sagradas para Danbala y Ayida Wedo, así como para Ezili.", src: ["P30"] },
      { what: "Pureza y ofrendas blancas", detail: "Brown y Métraux describen las comidas blancas de Danbala, su silencio y sus movimientos de serpiente en la posesión.", src: ["P3", "P2"] }
    ],
    see: ["p_rada", "p_freda"]
  },

  {
    id: "p_ogou",
    name: "Ogou: hierro, guerra y la Revolución",
    summary: `<p><b>Ogou</b> es una familia de lwa guerreros que descienden del <b>Ògún</b> yoruba, señor del hierro. En Haití Ogou se convirtió en el <b>soldado y el político</b>: viste de rojo, blande un machete o un sable, bebe ron, fuma puros y da órdenes. Entre los miembros de la familia están <b>Ogou Feray</b> (hierro y guerra), <b>Ogou Badagri</b> (a menudo vinculado al puerto de Badagry, en el golfo de Benín, aunque su procedencia se discute), Ogou Chango, Ogou Balendjo y otros. Su imagen católica es <b>Santiago el Mayor</b> (Sen Jak), representado a caballo.</p>
<p>Ogou encarna la experiencia haitiana del <b>poder militar</b>: el valor de los soldados de la independencia, pero también la violencia y la fanfarronería de los generales. Karen McCarthy Brown lo describió como el espíritu a través del cual la gente piensa sobre el poder, la ira y sus límites. Cada julio, los peregrinos se reúnen en <b>Plaine-du-Nord</b>, cerca de la Ciudadela, en la iglesia de Santiago, para bañarse en el estanque de barro sagrado de Ogou. Dessalines es recordado en el vudú como una forma de Ogou.</p>`,
    links: [
      { what: "Desde Ògún", detail: "Ogou es un espíritu del golfo de Benín (yoruba) que aparece en el Nago y en el Petwo Fran.", src: ["P14", "P9"] },
      { what: "Badagri: procedencia discutida", detail: "Ogou Badagri aparece incluso en un canto del rito kongo; los practicantes coinciden en que fue un gran rey, pero no en su lugar de origen.", src: ["P14"] },
      { what: "Santiago", detail: "Ogou se celebra el día de Santiago (25 de julio) a través de la imagen de Santiago.", src: ["P16"] },
      { what: "La peregrinación de Plaine-du-Nord", detail: "En julio, miles de personas rezan en la iglesia de Santiago, \"conocido como Ogoun Feraille\", se bañan en un estanque de barro sagrado y arrojan ron, velas y carne; se cree que Santiago se apareció en una montaña cerca de la Ciudadela.", src: ["P29"] },
      { what: "El espíritu soldado", detail: "Los capítulos de Brown sobre Ogou lo muestran como el espíritu del poder militar y político, de la ira justa y de su exceso destructivo.", src: ["P3"] },
      { what: "Ogou y Dessalines", detail: "En su forma vudú, Dessalines se asocia con Ogou; Dayan señala las figuras de Papa Desalin y Desalin Ogou.", src: ["P15", "P11"] },
      { what: "El ardor del guerrero", detail: "Rigaud escribió que Ogou Chango dio a Dessalines su ardor de guerrero.", src: ["P15", "P6"] },
      { what: "Una deidad transatlántica", detail: "El mismo orisha es Ogún en Cuba y Ogum en Brasil, lo que muestra una raíz yoruba común remodelada de manera distinta en cada colonia.", src: ["P9"] }
    ],
    people: ["dessalines"],
    see: ["p_nago", "p_desalin", "p_chromos", "h4"]
  },

  {
    id: "p_freda",
    name: "Ezili Freda: amor, lujo y anhelo",
    summary: `<p><b>Ezili Freda</b> (Erzulie Fréda) es la lwa Rada del amor, la belleza y el lujo. Le encantan el perfume, las joyas, el encaje, el rosado y el blanco, las bebidas dulces y los pasteles; las mujeres y hombres poseídos por ella se vuelven coquetos y elegantes, y luego a menudo terminan llorando, porque para ella nada es nunca suficiente. Los hombres pueden "casarse" con ella en un matrimonio ritual (<i>maryaj lwa</i>) y reservarle una noche por semana. Su imagen católica es la <b>Mater Dolorosa</b>, la Virgen de los Dolores con el corazón traspasado.</p>
<p>Su nombre la vincula con el vodun fon de las aguas <b>Ázlì</b>, aunque el personaje haitiano es muy distinto. Autores desde Deren hasta Dayan leen a Freda como un espejo de la sociedad haitiana: el sueño de la riqueza y de la elegancia de piel clara en un país pobre, y la imposibilidad de alcanzarlo. Ezili también es honrada en la peregrinación de <b>Saut-d'Eau</b> en julio.</p>`,
    links: [
      { what: "Raíces fon: Ázlì", detail: "Ázlì (fon) y Èzili comparten el agua como lugar de reposo, pero difieren en carácter.", src: ["P14"] },
      { what: "La \"diosa del amor\" de Deren", detail: "Deren dedicó un célebre capítulo a Erzulie como divinidad de los sueños y del amor más allá de la necesidad.", src: ["P1"] },
      { what: "Mater Dolorosa", detail: "La estampa de Freda es la Mater Dolorosa, la Virgen dolorosa con joyas y el corazón traspasado.", src: ["P5", "P10", "P9"] },
      { what: "Matrimonio con un lwa", detail: "Brown y Métraux describen matrimonios en los que un hombre toma a Ezili como esposa, con anillo y contrato, y le debe fidelidad en su día.", src: ["P3", "P2"] },
      { what: "Una historia de Haití en femenino", detail: "Joan Dayan lee las distintas Ezili como una historia de las mujeres haitianas, moldeada por la esclavitud, el color de piel y la clase.", src: ["P11", "P37"] },
      { what: "Saut-d'Eau", detail: "En Saut-d'Eau se dice que la Virgen del Carmen, estrechamente asociada con Ezili, se apareció en una palmera; los peregrinos se reúnen del 14 al 16 de julio.", src: ["P30"] }
    ],
    see: ["p_danto", "p_chromos"]
  },

  {
    id: "p_danto",
    name: "Ezili Dantò: madre de la nación",
    summary: `<p><b>Ezili Dantò</b> es la Ezili Petwo: una madre soltera de piel oscura y muy trabajadora, con dos cicatrices en la mejilla, un cuchillo, un niño en brazos y un temperamento feroz. No puede hablar y se comunica con un tartamudeo, "dè-dè-dè"; una leyenda dice que le cortaron la lengua durante la Revolución para que no pudiera revelar sus secretos. Protege a las mujeres y a los niños, en especial a las madres solteras, y es honrada como <b>madre de Haití</b>; algunas tradiciones dicen que participó en Bois Caïman.</p>
<p>Su imagen es una <b>Virgen negra</b>, por lo general la <b>Mater Salvatoris</b> o la <b>Virgen Negra de Częstochowa</b> (Polonia), cuyo rostro pintado tiene dos cicatrices. Una explicación popular dice que los soldados polacos enviados por Napoleón en <b>1802-1803</b>, algunos de los cuales se unieron a los insurgentes, trajeron este icono a Haití. La presencia de tropas y desertores polacos está <b>bien documentada</b>; que trajeran el icono que se convirtió en Dantò <b>no lo está</b>: ninguna prueba de la época lo respalda, los estudiosos lo tratan como leyenda o hipótesis, y la identificación bien puede venir de imágenes católicas impresas en masa que circularon mucho después.</p>`,
    links: [
      { what: "Madre Petwo", detail: "Dantò pertenece a la nación Petwo; Brown la describe como una madre ferozmente protectora y trabajadora, patrona de las mujeres solas.", src: ["P3"] },
      { what: "Cicatrices y silencio", detail: "Las dos cicatrices en la mejilla de Dantò (twa màk) y su incapacidad para hablar son habituales en los relatos; una historia dice que los revolucionarios le cortaron la lengua por miedo a una traición (una leyenda, no un hecho histórico).", src: ["P39", "P3"] },
      { what: "Mater Salvatoris y Częstochowa", detail: "Entre sus imágenes están la Mater Salvatoris y, con mayor frecuencia, la Virgen Negra de Częstochowa, patrona de Polonia.", src: ["P3", "P39"] },
      { what: "Soldados polacos: documentado", detail: "Unos 5.300 soldados polacos desembarcaron en Saint-Domingue en 1802-1803 y unos 4.000 murieron, sobre todo de fiebre amarilla; algunos se pasaron a los insurgentes, y la primera constitución haitiana (1805) permitió a los polacos (y a los alemanes) establecerse como haitianos.", src: ["P37", "P38"] },
      { what: "La historia del icono: no probada", detail: "La afirmación de que los soldados polacos llevaron la imagen de Częstochowa que los haitianos identificaron con Dantò se repite sin fuente primaria (Rodriguez la presenta como una creencia; Wikipedia, citando a Abbott 2011, como una hipótesis). Sosnowska, siguiendo a Kolankiewicz, llama leyenda a la heroica negativa de los soldados a combatir, cuyos hechos son \"menos impresionantes\".", src: ["P37", "P38", "P39"] },
      { what: "Imágenes impresas posteriores", detail: "Las cromolitografías baratas de santos ya circulaban ampliamente en Haití en la década de 1930; la imagen de Dantò pudo llegar por ese comercio y no a través de los soldados de 1802. Es una alternativa plausible, no un hecho probado.", src: ["P20", "P19"] },
      { what: "Madre de la Revolución: tradición oral", detail: "Los relatos según los cuales Dantò nació o fue honrada en Bois Caïman provienen de la tradición oral haitiana; expresan su papel de madre nacional más que una historia documentada.", src: ["P37", "P11"] },
      { what: "El Carmen y Saut-d'Eau", detail: "Britannica indica la fiesta de Nuestra Señora del Carmen (16 de julio) como el día de Dantò; algunos relatos identifican con ella a la Virgen que se apareció en Saut-d'Eau.", src: ["P16", "P30"] }
    ],
    see: ["p_freda", "p_petwo", "p_chromos", "h4"]
  },

  {
    id: "p_agwe",
    name: "Agwe: señor del mar",
    summary: `<p><b>Agwe</b> (Agwe Tawoyo) es el lwa del mar, imaginado como un oficial de marina o almirante de uniforme blanco, con un barco llamado <i>Imamou</i>. Su esposa es <b>La Sirèn</b>, la sirena. Protege a los pescadores y a todos los que viajan por mar. Su gran ceremonia es la "<b>bark Agwe</b>": una pequeña balsa o barca cargada de comida, bebidas y regalos se lleva mar adentro y se hunde para él; si se hunde, Agwe la ha aceptado.</p>
<p>Los estudiosos lo vinculan con el vodun fon del mar (Agbe). Su imagen católica es a menudo <b>San Ulrico</b>, representado con un pez en la mano. En un país donde tanto de la vida depende del mar, desde la pesca costera hasta las peligrosas travesías en barco de los migrantes, Agwe y La Sirèn están cerca de la experiencia cotidiana; el mar es también el camino a Ginen.</p>`,
    links: [
      { what: "Señor de los mares", detail: "Agwe se define como el lwa señor de los mares.", src: ["P21"] },
      { what: "Raíces fon", detail: "Agwe es un lwa de origen claramente fon: su nombre corresponde a Agbe, un vodun del mar del panteón de Hevioso (el trueno).", src: ["P56"] },
      { what: "La ofrenda del barco", detail: "Deren y Métraux describieron la ceremonia en la que se ofrece a Agwe en el mar una barca cargada.", src: ["P1", "P2"] },
      { what: "San Ulrico", detail: "Las obras de referencia asocian a Agwe con San Ulrico de Augsburgo, cuya imagen lo muestra con un pez en la mano.", src: ["P58"] },
      { what: "La Sirèn", detail: "La Sirèn, sirena y esposa de Agwe, es uno de los espíritus del agua más populares; trae riqueza y música.", src: ["P5", "P3"] },
      { what: "El mar como camino a Ginen", detail: "El océano, hogar de Agwe, es también el camino a Ginen, el mundo ancestral bajo el agua.", src: ["P18", "P17"] }
    ],
    see: ["p_ginen", "p_chromos"]
  },

  {
    id: "p_simbi",
    name: "Simbi: manantiales, ríos y magia",
    summary: `<p><b>Simbi</b> es una familia de lwa del agua dulce (manantiales, ríos, estanques) asociados con las serpientes, la curación y el conocimiento de las hojas y de la magia. Los espíritus Simbi son tímidos y viven en los manantiales; de un niño que desaparece junto a un manantial se puede decir que se lo llevó Simbi y que volverá con conocimiento. <b>Simbi Andezo</b> ("en dos aguas") vive donde se encuentran el agua dulce y la salada; <b>Simbi Makaya</b> es un poderoso mago de los ritos Petwo y Kongo. Simbi es a menudo un mensajero entre los espíritus.</p>
<p>El nombre y el carácter vienen de los <b>bisimbi</b> kongo (en singular <i>simbi</i>), espíritus del agua y de la tierra en la religión kongo. En la vida campesina haitiana, donde los manantiales son la fuente del agua para beber y regar, Simbi expresa el valor sagrado del agua.</p>`,
    links: [
      { what: "De los bisimbi kongo", detail: "Thompson identificó a Simbi con los bisimbi kongo, espíritus locales del agua y de la piedra.", src: ["P12"] },
      { what: "El primer trazo del vèvè", detail: "Siguiendo a Thompson, un estudio reciente dice que el primer trazo dibujado en la tierra representa al \"Señor Simbi\", de origen kongo, que guía a los espíritus desde debajo del mar.", src: ["P26"] },
      { what: "Agua y magia", detail: "Métraux y Deren describen a los espíritus Simbi como guardianes de los manantiales, vinculados a la magia y la curación.", src: ["P2", "P1"] },
      { what: "Simbi Makaya", detail: "Simbi Makaya, señor de la magia en los ritos Petwo/Kongo, es honrado en sociedades secretas y en algunos lakou.", src: ["P10", "P9"] },
      { what: "Manantiales sagrados", detail: "Los manantiales y las cascadas son lugares importantes del vudú; los peregrinos se bañan en las aguas sagradas de Saut-d'Eau.", src: ["P30", "P5"] }
    ],
    see: ["p_kongo", "p_petwo"]
  },

  {
    id: "p_zaka",
    name: "Kouzen Zaka: el lwa campesino",
    summary: `<p><b>Kouzen Zaka</b> (también Azaka Mede, Papa Zaka) es el lwa de la agricultura y del propio campesino. Viste mezclilla azul, sombrero de paja y una <b>makout</b> (bolsa de paja al hombro), anda descalzo y fuma pipa. Las personas poseídas por él hablan como un campesino desconfiado, se preocupan por el dinero y por los ladrones de la ciudad, y comen alimentos sencillos: maíz, plátanos, viandas hervidas, azúcar sin refinar. Lo llaman "primo", un miembro de la familia, no un señor. Su imagen católica es <b>San Isidro</b>, el santo labrador.</p>
<p>Zaka es el ejemplo más claro de un lwa creado o profundamente transformado en Haití: encarna al <b>campesinado independiente</b> que creció tras la Revolución en pequeñas parcelas, con su trabajo cooperativo (<i>konbit</i>), sus mercados y su desconfianza hacia el Estado. Sus fiestas siguen el calendario de las cosechas.</p>`,
    links: [
      { what: "Patrón de la agricultura", detail: "Azaka es la deidad patrona de la agricultura.", src: ["P41"] },
      { what: "Vestido de campesino", detail: "Thompson escribe que la vestimenta de Zaka es la de un campesino: mezclilla azul, sombrero de paja y una bolsa; artistas como André Pierre lo pintan descalzo, con pipa y makout.", src: ["P42", "P5"] },
      { what: "La bolsa como firma", detail: "Thompson llamó a la bolsa (alfo, makout) \"una firma divina\" y remontó la palabra al nkutu kongo.", src: ["P42"] },
      { what: "San Isidro", detail: "Una cromolitografía de San Isidro \"evoca a Kouzen Zaka\"; André Pierre dijo que Azaka equivale a San Isidro en la Iglesia; Brown registra la misma asociación.", src: ["P42", "P3"] },
      { what: "Un espíritu campesino haitiano", detail: "Brown y Métraux describen el habla rural de Zaka, su codicia y su desconfianza hacia la gente de la ciudad, y lo leen como un retrato del campesino haitiano.", src: ["P3", "P2"] },
      { what: "La sociedad campesina tras la independencia", detail: "Los estudiosos relacionan el carácter de Zaka con el pequeño campesinado propietario y el sistema del lakou que crecieron después de 1804.", src: ["P9", "P10"] }
    ],
    see: ["p_sosyete_lakou", "p_ibo"]
  },

  {
    id: "p_loko_ayizan",
    name: "Loko y Ayizan: el primer sacerdote y la primera sacerdotisa",
    summary: `<p><b>Loko</b> y <b>Ayizan</b> son los patrones del sacerdocio. Loko, lwa de los árboles y de las hojas curativas, es considerado el primer oungan; vive en árboles como el <b>mapou</b> (ceiba), el <i>poto mitan</i> natural del lakou. <b>Ayizan</b>, su compañera, es la primera manbo, guardiana de la iniciación, de los lugares públicos y del <b>mercado</b>. Su emblema es la hoja de palma deshilachada (<i>fran</i>, <i>ayizan</i>) que llevan los iniciados durante el kanzo.</p>
<p>Ambos nombres vienen del fon: <i>Loko</i> forma parte de nombres fon y yoruba de espíritus de los árboles (a menudo relacionados con el árbol iroko), y el fon <i>Ayizã</i> es un espíritu de la tierra y del mercado. Su importancia muestra que el propio sacerdocio haitiano se entiende como una herencia africana, y el patronazgo de Ayizan sobre los mercados vincula el vudú con el mundo de las mujeres comerciantes que sostienen la economía haitiana.</p>`,
    links: [
      { what: "Loko: espíritu de los árboles", detail: "El elemento loko entra en los nombres de \"espíritus de los árboles\" fon y yoruba (atinmɛ vodún).", src: ["P14"] },
      { what: "Ayizan viene del fon Ayizã", detail: "Ayizan corresponde al fon Ayizã.", src: ["P14"] },
      { what: "Patrones de la iniciación", detail: "Loko y Ayizan presiden la iniciación del kanzo; la hoja de palma de Ayizan es un símbolo central del iniciado.", src: ["P2", "P1"] },
      { what: "El mapou como poto mitan", detail: "En el lakou, el peristil se organiza en torno a una ceiba (mapou) sagrada, \"el vínculo, el poto mitan entre el mundo de los espíritus y la tierra\".", src: ["P44"] },
      { what: "Ayizan y el mercado", detail: "Ayizan protege los mercados y los espacios públicos, lo que vincula el sacerdocio con las mujeres comerciantes de Haití.", src: ["P4", "P5"] },
      { what: "Una campana para Papa Loko", detail: "Las colecciones de museos incluyen sonajas y campanas rituales consagradas a Papa Loko, usadas por los sacerdotes.", src: ["P51"] }
    ],
    see: ["p_kanzo", "p_ounfo", "p_oungan_manbo"]
  },

  {
    id: "p_bawon",
    name: "Bawon Samdi: señor del cementerio",
    summary: `<p><b>Bawon Samdi</b> (Baron Samedi) es el jefe de los Gede y el guardián del cementerio. Se dice que, en cada cementerio haitiano, el primer hombre enterrado se convierte en la manifestación del Bawon; su cruz, la <b>kwa Bawon</b>, se alza en el cementerio y recibe velas y ofrendas. Lleva sombrero de copa, levita negra y gafas oscuras, y aparece en varias formas (Bawon Samdi, Bawon Lakwa, Bawon Simityè, Bawon Kriminèl).</p>
<p>El Bawon decide quién muere y quién vive; se le invoca para curar a los moribundos y, en las acusaciones de brujería, para "enviar" a los muertos contra alguien, lo que explica su temible reputación. También es sabio y un pícaro que se burla de quienes se toman demasiado en serio.</p>`,
    links: [
      { what: "Padre de los muertos", detail: "Bawon Samdi es el padre de los espíritus de los muertos, sabio en el conocimiento de los muertos, con los símbolos del esqueleto, el ataúd, la cruz negra y las herramientas agrícolas.", src: ["P27"] },
      { what: "El primer hombre enterrado", detail: "Se dice que el primer varón enterrado en un cementerio se convierte en la manifestación de Bawon Samdi, guardián del cementerio.", src: ["P27"] },
      { what: "Sombrero de copa y gafas oscuras", detail: "Lleva gafas oscuras y sombrero de copa, tiene un gran apetito y bebe licor picante.", src: ["P27"] },
      { what: "La Fèt Gede en su tumba", detail: "En 2021, los participantes de la fiesta en Puerto Príncipe rodearon la tumba de la primera persona enterrada en el cementerio principal, que se cree alberga a Baron Samedi.", src: ["P28"] },
      { what: "Curandero y juez", detail: "Métraux describe las súplicas al Bawon para salvar a los enfermos y el miedo a las \"expediciones\" de muertos en la brujería.", src: ["P2"] }
    ],
    see: ["p_gede", "p_brigitte", "p_bokor", "h10"]
  },

  {
    id: "p_brigitte",
    name: "Grann Brijit: madre del cementerio",
    summary: `<p><b>Grann Brijit</b> (Gran Brigitte, Manman Brijit) es la esposa de Bawon Samdi y una madre de los Gede. Se dice que, en cada cementerio, la primera mujer enterrada se convierte en su manifestación. Es anciana, severa y poderosa, jueza en asuntos de justicia y de muerte; en algunas casas se la asocia con los árboles del cementerio y con sus piedras.</p>
<p>Su nombre recuerda a la santa católica Brígida; cómo y cuándo entró el nombre en el uso haitiano no está documentado, y las afirmaciones de la literatura popular sobre un origen irlandés o escocés concreto deben tomarse con cautela. Como el Bawon, refleja la convicción haitiana de que los muertos conservan un lugar en la comunidad y de que se les puede pedir justicia.</p>`,
    links: [
      { what: "La primera mujer enterrada", detail: "La primera mujer enterrada en un cementerio se convierte en la manifestación de la esposa de Bawon Samdi, Gran Brijit.", src: ["P27"] },
      { what: "Madre de los Gede", detail: "Métraux y Brown incluyen a Grann Brijit entre los jefes de la familia Gede.", src: ["P2", "P3"] },
      { what: "Justicia de los muertos", detail: "La gente acude al Bawon y a Brijit en busca de justicia y protección, sobre todo en asuntos de muerte y de agravios.", src: ["P2", "P10"] },
      { what: "Fèt Gede", detail: "Es honrada con los Gede en la fiesta del 1 y 2 de noviembre en los cementerios.", src: ["P16", "P28"] },
      { what: "Origen del nombre incierto", detail: "Su nombre se parece al de Santa Brígida, pero ningún estudio citado aquí documenta cómo entró en el vudú; las afirmaciones populares de un origen europeo deben considerarse no probadas.", src: ["P27", "P4"] }
    ],
    see: ["p_bawon", "p_gede"]
  },

  {
    id: "p_desalin",
    name: "Desalin: el fundador como lwa",
    summary: `<p>Jean-Jacques <b>Dessalines</b>, líder de la guerra final de independencia y primer gobernante del Haití independiente (1804-1806), es una de las pocas figuras políticas que han sido absorbidas por el panteón vudú. Como <b>Papa Desalin</b> o <b>Desalin Ogou</b>, se le sirve en algunas casas como un lwa guerrero asociado con la familia Ogou y la nación Nago. Los cantos invocan a "Desalin" como el libertador, a veces como el traicionado y asesinado en Pont-Rouge en 1806.</p>
<p>Joan Dayan sostiene que en el vudú Dessalines fue "apoteosizado, pero no purgado de incoherencia": el espíritu recuerda tanto su fuerza liberadora como su violencia. Su transformación en lwa muestra cómo el vudú mantiene viva la historia nacional en la memoria y el ritual, con independencia de la conmemoración oficial.</p>`,
    links: [
      { what: "Casi solo en el panteón", detail: "Deborah Jenson señala que Dessalines es \"una de las pocas figuras políticas que han sido absorbidas por el panteón vudú\" (p. 618).", src: ["P15"] },
      { what: "Papa Desalin, Desalin Ogou", detail: "Dayan asocia a Papa Desalin y Desalin Ogou con el espíritu del guerrero; Dessalines fue \"apoteosizado, pero no purgado de incoherencia\".", src: ["P15", "P11"] },
      { what: "Nago y Ogou", detail: "La tradición haitiana, registrada por Emmanuel C. Paul, sostiene que Dessalines era Nago y que su dios principal era un Ogou.", src: ["P15"] },
      { what: "La visión de Rigaud", detail: "Milo Rigaud (1953) escribió que Ogou Chango, el más poderoso de los Nagos, comunicó a Dessalines el ardor del guerrero.", src: ["P15", "P6"] },
      { what: "\"¡Emperador Dessalines, oh!\"", detail: "Louis Mars citó la transcripción de Lorimer Denis de una ceremonia vudú de la década de 1930 en la que se aclama a Dessalines en un canto como emperador.", src: ["P15"] },
      { what: "Memoria fuera del Estado", detail: "Dayan muestra cómo el ritual vudú conservó una memoria popular compleja de Dessalines en épocas en que las élites lo minimizaban.", src: ["P11"] }
    ],
    people: ["dessalines"],
    see: ["p_ogou", "p_nago", "p_songs", "h4"]
  },

  {
    id: "p_oungan_manbo",
    name: "Oungan y manbo: sacerdotes y sacerdotisas",
    summary: `<p>Un <b>oungan</b> (houngan) es un sacerdote del vudú, una <b>manbo</b> una sacerdotisa. Ambos títulos los tienen iniciados plenos que dirigen ceremonias, consultan a los lwa, curan, realizan iniciaciones y funerales, y dan consejo. Mujeres y hombres tienen el mismo rango: el vudú es una de las pocas religiones en las que el clero femenino es igual al masculino, y las manbo destacan especialmente en las ciudades y en la diáspora.</p>
<p>No hay <b>jerarquía central</b> ni doctrina única: cada sacerdote o sacerdotisa dirige su propio templo y sociedad, y la autoridad proviene del linaje de iniciación, del conocimiento y de la reputación como sanador. La palabra <i>oungan</i>, como <i>ounsi</i> y <i>ounfò</i>, viene del vocabulario ritual fon de Benín. Los sacerdotes son también figuras respetadas (y a veces temidas) de la comunidad, mediadores en los conflictos familiares y en la política local.</p>`,
    links: [
      { what: "Definiciones", detail: "Oungan significa sacerdote del vudú, manbo sacerdotisa del vudú.", src: ["P21"] },
      { what: "Ninguna jerarquía central", detail: "Las manbo y los oungan dirigen \"sociedades\" locales; no hay una jerarquía centralizada.", src: ["P16"] },
      { what: "Vocabulario fon", detail: "Muchos términos del clero (oungan, ounsi, ounfò) derivan del fon; Hebblethwaite remonta el vocabulario del vudú asogwe al golfo de Benín.", src: ["P14"] },
      { what: "Igualdad de género", detail: "El retrato que Brown hace de Mama Lola muestra que la autoridad de una manbo es igual a la de un oungan, arraigada en la familia y en la curación.", src: ["P3"] },
      { what: "Sanadores y consejeros", detail: "Métraux describe al oungan como médico, adivino, consejero y organizador de las fiestas comunitarias.", src: ["P2"] },
      { what: "El poder y el Estado", detail: "Ramsey muestra cómo la autoridad de los sacerdotes fue moldeada por las leyes contra los \"sortilegios\", y cómo el Estado a la vez los reprimió y los cortejó.", src: ["P10"] }
    ],
    see: ["p_kanzo", "p_ounsi_laplas", "p_bokor", "h11"]
  },

  {
    id: "p_ounsi_laplas",
    name: "Ounsi, laplas y el personal del templo",
    summary: `<p>Alrededor del sacerdote hay un equipo. Las <b>ounsi</b>, en su mayoría mujeres vestidas de blanco, son iniciadas que cantan, bailan, cocinan, cuidan los altares y a menudo son poseídas; el coro de ounsi forma el núcleo de una ceremonia. El <b>oungenikon</b> (u <i>ounjenikon</i>) dirige los cantos con una sonaja o una campana. El <b>laplas</b> (del francés <i>la place</i>, "comandante de la plaza") lleva la espada ritual y dirige los saludos, flanqueado por dos abanderados (<i>pòtdrapo</i>). Los tamboreros (<i>ountògi</i>) forman un grupo especializado. Algunas sociedades usan títulos como "reina" (<i>larenn</i>) y grados de estilo militar.</p>
<p>Esta estructura refleja a la vez los rituales de las cortes africanas y los desfiles militares coloniales, y da a los miembros comunes, en especial a las mujeres pobres, funciones reconocidas, disciplina y prestigio.</p>`,
    links: [
      { what: "Ounsi", detail: "Una ounsi es un hombre o una mujer que ha pasado por los ritos de iniciación y asiste al oungan o a la manbo.", src: ["P21"] },
      { what: "Origen fon de ounsi", detail: "Como oungan y ounfò, el término ounsi pertenece al vocabulario ritual de origen fon característico de la tradición asogwe.", src: ["P14", "P2"] },
      { what: "El laplas y las banderas", detail: "Métraux describe al laplas con su sable y a los abanderados que saludan a los tambores, al poto mitan y al sacerdote.", src: ["P2"] },
      { what: "Tamboreros", detail: "Los tamboreros rituales, los ountògi, son especialistas con su propia iniciación.", src: ["P16", "P2"] },
      { what: "Director del canto", detail: "Las ceremonias son una sucesión de cantos y bailes al son de los tambores, con un director y un coro que responde.", src: ["P41", "P2"] },
      { what: "Ecos militares", detail: "Métraux señaló en las sociedades de templo títulos y saludos que remiten a los grados y desfiles militares.", src: ["P2"] }
    ],
    see: ["p_oungan_manbo", "p_drapo", "p_drums"]
  },

  {
    id: "p_kanzo",
    name: "La iniciación: kanzo, sou pwen, asogwe",
    summary: `<p>La iniciación (<b>kouche</b>, "acostarse") tiene lugar en una habitación apartada, el <b>djevo</b>, donde los candidatos permanecen unos siete días. La etapa más conocida es el <b>kanzo</b>, que incluye una prueba de fuego en la que las manos y los pies de los iniciados tocan comida hirviendo u ollas calientes sin sufrir daño; convierte a la persona en <b>ounsi kanzo</b>. Los grados superiores son <b>sou pwen</b> ("bajo el punto"), en el que el iniciado recibe la protección de un lwa concreto, y <b>asogwe</b>, el grado más alto, que confiere el <b>ason</b> y el derecho a dirigir como oungan o manbo pleno. Los miembros no iniciados son <i>bosal</i> ("salvajes", no domados), palabra que antes se usaba para los esclavos nacidos en África.</p>
<p>La mayoría de quienes sirven a los lwa <b>no están iniciados</b>: la iniciación es costosa y se emprende cuando los espíritus lo exigen o por vocación. Los linajes de iniciación dan al vudú su continuidad a través de las generaciones y de la diáspora.</p>`,
    links: [
      { what: "Siete días en el djevo", detail: "La iniciación (kouche, o kanzo) implica unos siete días de reclusión en la cámara del djevo.", src: ["P19"] },
      { what: "El asogwe confiere el ason", detail: "Hebblethwaite describe el asogwe como la iniciación que confiere el ason (sonaja sagrada).", src: ["P14"] },
      { what: "La prueba del fuego", detail: "Métraux y Deren describieron el rito del fuego que forma parte de la iniciación del kanzo.", src: ["P2", "P1"] },
      { what: "Pake en el altar", detail: "Durante la iniciación se hacen pake (atados) que se colocan en el altar del iniciado para representar a los lwa protectores.", src: ["P21"] },
      { what: "Sou pwen y el pwen", detail: "Un pwen es un poder sobrenatural o una fuerza protectora simbolizada por un objeto; el grado sou pwen coloca al iniciado bajo ese \"punto\".", src: ["P21", "P3"] },
      { what: "Una iniciación en Brooklyn", detail: "Brown documenta las iniciaciones de Mama Lola y la transmisión del sacerdocio en la diáspora.", src: ["P3"] },
      { what: "Distintas tradiciones", detail: "Los linajes lakou, makout y asogwe difieren: no todo el vudú haitiano usa el ason ni los grados asogwe.", src: ["P14"] }
    ],
    see: ["p_ason", "p_loko_ayizan", "p_paket_govi"]
  },

  {
    id: "p_ounfo",
    name: "El ounfò: templo, peristil, poto mitan",
    summary: `<p>El <b>ounfò</b> (templo; palabra de origen fon) suele tener dos partes. El <b>peristil</b> es una sala techada y abierta por los lados, con piso de tierra apisonada o de cemento, donde tienen lugar los toques de tambor, el baile y la posesión. En su centro se alza el <b>poto mitan</b>, un poste decorado en torno al cual giran los bailes y por el que se dice que descienden los lwa; alrededor de su base se trazan vèvè. Detrás están los cuartos del santuario (<i>badji</i>, <i>kay mistè</i>) con altares (<i>pe</i>) que guardan govi, botellas, imágenes de santos, ason, banderas y ofrendas, y el djevo para la iniciación.</p>
<p>En el campo, el peristil puede estar junto a una ceiba (<b>mapou</b>) sagrada, el poto mitan natural de un lakou. Las paredes de los templos solían estar pintadas con lwa; muchas fueron destruidas durante la campaña "antisupersticiosa" dirigida por la Iglesia católica en 1941-1942.</p>`,
    links: [
      { what: "Ounfò y peristil", detail: "El ounfò es el templo vudú; el peristil es un anexo que parece un gran cobertizo abierto por los lados.", src: ["P21"] },
      { what: "El poto mitan", detail: "El poto mitan es \"el eje alrededor del cual todo sucede\"; los lwa descienden por él.", src: ["P21", "P19"] },
      { what: "El mapou en el lakou", detail: "En el lakou, el peristil se organiza en torno a una ceiba (mapou), el vínculo entre el mundo de los espíritus y la tierra.", src: ["P44"] },
      { what: "Peristiles pintados destruidos", detail: "La campaña antisupersticiosa de la década de 1940, de la Iglesia católica y el gobierno de Lescot, destruyó peristiles que habían decorado artistas.", src: ["P52"] },
      { what: "Altares", detail: "Métraux y Brown describen altares de santuario repletos de govi, botellas, imágenes de santos y objetos para cada lwa.", src: ["P2", "P3"] },
      { what: "Eje cósmico", detail: "Desmangles interpreta el poto mitan como el eje que une el mundo de los vivos con el mundo de los lwa, atravesado por el camino horizontal de las aguas.", src: ["P4"] }
    ],
    people: ["lescot"],
    see: ["p_veve", "p_sosyete_lakou", "p_loko_ayizan", "h9"]
  },

  {
    id: "p_sosyete_lakou",
    name: "Sosyete y lakou: comunidades de servicio",
    summary: `<p>El vudú se organiza en dos tipos principales de comunidades. El <b>lakou</b> es el conjunto rural de la familia extensa (patio, casas, campos, cementerio, santuario) cuyos miembros sirven a lwa y antepasados heredados bajo la autoridad de un jefe de familia (<i>chèf lakou</i> o <i>sèvitè</i>). Los famosos "grandes lakou" cerca de <b>Gonaïves</b> (Souvenance, Soukri Danach, Nan Badjo) son centros de peregrinación, y cada uno conserva un rito africano distinto.</p>
<p>La <b>sosyete</b> (sociedad) es una comunidad de templo reunida en torno a un sacerdote, típica de los pueblos, de Puerto Príncipe y de la diáspora. Sus miembros están unidos por la iniciación y no por la sangre. Ambas formas brindan ayuda mutua, curación, resolución de conflictos y vida festiva. El declive del lakou por la división de las tierras y la migración, y el crecimiento de las sosyete urbanas, reflejan la transformación social de Haití desde el siglo XIX.</p>`,
    links: [
      { what: "Tierra, familia y espíritus", detail: "El lakou combina granja, viviendas, un espacio de culto común y el cementerio familiar; el chef lakou actúa como sacerdote.", src: ["P44"] },
      { what: "Los grandes lakou de Gonaïves", detail: "Los lakou más antiguos los dirige un sèvitè o una manbo; Souvenance (dahomeyano), Soukri Danach (kongo) y Nan Badjo (nago, de más de 200 años) conservan cada uno un rito.", src: ["P14"] },
      { what: "Sociedades en torno a un sacerdote", detail: "El vudú se organiza en \"sociedades\" locales dirigidas por un oungan o una manbo, sin autoridad central.", src: ["P16"] },
      { what: "Lakou, makout, asogwe, sosyete", detail: "Hebblethwaite distingue lakou, makout, asogwe y sosyete como distintas formas de organización del vudú.", src: ["P14"] },
      { what: "La diáspora", detail: "Brown muestra una sosyete que funciona en Brooklyn y une Nueva York con Haití.", src: ["P3"] },
      { what: "Vínculos internacionales", detail: "Los lakou de Souvenance, Badjo y Soukri recibieron en 2017 una delegación de la dirigencia del vodun de Benín.", src: ["P43"] }
    ],
    see: ["p_lemo", "p_ounfo", "p_zaka", "h13"]
  },

  {
    id: "p_veve",
    name: "Vèvè: dibujos rituales",
    summary: `<p>Un <b>vèvè</b> es un dibujo simbólico de un lwa trazado en el suelo, por lo general con harina de maíz, ceniza u otros polvos, al comienzo de una ceremonia. El sacerdote o un iniciado deja caer el polvo entre el pulgar y los dedos para dibujar corazones para Ezili, serpientes para Danbala, cruces y ataúdes para Bawon, espadas y banderas para Ogou. Las ofrendas y los sacrificios se colocan sobre el vèvè, que luego borran los pies de los bailarines: llama al espíritu y lo "fija" durante el momento del ritual.</p>
<p>Su origen es <b>objeto de debate</b>. Los estudiosos señalan los dibujos fon en el suelo hechos con aceite de palma o polvo, los cosmogramas kongo y, algunos, prácticas taínas o arahuacas; muchos diseños muestran también motivos decorativos europeos (herrería, bordado, heráldica). Milo Rigaud publicó interpretaciones esotéricas que otros consideran especulativas. Hoy los vèvè son un emblema visual nacional que usan pintores, diseñadores y la vida pública.</p>`,
    links: [
      { what: "Harina de maíz o ceniza", detail: "Los vèvè son dibujos geométricos que representan a los lwa, trazados con harina de maíz o ceniza en el piso de tierra del peristil.", src: ["P25"] },
      { what: "Función", detail: "Atraen la energía espiritual hacia un lwa o desde él; sobre ellos se colocan ofrendas y sacrificios.", src: ["P25"] },
      { what: "Dahomey y África central", detail: "En Dahomey existían dibujos en el suelo hechos con aceite de palma, y en África central emblemas similares; la práctica haitiana puede provenir de su convergencia.", src: ["P25"] },
      { what: "Una lectura kongo", detail: "Una tesis reciente, basada en Thompson, sostiene que los vèvè expresan la cosmología bakongo de la comunicación con los muertos.", src: ["P26", "P12"] },
      { what: "¿Taínos o arahuacos?", detail: "Algunos estudiosos sugieren una práctica similar entre los taínos y los arahuacos; sigue siendo una hipótesis.", src: ["P25"] },
      { what: "Las lecturas esotéricas de Rigaud", detail: "Milo Rigaud interpretó los vèvè mediante un simbolismo esotérico; otros estudiosos toman sus lecturas con cautela.", src: ["P6", "P9"] },
      { what: "Cada lwa tiene su vèvè", detail: "Cada lwa tiene un vèvè complejo que recuerda sus características.", src: ["P41", "P21"] }
    ],
    see: ["p_ounfo", "p_kongo", "p_endyen"]
  },

  {
    id: "p_ason",
    name: "El ason: la sonaja sagrada del sacerdote",
    summary: `<p>El <b>ason</b> (asson) es una sonaja de calabaza cubierta con una red de cuentas y vértebras de serpiente, a menudo acompañada de una pequeña campana. Con ella el sacerdote llama a los lwa, dirige a los tamboreros y los cantos, y saluda a los espíritus; "tomar el ason" (<i>pran ason</i>) significa convertirse en sacerdote pleno del grado <b>asogwe</b>. Los colores y el número de las cuentas suelen representar a distintos lwa.</p>
<p>El ason se identifica con la tradición <b>Rada</b> y su herencia dahomeyana, y su propia forma recuerda las sonajas rituales fon. Las ceremonias Petwo suelen usar en su lugar el <i>tcha-tcha</i>, y algunos linajes, en particular los de los lakou y las tradiciones del norte, trabajan sin ason. Una visión diferente, sostenida por algunos musicólogos haitianos, ve en la sonaja de calabaza un legado taíno, ya que las sonajas (<i>maracas</i>) eran centrales en el ritual taíno: un recordatorio de que un mismo objeto puede llevar varias historias.</p>`,
    links: [
      { what: "Llama a los lwa en los ritos Rada", detail: "El ason es la sonaja sagrada que usan los oungan y las manbo para convocar a los lwa durante las ceremonias Rada.", src: ["P21"] },
      { what: "Insignia del asogwe", detail: "La iniciación asogwe confiere el ason.", src: ["P14"] },
      { what: "Cuentas para los lwa", detail: "Un ason de museo muestra cuentas con los colores de Ezili, Danbala, Zaka, Freda y Legba; cada combinación de número y color de cuentas representa a un lwa.", src: ["P51"] },
      { what: "Calabaza, cuentas y vértebras", detail: "Métraux y Deren describen la calabaza cubierta de cuentas y vértebras de serpiente y su filiación dahomeyana.", src: ["P2", "P1"] },
      { what: "El tcha-tcha en el Petwo", detail: "Las ceremonias Petwo usan la sonaja tcha-tcha en lugar del ason.", src: ["P21"] },
      { what: "¿Una sonaja taína?", detail: "El etnomusicólogo Eddy Lubin menciona instrumentos taínos, como la sonaja, que todavía se usan en la música ritual haitiana; el origen específico del ason es, por tanto, objeto de debate.", src: ["P41"] },
      { what: "No todo el vudú es \"vudú de ason\"", detail: "Las tradiciones lakou, makout y asogwe difieren; los linajes asogwe se definen por el ason.", src: ["P14"] }
    ],
    see: ["p_kanzo", "p_rada", "p_endyen"]
  },

  {
    id: "p_drums",
    name: "Los tambores: la voz de la ceremonia",
    summary: `<p>Las ceremonias vudú se sostienen sobre los <b>tambores</b>. La <b>batería Rada</b> tiene tres tambores con parches fijados con clavijas: el grande, <b>manman</b> (tambor madre), el mediano, <b>segon</b>, y el pequeño, <b>boula</b>, tocados con palos o con un palo y la mano; el boula mantiene un patrón constante mientras el manman y el segon "conversan", y el manman señala la llegada de los lwa. Una campana de hierro (<i>ogan</i>) marca el tiempo. Los tambores <b>Petwo y Kongo</b> van en pareja, con parches atados con cuerdas, y se tocan con las manos.</p>
<p>Los tambores se consagran y se "alimentan"; se consideran seres vivos. Los tamboreros (<i>ountògi</i>) son especialistas. Los ritmos del vudú están en la base de las bandas callejeras de Rara, de las compañías de danza folclórica y, más tarde, de la <i>mizik rasin</i> (música de raíz), e influyeron en la música popular haitiana en general.</p>`,
    links: [
      { what: "Manman, segon, boula", detail: "Los tambores Rada se tocan en grupos de tres tamaños (manman, seconde, bula/petit); el bula da un ostinato mientras los otros dos intercambian un diálogo improvisado.", src: ["P24"] },
      { what: "Clavijas y palos, cuerdas y manos", detail: "Los parches de los tambores Rada se fijan con clavijas y se tocan con palos; los tambores Petro y Congo tienen parches de piel de cabra atados con cuerdas y se tocan en pareja con las manos.", src: ["P24"] },
      { what: "La oreja de Danbala", detail: "Una leyenda dahomeyana dice que los parches de los tambores se hicieron con la oreja de Danbala, de modo que los tambores se comunican directamente con los lwa.", src: ["P24"] },
      { what: "Tamboreros", detail: "Los tamboreros rituales se conocen como ountògi.", src: ["P16"] },
      { what: "Tambores bautizados", detail: "Métraux describió el bautismo y la alimentación de los tambores, tratados como seres sagrados.", src: ["P2"] },
      { what: "El Rara y la música de raíz", detail: "Los tambores y cantos Rada y Petwo atraviesan la música haitiana; McAlister muestra cómo las bandas de Rara se nutren de los ritmos y espíritus del vudú.", src: ["P41", "P46"] }
    ],
    see: ["p_rada", "p_petwo", "p_songs"]
  },

  {
    id: "p_songs",
    name: "Los cantos: oración, historia y lengua",
    summary: `<p>Una ceremonia vudú es una larga sucesión de <b>cantos</b>, cada uno dirigido a un lwa, cantados en llamada y respuesta entre un director (oungenikon) y el coro de ounsi. La mayoría son en criollo haitiano, mezclado con el <b>langaj</b>, palabras rituales de origen fon, yoruba y kongo cuyo significado se ha olvidado en parte. Los cantos saludan a los espíritus, piden ayuda, se quejan de las penurias, cuentan historias y transmiten comentarios sociales y políticos.</p>
<p>Como se transmiten oralmente, los cantos son un archivo vivo: los lingüistas recuperan en ellos palabras africanas, y los historiadores encuentran la memoria de la esclavitud, de Ginen, de la Revolución y de Dessalines. Grabados desde la década de 1930 (por Herskovits, Lomax, Deren y otros), moldearon la literatura y la música haitianas.</p>`,
    links: [
      { what: "Palabras africanas en los cantos", detail: "El trabajo de lingüística histórica de Hebblethwaite rastrea vocabulario fon, yoruba y kongo en los nombres y cantos del vudú haitiano.", src: ["P14"] },
      { what: "Ayibobo", detail: "El grito jubiloso Ayibobo marca el rito Rada y procede del golfo de Benín.", src: ["P14"] },
      { what: "Cantos y bailes al son de los tambores", detail: "Una ceremonia consiste en una serie de cantos y bailes acompañados por los tambores.", src: ["P41"] },
      { what: "Dessalines en los cantos", detail: "Una transcripción de Lorimer Denis de una ceremonia vudú de la década de 1930, citada por Louis Mars, honra a Dessalines como emperador.", src: ["P15"] },
      { what: "El canto como teología", detail: "Deren y Brown usan los cantos como textos primarios de la teología y la ética del vudú.", src: ["P1", "P3"] },
      { what: "Patrimonio grabado", detail: "Grabaciones de campo como Vodun: Rada Rite for Erzulie, de Verna Gillis (Folkways, 1975, grabada en Mariani), documentan la música ritual.", src: ["P24"] }
    ],
    see: ["p_drums", "p_desalin"]
  },

  {
    id: "p_possession",
    name: "La posesión: el lwa monta a su \"caballo\"",
    summary: `<p>En la posesión, un lwa "<b>monta</b>" (<i>monte</i>) a una persona, que se convierte en su <b>chwal</b> ("caballo"). Se cree que el espíritu propio de la persona se hace a un lado; por eso al caballo no se le hace responsable de lo que el lwa dice o hace, y por lo general no recuerda nada. La comunidad reconoce al lwa por su comportamiento, su voz, sus gestos y sus peticiones; se le viste con sus colores, se le saluda, se le da su bebida y se le consulta.</p>
<p>La posesión es el corazón del vudú: el momento en que los espíritus están físicamente presentes para aconsejar, curar, regañar, bromear y bailar con su gente. Los estudiosos, desde Deren y Métraux hasta Brown, rechazan la vieja visión colonial y psiquiátrica de la posesión como histeria y la describen como una experiencia religiosa aprendida y culturalmente estructurada, con funciones sociales, por ejemplo la de permitir que quienes no tienen voz hablen a través del lwa.</p>`,
    links: [
      { what: "Jinete y caballo", detail: "El lwa monta al devoto, llamado chwal (caballo), que entonces es cabalgado por el espíritu.", src: ["P19", "P3"] },
      { what: "La presencia del lwa", detail: "La posesión muestra la presencia encarnada del lwa en el devoto en trance.", src: ["P16"] },
      { what: "Comunicación tangible", detail: "A través de la posesión, los lwa se comunican de manera tangible con la gente.", src: ["P41"] },
      { what: "El gwo bonnanj se hace a un lado", detail: "Deren y Métraux explican que el lwa desplaza el gwo bonnanj de la persona durante la posesión.", src: ["P1", "P2"] },
      { what: "La propia experiencia de Deren", detail: "Deren, cineasta que fue ella misma poseída por Ezili, describió la experiencia desde dentro en Divine Horsemen.", src: ["P1"] },
      { what: "No es una patología", detail: "Métraux y antropólogos posteriores trataron la posesión como un papel religioso codificado y no como una enfermedad mental.", src: ["P2", "P7"] }
    ],
    see: ["p_nanm", "p_lwa"]
  },

  {
    id: "p_offerings",
    name: "Ofrendas y sacrificio",
    summary: `<p>Servir a los lwa significa <b>alimentarlos</b>. Cada espíritu tiene sus comidas y bebidas: comidas blancas para Danbala, dulces y perfume para Freda, ron y el color rojo para Ogou, maíz y plátanos para Zaka, kleren con ají para Gede. Las ofrendas se colocan sobre el vèvè, en los altares, en las encrucijadas, en los ríos, en el mar o en los cementerios.</p>
<p>Las ceremonias importantes incluyen el <b>sacrificio de animales</b>: gallinas, cabras, a veces un cerdo (para los espíritus Petwo) o un toro. El animal se presenta al espíritu, se consagra, se mata, y su carne es <b>cocinada y comida</b> por la comunidad, con ciertas partes reservadas para los lwa. Como el sacrificio en el antiguo Israel, en Grecia o en muchas religiones africanas, es una comida compartida que sella el vínculo entre las personas y los espíritus. Como los animales son costosos, los grandes sacrificios son raros y a menudo las familias los organizan durante años.</p>`,
    links: [
      { what: "Comida para cada lwa", detail: "Métraux y Brown enumeran las comidas, bebidas y colores característicos que se ofrecen a cada lwa.", src: ["P2", "P3"] },
      { what: "Ofrendas sobre el vèvè", detail: "Las ofrendas y los sacrificios se colocan sobre el vèvè de un lwa.", src: ["P25"] },
      { what: "Ofrendas en Plaine-du-Nord", detail: "Los peregrinos arrojan flores, ron, velas y carne al estanque de barro sagrado de Ogou.", src: ["P29"] },
      { what: "Ofrendas en el cementerio", detail: "En la Fèt Gede, la gente deja comida, café y dinero en las tumbas.", src: ["P28"] },
      { what: "El sacrificio como comunión", detail: "Métraux y Desmangles describen el sacrificio como una comida consagrada en la que la comunidad come con los lwa.", src: ["P2", "P4"] },
      { what: "Reciprocidad", detail: "Las ofrendas forman parte de un ciclo de intercambio: la gente alimenta a los lwa, y los lwa la protegen y la ayudan.", src: ["P19", "P3"] }
    ],
    see: ["p_sevi", "p_veve"]
  },

  {
    id: "p_paket_govi",
    name: "Pakèt Kongo y govi: recipientes de poder",
    summary: `<p>Dos clases de objetos "contienen" poder espiritual. El <b>pakèt Kongo</b> es un atado de tela, a menudo amarrado con cintas y coronado con plumas o lentejuelas, relleno de tierra, hojas, polvos y otros ingredientes; protege a una persona o una casa y se hace sobre todo durante la iniciación. Continúa la tradición kongo de los <i>minkisi</i>, atados y figuras en los que actúan los espíritus.</p>
<p>Un <b>govi</b> es una vasija de barro, a veces una botella o una calabaza, en la que puede residir un lwa o el espíritu de un muerto. Tras la ceremonia que recupera al muerto "de debajo del agua", el espíritu puede alojarse en un govi que se guarda en el altar, desde el cual puede hablar. Estos objetos explican la presencia de vasijas, botellas y atados en los altares haitianos, que los forasteros han malinterpretado como "fetiches".</p>`,
    links: [
      { what: "Los minkisi kongo", detail: "Thompson vinculó los atados de amuletos haitianos con los minkisi kongo, recipientes de fuerza espiritual.", src: ["P12", "P5"] },
      { what: "Hechos en la iniciación", detail: "Los pake se hacen durante la iniciación y se colocan en el altar del iniciado para representar a los lwa protectores.", src: ["P21"] },
      { what: "El govi", detail: "Un govi es un cántaro que contiene espíritus y hacia el cual se atrae a los lwa.", src: ["P21"] },
      { what: "Recipiente de los muertos", detail: "El govi es una vasija de barro o calabaza consagrada que guarda el alma de un muerto, envuelta en blanco y conservada en el altar.", src: ["P18"] },
      { what: "La descripción de Deren", detail: "Deren describió el rito celebrado un año y un día después de la muerte \"para recuperar su alma de las aguas del abismo\" y alojarla en un govi (Divine Horsemen, p. 46, según la cita).", src: ["P18", "P1"] },
      { what: "Artes sagradas", detail: "Sacred Arts of Haitian Vodou, de Cosentino, documenta atados, botellas y govi como objetos de arte con función ritual.", src: ["P5"] }
    ],
    see: ["p_kongo", "p_lemo", "p_kanzo"]
  },

  {
    id: "p_drapo",
    name: "Drapo: banderas de lentejuelas",
    summary: `<p>Cada sociedad vudú posee <b>banderas</b> rituales (<i>drapo</i>), por lo general un par, llevadas por abanderados bajo el mando del laplas. Al comienzo de una ceremonia saludan al poto mitan, a los tambores y al sacerdote. Las banderas son de satén o terciopelo, cubiertas con miles de <b>lentejuelas</b> y cuentas que forman el vèvè, el emblema o la imagen del santo de un lwa; se dice que su brillo atrae a los espíritus.</p>
<p>El saludo de las banderas remite a los desfiles militares de los ejércitos coloniales y revolucionarios y del Haití independiente. Desde mediados del siglo XX, las banderas de lentejuelas de artistas haitianos conocidos han entrado también en los museos y en el mercado del arte, señal del paso de objetos sagrados al arte internacional.</p>`,
    links: [
      { what: "El saludo con banderas", detail: "Métraux describe al laplas y a los abanderados saludando los puntos sagrados del peristil al comienzo del servicio.", src: ["P2"] },
      { what: "Las banderas de lentejuelas como arte sagrado", detail: "Sacred Arts of Haitian Vodou, de Cosentino, dedica capítulos a las banderas y botellas de lentejuelas.", src: ["P5"] },
      { what: "En colecciones de museos", detail: "Los museos conservan banderas vudú con nombres de lwa como \"Erzilie Danthor\" bordados con lentejuelas.", src: ["P54"] },
      { what: "Ecos militares", detail: "Métraux comparó los saludos con banderas y sable con los honores militares, un eco de los ejércitos coloniales y haitianos.", src: ["P2"] },
      { what: "Las banderas y el laplas", detail: "Las banderas actúan junto con la espada del laplas en una guardia de honor ceremonial.", src: ["P2", "P1"] }
    ],
    see: ["p_ounsi_laplas", "p_veve"]
  },

  {
    id: "p_chromos",
    name: "Las imágenes de santos: las cromolitografías",
    summary: `<p>Los altares del vudú están llenos de imágenes en color de santos católicos impresas en masa, <b>cromolitografías</b> ("cromos"), cada una leída como la imagen de un lwa: <b>San Pedro</b> o <b>San Lázaro</b> para Legba, <b>San Patricio</b> para Danbala, <b>Santiago</b> para Ogou, la <b>Mater Dolorosa</b> para Ezili Freda, la <b>Mater Salvatoris</b> y <b>Nuestra Señora de Częstochowa</b> para Ezili Dantò, <b>San Isidro</b> para Zaka, <b>San Ulrico</b> para Agwe, <b>San Cosme y San Damián</b> para los Marasa. El vínculo se hace a través de detalles de la imagen: serpientes, una espada, un caballo, unas llaves, cicatrices, un pez.</p>
<p>La cromolitografía, una técnica de impresión europea del siglo XIX, abarató estas imágenes; Melville Herskovits las encontró ampliamente difundidas en Haití en la década de 1930. Si la asociación de santos y lwa fue una <b>máscara</b> para ocultar el culto africano a los amos o una auténtica <b>síntesis</b> es objeto de debate; Desmangles propone la "simbiosis", en la que ambos sistemas coexisten uno al lado del otro.</p>`,
    links: [
      { what: "Baratas y difundidas en la década de 1930", detail: "Herskovits (American Anthropologist, 1937) encontró cromolitografías de santos ampliamente difundidas en Haití en la época de su investigación de la década de 1930; hoy prácticamente todos los templos están adornados con ellas.", src: ["P20", "P19"] },
      { what: "Correspondencias de calendario", detail: "Ogou se celebra el día de Santiago y Danbala el día de San Patricio: la fiesta del santo se convierte en la fiesta del lwa.", src: ["P16"] },
      { what: "Zaka y San Isidro", detail: "Thompson señala que una cromolitografía de San Isidro evoca a Kouzen Zaka.", src: ["P42"] },
      { what: "Las Vírgenes negras de Dantò", detail: "Dantò está representada por la Mater Salvatoris y Nuestra Señora de Częstochowa.", src: ["P3", "P39"] },
      { what: "¿Máscara o simbiosis?", detail: "Desmangles rechaza una teoría simple de la \"máscara\" y describe el vudú y el catolicismo como una simbiosis de sistemas que coexisten.", src: ["P4"] },
      { what: "La \"reinterpretación\" de Herskovits", detail: "El estudio de Herskovits de 1937 sobre los dioses africanos y los santos católicos en las creencias del Nuevo Mundo se convirtió en la formulación clásica del sincretismo por reinterpretación.", src: ["P20"] },
      { what: "Imágenes y persecución", detail: "Durante las campañas antisupersticiosas, el clero católico atacó los objetos del vudú, mientras que las imágenes de los santos seguían siendo compartidas por ambas religiones.", src: ["P52", "P10"] }
    ],
    see: ["p_lwa", "p_danto", "p_ogou", "h6", "h9"]
  },

  {
    id: "p_dolls",
    name: "Mito: los \"muñecos vudú\"",
    summary: `<p>El muñeco atravesado con alfileres, la imagen más famosa del "vudú", <b>no es una práctica del vudú haitiano</b>. La idea de dañar a alguien a través de una figura pertenece a muchas culturas, en particular a la magia de imágenes europea (el "poppet") y a las figuras de atadura del Mediterráneo antiguo. Su asociación con el "vudú" fue creada por la <b>cultura popular estadounidense</b> en la primera mitad del siglo XX: los libros sobre Haití de la época de la ocupación (1915-1934), las películas de Hollywood a partir de <i>White Zombie</i> (1932) y, más tarde, el comercio turístico de <b>Nueva Orleans</b>, que desde la década de 1960 vendió muñecos y recuerdos "vudú" a los visitantes.</p>
<p>En Haití, los muñecos aparecen ocasionalmente en el vudú, pero se cuelgan de los árboles o se colocan cerca de las tumbas para llevar mensajes a los muertos y a los espíritus, o en los altares para representar a los lwa, no para lanzar hechizos. Algunos estudiosos piensan que la imagen del muñeco con alfileres también malinterpretó las figuras kongo <i>nkisi nkondi</i>, en las que se clavaban clavos para activar un juramento.</p>`,
    links: [
      { what: "Nada que ver con la práctica real", detail: "El Museo Canadiense de Historia afirma que el muñeco atravesado con alfileres \"no tiene nada que ver, sin embargo, con la práctica real\".", src: ["P22"] },
      { what: "Cómo se usan realmente los muñecos", detail: "En el vudú haitiano se usan ocasionalmente muñecos, colocados cerca de las tumbas o colgados de los árboles como mensajes a los muertos o a los antepasados, no para lanzar hechizos.", src: ["P22"] },
      { what: "Clichés de la época de la ocupación", detail: "Durante la ocupación estadounidense (1915-1934), libros y películas para el gran público asociaron el vudú con la brujería maligna.", src: ["P22"] },
      { what: "Los poppets europeos", detail: "La arqueóloga Natalie Armitage remonta el \"mito del muñeco vudú\" a la magia figurativa europea, con una posible mala interpretación de las figuras kongo nkisi nkondi.", src: ["P23", "P48"] },
      { what: "Hollywood y la literatura barata", detail: "Armitage cita Black Bagdad (1933), de John Houston Craige, y las películas White Zombie (1932) y I Walked with a Zombie (1943) entre las obras que difundieron la imagen.", src: ["P23", "P48"] },
      { what: "El turismo de Nueva Orleans", detail: "Desde la década de 1960, la industria turística de Nueva Orleans usó el \"Voodoo\" para atraer visitantes, y las tiendas del Barrio Francés vendían parafernalia; el muñeco tiene poco que ver con el Voodoo de Luisiana o el vudú haitiano.", src: ["P48"] }
    ],
    see: ["p_bokor", "p_zonbi", "h7"]
  },

  {
    id: "p_bokor",
    name: "Bokor frente a oungan; el estereotipo de la \"magia negra\"",
    summary: `<p>Durante mucho tiempo, los forasteros presentaron el vudú como "magia negra". Los propios haitianos hacen una distinción. Un <b>oungan</b> o una <b>manbo</b> sirve a los lwa heredados de Ginen "con una sola mano", para curar y proteger. Un <b>bokor</b> es un brujo del que se dice que "sirve con las dos manos" (<i>sèvi ak de men</i>), trabajando para el bien y para el mal a cambio de pago, con espíritus "comprados" (<i>lwa achte</i>) en lugar de heredados. En la práctica la frontera es difusa y disputada: un curandero puede ser acusado por sus rivales de ser bokor, y una misma persona puede ser vista como ambas cosas.</p>
<p>La creencia en la brujería (<i>maji</i>, <i>wanga</i>, <i>expedisyon</i>) existe en Haití, como en la mayoría de las sociedades, pero no es el núcleo del vudú, que trata sobre todo de la familia, la curación, los antepasados y la comunidad. La ley haitiana castigó durante mucho tiempo los "sortilegios" (<i>sortilèges</i>), y estas leyes, aplicadas de forma selectiva, criminalizaron la práctica religiosa ordinaria.</p>`,
    links: [
      { what: "Una mano, dos manos", detail: "Métraux registró la distinción entre los sacerdotes que sirven con una mano y los brujos que sirven con dos.", src: ["P2"] },
      { what: "Espíritus heredados frente a comprados", detail: "El Vodou Ginen y los lwa familiares heredados se contraponen a los espíritus \"comprados\", considerados peligrosos.", src: ["P2", "P3"] },
      { what: "Fronteras difusas", detail: "Brown y Métraux muestran que las acusaciones de brujería forman parte de los conflictos sociales, y que la línea entre curandero y brujo depende del observador.", src: ["P3", "P2"] },
      { what: "Leyes contra los \"sortilegios\"", detail: "Ramsey muestra cómo las leyes contra los sortilèges, a partir de 1835, criminalizaron la religión popular y se aplicaron de forma selectiva.", src: ["P10"] },
      { what: "Campañas antisupersticiosas", detail: "La campaña de la década de 1940 de la Iglesia y el gobierno de Lescot destruyó peristiles y objetos sagrados.", src: ["P52"] },
      { what: "Hurbon sobre los estereotipos", detail: "Laënnec Hurbon analiza cómo la imagen de la \"barbarie\" y la brujería haitianas sirvió a las ideologías coloniales y raciales.", src: ["P8"] }
    ],
    people: ["lescot"],
    see: ["p_ginen", "p_zonbi", "p_pact", "h5", "h9"]
  },

  {
    id: "p_zonbi",
    name: "El zombi en su contexto",
    summary: `<p>En las creencias haitianas, un <b>zonbi</b> puede ser un cuerpo sin alma, levantado de la tumba por un brujo y obligado a trabajar como esclavo, o un alma capturada y guardada en una botella (<i>zonbi nanm</i>). El miedo no es a ser atacado por zombis, como en las películas, sino a <b>convertirse en uno</b>: perder la propia voluntad y volver a ser esclavizado, un eco poderoso de la historia de la esclavitud.</p>
<p>Se han estudiado casos reales. Wade Davis (1985) propuso que un polvo con tetrodotoxina de pez globo podía inducir un estado semejante a la muerte; sus afirmaciones fueron cuestionadas por otros científicos. Roland Littlewood y Chavannes Douyon estudiaron tres supuestos zombis en <i>The Lancet</i> (1997) y encontraron enfermedad mental, discapacidad intelectual y, en los casos con prueba de ADN, errores de identidad. El código penal haitiano trata desde hace mucho el uso de sustancias que causan un letargo prolongado como tentativa de asesinato, y como asesinato si la persona es enterrada.</p>`,
    links: [
      { what: "Zombi del cuerpo y zombi del alma", detail: "Las creencias haitianas distinguen el zombi corporal del alma capturada (zonbi nanm, \"zombi astral\") que se cree que usan los brujos.", src: ["P18", "P34"] },
      { what: "Miedo a la esclavización", detail: "Ackermann y Gauthier, y estudiosos posteriores, leen al zombi como una figura de la esclavización y de la pérdida de la voluntad.", src: ["P34", "P11"] },
      { what: "La hipótesis del veneno de Davis", detail: "Wade Davis sostuvo que un polvo a base de tetrodotoxina podía inducir una muerte aparente; la hipótesis sigue siendo cuestionada.", src: ["P35"] },
      { what: "Tres casos en The Lancet", detail: "Littlewood y Douyon examinaron en 1997 a tres supuestos zombis y diagnosticaron esquizofrenia catatónica, síndrome cerebral orgánico con epilepsia y discapacidad intelectual; las pruebas de ADN mostraron que dos de los tres no eran los muertos por quienes se les tomaba.", src: ["P33", "P55"] },
      { what: "Lo más probable: un error de identidad", detail: "Littlewood concluyó que confundir a un desconocido errante con una enfermedad mental con un pariente muerto es la explicación más probable en muchos casos.", src: ["P33"] },
      { what: "Artículo 246 del Código Penal", detail: "El artículo 246 del Código Penal haitiano trata el uso de sustancias que producen un estado letárgico prolongado como tentativa de asesinato por envenenamiento, y como asesinato si la persona es luego enterrada. Estos párrafos se añadieron en 1864; el texto nunca usa la palabra zombi, un vínculo popularizado por Seabrook (1929) y la película White Zombie (1932).", src: ["P36"] },
      { what: "De Haití a Hollywood", detail: "El zombi del cine, a partir de White Zombie (1932), separó la figura de su significado haitiano.", src: ["P48", "P22"] }
    ],
    see: ["p_nanm", "p_bokor", "p_dolls", "h7"]
  },

  {
    id: "p_pact",
    name: "Mito: el \"pacto con el diablo\" (2010)",
    summary: `<p>Al día siguiente del devastador terremoto del <b>12 de enero de 2010</b>, el telepredicador estadounidense <b>Pat Robertson</b> dijo en el programa <i>700 Club</i> que los haitianos habían "jurado un pacto con el diablo" hace mucho tiempo para liberarse de los franceses: "Dijeron: 'Te serviremos si nos liberas de los franceses'". Se refería a la ceremonia de <b>Bois Caïman</b> de 1791.</p>
<p>La afirmación es una <b>polémica religiosa, no historia</b>. Las fuentes de la época describen Bois Caïman como una ceremonia y un juramento de insurgentes, no como un contrato con Satanás; "el diablo" no es una figura del panteón vudú. La historia circula entre algunos grupos protestantes haitianos que quieren "recuperar Haití de manos del diablo", y los estudiosos señalan que desplaza la culpa de la pobreza de Haití lejos de la esclavitud, de la indemnización de 1825 a Francia, de las intervenciones extranjeras y de la dictadura. Los comentarios fueron ampliamente condenados en 2010.</p>`,
    links: [
      { what: "Lo que dijo Robertson", detail: "En el 700 Club, al día siguiente del terremoto, dijo que los haitianos le dijeron al diablo: \"Te serviremos si nos liberas de los franceses\".", src: ["P32"] },
      { what: "Bois Caïman como blanco", detail: "El antropólogo Bertin M. Louis Jr. explica que Robertson se refería a la ceremonia de Bwa Kayiman de 1791.", src: ["P31"] },
      { what: "Compartido por algunos protestantes haitianos", detail: "Louis encontró protestantes haitianos que decían que Haití \"obtuvo su libertad de la manera equivocada\" y fue \"consagrado al Diablo\" en Bois Caïman; el movimiento de un pastor pretende \"recuperar Haití de manos del diablo\".", src: ["P31"] },
      { what: "Chivo expiatorio", detail: "Louis sostiene que el relato convierte al vudú y a los libertadores en chivos expiatorios y desvía la atención de causas estructurales como la indemnización pagada a Francia y el saqueo de la dictadura de Duvalier.", src: ["P31"] },
      { what: "No hay diablo en el panteón", detail: "Las descripciones académicas de la teología vudú contienen un Dios, los lwa y los muertos; Satanás es una figura cristiana proyectada sobre el vudú.", src: ["P4", "P8"] },
      { what: "Los historiadores sobre Bois Caïman", detail: "Los historiadores debaten los detalles de Bois Caïman, pero ninguno respalda un \"pacto con el diablo\"; véase la sección de historia de esta página.", src: ["P31", "P11"] }
    ],
    see: ["p_bokor", "p_sevi", "h4", "h12"]
  }
  ],

  sources: [
    { id: "P1", cite: "Maya Deren, Divine Horsemen: The Living Gods of Haiti (London: Thames & Hudson, 1953)" },
    { id: "P2", cite: "Alfred Métraux, Le vaudou haïtien (Paris: Gallimard, 1958); English trans. Hugo Charteris, Voodoo in Haiti (1959; repr. New York: Schocken, 1972). Page numbers given in this section refer to the English edition, as cited in P18 and in secondary literature" },
    { id: "P3", cite: "Karen McCarthy Brown, Mama Lola: A Vodou Priestess in Brooklyn (Berkeley: University of California Press, 1991; updated ed. 2001)" },
    { id: "P4", cite: "Leslie G. Desmangles, The Faces of the Gods: Vodou and Roman Catholicism in Haiti (Chapel Hill: University of North Carolina Press, 1992)" },
    { id: "P5", cite: "Donald J. Cosentino (ed.), Sacred Arts of Haitian Vodou (Los Angeles: UCLA Fowler Museum of Cultural History, 1995)", url: "https://religion.ucla.edu/book/sacred-arts-haitian-vodou" },
    { id: "P6", cite: "Milo Rigaud, La tradition voudoo et le voudoo haïtien (Paris: Niclaus, 1953)" },
    { id: "P7", cite: "Patrick Bellegarde-Smith and Claudine Michel (eds.), Haitian Vodou: Spirit, Myth, and Reality (Bloomington: Indiana University Press, 2006)" },
    { id: "P8", cite: "Laënnec Hurbon, Voodoo: Search for the Spirit (New York: Abrams, 1995); see also Dieu dans le vaudou haïtien (Paris: Payot, 1972)" },
    { id: "P9", cite: "Margarite Fernández Olmos and Lizabeth Paravisini-Gebert, Creole Religions of the Caribbean (New York: NYU Press, 2003; 2nd ed. 2011), chapter on Haitian Vodou" },
    { id: "P10", cite: "Kate Ramsey, The Spirits and the Law: Vodou and Power in Haiti (Chicago: University of Chicago Press, 2011)" },
    { id: "P11", cite: "Joan Dayan, Haiti, History, and the Gods (Berkeley: University of California Press, 1995)" },
    { id: "P12", cite: "Robert Farris Thompson, Flash of the Spirit: African and Afro-American Art and Philosophy (New York: Random House, 1983)" },
    { id: "P13", cite: "M. L. E. Moreau de Saint-Méry, Description topographique, physique, civile, politique et historique de la partie française de l'isle Saint-Domingue (Philadelphia, 1797-1798), vol. 1, pp. 46-51; English translation in David Geggus (ed.), The Haitian Revolution: A Documentary History (Indianapolis: Hackett, 2014), pp. 20-22, as excerpted by the Religion and Slavery project", url: "https://religionandslavery.org/ps%3A-saint-mery-on-vodou" },
    { id: "P14", cite: "Benjamin Hebblethwaite (University of Florida), 'Historical linguistic approaches to Haitian Creole Vodou names and songs: the founders' contributions to Asogwe Vodou', chapter manuscript, n.d. (University of Florida Digital Collections, file 'Spirit Migration')", url: "https://ufdcimages.uflib.ufl.edu/AA/00/02/55/96/00001/Hebblethwaite_Spirit_Migration.pdf" },
    { id: "P15", cite: "Deborah Jenson, 'Jean-Jacques Dessalines and the African Character of the Haitian Revolution', William and Mary Quarterly 69, no. 3 (2012): 615-638, esp. pp. 616, 618, 634-636 (citing Dayan 1995, p. 24; E. C. Paul; L. Mars; M. Rigaud)", url: "https://dukespace.lib.duke.edu/server/api/core/bitstreams/51c327a5-3ab3-41b8-b794-8f5806851c47/content" },
    { id: "P16", cite: "Encyclopaedia Britannica, 'Vodou'", url: "https://www.britannica.com/topic/Vodou" },
    { id: "P17", cite: "Encyclopaedia Britannica, 'gwobonanj'", url: "https://www.britannica.com/topic/gwobonanj" },
    { id: "P18", cite: "'Death, Dying, and the Soul in Haitian Vodou', in World Religions (open textbook, University of Nevada, Reno Pressbooks, CC BY), citing Deren 1953 pp. 17-18, 46; Métraux pp. 243-251, 255, 263-264; Desmangles 1992 p. 77; Brown 1991 p. 376", url: "https://unr.pressbooks.pub/worldreligions/chapter/death-dying-and-the-soul-in-haitian-vodou/" },
    { id: "P19", cite: "'What is Vodou?', in World Religions (open textbook, University of Nevada, Reno Pressbooks, CC BY), citing Hurbon pp. 67-68; Brown pp. 5-6, 100-101; Ira Lowenthal, Journal of Anthropological Research 34, no. 3 (1978), p. 393; Herskovits pp. 635-637", url: "https://unr.pressbooks.pub/worldreligions/chapter/what-is-vodou/" },
    { id: "P20", cite: "Melville J. Herskovits, 'African Gods and Catholic Saints in New World Negro Belief', American Anthropologist 39, no. 4 (1937): 635-643; p. 637 on chromolithographs, as cited in P19" },
    { id: "P21", cite: "Canadian Museum of History, Vodou exhibition, 'Glossary'", url: "https://www.historymuseum.ca/vodou/wp-content/themes/vodou/images/Vodou_glossary.pdf" },
    { id: "P22", cite: "Canadian Museum of History, Vodou exhibition, 'Vodou dolls'", url: "https://historymuseum.ca/vodou/vodou-dolls" },
    { id: "P23", cite: "Natalie Armitage, 'European and African Figural Ritual Magic: The Beginnings of the Voodoo Doll Myth', in Ceri Houlbrook and Natalie Armitage (eds.), The Materiality of Magic (Oxford: Oxbow, 2015), pp. 85-101", url: "https://www.jstor.org/stable/j.ctt19dzdsw" },
    { id: "P24", cite: "Verna Gillis, liner notes to Vodun: Rada Rite for Erzulie (recorded at Mariani, Haiti), Ethnic Folkways FE 4491 (New York: Folkways Records, 1975)", url: "https://folkways-media.si.edu/docs/folkways/artwork/FW04491.pdf" },
    { id: "P25", cite: "Ama Mazama, 'Vèvè', Encyclopaedia Britannica", url: "https://www.britannica.com/topic/veve" },
    { id: "P26", cite: "Mariah A-K Bender, Tracing the Vèvè, Healing the Nation: Exploring Bakongo Cosmologies in Haitian Vodou (MA thesis, University of Chicago, 2021)", url: "https://knowledge.uchicago.edu/record/3865/files/TracingTheVe%CC%80ve%CC%80HealingTheNation.pdf" },
    { id: "P27", cite: "Kyrah Malika Daniels and the Editors of Encyclopaedia Britannica, 'Bawon Samdi', Encyclopaedia Britannica", url: "https://www.britannica.com/topic/Bawon-Samdi" },
    { id: "P28", cite: "Associated Press, 'Haitian revelers honor the dead in Vodou festival', Religion News Service, 2 November 2021", url: "https://religionnews.com/2021/11/02/haitian-revelers-honor-the-dead-in-vodou-festival/" },
    { id: "P29", cite: "Associated Press, 'AP PHOTOS: Voodoo festival transforms Haitian village' (Plaine-du-Nord), 29 July 2016", url: "https://www.foxnews.com/world/ap-photos-voodoo-festival-transforms-haitian-village" },
    { id: "P30", cite: "Wikipedia, 'Saut-d'Eau' (summarising Michel Laguerre, Social Compass 33, no. 1 (1986): 5-21, and other sources)", url: "https://en.wikipedia.org/wiki/Saut-d%27Eau" },
    { id: "P31", cite: "Bertin M. Louis Jr., 'Haiti's pact with the devil? (Some Haitians believe this too)', The Immanent Frame (SSRC), 18 February 2010", url: "https://tif.ssrc.org/2010/02/18/haitis-pact-with-the-devil-some-haitians-believe-this-too" },
    { id: "P32", cite: "NPR, 'Pat Robertson blames Haitian devil pact for earthquake', The Two-Way, 13 January 2010", url: "https://www.npr.org/sections/thetwo-way/2010/01/pat_robertson_blames_haitian_d.html" },
    { id: "P33", cite: "Roland Littlewood, 'The plight of the living dead', Times Higher Education, 28 November 1997", url: "https://www.timeshighereducation.com/features/the-plight-of-the-living-dead/104813.article" },
    { id: "P34", cite: "Hans-W. Ackermann and Jeanine Gauthier, 'The Ways and Nature of the Zombi', Journal of American Folklore 104, no. 414 (1991): 466-494" },
    { id: "P35", cite: "Wade Davis, The Serpent and the Rainbow (New York: Simon & Schuster, 1985); Passage of Darkness: The Ethnobiology of the Haitian Zombie (Chapel Hill: UNC Press, 1988)" },
    { id: "P36", cite: "Anne Guha (guest post, with Nicolas Boring), 'Does the Haitian Criminal Code Outlaw Making Zombies?', In Custodia Legis, Law Librarians of Congress blog, Library of Congress, 31 October 2014 (on Art. 246, citing Les Codes Haïtiens Annotés, 1883, p. 101, and Ramsey 2011)", url: "https://blogs.loc.gov/law/2014/10/does-the-haitian-criminal-code-outlaw-making-zombies/" },
    { id: "P37", cite: "Yelaine Rodriguez, 'Reading against the Grain of the Black Madonna: Black Motherhood, Race and Religion', chapter 21 in an edited volume (Cambridge: Open Book Publishers, 2022), doi:10.11647/OBP.0296.21, citing L. Kolankiewicz and O. Kaczmarek (2012)", url: "https://books.openbookpublishers.com/10.11647/obp.0296/ch21.xhtml" },
    { id: "P38", cite: "Dorota Sosnowska, 'Haiti and Speculative History', Widok. Theories and Practices of Visual Culture 25 (2019)", url: "https://www.pismowidok.org/en/archive/2019/25-present-history/haiti-and-speculative-history" },
    { id: "P39", cite: "Wikipedia, 'Ezili Dantor' (citing Brown, Mama Lola, 2001 ed., pp. 225-248; Krista White, 'Espousing Ezili', Journal of Haitian Studies 5/6 (1999-2000); Jana Evans Braziel, Callaloo 39, no. 2 (2016): 419-437; Elizabeth Abbott, Haiti: A Shattered Nation (2011); the Polish-soldier origin is presented there as a hypothesis)", url: "https://en.wikipedia.org/wiki/Ezili_Dantor" },
    { id: "P40", cite: "Joseph Sony Jean, 'Exploring Archaeological Sites and the Transformative Power of Local Practices of Heritage in the Caribbean: A Haitian Case', International Journal of Historical Archaeology 28, no. 2 (2024): 500-524 (citing Beauvoir-Dominique 2009, p. 85)", url: "https://link.springer.com/10.1007/s10761-023-00719-1" },
    { id: "P41", cite: "Gerdes Fleurant, 'Vodou' (adapted from his introduction to Phyllis Galembo, Vodou: Visions and Voices of Haiti, Ten Speed Press, 1998), and unsigned 'Music' section quoting Eddy Lubin, Smithsonian Folklife Festival program book (Haiti, 2004)", url: "https://folklife-media.si.edu/docs/festival/program-book-articles/FESTBK2004_04.pdf" },
    { id: "P42", cite: "Haitian Art Society, 'Meet the Papa Zakas' (2020), quoting R. F. Thompson in Cosentino 1995 and André Pierre", url: "https://haitianartsociety.org/blog/meet-the-papa-zakas" },
    { id: "P43", cite: "HaitiLibre, 'The supreme leader of voodoo, King Daagbo Hounon Houna II, visiting Haiti', 18 April 2017", url: "https://www.haitilibre.com/en/news-20691-haiti-flash-the-supreme-leader-of-voodoo-king-daagbo-hounon-houna-ii-visiting-haiti.html" },
    { id: "P44", cite: "Duke University, Law and Housing in Haiti project, 'Religious life in the lakou' (citing Dubois 2012)", url: "https://sites.duke.edu/lawandhousinginhaiti/?p=58" },
    { id: "P45", cite: "Isabel De León Olivares, 'Divine Horsemen de Maya Deren: una visión avant-garde del vudú haitiano', Memorias 31 (2017): 96-119, p. 117", url: "https://www.redalyc.org/pdf/855/85550591006.pdf" },
    { id: "P46", cite: "Elizabeth McAlister, Rara! Vodou, Power, and Performance in Haiti and Its Diaspora (Berkeley: University of California Press, 2002)" },
    { id: "P47", cite: "Jean Price-Mars, Ainsi parla l'oncle (Port-au-Prince, 1928)" },
    { id: "P48", cite: "Wikipedia, 'Voodoo doll' and 'Louisiana Voodoo' (summarising Armitage 2015, pp. 85-86, 98-99; Long 2002, p. 95; Craige 1933)", url: "https://en.wikipedia.org/wiki/Louisiana_Voodoo" },
    { id: "P49", cite: "Patrick Richard Wilkinson, Cave Vodou in Haiti: The Use of Caves as Sacred Space in Modern Haitian Ritual (PhD diss., University of California, Merced, 2019), p. 24", url: "https://www.escholarship.org/content/qt7wk702sf/qt7wk702sf.pdf" },
    { id: "P51", cite: "Duke University, Sacred Art of the African Diaspora collection, 'Haitian sacred rattle (asson) with snake bones'", url: "https://sacredart.caaar.duke.edu/artifacts/haitian-sacred-rattle-asson-with-snake-bones/" },
    { id: "P52", cite: "Petrouchka Moïse, 'The Silence of Sanctuary: How the Museum Served as a Safe Space for Haitian Vodou Art', post (Museum of Modern Art), 4 February 2026", url: "https://post.moma.org/?p=14987" },
    { id: "P53", cite: "John K. Thornton, '\"I Am the Subject of the King of Congo\": African Political Ideology and the Haitian Revolution', Journal of World History 4, no. 2 (1993): 181-214" },
    { id: "P54", cite: "Birmingham Museum of Art, 'Vodou flag or banner (Erzilie Danthor)'", url: "https://www.artsbma.org/collection/vodou-flag-or-banner-erzilie-danthor/" },
    { id: "P55", cite: "Roland Littlewood and Chavannes Douyon, 'Clinical findings in three cases of zombification', The Lancet 350 (1997), doi:10.1016/S0140-6736(97)04449-8" },
    { id: "P56", cite: "Kyrah Malika Daniels, 'Agwe', in Molefi Kete Asante and Ama Mazama (eds.), Encyclopedia of African Religion (Thousand Oaks: SAGE, 2009)", url: "https://sk.sagepub.com/ency/edvol/embed/africanreligion/chpt/agwe" },
    { id: "P57", cite: "Wikipedia, 'Papa Legba' (citing Brian Morris, Religion and Anthropology: A Critical Introduction, Cambridge University Press, p. 196, for Saint Lazarus and Saint Anthony)", url: "https://en.wikipedia.org/wiki/Papa_Legba" },
    { id: "P58", cite: "Wikipedia, 'Agwé' (citing Charles Russell Coulter and Patricia Turner, Encyclopedia of Ancient Deities, Routledge, 2013, p. 27)", url: "https://en.wikipedia.org/wiki/Agw%C3%A9" }
  ]
};
