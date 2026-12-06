// Page vodou, partie P : la religion elle-même (croyances, nanchon, lwa, clergé, rituel, mythes). Traduction française.
DATA.vodou_P = {
  blocks: [
    {
      id: "p_bondye",
      name: "Bondye : un Dieu unique et lointain",
      summary: `<p>Le vodou n’est pas un polythéisme au sens simple. Les pratiquants croient en <b>un Dieu suprême unique, Bondye</b> (du français <i>Bon Dieu</i>), appelé aussi <i>Gran Mèt</i> (« le Grand Maître »). Bondye a créé le monde et les esprits, mais il est <b>lointain</b> : il n’y a pour Bondye ni autel, ni rythme de tambour, ni possession. On s’adresse directement à Bondye dans la prière et dans le langage quotidien (« si Bondye vle », « si Dieu le veut »), mais le travail pratique de la religion se fait avec les <b>lwa</b>, les esprits qui servent d’intermédiaires.</p>
<p>Les chercheurs comparent cette structure aux religions d’Afrique de l’Ouest et d’Afrique centrale, où un dieu suprême éloigné (Mawu-Lisa chez les Fon, Nzambi chez les Kongo, Olodumare chez les Yoruba) se tient au-dessus de nombreuses divinités actives. En Haïti, le Dieu suprême a pris le nom chrétien et a été identifié au Dieu de l’Église catholique, que fréquentent aussi la plupart des pratiquants du vodou. C’est l’une des raisons pour lesquelles beaucoup d’Haïtiens ne vivent pas le vodou et le catholicisme comme deux « religions » séparées.</p>`,
      links: [
        { what: "Le nom vient du français", detail: "Bondye est la forme créole haïtienne de Bon Dieu ; Gran Mèt (« Grand Maître ») en est un synonyme courant. Le vocabulaire lui-même montre la couche catholique de la religion haïtienne.", src: ["P21", "P19"] },
        { what: "Un créateur lointain", detail: "Les ouvrages d’introduction et les travaux savants s’accordent : Bondye est éloigné de l’humanité et transmet sa puissance par les lwa, créés pour aider à gouverner les humains et la nature.", src: ["P19", "P16", "P8"] },
        { what: "Parallèles avec les dieux suprêmes africains", detail: "Desmangles analyse la théologie haïtienne comme la rencontre des cosmologies africaines (fon, yoruba, kongo) et catholique, avec un créateur lointain au-dessus d’esprits actifs, schéma que l’on retrouve dans toute l’Afrique de l’Ouest et l’Afrique centrale.", src: ["P4"] },
        { what: "Pas de culte de Bondye", detail: "Métraux notait que les paysans haïtiens ont un grand respect pour Dieu mais ne le servent pas par des rites : cérémonies, offrandes et possession concernent les lwa et les morts.", src: ["P2"] },
        { what: "Si Bondye vle", detail: "Les références à la volonté de Dieu font partie du langage quotidien haïtien dans toutes les religions, vodou, catholique et protestante ; la croyance commune en un Dieu unique est un pont entre les pratiquants du vodou et leurs voisins chrétiens.", src: ["P3", "P8"] },
        { what: "Le vodou comme monothéisme", detail: "Le chercheur haïtien Gerdes Fleurant décrit le vodou comme une religion monothéiste avec un Dieu suprême unique, à l’encontre du stéréotype d’un culte « païen ».", src: ["P41"] }
      ],
      see: ["p_lwa", "p_chromos"]
    },
    {
      id: "p_lwa",
      name: "Les lwa : des esprits intermédiaires",
      summary: `<p>Les <b>lwa</b> (appelés aussi <i>mistè</i>, <i>zanj</i>, <i>sen</i> ou simplement « les esprits ») sont les puissances actives du vodou. Chaque lwa a une personnalité, un domaine (la mer, le fer et la guerre, l’amour, l’agriculture, la mort), des couleurs, des aliments, des boissons, des jours, des chants et des rythmes de tambour préférés, ainsi qu’un dessin rituel (<i>vèvè</i>). Ils appartiennent à des « nations » (<i>nanchon</i>) qui portent le nom de peuples et de lieux africains, et beaucoup ont plusieurs « visages » dans différentes nations.</p>
<p>Les lwa ne sont pas adorés de loin : ils <b>viennent</b>. Lors des cérémonies, ils « montent » des personnes initiées ou non (la possession) pour parler, conseiller, guérir, gronder et danser. Beaucoup de lwa sont <b>hérités</b> dans les familles, liés à la terre familiale (le lakou) et transmis avec elle. Le mot fon <i>vodún</i>, qui signifie « esprit » ou « divinité », a donné son nom à la religion. Depuis l’époque coloniale, les lwa sont associés à des <b>saints catholiques</b> dont les images imprimées se trouvent sur les autels vodou.</p>`,
      links: [
        { what: "Le mot vodou est fon", detail: "Vodou vient du mot fon (Bénin) vodún, « esprit » ou « divinité » ; la religion est née de la rencontre du vodun d’Afrique de l’Ouest et du catholicisme dans la colonie de Saint-Domingue.", src: ["P16"] },
        { what: "Créés par Dieu pour aider à gouverner le monde", detail: "Les lwa sont compris comme des esprits créés par Dieu pour aider à gouverner l’humanité et la nature ; c’est pourquoi ce sont eux, et non Bondye, qui reçoivent un service.", src: ["P16", "P19"] },
        { what: "Imparfaits, exigeants, proches", detail: "Les lwa sont décrits comme des êtres changeants et imparfaits qui servent et accompagnent les humains dans une relation de réciprocité, et non comme des dieux moraux lointains.", src: ["P19", "P3"] },
        { what: "Des noms qui remontent à l’Afrique", detail: "Des travaux linguistiques montrent que de nombreux noms de lwa correspondent à des mots fon, yoruba et kongo (Danbala, Ayida, Legba, Loko, Ayizan, Simbi), signe d’une transmission directe par les Africains réduits en esclavage.", src: ["P14", "P26"] },
        { what: "Les esprits migrent d’une nation à l’autre", detail: "Hebblethwaite documente une « migration des esprits » : des lwa des rites du golfe du Bénin (Rada, Nago) apparaissent aussi dans des rites d’origine kongo comme le Petwo, parfois sous de nouvelles épithètes.", src: ["P14"] },
        { what: "Hérités avec la terre", detail: "Les lwa familiaux (lwa rasin, lwa eritaj) sont servis sur la terre de la famille ; les obligations envers eux se transmettent de génération en génération avec le lakou et son cimetière.", src: ["P2", "P44"] },
        { what: "Associés aux saints", detail: "L’année rituelle du vodou suit le calendrier catholique : Ogou est fêté à la Saint-Jacques, Danbala à la Saint-Patrick, les ancêtres à la Toussaint et au jour des Morts.", src: ["P16", "P4"] },
        { what: "Chaque lwa a son vèvè", detail: "Chaque lwa possède un dessin rituel, le vèvè, qui rappelle ses attributs et que l’on trace au sol pour l’appeler.", src: ["P41", "P25"] }
      ],
      see: ["p_nanchon", "p_possession", "p_chromos", "p_sosyete_lakou", "h2"]
    },
    {
      id: "p_lemo",
      name: "Lemò : les morts et les ancêtres",
      summary: `<p>À côté des lwa, le vodou sert <b>les morts</b> (<i>lemò</i>, <i>zansèt</i>). Les morts ne sont pas partis : ils restent membres de la famille, doivent être enterrés correctement, nourris, rappelés à la mémoire, et peuvent protéger ou punir les vivants. Les funérailles comportent plusieurs rites, dont le <i>desounen</i> qui sépare du corps les parties spirituelles de la personne, et, un an et un jour plus tard, la cérémonie qui « retire le mort de sous l’eau » (<i>wete mò anba dlo</i>), après laquelle un ancêtre peut être honoré comme un esprit ; certains peuvent même devenir des lwa.</p>
<p>Dans les campagnes haïtiennes, le cimetière familial se trouve à l’intérieur du lakou, l’enclos de la famille élargie. Les historiens soulignent son double sens : les personnes réduites en esclavage ne pouvaient pas conserver de tombes familiales, si bien qu’un cimetière familial sur sa propre terre est aussi un signe de liberté. Les morts sont honorés surtout les <b>1er et 2 novembre</b> (Toussaint, jour des Morts), le temps de la <b>Fèt Gede</b>.</p>`,
      links: [
        { what: "Fêtes des 1er et 2 novembre", detail: "Les esprits des ancêtres et des morts récents sont honorés par des fêtes à la Toussaint et au jour des Morts, en accord avec le calendrier catholique.", src: ["P16", "P28"] },
        { what: "Le desounen à la mort", detail: "Le rite du desounen sépare du cadavre les éléments de l’âme ; Deren et Métraux le décrivent tous deux en détail.", src: ["P18", "P1", "P2"] },
        { what: "Un an et un jour sous l’eau", detail: "Un an et un jour après la mort, la cérémonie nocturne du wete mò anba dlo ramène des eaux l’esprit du défunt afin qu’il puisse servir la famille.", src: ["P17", "P18"] },
        { what: "Nourrir les morts", detail: "Métraux décrit le manje mò, le repas offert aux morts de la famille, comme une obligation dont la négligence attire le malheur.", src: ["P2", "P18"] },
        { what: "Parallèles au Bénin", detail: "Desmangles note que les cérémonies fon de récupération des morts au Bénin sont parallèles au rite haïtien qui consiste à reprendre les morts.", src: ["P18", "P4"] },
        { what: "Le cimetière familial comme liberté", detail: "Dans le lakou, le cimetière familial relie les descendants à leurs origines et à leur terre ; comme les esclaves ne pouvaient pas entretenir de tombes, il symbolise aussi la liberté.", src: ["P44"] },
        { what: "La généalogie récitée dans le rituel", detail: "Au début des rituels dans un lakou, le groupe de descendance récite la généalogie de ses esprits et de ses ancêtres, ce qui garde vivante l’histoire familiale par voie orale.", src: ["P44"] }
      ],
      see: ["p_nanm", "p_gede", "p_paket_govi", "p_sosyete_lakou"]
    },
    {
      id: "p_nanm",
      name: "L’âme : gwo bonnanj et ti bonnanj",
      summary: `<p>Le vodou enseigne qu’une personne est faite de plusieurs parties. Le <b>kò kadav</b> est le corps physique. Le <b>gwo bonnanj</b> (« gros bon ange ») et le <b>ti bonnanj</b> (« petit bon ange ») sont deux composantes spirituelles ; de nombreux récits mentionnent aussi le <i>nanm</i> (âme vitale) et le <i>zetwal</i> (l’étoile ou le destin de chacun). En gros, l’un des bonnanj est la force vitale et le siège du moi, l’autre la conscience et la personnalité.</p>
<p>Le rôle de chaque partie <b>n’est pas uniforme</b> : chercheurs et pratiquants décrivent la répartition différemment, et ils ne s’accordent pas sur la partie qui va en Ginen « sous l’eau » et celle qui retourne à Dieu après la mort. Ce que tous les récits ont en commun, c’est que les parties spirituelles doivent être séparées rituellement du corps à la mort, et que pendant la possession un lwa déplace temporairement une partie de l’esprit de la personne. Cette théorie de l’âme explique aussi les croyances sur le « zombi », âme volée ou corps privé de son esprit.</p>`,
      links: [
        { what: "Trois composantes", detail: "L’article de la Britannica résume la théologie vodou en trois éléments : le corps, le ti bonnanj (personnalité et conscience) et le gwo bonnanj (d’origine divine).", src: ["P17"] },
        { what: "Les récits divergent", detail: "La Britannica envoie le gwo bonnanj en Ginen sous les eaux, tandis qu’une autre synthèse savante affirme que le ti bonnanj passe un an et un jour sous l’eau et que le gwo bonnanj retourne à Dieu : les termes ne sont pas employés de façon uniforme. Tout schéma unique doit être considéré avec prudence.", src: ["P17", "P18"] },
        { what: "La définition de Deren", detail: "Maya Deren a donné l’une des premières descriptions systématiques du gros-bon-ange et du ti-bon-ange comme parties de la personne.", src: ["P1", "P18"] },
        { what: "La possession déplace l’esprit", detail: "Deren et Métraux expliquent la possession comme le lwa prenant la place du gwo bonnanj de la personne, ce qui explique que le « cheval » ne se souvienne généralement de rien.", src: ["P1", "P2"] },
        { what: "Le nanm et le « zombi de l’âme »", detail: "Le nanm est une force d’âme plus large, présente chez les humains et dans la nature ; une âme capturée (zonbi nanm, « zombi astral ») passe pour pouvoir servir à la sorcellerie, pendant du zombi corporel.", src: ["P18"] },
        { what: "Parallèles africains", detail: "Desmangles rapproche cette âme multiple des conceptions fon et yoruba d’une personne composée de plusieurs principes spirituels.", src: ["P4"] }
      ],
      see: ["p_lemo", "p_possession", "p_zonbi"]
    },
    {
      id: "p_ginen",
      name: "Ginen : l’Afrique comme patrie spirituelle",
      summary: `<p><b>Ginen</b> (de « Guinée », l’ancien nom européen de la côte d’Afrique de l’Ouest) est à la fois un lieu et une valeur. C’est l’<b>Afrique</b>, la patrie des ancêtres ; c’est la demeure des lwa et des morts, imaginée « <b>lòt bò dlo</b> » (de l’autre côté de l’eau) ou <b>sous l’eau</b>, dans un monde situé sous la mer ; et c’est une norme morale. Les pratiquants se disent <i>pitit Ginen</i>, « enfants de Ginen », et beaucoup qualifient le vodou authentique, fondé sur la famille, de <i>Vodou Ginen</i>, par opposition aux pratiques qu’ils jugent nuisibles.</p>
<p>Cette idée porte la mémoire de la traversée de l’Atlantique : l’océan qui a emporté les captifs est devenu la route par laquelle les âmes des morts rentrent chez elles. Les esprits arrivent « de Ginen » pendant les cérémonies, et les chants parlent de Ginen comme du lieu où tout le monde s’en va.</p>`,
      links: [
        { what: "Ginen, c’est l’Afrique", detail: "Ginen désigne l’Afrique, demeure des lwa et destination d’une partie de l’âme ; lòt bò dlo, « l’autre côté de l’eau », désigne le lieu où vivent les esprits et les ancêtres, généralement au-delà de l’Atlantique.", src: ["P18"] },
        { what: "L’abîme aquatique", detail: "Après la mort, une partie de la personne voyage vers « l’abîme aquatique du monde ancestral, Ginen », et doit être récupérée rituellement un an et un jour plus tard.", src: ["P17"] },
        { what: "L’île sous la mer", detail: "Robert Farris Thompson a rapproché l’image vodou d’une île sous la mer, où vivent les morts, des idées kongo d’un pays des morts situé au-delà ou au-dessous de l’eau (kalunga).", src: ["P12", "P26"] },
        { what: "Enfants de Ginen", detail: "Brown et Deren rapportent que des pratiquants se décrivent comme des enfants de Ginen et leur religion comme un héritage de l’Afrique.", src: ["P3", "P1"] },
        { what: "Le Vodou Ginen comme orthodoxie", detail: "« Ginen » sert aussi de frontière morale : servir les lwa de Ginen « d’une seule main » s’oppose à la sorcellerie et aux esprits « achetés » plutôt qu’hérités.", src: ["P2", "P10"] },
        { what: "Un idéal national et culturel", detail: "Depuis Price-Mars (1928), des intellectuels haïtiens s’appuient sur l’héritage africain porté par le vodou pour défendre une identité nationale enracinée en Afrique plutôt qu’en France.", src: ["P47", "P8"] }
      ],
      see: ["p_nanm", "p_lemo", "p_bokor", "h2"]
    },
    {
      id: "p_sevi",
      name: "Sèvi lwa : servir les esprits",
      summary: `<p>La plupart des Haïtiens qui pratiquent ne disent pas « je pratique le vodou ». Ils disent <b>« m sèvi lwa »</b>, « je sers les esprits », et se nomment <b>sèvitè</b>, serviteurs. (Dans certaines régions rurales d’Haïti, le mot <i>vodou</i> désignait traditionnellement une danse et un rythme particuliers ; son emploi pour l’ensemble de la religion doit beaucoup aux chercheurs et aux observateurs extérieurs.) Le service est une relation de <b>réciprocité</b> : les gens nourrissent, honorent et divertissent les lwa ; les lwa protègent, guérissent, conseillent et portent chance. La négligence entraîne maladie ou malheur, qu’un prêtre peut interpréter comme le signe qu’un lwa ou les morts « veulent quelque chose ».</p>
<p>Le service est généralement organisé par les familles et les sociétés de temple, et la plupart des serviteurs se considèrent aussi comme catholiques. Historiquement, beaucoup de convertis au protestantisme ont expliqué leur conversion comme un moyen d’échapper au poids, aux coûts et aux dangers des obligations envers les lwa, ce qui montre combien ces obligations sont prises au sérieux.</p>`,
      links: [
        { what: "« Je suis un serviteur des esprits »", detail: "L’anthropologue Ira Lowenthal a relevé que les pratiquants se décrivent comme des serviteurs des esprits plutôt que comme des adeptes du « vodou ».", src: ["P19"] },
        { what: "Sèvitè", detail: "Les pratiquants du vodou se désignent comme sèvitè pour souligner qu’ils servent les lwa.", src: ["P21"] },
        { what: "Réciprocité", detail: "L’étude de Brown sur une prêtresse haïtienne à New York montre le service comme une relation durable d’obligations mutuelles avec les esprits, comparable aux relations familiales.", src: ["P3"] },
        { what: "Les préoccupations de la vie pratique", detail: "Les enseignements et les services du vodou portent sur la santé, le mariage, les affaires et les voyages, les préoccupations quotidiennes des familles haïtiennes.", src: ["P41"] },
        { what: "À la fois catholique et vodou", detail: "Métraux a observé que les serviteurs des lwa se considéraient comme de bons catholiques et allaient à la messe ; Desmangles analyse cette double participation comme une « symbiose ».", src: ["P2", "P4"] },
        { what: "Le protestantisme comme échappatoire", detail: "Métraux a décrit la conversion au protestantisme comme une stratégie pour échapper à des lwa devenus trop exigeants ; des études ultérieures sur les protestants haïtiens confirment l’opposition entre les deux.", src: ["P2", "P31"] }
      ],
      see: ["p_offerings", "p_sosyete_lakou", "p_oungan_manbo"]
    },
    {
      id: "p_nanchon",
      name: "Nanchon : les nations d’esprits",
      summary: `<p>Les lwa sont regroupés en <b>nanchon</b> (« nations »), chacune avec ses rythmes, ses tambours, ses chants, ses couleurs, son tempérament et son ordre rituel. Les noms forment une carte de la traite négrière : <b>Rada</b> (Allada, dans l’actuel Bénin), <b>Nago</b> (Yoruba), <b>Ibo</b> (Igbo), <b>Kongo</b>, <b>Gede</b> (le peuple gedevi du Dahomey), et d’autres comme Wangol (Angola), Mondong, Bambara ou Mahi. Les pratiquants parlent de nombreuses nations, souvent de « 21 nations », servies dans un ordre appelé le <i>regleman</i>.</p>
<p>La division la plus profonde sépare les esprits <b>Rada</b>, décrits comme « frais » (<i>dous</i>), des esprits <b>Petwo</b>, décrits comme « chauds » (<i>cho</i>). Beaucoup de lwa ont un visage dans les deux. Les temples et les lakou mettent l’accent sur des rites différents : certains anciens lakou conservent un seul rite africain, tandis que la plupart des temples urbains servent plusieurs nations au cours d’une même cérémonie.</p>`,
      links: [
        { what: "Les noms des rites sont des ethnonymes", detail: "Hebblethwaite fait remonter Rada à Allada (Dahomey), Nago au terme fon anagó désignant les Yoruba, et Gede au peuple gedevi : les rites conservent les noms des patries africaines.", src: ["P14"] },
        { what: "Frais et chaud", detail: "Brown explique le contraste Rada/Petwo : les esprits Rada sont doux et fiables, les esprits Petwo sont chauds, rapides et dangereux, mais efficaces.", src: ["P3", "P19"] },
        { what: "Un lakou, un rite", detail: "Certains lakou conservent un seul rite : Souvenance le rite dahoméen, Soukri Danach le rite kongo, Nan Badjo le rite nago.", src: ["P14"] },
        { what: "Migration des esprits", detail: "Des esprits des rites du golfe du Bénin ont migré vers les rites d’Afrique centrale occidentale, si bien que le même lwa peut apparaître dans plusieurs nations.", src: ["P14"] },
        { what: "L’ordre rituel", detail: "Les cérémonies saluent les nations dans un ordre fixe, en commençant par Legba et les esprits Rada et en finissant par les Petwo et les Gede ; Métraux et Rigaud consignent cet ordre en détail.", src: ["P2", "P6"] },
        { what: "Variations selon les régions et les lignées", detail: "Il n’y a pas d’Église unique : les rites diffèrent entre le Nord et le Sud, entre lakou et temples urbains, et selon les lignées d’initiation.", src: ["P7", "P9"] }
      ],
      see: ["p_rada", "p_petwo", "p_kongo", "p_nago", "p_ibo", "p_gede", "p_endyen", "h2"]
    },
    {
      id: "p_rada",
      name: "Rada : le rite du Dahomey et d’Allada",
      summary: `<p>Le rite <b>Rada</b> tient son nom d’<b>Allada</b>, un royaume des peuples aja-fon dans l’actuel Bénin, et porte l’héritage le plus lourd de la religion fon du <i>vodun</i>. Ses lwa (Legba, les Marasa, Danbala et Ayida, Ezili Freda, Agwe, Loko, Ayizan, entre autres) sont considérés comme « frais », bienveillants et anciens : ce sont les esprits de Ginen.</p>
<p>Les cérémonies rada utilisent trois tambours aux peaux fixées par des chevilles et joués avec des baguettes, le hochet sacré <b>ason</b> et le cri joyeux <i>Ayibobo</i>. Dès 1797, Moreau de Saint-Méry décrivait chez les « Arada » un culte « Vaudoux » dans lequel un prêtre et une prêtresse parlaient pour un serpent : l’une des plus anciennes descriptions écrites détaillées de la religion. Aujourd’hui, le lakou de <b>Souvenance</b>, près des Gonaïves, conserve le rite dahoméen ; en 2017, une délégation conduite par un haut dignitaire du vodun du Bénin y a assisté aux cérémonies.</p>`,
      links: [
        { what: "Venu d’Allada", detail: "Rada dérive d’Allada, au Dahomey ; le cri Ayibobo caractérise le rite rada, originaire du golfe du Bénin.", src: ["P14"] },
        { what: "1797 : le culte du serpent des Arada", detail: "Moreau de Saint-Méry a décrit le Vaudoux « arada » comme le culte d’un serpent non venimeux, avec un roi et une reine qui transmettaient ses ordres ; il y voyait une arme potentielle contre l’ordre colonial.", src: ["P13"] },
        { what: "Des noms fon", detail: "Danbala Wèdo et Ayida Wèdo, en Haïti, correspondent aux formes fon Danbadahwɛɖó et Ayìɖohuɛɖó.", src: ["P14"] },
        { what: "Tambours à chevilles joués avec des baguettes", detail: "Les tambours rada sont de trois tailles (manman, segon, boula), avec des peaux fixées par des chevilles, et se jouent avec des baguettes.", src: ["P24"] },
        { what: "L’ason appartient au rite rada", detail: "L’ason (hochet sacré) est utilisé par les oungan et les manbo pour appeler les lwa dans les cérémonies rada.", src: ["P21"] },
        { what: "Lakou Souvenance", detail: "Lakou Souvenance maintient le rite dahoméen et compte parmi les centres vodou les plus célèbres d’Haïti.", src: ["P14", "P43"] },
        { what: "Le Bénin et Haïti renouent", detail: "En avril 2017, Daagbo Hounon Houna II, présenté comme la plus haute autorité du vodun béninois, a participé à des cérémonies à Lakou Souvenance et a rencontré les lakou de Badjo et de Soukri.", src: ["P43"] }
      ],
      see: ["p_nanchon", "p_danbala", "p_legba", "p_ason", "p_drums", "p_sosyete_lakou", "h2", "h3"]
    },
    {
      id: "p_petwo",
      name: "Petwo : le rite chaud (et Don Pedro)",
      summary: `<p>Le rite <b>Petwo</b> (Petro) est le côté « chaud » du vodou : rythmes rapides, claquements de fouet, sifflets, éclairs de poudre, feu, rhum pimenté, et des lwa puissants comme Ezili Dantò, Ti Jan Petwo, Simbi Makaya ou, sous certaines formes, Bawon. Sa musique utilise deux tambours joués à la main, aux peaux lacées.</p>
<p>Ses origines sont <b>débattues</b>. La source la plus ancienne, Moreau de Saint-Méry (1797), attribue une danse plus rapide à <b>« Don Pèdre »</b>, un homme « d’origine espagnole » du Petit-Goâve, en 1768 ; les danseurs buvaient du rhum mêlé de poudre à canon et les autorités l’interdirent. La plupart des chercheurs voient aujourd’hui dans le Petwo un rite d’origine largement <b>kongo</b> (Afrique centrale occidentale), remodelé dans la colonie ; Maya Deren a proposé d’y voir une création du Nouveau Monde née de la violence de l’esclavage, et certains y ajoutent des éléments taïnos. Le Petwo est largement associé à la <b>Révolution</b> : la tradition veut que la cérémonie du Bois-Caïman de 1791 ait été un service petwo, association qui s’accorde avec le caractère ardent du rite mais repose sur la tradition orale plutôt que sur des documents de l’époque.</p>`,
      links: [
        { what: "Don Pèdre, Petit-Goâve, 1768", detail: "Moreau de Saint-Méry écrit qu’en 1768 un Noir « d’origine espagnole » du Petit-Goâve introduisit une danse semblable au Vaudoux mais plus rapide, au cours de laquelle les participants buvaient du rhum mêlé de poudre écrasée ; elle fut interdite sous peine de lourds châtiments.", src: ["P13"] },
        { what: "Qui était Don Pedro ? On l’ignore", detail: "Le récit de Moreau est de seconde main, et l’on ne sait rien d’autre de cet homme ; faire dériver « Petwo » de « Don Pèdre » est l’explication traditionnelle, mais le rite est plus ancien et plus vaste que l’œuvre d’un seul fondateur.", src: ["P13", "P14"] },
        { what: "Une origine kongo", detail: "Hebblethwaite lit le « Don Pèdre » de Moreau comme une référence probable à un rite petwo d’origine kongo, en notant que les Africains du centre-ouest du continent formaient une part importante de la population réduite en esclavage vers 1720.", src: ["P14"] },
        { what: "Deren : né dans le Nouveau Monde", detail: "Deren soutenait que le Petwo était apparu en Amérique en réponse à la brutalité de l’esclavage, avec une possible contribution autochtone ; cette thèse est débattue.", src: ["P45", "P1"] },
        { what: "Chaud contre frais", detail: "Les esprits petwo sont « chauds » : farouches, rapides, efficaces, parfois dangereux ; les esprits rada sont « frais » et fiables.", src: ["P3", "P19"] },
        { what: "Tambours lacés, joués à la main", detail: "Les tambours petro et congo ont des peaux de chèvre lacées et se jouent par paires, uniquement avec les mains.", src: ["P24"] },
        { what: "Le tcha-tcha", detail: "Au lieu de l’ason, les cérémonies petwo utilisent souvent le hochet tcha-tcha.", src: ["P21"] },
        { what: "Révolution et mémoire", detail: "Deren, Dayan et d’autres relient la rage et le feu du Petwo à la mémoire de l’esclavage et de la guerre de l’indépendance ; on se souvient de la cérémonie du Bois-Caïman comme d’un service petwo, bien que les sources de l’époque ne nomment pas le rite.", src: ["P1", "P11", "P9"] }
      ],
      see: ["p_kongo", "p_danto", "p_drums", "p_endyen", "h3", "h4"]
    },
    {
      id: "p_kongo",
      name: "Kongo : l’héritage d’Afrique centrale occidentale",
      summary: `<p>Les captifs venus du <b>royaume du Kongo</b> et des régions voisines d’Afrique centrale occidentale (l’Angola et les deux Congo actuels) formaient l’un des groupes les plus nombreux de Saint-Domingue au XVIIIe siècle, surtout à l’époque de la Révolution. Leur héritage traverse le vodou : la nation <b>Kongo</b> des lwa, une grande partie du <b>Petwo</b>, les esprits des eaux <b>Simbi</b>, les <b>pakèt Kongo</b> (paquets-charmes issus des <i>minkisi</i> kongo), le sac de paille (<i>makout</i>) de Kouzen Zaka et peut-être la logique de cosmogramme de certains vèvè.</p>
<p>Beaucoup de Kongolais connaissaient déjà le catholicisme, puisque le royaume du Kongo était chrétien depuis la fin du XVe siècle ; cela a contribué à façonner la couche catholique de la religion haïtienne. Le lakou de <b>Soukri Danach</b>, près des Gonaïves, conserve aujourd’hui le rite kongo.</p>`,
      links: [
        { what: "Une population majeure dès 1720", detail: "Les captifs d’Afrique centrale occidentale sont devenus une part importante de la population réduite en esclavage de Saint-Domingue vers 1720.", src: ["P14"] },
        { what: "Lakou Soukri Danach", detail: "Lakou Soukri Danach maintient le rite kongo.", src: ["P14", "P43"] },
        { what: "Simbi et les bisimbi", detail: "Thompson et des chercheurs plus récents relient Simbi aux bisimbi kongo, esprits de l’eau et de la terre ; le premier trait de certains vèvè est associé à « Lord Simbi ».", src: ["P12", "P26"] },
        { what: "Des charmes issus des minkisi", detail: "Le paquet pakèt Kongo prolonge la tradition kongo des minkisi, récipients qui contiennent une puissance spirituelle.", src: ["P12", "P5"] },
        { what: "Le sac de Zaka", detail: "Thompson a fait remonter le sac makout de Kouzen Zaka au nkutu kongo et rapproché son cordon en treillis des sacs nkisi.", src: ["P42"] },
        { what: "Les idées politiques kongo", detail: "John Thornton soutient que des personnes venues du royaume du Kongo formaient une part importante de la population de Saint-Domingue à l’époque de la Révolution, que les guerres civiles du Kongo alimentaient la traite, et que les conceptions kongolaises du pouvoir légitime et de la royauté ont façonné la vision des insurgés, en alternative à une inspiration purement révolutionnaire française.", src: ["P53"] },
        { what: "Un cosmogramme dans le vèvè", detail: "Une étude récente soutient que les vèvè reflètent la cosmologie bakongo de la communication entre les vivants et les morts (argument qui n’est pas partagé par tous).", src: ["P26"] }
      ],
      see: ["p_petwo", "p_simbi", "p_paket_govi", "p_veve", "h2"]
    },
    {
      id: "p_nago",
      name: "Nago : la nation yoruba",
      summary: `<p><b>Nago</b> est le nom fon (<i>anagó</i>) des peuples <b>yoruba</b> de l’actuel Nigeria et du Bénin. En Haïti, la nation Nago est avant tout la famille d’<b>Ogou</b>, les esprits du fer, de la guerre et de la politique, issus de la divinité yoruba <b>Ògún</b>, avec des esprits comme Chango (du yoruba Ṣàngó).</p>
<p>Parce qu’Ogou est un soldat, le rite nago s’est étroitement lié à la mémoire de la guerre de l’indépendance. Une tradition recueillie par des chercheurs haïtiens affirme que <b>Dessalines</b> « était Nago » et que son esprit principal était un Ogou. Le lakou <b>Nan Badjo</b>, près des Gonaïves, que l’on dit vieux de plus de deux cents ans, conserve le rite nago.</p>`,
      links: [
        { what: "Anagó = Yoruba", detail: "Le nom du rite vient du terme fon anagó, qui désigne le peuple yoruba.", src: ["P14"] },
        { what: "Ogou issu d’Ògún", detail: "La famille Ogou prolonge l’orisha yoruba Ògún, divinité du fer et de la guerre, vénéré aussi à Cuba et au Brésil sous les noms d’Ogún/Ogum.", src: ["P9", "P5"] },
        { what: "Ogou d’un rite à l’autre", detail: "Ogou appartient aux esprits du golfe du Bénin et apparaît dans le rite nago et dans le Petwo Fran.", src: ["P14"] },
        { what: "Nan Badjo", detail: "Lakou Nan Badjo conserve le rite nago et serait vieux de plus de deux cents ans.", src: ["P14", "P43"] },
        { what: "Dessalines « était Nago »", detail: "Emmanuel C. Paul a recueilli la tradition selon laquelle Dessalines était Nago et son dieu principal un Ogou.", src: ["P15"] },
        { what: "Ogou Chango et l’ardeur du guerrier", detail: "Milo Rigaud a écrit que « Hogoun Chango, le plus puissant des Nagos », donna à Dessalines l’ardeur du guerrier.", src: ["P15", "P6"] }
      ],
      people: ["dessalines"],
      see: ["p_ogou", "p_desalin", "h2", "h4"]
    },
    {
      id: "p_ibo",
      name: "Ibo : la nation igbo",
      summary: `<p>La nation <b>Ibo</b> porte le nom des peuples <b>igbo</b> du golfe du Biafra (sud-est du Nigeria), qui figuraient parmi les Africains emmenés à Saint-Domingue. Ses esprits, comme <b>Ibo Lele</b> et Grann Ibo, sont décrits dans certaines maisons comme fiers et dignes ; les chants et les danses ibo forment une séquence distincte dans de nombreuses cérémonies.</p>
<p>La nation Ibo montre comment le vodou a conservé la mémoire de différents peuples africains sous forme de « nations » distinctes, même après la disparition de leurs langues dans la colonie. L’artiste et prêtre André Pierre a décrit Grann Ibo marchant avec Kouzen Zaka (identifié à saint Isidore), signe de l’imbrication des nations dans la pratique.</p>`,
      links: [
        { what: "Une nation qui porte le nom d’un peuple", detail: "Comme les rites Rada, Nago et Kongo, le rite ibo conserve le nom d’un peuple africain, ici les Igbo du sud du Nigeria (golfe du Biafra).", src: ["P2", "P14"] },
        { what: "Danses et chants ibo", detail: "Métraux et Deren comptent les Ibo parmi les rites salués dans les cérémonies haïtiennes, avec leurs propres chants et pas de danse.", src: ["P2", "P1"] },
        { what: "Grann Ibo marche avec Zaka", detail: "Le peintre et prêtre André Pierre disait qu’Azaka, équivalent de saint Isidore dans l’Église, « marche avec Grann Ibo ».", src: ["P42"] },
        { what: "Les nations comme mémoire", detail: "Les chercheurs lisent la survivance des « nations » comme une forme de mémoire historique des multiples origines africaines du peuple haïtien.", src: ["P7", "P14"] }
      ],
      see: ["p_nanchon", "p_zaka", "h2"]
    },
    {
      id: "p_gede",
      name: "Gede : la nation et la famille des morts",
      summary: `<p>Les <b>Gede</b> (Guédé) sont les esprits des morts et forment une nation à part entière, peut-être nommée d’après les <b>Gedevi</b>, un peuple ancien du plateau d’Abomey au Dahomey. Menés par <b>Bawon Samdi</b> et <b>Grann Brijit</b>, les Gede comptent de nombreuses figures (Gede Nibo, Brav Gede, Gede Zarenyen et d’autres). Ils s’habillent de noir, de violet et de blanc, portent des lunettes noires, parlent d’une voix nasillarde, font des plaisanteries obscènes, se moquent des puissants et boivent du <i>kleren</i> macéré avec des piments forts.</p>
<p>Derrière l’humour se cache un travail sérieux : les Gede gardent la frontière entre la vie et la mort, protègent les enfants et guérissent ; on dit que personne ne meurt si Gede refuse de « creuser la tombe ». Leur grande fête, la <b>Fèt Gede</b>, a lieu les 1er et 2 novembre dans les cimetières de tout le pays. Comme Mama Lola le disait à Karen McCarthy Brown, « tout le monde a Gede » : la mort est la seule expérience que tous partagent.</p>`,
      links: [
        { what: "Issu des Gedevi", detail: "Hebblethwaite fait remonter le nom du rite Gede au mot qu’employait le peuple gedevi du Dahomey pour désigner une divinité.", src: ["P14"] },
        { what: "Fèt Gede, 1er et 2 novembre", detail: "La Fèt Gede coïncide avec la Toussaint et le jour des Morts ; les fidèles vêtus de blanc apportent des bougies, de la nourriture, du café et de l’argent dans les cimetières et boivent du kleren aux piments forts.", src: ["P28", "P16"] },
        { what: "« Tout le monde a Gede »", detail: "Brown cite la manbo Alourdes (Mama Lola) disant que tout le monde a Gede, et décrit Gede se multipliant en de nombreux personnages, jusqu’à un dentiste ou un missionnaire protestant.", src: ["P18", "P3"] },
        { what: "La satire du pouvoir", detail: "Les plaisanteries sexuelles et les moqueries de Gede sont une forme autorisée de critique sociale : pendant les possessions de Gede, on rit des puissants, des dévots et des riches.", src: ["P3", "P5"] },
        { what: "Guérisseur des enfants", detail: "Brown et Cosentino soulignent le rôle de Gede comme guérisseur et protecteur des enfants, le côté porteur de vie du seigneur de la mort.", src: ["P3", "P5"] },
        { what: "Un chef dans la crise", detail: "Pendant la Fèt Gede de 2021, un prêtre du cimetière de Port-au-Prince a déclaré à des journalistes que Baron Samedi était son chef « parce que ce pays n’a pas de chef ».", src: ["P28"] }
      ],
      see: ["p_bawon", "p_brigitte", "p_lemo"]
    },
    {
      id: "p_endyen",
      name: "Nanchon Endyen : des esprits taïnos ?",
      summary: `<p>Certaines maisons vodou servent une nation d’<b>esprits « indiens »</b> (<i>lwa Endyen</i>), associés aux Taïnos, les premiers habitants d’Ayiti, anéantis par la conquête espagnole au XVIe siècle. Les têtes de haches en pierre taïnos trouvées dans les champs sont conservées sur les autels comme <i>pyè loray</i> (« pierres tonnerre ») qui abritent des lwa ; les grottes et les sites d’art rupestre taïno sont visités comme des demeures d’esprits ; et le nom même d’« Ayiti », choisi en 1804, est taïno.</p>
<p>La part de <b>survivance directe</b> dans tout cela est <b>débattue</b>. Les Africains sont arrivés alors que les communautés taïnos étaient déjà décimées, même si des contacts ont eu lieu au début de la colonie et parmi les marrons. Deren défendait l’idée d’un élément autochtone dans le Petwo ; l’anthropologue haïtienne Rachel Beauvoir-Dominique souligne un échange complexe et des traits autochtones dans la culture haïtienne ; beaucoup d’autres chercheurs voient dans la plupart des éléments « indiens » des réinterprétations ultérieures, par lesquelles les Haïtiens honorent les Taïnos comme des compagnons d’infortune et des ancêtres de la terre.</p>`,
      links: [
        { what: "La thèse de Deren", detail: "Deren suggérait que le Petwo avait une origine américaine, en partie comme la « revanche » des Indiens pour la disparition de leur race ; les chercheurs la tiennent pour spéculative.", src: ["P45", "P1"] },
        { what: "Beauvoir-Dominique : des traits autochtones", detail: "Rachel Beauvoir-Dominique (2009) défend l’idée d’un échange culturel complexe entre populations autochtones et africaines et de traits autochtones dans la culture haïtienne moderne.", src: ["P40"] },
        { what: "L’art rupestre comme demeure des esprits", detail: "Sur le site de la Roche à l’Inde, près du Limbé, les habitants considèrent l’art rupestre autochtone comme une demeure d’esprits autochtones et africains et y déposent des bougies.", src: ["P40"] },
        { what: "Le vodou des grottes", detail: "L’étude de Wilkinson sur les grottes rituelles décrit le vodou des grottes comme une tentative de renouer avec les « racines taïnos mythiques » d’Haïti.", src: ["P49"] },
        { what: "Les pierres tonnerre", detail: "Métraux a noté que les « pierres tonnerre », souvent des têtes de haches amérindiennes préhistoriques trouvées dans le sol, sont associées à des lwa particuliers et conservées dans l’huile pour préserver leur puissance (Voodoo in Haiti, p. 166) : une réinterprétation d’objets autochtones.", src: ["P2"] },
        { what: "Des échos taïnos dans la musique", detail: "L’ethnomusicologue haïtien Eddy Lubin décrit la musique haïtienne comme une synthèse des musiques taïno, africaine et européenne, et la conque et le hochet comme des rappels de la musique taïno.", src: ["P41"] },
        { what: "Le débat reste ouvert", detail: "Fernández Olmos et Paravisini-Gebert relèvent l’apport taïno tout en soulignant que la structure du vodou est massivement africaine ; une continuité directe est difficile à documenter.", src: ["P9", "P2"] }
      ],
      see: ["p_petwo", "p_veve", "p_ason", "h1"]
    },
    {
      id: "p_legba",
      name: "Papa Legba : le gardien de la barrière",
      summary: `<p><b>Legba</b> est le premier lwa salué dans toute cérémonie rada : sans lui, aucun esprit ne peut passer. Le chant d’ouverture demande <i>« Papa Legba, louvri baryè a pou mwen »</i> (« Papa Legba, ouvre-moi la barrière »). Il est le maître des carrefours, des portes et de la communication, imaginé en Haïti comme un vieillard appuyé sur une béquille, fumant la pipe, avec un sac de paille. Son image catholique est le plus souvent <b>saint Pierre</b> avec les clés du paradis ; on utilise aussi <b>saint Lazare</b> (le vieux mendiant aux chiens) et saint Antoine.</p>
<p>Au Bénin, le <b>Legba</b> fon est un messager jeune, phallique et espiègle qui garde chaque maison et chaque marché. Haïti a conservé son rôle de gardien et d’interprète mais en a fait un vieillard, transformation longuement discutée par les chercheurs. Dans le Petwo, son pendant plus chaud est <b>Met Kalfou</b> (le Maître du Carrefour).</p>`,
      links: [
        { what: "Venu du golfe du Bénin", detail: "Legba est originaire du golfe du Bénin ; en Haïti, le Legba rada et nago migre aussi vers les rites d’Afrique centrale occidentale, par exemple sous le nom de Legba Bwa dans le Petwo Fran.", src: ["P14"] },
        { what: "Le premier salué", detail: "Toute cérémonie commence par Legba, qui « ouvre la barrière » entre le monde des humains et celui des esprits.", src: ["P1", "P2"] },
        { what: "De la jeunesse à la vieillesse", detail: "Desmangles et Cosentino comparent le jeune Legba viril du Dahomey au Legba âgé et infirme d’Haïti, et s’interrogent sur les raisons de ce changement d’image.", src: ["P4", "P5"] },
        { what: "Saint Pierre, saint Lazare, saint Antoine", detail: "Métraux (p. 101) et Desmangles (p. 11) associent Legba à saint Pierre, détenteur des clés ; saint Lazare et saint Antoine sont aussi signalés comme ses images.", src: ["P2", "P4", "P57"] },
        { what: "Kalfou, le visage petwo", detail: "Met Kalfou, maître des carrefours dans le rite petwo, est décrit comme le pendant chaud de Legba.", src: ["P1", "P2"] },
        { what: "Les carrefours dans la vie quotidienne", detail: "Les offrandes aux carrefours ruraux (kalfou) et la protection des barrières et des portes maintiennent la présence de Legba dans le paysage haïtien.", src: ["P3", "P5"] }
      ],
      see: ["p_rada", "p_chromos"]
    },
    {
      id: "p_marasa",
      name: "Les Marasa : les jumeaux sacrés",
      summary: `<p>Les <b>Marasa</b> sont les jumeaux divins, salués juste après Legba au début des cérémonies. Ils représentent l’abondance, le mystère du dédoublement et les enfants ; gourmands, ils doivent être nourris généreusement de sucreries et de nourriture d’enfants servies dans des plats spéciaux reliés entre eux. Une troisième figure, <b>Dosou</b> ou <b>Dosa</b> (l’enfant né après des jumeaux), passe pour être plus puissante encore : ce sont les <i>Marasa twa</i>. Leurs images catholiques sont les martyrs jumeaux <b>saints Côme et Damien</b>.</p>
<p>Ce culte prolonge les traditions des jumeaux d’Afrique de l’Ouest (les <i>ibeji</i> yoruba, les <i>hohovi</i> fon), où l’on attribue aux jumeaux des pouvoirs particuliers. En Haïti, les familles qui ont des jumeaux organisent des fêtes pour eux, et les enfants du voisinage sont nourris en leur nom. Maya Deren a placé les Marasa au centre de son interprétation de la cosmologie vodou, comme figure de la nature double de l’existence.</p>`,
      links: [
        { what: "Salués après Legba", detail: "Les Marasa sont honorés au début des services, immédiatement après Legba, dans l’ordre rada.", src: ["P2", "P1"] },
        { what: "Les cultes des jumeaux d’Afrique de l’Ouest", detail: "Thompson et Cosentino rapprochent les Marasa des ibeji yoruba et des cultes fon des jumeaux.", src: ["P12", "P5"] },
        { what: "Saints Côme et Damien", detail: "Les images catholiques des saints jumeaux médecins Côme et Damien représentent les Marasa sur les autels (Métraux, p. 146 ; Houlberg dans Cosentino 1995, p. 271).", src: ["P2", "P5", "P9"] },
        { what: "Dosou, Dosa : le troisième", detail: "L’enfant né après des jumeaux s’appelle Dosou (garçon) ou Dosa (fille) et passe pour réunir la puissance des deux jumeaux.", src: ["P2", "P3"] },
        { what: "Nourrir les enfants", detail: "Le manje Marasa, une fête où les enfants du voisinage mangent la nourriture des jumeaux, fait de ce culte un moment de solidarité communautaire.", src: ["P2", "P3"] },
        { what: "La cosmologie de Deren", detail: "Deren interprétait les Marasa comme le principe de la dualité et de sa résolution dans la pensée vodou.", src: ["P1"] }
      ],
      see: ["p_legba", "p_offerings"]
    },
    {
      id: "p_danbala",
      name: "Danbala Wedo et Ayida Wedo : le serpent et l’arc-en-ciel",
      summary: `<p><b>Danbala Wedo</b> est le grand serpent blanc, le plus ancien et le plus paisible des lwa, associé à l’eau, à la pluie, à la fertilité et à la pureté. Quand il possède quelqu’un, la personne rampe, siffle et ne peut pas parler. Il reçoit des offrandes blanches : œufs, lait, riz, poulets blancs. Son épouse <b>Ayida Wedo</b> est l’arc-en-ciel ; ensemble, ils entourent le monde. Son image catholique est <b>saint Patrick</b> chassant les serpents d’Irlande.</p>
<p>Le culte vient des Fon et de leurs voisins, chez qui le vodun python était honoré, notamment à Ouidah, et le « Wedo » de leurs noms rappelle probablement le royaume de Hueda (Whydah). L’auteur colonial Moreau de Saint-Méry a décrit le culte du serpent en 1797. Danbala et Ayida sont liés aux sources et aux chutes d’eau, notamment à <b>Saut-d’Eau</b>, où les pèlerins se baignent chaque mois de juillet.</p>`,
      links: [
        { what: "Des noms fon", detail: "Danbala Wèdo et Ayida Wèdo correspondent aux formes fon Danbadahwɛɖó et Ayìɖohuɛɖó.", src: ["P14"] },
        { what: "Le serpent en 1797", detail: "Moreau de Saint-Méry a décrit le culte arada d’un serpent non venimeux comme le cœur du culte Vaudoux.", src: ["P13"] },
        { what: "Saint Patrick", detail: "Danbala est fêté à la Saint-Patrick (17 mars), à travers l’image du saint qui chassa les serpents ; Brown et Desmangles relèvent la même association.", src: ["P16", "P3", "P4"] },
        { what: "Les tambours sont ses oreilles", detail: "Une légende dahoméenne recueillie auprès de tambourineurs dit que les peaux des tambours furent faites de l’oreille de Danbala, si bien que les tambours parlent directement aux lwa anciens.", src: ["P24"] },
        { what: "Les eaux de Saut-d’Eau", detail: "Les eaux de Saut-d’Eau sont sacrées pour Danbala et Ayida Wedo ainsi que pour Ezili.", src: ["P30"] },
        { what: "Pureté et offrandes blanches", detail: "Brown et Métraux décrivent les aliments blancs de Danbala, son silence et ses mouvements de serpent dans la possession.", src: ["P3", "P2"] }
      ],
      see: ["p_rada", "p_freda"]
    },
    {
      id: "p_ogou",
      name: "Ogou : le fer, la guerre et la Révolution",
      summary: `<p><b>Ogou</b> est une famille de lwa guerriers issus de l’<b>Ògún</b> yoruba, maître du fer. En Haïti, Ogou est devenu le <b>soldat et le politicien</b> : il porte du rouge, brandit une machette ou un sabre, boit du rhum, fume le cigare et donne des ordres. La famille compte notamment <b>Ogou Feray</b> (le fer et la guerre), <b>Ogou Badagri</b> (souvent rattaché au port de Badagry, sur le golfe du Bénin, bien que sa provenance soit discutée), Ogou Chango, Ogou Balendjo et d’autres. Son image catholique est <b>saint Jacques le Majeur</b> (Sen Jak), représenté à cheval.</p>
<p>Ogou incarne l’expérience haïtienne du <b>pouvoir militaire</b> : le courage des soldats de l’indépendance, mais aussi la violence et la vantardise des généraux. Karen McCarthy Brown l’a décrit comme l’esprit à travers lequel on pense le pouvoir, la colère et leurs limites. Chaque mois de juillet, des pèlerins se rassemblent à <b>Plaine-du-Nord</b>, près de la Citadelle, à l’église Saint-Jacques, pour se baigner dans le bassin de boue sacré d’Ogou. Dans le vodou, on se souvient de Dessalines comme d’une forme d’Ogou.</p>`,
      links: [
        { what: "Issu d’Ògún", detail: "Ogou est un esprit du golfe du Bénin (yoruba) qui apparaît dans le rite nago et dans le Petwo Fran.", src: ["P14", "P9"] },
        { what: "Badagri : une provenance discutée", detail: "Ogou Badagri apparaît même dans un chant du rite kongo ; les pratiquants s’accordent à dire qu’il fut autrefois un grand roi, mais divergent sur sa provenance.", src: ["P14"] },
        { what: "Saint Jacques", detail: "Ogou est fêté à la Saint-Jacques (25 juillet) à travers l’image de saint Jacques.", src: ["P16"] },
        { what: "Le pèlerinage de Plaine-du-Nord", detail: "En juillet, des milliers de personnes prient à l’église Saint-Jacques, « connu sous le nom d’Ogoun Feraille », se baignent dans un bassin de boue sacré et y jettent du rhum, des bougies et de la viande ; on croit que saint Jacques est apparu sur une montagne près de la Citadelle.", src: ["P29"] },
        { what: "L’esprit du soldat", detail: "Les chapitres de Brown consacrés à Ogou le montrent comme l’esprit du pouvoir militaire et politique, de la juste colère et de ses excès destructeurs.", src: ["P3"] },
        { what: "Ogou et Dessalines", detail: "Sous sa forme vodou, Dessalines est associé à Ogou ; Dayan relève les figures de Papa Desalin et de Desalin Ogou.", src: ["P15", "P11"] },
        { what: "L’ardeur du guerrier", detail: "Rigaud a écrit qu’Ogou Chango donna à Dessalines son ardeur de guerrier.", src: ["P15", "P6"] },
        { what: "Une divinité transatlantique", detail: "Le même orisha s’appelle Ogún à Cuba et Ogum au Brésil, ce qui montre une racine yoruba commune remodelée différemment dans chaque colonie.", src: ["P9"] }
      ],
      people: ["dessalines"],
      see: ["p_nago", "p_desalin", "p_chromos", "h4"]
    },
    {
      id: "p_freda",
      name: "Ezili Freda : l’amour, le luxe et le désir",
      summary: `<p><b>Ezili Freda</b> (Erzulie Fréda) est le lwa rada de l’amour, de la beauté et du luxe. Elle aime les parfums, les bijoux, la dentelle, le rose et le blanc, les boissons sucrées et les gâteaux ; les femmes et les hommes qu’elle possède deviennent coquets et élégants, puis finissent souvent en larmes, car rien ne lui suffit jamais. Des hommes peuvent « l’épouser » lors d’un mariage rituel (<i>maryaj lwa</i>) et lui réserver une nuit par semaine. Son image catholique est la <b>Mater Dolorosa</b>, la Vierge des Douleurs au cœur transpercé.</p>
<p>Son nom la rattache au vodun fon des eaux <b>Ázlì</b>, bien que le personnage haïtien en diffère beaucoup. Des auteurs, de Deren à Dayan, lisent Freda comme un miroir de la société haïtienne : le rêve de richesse et d’élégance à la peau claire dans un pays pauvre, et l’impossibilité de l’assouvir. Ezili est aussi honorée lors du pèlerinage de <b>Saut-d’Eau</b> en juillet.</p>`,
      links: [
        { what: "Des racines fon : Ázlì", detail: "Ázlì (fon) et Èzili ont toutes deux l’eau pour demeure, mais diffèrent par leur caractère.", src: ["P14"] },
        { what: "La « déesse de l’amour » de Deren", detail: "Deren a consacré un chapitre célèbre à Erzulie comme divinité du rêve et de l’amour au-delà de la nécessité.", src: ["P1"] },
        { what: "Mater Dolorosa", detail: "L’image imprimée de Freda est la Mater Dolorosa, la Vierge affligée parée de bijoux et au cœur transpercé.", src: ["P5", "P10", "P9"] },
        { what: "Le mariage avec un lwa", detail: "Brown et Métraux décrivent des mariages dans lesquels un homme prend Ezili pour épouse, avec une bague et un contrat, et lui doit fidélité le jour qui lui est consacré.", src: ["P3", "P2"] },
        { what: "Une histoire des femmes d’Haïti", detail: "Joan Dayan lit les différentes Ezili comme une histoire des femmes haïtiennes, façonnée par l’esclavage, la couleur et la classe.", src: ["P11", "P37"] },
        { what: "Saut-d’Eau", detail: "À Saut-d’Eau, la Vierge du Mont-Carmel, étroitement associée à Ezili, serait apparue sur un palmier ; les pèlerins s’y rassemblent du 14 au 16 juillet.", src: ["P30"] }
      ],
      see: ["p_danto", "p_chromos"]
    },
    {
      id: "p_danto",
      name: "Ezili Dantò : mère de la nation",
      summary: `<p><b>Ezili Dantò</b> est l’Ezili petwo : une mère célibataire à la peau foncée, travailleuse, portant deux cicatrices sur la joue, un couteau, un enfant dans les bras, et d’un tempérament farouche. Elle ne peut pas parler et communique par un bégaiement « dè-dè-dè » ; une légende raconte qu’on lui coupa la langue pendant la Révolution pour qu’elle ne puisse pas en trahir les secrets. Elle protège les femmes et les enfants, surtout les mères seules, et elle est honorée comme une <b>mère d’Haïti</b> ; certaines traditions disent qu’elle prit part au Bois-Caïman.</p>
<p>Son image est une <b>Vierge noire</b>, généralement la <b>Mater Salvatoris</b> ou la <b>Vierge noire de Częstochowa</b> (Pologne), dont le visage peint porte deux cicatrices. Une explication populaire veut que des soldats polonais envoyés par Napoléon en <b>1802-1803</b>, dont certains rejoignirent les insurgés, aient apporté cette icône en Haïti. La présence de troupes et de déserteurs polonais est <b>bien documentée</b> ; qu’ils aient apporté l’icône devenue Dantò ne l’est <b>pas</b> : aucun témoignage de l’époque ne l’appuie, les chercheurs la traitent comme une légende ou une hypothèse, et l’identification pourrait bien venir d’images catholiques imprimées en masse qui ont circulé bien plus tard.</p>`,
      links: [
        { what: "Une mère petwo", detail: "Dantò appartient à la nation Petwo ; Brown la décrit comme une mère travailleuse et farouchement protectrice, patronne des femmes seules.", src: ["P3"] },
        { what: "Cicatrices et silence", detail: "Les deux cicatrices de Dantò sur la joue (twa màk) et son incapacité à parler sont constantes dans les récits ; une histoire dit que des révolutionnaires lui coupèrent la langue de peur d’être trahis (une légende, non un fait historique).", src: ["P39", "P3"] },
        { what: "Mater Salvatoris et Częstochowa", detail: "Ses images comprennent la Mater Salvatoris et, le plus souvent, la Vierge noire de Częstochowa, patronne de la Pologne.", src: ["P3", "P39"] },
        { what: "Les soldats polonais : un fait documenté", detail: "Environ 5 300 soldats polonais débarquèrent à Saint-Domingue en 1802-1803 et environ 4 000 moururent, surtout de la fièvre jaune ; certains passèrent aux insurgés, et la première Constitution haïtienne (1805) permit aux Polonais (et aux Allemands) de s’établir comme Haïtiens.", src: ["P37", "P38"] },
        { what: "L’histoire de l’icône : non prouvée", detail: "L’affirmation selon laquelle des soldats polonais auraient apporté l’image de Częstochowa que les Haïtiens identifièrent à Dantò est répétée sans source primaire (Rodriguez la présente comme une croyance ; Wikipédia, citant Abbott 2011, comme une hypothèse). Sosnowska, à la suite de Kolankiewicz, qualifie de légende le refus héroïque de combattre prêté aux soldats, dont les faits sont « moins impressionnants ».", src: ["P37", "P38", "P39"] },
        { what: "Des images imprimées plus tardives", detail: "Des chromolithographies bon marché de saints étaient déjà largement diffusées en Haïti dans les années 1930 ; l’image de Dantò a pu arriver par ce commerce plutôt que par les soldats de 1802. C’est une alternative plausible, non un fait prouvé.", src: ["P20", "P19"] },
        { what: "Mère de la Révolution : une tradition orale", detail: "Les récits selon lesquels Dantò serait née ou aurait été honorée au Bois-Caïman viennent de la tradition orale haïtienne ; ils expriment son rôle de mère nationale plutôt qu’une histoire documentée.", src: ["P37", "P11"] },
        { what: "Le Mont-Carmel et Saut-d’Eau", detail: "La Britannica donne la fête de Notre-Dame du Mont-Carmel (16 juillet) comme jour de Dantò ; certains récits identifient à elle la Vierge apparue à Saut-d’Eau.", src: ["P16", "P30"] }
      ],
      see: ["p_freda", "p_petwo", "p_chromos", "h4"]
    },
    {
      id: "p_agwe",
      name: "Agwe : maître de la mer",
      summary: `<p><b>Agwe</b> (Agwe Tawoyo) est le lwa de la mer, imaginé comme un officier de marine ou un amiral en uniforme blanc, avec un bateau nommé <i>Imamou</i>. Son épouse est <b>La Sirèn</b>, la sirène. Il protège les pêcheurs et tous ceux qui voyagent par la mer. Sa grande cérémonie est la « <b>bark Agwe</b> » : un petit radeau ou bateau chargé de nourriture, de boissons et de cadeaux est porté en mer et coulé pour lui ; s’il sombre, c’est qu’Agwe a accepté.</p>
<p>Les chercheurs le rattachent au vodun fon de la mer (Agbe). Son image catholique est souvent <b>saint Ulrich</b>, représenté tenant un poisson. Dans un pays où tant de choses dépendent de la mer, de la pêche côtière aux dangereuses traversées en bateau des migrants, Agwe et La Sirèn sont proches de l’expérience quotidienne ; la mer est aussi la route de Ginen.</p>`,
      links: [
        { what: "Maître des mers", detail: "Agwe est défini comme le lwa maître des mers.", src: ["P21"] },
        { what: "Des racines fon", detail: "Agwe est un lwa d’origine clairement fon : son nom correspond à Agbe, un vodun de la mer du panthéon de Hevioso (le tonnerre).", src: ["P56"] },
        { what: "L’offrande du bateau", detail: "Deren et Métraux ont décrit la cérémonie au cours de laquelle un bateau chargé est offert à Agwe en mer.", src: ["P1", "P2"] },
        { what: "Saint Ulrich", detail: "Les ouvrages de référence associent Agwe à saint Ulrich d’Augsbourg, dont l’image le montre tenant un poisson.", src: ["P58"] },
        { what: "La Sirèn", detail: "La Sirèn, sirène et épouse d’Agwe, est l’un des esprits des eaux les plus populaires ; elle apporte la richesse et la musique.", src: ["P5", "P3"] },
        { what: "La mer comme route de Ginen", detail: "L’océan, demeure d’Agwe, est aussi la route de Ginen, le monde ancestral sous l’eau.", src: ["P18", "P17"] }
      ],
      see: ["p_ginen", "p_chromos"]
    },
    {
      id: "p_simbi",
      name: "Simbi : les sources, les rivières et la magie",
      summary: `<p><b>Simbi</b> est une famille de lwa des eaux douces (sources, rivières, étangs), associés aux serpents, à la guérison et à la connaissance des feuilles et de la magie. Les esprits Simbi sont timides et vivent dans les sources ; d’un enfant qui disparaît près d’une source, on peut dire qu’il a été emmené par Simbi et qu’il reviendra avec un savoir. <b>Simbi Andezo</b> (« dans deux eaux ») vit là où l’eau douce rencontre l’eau salée ; <b>Simbi Makaya</b> est un puissant magicien des rites petwo et kongo. Simbi est souvent un messager entre les esprits.</p>
<p>Le nom et le caractère viennent des <b>bisimbi</b> kongo (au singulier <i>simbi</i>), esprits de l’eau et de la terre dans la religion kongo. Dans la vie paysanne haïtienne, où les sources fournissent l’eau à boire et l’eau d’irrigation, Simbi exprime la valeur sacrée de l’eau.</p>`,
      links: [
        { what: "Issu des bisimbi kongo", detail: "Thompson a identifié Simbi aux bisimbi kongo, esprits locaux de l’eau et de la pierre.", src: ["P12"] },
        { what: "Le premier trait du vèvè", detail: "À la suite de Thompson, une étude récente affirme que le premier trait tracé sur le sol représente « Lord Simbi », d’origine kongo, qui guide les esprits depuis le fond de la mer.", src: ["P26"] },
        { what: "L’eau et la magie", detail: "Métraux et Deren décrivent les esprits Simbi comme les gardiens des sources, liés à la magie et à la guérison.", src: ["P2", "P1"] },
        { what: "Simbi Makaya", detail: "Simbi Makaya, maître de la magie dans les rites petwo/kongo, est honoré dans des sociétés secrètes et dans certains lakou.", src: ["P10", "P9"] },
        { what: "Les sources sacrées", detail: "Les sources et les chutes d’eau sont des lieux vodou majeurs ; les pèlerins se baignent dans les eaux sacrées de Saut-d’Eau.", src: ["P30", "P5"] }
      ],
      see: ["p_kongo", "p_petwo"]
    },
    {
      id: "p_zaka",
      name: "Kouzen Zaka : le lwa paysan",
      summary: `<p><b>Kouzen Zaka</b> (aussi Azaka Mede, Papa Zaka) est le lwa de l’agriculture et du paysan lui-même. Il porte du denim bleu, un chapeau de paille et une <b>makout</b> (sac de paille porté à l’épaule), va pieds nus et fume la pipe. Possédés par lui, les gens parlent comme un campagnard méfiant, s’inquiètent de l’argent et des voleurs de la ville, et mangent des aliments simples : maïs, bananes plantains, légumes bouillis, sucre brut. On l’appelle « cousin » : c’est un membre de la famille, non un seigneur. Son image catholique est <b>saint Isidore</b>, le saint laboureur.</p>
<p>Zaka est l’exemple le plus clair d’un lwa créé ou profondément transformé en Haïti : il incarne la <b>paysannerie indépendante</b> qui s’est développée après la Révolution sur de petites parcelles, avec son travail coopératif (<i>konbit</i>), ses marchés et sa méfiance envers l’État. Ses fêtes suivent le calendrier des récoltes.</p>`,
      links: [
        { what: "Patron de l’agriculture", detail: "Azaka est la divinité patronne de l’agriculture.", src: ["P41"] },
        { what: "Vêtu en paysan", detail: "Thompson écrit que la tenue de Zaka est celle d’un paysan : denim bleu, chapeau de paille et sac ; des artistes comme André Pierre le peignent pieds nus avec une pipe et une makout.", src: ["P42", "P5"] },
        { what: "Le sac comme signature", detail: "Thompson a appelé le sac (alfo, makout) « une signature divine » et fait remonter le mot au nkutu kongo.", src: ["P42"] },
        { what: "Saint Isidore", detail: "Une chromolithographie de saint Isidore « évoque Kouzen Zaka » ; André Pierre disait qu’Azaka équivaut à saint Isidore dans l’Église ; Brown relève la même association.", src: ["P42", "P3"] },
        { what: "Un esprit paysan haïtien", detail: "Brown et Métraux décrivent le parler rural de Zaka, sa gourmandise et sa méfiance envers les citadins, et le lisent comme un portrait du paysan haïtien.", src: ["P3", "P2"] },
        { what: "La société paysanne après l’indépendance", detail: "Les chercheurs relient le caractère de Zaka à la petite paysannerie et au système du lakou qui se sont développés après 1804.", src: ["P9", "P10"] }
      ],
      see: ["p_sosyete_lakou", "p_ibo"]
    },
    {
      id: "p_loko_ayizan",
      name: "Loko et Ayizan : le premier prêtre et la première prêtresse",
      summary: `<p><b>Loko</b> et <b>Ayizan</b> sont les patrons du sacerdoce. Loko, lwa des arbres et des feuilles qui guérissent, est considéré comme le premier oungan ; il vit dans des arbres comme le <b>mapou</b> (fromager), le <i>poto mitan</i> naturel du lakou. <b>Ayizan</b>, sa partenaire, est la première manbo, gardienne de l’initiation, des lieux publics et du <b>marché</b>. Son emblème est la palme effilochée (<i>fran</i>, <i>ayizan</i>) que portent les initiés pendant le kanzo.</p>
<p>Les deux noms viennent du fon : <i>Loko</i> fait partie des noms fon et yoruba des esprits des arbres (souvent liés à l’arbre iroko), et l’<i>Ayizã</i> fon est un esprit de la terre et du marché. Leur importance montre que le sacerdoce haïtien lui-même est compris comme un héritage africain, et le patronage des marchés par Ayizan relie le vodou au monde des marchandes qui font vivre l’économie haïtienne.</p>`,
      links: [
        { what: "Loko : esprit des arbres", detail: "L’élément loko entre dans les noms des « esprits des arbres » fon et yoruba (atinmɛ vodún).", src: ["P14"] },
        { what: "Ayizan, de l’Ayizã fon", detail: "Ayizan correspond à l’Ayizã fon.", src: ["P14"] },
        { what: "Patrons de l’initiation", detail: "Loko et Ayizan président à l’initiation du kanzo ; la palme d’Ayizan est un symbole central de l’initié.", src: ["P2", "P1"] },
        { what: "Le mapou comme poto mitan", detail: "Dans le lakou, le péristyle est centré sur un mapou sacré, « le lien, le poto mitan entre le monde des esprits et la terre ».", src: ["P44"] },
        { what: "Ayizan et le marché", detail: "Ayizan protège les marchés et les espaces publics, ce qui relie le sacerdoce aux marchandes d’Haïti.", src: ["P4", "P5"] },
        { what: "Une clochette pour Papa Loko", detail: "Des collections de musées conservent des hochets et des clochettes rituels consacrés à Papa Loko, utilisés par les prêtres.", src: ["P51"] }
      ],
      see: ["p_kanzo", "p_ounfo", "p_oungan_manbo"]
    },
    {
      id: "p_bawon",
      name: "Bawon Samdi : seigneur du cimetière",
      summary: `<p><b>Bawon Samdi</b> (Baron Samedi) est le chef des Gede et le gardien du cimetière. Dans chaque cimetière haïtien, on dit que le premier homme enterré devient la manifestation du Bawon ; sa croix, la <b>kwa Bawon</b>, se dresse dans le cimetière et reçoit bougies et offrandes. Il porte un chapeau haut de forme, une redingote noire et des lunettes noires, et apparaît sous plusieurs formes (Bawon Samdi, Bawon Lakwa, Bawon Simityè, Bawon Kriminèl).</p>
<p>Le Bawon décide qui meurt et qui vit ; on l’invoque pour guérir les mourants et, dans les accusations de sorcellerie, pour « envoyer » les morts contre quelqu’un, ce qui explique sa réputation redoutable. Il est aussi sage, et c’est un farceur qui se moque de ceux qui se prennent trop au sérieux.</p>`,
      links: [
        { what: "Père des morts", detail: "Bawon Samdi est le père des esprits des morts, savant dans la connaissance des morts, avec pour symboles le squelette, le cercueil, la croix noire et les outils agricoles.", src: ["P27"] },
        { what: "Le premier homme enterré", detail: "On dit que le premier homme enterré dans un cimetière devient la manifestation de Bawon Samdi, gardien du cimetière.", src: ["P27"] },
        { what: "Haut-de-forme et lunettes noires", detail: "Il porte des lunettes noires et un haut-de-forme, a un gros appétit et boit des alcools pimentés.", src: ["P27"] },
        { what: "La Fèt Gede sur sa tombe", detail: "En 2021, à Port-au-Prince, des fêtards ont entouré la tombe de la première personne enterrée dans le cimetière principal, qui passe pour abriter Baron Samedi.", src: ["P28"] },
        { what: "Guérisseur et juge", detail: "Métraux décrit les appels au Bawon pour sauver les malades et la peur des « expéditions » de morts dans la sorcellerie.", src: ["P2"] }
      ],
      see: ["p_gede", "p_brigitte", "p_bokor", "h10"]
    },
    {
      id: "p_brigitte",
      name: "Grann Brijit : mère du cimetière",
      summary: `<p><b>Grann Brijit</b> (Gran Brigitte, Manman Brijit) est l’épouse de Bawon Samdi et une mère des Gede. Dans chaque cimetière, on dit que la première femme enterrée devient sa manifestation. Elle est âgée, sévère et puissante, juge en matière de justice et de mort ; dans certaines maisons, elle est associée aux arbres et aux pierres du cimetière.</p>
<p>Son nom rappelle la sainte catholique Brigitte ; la manière dont ce nom est entré dans l’usage haïtien, et à quelle époque, n’est pas documentée, et les affirmations d’une origine irlandaise ou écossaise précise dans la littérature populaire doivent être accueillies avec prudence. Comme le Bawon, elle reflète la conviction haïtienne que les morts gardent une place dans la communauté et que l’on peut leur demander justice.</p>`,
      links: [
        { what: "La première femme enterrée", detail: "La première femme enterrée dans un cimetière devient la manifestation de l’épouse de Bawon Samdi, Gran Brijit.", src: ["P27"] },
        { what: "Mère des Gede", detail: "Métraux et Brown comptent Grann Brijit parmi les chefs de la famille Gede.", src: ["P2", "P3"] },
        { what: "La justice venue des morts", detail: "On fait appel au Bawon et à Brijit pour obtenir justice et protection, surtout en matière de mort et de torts subis.", src: ["P2", "P10"] },
        { what: "Fèt Gede", detail: "Elle est honorée avec les Gede lors de la fête des 1er et 2 novembre dans les cimetières.", src: ["P16", "P28"] },
        { what: "Une origine du nom incertaine", detail: "Son nom ressemble à celui de sainte Brigitte, mais aucune étude citée ici ne documente comment il est entré dans le vodou ; les affirmations populaires d’une origine européenne doivent être tenues pour non prouvées.", src: ["P27", "P4"] }
      ],
      see: ["p_bawon", "p_gede"]
    },
    {
      id: "p_desalin",
      name: "Desalin : le fondateur devenu lwa",
      summary: `<p>Jean-Jacques <b>Dessalines</b>, chef de la dernière guerre de l’indépendance et premier dirigeant d’Haïti indépendante (1804-1806), est l’une des seules figures politiques à avoir été intégrées au panthéon vodou. Sous le nom de <b>Papa Desalin</b> ou <b>Desalin Ogou</b>, il est servi dans certaines maisons comme un lwa guerrier associé à la famille Ogou et à la nation Nago. Des chants invoquent « Desalin » comme le libérateur, parfois comme celui qui fut trahi et assassiné au Pont-Rouge en 1806.</p>
<p>Joan Dayan soutient que, dans le vodou, Dessalines a été « apothéosé mais non purgé de son incohérence » : l’esprit garde la mémoire à la fois de sa force libératrice et de sa violence. Sa transformation en lwa montre comment le vodou maintient vivante l’histoire nationale dans la mémoire et le rituel, indépendamment de la commémoration officielle.</p>`,
      links: [
        { what: "Presque seul au panthéon", detail: "Deborah Jenson note que Dessalines est « l’une des seules figures politiques à avoir été intégrées au panthéon vodou » (p. 618).", src: ["P15"] },
        { what: "Papa Desalin, Desalin Ogou", detail: "Dayan associe Papa Desalin et Desalin Ogou à l’esprit du guerrier ; Dessalines a été « apothéosé mais non purgé de son incohérence ».", src: ["P15", "P11"] },
        { what: "Nago et Ogou", detail: "La tradition haïtienne, recueillie par Emmanuel C. Paul, affirme que Dessalines était Nago et que son dieu principal était un Ogou.", src: ["P15"] },
        { what: "Le point de vue de Rigaud", detail: "Milo Rigaud (1953) a écrit qu’Ogou Chango, le plus puissant des Nagos, communiqua à Dessalines l’ardeur du guerrier.", src: ["P15", "P6"] },
        { what: "« Empereur Dessalines O ! »", detail: "Louis Mars a cité la transcription, par Lorimer Denis, d’une cérémonie vodou des années 1930 au cours de laquelle Dessalines est acclamé comme empereur dans un chant.", src: ["P15"] },
        { what: "Une mémoire hors de l’État", detail: "Dayan montre comment le rituel vodou a préservé une mémoire populaire complexe de Dessalines, à des époques où les élites le minimisaient.", src: ["P11"] }
      ],
      people: ["dessalines"],
      see: ["p_ogou", "p_nago", "p_songs", "h4"]
    },
    {
      id: "p_oungan_manbo",
      name: "Oungan et manbo : prêtres et prêtresses",
      summary: `<p>Un <b>oungan</b> (houngan) est un prêtre vodou, une <b>manbo</b> (mambo) une prêtresse. Ces deux titres sont portés par des initiés complets qui dirigent les cérémonies, consultent les lwa, soignent, accomplissent les initiations et les funérailles, et donnent des conseils. Femmes et hommes ont le même rang : le vodou est l’une des rares religions où le clergé féminin est l’égal du clergé masculin, et les manbo occupent une place particulièrement importante dans les villes et dans la diaspora.</p>
<p>Il n’existe <b>pas de hiérarchie centrale</b> ni de doctrine unique : chaque prêtre ou prêtresse dirige son propre temple et sa propre société, et l’autorité vient de la lignée d’initiation, du savoir et de la réputation de guérisseur. Le mot <i>oungan</i>, comme <i>ounsi</i> et <i>ounfò</i>, vient du vocabulaire rituel fon du Bénin. Les prêtres sont aussi des figures respectées (et parfois redoutées) de la communauté, médiateurs dans les conflits familiaux et dans la politique locale.</p>`,
      links: [
        { what: "Définitions", detail: "Oungan signifie prêtre vodou, manbo prêtresse vodou.", src: ["P21"] },
        { what: "Pas de hiérarchie centrale", detail: "Les manbo et les oungan dirigent des « sociétés » locales ; il n’y a pas de hiérarchie centralisée.", src: ["P16"] },
        { what: "Un vocabulaire fon", detail: "De nombreux termes désignant le clergé (oungan, ounsi, ounfò) sont d’origine fon ; Hebblethwaite fait remonter le vocabulaire du vodou asogwe au golfe du Bénin.", src: ["P14"] },
        { what: "L’égalité des sexes", detail: "Le portrait que Brown fait de Mama Lola montre que l’autorité d’une manbo est égale à celle d’un oungan, enracinée dans la famille et la guérison.", src: ["P3"] },
        { what: "Guérisseurs et conseillers", detail: "Métraux décrit l’oungan comme médecin, devin, conseiller et organisateur des fêtes communautaires.", src: ["P2"] },
        { what: "Le pouvoir et l’État", detail: "Ramsey montre comment l’autorité des prêtres a été façonnée par les lois contre les « sortilèges », et comment l’État les a à la fois réprimés et courtisés.", src: ["P10"] }
      ],
      see: ["p_kanzo", "p_ounsi_laplas", "p_bokor", "h11"]
    },
    {
      id: "p_ounsi_laplas",
      name: "Ounsi, laplas et le personnel du temple",
      summary: `<p>Autour du prêtre se tient une équipe. Les <b>ounsi</b>, surtout des femmes vêtues de blanc, sont des initiées qui chantent, dansent, cuisinent, prennent soin des autels et sont souvent possédées ; le chœur des ounsi forme le cœur d’une cérémonie. L’<b>oungenikon</b> (ou <i>ounjenikon</i>) mène les chants avec un hochet ou une clochette. Le <b>laplas</b> (du français <i>la place</i>, « commandant de la place ») porte le sabre rituel et dirige les saluts, encadré par deux porte-drapeaux (<i>pòtdrapo</i>). Les tambourineurs (<i>ountògi</i>) forment un groupe spécialisé. Certaines sociétés emploient des titres comme « reine » (<i>larenn</i>) et des grades de style militaire.</p>
<p>Cette structure reflète à la fois les rituels des cours africaines et les parades militaires coloniales, et elle donne aux simples membres, surtout aux femmes pauvres, des rôles reconnus, une discipline et du prestige.</p>`,
      links: [
        { what: "Ounsi", detail: "Un ou une ounsi est un homme ou une femme qui a suivi les rites d’initiation et assiste l’oungan ou la manbo.", src: ["P21"] },
        { what: "L’origine fon d’ounsi", detail: "Comme oungan et ounfò, le terme ounsi appartient au vocabulaire rituel d’origine fon caractéristique de la tradition asogwe.", src: ["P14", "P2"] },
        { what: "Le laplas et les drapeaux", detail: "Métraux décrit le laplas avec son sabre et les porte-drapeaux qui saluent les tambours, le poto mitan et le prêtre.", src: ["P2"] },
        { what: "Les tambourineurs", detail: "Les tambourineurs rituels, les ountògi, sont des spécialistes qui ont leur propre initiation.", src: ["P16", "P2"] },
        { what: "Le meneur de chants", detail: "Les cérémonies sont une suite de chants et de danses au son des tambours, avec un meneur et un chœur qui lui répond.", src: ["P41", "P2"] },
        { what: "Des échos militaires", detail: "Métraux a relevé dans les sociétés de temple des titres et des saluts qui font écho aux grades et aux parades militaires.", src: ["P2"] }
      ],
      see: ["p_oungan_manbo", "p_drapo", "p_drums"]
    },
    {
      id: "p_kanzo",
      name: "L’initiation : kanzo, sou pwen, asogwe",
      summary: `<p>L’initiation (<b>kouche</b>, « se coucher ») a lieu dans une pièce isolée, le <b>djevo</b>, où les candidats restent environ sept jours. L’étape la plus connue est le <b>kanzo</b>, qui comprend une épreuve du feu au cours de laquelle les mains et les pieds des initiés sont mis en contact avec de la nourriture bouillante ou des pots brûlants, sans dommage ; elle fait de la personne un <b>ounsi kanzo</b>. Les grades supérieurs sont le <b>sou pwen</b> (« sous la pointe »), où l’initié reçoit la protection d’un lwa particulier, et l’<b>asogwe</b>, le grade le plus élevé, qui confère l’<b>ason</b> et le droit de diriger en tant qu’oungan ou manbo à part entière. Les membres non initiés sont <i>bosal</i> (« sauvages », non domptés), mot qui désignait autrefois les esclaves nés en Afrique.</p>
<p>La plupart des personnes qui servent les lwa <b>ne sont pas initiées</b> : l’initiation coûte cher et on l’entreprend quand les esprits l’exigent ou par vocation. Les lignées d’initiation assurent au vodou sa continuité à travers les générations et dans la diaspora.</p>`,
      links: [
        { what: "Sept jours dans le djevo", detail: "L’initiation (kouche, ou kanzo) comporte environ sept jours d’isolement dans la chambre du djevo.", src: ["P19"] },
        { what: "L’asogwe confère l’ason", detail: "Hebblethwaite décrit l’asogwe comme l’initiation qui confère l’ason (hochet sacré).", src: ["P14"] },
        { what: "L’épreuve du feu", detail: "Métraux et Deren ont décrit le rite du feu qui fait partie de l’initiation du kanzo.", src: ["P2", "P1"] },
        { what: "Des pake sur l’autel", detail: "Pendant l’initiation, des pake (paquets) sont confectionnés et placés sur l’autel de l’initié pour représenter les lwa protecteurs.", src: ["P21"] },
        { what: "Le sou pwen et le pwen", detail: "Un pwen est un pouvoir surnaturel ou une force protectrice symbolisée par un objet ; le grade sou pwen place l’initié sous une telle « pointe ».", src: ["P21", "P3"] },
        { what: "Une initiation à Brooklyn", detail: "Brown documente les initiations de Mama Lola et la transmission du sacerdoce dans la diaspora.", src: ["P3"] },
        { what: "Des traditions différentes", detail: "Les lignées lakou, makout et asogwe diffèrent : tout le vodou haïtien n’utilise pas l’ason ni les grades asogwe.", src: ["P14"] }
      ],
      see: ["p_ason", "p_loko_ayizan", "p_paket_govi"]
    },
    {
      id: "p_ounfo",
      name: "L’ounfò : temple, péristyle, poto mitan",
      summary: `<p>L’<b>ounfò</b> (hounfort, le temple ; mot d’origine fon) comprend généralement deux parties. Le <b>péristyle</b> (<i>peristil</i>) est une salle couverte, ouverte sur les côtés, au sol de terre battue ou de ciment, où ont lieu les tambours, les danses et la possession. En son centre se dresse le <b>poto mitan</b>, un poteau décoré autour duquel tournent les danses et le long duquel, dit-on, descendent les lwa ; des vèvè sont tracés autour de sa base. Derrière se trouvent les pièces du sanctuaire (<i>badji</i>, <i>kay mistè</i>) avec les autels (<i>pe</i>) qui portent govi, bouteilles, images de saints, ason, drapeaux et offrandes, ainsi que le djevo pour l’initiation.</p>
<p>À la campagne, le péristyle peut se trouver près d’un <b>mapou</b> sacré, le poto mitan naturel d’un lakou. Les murs des temples étaient souvent peints de lwa ; beaucoup ont été détruits pendant la campagne « antisuperstitieuse » menée par l’Église catholique en 1941-1942.</p>`,
      links: [
        { what: "Ounfò et péristyle", detail: "L’ounfò est le temple vodou ; le péristyle est une annexe qui ressemble à un grand hangar ouvert sur les côtés.", src: ["P21"] },
        { what: "Le poto mitan", detail: "Le poto mitan est « l’axe autour duquel tout se passe » ; les lwa descendent le long de ce poteau.", src: ["P21", "P19"] },
        { what: "Le mapou dans le lakou", detail: "Dans le lakou, le péristyle est centré sur un mapou, lien entre le monde des esprits et la terre.", src: ["P44"] },
        { what: "Des péristyles peints détruits", detail: "La campagne antisuperstitieuse des années 1940, menée par l’Église catholique et le gouvernement Lescot, a détruit des péristyles que des artistes avaient décorés.", src: ["P52"] },
        { what: "Les autels", detail: "Métraux et Brown décrivent des autels de sanctuaire encombrés de govi, de bouteilles, d’images de saints et d’objets destinés à chaque lwa.", src: ["P2", "P3"] },
        { what: "Un axe cosmique", detail: "Desmangles interprète le poto mitan comme l’axe reliant le monde des vivants au monde des lwa, traversé par le chemin horizontal des eaux.", src: ["P4"] }
      ],
      people: ["lescot"],
      see: ["p_veve", "p_sosyete_lakou", "p_loko_ayizan", "h9"]
    },
    {
      id: "p_sosyete_lakou",
      name: "Sosyete et lakou : des communautés de service",
      summary: `<p>Le vodou s’organise en deux grands types de communautés. Le <b>lakou</b> est l’enclos rural de la famille élargie (cour, maisons, champs, cimetière, sanctuaire) dont les membres servent des lwa et des ancêtres hérités sous l’autorité d’un chef de famille (<i>chèf lakou</i> ou <i>sèvitè</i>). Les célèbres « grands lakou » des environs des <b>Gonaïves</b> (Souvenance, Soukri Danach, Nan Badjo) sont des centres de pèlerinage, chacun conservant un rite africain distinct.</p>
<p>La <b>sosyete</b> (société) est une communauté de temple réunie autour d’un prêtre, typique des villes, de Port-au-Prince et de la diaspora. Les membres y sont liés par l’initiation plutôt que par le sang. Les deux formes assurent l’entraide, la guérison, le règlement des conflits et la vie festive. Le déclin du lakou avec le morcellement des terres et la migration, et l’essor des sosyete urbaines, reflètent la transformation sociale d’Haïti depuis le XIXe siècle.</p>`,
      links: [
        { what: "La terre, la famille et les esprits", detail: "Le lakou réunit exploitation agricole, habitations, lieu de culte commun et cimetière familial ; le chef lakou y fait office de prêtre.", src: ["P44"] },
        { what: "Les grands lakou des Gonaïves", detail: "Les lakou les plus anciens sont dirigés par un sèvitè ou une manbo ; Souvenance (dahoméen), Soukri Danach (kongo) et Nan Badjo (nago, plus de 200 ans) conservent chacun un rite.", src: ["P14"] },
        { what: "Des sociétés autour d’un prêtre", detail: "Le vodou s’organise en « sociétés » locales dirigées par un oungan ou une manbo, sans autorité centrale.", src: ["P16"] },
        { what: "Lakou, makout, asogwe, sosyete", detail: "Hebblethwaite distingue lakou, makout, asogwe et sosyete comme différentes formes d’organisation du vodou.", src: ["P14"] },
        { what: "La diaspora", detail: "Brown montre une sosyete qui fonctionne à Brooklyn, reliant New York et Haïti.", src: ["P3"] },
        { what: "Des liens internationaux", detail: "Les lakou de Souvenance, Badjo et Soukri ont reçu en 2017 une délégation des dirigeants du vodun béninois.", src: ["P43"] }
      ],
      see: ["p_lemo", "p_ounfo", "p_zaka", "h13"]
    },
    {
      id: "p_veve",
      name: "Vèvè : les dessins rituels",
      summary: `<p>Un <b>vèvè</b> est un dessin symbolique d’un lwa tracé sur le sol, généralement avec de la farine de maïs, de la cendre ou d’autres poudres, au début d’une cérémonie. Le prêtre ou un initié laisse couler la poudre entre le pouce et les doigts pour dessiner des cœurs pour Ezili, des serpents pour Danbala, des croix et des cercueils pour Bawon, des sabres et des drapeaux pour Ogou. Les offrandes et les sacrifices sont déposés sur le vèvè, qui est ensuite effacé par les pieds des danseurs : il appelle et « fixe » l’esprit pour le temps du rituel.</p>
<p>Leur origine est <b>débattue</b>. Les chercheurs évoquent les dessins au sol fon à l’huile de palme ou à la poudre, les cosmogrammes kongo, et certains des pratiques taïnos ou arawaks ; de nombreux motifs montrent aussi des éléments décoratifs européens (ferronnerie, broderie, héraldique). Milo Rigaud a publié des interprétations ésotériques que d’autres jugent spéculatives. Les vèvè sont aujourd’hui un emblème visuel national utilisé par les peintres, les designers et dans la vie publique.</p>`,
      links: [
        { what: "Farine de maïs ou cendre", detail: "Les vèvè sont des dessins géométriques représentant les lwa, tracés sur le sol de terre du péristyle avec de la farine de maïs ou de la cendre.", src: ["P25"] },
        { what: "Leur fonction", detail: "Ils attirent l’énergie spirituelle vers un lwa ou depuis un lwa ; on y dépose les offrandes et les sacrifices.", src: ["P25"] },
        { what: "Le Dahomey et l’Afrique centrale", detail: "Des dessins au sol à l’huile de palme existaient au Dahomey, et des emblèmes semblables en Afrique centrale ; la pratique haïtienne pourrait être née de leur convergence.", src: ["P25"] },
        { what: "Une lecture kongo", detail: "Une thèse récente, s’appuyant sur Thompson, soutient que les vèvè expriment la cosmologie bakongo de la communication avec les morts.", src: ["P26", "P12"] },
        { what: "Taïno ou arawak ?", detail: "Certains chercheurs évoquent une pratique semblable chez les Taïnos et les Arawaks ; cela reste une hypothèse.", src: ["P25"] },
        { what: "Les lectures ésotériques de Rigaud", detail: "Milo Rigaud a interprété les vèvè à travers un symbolisme ésotérique ; d’autres chercheurs accueillent ses lectures avec prudence.", src: ["P6", "P9"] },
        { what: "Chaque lwa a son vèvè", detail: "Chaque lwa a un vèvè complexe qui rappelle ses caractéristiques.", src: ["P41", "P21"] }
      ],
      see: ["p_ounfo", "p_kongo", "p_endyen"]
    },
    {
      id: "p_ason",
      name: "L’ason : le hochet sacré du prêtre",
      summary: `<p>L’<b>ason</b> (asson) est un hochet fait d’une calebasse recouverte d’un filet de perles et de vertèbres de serpent, souvent accompagné d’une petite clochette. Avec lui, le prêtre appelle les lwa, dirige les tambourineurs et les chants, et salue les esprits ; « prendre l’ason » (<i>pran ason</i>) signifie devenir prêtre à part entière, au grade <b>asogwe</b>. Les couleurs et le nombre des perles représentent souvent différents lwa.</p>
<p>L’ason est identifié à la tradition <b>rada</b> et à son héritage dahoméen, et sa forme même rappelle les hochets rituels fon. Les cérémonies petwo utilisent souvent le <i>tcha-tcha</i> à sa place, et certaines lignées, notamment les lakou et les traditions du Nord, travaillent sans ason du tout. Un autre point de vue, défendu par certains musicologues haïtiens, voit dans le hochet-calebasse un héritage taïno, puisque les hochets (<i>maracas</i>) étaient au cœur du rituel taïno : rappel qu’un même objet peut porter plusieurs histoires.</p>`,
      links: [
        { what: "Il appelle les lwa dans les rites rada", detail: "L’ason est le hochet sacré qu’utilisent les oungan et les manbo pour appeler les lwa pendant les cérémonies rada.", src: ["P21"] },
        { what: "Insigne de l’asogwe", detail: "L’initiation asogwe confère l’ason.", src: ["P14"] },
        { what: "Des perles pour les lwa", detail: "Un ason conservé dans un musée porte des perles aux couleurs d’Ezili, de Danbala, de Zaka, de Freda et de Legba ; chaque combinaison de nombre et de couleur de perles représente un lwa.", src: ["P51"] },
        { what: "Calebasse, perles et vertèbres", detail: "Métraux et Deren décrivent la calebasse couverte de perles et de vertèbres de serpent et son affiliation dahoméenne.", src: ["P2", "P1"] },
        { what: "Le tcha-tcha dans le Petwo", detail: "Les cérémonies petwo utilisent le hochet tcha-tcha plutôt que l’ason.", src: ["P21"] },
        { what: "Un hochet taïno ?", detail: "L’ethnomusicologue Eddy Lubin mentionne des instruments taïnos, comme le hochet, encore utilisés dans la musique rituelle haïtienne ; l’origine précise de l’ason est donc débattue.", src: ["P41"] },
        { what: "Tout le vodou n’est pas un « vodou de l’ason »", detail: "Les traditions lakou, makout et asogwe diffèrent ; les lignées asogwe se définissent par l’ason.", src: ["P14"] }
      ],
      see: ["p_kanzo", "p_rada", "p_endyen"]
    },
    {
      id: "p_drums",
      name: "Les tambours : la voix de la cérémonie",
      summary: `<p>Les cérémonies vodou sont portées par les <b>tambours</b>. La <b>batterie rada</b> compte trois tambours aux peaux fixées par des chevilles : le grand <b>manman</b> (tambour-mère), le moyen <b>segon</b> et le petit <b>boula</b>, joués avec des baguettes ou avec une baguette et la main ; le boula maintient un motif régulier tandis que le manman et le segon « conversent », et le manman signale l’arrivée des lwa. Une cloche de fer (<i>ogan</i>) marque la mesure. Les tambours <b>petwo et kongo</b> vont par paires, avec des peaux lacées, et se jouent à la main.</p>
<p>Les tambours sont consacrés et « nourris » ; on les considère comme des êtres vivants. Les tambourineurs (<i>ountògi</i>) sont des spécialistes. Les rythmes vodou sous-tendent les bandes rara de rue, les troupes de danse folklorique et, plus tard, la <i>mizik rasin</i> (musique racine), et ont influencé la musique populaire haïtienne en général.</p>`,
      links: [
        { what: "Manman, segon, boula", detail: "Les tambours rada se jouent par groupes de trois tailles (manman, seconde, bula/petit) ; le bula donne un ostinato tandis que les deux autres échangent un dialogue improvisé.", src: ["P24"] },
        { what: "Chevilles et baguettes, lacets et mains", detail: "Les peaux des tambours rada sont fixées par des chevilles et jouées avec des baguettes ; les tambours petro et congo ont des peaux de chèvre lacées et se jouent par paires, à la main.", src: ["P24"] },
        { what: "L’oreille de Danbala", detail: "Une légende dahoméenne dit que les peaux des tambours furent faites de l’oreille de Danbala, si bien que les tambours communiquent directement avec les lwa.", src: ["P24"] },
        { what: "Les tambourineurs", detail: "Les tambourineurs rituels sont appelés ountògi.", src: ["P16"] },
        { what: "Des tambours baptisés", detail: "Métraux a décrit le baptême et le repas des tambours, traités comme des êtres sacrés.", src: ["P2"] },
        { what: "Le rara et la musique racine", detail: "Les tambours et les chants rada et petwo traversent la musique haïtienne ; McAlister montre comment les bandes rara puisent dans les rythmes et les esprits du vodou.", src: ["P41", "P46"] }
      ],
      see: ["p_rada", "p_petwo", "p_songs"]
    },
    {
      id: "p_songs",
      name: "Les chants : prière, histoire et langage",
      summary: `<p>Une cérémonie vodou est une longue suite de <b>chants</b>, chacun adressé à un lwa, chantés en appel et réponse entre un meneur (oungenikon) et le chœur des ounsi. La plupart sont en créole haïtien, mêlé de <b>langaj</b>, des mots rituels d’origine fon, yoruba et kongo dont le sens s’est en partie perdu. Les chants saluent les esprits, demandent de l’aide, se plaignent des difficultés, racontent des histoires et portent un commentaire social et politique.</p>
<p>Transmis oralement, les chants sont une archive vivante : les linguistes y retrouvent des mots africains, et les historiens la mémoire de l’esclavage, de Ginen, de la Révolution et de Dessalines. Enregistrés depuis les années 1930 (par Herskovits, Lomax, Deren et d’autres), ils ont façonné la littérature et la musique haïtiennes.</p>`,
      links: [
        { what: "Des mots africains dans les chants", detail: "Les travaux de linguistique historique de Hebblethwaite retracent le vocabulaire fon, yoruba et kongo dans les noms et les chants du vodou haïtien.", src: ["P14"] },
        { what: "Ayibobo", detail: "Le cri joyeux Ayibobo caractérise le rite rada et vient du golfe du Bénin.", src: ["P14"] },
        { what: "Chants et danses au son des tambours", detail: "Une cérémonie consiste en une série de chants et de danses accompagnés par les tambours.", src: ["P41"] },
        { what: "Dessalines dans les chants", detail: "Une transcription par Lorimer Denis d’une cérémonie vodou des années 1930, citée par Louis Mars, honore Dessalines comme empereur.", src: ["P15"] },
        { what: "Le chant comme théologie", detail: "Deren et Brown utilisent les chants comme textes premiers de la théologie et de l’éthique vodou.", src: ["P1", "P3"] },
        { what: "Un patrimoine enregistré", detail: "Des enregistrements de terrain comme Vodun: Rada Rite for Erzulie de Verna Gillis (Folkways, 1975, enregistré à Mariani) documentent la musique rituelle.", src: ["P24"] }
      ],
      see: ["p_drums", "p_desalin"]
    },
    {
      id: "p_possession",
      name: "La possession : le lwa monte son « cheval »",
      summary: `<p>Dans la possession, un lwa « <b>monte</b> » (<i>monte</i>) une personne, qui devient son <b>chwal</b> (« cheval »). On considère que l’esprit propre de la personne se met de côté ; c’est pourquoi le cheval n’est pas tenu pour responsable de ce que le lwa dit ou fait, et ne se souvient généralement de rien. La communauté reconnaît le lwa à son comportement, à sa voix, à ses gestes et à ses demandes ; on l’habille de ses couleurs, on le salue, on lui donne sa boisson et on le consulte.</p>
<p>La possession est le cœur du vodou : le moment où les esprits sont physiquement présents pour conseiller, guérir, gronder, plaisanter et danser avec les leurs. Les chercheurs, de Deren et Métraux à Brown, rejettent l’ancienne vision coloniale et psychiatrique de la possession comme hystérie et la décrivent comme une expérience religieuse apprise et culturellement structurée, dotée de fonctions sociales, permettant par exemple aux sans-voix de parler à travers le lwa.</p>`,
      links: [
        { what: "Le cavalier et le cheval", detail: "Le lwa monte le fidèle, appelé chwal (cheval), qui est alors chevauché par l’esprit.", src: ["P19", "P3"] },
        { what: "La présence du lwa", detail: "La possession manifeste la présence incarnée du lwa dans le fidèle en transe.", src: ["P16"] },
        { what: "Une communication tangible", detail: "Par la possession, les lwa communiquent de manière tangible avec les gens.", src: ["P41"] },
        { what: "Le gwo bonnanj se met de côté", detail: "Deren et Métraux expliquent que le lwa déplace le gwo bonnanj de la personne pendant la possession.", src: ["P1", "P2"] },
        { what: "L’expérience de Deren elle-même", detail: "Deren, cinéaste qui fut elle-même possédée par Ezili, a décrit cette expérience de l’intérieur dans Divine Horsemen.", src: ["P1"] },
        { what: "Pas une pathologie", detail: "Métraux et les anthropologues après lui ont traité la possession comme un rôle religieux codifié plutôt que comme une maladie mentale.", src: ["P2", "P7"] }
      ],
      see: ["p_nanm", "p_lwa"]
    },
    {
      id: "p_offerings",
      name: "Offrandes et sacrifices",
      summary: `<p>Servir les lwa, c’est les <b>nourrir</b>. Chaque esprit a ses aliments et ses boissons : des aliments blancs pour Danbala, des sucreries et du parfum pour Freda, du rhum et du rouge pour Ogou, du maïs et des bananes plantains pour Zaka, du kleren pimenté pour Gede. Les offrandes sont déposées sur le vèvè, sur les autels, aux carrefours, dans les rivières, à la mer ou dans les cimetières.</p>
<p>Les grandes cérémonies comportent des <b>sacrifices d’animaux</b> : poulets, chèvres, parfois un cochon (pour les esprits petwo) ou un taureau. L’animal est présenté à l’esprit, consacré, tué, et sa viande est <b>cuite et mangée</b> par la communauté, certaines parties étant réservées aux lwa. Comme le sacrifice dans l’ancien Israël, en Grèce ou dans de nombreuses religions africaines, c’est un repas partagé qui scelle le lien entre les humains et les esprits. Les animaux coûtant cher, les grands sacrifices sont rares et souvent préparés par les familles pendant des années.</p>`,
      links: [
        { what: "De la nourriture pour chaque lwa", detail: "Métraux et Brown énumèrent les aliments, les boissons et les couleurs caractéristiques offerts à chaque lwa.", src: ["P2", "P3"] },
        { what: "Des offrandes sur le vèvè", detail: "Les offrandes et les sacrifices sont déposés sur le vèvè d’un lwa.", src: ["P25"] },
        { what: "Des offrandes à Plaine-du-Nord", detail: "Les pèlerins jettent des fleurs, du rhum, des bougies et de la viande dans le bassin de boue sacré d’Ogou.", src: ["P29"] },
        { what: "Des offrandes au cimetière", detail: "À la Fèt Gede, on laisse de la nourriture, du café et de l’argent sur les tombes.", src: ["P28"] },
        { what: "Le sacrifice comme communion", detail: "Métraux et Desmangles décrivent le sacrifice comme un repas consacré au cours duquel la communauté mange avec les lwa.", src: ["P2", "P4"] },
        { what: "Réciprocité", detail: "Les offrandes s’inscrivent dans un cycle d’échange : les gens nourrissent les lwa, les lwa les protègent et les aident.", src: ["P19", "P3"] }
      ],
      see: ["p_sevi", "p_veve"]
    },
    {
      id: "p_paket_govi",
      name: "Pakèt Kongo et govi : des réceptacles de puissance",
      summary: `<p>Deux catégories d’objets « contiennent » une puissance spirituelle. Le <b>pakèt Kongo</b> est un paquet de tissu, souvent noué de rubans et surmonté de plumes ou de paillettes, rempli de terre, de feuilles, de poudres et d’autres ingrédients ; il protège une personne ou une maison et se confectionne surtout pendant l’initiation. Il prolonge la tradition kongo des <i>minkisi</i>, paquets et figures dans lesquels agissent des esprits.</p>
<p>Un <b>govi</b> est une jarre d’argile, parfois une bouteille ou une calebasse, dans laquelle peut résider un lwa ou l’esprit d’un mort. Après la cérémonie qui retire le mort « de sous l’eau », l’esprit peut être logé dans un govi conservé sur l’autel, d’où il peut parler. Ces objets expliquent la présence de jarres, de bouteilles et de paquets sur les autels haïtiens, que les observateurs extérieurs ont pris à tort pour des « fétiches ».</p>`,
      links: [
        { what: "Les minkisi kongo", detail: "Thompson a rattaché les paquets-charmes haïtiens aux minkisi kongo, réceptacles de force spirituelle.", src: ["P12", "P5"] },
        { what: "Confectionnés pendant l’initiation", detail: "Les pake sont confectionnés pendant l’initiation et placés sur l’autel de l’initié pour représenter les lwa protecteurs.", src: ["P21"] },
        { what: "Le govi", detail: "Un govi est une cruche qui contient des esprits et dans laquelle on attire les lwa.", src: ["P21"] },
        { what: "Le réceptacle du mort", detail: "Le govi est une jarre d’argile ou une calebasse consacrée qui contient l’âme d’un mort, enveloppée de blanc et conservée sur l’autel.", src: ["P18"] },
        { what: "La description de Deren", detail: "Deren a décrit le rite célébré un an et un jour après la mort « pour reprendre son âme aux eaux de l’abîme » et la loger dans un govi (Divine Horsemen, p. 46, tel que cité).", src: ["P18", "P1"] },
        { what: "Arts sacrés", detail: "Sacred Arts of Haitian Vodou, dirigé par Cosentino, documente paquets, bouteilles et govi comme des objets d’art à fonction rituelle.", src: ["P5"] }
      ],
      see: ["p_kongo", "p_lemo", "p_kanzo"]
    },
    {
      id: "p_drapo",
      name: "Drapo : les drapeaux pailletés",
      summary: `<p>Chaque société vodou possède des <b>drapeaux</b> rituels (<i>drapo</i>), généralement une paire, portés par des porte-drapeaux sous le commandement du laplas. Au début d’une cérémonie, ils saluent le poto mitan, les tambours et le prêtre. Les drapeaux sont en satin ou en velours couverts de milliers de <b>paillettes</b> et de perles qui forment le vèvè d’un lwa, son emblème ou l’image d’un saint ; on dit que leur scintillement attire les esprits.</p>
<p>Le salut aux drapeaux fait écho aux parades militaires des armées coloniales et révolutionnaires et de l’Haïti indépendante. Depuis le milieu du XXe siècle, des drapeaux pailletés réalisés par des artistes haïtiens connus sont aussi entrés dans les musées et sur le marché de l’art, signe du passage d’objets sacrés dans l’art international.</p>`,
      links: [
        { what: "Le salut aux drapeaux", detail: "Métraux décrit le laplas et les porte-drapeaux qui saluent les points sacrés du péristyle au début du service.", src: ["P2"] },
        { what: "Les drapeaux pailletés comme art sacré", detail: "Sacred Arts of Haitian Vodou, dirigé par Cosentino, consacre des chapitres aux drapeaux et aux bouteilles pailletés.", src: ["P5"] },
        { what: "Dans les collections des musées", detail: "Des musées conservent des drapeaux vodou portant des noms de lwa, comme « Erzilie Danthor », brodés en paillettes.", src: ["P54"] },
        { what: "Des échos militaires", detail: "Métraux a comparé les saluts des drapeaux et du sabre aux honneurs militaires, écho des armées coloniales et haïtiennes.", src: ["P2"] },
        { what: "Les drapeaux et le laplas", detail: "Les drapeaux agissent avec le sabre du laplas dans une garde d’honneur cérémonielle.", src: ["P2", "P1"] }
      ],
      see: ["p_ounsi_laplas", "p_veve"]
    },
    {
      id: "p_chromos",
      name: "Les images de saints : les chromolithographies",
      summary: `<p>Les autels vodou sont remplis d’images en couleur de saints catholiques imprimées en masse, les <b>chromolithographies</b> (« chromos »), chacune lue comme l’image d’un lwa : <b>saint Pierre</b> ou <b>saint Lazare</b> pour Legba, <b>saint Patrick</b> pour Danbala, <b>saint Jacques</b> pour Ogou, la <b>Mater Dolorosa</b> pour Ezili Freda, la <b>Mater Salvatoris</b> et <b>Notre-Dame de Częstochowa</b> pour Ezili Dantò, <b>saint Isidore</b> pour Zaka, <b>saint Ulrich</b> pour Agwe, <b>saints Côme et Damien</b> pour les Marasa. Le lien se fait par des détails de l’image : serpents, épée, cheval, clés, cicatrices, poisson.</p>
<p>La chromolithographie, technique d’impression européenne du XIXe siècle, a rendu ces images bon marché ; Melville Herskovits les a trouvées largement diffusées en Haïti dans les années 1930. On débat pour savoir si l’association des saints et des lwa était un <b>masque</b> destiné à cacher le culte africain aux maîtres ou une véritable <b>synthèse</b> ; Desmangles propose la notion de « symbiose », où les deux systèmes coexistent côte à côte.</p>`,
      links: [
        { what: "Bon marché et répandues dès les années 1930", detail: "Herskovits (American Anthropologist, 1937) a constaté que les chromolithographies de saints étaient largement diffusées en Haïti à l’époque de ses recherches des années 1930 ; aujourd’hui, pratiquement tous les temples en sont ornés.", src: ["P20", "P19"] },
        { what: "Des correspondances de calendrier", detail: "Ogou est fêté à la Saint-Jacques et Danbala à la Saint-Patrick : la fête du saint devient la fête du lwa.", src: ["P16"] },
        { what: "Zaka et saint Isidore", detail: "Thompson note qu’une chromolithographie de saint Isidore évoque Kouzen Zaka.", src: ["P42"] },
        { what: "Les Vierges noires de Dantò", detail: "Dantò est représentée par la Mater Salvatoris et Notre-Dame de Częstochowa.", src: ["P3", "P39"] },
        { what: "Masque ou symbiose ?", detail: "Desmangles rejette une simple théorie du « masque » et décrit le vodou et le catholicisme comme une symbiose de systèmes coexistants.", src: ["P4"] },
        { what: "La « réinterprétation » de Herskovits", detail: "L’étude de Herskovits de 1937 sur les dieux africains et les saints catholiques dans les croyances du Nouveau Monde est devenue l’exposé classique du syncrétisme par réinterprétation.", src: ["P20"] },
        { what: "Les images et la persécution", detail: "Pendant les campagnes antisuperstitieuses, le clergé catholique s’en prenait aux objets vodou, tandis que les images de saints restaient communes aux deux religions.", src: ["P52", "P10"] }
      ],
      see: ["p_lwa", "p_danto", "p_ogou", "h6", "h9"]
    },
    {
      id: "p_dolls",
      name: "Mythe : les « poupées vaudou »",
      summary: `<p>La poupée piquée d’épingles, l’image la plus célèbre du « vaudou », <b>n’est pas une pratique du vodou haïtien</b>. L’idée de nuire à quelqu’un à travers une figurine appartient à de nombreuses cultures, notamment à la magie européenne des images (la « poppet ») et aux figurines d’envoûtement de la Méditerranée antique. Son association avec le « vaudou » a été créée par la <b>culture populaire américaine</b> dans la première moitié du XXe siècle : livres sur Haïti de l’époque de l’occupation (1915-1934), films hollywoodiens à partir de <i>White Zombie</i> (1932), puis le commerce touristique de <b>La Nouvelle-Orléans</b>, qui à partir des années 1960 vendait aux visiteurs des poupées et des souvenirs « vaudou ».</p>
<p>En Haïti, des poupées apparaissent parfois dans le vodou, mais elles sont suspendues aux arbres ou placées près des tombes pour porter des messages aux morts et aux esprits, ou posées sur les autels pour représenter des lwa, et non pour jeter des sorts. Certains chercheurs pensent que l’image de la poupée à épingles résulte aussi d’une mauvaise lecture des figures kongo <i>nkisi nkondi</i>, dans lesquelles on enfonçait des clous pour activer un serment.</p>`,
      links: [
        { what: "Rien à voir avec la pratique réelle", detail: "Le Musée canadien de l’histoire affirme que la poupée piquée d’épingles « n’a cependant rien à voir avec la pratique réelle ».", src: ["P22"] },
        { what: "Comment les poupées sont réellement utilisées", detail: "Des poupées sont parfois utilisées dans le vodou haïtien, placées près des tombes ou suspendues aux arbres comme messages aux morts ou aux ancêtres, et non pour jeter des sorts.", src: ["P22"] },
        { what: "Les clichés de l’occupation", detail: "Pendant l’occupation américaine (1915-1934), des livres et des films destinés au grand public ont associé le vodou à une sorcellerie maléfique.", src: ["P22"] },
        { what: "Les poppets européennes", detail: "L’archéologue Natalie Armitage fait remonter le « mythe de la poupée vaudou » à la magie figurative européenne, avec une possible mauvaise lecture des figures kongo nkisi nkondi.", src: ["P23", "P48"] },
        { what: "Hollywood et la littérature populaire", detail: "Armitage cite Black Bagdad (1933) de John Houston Craige et les films White Zombie (1932) et I Walked with a Zombie (1943) parmi les œuvres qui ont répandu cette image.", src: ["P23", "P48"] },
        { what: "Le tourisme à La Nouvelle-Orléans", detail: "À partir des années 1960, l’industrie touristique de La Nouvelle-Orléans a utilisé le « Voodoo » pour attirer les visiteurs, et les boutiques du Quartier français vendaient tout un attirail ; la poupée n’a pas grand-chose à voir avec le Voodoo de Louisiane ni avec le vodou haïtien.", src: ["P48"] }
      ],
      see: ["p_bokor", "p_zonbi", "h7"]
    },
    {
      id: "p_bokor",
      name: "Bokor et oungan ; le stéréotype de la « magie noire »",
      summary: `<p>Les observateurs extérieurs ont longtemps présenté le vodou comme de la « magie noire ». Les Haïtiens eux-mêmes font une distinction. Un <b>oungan</b> ou une <b>manbo</b> sert les lwa hérités de Ginen « d’une seule main », pour guérir et protéger. Un <b>bokor</b> est un sorcier qui, dit-on, « sert des deux mains » (<i>sèvi ak de men</i>), travaillant pour le bien comme pour le mal contre paiement, avec des esprits « achetés » (<i>lwa achte</i>) plutôt qu’hérités. Dans la pratique, la frontière est floue et contestée : un guérisseur peut être accusé par des rivaux d’être un bokor, et la même personne peut être vue comme l’un et l’autre.</p>
<p>La croyance en la sorcellerie (<i>maji</i>, <i>wanga</i>, <i>expedisyon</i>) existe en Haïti, comme dans la plupart des sociétés, mais elle n’est pas le cœur du vodou, qui concerne surtout la famille, la guérison, les ancêtres et la communauté. La loi haïtienne a longtemps puni les « sortilèges », et ces lois, appliquées de façon sélective, ont criminalisé la pratique religieuse ordinaire.</p>`,
      links: [
        { what: "Une main, deux mains", detail: "Métraux a relevé la distinction entre les prêtres qui servent d’une main et les sorciers qui servent des deux.", src: ["P2"] },
        { what: "Esprits hérités et esprits achetés", detail: "Le Vodou Ginen et les lwa familiaux hérités s’opposent aux esprits « achetés », jugés dangereux.", src: ["P2", "P3"] },
        { what: "Des frontières floues", detail: "Brown et Métraux montrent que les accusations de sorcellerie font partie des conflits sociaux, et que la limite entre guérisseur et sorcier dépend de l’observateur.", src: ["P3", "P2"] },
        { what: "Les lois contre les « sortilèges »", detail: "Ramsey montre comment les lois contre les sortilèges, à partir de 1835, ont criminalisé la religion populaire et ont été appliquées de façon sélective.", src: ["P10"] },
        { what: "Les campagnes antisuperstitieuses", detail: "La campagne des années 1940 menée par l’Église et le gouvernement Lescot a détruit des péristyles et des objets sacrés.", src: ["P52"] },
        { what: "Hurbon sur les stéréotypes", detail: "Laënnec Hurbon analyse comment l’image de la « barbarie » et de la sorcellerie haïtiennes a servi les idéologies coloniales et raciales.", src: ["P8"] }
      ],
      people: ["lescot"],
      see: ["p_ginen", "p_zonbi", "p_pact", "h5", "h9"]
    },
    {
      id: "p_zonbi",
      name: "Le zombi en contexte",
      summary: `<p>Dans la croyance haïtienne, un <b>zonbi</b> peut être un corps sans âme, tiré de la tombe par un sorcier et contraint de travailler comme esclave, ou une âme capturée et gardée dans une bouteille (<i>zonbi nanm</i>). La peur n’est pas d’être attaqué par des zombis, comme dans les films, mais d’<b>en devenir un</b> : perdre sa volonté et être de nouveau asservi, puissant écho de l’histoire de l’esclavage.</p>
<p>Des cas réels ont été étudiés. Wade Davis (1985) a avancé qu’une poudre contenant de la tétrodotoxine tirée du poisson-globe pouvait provoquer un état semblable à la mort ; ses affirmations ont été contestées par d’autres scientifiques. Roland Littlewood et Chavannes Douyon ont étudié trois prétendus zombis dans <i>The Lancet</i> (1997) et ont constaté des maladies mentales, un handicap intellectuel et, dans les cas soumis à des tests ADN, des erreurs d’identité. Le droit pénal haïtien traite depuis longtemps l’emploi de substances qui provoquent une léthargie prolongée comme une tentative de meurtre, et comme un meurtre si la personne est enterrée.</p>`,
      links: [
        { what: "Zombi du corps et zombi de l’âme", detail: "La croyance haïtienne distingue le zombi corporel de l’âme capturée (zonbi nanm, « zombi astral ») dont les sorciers sont censés se servir.", src: ["P18", "P34"] },
        { what: "La peur de l’asservissement", detail: "Ackermann et Gauthier, puis d’autres chercheurs, lisent le zombi comme une figure de l’asservissement et de la perte de la volonté.", src: ["P34", "P11"] },
        { what: "L’hypothèse du poison de Davis", detail: "Wade Davis a soutenu qu’une poudre à base de tétrodotoxine pouvait provoquer une mort apparente ; l’hypothèse reste contestée.", src: ["P35"] },
        { what: "Trois cas dans The Lancet", detail: "Littlewood et Douyon ont examiné trois prétendus zombis en 1997 et ont diagnostiqué une schizophrénie catatonique, un syndrome cérébral organique avec épilepsie et un handicap intellectuel ; des tests ADN ont montré que deux des trois n’étaient pas les défunts pour lesquels on les prenait.", src: ["P33", "P55"] },
        { what: "L’erreur d’identité, explication la plus probable", detail: "Littlewood a conclu que prendre un inconnu errant atteint de maladie mentale pour un parent décédé est l’explication la plus probable dans de nombreux cas.", src: ["P33"] },
        { what: "L’article 246 du Code pénal", detail: "L’article 246 du Code pénal haïtien qualifie de tentative de meurtre par empoisonnement l’emploi de substances produisant un état léthargique prolongé, et de meurtre si la personne a ensuite été enterrée. Ces alinéas ont été ajoutés en 1864 ; le texte n’emploie jamais le mot zombi, lien popularisé par Seabrook (1929) et le film White Zombie (1932).", src: ["P36"] },
        { what: "D’Haïti à Hollywood", detail: "Le zombi de cinéma, à partir de White Zombie (1932), a détaché la figure de son sens haïtien.", src: ["P48", "P22"] }
      ],
      see: ["p_nanm", "p_bokor", "p_dolls", "h7"]
    },
    {
      id: "p_pact",
      name: "Mythe : le « pacte avec le diable » (2010)",
      summary: `<p>Le lendemain du terrible séisme du <b>12 janvier 2010</b>, le télévangéliste américain <b>Pat Robertson</b> a déclaré dans l’émission <i>700 Club</i> que les Haïtiens avaient autrefois « juré un pacte avec le diable » pour être libérés des Français : « Ils ont dit : “Nous te servirons si tu nous libères des Français.” » Il faisait allusion à la cérémonie du <b>Bois-Caïman</b> de 1791.</p>
<p>Cette affirmation relève de la <b>polémique religieuse, non de l’histoire</b>. Les sources de l’époque décrivent le Bois-Caïman comme une cérémonie et un serment d’insurgés, non comme un contrat avec Satan ; « le diable » n’est pas une figure du panthéon vodou. Le récit circule dans certains groupes protestants haïtiens qui veulent « reprendre Haïti au diable », et les chercheurs notent qu’il détourne la responsabilité de la pauvreté d’Haïti de l’esclavage, de l’indemnité de 1825 versée à la France, des interventions étrangères et de la dictature. Ces propos ont été largement condamnés en 2010.</p>`,
      links: [
        { what: "Ce qu’a dit Robertson", detail: "Dans le 700 Club, le lendemain du séisme, il a affirmé que les Haïtiens avaient dit au diable : « Nous te servirons si tu nous libères des Français. »", src: ["P32"] },
        { what: "Le Bois-Caïman pris pour cible", detail: "L’anthropologue Bertin M. Louis Jr. explique que Robertson faisait allusion à la cérémonie du Bwa Kayiman de 1791.", src: ["P31"] },
        { what: "Un récit partagé par certains protestants haïtiens", detail: "Louis a rencontré des protestants haïtiens qui disaient qu’Haïti avait « obtenu sa liberté de la mauvaise manière » et avait été « consacrée au Diable » au Bois-Caïman ; le mouvement d’un pasteur vise à « reprendre Haïti au diable ».", src: ["P31"] },
        { what: "Un bouc émissaire", detail: "Louis soutient que ce récit fait du vodou et des libérateurs des boucs émissaires et détourne l’attention de causes structurelles comme l’indemnité payée à la France et le pillage par la dictature des Duvalier.", src: ["P31"] },
        { what: "Pas de diable dans le panthéon", detail: "Les descriptions savantes de la théologie vodou comprennent un Dieu unique, les lwa et les morts ; Satan est une figure chrétienne projetée sur le vodou.", src: ["P4", "P8"] },
        { what: "Les historiens et le Bois-Caïman", detail: "Les historiens débattent des détails du Bois-Caïman, mais aucun n’appuie l’idée d’un « pacte avec le diable » ; voir la partie historique de cette page.", src: ["P31", "P11"] }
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
