DATA.sci = {
  units: [
    {
      id: "s1",
      t: "La démarche scientifique",
      s: "Questions, hypothèses, variables, tests équitables, données et sécurité au laboratoire",
      goals: [
        "Je sais formuler une hypothèse vérifiable et nommer les variables indépendante, dépendante et contrôlées.",
        "Je sais planifier un test équitable et lire un tableau ou un graphique simple.",
        "Je connais les règles de sécurité de base au laboratoire et je sais pourquoi elles sont importantes."
      ],
      body: `<p>La science est une manière de comprendre le monde en posant des questions et en vérifiant des idées avec des preuves. Les scientifiques suivent un cycle appelé <b>démarche scientifique</b> (ou démarche d'investigation).</p>
<ol>
<li><b>Poser une question</b> que l'on peut tester. Exemple : « Le sel change-t-il la température d'ébullition de l'eau ? »</li>
<li><b>Formuler une hypothèse</b> : une réponse possible que l'on peut vérifier. Souvent sous la forme « Si ... alors ... parce que ... ».</li>
<li><b>Planifier un test équitable</b> et choisir les variables.</li>
<li><b>Recueillir des données</b> : mesurer avec soin, répéter, noter dans un tableau.</li>
<li><b>Analyser</b> : chercher des régularités, tracer un graphique.</li>
<li><b>Conclure</b> : les résultats confirment-ils l'hypothèse ? Que pourrait-on améliorer ?</li>
</ol>
<h4>Les variables</h4>
<table>
<tr><th>Variable</th><th>Ce que c'est</th><th>Question à se poser</th></tr>
<tr><td>Indépendante</td><td>La seule chose que l'on change volontairement</td><td>Qu'est-ce que je fais varier ?</td></tr>
<tr><td>Dépendante</td><td>Ce que l'on mesure (cela dépend du changement)</td><td>Qu'est-ce que je mesure ?</td></tr>
<tr><td>Contrôlées</td><td>Tout ce que l'on garde identique</td><td>Qu'est-ce qui doit rester pareil pour que ce soit juste ?</td></tr>
</table>
<p>Un test est <b>équitable</b> quand on ne change qu'<b>une seule</b> variable et qu'on garde toutes les autres identiques. Ainsi, toute différence dans les résultats vient de ce changement. Répéter l'expérience (au moins 3 fois) et calculer la <b>moyenne</b> rend les résultats plus <b>fiables</b>.</p>
<div class="ex"><b>Exemple 1 : Quel charbon cuit le plus vite ?</b><br>Question : La masse de charbon influence-t-elle le temps pour faire bouillir 1 litre d'eau ?<br>Hypothèse : Si j'utilise plus de charbon, alors l'eau bouillira plus vite, parce que plus de combustible libère plus de chaleur chaque minute.<br>Indépendante : masse de charbon (0,5 kg ; 1 kg ; 1,5 kg). Dépendante : temps d'ébullition (minutes). Contrôlées : même chaudière, même volume d'eau, même température de départ, même réchaud, même sorte de charbon.</div>
<div class="ex"><b>Exemple 2 : Lire des données</b><br>Un élève a mesuré la distance parcourue par une bille lâchée sur des rampes de différentes hauteurs (moyenne de 3 essais).
<table><tr><th>Hauteur de la rampe (cm)</th><th>10</th><th>20</th><th>30</th><th>40</th></tr><tr><td>Distance parcourue (cm)</td><td>52</td><td>98</td><td>151</td><td>203</td></tr></table>
Régularité : plus la rampe est haute, plus la distance est grande. Doubler la hauteur (de 10 à 20 cm) double à peu près la distance. Sur un graphique, la variable indépendante (hauteur) se place sur l'axe horizontal et la variable dépendante (distance) sur l'axe vertical.</div>
<h4>Sécurité au laboratoire</h4>
<ul>
<li>Porter des lunettes de protection pour chauffer ou manipuler des produits ; attacher les cheveux longs.</li>
<li>Ne jamais goûter un produit ni le sentir directement ; ramener l'air vers son nez avec la main.</li>
<li>Diriger un tube à essai chauffé loin des personnes. Ne jamais laisser une flamme sans surveillance.</li>
<li>Signaler tout de suite au professeur un produit renversé, une coupure ou du verre cassé.</li>
<li>Connaître les pictogrammes de danger : inflammable, corrosif, toxique, irritant.</li>
</ul>
<div class="try"><b>À toi.</b> Marie veut savoir si la quantité de lumière influence la croissance des plants de haricot. Elle met 3 plants en plein soleil, 3 à mi-ombre et 3 dans une pièce sombre pendant deux semaines. Nomme la variable indépendante, la variable dépendante et deux variables contrôlées.
<details><summary>Réponse</summary>Indépendante : la quantité de lumière. Dépendante : la hauteur des plants (cm) après deux semaines. Contrôlées (deux au choix) : même variété de haricot, même terre, même taille de pot, même quantité d'eau, même température, même hauteur de départ.</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Mon expérience a prouvé mon hypothèse. » Une seule expérience peut <b>appuyer</b> une hypothèse, pas la prouver pour toujours. Et un résultat qui ne correspond pas à l'hypothèse n'est pas un échec : c'est aussi une preuve utile.</div>`,
      quiz: [
        ["On teste l'effet de la température de l'eau sur la vitesse de dissolution du sucre. Quelle est la variable dépendante ?", ["La température de l'eau", "Le temps de dissolution du sucre", "La sorte de sucre", "La taille du verre"], 1, "La variable dépendante est ce que l'on mesure : le temps de dissolution."],
        ["Pourquoi ne change-t-on qu'une variable à la fois ?", ["Pour gagner du temps", "Pour que l'expérience soit jolie", "Pour pouvoir relier tout changement des résultats à cette variable", "Parce qu'on a peu de matériel"], 2, "Si deux choses changent en même temps, on ne sait pas laquelle a causé le résultat."],
        ["Laquelle est une hypothèse vérifiable ?", ["Les plantes sont belles.", "Si les plantes reçoivent plus d'eau, alors elles grandissent plus, jusqu'à une limite.", "Les plantes sont les meilleurs êtres vivants.", "Les plantes aiment-elles la musique ?"], 1, "Elle nomme un changement et un effet mesurable, donc on peut la tester."],
        ["Pourquoi répéter une mesure trois fois et faire la moyenne ?", ["Pour rendre les résultats plus fiables", "Pour changer la variable indépendante", "Pour agrandir le graphique", "Parce que le premier résultat est toujours faux"], 0, "Les répétitions réduisent l'effet des erreurs au hasard et montrent si les résultats sont constants."],
        ["Tu dois sentir un produit au laboratoire. Quelle est la bonne méthode ?", ["Mettre le nez juste au-dessus du bécher", "Goûter une petite goutte à la place", "Ramener la vapeur vers ton nez avec la main", "Le chauffer d'abord pour que l'odeur soit plus forte"], 2, "On sent ainsi une petite quantité sans respirer une dose forte."]
      ],
      explain: "Explique à un ami ce qu'est un test équitable, avec ton propre exemple tiré de la maison (cuisine, plantes ou sport). Nomme les trois sortes de variables."
    },
    {
      id: "s2",
      t: "La nature particulaire de la matière",
      s: "Particules, états de la matière, changements d'état, diffusion et dilatation",
      goals: [
        "Je sais décrire les solides, les liquides et les gaz avec le modèle particulaire (cinétique).",
        "Je sais expliquer la fusion, l'ébullition, l'évaporation, la condensation et la solidification avec les particules et l'énergie.",
        "Je sais utiliser le modèle particulaire pour expliquer la diffusion et la dilatation."
      ],
      body: `<p>Toute la matière est faite de minuscules <b>particules</b> (atomes, molécules ou ions) toujours en mouvement. C'est le <b>modèle cinétique particulaire</b>. Plus les particules ont d'énergie, plus elles bougent vite. La température mesure l'énergie cinétique (de mouvement) moyenne des particules.</p>
<table>
<tr><th></th><th>Solide</th><th>Liquide</th><th>Gaz</th></tr>
<tr><td>Disposition</td><td>Serrées, ordonnées</td><td>Serrées, désordonnées</td><td>Éloignées, désordonnées</td></tr>
<tr><td>Mouvement</td><td>Vibrent autour d'une position fixe</td><td>Glissent les unes sur les autres</td><td>Se déplacent vite dans toutes les directions</td></tr>
<tr><td>Attraction entre particules</td><td>Très forte</td><td>Forte</td><td>Très faible</td></tr>
<tr><td>Forme / volume</td><td>Forme propre, volume propre</td><td>Prend la forme du récipient, volume propre</td><td>Occupe tout le récipient : ni forme ni volume propres</td></tr>
<tr><td>Compressible ?</td><td>Non</td><td>Presque pas</td><td>Oui, facilement</td></tr>
</table>
<h4>Les changements d'état</h4>
<ul>
<li>La <b>fusion</b> (solide → liquide) et la <b>vaporisation</b> (liquide → gaz, par ébullition ou évaporation) demandent de l'énergie (chaleur absorbée).</li>
<li>La <b>solidification</b> (liquide → solide) et la <b>condensation</b> (gaz → liquide) libèrent de l'énergie.</li>
<li>L'<b>ébullition</b> se produit dans tout le liquide à une température précise (100 °C pour l'eau pure au niveau de la mer). L'<b>évaporation</b> se fait seulement à la surface, à n'importe quelle température.</li>
<li>Pendant un changement d'état, la température reste constante : l'énergie sert à vaincre l'attraction entre les particules.</li>
</ul>
<div class="ex"><b>Exemple 1 : Le linge qui sèche à Port-au-Prince</b><br>Le linge mouillé sèche sur la corde alors que l'eau n'atteint jamais 100 °C. C'est l'évaporation : les particules d'eau les plus rapides à la surface s'échappent dans l'air. Le linge sèche plus vite par une journée chaude, ensoleillée et venteuse : la chaleur donne plus d'énergie aux particules et le vent emporte la vapeur d'eau.</div>
<div class="ex"><b>Exemple 2 : Le propane dans une bonbonne</b><br>Le propane est un gaz à température ambiante, mais dans la bonbonne il est sous forte pression, ce qui rapproche les particules : il est surtout liquide. Quand on ouvre la valve, la pression baisse et le liquide se vaporise en gaz qui va au réchaud. Comme le propane liquide occupe environ 270 fois moins de place que la même masse de propane gazeux, on peut mettre beaucoup de propane dans une petite bonbonne.</div>
<h4>La diffusion</h4>
<p>La <b>diffusion</b> est la dispersion des particules d'une région où elles sont plus concentrées vers une région où elles le sont moins, grâce à leur mouvement désordonné. L'odeur des bananes pesées frites arrive dans la pièce voisine par diffusion. La diffusion est plus rapide dans les gaz que dans les liquides, et plus rapide quand il fait chaud.</p>
<h4>La dilatation</h4>
<p>Quand on chauffe une substance, ses particules bougent ou vibrent davantage et occupent plus de place : la substance se <b>dilate</b>. Les particules elles-mêmes ne grossissent <b>pas</b>. Exemples : on laisse des joints entre les parties d'un pont ; le liquide d'un thermomètre monte quand il fait chaud ; une bouteille de soda pleine oubliée dans une voiture au soleil peut éclater.</p>
<div class="try"><b>À toi.</b> Par une journée chaude aux Cayes, un verre de jus bien froid se couvre de gouttelettes à l'extérieur. D'où vient cette eau ? Utilise les mots particules et énergie.
<details><summary>Réponse</summary>L'eau vient de la vapeur d'eau de l'air, pas du jus. Les particules de vapeur touchent le verre froid, perdent de l'énergie, ralentissent et se rapprochent : elles se condensent en gouttes d'eau liquide.</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Quand un corps se dilate, ses particules grossissent » ou « Les particules d'un solide ne bougent pas. » Les particules ne changent jamais de taille quand on chauffe ; ce sont les espaces entre elles qui augmentent. Et les particules d'un solide vibrent toujours.</div>`,
      quiz: [
        ["Quelle phrase décrit les particules d'un liquide ?", ["Éloignées et très rapides dans toutes les directions", "Serrées et capables de glisser les unes sur les autres", "Fixées dans un ordre régulier, elles vibrent seulement", "Immobiles"], 1, "Les particules d'un liquide sont proches mais pas fixes : le liquide coule."],
        ["Pourquoi peut-on comprimer facilement un gaz ?", ["Ses particules sont très petites", "Ses particules sont molles", "Il y a de grands espaces entre ses particules", "Les particules de gaz n'ont pas de masse"], 2, "Les grands espaces vides permettent de rapprocher les particules."],
        ["Que devient la température de la glace pure pendant qu'elle fond ?", ["Elle reste la même jusqu'à ce que toute la glace ait fondu", "Elle monte vite", "Elle baisse", "Elle monte et descend"], 0, "L'énergie absorbée sert à rompre l'attraction entre les particules, pas à élever la température."],
        ["Pourquoi un couvercle en métal s'ouvre-t-il plus facilement après l'avoir passé sous l'eau chaude ?", ["Les particules du métal grossissent", "Le métal se dilate plus que le verre", "Le verre disparaît", "La chaleur rend le métal plus léger"], 1, "Le métal se dilate plus que le verre : le couvercle se desserre. Les particules vibrent plus et prennent plus de place."],
        ["Une goutte d'encre se répand dans un verre d'eau immobile. Comment s'appelle ce phénomène ?", ["Condensation", "Dilatation", "Diffusion", "Solidification"], 2, "Le mouvement désordonné des particules répand l'encre de la zone concentrée vers la zone moins concentrée."]
      ],
      explain: "Utilise le modèle particulaire pour expliquer pourquoi l'odeur d'un plat cuit sur un réchaud à charbon se répand plus vite par une journée chaude que par une soirée fraîche."
    },
    {
      id: "s3",
      t: "Éléments, composés et mélanges",
      s: "Corps purs, mélanges et techniques de séparation",
      goals: [
        "Je sais distinguer un élément, un composé et un mélange.",
        "Je sais choisir la bonne technique pour séparer un mélange donné.",
        "Je sais expliquer la filtration, l'évaporation, la cristallisation, la distillation, la chromatographie et la séparation magnétique."
      ],
      body: `<p>Un <b>élément</b> est une substance faite d'une seule sorte d'atome. On ne peut pas le décomposer en substances plus simples par des moyens chimiques. Exemples : oxygène (O), fer (Fe), carbone (C), or (Au).</p>
<p>Un <b>composé</b> est une substance formée de deux éléments ou plus <b>unis chimiquement</b> dans une proportion fixe. Ses propriétés sont différentes de celles de ses éléments. Exemple : l'eau (H<sub>2</sub>O) est un liquide, mais elle est faite d'hydrogène et d'oxygène, deux gaz. Le sel de cuisine, le chlorure de sodium (NaCl), est fait de sodium (un métal dangereux et très réactif) et de chlore (un gaz toxique).</p>
<p>Un <b>mélange</b> contient deux substances ou plus <b>non unies chimiquement</b>. Chaque constituant garde ses propriétés, les proportions peuvent varier et on peut les séparer par des moyens physiques. Exemples : l'air, l'eau de mer, la terre, le riz aux pois.</p>
<table>
<tr><th></th><th>Composé</th><th>Mélange</th></tr>
<tr><td>Proportions</td><td>Fixes</td><td>Variables</td></tr>
<tr><td>Propriétés</td><td>Différentes de celles des éléments</td><td>Celles des constituants</td></tr>
<tr><td>Séparation</td><td>Seulement par réaction chimique</td><td>Par des méthodes physiques</td></tr>
<tr><td>Échange d'énergie à la formation</td><td>En général oui (chaleur, lumière)</td><td>En général non</td></tr>
</table>
<h4>Techniques de séparation</h4>
<table>
<tr><th>Technique</th><th>Pour séparer</th><th>Exemple</th></tr>
<tr><td>Filtration</td><td>Un solide insoluble d'un liquide</td><td>Le sable de l'eau</td></tr>
<tr><td>Évaporation (à sec)</td><td>Un solide dissous d'une solution, quand on ne veut que le solide</td><td>Le sel de l'eau de mer</td></tr>
<tr><td>Cristallisation</td><td>Un solide dissous sous forme de cristaux purs (on chauffe jusqu'à saturation, puis on laisse refroidir)</td><td>Cristaux de sucre ou de sulfate de cuivre</td></tr>
<tr><td>Distillation simple</td><td>Un liquide (le solvant) d'une solution : le liquide bout, la vapeur est refroidie et se condense</td><td>De l'eau pure à partir d'eau de mer</td></tr>
<tr><td>Chromatographie</td><td>Différentes substances dissoutes, comme des colorants, qui avancent à des vitesses différentes sur le papier</td><td>Les couleurs d'une encre noire ou d'un colorant alimentaire</td></tr>
<tr><td>Séparation magnétique</td><td>Un matériau magnétique (fer, nickel, cobalt) des autres</td><td>Limaille de fer et sable ; acier dans les déchets</td></tr>
</table>
<div class="ex"><b>Exemple 1 : Le sel de mer</b><br>Dans les salines de la côte haïtienne, on fait entrer l'eau de mer dans des bassins peu profonds. La chaleur du soleil évapore l'eau et les cristaux de sel restent. C'est une évaporation, une séparation physique : le sel n'a pas changé chimiquement, il était seulement dissous.</div>
<div class="ex"><b>Exemple 2 : Le jus de canne</b><br>Le jus de canne contient de l'eau, du sucre et des fibres. On retire d'abord les fibres en filtrant (en passant au tamis). Puis on chauffe le jus : l'eau s'évapore, et quand le sirop concentré refroidit, le sucre cristallise. Pour faire le clairin ou le rhum, on distille le jus fermenté : l'alcool bout à une température plus basse (environ 78 °C) que l'eau, donc la vapeur qui sort en premier est plus riche en alcool.</div>
<div class="try"><b>À toi.</b> Tu as un mélange de sable, de sel et de limaille de fer. Décris dans l'ordre comment obtenir chacun séparément.
<details><summary>Réponse</summary>1. Avec un aimant, retirer la limaille de fer. 2. Ajouter de l'eau et remuer : le sel se dissout, le sable non. 3. Filtrer : le sable reste sur le papier filtre (résidu). 4. Évaporer l'eau de la solution salée (filtrat) pour récupérer le sel.</details></div>
<div class="tip"><b>Erreur fréquente :</b> « L'eau salée est un composé parce que le sel disparaît. » L'eau salée est un mélange : le sel est seulement dissous et on le récupère par évaporation. De plus, en science « pur » veut dire une seule substance, pas « propre » ou « naturel ».</div>`,
      quiz: [
        ["Lequel est un composé ?", ["L'oxygène", "L'air", "Le dioxyde de carbone", "Le fer"], 2, "Le dioxyde de carbone (CO2) est du carbone et de l'oxygène unis chimiquement dans une proportion fixe. L'air est un mélange ; l'oxygène et le fer sont des éléments."],
        ["Quelle technique utiliser pour obtenir de l'eau potable à partir d'eau de mer ?", ["La filtration", "La distillation", "La séparation magnétique", "La chromatographie"], 1, "La distillation fait bouillir l'eau et condense la vapeur ; le sel reste. Un filtre ne retient pas le sel dissous."],
        ["Quelle est la principale différence entre un mélange et un composé ?", ["Un mélange est toujours liquide", "Dans un composé, les substances sont unies chimiquement dans une proportion fixe", "On sépare un composé avec un filtre", "Un mélange contient une seule sorte d'atome"], 1, "Les composés ont des liaisons chimiques et une proportion fixe ; les mélanges non."],
        ["Une experte de la police veut savoir si deux stylos noirs ont la même encre. Quelle technique utiliser ?", ["La chromatographie", "L'évaporation", "La filtration", "La séparation magnétique"], 0, "La chromatographie sépare les colorants de chaque encre pour les comparer."],
        ["On verse de l'eau boueuse sur un papier filtre. Comment appelle-t-on le sable resté sur le papier ?", ["Le filtrat", "Le solvant", "Le résidu", "Le soluté"], 2, "Le solide retenu est le résidu ; le liquide qui passe est le filtrat."]
      ],
      explain: "Explique la différence entre un élément, un composé et un mélange en prenant l'eau, l'oxygène et l'eau de mer comme exemples."
    },
    {
      id: "s4",
      t: "Atomes, tableau périodique et transformations chimiques",
      s: "Atomes, éléments, réactions, équations en mots, acides et bases",
      goals: [
        "Je sais décrire la structure d'un atome et trouver des éléments dans le tableau périodique.",
        "Je sais reconnaître les signes d'une réaction chimique et écrire une équation en mots.",
        "Je sais utiliser l'échelle de pH et expliquer la neutralisation."
      ],
      body: `<h4>L'atome</h4>
<p>Un <b>atome</b> possède un minuscule <b>noyau</b> central qui contient des <b>protons</b> (charge positive) et des <b>neutrons</b> (sans charge). Autour du noyau se déplacent des <b>électrons</b> (charge négative, très légers). Un atome a autant de protons que d'électrons : il est électriquement neutre. Le nombre de protons (le <b>numéro atomique</b>) indique de quel élément il s'agit : tout atome de carbone a 6 protons.</p>
<h4>Le tableau périodique</h4>
<p>Le tableau périodique range tous les éléments (environ 118) par numéro atomique croissant. Les <b>groupes</b> sont les colonnes : les éléments d'un même groupe ont des propriétés semblables (les métaux du groupe 1, comme le sodium, réagissent tous vivement avec l'eau). Les <b>périodes</b> sont les lignes. Les métaux sont à gauche et au centre ; les non-métaux à droite. Le groupe 18 (les gaz nobles, comme l'hélium et le néon) ne réagit presque pas.</p>
<h4>Transformations physiques et chimiques</h4>
<p>Dans une <b>transformation physique</b>, aucune nouvelle substance n'apparaît et on peut souvent revenir en arrière (glace qui fond, sucre qui se dissout). Dans une <b>transformation chimique</b> (une réaction), de nouvelles substances se forment et c'est difficile à inverser. Signes d'une réaction chimique :</p>
<ul><li>dégagement d'un gaz (bulles),</li><li>changement de couleur,</li><li>changement de température (chaleur dégagée ou absorbée),</li><li>lumière ou flamme,</li><li>formation d'un solide (précipité) dans un liquide.</li></ul>
<p>Une <b>équation en mots</b> place les réactifs (substances de départ) à gauche et les produits à droite : <b>réactifs → produits</b>. Les atomes sont réarrangés, jamais créés ni détruits : la masse totale se conserve.</p>
<div class="ex"><b>Exemple 1 : Le propane qui brûle sur le réchaud</b><br>propane + dioxygène → dioxyde de carbone + eau (+ chaleur et lumière)<br>La flamme bleue et la chaleur sont des signes de réaction chimique. S'il n'y a pas assez d'air, la combustion est incomplète et peut produire du monoxyde de carbone, un gaz mortel : c'est pourquoi une cuisine au gaz ou au charbon doit être bien aérée.</div>
<div class="ex"><b>Exemple 2 : La rouille</b><br>fer + dioxygène + eau → oxyde de fer(III) hydraté (rouille)<br>Les tôles et les voitures près de la mer rouillent plus vite parce que l'eau salée accélère la réaction. La peinture, l'huile ou une couche de zinc (galvanisation) empêchent l'air et l'eau d'atteindre le fer.</div>
<h4>Acides, bases et pH</h4>
<p>L'<b>échelle de pH</b> va de 0 à 14. pH inférieur à 7 : <b>acide</b> (jus de citron vers pH 2, vinaigre vers pH 3). pH 7 : <b>neutre</b> (eau pure). pH supérieur à 7 : <b>basique</b> (savon vers pH 9-10, eau de Javel vers pH 12-13). Un <b>indicateur</b> change de couleur selon le pH : l'indicateur universel est rouge en milieu très acide, vert à pH 7 et violet en milieu très basique ; le papier tournesol devient rouge dans un acide et bleu dans une base.</p>
<p><b>Neutralisation</b> : acide + base → sel + eau. Le pH se rapproche de 7.</p>
<table><tr><th>Neutralisation au quotidien</th><th>Comment ça marche</th></tr>
<tr><td>Comprimé contre les brûlures d'estomac</td><td>Un antiacide (une base) neutralise l'excès d'acide de l'estomac.</td></tr>
<tr><td>Piqûre d'abeille (acide)</td><td>Le bicarbonate de soude, une base faible, peut la soulager.</td></tr>
<tr><td>Sol trop acide</td><td>Les agriculteurs ajoutent de la chaux pour augmenter le pH.</td></tr></table>
<div class="try"><b>À toi.</b> Écris l'équation en mots de la réaction entre l'acide chlorhydrique et l'hydroxyde de sodium. Nomme le sel formé.
<details><summary>Réponse</summary>acide chlorhydrique + hydroxyde de sodium → chlorure de sodium + eau. Le sel est le chlorure de sodium (le sel de cuisine).</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Tous les acides sont dangereux et toutes les bases sont sans danger. » Les bases fortes comme l'eau de Javel ou la soude caustique brûlent la peau autant que les acides forts. Et nous mangeons des acides faibles tous les jours (agrumes, vinaigre). Autre erreur : la masse ne disparaît pas dans une réaction ; quand le bois brûle, la masse « perdue » part sous forme de gaz.</div>`,
      quiz: [
        ["Qu'est-ce qui détermine de quel élément il s'agit ?", ["Le nombre de neutrons", "Le nombre de protons", "Sa masse", "Sa couleur"], 1, "Le numéro atomique (nombre de protons) définit l'élément."],
        ["Lequel est un signe de transformation chimique ?", ["La glace qui fond", "Le sucre qui se dissout", "Des bulles d'un nouveau gaz quand on met du bicarbonate dans du vinaigre", "L'eau qui bout"], 2, "Un nouveau gaz se forme, donc une nouvelle substance. Les autres sont des transformations physiques."],
        ["Une solution a un pH de 11. Elle est :", ["fortement acide", "neutre", "basique", "faiblement acide"], 2, "Un pH supérieur à 7 indique une solution basique."],
        ["Complète : acide + base →", ["sel + eau", "sel + dioxygène", "acide + eau", "dihydrogène seulement"], 0, "La neutralisation produit un sel et de l'eau."],
        ["Les éléments d'un même groupe du tableau périodique :", ["ont la même masse", "ont des propriétés chimiques semblables", "sont tous des gaz", "sont sur la même ligne"], 1, "Les groupes sont les colonnes ; leurs éléments réagissent de façon semblable."]
      ],
      explain: "Explique comment savoir que la cuisson d'un œuf est une transformation chimique, alors que le beurre qui fond est une transformation physique."
    },
    {
      id: "s5",
      t: "La cellule, unité du vivant",
      s: "Cellules végétales et animales, organites, microscope et niveaux d'organisation",
      goals: [
        "Je sais comparer une cellule végétale et une cellule animale et donner le rôle de chaque partie.",
        "Je sais expliquer comment une cellule spécialisée est adaptée à sa fonction.",
        "Je sais décrire l'ordre cellule → tissu → organe → appareil → organisme et utiliser un microscope correctement."
      ],
      body: `<p>Tous les êtres vivants sont faits de <b>cellules</b>, les plus petites unités du vivant. Certains organismes n'ont qu'une cellule (bactéries, levure, amibe) ; l'être humain en a des dizaines de milliers de milliards.</p>
<h4>Les parties de la cellule</h4>
<table>
<tr><th>Partie</th><th>Rôle</th><th>Végétale</th><th>Animale</th></tr>
<tr><td>Membrane cellulaire</td><td>Contrôle ce qui entre et sort de la cellule</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Cytoplasme</td><td>Gelée où se font la plupart des réactions chimiques</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Noyau</td><td>Contient le matériel génétique (ADN) ; dirige la cellule</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Mitochondries</td><td>Libèrent l'énergie des aliments par la respiration</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Paroi cellulaire</td><td>En cellulose ; soutient et donne une forme fixe</td><td>Oui</td><td>Non</td></tr>
<tr><td>Chloroplastes</td><td>Contiennent la chlorophylle ; réalisent la photosynthèse</td><td>Oui (parties vertes)</td><td>Non</td></tr>
<tr><td>Grande vacuole centrale</td><td>Stocke le suc cellulaire ; garde la cellule ferme</td><td>Oui</td><td>Non (seulement de petites vacuoles temporaires)</td></tr>
</table>
<h4>Utiliser un microscope optique</h4>
<ol><li>Commencer avec l'objectif le plus faible.</li><li>Placer la lame sur la platine et la fixer avec les valets.</li><li>Avec la vis macrométrique, rapprocher la platine, puis l'éloigner en regardant jusqu'à ce que l'image soit nette.</li><li>Affiner avec la vis micrométrique, puis passer à un grossissement plus fort si besoin.</li></ol>
<p><b>Grossissement</b> = grossissement de l'oculaire × grossissement de l'objectif. Un oculaire ×10 avec un objectif ×40 donne ×400.</p>
<div class="ex"><b>Exemple 1 : Cellules d'oignon et de joue</b><br>Au microscope, les cellules de l'épiderme d'oignon ressemblent à des briques : forme régulière (paroi), un noyau, mais pas de chloroplastes, car le bulbe pousse sous terre et ne fait pas de photosynthèse. Les cellules de la joue sont plus rondes et irrégulières, avec noyau, membrane et cytoplasme, mais sans paroi. Donc « pas de chloroplastes » ne veut pas toujours dire « cellule animale ».</div>
<div class="ex"><b>Exemple 2 : Les cellules spécialisées</b>
<table><tr><th>Cellule</th><th>Fonction</th><th>Adaptation</th></tr>
<tr><td>Globule rouge</td><td>Transporter le dioxygène</td><td>Pas de noyau, contient de l'hémoglobine, forme de disque biconcave (grande surface)</td></tr>
<tr><td>Cellule nerveuse (neurone)</td><td>Transmettre des messages électriques</td><td>Très longue, avec des ramifications pour se relier à beaucoup de cellules</td></tr>
<tr><td>Poil absorbant (racine)</td><td>Absorber l'eau et les sels minéraux</td><td>Long prolongement fin : grande surface d'échange</td></tr>
<tr><td>Spermatozoïde</td><td>Atteindre et féconder l'ovule</td><td>Flagelle pour nager, beaucoup de mitochondries pour l'énergie</td></tr>
<tr><td>Cellule palissadique (feuille)</td><td>Photosynthèse</td><td>Remplie de chloroplastes, près du dessus de la feuille</td></tr></table></div>
<h4>Niveaux d'organisation</h4>
<p><b>cellule → tissu → organe → appareil (système) → organisme</b><br>Exemple : cellule musculaire → tissu musculaire → cœur → appareil circulatoire → être humain. Un <b>tissu</b> est un ensemble de cellules semblables qui ont la même fonction. Un <b>organe</b> est formé de plusieurs tissus qui travaillent ensemble. Chez une plante : cellules de la feuille → tissus → feuille (organe) → appareil aérien → manguier.</p>
<div class="try"><b>À toi.</b> Une élève utilise un oculaire ×10 et un objectif ×10. Quel est le grossissement total ? Elle voit une cellule avec une paroi et des chloroplastes. Vient-elle d'une plante ou d'un animal ?
<details><summary>Réponse</summary>Grossissement total = 10 × 10 = ×100. Une paroi et des chloroplastes : c'est une cellule végétale (par exemple d'une feuille).</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Les cellules végétales n'ont pas de mitochondries puisqu'elles ont des chloroplastes. » Elles ont les deux : les chloroplastes fabriquent la nourriture (glucose) et les mitochondries en libèrent l'énergie, jour et nuit.</div>`,
      quiz: [
        ["Quelle partie trouve-t-on dans la cellule végétale mais PAS dans la cellule animale ?", ["Le noyau", "La membrane", "La paroi cellulaire", "Les mitochondries"], 2, "Seules les cellules végétales (et d'autres comme celles des champignons et des bactéries) ont une paroi."],
        ["Quel est le rôle des mitochondries ?", ["La photosynthèse", "Libérer l'énergie par la respiration", "Diriger la cellule", "Donner la forme"], 1, "C'est dans les mitochondries que la respiration libère l'énergie du glucose."],
        ["Quelle liste est dans le bon ordre, du plus petit au plus grand ?", ["Organe, tissu, cellule, appareil", "Cellule, tissu, organe, appareil", "Tissu, cellule, appareil, organe", "Cellule, organe, tissu, appareil"], 1, "Les cellules forment des tissus, les tissus des organes, les organes des appareils."],
        ["Pourquoi le poil absorbant a-t-il un long prolongement fin ?", ["Pour fabriquer du glucose", "Pour nager dans le sol", "Pour avoir une grande surface et absorber l'eau", "Pour stocker l'amidon"], 2, "Plus la surface est grande, plus l'absorption d'eau et de sels minéraux est importante."],
        ["Un oculaire ×10 et un objectif ×40 donnent un grossissement total de :", ["×50", "×400", "×4", "×30"], 1, "On multiplie : 10 × 40 = 400."]
      ],
      explain: "Choisis une cellule spécialisée (par exemple le globule rouge) et explique comment sa structure l'aide à remplir sa fonction."
    },
    {
      id: "s6",
      t: "Les appareils du corps humain",
      s: "Appareils digestif, respiratoire et circulatoire qui travaillent ensemble",
      goals: [
        "Je sais décrire le trajet des aliments dans l'appareil digestif et ce qui se passe dans chaque organe.",
        "Je sais expliquer la ventilation et les échanges gazeux dans les poumons.",
        "Je sais décrire comment le cœur et les vaisseaux apportent le dioxygène et les nutriments aux cellules, et comment les trois appareils coopèrent."
      ],
      body: `<h4>1. L'appareil digestif</h4>
<p>La <b>digestion</b> transforme les grosses molécules insolubles des aliments en petites molécules solubles (nutriments) qui peuvent passer dans le sang. <b>Digestion mécanique</b> : les dents et les muscles de l'estomac découpent et broient. <b>Digestion chimique</b> : les <b>enzymes</b> coupent les molécules.</p>
<table>
<tr><th>Organe</th><th>Ce qui se passe</th></tr>
<tr><td>Bouche</td><td>Les dents mâchent ; la salive contient l'amylase, qui commence à transformer l'amidon en sucre</td></tr>
<tr><td>Œsophage</td><td>Des contractions musculaires (péristaltisme) poussent les aliments</td></tr>
<tr><td>Estomac</td><td>Brasse les aliments ; l'acide tue les microbes ; une protéase commence la digestion des protéines</td></tr>
<tr><td>Foie et pancréas</td><td>Le foie produit la bile (aide à digérer les graisses) ; le pancréas produit des enzymes</td></tr>
<tr><td>Intestin grêle</td><td>La digestion se termine ; les nutriments passent dans le sang à travers les villosités (petits replis en doigts de gant, très grande surface)</td></tr>
<tr><td>Gros intestin</td><td>L'eau est absorbée ; les restes (selles) sortent par l'anus</td></tr>
</table>
<div class="ex"><b>Exemple 1 : Une assiette de riz et pois</b><br>Le riz contient surtout de l'amidon : sa digestion commence dans la bouche (amylase) et se termine dans l'intestin grêle en donnant du glucose. Les pois apportent des protéines : leur digestion commence dans l'estomac et se termine dans l'intestin grêle, en donnant des acides aminés. Les fibres (pois, légumes) ne sont pas digérées mais aident les aliments à avancer dans l'intestin.</div>
<h4>2. L'appareil respiratoire</h4>
<p>L'air entre par le nez (ou la bouche), descend dans la <b>trachée</b>, puis dans les deux <b>bronches</b>, les <b>bronchioles</b>, et arrive dans des millions de petits sacs : les <b>alvéoles pulmonaires</b>. <b>Inspiration</b> : le diaphragme se contracte et s'abaisse, les côtes montent et s'écartent, la cage thoracique s'agrandit et l'air entre. <b>Expiration</b> : le diaphragme se relâche, les côtes redescendent, l'air est chassé.</p>
<p>Les <b>échanges gazeux</b> ont lieu dans les alvéoles : le dioxygène passe (diffuse) de l'air vers le sang, et le dioxyde de carbone passe du sang vers l'air. Les alvéoles sont efficaces car elles ont une surface énorme, une paroi très fine (une seule couche de cellules), une surface humide et beaucoup de capillaires.</p>
<h4>3. L'appareil circulatoire</h4>
<p>Le <b>cœur</b> est un muscle-pompe à quatre cavités. Le côté droit envoie le sang aux poumons pour se charger en dioxygène ; le côté gauche envoie le sang riche en dioxygène dans tout le corps. C'est une <b>double circulation</b>.</p>
<table><tr><th>Vaisseau</th><th>Rôle</th><th>Particularité</th></tr>
<tr><td>Artère</td><td>Transporte le sang du cœur vers les organes</td><td>Paroi épaisse, élastique, musclée (forte pression)</td></tr>
<tr><td>Veine</td><td>Ramène le sang vers le cœur</td><td>Paroi plus fine, valvules qui empêchent le sang de refluer</td></tr>
<tr><td>Capillaire</td><td>Échanges avec les cellules</td><td>Paroi d'une seule cellule, très étroit</td></tr></table>
<p>Le sang contient des globules rouges (transportent le dioxygène), des globules blancs (défendent contre les microbes), des plaquettes (coagulation) et du plasma (transporte les nutriments, le dioxyde de carbone, les hormones).</p>
<div class="ex"><b>Exemple 2 : Un match de football</b><br>Pendant le match, les muscles ont besoin de plus d'énergie : ils respirent plus vite et demandent plus de dioxygène et de glucose. Tu respires plus vite et plus profondément (appareil respiratoire) et ton cœur bat plus vite (appareil circulatoire) pour apporter le dioxygène des poumons et le glucose absorbé dans l'intestin grêle (appareil digestif). Le sang rapporte aussi plus de dioxyde de carbone vers les poumons. Trois appareils, une seule équipe.</div>
<div class="try"><b>À toi.</b> Mets dans l'ordre le trajet d'une particule de dioxygène : alvéole, trachée, capillaire du poumon, nez, bronchiole, côté gauche du cœur.
<details><summary>Réponse</summary>nez → trachée → bronchiole → alvéole → capillaire du poumon → côté gauche du cœur (qui l'envoie ensuite dans le corps).</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Les artères transportent toujours du sang riche en dioxygène et les veines du sang pauvre. » Pas toujours : les artères partent du cœur, les veines y reviennent. L'artère pulmonaire transporte du sang pauvre en dioxygène vers les poumons. Autre confusion : la ventilation (respirer) déplace l'air ; la respiration cellulaire libère l'énergie dans les cellules.</div>`,
      quiz: [
        ["Où la plupart des nutriments passent-ils dans le sang ?", ["L'estomac", "Le gros intestin", "L'intestin grêle", "L'œsophage"], 2, "Les villosités de l'intestin grêle offrent une énorme surface d'absorption."],
        ["Où ont lieu les échanges gazeux dans les poumons ?", ["La trachée", "Les alvéoles", "Les bronches", "Le diaphragme"], 1, "Le dioxygène et le dioxyde de carbone traversent la paroi très fine des alvéoles."],
        ["Quels vaisseaux ont des valvules qui empêchent le sang de refluer ?", ["Les artères", "Les capillaires", "Les veines", "Tous également"], 2, "Le sang des veines est à basse pression ; les valvules le font avancer vers le cœur."],
        ["Que fait le diaphragme quand tu inspires ?", ["Il se relâche et remonte", "Il se contracte et s'abaisse", "Il chasse l'air", "Il s'arrête"], 1, "En se contractant, il s'aplatit : la cage thoracique s'agrandit et l'air entre."],
        ["Pourquoi le cœur bat-il plus vite pendant l'effort ?", ["Pour refroidir le cœur", "Pour apporter plus de dioxygène et de glucose aux muscles", "Parce que l'estomac a besoin de plus de sang", "Pour ralentir la respiration"], 1, "Les muscles respirent plus vite : il leur faut plus de dioxygène et de glucose, et ils produisent plus de dioxyde de carbone."]
      ],
      explain: "Explique comment les appareils digestif, respiratoire et circulatoire travaillent ensemble pour donner à une cellule musculaire l'énergie dont elle a besoin."
    },
    {
      id: "s7",
      t: "Les écosystèmes",
      s: "Chaînes et réseaux alimentaires, flux d'énergie, photosynthèse, respiration et impact humain",
      goals: [
        "Je sais construire et lire des chaînes et des réseaux alimentaires, et nommer producteurs, consommateurs et décomposeurs.",
        "Je sais écrire les équations en mots de la photosynthèse et de la respiration et expliquer le flux d'énergie.",
        "Je sais expliquer comment la déforestation et la pollution affectent les écosystèmes."
      ],
      body: `<p>Un <b>écosystème</b> regroupe tous les êtres vivants d'un lieu (plantes, animaux, micro-organismes) et leur milieu non vivant (eau, sol, lumière, température). Exemples : une mangrove, un récif de corail, une forêt de montagne comme le Pic Macaya.</p>
<h4>Photosynthèse et respiration</h4>
<p><b>Photosynthèse</b> (dans les chloroplastes, grâce à l'énergie lumineuse) :<br><b>dioxyde de carbone + eau → glucose + dioxygène</b><br><b>Respiration</b> (dans les mitochondries de toutes les cellules vivantes, jour et nuit) :<br><b>glucose + dioxygène → dioxyde de carbone + eau</b> (+ énergie libérée)</p>
<p>Les plantes respirent tout le temps. Le jour, elles font plus de photosynthèse que de respiration : au total, elles absorbent du dioxyde de carbone et rejettent du dioxygène.</p>
<h4>Chaînes et réseaux alimentaires</h4>
<p>Une <b>chaîne alimentaire</b> montre qui mange qui. La flèche veut dire « est mangé par » et indique le sens du passage de l'énergie.<br>herbier marin → poisson-perroquet → barracuda → requin<br>Les <b>producteurs</b> (plantes, algues) fabriquent leur propre nourriture par photosynthèse. Les <b>consommateurs primaires</b> (herbivores) mangent les producteurs. Les <b>consommateurs secondaires</b> et <b>tertiaires</b> mangent d'autres consommateurs. Un <b>réseau alimentaire</b> relie plusieurs chaînes : la plupart des animaux mangent plusieurs sortes d'aliments.</p>
<p>Les <b>décomposeurs</b> (bactéries et champignons) dégradent les êtres morts et les déchets et rendent au sol des éléments comme l'azote, que les plantes réutilisent.</p>
<h4>Le flux d'énergie</h4>
<p>L'énergie entre dans l'écosystème sous forme de lumière solaire. À chaque maillon, seulement environ <b>10 %</b> de l'énergie passe au suivant ; le reste sert au mouvement et à la vie et se perd en chaleur, ou reste dans des parties non mangées. C'est pourquoi les chaînes ont rarement plus de 4 ou 5 maillons, et qu'il y a moins de grands prédateurs que de plantes.</p>
<div class="ex"><b>Exemple 1 : La mangrove</b><br>Les feuilles de palétuvier tombent dans l'eau. Les décomposeurs les dégradent ; de petits crabes et des crevettes mangent les débris ; des poissons mangent les crevettes ; les hérons et les humains mangent les poissons. Les racines abritent les jeunes poissons et protègent la côte des vagues de tempête pendant les cyclones. Si l'on coupe la mangrove pour faire du charbon, les poissons diminuent et la côte s'érode plus vite.</div>
<div class="ex"><b>Exemple 2 : Calcul d'énergie</b><br>L'herbe capte 10 000 kJ d'énergie. Environ 10 % passe aux cabris : 1 000 kJ. Environ 10 % de cela passe aux humains qui mangent les cabris : 100 kJ. Si les humains mangeaient directement des plantes (pois, maïs), une bien plus grande part de l'énergie de départ leur arriverait.</div>
<h4>L'impact de l'être humain</h4>
<ul>
<li><b>Déforestation</b> : couper les arbres pour le charbon ou l'agriculture détruit des habitats, réduit la photosynthèse et laisse le sol à nu. La pluie emporte la terre fertile (érosion), ce qui cause glissements de terrain et inondations, et la boue étouffe les coraux. Haïti a perdu la plus grande partie de sa couverture forestière d'origine.</li>
<li><b>Pollution</b> : les déchets plastiques bouchent les canaux et sont avalés par les tortues et les oiseaux marins ; les eaux usées et les engrais qui arrivent à la mer nourrissent des algues qui, en mourant, consomment le dioxygène de l'eau et font mourir les poissons.</li>
<li><b>Solutions</b> : reboiser, protéger les mangroves, utiliser des combustibles de cuisson plus propres (comme le propane au lieu du charbon), recycler et gérer les déchets.</li>
</ul>
<div class="try"><b>À toi.</b> Dans ce réseau : l'herbe est mangée par les cabris et les criquets ; les criquets sont mangés par les lézards et les oiseaux ; les lézards sont mangés par les oiseaux. Que deviendraient probablement les criquets si tous les lézards mouraient ? Explique.
<details><summary>Réponse</summary>Au début, les criquets augmenteraient sans doute, car moins d'animaux les mangent. Mais les oiseaux, privés de lézards, mangeraient plus de criquets, et plus de criquets mangeraient plus d'herbe : la nourriture pourrait manquer ensuite. Dans un réseau, un changement touche beaucoup d'espèces.</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Les plantes prennent leur nourriture dans le sol. » Les plantes fabriquent leur nourriture (glucose) à partir du dioxyde de carbone et de l'eau grâce à la lumière. Du sol, elles ne prennent que l'eau et les sels minéraux. Et « les plantes font la photosynthèse, les animaux respirent » est faux : les plantes respirent aussi.</div>`,
      quiz: [
        ["Dans une chaîne alimentaire, que montre la flèche ?", ["Quel animal est le plus grand", "Le sens du passage de l'énergie", "Où vit l'animal", "Qui est le prédateur"], 1, "La flèche va de l'aliment vers celui qui le mange : c'est le sens du flux d'énergie."],
        ["Quelle est l'équation en mots de la photosynthèse ?", ["glucose + dioxygène → dioxyde de carbone + eau", "dioxyde de carbone + eau → glucose + dioxygène", "dioxygène + eau → glucose + dioxyde de carbone", "glucose + eau → dioxygène + dioxyde de carbone"], 1, "La plante utilise l'énergie lumineuse pour transformer dioxyde de carbone et eau en glucose, et rejette du dioxygène."],
        ["Quel est le rôle des décomposeurs ?", ["Fabriquer de la nourriture avec la lumière", "Manger les plantes vivantes", "Dégrader la matière morte et recycler les éléments nutritifs", "Chasser les herbivores"], 2, "Bactéries et champignons rendent les éléments nutritifs au sol."],
        ["Pourquoi une chaîne alimentaire a-t-elle en général 4 ou 5 maillons seulement ?", ["Les animaux arrêtent de manger", "Beaucoup d'énergie est perdue à chaque maillon", "Les grands prédateurs sont trop gros", "Les plantes ne poussent pas assez vite"], 1, "Seulement environ 10 % de l'énergie passe au maillon suivant : il en reste peu au sommet."],
        ["Pourquoi couper les arbres sur les mornes augmente-t-il les inondations ?", ["Les arbres attirent les nuages", "Sans racines, le sol part et moins d'eau s'infiltre dans la terre", "Les arbres rendent les rivières plus profondes", "Couper les arbres réchauffe la mer tout de suite"], 1, "Les racines retiennent le sol et aident l'eau à s'infiltrer ; un sol nu s'érode et l'eau ruisselle vite."]
      ],
      explain: "Explique pourquoi protéger les mangroves aide les poissons, les gens et la côte. Utilise les mots producteur, consommateur et décomposeur."
    },
    {
      id: "s8",
      t: "Forces et énergie",
      s: "Types de forces, masse et poids, moments, travail et conversions d'énergie",
      goals: [
        "Je sais nommer des types de forces et calculer un poids avec P = m × g.",
        "Je sais calculer un moment et utiliser le principe des moments dans des cas simples.",
        "Je sais calculer un travail et décrire des conversions d'énergie, en sachant que l'énergie se conserve."
      ],
      body: `<h4>Les forces</h4>
<p>Une <b>force</b> est une poussée ou une traction. Elle se mesure en <b>newtons (N)</b> avec un dynamomètre. Une force peut modifier la vitesse, la direction ou la forme d'un objet.</p>
<table>
<tr><th>Force</th><th>Description</th><th>Exemple</th></tr>
<tr><td>Pesanteur (poids)</td><td>Attraction de la Terre sur une masse</td><td>Une mangue tombe de l'arbre</td></tr>
<tr><td>Frottement</td><td>S'oppose au mouvement entre deux surfaces</td><td>Les freins ralentissent un tap-tap</td></tr>
<tr><td>Résistance de l'air ou de l'eau</td><td>Frottement dû à l'air ou à l'eau</td><td>Un parachute ralentit la chute</td></tr>
<tr><td>Réaction du support</td><td>Poussée d'une surface sur un objet</td><td>Une table qui soutient un livre</td></tr>
<tr><td>Tension</td><td>Traction dans une corde tendue</td><td>Remonter un seau du puits</td></tr>
<tr><td>Magnétique, électrostatique</td><td>Agissent à distance</td><td>Un aimant attire des clous</td></tr>
</table>
<p>Si les forces sur un objet sont <b>équilibrées</b> (égales et opposées), il reste immobile ou garde la même vitesse en ligne droite. Si elles ne sont <b>pas équilibrées</b>, il accélère, ralentit ou change de direction.</p>
<h4>Masse et poids</h4>
<p>La <b>masse</b> est la quantité de matière d'un objet, en kilogrammes (kg). Elle est la même partout. Le <b>poids</b> est la force de pesanteur sur cette masse, en newtons. <b>P = m × g</b>, où g est l'intensité de la pesanteur : environ 10 N/kg sur Terre, environ 1,6 N/kg sur la Lune.</p>
<div class="ex"><b>Exemple 1 : Une bonbonne de propane pleine</b><br>Une bonbonne de 25 livres pleine (gaz et métal) a une masse d'environ 20 kg. Sur Terre : P = 20 × 10 = 200 N. Sur la Lune : P = 20 × 1,6 = 32 N. Sur la Lune, la masse est toujours 20 kg ; seul le poids change.</div>
<h4>Les moments (effet de rotation)</h4>
<p>Une force peut faire tourner un objet autour d'un <b>pivot</b> (axe). <b>Moment = force × distance perpendiculaire au pivot</b>, en newtons-mètres (N·m). Plus la distance est grande, plus l'effet de rotation est grand : c'est pourquoi la poignée d'une porte est loin des charnières et qu'une longue clé desserre plus facilement un écrou.</p>
<p><b>Principe des moments</b> : quand un objet est en équilibre, la somme des moments dans le sens des aiguilles d'une montre = la somme des moments dans le sens inverse.</p>
<div class="ex"><b>Exemple 2 : La balançoire à bascule</b><br>Jean (500 N) est assis à 1,2 m du pivot. Où doit s'asseoir Lucie (400 N) pour l'équilibre ?<br>500 × 1,2 = 400 × d, donc 600 = 400 × d, d = 1,5 m. La personne la plus légère s'assoit plus loin.</div>
<h4>Travail et énergie</h4>
<p><b>Travail = force × distance parcourue dans le sens de la force</b>. W = F × d, en joules (J). 1 J = 1 N·m. Effectuer un travail transfère de l'énergie.</p>
<p>Formes (réservoirs) d'énergie : cinétique (objet en mouvement), potentielle de pesanteur (objet en hauteur), potentielle élastique (ressort tendu), chimique (aliments, combustibles, piles), thermique (objet chaud), nucléaire. L'énergie se transfère par les forces, la chaleur, l'électricité, la lumière et le son.</p>
<p><b>Conservation de l'énergie</b> : l'énergie ne peut être ni créée ni détruite, seulement convertie d'une forme à une autre. Une partie est en général « perdue », souvent en chaleur.</p>
<table><tr><th>Appareil ou situation</th><th>Conversion principale</th></tr>
<tr><td>Réchaud à propane ou à charbon</td><td>chimique → thermique (+ lumière)</td></tr>
<tr><td>Panneau solaire</td><td>lumineuse → électrique</td></tr>
<tr><td>Balle qui tombe</td><td>potentielle de pesanteur → cinétique</td></tr>
<tr><td>Barrage de Péligre (hydroélectrique)</td><td>potentielle de l'eau → cinétique → électrique</td></tr></table>
<div class="try"><b>À toi.</b> Un ouvrier pousse une brouette avec une force de 150 N sur 20 m. Quel travail effectue-t-il ? D'où vient l'énergie ?
<details><summary>Réponse</summary>W = F × d = 150 × 20 = 3 000 J. L'énergie vient de l'énergie chimique de ses aliments, libérée par la respiration dans ses muscles.</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Je pèse 50 kg. » C'est ta masse. Ton poids est d'environ 50 × 10 = 500 N. Autre erreur : « l'énergie s'use ». Elle est transférée vers des formes moins utiles, surtout la chaleur de l'environnement.</div>`,
      quiz: [
        ["Un sac de riz a une masse de 5 kg. Quel est son poids sur Terre (g = 10 N/kg) ?", ["5 N", "0,5 N", "50 N", "500 N"], 2, "P = m × g = 5 × 10 = 50 N."],
        ["Une astronaute va sur la Lune. Que devient sa masse ?", ["Elle diminue", "Elle reste la même", "Elle augmente", "Elle devient nulle"], 1, "La masse est la quantité de matière et ne dépend pas de la pesanteur. C'est son poids qui diminue."],
        ["Une force de 20 N agit à 0,5 m d'un pivot. Quel est le moment ?", ["40 N·m", "10 N·m", "20,5 N·m", "0,025 N·m"], 1, "Moment = F × d = 20 × 0,5 = 10 N·m."],
        ["Une voiture roule à vitesse constante en ligne droite. Les forces sur elle sont :", ["non équilibrées, la force motrice est plus grande", "équilibrées", "nulles, il n'y a aucune force", "non équilibrées, le frottement est plus grand"], 1, "Vitesse constante en ligne droite : la force motrice compense exactement les frottements."],
        ["Quelle est la principale conversion d'énergie quand une noix de coco tombe ?", ["Cinétique → chimique", "Potentielle de pesanteur → cinétique", "Thermique → lumineuse", "Électrique → cinétique"], 1, "En tombant, elle perd de la hauteur (énergie potentielle) et gagne de la vitesse (énergie cinétique)."]
      ],
      explain: "Explique la différence entre masse et poids, et pourquoi une longue poignée rend plus facile l'ouverture d'une barrière lourde."
    },
    {
      id: "s9",
      t: "La lumière et le son",
      s: "Réflexion, réfraction, dispersion, la vision ; vibrations, hauteur et intensité",
      goals: [
        "Je sais énoncer la loi de la réflexion et expliquer la réfraction et la dispersion.",
        "Je sais expliquer comment nous voyons les objets et leurs couleurs.",
        "Je sais expliquer comment le son est produit et se propage, et relier la hauteur à la fréquence et l'intensité à l'amplitude."
      ],
      body: `<h4>La lumière</h4>
<p>La lumière se propage en ligne droite, très vite (environ 300 000 km/s dans le vide). Elle peut traverser le vide. Les <b>sources primaires</b> produisent leur propre lumière (le Soleil, une flamme, une lampe). Nous voyons les <b>objets diffusants</b> parce que la lumière rebondit sur eux et entre dans nos yeux.</p>
<h4>La réflexion</h4>
<p><b>Loi de la réflexion</b> : l'angle d'incidence = l'angle de réflexion. Les deux angles se mesurent par rapport à la <b>normale</b>, droite perpendiculaire (90°) à la surface. Les surfaces lisses comme un miroir ou une eau calme donnent une image nette (réflexion régulière). Les surfaces rugueuses comme le papier renvoient la lumière dans toutes les directions (réflexion diffuse).</p>
<h4>La réfraction</h4>
<p>La <b>réfraction</b> est la déviation de la lumière quand elle passe d'un milieu à un autre, parce que sa vitesse change. De l'air vers l'eau ou le verre, la lumière ralentit et se rapproche de la normale. De l'eau ou du verre vers l'air, elle accélère et s'écarte de la normale.</p>
<div class="ex"><b>Exemple 1 : La pêche au harpon</b><br>Dans une eau claire, un poisson paraît plus près de la surface qu'il ne l'est vraiment, car la lumière qui vient du poisson s'écarte de la normale en sortant de l'eau. Les pêcheurs expérimentés visent <b>sous</b> l'endroit où ils voient le poisson. Une paille dans un verre d'eau paraît cassée pour la même raison.</div>
<h4>Dispersion et couleurs</h4>
<p>La lumière blanche est un mélange de couleurs : <b>rouge, orange, jaune, vert, bleu, indigo, violet</b>. Un prisme décompose la lumière blanche en ce spectre, car chaque couleur est déviée différemment (le violet le plus, le rouge le moins). C'est la <b>dispersion</b>. Un arc-en-ciel après une averse d'après-midi se forme quand la lumière du soleil est réfractée, réfléchie et dispersée par les gouttes de pluie.</p>
<p>Un objet a une certaine couleur parce qu'il renvoie (diffuse) cette couleur et absorbe les autres. Une mangue mûre paraît jaune-orange car elle renvoie la lumière jaune et orange. Une chemise blanche renvoie toutes les couleurs ; une voiture noire les absorbe presque toutes (elle chauffe donc plus au soleil).</p>
<h4>La vision</h4>
<p>La lumière venant d'un objet entre dans l'œil par la <b>pupille</b>. Le <b>cristallin</b> (avec la cornée) la dévie pour former une image sur la <b>rétine</b>. Les cellules de la rétine envoient des signaux au cerveau par le <b>nerf optique</b>. L'<b>iris</b> règle la taille de la pupille : petite en forte lumière, grande dans la pénombre.</p>
<h4>Le son</h4>
<p>Le son est produit par des <b>vibrations</b>. L'objet qui vibre pousse les particules d'air, qui transmettent la vibration de proche en proche : c'est une onde. Le son a besoin d'un milieu (solide, liquide ou gaz) ; il <b>ne</b> se propage <b>pas</b> dans le vide. Sa vitesse est d'environ 340 m/s dans l'air, plus grande dans l'eau (environ 1 500 m/s) et encore plus dans les solides.</p>
<table><tr><th>Caractéristique</th><th>Dépend de</th><th>Exemple</th></tr>
<tr><td>Hauteur (aigu ou grave)</td><td>La <b>fréquence</b> : nombre de vibrations par seconde, en hertz (Hz)</td><td>Une peau de tambour petite et tendue ou une corde fine donnent un son aigu</td></tr>
<tr><td>Intensité (fort ou faible)</td><td>L'<b>amplitude</b> : la taille de la vibration</td><td>Frapper le tambour plus fort donne un son plus fort</td></tr></table>
<p>L'oreille humaine entend à peu près de 20 Hz à 20 000 Hz. Au-dessus de 20 000 Hz, ce sont les <b>ultrasons</b> (utilisés en échographie). Un <b>écho</b> est un son réfléchi.</p>
<div class="ex"><b>Exemple 2 : L'éclair et le tonnerre</b><br>Pendant un orage, on voit l'éclair avant d'entendre le tonnerre, car la lumière est beaucoup plus rapide que le son. Si le tonnerre arrive 3 secondes après, l'orage est à environ 340 × 3 = 1 020 m, soit à peu près 1 km.</div>
<div class="try"><b>À toi.</b> Dans une bande de rara, un musicien joue du vaccine (vaksen) en bambou. Comment peut-il obtenir une note plus aiguë ? Comment la rendre plus forte ?
<details><summary>Réponse</summary>Plus aiguë : utiliser un vaccine plus court (une colonne d'air plus courte vibre à une fréquence plus élevée). Plus forte : souffler plus fort, ce qui donne des vibrations de plus grande amplitude.</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Nous voyons parce que la lumière sort de nos yeux. » C'est la lumière venant des objets qui entre dans nos yeux. Et « un son fort est aigu » est faux : l'intensité dépend de l'amplitude, la hauteur de la fréquence. Un gros tambour grave peut être très fort.</div>`,
      quiz: [
        ["Un rayon lumineux arrive sur un miroir avec un angle d'incidence de 35°. Quel est l'angle de réflexion ?", ["55°", "35°", "70°", "90°"], 1, "Loi de la réflexion : angle d'incidence = angle de réflexion."],
        ["Pourquoi une paille paraît-elle cassée dans un verre d'eau ?", ["La réflexion", "La réfraction", "La dispersion", "La diffusion des particules"], 1, "La lumière change de vitesse et est déviée en passant de l'eau à l'air."],
        ["Une chemise rouge éclairée en lumière blanche paraît rouge parce qu'elle :", ["absorbe le rouge", "renvoie le rouge et absorbe les autres couleurs", "fabrique de la lumière rouge", "renvoie toutes les couleurs"], 1, "La couleur vue est celle qui est renvoyée vers nos yeux."],
        ["Pourquoi des astronautes sur la Lune ne peuvent-ils pas s'entendre directement ?", ["Le son y est trop lent", "Il n'y a pas d'air (de milieu) pour transmettre le son", "Leurs oreilles ne marchent plus", "La Lune est trop froide"], 1, "Le son a besoin de particules pour se propager ; la Lune n'a presque pas d'atmosphère."],
        ["Un son a maintenant une fréquence plus élevée. Il sera :", ["plus fort", "plus faible", "plus aigu", "plus grave"], 2, "Fréquence plus élevée = plus de vibrations par seconde = son plus aigu."]
      ],
      explain: "Explique comment se forme un arc-en-ciel après la pluie, et pourquoi on voit l'éclair avant d'entendre le tonnerre."
    },
    {
      id: "s10",
      t: "L'électricité",
      s: "Circuits, intensité, tension, résistance, série et dérivation, sécurité et coût",
      goals: [
        "Je sais schématiser des circuits simples et mesurer correctement l'intensité et la tension.",
        "Je sais utiliser U = R × I et comparer les circuits en série et en dérivation.",
        "Je sais expliquer la sécurité électrique et calculer le coût de l'énergie électrique."
      ],
      body: `<p>Un <b>circuit</b> électrique est une boucle fermée qui permet au courant de circuler d'une borne de la pile, à travers les dipôles, jusqu'à l'autre borne. S'il y a une ouverture (interrupteur ouvert, fil coupé), le courant s'arrête.</p>
<table>
<tr><th>Grandeur</th><th>Signification</th><th>Unité</th><th>Se mesure avec</th></tr>
<tr><td>Intensité (I)</td><td>Débit du courant électrique</td><td>ampère (A)</td><td>Ampèremètre, branché en <b>série</b></td></tr>
<tr><td>Tension (U)</td><td>La « poussée » qui fait circuler le courant ; énergie donnée à chaque charge</td><td>volt (V)</td><td>Voltmètre, branché en <b>dérivation</b> aux bornes du dipôle</td></tr>
<tr><td>Résistance (R)</td><td>Opposition d'un dipôle au passage du courant</td><td>ohm (Ω)</td><td>Calculée à partir de U et I</td></tr>
</table>
<p><b>Loi d'Ohm : U = R × I</b>. Donc I = U ÷ R et R = U ÷ I. (En anglais on écrit souvent V = IR.)</p>
<div class="ex"><b>Exemple 1 : Utiliser la loi d'Ohm</b><br>Une ampoule de lampe de poche a une résistance de 6 Ω et est branchée sur une pile de 3 V. Intensité : I = U ÷ R = 3 ÷ 6 = 0,5 A. Avec une pile de 6 V, I = 6 ÷ 6 = 1 A : la tension double, l'intensité double (pour la même résistance).</div>
<h4>Série et dérivation</h4>
<table>
<tr><th></th><th>Série (une seule boucle)</th><th>Dérivation (plusieurs branches)</th></tr>
<tr><td>Intensité</td><td>La même partout dans la boucle</td><td>Se partage entre les branches ; totale = somme des intensités des branches</td></tr>
<tr><td>Tension</td><td>Partagée entre les dipôles</td><td>La même aux bornes de chaque branche</td></tr>
<tr><td>Ajouter des lampes</td><td>Toutes brillent moins</td><td>Chaque lampe brille autant</td></tr>
<tr><td>Une lampe grille</td><td>Toutes s'éteignent</td><td>Les autres restent allumées</td></tr>
<tr><td>Résistance totale</td><td>R = R<sub>1</sub> + R<sub>2</sub> + ...</td><td>Plus petite que la plus petite résistance</td></tr>
</table>
<p>Les maisons sont câblées en <b>dérivation</b> : chaque appareil reçoit toute la tension et peut être allumé ou éteint seul. Certaines guirlandes décoratives bon marché sont en série : quand une ampoule grille, toute la guirlande s'éteint.</p>
<h4>Sécurité électrique</h4>
<ul>
<li>Ne jamais toucher un interrupteur ou une prise avec les mains mouillées : l'eau diminue la résistance de la peau et un courant dangereux peut traverser le corps.</li>
<li>Un <b>fusible</b> ou un <b>disjoncteur</b> coupe le circuit si l'intensité est trop forte, ce qui évite la surchauffe et les incendies.</li>
<li>Le <b>fil de terre</b> évacue le courant vers le sol si la carcasse métallique d'un appareil est sous tension.</li>
<li>Ne pas surcharger une prise ou une multiprise ; ne pas utiliser de câbles abîmés ; s'éloigner des fils électriques tombés après un cyclone.</li>
<li>Ne jamais se brancher illégalement sur les lignes de la rue (« prise ») : cela cause des électrocutions mortelles et des incendies.</li>
</ul>
<h4>Le coût de l'énergie</h4>
<p>La puissance (P) indique la vitesse à laquelle l'énergie est utilisée, en watts (W) ou kilowatts (kW). <b>Énergie (kWh) = puissance (kW) × durée (h)</b>. <b>Coût = énergie (kWh) × prix du kWh</b>.</p>
<div class="ex"><b>Exemple 2 : Un ventilateur pendant une nuit chaude</b><br>Un ventilateur de 50 W fonctionne 8 heures. 50 W = 0,05 kW. Énergie = 0,05 × 8 = 0,4 kWh. Si le kWh coûte 15 gourdes, coût = 0,4 × 15 = 6 gourdes par nuit. Un fer à repasser de 1 000 W utilisé seulement 1 heure consomme 1 kWh : plus que 2 nuits de ventilateur.</div>
<div class="try"><b>À toi.</b> Deux lampes identiques sont branchées en dérivation sur une batterie de 12 V. Chaque lampe a une résistance de 24 Ω. (a) Quelle est la tension aux bornes de chaque lampe ? (b) Quelle est l'intensité dans chaque lampe ? (c) Quelle est l'intensité totale fournie par la batterie ?
<details><summary>Réponse</summary>(a) 12 V chacune (en dérivation, même tension dans chaque branche). (b) I = U ÷ R = 12 ÷ 24 = 0,5 A. (c) 0,5 + 0,5 = 1 A.</details></div>
<div class="tip"><b>Erreur fréquente :</b> « Le courant s'use en faisant le tour du circuit. » En série, l'intensité est la même avant et après une lampe ; ce que la lampe utilise, c'est de l'<b>énergie</b>, qu'elle transforme en lumière et en chaleur. Autre erreur : l'ampèremètre se branche en série, le voltmètre en dérivation ; les inverser donne de fausses mesures et peut abîmer l'appareil.</div>`,
      quiz: [
        ["Comment brancher un ampèremètre ?", ["En dérivation aux bornes de la lampe", "En série avec la lampe", "Peu importe", "Seulement sur l'interrupteur"], 1, "L'ampèremètre mesure le courant qui le traverse : il se branche en série."],
        ["Une batterie de 12 V fait passer un courant de 2 A dans une résistance. Quelle est sa valeur ?", ["24 Ω", "6 Ω", "10 Ω", "14 Ω"], 1, "R = U ÷ I = 12 ÷ 2 = 6 Ω."],
        ["Pourquoi les maisons sont-elles câblées en dérivation ?", ["Cela utilise moins de fil", "Chaque appareil reçoit toute la tension et peut fonctionner seul", "L'intensité est la même partout", "Cela augmente la résistance totale"], 1, "En dérivation, chaque branche a toute la tension du secteur et fonctionne indépendamment."],
        ["Un chauffe-eau de 2 kW fonctionne 3 heures. Quelle énergie consomme-t-il ?", ["6 kWh", "1,5 kWh", "5 kWh", "0,67 kWh"], 0, "Énergie = P × t = 2 kW × 3 h = 6 kWh."],
        ["À quoi sert un fusible ?", ["À augmenter l'intensité", "À stocker l'électricité", "À ouvrir le circuit si l'intensité devient trop forte", "À faire briller la lampe plus fort"], 2, "Le fil du fusible fond si le courant est trop fort, ce qui évite un incendie."]
      ],
      explain: "Explique la différence entre un circuit en série et un circuit en dérivation, et dis lequel tu choisirais pour éclairer une maison, et pourquoi."
    }
  ]
};
