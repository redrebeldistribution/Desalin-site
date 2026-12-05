DATA.topic_monde = {
  title: "Haití en el mundo",
  sub: "Lo que Haití hizo primero, las organizaciones y tratados de los que forma parte, y su diáspora (verificado en diciembre de 2026)",
  sections: [
    { id: "firsts", name: "Primicias y actos pioneros", intro: `<p>Haití entró en la escena mundial en 1804 como un Estado nacido de la rebelión victoriosa de personas esclavizadas. Desde entonces actuó más allá de sus fronteras: acogió a quienes huían de la esclavitud, ayudó a Simón Bolívar, alentó la revolución griega y luego ocupó un lugar en la Sociedad de Naciones y en las Naciones Unidas. Esta sección reúne esos hechos. Cada afirmación está formulada con cuidado: «primero» solo se usa cuando las fuentes lo respaldan, y cuando los historiadores debaten un punto (por ejemplo, quién combatió en Savannah en 1779), el texto lo indica.</p>` },
    { id: "orgs", name: "Organizaciones internacionales", intro: `<p>Haití es miembro de la mayoría de los grandes organismos mundiales y regionales: las Naciones Unidas y sus agencias, la Organización de los Estados Americanos, la CARICOM, la Francofonía, la Organización de Estados de África, el Caribe y el Pacífico, la OMC, el FMI, el Banco Mundial y el Banco Interamericano de Desarrollo. Estas membresías le dan voz y voto, acceso a financiamiento para el desarrollo y asistencia técnica, y un foro para su diáspora y su región. Los años indicados son los de ingreso, verificados en lo posible en los registros de las propias organizaciones.</p>` },
    { id: "treaties", name: "Tratados y convenciones", intro: `<p>Un Estado solo queda obligado por un tratado una vez que lo ha <b>ratificado</b> o se ha <b>adherido</b> a él; la <b>firma</b> por sí sola solo lo compromete a no frustrar su objeto. Para cada instrumento, el texto indica la situación de Haití, con fechas tomadas principalmente de la Colección de Tratados de las Naciones Unidas y de los registros de la OEA (situación verificada en diciembre de 2026). Ser parte implica también enviar informes periódicos a los comités que supervisan cada convención, obligación que Haití ha cumplido de manera desigual.</p>` },
    { id: "diaspora", name: "La diáspora", intro: `<p>Los haitianos en el exterior forman una de las mayores diásporas del Caribe, con grandes comunidades en Estados Unidos, Canadá (sobre todo Quebec), República Dominicana, Francia y sus departamentos del Caribe, Chile, Brasil y las Bahamas. La diáspora sostiene a las familias con remesas, funda escuelas, iglesias, medios y empresas, y lleva la cultura haitiana al mundo. Las cifras siempre se dan con su fuente y año, porque varían mucho según cuenten solo a las personas nacidas en Haití o también a sus descendientes.</p>` }
  ],
  items: [
    {
      id: "revolution_1804", section: "firsts",
      title: "Una nación fundada por personas que se liberaron a sí mismas", sub: "Primer Estado independiente de América Latina y el Caribe", year: "1804",
      body: `<p>El 1 de enero de 1804, en Gonaïves, Jean-Jacques Dessalines proclamó la independencia de <b>Haití</b>, la antigua colonia francesa de Saint-Domingue. Fue el desenlace de la revolución iniciada en agosto de 1791, dirigida sucesivamente por figuras como Toussaint Louverture y Dessalines, y de la derrota de la expedición de Napoleón en 1803.</p><p>Los historiadores describen comúnmente a Haití como la <b>primera nación fundada por personas antes esclavizadas tras una revolución victoriosa</b>. Fue también el <b>primer Estado independiente de América Latina y el Caribe</b> y el <b>segundo de las Américas</b>, después de Estados Unidos (1776). Las guerras de independencia de Hispanoamérica llegaron después, y varias recibieron ayuda haitiana.</p><p>El nuevo Estado pagó un alto precio: Francia solo lo reconoció en 1825, a cambio de una indemnización, y Estados Unidos esperó hasta 1862. Aun así, su existencia demostró que la esclavitud y el dominio colonial podían ser derrocados por quienes los sufrían.</p>`,
      facts: ["Independencia proclamada en Gonaïves el 1 de enero de 1804", "Segundo país independiente de las Américas después de Estados Unidos", "Reconocimiento francés solo en 1825, ligado a una indemnización"],
      people: ["dessalines", "toussaint"], links: []
    },
    {
      id: "constitution_1805", section: "firsts",
      title: "«La esclavitud queda abolida para siempre»", sub: "La Constitución de 1805", year: "1805",
      body: `<p>La Constitución imperial del 20 de mayo de 1805, sancionada por Dessalines, dice en su artículo 2: <b>«La esclavitud queda abolida para siempre.»</b> El artículo 14 añade que todos los haitianos serían conocidos solo con el nombre genérico de «negros», borrando las distinciones de color dentro de la nación.</p><p>Las palabras importan. La constitución de 1801 de Toussaint Louverture para Saint-Domingue, todavía formalmente colonia francesa, ya declaraba abolida la esclavitud para siempre, y la Francia revolucionaria la había abolido en 1794 antes de que Napoleón la restableciera en 1802. La constitución de Vermont de 1777 prohibía en parte la esclavitud de adultos. Lo que hace único el caso haitiano es que la prohibición figura en la <b>constitución fundacional de un Estado independiente creado por los propios antiguos esclavizados</b>, y nunca fue revertida. Es, por tanto, una de las primeras aboliciones constitucionales permanentes del mundo, y la primera en un Estado independiente de América Latina y el Caribe.</p>`,
      facts: ["Artículo 2 de la Constitución de 1805: esclavitud abolida para siempre", "La constitución de Toussaint de 1801 ya tenía una cláusula de abolición", "La prohibición figura desde entonces en todas las constituciones haitianas"],
      people: ["dessalines", "toussaint"],
      links: [ { label: "Constitución de 1805 (traducción al inglés, Columbia College)", url: "https://www.college.columbia.edu/sites/default/files/1805%20Haitian%20Constitution.pdf" } ]
    },
    {
      id: "refuge_1816", section: "firsts",
      title: "Un refugio para quienes huían de la esclavitud", sub: "El artículo 44 de la Constitución de 1816", year: "1816",
      body: `<p>Bajo el presidente Alexandre Pétion, la Constitución de 1816 incluyó un <b>artículo 44</b> que reconocía como haitianos a «todos los africanos e indios, y los descendientes de su sangre, nacidos en las colonias o en países extranjeros» que vinieran a residir en Haití, con plenos derechos de ciudadanía tras un año de residencia. En la práctica, una persona esclavizada que llegaba a suelo haitiano quedaba libre.</p><p>La norma se puso a prueba ya en enero de 1817, cuando siete jamaicanos esclavizados tomaron su barco y navegaron al sur de Haití. Bajo el presidente Jean-Pierre Boyer, Haití fue más lejos: en la década de 1820 invitó a afroestadounidenses libres a establecerse, ofreciendo el pasaje y tierras; varios miles llegaron desde 1824, aunque muchos regresaron después a Estados Unidos.</p><p>En un mundo en el que la esclavitud seguía siendo legal en casi toda América, Haití ofrecía un lugar excepcional donde la ley garantizaba la libertad al llegar.</p>`,
      facts: ["Artículo 44 de la Constitución de 1816", "Primer caso: siete jamaicanos en enero de 1817", "Inmigración de afroestadounidenses libres alentada desde 1824"],
      people: ["petion", "boyer"],
      links: [ { label: "Migration Policy Institute: Haití, de tierra prometida a país de emigración", url: "https://www.migrationpolicy.org/article/haiti-painful-evolution-promised-land-migrant-sending-nation" } ]
    },
    {
      id: "bolivar", section: "firsts",
      title: "La ayuda a Simón Bolívar", sub: "Los Cayos y Jacmel, 1815-1816", year: "1815-1816",
      body: `<p>Expulsado del continente por las fuerzas españolas, <b>Simón Bolívar</b> llegó a Haití vía Jamaica a fines de diciembre de 1815. El presidente <b>Alexandre Pétion</b> aceptó proporcionarle armas, municiones, barcos, una imprenta y voluntarios.</p><p>Pétion pidió una sola cosa a cambio: que Bolívar aboliera la esclavitud en los territorios que liberara. Bolívar aceptó y, de regreso al continente, proclamó la libertad de los esclavizados. La primera expedición partió de Los Cayos en 1816 y fracasó; Bolívar volvió a Haití, recibió nueva ayuda y zarpó otra vez desde Jacmel a fines de 1816. A partir de 1817 aseguró las posiciones que llevaron a la independencia de Venezuela y, después, de otros Estados sudamericanos.</p><p>Según se cuenta, Pétion rechazó todo reconocimiento público de esa ayuda para no dar a España o a Francia un pretexto contra Haití. El episodio sigue siendo un gran símbolo de la solidaridad haitiana con las independencias latinoamericanas.</p>`,
      facts: ["Bolívar llegó a Los Cayos a fines de diciembre de 1815", "Condición de Pétion: abolir la esclavitud", "Dos expediciones en 1816: desde Los Cayos y luego desde Jacmel"],
      people: ["petion", "bolivar"],
      links: [ { label: "Florida International University: Pétion y Bolívar", url: "https://islandluminous.fiu.edu/part03-slide03.html" } ]
    },
    {
      id: "greece_1822", section: "firsts",
      title: "Una carta a los revolucionarios griegos", sub: "La carta de Boyer del 15 de enero de 1822", year: "1822",
      body: `<p>En agosto de 1821, el Comité Griego de París, del que formaba parte el erudito Adamantios Korais, escribió al presidente <b>Jean-Pierre Boyer</b> pidiendo ayuda para la guerra de independencia griega contra el Imperio otomano. Boyer respondió el <b>15 de enero de 1822</b>. Explicó que Haití no podía brindar ayuda financiera, pero expresó el entusiasmo del pueblo haitiano por la causa griega y deseó a los griegos victorias dignas de Maratón y Salamina.</p><p>El Ministerio de Asuntos Exteriores de Grecia describe esta carta como <b>«el primer reconocimiento de la Revolución por el líder de un Estado independiente»</b>. Se trata de un reconocimiento moral y político más que de un acto diplomático formal; a veces se afirma que voluntarios haitianos viajaron a Grecia, algo poco documentado. Grecia recuerda con frecuencia este gesto, y la carta fue publicada en Grecia en el siglo XIX.</p>`,
      facts: ["Carta fechada el 15 de enero de 1822", "Dirigida al Comité Griego de París (Korais y otros)", "La cancillería griega la llama el primer reconocimiento de un jefe de Estado independiente"],
      people: ["boyer"],
      links: [ { label: "Ministerio de Asuntos Exteriores de Grecia: Haití", url: "https://200years.mfa.gr/recognitions-first-period-revolution-en/haiti-en/" } ]
    },
    {
      id: "savannah_1779", section: "firsts",
      title: "Los Chasseurs-Volontaires en Savannah", sub: "Hombres de Saint-Domingue en la independencia de Estados Unidos", year: "1779",
      body: `<p>En 1779 Francia, aliada de los revolucionarios estadounidenses, envió una flota al mando del conde d'Estaing para recuperar Savannah, Georgia, de manos británicas. Incluía a los <b>Chasseurs-Volontaires de Saint-Domingue</b>, un regimiento de hombres libres de color reclutado en la colonia; unos 545 participaron en el asedio. Cubrieron la retirada tras el asalto fallido del 9 de octubre de 1779 y ayudaron a evitar una derrota peor.</p><p>La tradición haitiana sostiene que varios futuros dirigentes sirvieron allí, en especial el joven <b>Henri Christophe</b>, luego rey de Haití. La presencia de Christophe se repite mucho, pero no está firmemente documentada; otros nombres citados a veces son aún menos seguros.</p><p>En 2007 se inauguró un monumento a los Chasseurs-Volontaires en Franklin Square, Savannah, en reconocimiento de su papel en la historia de la independencia de Estados Unidos.</p>`,
      facts: ["Unos 545 Chasseurs-Volontaires participaron en el asedio", "Asalto fallido del 9 de octubre de 1779", "Monumento en Franklin Square, Savannah, inaugurado en 2007"],
      people: ["christophe"],
      links: [ { label: "Chasseurs-Volontaires de Saint-Domingue (Wikipedia, en inglés)", url: "https://en.wikipedia.org/wiki/Chasseurs-Volontaires_de_Saint-Domingue" } ]
    },
    {
      id: "league_1920", section: "firsts",
      title: "Miembro original de la Sociedad de Naciones", sub: "Por el Tratado de Versalles", year: "1920",
      body: `<p>Haití declaró la guerra a Alemania en 1918 y, como signatario aliado del <b>Tratado de Versalles</b> (1919), se convirtió en <b>miembro original de la Sociedad de Naciones</b>, la primera organización mundial para la paz. Su membresía data del 30 de junio de 1920, antes de que la primera Asamblea se reuniera en Ginebra en noviembre de 1920.</p><p>Esto ocurrió mientras Haití estaba bajo ocupación militar de Estados Unidos (1915-1934). Aun así, los delegados haitianos usaron la Sociedad de Naciones como tribuna; en la Ginebra de los años veinte, el diplomático Dantès Bellegarde se hizo conocido por denunciar la ocupación y el racismo. Haití se retiró de la Sociedad de Naciones el 16 de febrero de 1942, en plena Segunda Guerra Mundial, cuando la organización se desmoronaba.</p>`,
      facts: ["Miembro desde el 30 de junio de 1920", "Signatario del Tratado de Versalles", "Retiro el 16 de febrero de 1942"],
      people: [],
      links: [ { label: "Estados miembros de la Sociedad de Naciones (Wikipedia, en inglés)", url: "https://en.wikipedia.org/wiki/Member_states_of_the_League_of_Nations" } ]
    },
    {
      id: "un_1945", section: "firsts",
      title: "Miembro fundador de las Naciones Unidas", sub: "Uno de los 51 miembros originales", year: "1945",
      body: `<p>Haití participó en la Conferencia de San Francisco y <b>firmó la Carta de las Naciones Unidas el 26 de junio de 1945</b>. Depositó su ratificación el 27 de septiembre de 1945 y es, por tanto, uno de los <b>51 miembros originales</b> de la ONU, que nació el 24 de octubre de 1945.</p><p>Desde entonces Haití forma parte de la Asamblea General y ha sido elegido para diversos órganos de la ONU. Las Naciones Unidas también han tenido una fuerte presencia en el propio Haití, con misiones de paz y misiones políticas (desde los años noventa hasta la MINUSTAH, 2004-2017, y la oficina política BINUH desde 2019) y mediante sus agencias. En septiembre de 2025 el Consejo de Seguridad autorizó una Fuerza multinacional de Represión de Pandillas para apoyar a la policía haitiana (ver la ficha de las Naciones Unidas en la sección de organizaciones).</p>`,
      facts: ["Firmó la Carta de la ONU el 26 de junio de 1945", "Ratificación depositada el 27 de septiembre de 1945", "Uno de los 51 miembros originales"],
      people: [],
      links: [ { label: "ONU: Estados miembros fundadores", url: "https://research.un.org/en/unmembers/founders" } ]
    },
    {
      id: "palestine_1947", section: "firsts",
      title: "El voto de Haití sobre el plan de partición de 1947", sub: "Resolución 181 (II) de la Asamblea General", year: "1947",
      body: `<p>El <b>29 de noviembre de 1947</b> la Asamblea General de la ONU aprobó la <b>resolución 181 (II)</b>, el plan para dividir la Palestina bajo mandato en un Estado judío y un Estado árabe, con un régimen internacional para Jerusalén. La votación fue de <b>33 a favor, 13 en contra y 10 abstenciones</b>, con un miembro ausente. Se requería una mayoría de dos tercios.</p><p><b>Haití votó a favor.</b> La prensa de la época muestra que la delegación haitiana había anunciado antes un voto en contra, y que el 28 de noviembre el gobierno de Puerto Príncipe le ordenó cambiar de postura. Los motivos de ese cambio, incluidas las presiones de otros Estados que se informaron entonces, son debatidos por los historiadores.</p><p>Como el resultado dependía de pocos votos, el de Haití se cita a menudo en la historia de la resolución. Esta ficha solo registra el hecho; la resolución y sus consecuencias siguen siendo objeto de desacuerdos políticos profundos y persistentes.</p>`,
      facts: ["Resolución 181 (II) aprobada el 29 de noviembre de 1947", "Resultado: 33 a favor, 13 en contra, 10 abstenciones", "Haití votó a favor tras una instrucción del gobierno el 28 de noviembre"],
      people: [],
      links: [ { label: "Biblioteca Digital de la ONU: resolución 181 (II)", url: "https://digitallibrary.un.org/record/671195?ln=en" }, { label: "Archivo de la JTA, 28 de noviembre de 1947", url: "https://www.jta.org/archive/two-thirds-majority-seen-clinched-as-haiti-switches-to-partition-safe-margin-predicted" } ]
    },
    {
      id: "sport_firsts", section: "firsts",
      title: "Hitos deportivos", sub: "De Silvio Cator al Mundial de 2026", year: "1924-2026",
      body: `<p>Haití ganó su primera medalla olímpica en París en <b>1924</b>: bronce en tiro con rifle libre por equipos. En <b>1928</b>, en Ámsterdam, <b>Silvio Cator</b> obtuvo la plata en salto de longitud (7,58 m), y el 9 de septiembre de 1928 en París estableció un <b>récord mundial de 7,93 m</b>, el primer récord mundial de salto de longitud en manos de un haitiano y uno de los primeros de un atleta negro del Caribe. El estadio nacional de Puerto Príncipe lleva su nombre.</p><p>En fútbol, Haití jugó por primera vez el Mundial masculino en <b>1974</b>, en Alemania Occidental. La selección femenina disputó su primer Mundial en <b>2023</b>, en Australia y Nueva Zelanda. En noviembre de 2025 la selección masculina se clasificó para el <b>Mundial de 2026</b>, poniendo fin a 51 años de espera; quedó eliminada en la fase de grupos, tras una derrota 3-0 ante Brasil en Filadelfia el 19 de junio de 2026.</p>`,
      facts: ["1924: bronce olímpico en tiro con rifle por equipos", "1928: Silvio Cator, plata olímpica y récord mundial de salto de longitud (7,93 m)", "Mundial masculino en 1974 y 2026; femenino en 2023"],
      people: [],
      links: [ { label: "Silvio Cator (Wikipedia, en inglés)", url: "https://en.wikipedia.org/wiki/Silvio_Cator" }, { label: "NBC: Brasil elimina a Haití (2026)", url: "https://www.nbcmiami.com/world-cup/brazil-win-eliminates-haiti-from-world-cup/3823579/?noamp=mobile" } ]
    },
    {
      id: "un_system", section: "orgs",
      title: "Las Naciones Unidas y sus agencias", sub: "Miembro desde 1945", year: "1945",
      body: `<p>Como miembro original de la ONU, Haití forma parte de la Asamblea General y de los principales organismos y programas, como la UNESCO, la OMS y su oficina regional, la OPS, la FAO, UNICEF, el PNUD, el Programa Mundial de Alimentos y la Organización Internacional del Trabajo. Estos organismos tienen grandes programas en el país en salud, seguridad alimentaria, educación y respuesta a desastres.</p><p>La ONU también tiene un papel político y de seguridad en Haití. La <b>Oficina Integrada de las Naciones Unidas en Haití (BINUH)</b> asesora al gobierno desde 2019. El <b>30 de septiembre de 2025</b> el Consejo de Seguridad (12 votos a favor, 3 abstenciones) autorizó una <b>Fuerza de Represión de Pandillas</b> multinacional de hasta 5.550 efectivos, que reemplaza a la Misión Multinacional de Apoyo a la Seguridad dirigida por Kenia, por un período inicial de 12 meses, y pidió al Secretario General crear una <b>Oficina de Apoyo de las Naciones Unidas en Haití (UNSOH)</b> para respaldarla. En septiembre de 2026, el Consejo prorrogó su mandato hasta el 31 de marzo de 2027.</p>`,
      facts: ["Miembro original desde 1945", "Oficina política BINUH desde 2019", "Fuerza de Represión de Pandillas autorizada el 30 de septiembre de 2025"],
      people: [],
      links: [ { label: "Noticias ONU, 30 de septiembre de 2025 (en inglés)", url: "https://news.un.org/en/story/2025/09/1166006" } ]
    },
    {
      id: "oas", section: "orgs",
      title: "Organización de los Estados Americanos (OEA)", sub: "Miembro fundador", year: "1948",
      body: `<p>Haití es uno de los <b>21 Estados fundadores</b> de la Organización de los Estados Americanos, cuya Carta se adoptó en Bogotá en 1948; los registros de la OEA indican la ratificación haitiana de la Carta en 1951. Antes, Haití había participado en las conferencias panamericanas que prepararon la organización.</p><p>A través de la OEA, Haití participa en el sistema interamericano: la Comisión Interamericana de Derechos Humanos, la Corte Interamericana (ver la sección de tratados), las misiones de observación electoral y organismos especializados como la OPS y el Instituto Interamericano de Cooperación para la Agricultura. La OEA ha observado muchas elecciones haitianas y ha mediado en varias crisis políticas. El francés y el inglés son idiomas oficiales de la OEA, junto con el español y el portugués.</p>`,
      facts: ["Estado fundador en 1948 (Carta de Bogotá)", "Ratificación de la Carta registrada en 1951", "El francés es idioma oficial de la OEA"],
      people: [],
      links: [ { label: "OEA: tratados firmados y ratificados por Haití", url: "https://www.oas.org/DIL/treaties_signatories_ratifications_member_states_haiti.htm" } ]
    },
    {
      id: "caricom", section: "orgs",
      title: "CARICOM", sub: "Miembro pleno desde 2002", year: "2002",
      body: `<p>La Comunidad del Caribe (CARICOM) anunció en julio de 1997 que Haití sería su decimoquinto miembro. Después de que el Parlamento haitiano ratificara el Tratado Revisado de Chaguaramas en mayo de 2002, Haití depositó su instrumento de adhesión y se convirtió en <b>miembro pleno en julio de 2002</b>. La ficha de país de la CARICOM indica el 1 de julio de 2002 como fecha de ingreso.</p><p>Haití es, con mucho, el miembro más poblado de la CARICOM, y el único cuyas lenguas principales son el criollo haitiano y el francés. La membresía le da voz en las cumbres caribeñas y un lugar en las instituciones regionales, aunque Haití aún no aplica plenamente las reglas del Mercado y Economía Únicos. La CARICOM ha tenido un papel diplomático activo en las crisis haitianas recientes, incluidas las conversaciones que llevaron a los arreglos de transición de 2024.</p>`,
      facts: ["Ingreso anunciado en 1997", "Miembro pleno en julio de 2002", "El Estado más poblado de la CARICOM"],
      people: [],
      links: [ { label: "CARICOM: ficha de país de Haití", url: "https://caricom.org/country_profiles/haiti/" } ]
    },
    {
      id: "francophonie", section: "orgs",
      title: "Organización Internacional de la Francofonía", sub: "Miembro desde 1970", year: "1970",
      body: `<p>Haití es miembro de la Francofonía desde <b>1970</b>, cuando se creó en Niamey la Agencia de Cooperación Cultural y Técnica, antecesora de la actual Organización Internacional de la Francofonía (OIF). Es uno de los pocos Estados independientes de las Américas con el francés como idioma oficial, junto con el criollo haitiano, cooficial desde la Constitución de 1987.</p><p>La membresía aporta cooperación en educación, cultura, medios en francés, elecciones y Estado de derecho, y permite a escritores y artistas haitianos circular por el mundo francófono. Figuras haitianas han ocupado altos cargos en la Francofonía: Michaëlle Jean, nacida en Puerto Príncipe y ex gobernadora general de Canadá, fue secretaria general de la OIF de 2015 a 2018. Haití participa también en las cumbres de la Francofonía, que reúnen a jefes de Estado y de gobierno aproximadamente cada dos años.</p>`,
      facts: ["Miembro desde 1970", "El francés y el criollo son idiomas oficiales", "Michaëlle Jean, nacida en Haití, dirigió la OIF de 2015 a 2018"],
      people: [], links: []
    },
    {
      id: "oacps", section: "orgs",
      title: "Organización de Estados de África, el Caribe y el Pacífico", sub: "Ingreso con Lomé IV", year: "1989",
      body: `<p>El Grupo ACP fue creado por el Acuerdo de Georgetown de 1975 para negociar con la Comunidad Europea. En diciembre de 1989, al concluirse la cuarta Convención de Lomé, se aceptaron las solicitudes de ingreso de <b>Haití y República Dominicana</b>. Haití pertenece al grupo desde entonces.</p><p>Con el Acuerdo de Georgetown revisado de 2019, el grupo pasó a ser la <b>Organización de Estados de África, el Caribe y el Pacífico (OEACP)</b>. Su asociación con la Unión Europea, regida durante mucho tiempo por el Acuerdo de Cotonú, se organiza ahora mediante el nuevo <b>Acuerdo de Samoa</b>. Para Haití, este marco ha significado financiamiento europeo, preferencias comerciales y un vínculo político con África y el Pacífico, además de sus lazos caribeños a través del CARIFORUM.</p>`,
      facts: ["Ingreso aceptado en diciembre de 1989 (Lomé IV)", "Grupo renombrado OEACP después de 2019", "Relaciones con la UE ahora bajo el Acuerdo de Samoa"],
      people: [],
      links: [ { label: "Parlamento británico, Hansard, 20 de diciembre de 1989", url: "https://api.parliament.uk/historic-hansard/written-answers/1989/dec/20/fourth-lome-convention" }, { label: "OEACP: quiénes somos", url: "https://oacps.org/about-us/" } ]
    },
    {
      id: "wto", section: "orgs",
      title: "Organización Mundial del Comercio", sub: "Miembro desde 1996", year: "1996",
      body: `<p>Haití es parte contratante del Acuerdo General sobre Aranceles Aduaneros y Comercio (GATT) desde el <b>1 de enero de 1950</b> y miembro de la <b>Organización Mundial del Comercio desde el 30 de enero de 1996</b>, un año después de la creación de la OMC.</p><p>Como país menos adelantado según la clasificación de la ONU, Haití recibe un trato especial y diferenciado: plazos de transición más largos y asistencia técnica. En el comercio con Estados Unidos, leyes específicas (los programas HOPE y HELP) han dado a las prendas haitianas acceso libre de aranceles, y esas preferencias han sido centrales para la industria textil del país; su renovación se ha debatido varias veces en el Congreso estadounidense. Los aranceles haitianos están entre los más bajos de la región, resultado de una liberalización de los años ochenta y noventa todavía discutida, sobre todo en el caso del arroz.</p>`,
      facts: ["Parte contratante del GATT desde 1950", "Miembro de la OMC desde el 30 de enero de 1996", "Clasificado como país menos adelantado"],
      people: [],
      links: [ { label: "OMC: información sobre Haití", url: "https://www.wto.org/english/theWto_e/countries_e/haiti_e.htm" } ]
    },
    {
      id: "finance", section: "orgs",
      title: "FMI, Banco Mundial y Banco Interamericano de Desarrollo", sub: "Financiamiento para el desarrollo", year: "1953 / 1959",
      body: `<p>Haití ingresó al <b>Fondo Monetario Internacional el 8 de septiembre de 1953</b>; su cuota es de 163,8 millones de DEG. También es miembro del <b>Grupo Banco Mundial</b>, que en las últimas décadas ha apoyado a Haití sobre todo con donaciones de la Asociación Internacional de Fomento. En 2009 Haití alcanzó el punto de culminación de la iniciativa HIPC de alivio de la deuda, y tras el terremoto de 2010 sus deudas restantes con estos prestamistas fueron canceladas en gran parte.</p><p>Haití es además <b>miembro original del Banco Interamericano de Desarrollo</b>, cuyo convenio constitutivo se firmó en Washington el 8 de abril de 1959; Haití figura entre los suscriptores originales. El BID es una de las mayores fuentes de donaciones para infraestructura, agua, educación y energía. En 2026 el FMI seguía acompañando la economía haitiana mediante un programa supervisado por el personal técnico, no mediante un acuerdo de préstamo.</p>`,
      facts: ["Miembro del FMI desde el 8 de septiembre de 1953", "Miembro original del BID (1959)", "Grandes cancelaciones de deuda tras 2009-2010"],
      people: [],
      links: [ { label: "FMI: Haití", url: "https://www.imf.org/en/Countries/HTI" }, { label: "OEA: convenio constitutivo del BID", url: "https://www.oas.org/dil/treaties_C-15_Agreement_Establishing_the_Inter-American_Development_Bank.htm" } ]
    },
    {
      id: "acs_celac", section: "orgs",
      title: "Asociación de Estados del Caribe y CELAC", sub: "Foros regionales", year: "1994 / 2011",
      body: `<p>La <b>Asociación de Estados del Caribe (AEC)</b> fue fundada mediante un convenio firmado en Cartagena, Colombia, el 24 de julio de 1994, para reunir a todos los países ribereños del mar Caribe, sin importar su idioma. Haití es Estado miembro. La AEC trabaja en reducción del riesgo de desastres, turismo sostenible, transporte y protección del mar Caribe.</p><p>Haití forma parte también de la <b>Comunidad de Estados Latinoamericanos y Caribeños (CELAC)</b>, creada en Caracas en diciembre de 2011 como foro de los 33 Estados de la región sin Estados Unidos ni Canadá. La CELAC celebra cumbres y un diálogo con la Unión Europea. Junto con la CARICOM y la OEA, estos foros ofrecen a Haití varias plataformas regionales que se superponen. La secretaría de la AEC tiene su sede en Puerto España, Trinidad y Tobago.</p>`,
      facts: ["AEC fundada en Cartagena el 24 de julio de 1994", "CELAC creada en Caracas en diciembre de 2011", "Haití es Estado miembro de ambas"],
      people: [], links: []
    },
    {
      id: "african_union", section: "orgs",
      title: "Unión Africana", sub: "Observador, no miembro", year: "2012",
      body: `<p>El vínculo histórico de Haití con África es fuerte, y la Unión Africana llama a la diáspora africana su «sexta región». En 2012 Haití obtuvo el <b>estatus de observador</b> en la UA y pidió ser miembro asociado. Esa solicitud nunca fue aprobada.</p><p>En 2016 circularon informaciones de que Haití sería el miembro número 55 de la UA. La UA las desmintió, recordando que según su acta constitutiva <b>solo los Estados africanos pueden ser miembros</b>. Por tanto, Haití no es miembro de la Unión Africana. Sus relaciones con los países africanos continúan de forma bilateral y dentro de la OEACP, y algunos Estados africanos han tenido gestos de solidaridad, como el ofrecimiento de Senegal en 2010 de acoger a haitianos tras el terremoto. En su comunicado del 18 de mayo de 2016, la UA confirmó que Haití conserva su <b>estatus de observador</b> y colabora con la Unión a través de su programa para la diáspora. No se encontró ninguna decisión posterior de la UA que cambiara ese estatus.</p>`,
      facts: ["Estatus de observador obtenido en 2012", "Regla de la UA: solo los Estados africanos pueden ser miembros", "La UA llama a la diáspora su «sexta región»"],
      people: [],
      links: [ { label: "PBS NewsHour, 20 de mayo de 2016", url: "https://www.pbs.org/newshour/world/despite-reports-haiti-not-joining-the-african-union" } , { label: "Comunicado de la Unión Africana, 18 de mayo de 2016", url: "https://au.int/en/node/30342" } ]
    },
    {
      id: "interpol", section: "orgs",
      title: "INTERPOL", sub: "Miembro desde 1957", year: "1957",
      body: `<p>Haití ingresó a la Organización Internacional de Policía Criminal (<b>INTERPOL</b>) el <b>17 de junio de 1957</b>. Su Oficina Central Nacional, ubicada en Puerto Príncipe dentro de la Policía Nacional de Haití, conecta a los investigadores haitianos con las bases de datos de la organización y con las policías de los demás países miembros.</p><p>La cooperación mediante INTERPOL es importante para Haití en la lucha contra el tráfico de armas y drogas, los secuestros, la trata de personas y el lavado de dinero, y para emitir notificaciones sobre personas buscadas. Desde la década de 2010 Haití también trabaja con la Oficina de las Naciones Unidas contra la Droga y el Delito y con socios regionales para controlar el flujo de armas ilegales, muchas de ellas introducidas de contrabando desde el exterior, un problema documentado en informes de la ONU.</p>`,
      facts: ["Miembro desde el 17 de junio de 1957", "Oficina Central Nacional en Puerto Príncipe", "Herramienta clave contra el tráfico de armas y drogas"],
      people: [],
      links: [ { label: "INTERPOL: Haití", url: "https://www.interpol.int/en/Who-we-are/Member-countries/Americas/HAITI" } ]
    },
    {
      id: "petrocaribe", section: "orgs",
      title: "PetroCaribe", sub: "Terminado; deuda saldada en 2024", year: "2006",
      body: `<p><b>PetroCaribe</b> fue un acuerdo energético lanzado por Venezuela en 2005 que permitía a los países del Caribe comprar petróleo difiriendo parte del pago a 25 años con intereses bajos. Haití lo firmó el 14 de mayo de 2006, y el primer cargamento llegó en marzo de 2008. Los fondos ahorrados debían financiar proyectos de desarrollo.</p><p>Las entregas cesaron en gran parte hacia 2018-2019, con el colapso de la producción petrolera venezolana y las sanciones de Estados Unidos. En Haití, las auditorías del Tribunal Superior de Cuentas (Cour supérieure des comptes) sobre el uso de los fondos de PetroCaribe alimentaron el gran movimiento de protesta de 2018-2019 («Kot kòb PetroCaribe a?»). En febrero de 2024 Haití pagó <b>500 millones de dólares</b> a Venezuela; según Reuters, que citaba a Bloomberg, el pago saldó una deuda de unos 2.300 millones de dólares. En enero de 2026, Forbes México, citando datos del Banco Mundial, informó que las obligaciones de Haití con PetroCaribe (unos 2.200 millones de dólares) estaban <b>extinguidas</b>, tras la condonación de los 1.700 millones restantes. A diciembre de 2026 no se había confirmado la reanudación de entregas a Haití.</p>`,
      facts: ["Acuerdo firmado el 14 de mayo de 2006", "Primer cargamento en marzo de 2008", "Inactivo para Haití desde alrededor de 2019", "500 millones de dólares pagados en 2024; deuda declarada saldada"],
      people: [],
      links: [ { label: "HaitiLibre, 24 de febrero de 2024", url: "https://www.haitilibre.com/en/news-41739-haiti-flash-haiti-pays-a-debt-of-usd-$500-to-venezuela-linked-to-the-petrocaribe-program.html" } , { label: "Reuters vía AOL, 23 de febrero de 2024", url: "https://www.aol.com/news/venezuela-receives-500-million-payment-212424095.html" }, { label: "Forbes México, 7 de enero de 2026", url: "https://forbes.com.mx/?p=1365870" } ]
    },
    {
      id: "charter_genocide", section: "treaties",
      title: "Carta de la ONU, Declaración Universal y Convención sobre el Genocidio", sub: "Los fundamentos", year: "1945-1950",
      body: `<p>La <b>Carta de las Naciones Unidas</b> es un tratado vinculante; Haití la firmó el 26 de junio de 1945 y la ratificó el 27 de septiembre de 1945.</p><p>La <b>Declaración Universal de Derechos Humanos</b>, aprobada por la Asamblea General el 10 de diciembre de 1948, no es un tratado y no se ratifica; es un ideal común que luego las convenciones vinculantes convirtieron en derecho. La Constitución haitiana de 1987 se refiere a ella y a las convenciones ratificadas por Haití, que según el artículo 276-2 forman parte de la legislación del país una vez aprobadas y publicadas.</p><p>Al día siguiente de la Declaración, el <b>11 de diciembre de 1948</b>, Haití firmó la <b>Convención para la Prevención y la Sanción del Delito de Genocidio</b>, y la ratificó el <b>14 de octubre de 1950</b>, entre los primeros Estados en hacerlo.</p>`,
      facts: ["Carta de la ONU: firmada el 26 de junio de 1945, ratificada el 27 de septiembre de 1945", "Convención sobre el Genocidio: firmada en 1948, ratificada el 14 de octubre de 1950", "Los tratados ratificados son ley haitiana (Constitución, art. 276-2)"],
      people: [],
      links: [ { label: "Colección de Tratados de la ONU: Convención sobre el Genocidio", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20IV/IV-1.en.pdf" } ]
    },
    {
      id: "covenants", section: "treaties",
      title: "Los dos Pactos Internacionales", sub: "PIDCP (1991) y PIDESC (2013)", year: "1991 / 2013",
      body: `<p>El <b>Pacto Internacional de Derechos Civiles y Políticos (PIDCP)</b> protege derechos como la vida, la prohibición de la tortura, el juicio justo, la libertad de expresión y de asociación y el derecho al voto. Haití se <b>adhirió</b> a él el <b>6 de febrero de 1991</b>, sin firma previa. Rinde informes al Comité de Derechos Humanos de la ONU.</p><p>El <b>Pacto Internacional de Derechos Económicos, Sociales y Culturales (PIDESC)</b> abarca los derechos al trabajo, la seguridad social, la salud, la educación, la alimentación y la vivienda. Haití se sumó mucho después, por <b>adhesión el 8 de octubre de 2013</b>.</p><p>La adhesión tiene el mismo efecto jurídico que la ratificación: Haití es parte plena de ambos pactos. Junto con la Declaración Universal, forman la llamada Carta Internacional de Derechos Humanos.</p>`,
      facts: ["PIDCP: adhesión el 6 de febrero de 1991", "PIDESC: adhesión el 8 de octubre de 2013", "Ambos obligan a Haití"],
      people: [],
      links: [ { label: "Colección de Tratados de la ONU: PIDCP", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20IV/IV-4.en.pdf" }, { label: "Colección de Tratados de la ONU: PIDESC", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20IV/IV-3.en.pdf" } ]
    },
    {
      id: "women_children", section: "treaties",
      title: "Derechos de las mujeres y de la niñez", sub: "CEDAW, CDN y Belém do Pará", year: "1981 / 1995",
      body: `<p>Haití firmó la <b>Convención sobre la Eliminación de Todas las Formas de Discriminación contra la Mujer (CEDAW)</b> el 17 de julio de 1980 y la ratificó el <b>20 de julio de 1981</b>, poco después de su entrada en vigor.</p><p>Firmó la <b>Convención sobre los Derechos del Niño (CDN)</b> el 26 de enero de 1990 y la ratificó el <b>8 de junio de 1995</b>. Más tarde se adhirió al protocolo facultativo sobre la venta de niños (2014), mientras que el protocolo sobre niños en conflictos armados solo fue firmado (2002). Estos compromisos tocan directamente temas como el sistema de los «restavèk», trabajo doméstico infantil, y el reclutamiento de niños por pandillas armadas, ambos documentados por órganos de la ONU.</p><p>En el plano regional, Haití ratificó en 1997 la <b>Convención Interamericana para Prevenir, Sancionar y Erradicar la Violencia contra la Mujer</b> (Convención de Belém do Pará).</p>`,
      facts: ["CEDAW: ratificada el 20 de julio de 1981", "CDN: ratificada el 8 de junio de 1995", "Convención de Belém do Pará: ratificada en 1997"],
      people: [],
      links: [ { label: "Colección de Tratados de la ONU: CEDAW", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20IV/IV-8.en.pdf" }, { label: "Colección de Tratados de la ONU: CDN", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20IV/IV-11.en.pdf" } ]
    },
    {
      id: "torture", section: "treaties",
      title: "Convención contra la Tortura", sub: "Solo firmada", year: "2013",
      body: `<p>Haití <b>firmó</b> la <b>Convención de las Naciones Unidas contra la Tortura y Otros Tratos o Penas Crueles, Inhumanos o Degradantes</b> el <b>16 de agosto de 2013</b>, pero a diciembre de 2026 la Colección de Tratados de la ONU no registra <b>ninguna ratificación</b>. Haití es, por tanto, signatario y no parte: no está sujeto al examen del Comité contra la Tortura.</p><p>Lo mismo ocurre en el plano regional: Haití firmó la <b>Convención Interamericana para Prevenir y Sancionar la Tortura</b> en 1986, pero no la ha ratificado. Hace años que hay proyectos de ratificación ante el Parlamento, y organizaciones haitianas e internacionales de derechos humanos piden con frecuencia su aprobación. Aun así, la prohibición de la tortura obliga a Haití por el PIDCP (artículo 7), del que es parte, y por el derecho internacional consuetudinario.</p>`,
      facts: ["Convención de la ONU contra la Tortura: firmada el 16 de agosto de 2013, no ratificada", "Convención Interamericana contra la tortura: firmada en 1986, no ratificada", "La tortura sigue prohibida para Haití por el PIDCP"],
      people: [],
      links: [ { label: "Colección de Tratados de la ONU: Convención contra la Tortura", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20IV/IV-9.en.pdf" } ]
    },
    {
      id: "american_convention", section: "treaties",
      title: "Convención Americana sobre Derechos Humanos", sub: "Competencia de la Corte Interamericana desde 1998", year: "1977 / 1998",
      body: `<p>Haití se adhirió a la <b>Convención Americana sobre Derechos Humanos</b> (Pacto de San José) en septiembre de 1977 (instrumento fechado el 14 de septiembre y depositado el 27 de septiembre de 1977). La Convención creó la <b>Corte Interamericana de Derechos Humanos</b> en San José, Costa Rica, y da un papel a la Comisión Interamericana de Derechos Humanos en Washington.</p><p>El <b>20 de marzo de 1998</b> Haití aceptó la <b>competencia contenciosa de la Corte Interamericana</b>. Desde entonces pueden llevarse ante la Corte casos relativos a Haití, tras pasar por la Comisión. El más conocido es <i>Yvon Neptune vs. Haití</i> (2008), en el que la Corte constató violaciones relacionadas con la detención de un ex primer ministro. La Comisión también publica con regularidad informes sobre la situación de los derechos humanos en Haití y otorga medidas cautelares a personas en riesgo.</p>`,
      facts: ["Adhesión depositada el 27 de septiembre de 1977", "Competencia de la Corte aceptada el 20 de marzo de 1998", "Caso Yvon Neptune vs. Haití, 2008"],
      people: [],
      links: [ { label: "CIDH: ratificaciones de la Convención Americana", url: "https://oas.org/en/iachr/mandate/Basics/conventionrat.asp" } ]
    },
    {
      id: "corruption", section: "treaties",
      title: "Convenciones contra la corrupción", sub: "CNUCC y Convención Interamericana", year: "2004 / 2009",
      body: `<p>Haití firmó la <b>Convención de las Naciones Unidas contra la Corrupción (CNUCC)</b> el 10 de diciembre de 2003 y la ratificó el <b>14 de septiembre de 2009</b>. La Convención exige medidas de prevención, tipificar el soborno y la malversación, cooperar internacionalmente y recuperar activos robados. Haití participa en su mecanismo de examen entre pares.</p><p>En el plano regional, Haití firmó la <b>Convención Interamericana contra la Corrupción</b> en 1996 y la ratificó en <b>2004</b>.</p><p>Estos compromisos enmarcaron la creación de instituciones haitianas como la Unidad de Lucha contra la Corrupción (ULCC, 2004) y la unidad de inteligencia financiera (UCREF), así como la ley de 2014 sobre la prevención y represión de la corrupción. Se invocan a menudo en los debates sobre la gestión de fondos públicos, incluido PetroCaribe.</p>`,
      facts: ["CNUCC: ratificada el 14 de septiembre de 2009", "Convención Interamericana contra la Corrupción: ratificada en 2004", "ULCC creada en 2004"],
      people: [],
      links: [ { label: "Colección de Tratados de la ONU: CNUCC", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XVIII/XVIII-14.en.pdf" } ]
    },
    {
      id: "environment", section: "treaties",
      title: "Clima, biodiversidad, ozono y mar", sub: "Tratados ambientales", year: "1996-2017",
      body: `<p>Haití firmó la <b>Convención Marco de las Naciones Unidas sobre el Cambio Climático</b> y el <b>Convenio sobre la Diversidad Biológica</b> el 13 de junio de 1992 en la Cumbre de la Tierra de Río, y ratificó ambos el <b>25 de septiembre de 1996</b>. Firmó el <b>Acuerdo de París</b> el 22 de abril de 2016 y lo ratificó el <b>31 de julio de 2017</b>. Como pequeño Estado insular en desarrollo muy expuesto a huracanes, Haití apoya una acción climática fuerte y financiamiento para la adaptación y las pérdidas y daños.</p><p>Haití se adhirió al <b>Protocolo de Montreal</b> relativo a las sustancias que agotan la capa de ozono el <b>29 de marzo de 2000</b>.</p><p>Firmó la <b>Convención de las Naciones Unidas sobre el Derecho del Mar (CONVEMAR)</b> el 10 de diciembre de 1982 y la ratificó el <b>31 de julio de 1996</b>; este texto enmarca su mar territorial y su zona económica exclusiva, incluidas las fronteras marítimas con sus vecinos.</p>`,
      facts: ["CMNUCC y CDB: ratificados el 25 de septiembre de 1996", "Acuerdo de París: ratificado el 31 de julio de 2017", "Protocolo de Montreal: adhesión el 29 de marzo de 2000", "CONVEMAR: ratificada el 31 de julio de 1996"],
      people: [],
      links: [ { label: "Colección de Tratados de la ONU: Acuerdo de París", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXVII/XXVII-7-d.en.pdf" }, { label: "Colección de Tratados de la ONU: CMNUCC", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXVII/XXVII-7.en.pdf" }, { label: "Colección de Tratados de la ONU: CDB", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXVII/XXVII-8.en.pdf" }, { label: "Colección de Tratados de la ONU: Protocolo de Montreal", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXVII/XXVII-2-a.en.pdf" }, { label: "Colección de Tratados de la ONU: CONVEMAR", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXI/XXI-6.en.pdf" } ]
    },
    {
      id: "humanitarian_arms", section: "treaties",
      title: "Convenios de Ginebra, refugiados y control de armas", sub: "Derecho humanitario y desarme", year: "1957-2006",
      body: `<p>Haití ratificó en <b>1957</b> los cuatro <b>Convenios de Ginebra</b> de 1949, que protegen a los heridos, los prisioneros de guerra y los civiles en los conflictos armados, y se sumó en <b>2006</b> a sus dos <b>Protocolos Adicionales</b> de 1977. Se adhirió en 1984 a la <b>Convención sobre el Estatuto de los Refugiados</b> de 1951 y a su Protocolo de 1967, y en 2018 a las dos convenciones sobre apatridia.</p><p>En materia de desarme, Haití ratificó el <b>Tratado de Tlatelolco</b>, que hace de América Latina y el Caribe una zona libre de armas nucleares, el <b>23 de mayo de 1969</b>, y el <b>Tratado de No Proliferación de las Armas Nucleares (TNP)</b> el <b>2 de junio de 1970</b>. Se sumó en 2006 a la <b>Convención sobre las Armas Químicas</b> y a la <b>Convención de Ottawa</b> que prohíbe las minas antipersonal. Firmó la Convención sobre las Armas Biológicas en 1972 y la Convención sobre Municiones en Racimo en 2009, pero los registros disponibles no muestran ratificación de ninguna de las dos.</p>`,
      facts: ["Convenios de Ginebra: 1957; Protocolos Adicionales: 2006", "Tlatelolco: 23 de mayo de 1969; TNP: 2 de junio de 1970", "Convención sobre Refugiados y Protocolo: 1984"],
      people: [],
      links: [ { label: "Guía de derecho humanitario: convenciones ratificadas por Haití", url: "https://guide-humanitarian-law.org/content/conventions/by-country/78-haiti/" }, { label: "Comité 1540 de la ONU: matriz de Haití", url: "https://www.un.org/en/sc/1540/documents/Haiti%20revised%20matrix.pdf" } ]
    },
    {
      id: "rome_statute", section: "treaties",
      title: "Estatuto de Roma de la Corte Penal Internacional", sub: "Firmado, no ratificado", year: "1999",
      body: `<p>Haití <b>firmó</b> el Estatuto de Roma, el tratado que creó la <b>Corte Penal Internacional (CPI)</b>, el <b>26 de febrero de 1999</b>. A diciembre de 2026 la Colección de Tratados de la ONU no registra <b>ninguna ratificación</b>, de modo que Haití no es Estado Parte de la CPI.</p><p>En la práctica, esto significa que la CPI no puede investigar por iniciativa propia crímenes cometidos en Haití a menos que Haití ratifique el Estatuto, acepte la competencia de la Corte mediante una declaración especial o el Consejo de Seguridad de la ONU le remita la situación. Organizaciones de derechos humanos han pedido la ratificación, en particular ante las masacres y la violencia sexual cometidas por pandillas armadas desde 2018. Como signatario, Haití debe igualmente abstenerse de actos que frustren el objeto y fin del tratado.</p>`,
      facts: ["Firmado el 26 de febrero de 1999", "No ratificado a diciembre de 2026", "Haití no es Estado Parte de la CPI"],
      people: [],
      links: [ { label: "Colección de Tratados de la ONU: Estatuto de Roma", url: "https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XVIII/XVIII-10.en.pdf" } ]
    },
    {
      id: "chaguaramas", section: "treaties",
      title: "Tratado Revisado de Chaguaramas", sub: "El tratado fundacional de la CARICOM", year: "2002",
      body: `<p>El <b>Tratado de Chaguaramas</b> (1973) fundó la Comunidad del Caribe; su <b>versión revisada</b>, firmada en 2001, creó el Mercado y Economía Únicos de la CARICOM (CSME). El Parlamento haitiano ratificó el Tratado Revisado y las condiciones de ingreso de Haití en <b>mayo de 2002</b>, y Haití depositó su instrumento de adhesión en la cumbre de la CARICOM en Georgetown, Guyana, en julio de 2002, convirtiéndose en miembro pleno.</p><p>El tratado vincula a Haití con las instituciones de la CARICOM, la coordinación de la política exterior y la cooperación funcional. Su participación en el mercado único (libre circulación de bienes, servicios, capitales y personas calificadas) sigue siendo parcial, y la CARICOM le ha concedido plazos de adaptación. Haití participa también en los mecanismos regionales de seguridad de la CARICOM y se beneficia de su agencia de gestión de desastres, CDEMA.</p>`,
      facts: ["Ratificado por el Parlamento haitiano en mayo de 2002", "Instrumento de adhesión depositado en julio de 2002", "Participación en el mercado único aún parcial"],
      people: [],
      links: [ { label: "CARICOM: ficha de país de Haití", url: "https://caricom.org/country_profiles/haiti/" } ]
    },
    {
      id: "border_treaty", section: "treaties",
      title: "Tratado fronterizo domínico-haitiano", sub: "Tratado de 1929 y protocolo de 1936", year: "1929 / 1936",
      body: `<p>La frontera entre Haití y República Dominicana, de unos 390 km, fue fijada por el <b>tratado fronterizo del 21 de enero de 1929</b>, firmado bajo los presidentes Louis Borno y Horacio Vásquez. Varios tramos quedaron en disputa. Tras un acuerdo del 27 de febrero de 1935, un <b>protocolo de revisión firmado el 9 de marzo de 1936</b> por los presidentes Sténio Vincent y Rafael Trujillo fijó el trazado definitivo, y Haití recibió algunas zonas disputadas.</p><p>El tratado de 1929 regula también los ríos compartidos. Su artículo sobre el uso de las aguas fronterizas estuvo en el centro de la disputa de 2023 por un canal en el río Masacre (Dajabón): las autoridades dominicanas sostenían que prohíbe alterar el curso natural de un río, mientras que las haitianas subrayaban el derecho de ambos países a usar el agua. El tratado sigue siendo hoy la base jurídica de la frontera.</p>`,
      facts: ["Tratado fronterizo firmado el 21 de enero de 1929", "Protocolo de revisión firmado el 9 de marzo de 1936", "Invocado en la disputa de 2023 por el canal del río Masacre"],
      people: ["vincent", "trujillo"],
      links: [ { label: "Ministerio de Relaciones Exteriores dominicano: acuerdos fronterizos (PDF)", url: "https://mirex.gob.do/wp-content/uploads/2024/06/6.-Haiti_acuerdo-fronterizo.pdf" } ]
    },
    {
      id: "diaspora_overview", section: "diaspora",
      title: "Una diáspora por todo el mundo", sub: "Olas de salida desde los años cincuenta", year: "1950s-2026",
      body: `<p>La emigración haitiana se ha producido en olas. Bajo la dictadura de los Duvalier (1957-1986), muchos profesionales, docentes y opositores partieron hacia Estados Unidos, Canadá, Francia y el África francófona. Desde los años setenta siguieron migrantes más pobres, algunos en bote hacia Florida y las Bahamas, mientras cortadores de caña temporeros iban a República Dominicana. Tras el <b>terremoto de 2010</b> se abrieron nuevas rutas hacia Brasil y Chile, y desde 2021 las crisis políticas y de seguridad han empujado a muchas más personas a salir.</p><p>En Haití se habla a menudo del «décimo departamento» (dizyèm depatman) para referirse a la diáspora. Su tamaño exacto es difícil de medir; las estimaciones varían mucho según cuenten solo a los nacidos en Haití o también a sus descendientes. Organizaciones de la diáspora, asociaciones de pueblo natal y profesionales en el exterior apoyan la salud, la educación y la ayuda de emergencia en Haití, y la prohibición de la doble nacionalidad de la Constitución de 1987 se flexibilizó con las enmiendas de 2012.</p>`,
      facts: ["Grandes olas: años Duvalier, décadas de 1980-1990, después de 2010, después de 2021", "Llamada el «décimo departamento»", "Doble nacionalidad abierta por las enmiendas constitucionales de 2012"],
      people: ["duvalier_f"], links: []
    },
    {
      id: "diaspora_usa", section: "diaspora",
      title: "Estados Unidos", sub: "La mayor comunidad haitiana en el exterior", year: "2024",
      body: `<p>Según el Migration Policy Institute, con datos de la American Community Survey de 2024, unos <b>859.000 inmigrantes haitianos</b> vivían en Estados Unidos en 2024, frente a 587.000 en 2010. Contando a las personas nacidas en Estados Unidos de ascendencia haitiana, alrededor de <b>1,4 millones</b> de personas habían nacido en Haití o declaraban ascendencia haitiana.</p><p>Casi la mitad de los inmigrantes haitianos vive en <b>Florida</b> (48 %), seguida de <b>Nueva York</b> (17 %). Las mayores comunidades metropolitanas son las de Miami, Nueva York, Boston, Orlando y Atlanta. Little Haiti en Miami y Flatbush en Brooklyn son centros históricos de la vida haitiana, con iglesias, radios en criollo, restaurantes y comercios.</p><p>Muchos recién llegados dependen de estatus temporales como el Estatus de Protección Temporal (TPS) o el «parole» humanitario, cuya renovación o terminación ha sido objeto de batallas judiciales; su situación a fines de 2026 sigue siendo incierta y varía según el caso.</p>`,
      facts: ["Unos 859.000 inmigrantes haitianos en 2024 (MPI, ACS)", "Alrededor de 1,4 millones nacidos en Haití o de ascendencia haitiana", "Florida 48 %, Nueva York 17 %"],
      people: [],
      links: [ { label: "Migration Policy Institute: inmigrantes haitianos en Estados Unidos", url: "https://www.migrationpolicy.org/article/haitian-immigrants-united-states" } ]
    },
    {
      id: "diaspora_canada", section: "diaspora",
      title: "Canadá y Quebec", sub: "Un hogar francófono", year: "2021",
      body: `<p>Los haitianos empezaron a establecerse en gran número en Quebec en los años sesenta, atraídos por el idioma francés y huyendo del régimen de Duvalier; muchos eran docentes, médicos y enfermeras que contribuyeron a la Revolución Tranquila. Olas posteriores trajeron trabajadores y familias.</p><p>En el <b>censo de 2021</b>, <b>156.070 personas en Quebec</b> declararon origen étnico haitiano, según el ministerio de Inmigración de Quebec. Más de nueve de cada diez viven en el área metropolitana de Montreal, sobre todo en distritos como Montréal-Nord, Saint-Michel y Rivière-des-Prairies, y en Laval.</p><p>La comunidad ha dado figuras destacadas de la vida pública canadiense, como Michaëlle Jean, gobernadora general de Canadá (2005-2010), y escritores como Dany Laferrière, miembro de la Academia Francesa. En Montreal, organizaciones comunitarias, iglesias, radios y periódicos haitianos ayudan desde hace mucho a los recién llegados y a las familias a establecerse.</p>`,
      facts: ["156.070 personas de origen haitiano en Quebec (censo de 2021)", "Más del 90 % en el área metropolitana de Montreal", "Fuerte presencia desde los años sesenta"],
      people: [],
      links: [ { label: "Gobierno de Quebec: orígenes caribeños, censo de 2021 (PDF)", url: "https://cdn-contenu.quebec.ca/cdn-contenu/immigration/publications/fr/recherches-statistiques/diversite-ethnoculturelle/2021/Origines_des_Caraibes.pdf" } ]
    },
    {
      id: "diaspora_dr", section: "diaspora",
      title: "República Dominicana", sub: "El vecino", year: "2017",
      body: `<p>Los haitianos trabajan en República Dominicana desde hace más de un siglo, primero en los cañaverales (bateyes) y hoy también en la construcción, la agricultura, el comercio y el trabajo doméstico. La segunda <b>Encuesta Nacional de Inmigrantes (ENI-2017)</b> contó <b>497.825 personas nacidas en Haití</b> residentes en el país, y <b>751.080 personas de origen haitiano</b> al incluir a sus descendientes nacidos en República Dominicana, alrededor del 88,6 % de la población de origen extranjero.</p><p>Las relaciones son delicadas. Una sentencia de 2013 del Tribunal Constitucional dominicano (TC/0168/13) retiró retroactivamente la nacionalidad a muchos dominicanos de ascendencia extranjera, sobre todo haitiana, dejando a decenas de miles en riesgo de apatridia según el ACNUR. Las deportaciones masivas, en especial desde 2024, han sido criticadas por agencias de la ONU y organizaciones de derechos humanos, y defendidas por el gobierno dominicano como aplicación de su política migratoria.</p>`,
      facts: ["497.825 residentes nacidos en Haití (ENI-2017)", "751.080 personas de origen haitiano, incluidos descendientes (ENI-2017)", "Sentencia TC/0168/13 del Tribunal Constitucional en 2013"],
      people: [],
      links: [ { label: "Diario Libre: resultados de la ENI-2017", url: "https://www.diariolibre.com/actualidad/poblacion-de-origen-extranjero-en-rd-asciende-a-mas-de-847-mil-personas-EI9648464" } ]
    },
    {
      id: "diaspora_south_america", section: "diaspora",
      title: "Chile y Brasil", sub: "Nuevas rutas después de 2010", year: "2010-2026",
      body: `<p>Tras el terremoto de 2010, Brasil ofreció visas humanitarias a los haitianos, y llegaron decenas de miles, muchos por la Amazonía. Chile se convirtió en otro gran destino en la década de 2010.</p><p>En <b>Chile</b>, el Instituto Nacional de Estadísticas (INE) y el Servicio Nacional de Migraciones estimaron <b>188.131 personas de nacionalidad haitiana</b> residentes en el país al 31 de diciembre de 2023, alrededor del 9,8 % de los extranjeros residentes.</p><p>En <b>Brasil</b>, el informe anual 2026 del Observatorio de las Migraciones Internacionales (OBMigra) registró unos <b>51.200 haitianos con empleo formal en 2025</b>, el segundo grupo extranjero en el mercado laboral formal después de los venezolanos. Datos de la Policía Federal citados por Migalhas muestran 17.589 entradas de haitianos a Brasil en 2025, frente a 9.835 en 2024. Muchos haitianos también siguieron desde Chile y Brasil hacia México y Estados Unidos.</p>`,
      facts: ["Chile: 188.131 personas haitianas (INE/SERMIG, fines de 2023)", "Brasil: unos 51.200 haitianos con empleo formal (OBMigra, 2025)", "Brasil: 17.589 entradas de haitianos en 2025"],
      people: [],
      links: [ { label: "INE Chile: estimación de población extranjera 2023", url: "https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2024/12/30/nueva-entrega-de-estimaci%C3%B3n-de-poblaci%C3%B3n-extranjera-2023" }, { label: "Agência Brasil, 30 de abril de 2026", url: "https://agenciabrasil.ebc.com.br/direitos-humanos/noticia/2026-04/brasil-abriga-mais-de-2-milhoes-de-imigrantes-refugiados" }, { label: "Migalhas, 19 de junio de 2026", url: "https://www.migalhas.com.br/quentes/458167/migracao-de-haitianos-ao-brasil-cresceu-75-em-2025-entenda-motivos" } ]
    },
    {
      id: "diaspora_france_caribbean", section: "diaspora",
      title: "Francia y el Caribe", sub: "París, Guadalupe, Guayana Francesa, Bahamas", year: "",
      body: `<p>En <b>Francia</b>, los haitianos viven sobre todo en la región de París: estudiantes, profesionales y familias llegados desde los años sesenta. Los departamentos de ultramar acogen algunas de las mayores comunidades haitianas en proporción a su población, en particular la <b>Guayana Francesa</b> y <b>Guadalupe</b>, y en menor medida Martinica. El criollo haitiano se oye mucho en Cayena y Pointe-à-Pitre.</p><p>En otras partes del Caribe, las <b>Bahamas</b> y las <b>Islas Turcas y Caicos</b> tienen grandes comunidades haitianas, muchas empleadas en la construcción, la agricultura y los servicios, y a menudo con un estatus legal precario. Comunidades más pequeñas viven en Cuba (descendientes de los cortadores de caña de principios del siglo XX), Jamaica y otras islas. No se encontraron cifras recientes y fiables por país en fuentes oficiales para esta página, por lo que no se dan.</p>`,
      facts: ["Guayana Francesa y Guadalupe: grandes comunidades en proporción a su población", "Bahamas y Turcas y Caicos: grandes comunidades haitianas", "Comunidad histórica en Cuba"],
      people: [], links: []
    },
    {
      id: "remittances", section: "diaspora",
      title: "Las remesas", sub: "Un salvavidas para la economía", year: "2024-2026",
      body: `<p>El dinero que envían los haitianos en el exterior (transfè) es la principal fuente de divisas del país, por encima de las exportaciones y la ayuda. Según el Migration Policy Institute, unos <b>4.500 millones de dólares</b> se enviaron a Haití por canales formales en <b>2024</b> (estimación), frente a 3.800 millones en 2023, equivalentes a alrededor del <b>19 % del PIB</b>.</p><p>Un estudio de noviembre de 2026 del Diálogo Interamericano (Manuel Orozco y Carl-Henri Prophète) estima las remesas en unos <b>6.000 millones de dólares en 2026</b>, con un crecimiento de más del 15 % en el año, de los cuales alrededor del <b>80 % provienen de Estados Unidos</b>. Los autores las describen como contracíclicas: aumentan cuando llegan las crisis. Las remesas pagan alimentos, matrículas escolares, salud y vivienda, y sostienen las casas de envío en todo el país, pero los altos costos de envío y la debilidad del sistema bancario reducen su impacto.</p>`,
      facts: ["Unos 4.500 millones de USD en 2024, alrededor del 19 % del PIB (MPI)", "Unos 6.000 millones de USD estimados para 2026 (Diálogo Interamericano, nov. 2026)", "Alrededor del 80 % enviado desde Estados Unidos (2026)"],
      people: [],
      links: [ { label: "Migration Policy Institute: inmigrantes haitianos en Estados Unidos", url: "https://www.migrationpolicy.org/article/haitian-immigrants-united-states" }, { label: "Diálogo Interamericano, noviembre de 2026 (PDF)", url: "https://thedialogue.org/wp-content/uploads/2026/11/VF-The-Haitian-Economy-and-the-Countercyclical-Role-of-Remittances.pdf" } ]
    }
  ]
};
