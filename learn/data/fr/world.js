DATA.world = {
  units: [
    {
      id: "w1",
      t: "Cartes et localisation",
      s: "Latitude, longitude, échelle, projections, continents, océans et fuseaux horaires",
      goals: [
        "Je sais localiser un lieu avec sa latitude et sa longitude.",
        "Je sais utiliser l'échelle d'une carte pour calculer une distance réelle.",
        "Je sais expliquer pourquoi toute carte plane déforme la Terre et me demander qui l'a faite et pourquoi."
      ],
      body: `<p>Le géographe se pose trois questions : <b>Où est-ce ? Pourquoi là ? Comment le sait-on ?</b> La carte est son outil principal, mais toute carte est faite par quelqu'un, dans un but précis.</p>
<h4>1. Latitude et longitude</h4>
<p>Imagine un quadrillage tracé sur le globe.</p>
<ul>
<li>Les <b>parallèles</b> vont d'est en ouest. La <b>latitude</b> indique la distance au nord ou au sud de l'<b>équateur</b> (0°), jusqu'à 90° à chaque pôle.</li>
<li>Les <b>méridiens</b> vont d'un pôle à l'autre. La <b>longitude</b> indique la distance à l'est ou à l'ouest du <b>méridien d'origine</b> (0°, qui passe par Greenwich, près de Londres), jusqu'à 180°.</li>
</ul>
<p>On écrit toujours la latitude d'abord. Port-au-Prince se trouve à environ <b>18,5° N, 72,3° O</b>. Dakar (Sénégal) est à environ 14,7° N, 17,5° O : elle est un peu plus proche de l'équateur que Port-au-Prince.</p>
<h4>2. L'échelle</h4>
<p>L'échelle indique combien la réalité a été réduite. Une échelle de <b>1/50 000</b> signifie que 1 cm sur la carte = 50 000 cm = 500 m dans la réalité.</p>
<table><tr><th>Échelle</th><th>1 cm sur la carte =</th><th>Utile pour</th></tr>
<tr><td>1/10 000</td><td>100 m</td><td>une ville, des rues</td></tr>
<tr><td>1/50 000</td><td>500 m</td><td>une commune, la randonnée</td></tr>
<tr><td>1/1 000 000</td><td>10 km</td><td>un pays entier</td></tr></table>
<h4>3. Les projections : pourquoi toute carte plane est un peu fausse</h4>
<p>On ne peut pas aplatir une peau d'orange sans l'étirer ou la déchirer. Une <b>projection</b> est une méthode pour mettre la Terre ronde à plat ; chacune déforme quelque chose : les surfaces, les formes, les distances ou les directions.</p>
<ul>
<li>La <b>projection de Mercator</b> (1569) conserve les directions, ce qui aidait les marins, mais elle agrandit énormément les terres proches des pôles. Le Groenland y paraît aussi grand que l'Afrique, alors que l'Afrique est environ 14 fois plus grande.</li>
<li>Les <b>projections équivalentes</b> (comme Gall-Peters) respectent les surfaces mais étirent les formes.</li>
<li>Les projections de compromis (Robinson, Winkel Tripel) déforment un peu tout.</li>
</ul>
<h4>4. Continents, océans et fuseaux horaires</h4>
<p>On compte souvent <b>7 continents</b> (Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Asie, Europe, Océanie) et <b>5 océans</b> (Pacifique, Atlantique, Indien, Austral, Arctique). En France et dans beaucoup d'écoles haïtiennes, on enseigne aussi 5 ou 6 continents (une seule « Amérique ») : c'est une convention, pas un fait de la nature. Haïti se trouve sur l'île d'Haïti (Hispaniola), dans la mer des Caraïbes, en Amérique.</p>
<p>La Terre fait un tour de 360° en 24 heures, soit <b>15° par heure</b>. C'est pourquoi le monde est divisé en environ 24 <b>fuseaux horaires</b>, comptés à partir de l'heure UTC (l'heure à 0°). Haïti est à UTC−5 (UTC−4 quand l'heure d'été est appliquée). Quand il est 12 h UTC, il est 7 h à Port-au-Prince (UTC−5) et 13 h à Lagos (UTC+1).</p>
<div class="ex"><b>Analyse de document : une carte est un point de vue.</b> En 1154, le savant al-Idrissi réalise une célèbre carte du monde pour le roi Roger II de Sicile. Le sud est en haut, et l'Europe est petite, en bas.
<ol><li><b>Qui l'a faite ?</b> Un géographe musulman au service d'un roi chrétien, à partir des récits de voyageurs et de marchands.</li>
<li><b>Quand ?</b> Au XII<sup>e</sup> siècle, avant que les Européens ne connaissent l'Amérique : elle n'y figure donc pas.</li>
<li><b>Pourquoi ?</b> Pour montrer le monde connu à un souverain intéressé par le commerce et le pouvoir.</li>
<li><b>Est-elle fiable ?</b> Très utile pour savoir ce que les peuples de la Méditerranée connaissaient en 1154, mais pas pour mesurer des distances exactes. Mettre le nord en haut n'est qu'une habitude ; aucun des deux choix n'est « le bon ».</li></ol></div>
<div class="try"><b>À toi.</b> Sur une carte au 1/200 000, Port-au-Prince et Léogâne sont à environ 15 cm l'une de l'autre (à vol d'oiseau). Quelle est la distance réelle ?
<details><summary>Réponse</summary>1 cm = 200 000 cm = 2 km. Donc 15 cm × 2 km = <b>30 km</b> à vol d'oiseau (la route est plus longue).</details></div>
<div class="tip"><b>Erreur fréquente :</b> inverser l'ordre. Dis « latitude d'abord, longitude ensuite » et ajoute toujours N/S et E/O. « 18° 72° » ne veut rien dire sans direction.</div>`,
      quiz: [
        ["Quelle ligne se trouve à 0° de latitude ?",["L'équateur","Le méridien de Greenwich","Le tropique du Cancer","La ligne de changement de date"],0,"La latitude se mesure vers le nord et vers le sud à partir de l'équateur, qui est à 0°."],
        ["Sur une carte au 1/50 000, 4 cm représentent :",["200 m","20 km","50 km","2 km"],3,"1 cm = 50 000 cm = 500 m, donc 4 cm = 2 000 m = 2 km."],
        ["Pourquoi le Groenland paraît-il immense sur une carte de Mercator ?",["Il est vraiment plus grand que l'Afrique","La carte a été dessinée au Groenland","Mercator agrandit les surfaces de plus en plus vers les pôles","Il a été mesuré par satellite"],2,"Mercator conserve les directions pour les marins mais agrandit les régions loin de l'équateur. L'Afrique est environ 14 fois plus grande."],
        ["La Terre tourne de 15° en :",["une minute","une heure","un jour","une semaine"],1,"360° en 24 heures = 15° par heure ; d'où des fuseaux d'environ 15°."],
        ["Quand il est 12 h UTC, quelle heure est-il dans un lieu à UTC−5, comme Port-au-Prince ?",["7 h","5 h","17 h","12 h"],0,"UTC−5 signifie cinq heures de moins : 12 − 5 = 7 h."]
      ],
      explain: "Explique à un camarade pourquoi aucune carte plane du monde n'est parfaite, et pourquoi on peut choisir une projection plutôt qu'une autre."
    },
    {
      id: "w2",
      t: "Une planète en mouvement",
      s: "Tectonique des plaques, séismes, volcans, cyclones et préparation aux catastrophes",
      goals: [
        "Je sais décrire le mouvement des plaques tectoniques et ce qui se passe à leurs limites.",
        "Je sais expliquer comment se forment les séismes, les volcans et les cyclones.",
        "Je sais décrire comment les personnes et les communautés se préparent aux aléas naturels."
      ],
      body: `<p>La Terre semble solide, mais sa surface bouge sans arrêt. Un <b>aléa naturel</b> (séisme, éruption, tempête) devient une <b>catastrophe</b> quand il cause de graves dommages aux populations. L'ampleur des dégâts dépend beaucoup de choix humains : constructions, aménagement, alertes et préparation.</p>
<h4>1. L'intérieur de la Terre et la tectonique des plaques</h4>
<p>La Terre est formée de couches : la fine <b>croûte</b>, le <b>manteau</b> très chaud, le <b>noyau externe</b> liquide et le <b>noyau interne</b> solide. La croûte et le haut du manteau sont découpés en une quinzaine de grandes <b>plaques tectoniques</b> qui se déplacent de quelques centimètres par an, à peu près à la vitesse de pousse des ongles.</p>
<table><tr><th>Limite</th><th>Mouvement</th><th>Exemple</th></tr>
<tr><td>Divergente</td><td>les plaques s'écartent</td><td>dorsale médio-atlantique ; rift est-africain</td></tr>
<tr><td>Convergente</td><td>les plaques se rapprochent ; l'une peut plonger sous l'autre (subduction)</td><td>Andes ; Himalaya ; volcans des Petites Antilles</td></tr>
<tr><td>Transformante</td><td>les plaques coulissent l'une contre l'autre</td><td>faille de San Andreas ; failles qui traversent Haïti</td></tr></table>
<h4>2. Les séismes</h4>
<p>Aux limites des plaques, les roches se bloquent, la tension s'accumule, puis elles glissent brusquement. L'énergie se propage en <b>ondes sismiques</b>. Le point de départ sous terre est le <b>foyer</b> ; le point à la surface juste au-dessus est l'<b>épicentre</b>. On mesure la taille d'un séisme par sa <b>magnitude</b> ; chaque degré de plus libère environ 32 fois plus d'énergie.</p>
<p>Haïti se trouve à la limite entre la plaque <b>nord-américaine</b> et la plaque <b>caraïbe</b>, qui coulissent l'une contre l'autre. Le <b>12 janvier 2010</b> à 16 h 53, un séisme de magnitude 7,0 a frappé près de Léogâne, à environ 25 km de Port-au-Prince. Il était peu profond et proche d'une capitale très peuplée, où beaucoup de bâtiments n'étaient pas construits pour résister aux séismes. Des écoles, des maisons, des hôpitaux et le Palais national se sont effondrés. Les estimations du nombre de morts varient beaucoup selon les sources, d'environ 100 000 à plus de 300 000 ; derrière chaque chiffre, il y a des familles qui se souviennent. Les Haïtiens ont montré un immense courage, dégageant leurs voisins à mains nues. Le 14 août 2021, un séisme de magnitude 7,2 a touché la presqu'île du Sud (Nippes, Sud, Grand'Anse), faisant plus de 2 000 morts.</p>
<h4>3. Les volcans</h4>
<p>La plupart des volcans se forment aux limites convergentes ou divergentes, ou au-dessus de « points chauds » (Hawaï). Autour du Pacifique, séismes et volcans sont si nombreux qu'on parle de <b>ceinture de feu</b>. Dans la Caraïbe, le volcan de la Soufrière (Soufrière Hills) à Montserrat est entré en éruption à partir de 1995 et a détruit la capitale, Plymouth ; la Soufrière de Saint-Vincent a explosé en avril 2021. Grâce à la surveillance, des milliers de personnes ont été évacuées à temps.</p>
<h4>4. Les cyclones tropicaux</h4>
<p>Ouragan, typhon et cyclone désignent le même type de tempête selon les régions. Ils se forment au-dessus d'une mer chaude (environ 26,5 °C ou plus), qui leur fournit leur énergie. Dans l'Atlantique, la saison va du <b>1<sup>er</sup> juin au 30 novembre</b>. L'échelle de Saffir-Simpson les classe de la catégorie 1 (vents d'au moins 119 km/h) à la catégorie 5 (au moins 252 km/h). Les plus grands dangers sont souvent l'<b>onde de tempête</b> (la mer qui envahit la côte) et les inondations dues aux pluies. L'ouragan Matthew (octobre 2016) a frappé le sud-ouest d'Haïti en catégorie 4.</p>
<h4>5. Se préparer</h4>
<ul><li>Séisme : <b>se baisser, s'abriter, s'agripper</b>. Sous une table solide, loin des fenêtres. Dehors, s'éloigner des bâtiments et des murs.</li>
<li>Construire ou renforcer les maisons : bonnes fondations, fers à béton, béton de qualité.</li>
<li>Cyclone : suivre les alertes officielles, connaître son abri, préparer un kit (eau, nourriture, lampe, radio, papiers dans du plastique, médicaments).</li>
<li>Tsunami : si la mer se retire brusquement ou si un fort séisme secoue la côte, monter tout de suite en hauteur.</li></ul>
<div class="ex"><b>Analyse de document : pourquoi les bilans de 2010 diffèrent-ils ?</b>
<ol><li><b>Qui les a produits ?</b> Le gouvernement haïtien, des agences internationales, des chercheurs indépendants à partir d'enquêtes.</li>
<li><b>Quand ?</b> Certains dans les premières semaines (chaos, nombreux disparus), d'autres des mois ou un an après.</li>
<li><b>Comment ?</b> En comptant les corps enterrés, en estimant à partir d'enquêtes auprès des ménages ou à partir des bâtiments détruits : des méthodes différentes donnent des résultats différents.</li>
<li><b>Qu'est-ce qui a pu influencer les chiffres ?</b> Des enterrements collectifs sans registre ; le besoin d'attirer l'aide ; des pressions politiques ; la vraie difficulté de compter.</li>
<li><b>Conclusion :</b> un historien prudent écrit « les estimations vont de ... à ... » en citant ses sources, au lieu de présenter un seul chiffre comme certain.</li></ol></div>
<div class="try"><b>À toi.</b> Deux séismes ont des magnitudes de 6,0 et 7,0. Un camarade dit : « Le deuxième est juste un peu plus fort. » A-t-il raison ?
<details><summary>Réponse</summary>Non. Chaque degré de magnitude correspond à environ 32 fois plus d'énergie. Un séisme de 7,0 libère environ 32 fois plus d'énergie qu'un séisme de 6,0. Les dégâts dépendent aussi de la profondeur, de la distance aux habitants et de la qualité des constructions.</details></div>
<div class="tip"><b>À retenir :</b> « Ce ne sont pas les séismes qui tuent, ce sont les bâtiments qui s'effondrent. » Bien construire et se préparer sauve le plus de vies.</div>`,
      quiz: [
        ["Quel type de limite de plaques traverse Haïti ?",["Divergente (les plaques s'écartent)","Transformante (les plaques coulissent)","Un point chaud","Il n'y a aucune limite près d'Haïti"],1,"Les plaques caraïbe et nord-américaine coulissent le long de failles qui traversent Haïti."],
        ["Le point de la surface situé juste au-dessus du départ d'un séisme s'appelle :",["l'épicentre","la chambre magmatique","le foyer","la faille"],0,"Le foyer est sous terre ; l'épicentre est le point de la surface juste au-dessus."],
        ["Les cyclones tirent surtout leur énergie :",["des vents froids polaires","des séismes sous-marins","des cendres volcaniques","de l'eau chaude de l'océan"],3,"L'eau chaude (environ 26,5 °C ou plus) s'évapore et libère la chaleur qui alimente la tempête."],
        ["Pendant un séisme, dans un bâtiment, il faut :",["descendre l'escalier en courant","se placer près d'une fenêtre","se baisser, s'abriter sous une table solide et s'agripper","prendre l'ascenseur"],2,"Se baisser, s'abriter, s'agripper protège des chutes d'objets ; courir pendant les secousses cause beaucoup de blessures."],
        ["Pourquoi les sources donnent-elles des bilans différents pour 2010 ?",["Parce qu'une seule source est honnête","À cause de méthodes, de dates et de buts différents","Parce que le séisme a eu lieu deux fois","Parce que personne n'a essayé de compter"],1,"Les chiffres ont été produits à des moments différents, par des groupes différents, avec des méthodes différentes : on donne donc une fourchette et on cite les sources."]
      ],
      explain: "Explique pourquoi un séisme de même magnitude peut provoquer une catastrophe dans un endroit et beaucoup moins de dégâts ailleurs."
    },
    {
      id: "w3",
      t: "Temps, climats et changement climatique",
      s: "Zones climatiques, effet de serre, conséquences, adaptation et petits États insulaires",
      goals: [
        "Je sais distinguer le temps qu'il fait et le climat, et nommer les grandes zones climatiques.",
        "Je sais expliquer les causes et les conséquences du changement climatique à l'aide de preuves.",
        "Je sais comparer adaptation et atténuation, avec des exemples de petits États insulaires."
      ],
      body: `<p>Le <b>temps</b> (la météo), c'est l'état de l'atmosphère à un moment et à un endroit : « Il pleut à Jacmel aujourd'hui. » Le <b>climat</b>, c'est la moyenne sur une longue période, en général 30 ans : « À Jacmel, il fait chaud toute l'année, avec une saison des pluies. » Le temps, c'est ton humeur du jour ; le climat, c'est ton caractère.</p>
<h4>1. Qu'est-ce qui détermine le climat ?</h4>
<ul><li><b>La latitude :</b> près de l'équateur, les rayons du Soleil arrivent plus directement, il fait donc plus chaud.</li>
<li><b>L'altitude :</b> la température baisse d'environ 6 °C tous les 1 000 m. C'est pourquoi il fait plus frais à Kenscoff qu'à Port-au-Prince.</li>
<li><b>La distance à la mer :</b> l'océan adoucit le climat des côtes.</li>
<li><b>Les vents et les courants marins :</b> les alizés apportent la pluie sur les versants nord-est des îles caraïbes ; de l'autre côté des montagnes, une zone plus sèche se forme (« à l'abri » de la pluie).</li></ul>
<table><tr><th>Zone climatique</th><th>Caractéristiques</th><th>Exemples</th></tr>
<tr><td>Tropicale</td><td>chaude toute l'année, humide ou avec saison sèche et saison des pluies</td><td>Haïti, Amazonie, bassin du Congo, Indonésie</td></tr>
<tr><td>Aride (désertique)</td><td>très peu de pluie</td><td>Sahara, Atacama, désert d'Arabie</td></tr>
<tr><td>Tempérée</td><td>douce, quatre saisons</td><td>France, sud du Chili, est de la Chine</td></tr>
<tr><td>Continentale</td><td>étés chauds, hivers très froids</td><td>Canada, Russie</td></tr>
<tr><td>Polaire</td><td>froide toute l'année</td><td>Antarctique, Groenland</td></tr></table>
<h4>2. L'effet de serre et le changement climatique</h4>
<p>Des gaz comme le dioxyde de carbone (CO<sub>2</sub>) et le méthane retiennent une partie de la chaleur qui quitte la Terre, comme une couverture. Cet <b>effet de serre</b> naturel rend la planète habitable. Depuis la révolution industrielle, les humains en ont ajouté beaucoup, surtout en brûlant du charbon, du pétrole et du gaz, et en détruisant des forêts. Le CO<sub>2</sub> dans l'air est passé d'environ 280 parties par million (ppm) avant 1800 à plus de 420 ppm aujourd'hui. La planète s'est réchauffée d'environ 1,1 à 1,3 °C depuis la fin du XIX<sup>e</sup> siècle. Les rapports des scientifiques (GIEC) concluent que les activités humaines en sont la cause principale.</p>
<h4>3. Les conséquences</h4>
<ul><li>Le niveau de la mer monte (l'eau se dilate en se réchauffant et les glaces sur les continents fondent).</li>
<li>Canicules, pluies extrêmes et sécheresses plus intenses ; cyclones plus puissants en moyenne.</li>
<li>Les coraux blanchissent ; la pêche et l'agriculture sont touchées.</li></ul>
<p>Les <b>petits États insulaires en développement</b> (Haïti, Jamaïque, Bahamas, Fidji, Tuvalu, Maldives...) émettent très peu de gaz à effet de serre mais sont parmi les plus menacés. Réunis dans l'Alliance des petits États insulaires, ils ont défendu l'objectif de 1,5 °C inscrit dans l'<b>Accord de Paris (2015)</b>, qui vise à maintenir le réchauffement nettement en dessous de 2 °C.</p>
<h4>4. Agir : atténuation et adaptation</h4>
<table><tr><th>Atténuation (réduire la cause)</th><th>Adaptation (vivre avec les effets)</th></tr>
<tr><td>énergie solaire et éolienne, réchauds économes</td><td>planter et protéger les mangroves contre les ondes de tempête</td></tr>
<tr><td>reboiser, protéger les forêts</td><td>cultures résistantes à la sécheresse, récupération de l'eau de pluie</td></tr>
<tr><td>transports en commun</td><td>systèmes d'alerte, bâtiments plus solides</td></tr></table>
<div class="ex"><b>Analyse de document : la « courbe de Keeling ».</b> Depuis 1958, on mesure le CO<sub>2</sub> sur le volcan Mauna Loa, à Hawaï, grâce à un projet lancé par le scientifique Charles David Keeling. La courbe monte chaque année, avec un petit zigzag selon les saisons.
<ol><li><b>Qui ?</b> Des scientifiques d'instituts de recherche, avec des instruments de mesure.</li>
<li><b>Où et pourquoi là ?</b> Loin des villes et des usines, pour que la pollution locale ne fausse pas le résultat.</li>
<li><b>Fiable ?</b> Oui, très : la même méthode depuis plus de 60 ans, vérifiée par d'autres stations dans le monde.</li>
<li><b>Limite :</b> elle montre le CO<sub>2</sub>, pas la température. Pour relier les deux, il faut d'autres sources.</li></ol>
Compare : on lit souvent qu'« Haïti n'a plus que 2 % de forêts ». Les études donnent des chiffres très différents sur la couverture d'arbres d'Haïti, selon qu'elles comptent seulement la forêt naturelle ancienne ou tous les arbres, y compris les arbres fruitiers et ceux des champs. Demande-toi toujours : <b>qu'a-t-on mesuré exactement, et comment ?</b></div>
<div class="try"><b>À toi.</b> Atténuation ou adaptation ? (a) construire une maison sur pilotis dans une zone inondable ; (b) une école qui installe des panneaux solaires ; (c) replanter la mangrove sur la côte.
<details><summary>Réponse</summary>(a) adaptation ; (b) atténuation ; (c) les deux : la mangrove protège la côte des vagues (adaptation) et stocke du carbone (atténuation).</details></div>
<div class="tip"><b>Attention :</b> une journée froide ne prouve pas que le changement climatique est faux, et une journée chaude ne le prouve pas non plus. Le climat, ce sont des moyennes sur longtemps.</div>`,
      quiz: [
        ["Quelle phrase décrit le climat et non le temps ?",["Il fait nuageux ce matin.","Il y aura un orage ce soir.","Au Cap-Haïtien, il fait chaud toute l'année, avec une saison des pluies.","Il est tombé 20 mm de pluie hier."],2,"Le climat décrit la moyenne sur de nombreuses années."],
        ["Pourquoi fait-il plus frais à Kenscoff qu'à Port-au-Prince ?",["Kenscoff est plus loin de l'équateur","Kenscoff est plus en altitude","Il y a plus de voitures","Kenscoff est dans un autre fuseau horaire"],1,"La température baisse d'environ 6 °C tous les 1 000 m d'altitude."],
        ["La principale cause humaine du changement climatique récent est :",["la combustion des énergies fossiles et la déforestation","les volcans","le rapprochement de la Lune","les séismes"],0,"Brûler charbon, pétrole et gaz et détruire les forêts ajoute des gaz qui retiennent la chaleur."],
        ["Planter des mangroves pour réduire les dégâts des ondes de tempête est surtout un exemple :",["de point chaud","de déforestation","d'effet de serre","d'adaptation"],3,"Cela aide à vivre avec les effets du changement climatique ; la mangrove stocke aussi du carbone."],
        ["Pourquoi les mesures de CO2 du Mauna Loa sont-elles jugées fiables ?",["La station est dans une grande ville","Elles ont été écrites par un homme politique","Même méthode rigoureuse depuis 1958, vérifiée par d'autres stations","Elles mesurent directement la température"],2,"Des mesures longues et régulières, loin de la pollution, vérifiées ailleurs, constituent une preuve solide."]
      ],
      explain: "Explique pourquoi les petits États insulaires comme Haïti sont très menacés par le changement climatique alors qu'ils émettent très peu de gaz à effet de serre."
    },
    {
      id: "w4",
      t: "Les premières civilisations",
      s: "Mésopotamie, Égypte, vallée de l'Indus, Chine et Amériques (Mayas, Incas, Taïnos)",
      goals: [
        "Je sais reconnaître les caractéristiques communes des premières civilisations et expliquer pourquoi beaucoup sont nées près des fleuves.",
        "Je sais comparer des civilisations d'Asie, d'Afrique et des Amériques.",
        "Je sais expliquer comment historiens et archéologues connaissent des peuples qui ont laissé peu d'écrits."
      ],
      body: `<p>Il y a environ 10 000 ans, dans plusieurs régions du monde, des êtres humains ont commencé à cultiver la terre. L'agriculture a produit des <b>surplus</b> (de la nourriture en plus), si bien que tout le monde n'avait plus besoin de cultiver. Certains sont devenus prêtres, soldats, marchands, scribes ou artisans. Les villages sont devenus des villes. Les historiens parlent de <b>civilisation</b> quand on trouve : des villes, un gouvernement, des métiers spécialisés, des classes sociales, une religion organisée, et souvent l'écriture et de grands monuments.</p>
<h4>1. Les civilisations des vallées fluviales</h4>
<table><tr><th>Civilisation</th><th>Où / quand (environ)</th><th>On s'en souvient pour</th></tr>
<tr><td>Mésopotamie (Sumer, Babylone)</td><td>entre le Tigre et l'Euphrate (Irak actuel), dès 3500 av. J.-C.</td><td>l'écriture cunéiforme (vers 3200 av. J.-C.), la roue, le code de Hammourabi (vers 1754 av. J.-C.)</td></tr>
<tr><td>Égypte ancienne</td><td>vallée du Nil, unifiée vers 3100 av. J.-C.</td><td>hiéroglyphes, pharaons, grande pyramide de Gizeh (vers 2560 av. J.-C.)</td></tr>
<tr><td>Vallée de l'Indus (civilisation harappéenne)</td><td>Indus (Pakistan et nord-ouest de l'Inde actuels), vers 2600-1900 av. J.-C.</td><td>villes planifiées comme Mohenjo-daro, avec égouts et bains ; écriture pas encore déchiffrée</td></tr>
<tr><td>Chine ancienne (Shang)</td><td>fleuve Jaune (Huang He), vers 1600-1046 av. J.-C.</td><td>bronzes, os oraculaires portant les plus anciens caractères chinois</td></tr></table>
<p>Le fleuve apportait l'eau pour les cultures, un sol fertile grâce aux crues, du poisson et une voie pour le commerce. Mais les crues pouvaient aussi tout détruire : il fallait creuser des canaux et bâtir des digues, ce qui demandait de l'organisation et des chefs.</p>
<h4>2. Les Amériques</h4>
<p>Les civilisations des Amériques se sont développées seules, sans contact avec l'Asie ou l'Europe.</p>
<ul><li><b>Caral (Norte Chico, Pérou)</b>, vers 3000 av. J.-C. : l'une des plus anciennes villes du monde, avec des pyramides.</li>
<li><b>Les Mayas</b> (Mexique et Amérique centrale), période classique vers 250-900 apr. J.-C. : cités-États comme Tikal et Palenque, une écriture complète, des calendriers très précis et un signe pour le zéro. Des millions de Mayas vivent encore dans la région aujourd'hui.</li>
<li><b>Les Incas</b> (Andes, XV<sup>e</sup>-XVI<sup>e</sup> siècles) : capitale Cuzco, environ 40 000 km de routes, cultures en terrasses, et le <b>quipu</b>, des cordelettes à nœuds pour noter les nombres.</li>
<li><b>Les Taïnos</b> (Grandes Antilles, dont Ayiti, vers 1200-1500) : Ayiti était divisée en cinq caciquats dirigés par des caciques, comme le Xaragua, où Anacaona était une cheffe respectée. Ils cultivaient le manioc, le maïs et la patate douce sur des buttes appelées <b>conucos</b>, construisaient des canots, jouaient à un jeu de balle (batey) et honoraient des esprits représentés par des <b>zémis</b>. Le nom « Ayiti » et des mots comme hamac, canot et ouragan (huracán) viennent des langues taïnos.</li></ul>
<div class="ex"><b>Analyse de documents : comment connaît-on les Taïnos ?</b> Les Taïnos n'ont pas laissé de longs textes écrits ; on utilise donc deux types de sources.
<ol><li><b>Des écrits d'Espagnols</b>, comme Bartolomé de las Casas (XVI<sup>e</sup> siècle). <i>Qui ?</i> Un prêtre espagnol qui avait d'abord possédé des terres travaillées par des Taïnos, puis qui a fortement dénoncé leurs mauvais traitements. <i>Pourquoi ?</i> Pour convaincre le roi d'Espagne de protéger les peuples autochtones. <i>Fiable ?</i> Il a été témoin de certains faits, mais il a peut-être exagéré certains chiffres pour défendre sa cause, et il voyait la vie des Taïnos avec un regard européen et chrétien.</li>
<li><b>L'archéologie</b> : poteries, zémis, outils, traces de maisons et de terrains de jeu de balle. Ces objets n'ont pas été faits pour convaincre, mais il faut les interpréter.</li>
<li>Aussi : des études d'ADN montrent que beaucoup d'habitants de la Caraïbe ont aujourd'hui des ancêtres taïnos, et des mots et aliments taïnos (comme la cassave, kasav) existent encore.</li></ol>
<b>Bonne méthode :</b> croiser plusieurs types de sources et les comparer.</div>
<div class="try"><b>À toi.</b> Donne deux raisons pour lesquelles tant de civilisations sont nées près des fleuves, et un danger de vivre là.
<details><summary>Réponse</summary>Raisons : eau pour boire et cultiver ; sol fertile laissé par les crues ; poisson ; transport et commerce en bateau. Danger : les crues destructrices (ou des maladies liées à l'eau).</details></div>
<div class="tip"><b>Les dates :</b> avant Jésus-Christ (av. J.-C.), on compte à rebours : 3000 av. J.-C. est plus ancien que 1000 av. J.-C. Après J.-C., on compte normalement.</div>`,
      quiz: [
        ["Pourquoi l'agriculture a-t-elle rendu les villes possibles ?",["Elle remplaçait le besoin d'eau","Elle a mis fin à toutes les guerres","Elle obligeait les gens à se déplacer sans cesse","Elle a créé des surplus, donc certains ont pu faire d'autres métiers"],3,"Les surplus ont permis des métiers spécialisés : prêtres, scribes, marchands."],
        ["Quelle civilisation s'est développée le long du Nil ?",["La Mésopotamie","Les Incas","L'Égypte ancienne","Les Shang"],2,"La civilisation égyptienne dépendait de l'eau et des crues du Nil."],
        ["Qu'a de particulier l'écriture de la vallée de l'Indus ?",["C'est le premier alphabet","Elle n'a pas encore été déchiffrée","On la gravait seulement sur des pyramides","Elle a été inventée par les Mayas"],1,"Les chercheurs ne savent toujours pas la lire ; on s'appuie surtout sur l'archéologie."],
        ["Les Incas notaient les nombres avec :",["des quipus (cordelettes à nœuds)","des tablettes d'argile","des os oraculaires","des hiéroglyphes sur papyrus"],0,"Les quipus servaient aux comptes et aux registres."],
        ["Las Casas est une source utile mais limitée sur les Taïnos car :",["il était lui-même taïno","il a vécu au XXe siècle","il n'est jamais allé dans la Caraïbe","il a été témoin des faits mais écrivait pour convaincre et a pu exagérer"],3,"C'était un témoin avec un but précis : les historiens vérifient ses affirmations avec d'autres sources."]
      ],
      explain: "Explique comment les historiens peuvent connaître un peuple, comme les Taïnos, qui n'a pas laissé de longs textes écrits."
    },
    {
      id: "w5",
      t: "Empires classiques et échanges",
      s: "Grèce, Rome, Chine des Han, Mali, routes de la soie et diffusion des idées",
      goals: [
        "Je sais décrire les traits principaux de la Grèce, de Rome, de la Chine des Han et de l'empire du Mali.",
        "Je sais expliquer comment les routes commerciales reliaient l'Afrique, l'Asie et l'Europe.",
        "Je sais expliquer comment les idées, les inventions et les religions circulaient sur ces routes."
      ],
      body: `<p>Entre environ 500 av. J.-C. et 1500 apr. J.-C., de grands États et empires se sont développés en Afrique, en Asie et en Europe. Ils étaient reliés par des routes commerciales qui transportaient des marchandises, mais aussi des <b>idées, des techniques, des religions et des maladies</b>.</p>
<h4>1. Quatre puissances</h4>
<table><tr><th>Puissance</th><th>Dates (environ)</th><th>Traits principaux</th></tr>
<tr><td>Grèce antique (cités comme Athènes et Sparte)</td><td>vers 800-146 av. J.-C.</td><td>Athènes invente une première <b>démocratie</b> au V<sup>e</sup> siècle av. J.-C., mais seuls les citoyens hommes libres et adultes votent ; ni les femmes ni les esclaves. Philosophie, théâtre, mathématiques.</td></tr>
<tr><td>Rome</td><td>République dès 509 av. J.-C. ; Empire dès 27 av. J.-C. ; fin de l'Empire d'Occident en 476</td><td>Droit, routes, aqueducs, langue latine. L'Empire d'Orient (byzantin) dure jusqu'en 1453.</td></tr>
<tr><td>Chine des Han</td><td>206 av. J.-C.-220 apr. J.-C.</td><td>Fonctionnaires instruits recrutés sur examen ; papier (perfectionné vers 105) ; soie ; ouverture de routes vers l'ouest.</td></tr>
<tr><td>Empire du Mali (Afrique de l'Ouest)</td><td>vers 1235-1600</td><td>Fondé par Soundiata Keïta ; riche grâce à l'or et au commerce ; Tombouctou, centre de savoir.</td></tr></table>
<h4>2. Mansa Moussa et le commerce transsaharien</h4>
<p>Le Mali contrôlait des mines d'or et le commerce à travers le Sahara : des caravanes de chameaux échangeaient l'<b>or</b> d'Afrique de l'Ouest contre le <b>sel</b> du désert, ainsi que des tissus, du cuivre et des livres. <b>Mansa Moussa</b> (règne vers 1312-1337) fit le pèlerinage à La Mecque en 1324. Il voyageait avec des milliers de personnes et tant d'or que, selon l'auteur égyptien al-Umari, le prix de l'or au Caire baissa pendant des années. Il ramena des savants et des architectes ; les mosquées et les bibliothèques de Tombouctou devinrent célèbres.</p>
<h4>3. Les routes de la soie et l'océan Indien</h4>
<p>Les <b>routes de la soie</b> formaient un réseau de routes terrestres reliant la Chine, l'Asie centrale, la Perse, l'Inde, l'Arabie et la Méditerranée. Peu de marchands faisaient tout le trajet : les marchandises passaient de main en main. Sur l'<b>océan Indien</b>, les navires utilisaient les <b>vents de mousson</b>, qui changent de sens selon la saison, pour relier l'Afrique de l'Est (Kilwa, Mombasa), l'Arabie, l'Inde et l'Asie du Sud-Est.</p>
<table><tr><th>D'est en ouest</th><th>D'ouest en est</th></tr>
<tr><td>soie, papier, porcelaine, thé, plus tard la poudre</td><td>chevaux, verre, or et argent, laine</td></tr></table>
<h4>4. Comment se diffusaient les idées et les religions</h4>
<ul><li>Le <b>bouddhisme</b> est né en Inde (vers le V<sup>e</sup> siècle av. J.-C.) et s'est répandu par les routes de la soie jusqu'en Chine, en Corée et au Japon, porté par des moines et des marchands.</li>
<li>Le <b>christianisme</b> est né au I<sup>er</sup> siècle dans l'est de l'Empire romain et s'est diffusé par ses villes et ses routes ; il devient religion officielle de l'Empire en 380. Il atteint aussi l'Éthiopie (Aksoum) au IV<sup>e</sup> siècle.</li>
<li>L'<b>islam</b> est né en Arabie au VII<sup>e</sup> siècle. Il s'est étendu par la conquête dans certaines régions et, en Afrique de l'Ouest et en Asie du Sud-Est, surtout par les marchands et les lettrés.</li>
<li>Des idées comme la numération indienne (avec le zéro), arrivée en Europe par les savants arabes, ont suivi les mêmes chemins. Les maladies aussi : la peste noire s'est propagée le long des routes commerciales dans les années 1340.</li></ul>
<div class="ex"><b>Analyse de document : l'Atlas catalan (1375).</b> Cette carte, réalisée à Majorque (Espagne), montre un roi africain couronné tenant une grosse pépite d'or. La légende le présente comme le souverain du Mali.
<ol><li><b>Qui l'a faite ?</b> Un atelier de cartographes de Majorque, probablement le cartographe juif Abraham Cresques, pour un roi européen.</li>
<li><b>Quand ?</b> Environ 50 ans après le pèlerinage de Mansa Moussa.</li>
<li><b>Pourquoi ?</b> Pour montrer le monde connu et ses richesses à un protecteur puissant.</li>
<li><b>Que nous apprend-elle ?</b> Que la richesse du Mali était célèbre en Europe. Le cartographe n'est jamais allé au Mali : les détails viennent de récits de marchands.</li>
<li><b>Fiabilité :</b> bonne preuve de la réputation du Mali ; preuve plus faible de ce à quoi le Mali ressemblait vraiment. À comparer avec des sources arabes comme al-Umari et Ibn Battuta, qui a visité le Mali en 1352-1353.</li></ol></div>
<div class="try"><b>À toi.</b> On trouve une écharpe de soie chinoise de l'époque Han dans une tombe romaine. Aucun marchand chinois n'est allé à Rome. Comment est-elle arrivée là ?
<details><summary>Réponse</summary>Par les routes de la soie, de marchand en marchand : de la Chine aux marchands d'Asie centrale, puis aux Perses et à d'autres, jusqu'aux ports de la Méditerranée et à Rome. Chacun la revendait avec un bénéfice.</details></div>
<div class="tip"><b>Rester neutre :</b> pour parler d'une religion, dis ce que croient ses fidèles (« les bouddhistes suivent l'enseignement du Bouddha ») et comment elle s'est répandue, sans juger laquelle est vraie.</div>`,
      quiz: [
        ["Qui pouvait voter dans la démocratie athénienne ?",["Seulement les citoyens hommes, libres et adultes","Tous les habitants d'Athènes","Seulement les femmes et les esclaves","Seulement le roi"],0,"La démocratie athénienne excluait les femmes, les esclaves et les étrangers."],
        ["Le commerce transsaharien échangeait surtout :",["la soie contre le thé","le café contre le sucre","des chevaux contre du riz","l'or contre le sel"],3,"Les caravanes portaient l'or vers le nord et le sel du Sahara vers le sud."],
        ["Pourquoi le pèlerinage de Mansa Moussa en 1324 est-il célèbre ?",["Il a conquis l'Égypte","Il a découvert l'Amérique","Il a dépensé tant d'or que sa valeur a baissé au Caire","Il a fondé Rome"],2,"Selon al-Umari, ses dépenses firent baisser la valeur de l'or au Caire."],
        ["Les marins de l'océan Indien organisaient leurs voyages selon :",["les cyclones","les vents de mousson","les routes de la soie","le méridien de Greenwich"],1,"La mousson souffle dans un sens la moitié de l'année, puis dans l'autre sens."],
        ["Comment l'islam est-il surtout arrivé en Afrique de l'Ouest ?",["Par les marchands et les lettrés qui traversaient le Sahara","Par les routes de la soie en Chine","Par les explorateurs espagnols","Par les Incas"],0,"Des marchands et lettrés musulmans l'ont apporté par les routes transsahariennes."]
      ],
      explain: "Explique, avec un exemple, comment une route commerciale pouvait transporter autre chose que des marchandises."
    },
    {
      id: "w6",
      t: "Rencontres : explorations, échanges et esclavage",
      s: "Les grandes découvertes, l'échange colombien, la traite transatlantique et les résistances",
      goals: [
        "Je sais expliquer pourquoi des États européens ont lancé des expéditions et ce qui s'est passé à leur arrivée aux Amériques.",
        "Je sais décrire l'échange colombien et ses effets sur différents peuples.",
        "Je sais décrire la traite transatlantique et les nombreuses formes de résistance des Africains réduits en esclavage."
      ],
      body: `<p>Au XV<sup>e</sup> siècle, plusieurs puissances explorent les océans. Entre 1405 et 1433, les flottes chinoises de l'amiral <b>Zheng He</b> naviguent jusqu'en Afrique de l'Est. Le Portugal et l'Espagne veulent atteindre directement par la mer les épices et l'or d'Asie et d'Afrique, sans payer les intermédiaires du Moyen-Orient et d'Italie. De nouveaux navires, la boussole et de meilleures cartes rendent les longs voyages possibles.</p>
<h4>Frise chronologique</h4>
<table><tr><th>Date</th><th>Événement</th></tr>
<tr><td>1492</td><td>Christophe Colomb, au service de l'Espagne, atteint les Bahamas (octobre), puis Cuba et Ayiti (décembre), qu'il nomme Hispaniola.</td></tr>
<tr><td>1494</td><td>Traité de Tordesillas : l'Espagne et le Portugal se partagent les terres « découvertes », sans demander l'avis des peuples qui y vivent.</td></tr>
<tr><td>1498</td><td>Vasco de Gama (Portugal) atteint l'Inde en contournant l'Afrique.</td></tr>
<tr><td>1519-1522</td><td>L'expédition lancée par Magellan fait le tour du monde.</td></tr>
<tr><td>1519-1533</td><td>Conquête espagnole des empires aztèque (mexica) et inca.</td></tr></table>
<h4>Qu'est-il arrivé aux Taïnos ?</h4>
<p>En quelques décennies, la population taïno d'Ayiti s'effondre. Les causes : des maladies comme la variole, contre lesquelles ils n'avaient aucune immunité, le travail forcé dans les mines d'or et les champs (le système de l'<b>encomienda</b>), la violence et la faim. En 1503, Anacaona est capturée puis exécutée par les Espagnols. Des Taïnos résistent : le cacique <b>Enriquillo</b> mène une révolte dans les montagnes du Bahoruco de 1519 à 1533 et obtient un accord de paix.</p>
<h4>L'échange colombien</h4>
<p>Le contact crée un énorme échange de plantes, d'animaux, de personnes et de maladies entre les deux côtés de l'Atlantique.</p>
<table><tr><th>Des Amériques vers le reste du monde</th><th>D'Afrique, d'Europe et d'Asie vers les Amériques</th></tr>
<tr><td>maïs, pomme de terre, manioc, tomate, cacao, piment, arachide</td><td>chevaux, bœufs, porcs, blé, riz, canne à sucre, café, bananes</td></tr>
<tr><td>(quelques maladies)</td><td>variole, rougeole, grippe, paludisme, fièvre jaune</td></tr></table>
<p>Le manioc et le maïs deviennent des aliments essentiels en Afrique ; la pomme de terre aide la population européenne à augmenter. Mais dans la Caraïbe, la canne à sucre est cultivée dans des <b>plantations</b> qui exigent une main-d'œuvre énorme.</p>
<h4>La traite transatlantique</h4>
<p>Du XVI<sup>e</sup> au XIX<sup>e</sup> siècle, environ <b>12,5 millions</b> d'Africains sont embarqués de force vers les Amériques ; environ 10,7 millions survivent à la traversée (le « passage du milieu »), selon la base de données SlaveVoyages. Les navires suivent souvent un « commerce triangulaire » : des marchandises européennes vers l'Afrique de l'Ouest et du Centre, des captifs vers les Amériques, puis du sucre, du café, du coton et du tabac vers l'Europe. À Saint-Domingue (française à partir de 1697), la colonie la plus riche de la Caraïbe au XVIII<sup>e</sup> siècle, les Africains réduits en esclavage étaient bien plus nombreux que la population libre.</p>
<h4>Les résistances</h4>
<ul><li>Révoltes sur les navires et dans les plantations ; travail ralenti ; outils cassés.</li>
<li>Garder vivantes les langues, les religions, la musique et la mémoire : cette culture a façonné le créole, le vodou et la musique caribéenne.</li>
<li>Le <b>marronnage</b> : fuir pour former des communautés libres, comme Palmares au Brésil (détruit en 1694-1695 ; chef Zumbi), les Marrons de Jamaïque menés par la reine Nanny, et les marrons des mornes de Saint-Domingue.</li></ul>
<div class="ex"><b>Analyse de document : le plan du navire « Brookes » (1788).</b> Ce dessin célèbre montre des centaines de captifs entassés dans un navire négrier britannique.
<ol><li><b>Qui l'a fait ?</b> Des militants britanniques opposés à la traite (abolitionnistes).</li>
<li><b>Pourquoi ?</b> Pour choquer le public et convaincre le Parlement d'interdire la traite.</li>
<li><b>Fiable ?</b> Il s'appuie sur des mesures officielles d'un vrai navire, mais il montre une scène ordonnée et calme : il pourrait même <i>sous-estimer</i> la souffrance. Son but était de convaincre, mais cela ne le rend pas faux.</li>
<li><b>À comparer avec :</b> l'autobiographie (1789) d'Olaudah Equiano, ancien esclave devenu abolitionniste. Les historiens discutent certains détails de son enfance, ce qui montre l'importance de croiser les sources.</li></ol></div>
<div class="try"><b>À toi.</b> Classe en « avantage pour quelqu'un » ou « malheur pour quelqu'un » : (a) la pomme de terre arrive en Europe ; (b) la variole arrive dans la Caraïbe ; (c) les plantations sucrières de Saint-Domingue. Dis ensuite <i>pour qui</i>.
<details><summary>Réponse</summary>(a) avantage : les Européens gagnent un aliment bon marché et nourrissant. (b) malheur : les peuples autochtones meurent en très grand nombre. (c) les deux : les colons et les négociants en France s'enrichissent ; les Africains réduits en esclavage subissent le travail forcé et la violence. Se demander « pour qui ? » est essentiel en histoire.</details></div>
<div class="tip"><b>Les mots comptent :</b> les historiens disent souvent « personnes réduites en esclavage » plutôt que « esclaves », pour rappeler que l'esclavage était une chose imposée à des êtres humains, pas ce qu'ils étaient.</div>`,
      quiz: [
        ["Quel navigateur a mené des flottes chinoises jusqu'en Afrique de l'Est au début du XVe siècle ?",["Vasco de Gama","Zheng He","Magellan","Ibn Battuta"],1,"Zheng He a dirigé sept grandes expéditions entre 1405 et 1433."],
        ["Quelle est la principale cause de l'effondrement de la population taïno ?",["Les maladies, le travail forcé et la violence après 1492","Une éruption volcanique","Leur départ pour l'Afrique","Une longue sécheresse avant 1492"],0,"Les épidémies, l'encomienda et la violence ont ravagé les Taïnos."],
        ["Quelle plante est partie DES Amériques vers le reste du monde ?",["la canne à sucre","le café","le blé","le manioc"],3,"Le manioc vient d'Amérique du Sud ; canne à sucre, café et blé viennent de l'Ancien Monde."],
        ["Combien d'Africains environ ont été embarqués de force dans la traite transatlantique ?",["environ 125 000","environ 1,2 million","environ 12,5 millions","environ 125 millions"],2,"Les registres de navires réunis dans SlaveVoyages donnent environ 12,5 millions de personnes embarquées."],
        ["Pourquoi les abolitionnistes ont-ils publié le plan du Brookes ?",["Pour vendre des navires","Pour convaincre le public et le Parlement d'interdire la traite","Pour former des marins","Pour célébrer la traite"],1,"Son but était de convaincre ; il s'appuyait sur les vraies mesures d'un navire."]
      ],
      explain: "Explique comment l'échange colombien a pu être bénéfique pour un groupe et terrible pour un autre."
    },
    {
      id: "w7",
      t: "L'âge des révolutions",
      s: "Révolutions américaine, française, haïtienne (1791-1804) et indépendances latino-américaines",
      goals: [
        "Je sais expliquer les causes et les résultats des révolutions américaine et française.",
        "Je sais raconter la Révolution haïtienne et expliquer pourquoi elle est unique.",
        "Je sais expliquer comment Haïti a aidé les indépendances d'Amérique latine."
      ],
      body: `<p>Entre 1775 et 1825, des révolutions éclatent tout autour de l'Atlantique. Elles sont liées par des idées (liberté, égalité, droits des peuples) et par les événements. Mais chacune pose autrement la question : <b>la liberté, pour qui ?</b></p>
<h4>1. La Révolution américaine (1775-1783)</h4>
<p>Treize colonies britanniques d'Amérique du Nord refusent des impôts votés sans leurs représentants. La <b>Déclaration d'indépendance</b> (4 juillet 1776) affirme que « tous les hommes sont créés égaux », pourtant l'esclavage continue aux États-Unis. La France aide les insurgés. Environ 500 à 800 hommes libres de couleur de Saint-Domingue, les <b>Chasseurs-Volontaires</b>, combattent au siège de Savannah (1779) ; selon la tradition, certains, comme Henri Christophe, deviendront des chefs en Haïti. L'indépendance est reconnue en 1783.</p>
<h4>2. La Révolution française (à partir de 1789)</h4>
<p>La France est endettée, en partie à cause de l'aide aux Américains, et la société est divisée en « ordres » inégaux. Le 14 juillet 1789, la foule prend la Bastille. En août 1789, la <b>Déclaration des droits de l'homme et du citoyen</b> proclame que les hommes naissent libres et égaux en droits. Le roi est exécuté en 1793. En 1794, la Convention abolit l'esclavage dans les colonies. En 1802, sous Napoléon Bonaparte, la France rétablit l'esclavage dans certaines colonies (comme la Guadeloupe) et envoie une armée reprendre Saint-Domingue.</p>
<h4>3. La Révolution haïtienne (1791-1804)</h4>
<table><tr><th>Date</th><th>Événement</th></tr>
<tr><td>Août 1791</td><td>Cérémonie du Bois-Caïman ; quelques jours plus tard (22-23 août), un immense soulèvement des esclaves commence dans le Nord.</td></tr>
<tr><td>1793</td><td>Le commissaire Sonthonax proclame la fin de l'esclavage dans le Nord ; la mesure est ensuite étendue à toute la colonie.</td></tr>
<tr><td>1794-1801</td><td>Toussaint Louverture devient le principal général puis gouverneur ; sa Constitution de 1801 le nomme gouverneur à vie.</td></tr>
<tr><td>1802</td><td>Napoléon envoie l'armée du général Leclerc ; Toussaint est capturé et déporté en France, où il meurt au fort de Joux en avril 1803.</td></tr>
<tr><td>18 novembre 1803</td><td>Bataille de Vertières : l'Armée indigène commandée par Jean-Jacques Dessalines bat les Français.</td></tr>
<tr><td>1<sup>er</sup> janvier 1804</td><td>Aux Gonaïves, Dessalines proclame l'indépendance d'<b>Haïti</b>, le nom taïno de l'île.</td></tr></table>
<p>Pourquoi est-elle unique ? C'est la <b>seule révolution d'esclaves victorieuse</b> ayant fondé un État indépendant. Haïti devient le premier pays des Amériques à abolir définitivement l'esclavage et le deuxième pays indépendant des Amériques. Beaucoup de puissances refusent de la reconnaître. En 1825, la France exige, sous la menace de ses navires de guerre, une « indemnité » de 150 millions de francs (réduite à 90 millions en 1838) ; son paiement, avec des emprunts, a pesé sur l'économie haïtienne pendant des générations. Dessalines devient empereur en 1804 et est assassiné le 17 octobre 1806.</p>
<h4>4. Les indépendances latino-américaines et l'aide d'Haïti</h4>
<p>En 1815, Simón Bolívar, vaincu et en exil, arrive en Haïti. Le président <b>Alexandre Pétion</b> lui donne des armes, des navires, de l'argent et des volontaires, et lui demande en échange de libérer les esclaves des terres qu'il libérera. Les expéditions de Bolívar partent des Cayes et de Jacmel en 1816. Il affranchit ensuite de nombreux esclaves, même si l'abolition complète n'arrive que plus tard dans ces pays. Les indépendances suivent dans toute la région : Grande-Colombie (1819-1821), Mexique (1821, après l'appel d'Hidalgo en 1810), Pérou (1821-1824), Brésil (1822).</p>
<div class="ex"><b>Analyse de document : l'Acte de l'Indépendance d'Haïti (1<sup>er</sup> janvier 1804).</b>
<ol><li><b>Qui ?</b> Rédigé par Louis Boisrond-Tonnerre, secrétaire de Dessalines, et signé par les généraux.</li>
<li><b>Quand et où ?</b> Aux Gonaïves, juste après la victoire, alors qu'on craignait encore un retour des Français.</li>
<li><b>Pourquoi ?</b> Pour annoncer l'indépendance au peuple et au monde, et jurer de ne plus jamais accepter la domination française.</li>
<li><b>Le ton :</b> très dur envers la France. Est-ce que cela le rend peu fiable ? C'est une source fiable sur les sentiments et les buts des dirigeants en 1804 ; pour le détail des combats, il faut le comparer avec d'autres sources (lettres de soldats, rapports français).</li>
<li><b>Comparer :</b> les lettres des officiers français de 1802-1803 racontent la même guerre de l'autre côté. Aucun camp n'est neutre.</li></ol></div>
<div class="try"><b>À toi.</b> La Déclaration américaine (1776) et la Déclaration française (1789) parlaient toutes deux de liberté et d'égalité. Avec un fait de la leçon, explique pourquoi la Révolution haïtienne est allée plus loin.
<details><summary>Réponse</summary>Les États-Unis ont gardé l'esclavage après 1776 et la France l'a rétabli dans certaines colonies en 1802. Haïti a aboli l'esclavage pour toujours et a fondé un État dirigé par d'anciens esclaves, appliquant « liberté et égalité » à tous.</details></div>
<div class="tip"><b>Causes et conséquences :</b> dans une rédaction, relie les faits avec « parce que », « par conséquent », « cela a entraîné ». Les révolutions se sont influencées ; elles ne sont pas isolées.</div>`,
      quiz: [
        ["Pourquoi la Déclaration d'indépendance de 1776 n'a-t-elle pas apporté la liberté à tous ?",["Elle n'a jamais été signée","Elle ne concernait que la France","L'esclavage a continué aux États-Unis","Elle a été écrite en Haïti"],2,"Malgré « tous les hommes sont créés égaux », le nouveau pays a gardé l'esclavage."],
        ["Qui a envoyé l'expédition Leclerc à Saint-Domingue en 1802 ?",["Simón Bolívar","Napoléon Bonaparte","George Washington","Alexandre Pétion"],1,"Napoléon voulait reprendre le contrôle de la colonie."],
        ["Que s'est-il passé à Vertières le 18 novembre 1803 ?",["L'Armée indigène a battu les Français","Toussaint a écrit une constitution","Bolívar est arrivé en Haïti","La France a reconnu Haïti"],0,"Cette victoire décisive a mené à l'indépendance du 1er janvier 1804."],
        ["Que Pétion a-t-il demandé à Bolívar en échange de son aide ?",["De l'or","Rien du tout","De rattacher Haïti à la Grande-Colombie","De libérer les esclaves des terres qu'il libérerait"],3,"La condition de Pétion était la liberté des esclaves."],
        ["Pourquoi la Révolution haïtienne est-elle unique dans l'histoire du monde ?",["C'est la toute première révolution","Elle s'est faite sans aucune bataille","C'est la seule révolte d'esclaves victorieuse qui ait fondé un État indépendant","Elle a été dirigée par la France"],2,"D'anciens esclaves ont vaincu une puissance coloniale et fondé une nation."]
      ],
      explain: "Explique pourquoi les historiens disent que la Révolution haïtienne a posé la question la plus radicale de son époque : la liberté, pour qui ?"
    },
    {
      id: "w8",
      t: "Révolution industrielle et impérialisme",
      s: "Usines, vapeur et chemins de fer ; le partage de l'Afrique et ses effets",
      goals: [
        "Je sais expliquer ce qui change pendant la révolution industrielle et d'où viennent ses matières premières.",
        "Je sais expliquer les causes et les décisions du partage de l'Afrique, dont la conférence de Berlin.",
        "Je sais décrire les effets de la colonisation et les résistances des peuples colonisés."
      ],
      body: `<h4>1. La révolution industrielle</h4>
<p>À partir de 1760 environ, en Grande-Bretagne, la production passe peu à peu des maisons et des petits ateliers aux <b>usines</b> équipées de machines. Les grands changements :</p>
<ul><li>Des machines à filer et à tisser produisent le tissu très vite.</li>
<li>La <b>machine à vapeur</b> améliorée par James Watt (brevet de 1769) fait tourner les usines, puis les trains et les navires.</li>
<li>Les <b>chemins de fer</b> : la ligne Liverpool-Manchester ouvre en 1830. Voyages et commerce deviennent beaucoup plus rapides.</li>
<li>Les gens quittent les campagnes pour des villes qui grandissent vite. Beaucoup d'ouvriers, y compris des enfants, travaillent très longtemps dans des conditions dangereuses ; les syndicats et les lois améliorent lentement la situation.</li></ul>
<p>L'industrie gagne la Belgique, la France, l'Allemagne, les États-Unis et le Japon (après 1868). Elle a besoin de <b>matières premières</b> et de <b>marchés</b> : par exemple, les filatures britanniques dépendaient du coton cultivé par des esclaves dans le sud des États-Unis jusqu'en 1865.</p>
<h4>2. L'impérialisme</h4>
<p>L'<b>impérialisme</b>, c'est quand un pays puissant prend le contrôle d'autres territoires et peuples. Au XIX<sup>e</sup> siècle, les puissances industrielles veulent des matières premières (caoutchouc, coton, huile de palme, minerais), de nouveaux marchés, des ports stratégiques et du prestige. Beaucoup d'Européens prétendaient aussi « civiliser » les autres : une idée raciste servant à justifier la conquête. De nouvelles armes comme la mitrailleuse, et la quinine contre le paludisme, facilitent la conquête.</p>
<table><tr><th>Date</th><th>Événement</th></tr>
<tr><td>1839-1842</td><td>Première guerre de l'opium : la Grande-Bretagne force la Chine à ouvrir ses ports et à céder Hong Kong.</td></tr>
<tr><td>1858</td><td>L'Inde passe sous l'autorité directe de la Couronne britannique.</td></tr>
<tr><td>Nov. 1884-févr. 1885</td><td><b>Conférence de Berlin</b> : 14 États (puissances européennes, États-Unis, Empire ottoman) fixent les règles pour s'approprier l'Afrique. Aucun Africain n'est invité.</td></tr>
<tr><td>1896</td><td>Bataille d'Adoua : l'Éthiopie de Ménélik II bat l'Italie.</td></tr>
<tr><td>1904-1908</td><td>Les troupes allemandes tuent des dizaines de milliers de Herero et de Nama dans l'actuelle Namibie (reconnu par l'Allemagne comme un génocide).</td></tr>
<tr><td>1914</td><td>Environ 90 % de l'Afrique est sous domination européenne ; seules l'Éthiopie et le Liberia restent indépendants.</td></tr></table>
<h4>3. Les effets sur les peuples colonisés</h4>
<ul><li>Des <b>frontières</b> tracées en Europe coupent des peuples et des royaumes, réunissent des rivaux et marquent encore beaucoup d'États africains.</li>
<li>Les <b>économies</b> sont réorganisées pour exporter des matières premières (cultures d'exportation, minerais), souvent avec le travail forcé et des impôts qui obligent à travailler pour un salaire.</li>
<li>Dans l'<b>État indépendant du Congo</b>, propriété personnelle du roi des Belges Léopold II (1885-1908), la récolte forcée du caoutchouc entraîne des châtiments terribles et la mort d'un très grand nombre de personnes.</li>
<li>Des écoles, des chemins de fer et des hôpitaux sont construits, mais surtout pour servir l'économie coloniale et une petite minorité.</li>
<li>La <b>résistance</b> est constante : Samory Touré en Afrique de l'Ouest, la révolte Maji-Maji en Afrique orientale allemande (1905-1907), Yaa Asantewaa au Ghana (1900), et la victoire éthiopienne d'Adoua.</li></ul>
<p><b>Haïti et la Caraïbe :</b> les États-Unis occupent Haïti de 1915 à 1934. Les Cacos, menés par Charlemagne Péralte, résistent ; Péralte est tué en 1919.</p>
<div class="ex"><b>Analyse de document : les photographies du Congo (vers 1904).</b> La missionnaire Alice Seeley Harris photographie des Congolais victimes du système du caoutchouc.
<ol><li><b>Qui ?</b> Une missionnaire britannique travaillant avec l'Association pour la réforme du Congo.</li>
<li><b>Pourquoi ?</b> Pour dénoncer les abus et faire campagne en Europe et en Amérique.</li>
<li><b>Fiable ?</b> Les photos montrent des personnes et des faits réels, mais la photographe a choisi ce qu'elle montrait. Elles servaient de preuves dans une campagne, avec des témoignages recueillis auprès de Congolais et une commission d'enquête officielle (1904-1905).</li>
<li><b>Voix absentes :</b> qu'auraient choisi de montrer les Congolais eux-mêmes ? Les historiens utilisent aussi la tradition orale pour les entendre.</li></ol></div>
<div class="try"><b>À toi.</b> Donne une raison économique et une raison non économique du partage de l'Afrique.
<details><summary>Réponse</summary>Économique : les matières premières (caoutchouc, minerais, huile de palme) ou de nouveaux marchés pour les produits des usines. Non économique : le prestige et la rivalité entre puissances, des ports stratégiques, ou la prétention raciste de « civiliser ».</details></div>
<div class="tip"><b>Observe la carte :</b> les lignes droites sur une carte de l'Afrique sont souvent des frontières coloniales tracées à la règle en Europe, pas des limites naturelles ou locales.</div>`,
      quiz: [
        ["Où la révolution industrielle a-t-elle commencé, vers 1760 ?",["En Chine","Au Brésil","En Haïti","En Grande-Bretagne"],3,"Usines, machines et vapeur se développent d'abord à grande échelle en Grande-Bretagne."],
        ["Qui représentait les Africains à la conférence de Berlin (1884-1885) ?",["Le roi d'Éthiopie","Des chefs de chaque royaume africain","Aucun représentant africain","L'empire du Mali"],2,"Les puissances européennes, les États-Unis et l'Empire ottoman se sont partagé l'Afrique sans les Africains."],
        ["Quel État africain a battu une armée européenne à Adoua en 1896 ?",["Le Congo","L'Éthiopie","L'Égypte","Le Ghana"],1,"Les troupes de Ménélik II ont vaincu l'Italie : l'Éthiopie reste indépendante."],
        ["Quel était un effet économique fréquent de la colonisation ?",["Des économies tournées vers l'exportation de matières premières","Toutes les colonies devenaient industrielles","Les impôts étaient supprimés","Le commerce avec l'Europe s'arrêtait"],0,"Les colonies étaient organisées pour fournir des matières premières aux pays industriels."],
        ["Qui a mené la résistance des Cacos pendant l'occupation américaine d'Haïti ?",["Toussaint Louverture","Ménélik II","Simón Bolívar","Charlemagne Péralte"],3,"Péralte a mené la résistance armée jusqu'à sa mort en 1919."]
      ],
      explain: "Explique le lien entre la révolution industrielle en Europe et la colonisation de l'Afrique."
    },
    {
      id: "w9",
      t: "Le XXe siècle",
      s: "Deux guerres mondiales, l'ONU, les droits de l'homme, la décolonisation et la guerre froide",
      goals: [
        "Je sais décrire les causes et l'ampleur des deux guerres mondiales.",
        "Je sais expliquer pourquoi l'ONU et la Déclaration universelle des droits de l'homme ont été créées.",
        "Je sais expliquer la décolonisation et la guerre froide avec des exemples de plusieurs continents."
      ],
      body: `<h4>1. Deux guerres mondiales</h4>
<table><tr><th></th><th>Première Guerre mondiale</th><th>Seconde Guerre mondiale</th></tr>
<tr><td>Dates</td><td>1914-1918</td><td>1939-1945</td></tr>
<tr><td>Déclencheur</td><td>Assassinat de l'archiduc François-Ferdinand à Sarajevo (28 juin 1914)</td><td>L'Allemagne envahit la Pologne (1<sup>er</sup> septembre 1939)</td></tr>
<tr><td>Causes profondes</td><td>alliances, course aux armements, rivalités coloniales, nationalismes</td><td>paix très dure de 1919, crise économique, dictatures agressives (Allemagne nazie, Italie fasciste, Japon militariste)</td></tr>
<tr><td>Morts (estimations)</td><td>environ 15 à 20 millions</td><td>environ 70 à 85 millions, surtout des civils</td></tr></table>
<p>Ce sont des guerres mondiales. Plus d'un million de soldats de l'Inde et des centaines de milliers d'Africains et de Caribéens (comme les <i>tirailleurs sénégalais</i>) combattent pour les puissances coloniales. Pendant la Seconde Guerre mondiale, l'Allemagne nazie commet la <b>Shoah</b>, le génocide d'environ six millions de Juifs, ainsi que l'extermination de Roms, de personnes handicapées et d'autres. La guerre se termine en Europe le 8 mai 1945, et en Asie après les bombes atomiques américaines sur Hiroshima et Nagasaki (6 et 9 août 1945) ; le Japon capitule le 2 septembre 1945.</p>
<h4>2. L'ONU et les droits de l'homme</h4>
<p>Pour éviter une nouvelle guerre de ce type, 51 pays fondent l'<b>Organisation des Nations unies</b> le 24 octobre 1945. Haïti fait partie des membres fondateurs. L'ONU travaille pour la paix, les droits humains et le développement ; elle compte aujourd'hui 193 États membres.</p>
<p>Le <b>10 décembre 1948</b>, à Paris, l'ONU adopte la <b>Déclaration universelle des droits de l'homme</b> (DUDH) : 30 articles qui affirment que tous les êtres humains naissent libres et égaux en dignité et en droits. Elle est rédigée par un comité de plusieurs pays, présidé par Eleanor Roosevelt (États-Unis), avec René Cassin (France), Peng-chun Chang (Chine) et Charles Malik (Liban). L'Indienne Hansa Mehta obtient qu'on écrive « tous les êtres humains » au lieu de « tous les hommes ».</p>
<h4>3. La décolonisation</h4>
<p>Après 1945, les peuples colonisés obtiennent leur indépendance, parfois par la négociation et la protestation, parfois par la guerre.</p>
<table><tr><th>Année</th><th>Exemple</th></tr>
<tr><td>1947</td><td>Inde et Pakistan (avec une partition violente)</td></tr>
<tr><td>1949</td><td>Indonésie (indépendance proclamée en 1945, reconnue par les Pays-Bas en 1949)</td></tr>
<tr><td>1957</td><td>Ghana, mené par Kwame Nkrumah : première colonie d'Afrique subsaharienne indépendante</td></tr>
<tr><td>1960</td><td>« Année de l'Afrique » : 17 pays africains deviennent indépendants</td></tr>
<tr><td>1962</td><td>Algérie après une longue guerre contre la France ; Jamaïque et Trinité-et-Tobago</td></tr></table>
<h4>4. La guerre froide (environ 1947-1991)</h4>
<p>Les États-Unis (capitalistes, gouvernements élus) et l'URSS (communiste, parti unique) deviennent deux superpuissances rivales. Elles ne se combattent jamais directement, mais s'affrontent par des alliances (OTAN 1949, pacte de Varsovie 1955), la course aux armes nucléaires, la conquête spatiale et des « guerres par procuration » dans d'autres pays comme la Corée (1950-1953), le Vietnam, l'Angola et l'Afghanistan. Le <b>mur de Berlin</b> coupe la ville de 1961 à 1989. Pendant la <b>crise des missiles de Cuba</b> (octobre 1962), le monde frôle la guerre nucléaire, juste à côté d'Haïti. Beaucoup de pays nouvellement indépendants rejoignent le <b>Mouvement des non-alignés</b> (1961) pour ne choisir aucun camp. L'URSS disparaît en décembre 1991.</p>
<div class="ex"><b>Analyse de document : une affiche de guerre.</b> Imagine une affiche de 1942 montrant un soldat héroïque et le slogan « La victoire a besoin de toi ! ».
<ol><li><b>Qui l'a faite ?</b> En général, un ministère.</li>
<li><b>Pourquoi ?</b> Pour recruter des soldats, vendre des emprunts de guerre ou soutenir le moral. C'est de la <b>propagande</b> : une information faite pour convaincre, souvent en ne montrant qu'un côté.</li>
<li><b>Est-elle fiable ?</b> Pas pour savoir comment était vraiment la guerre. Mais c'est une excellente preuve de ce que le gouvernement <i>voulait</i> faire penser et ressentir.</li>
<li><b>Idée clé :</b> toute source est utile pour quelque chose. La question est : utile pour quoi ?</li></ol></div>
<div class="try"><b>À toi.</b> Pourquoi un pays nouvellement indépendant en 1961, comme le Ghana, pouvait-il choisir le Mouvement des non-alignés ?
<details><summary>Réponse</summary>Pour garder sa liberté de choix après avoir gagné son indépendance, éviter d'être entraîné dans les conflits des superpuissances ou des guerres par procuration, et coopérer avec d'autres jeunes nations tout en commerçant ou en recevant de l'aide des deux côtés.</details></div>
<div class="tip"><b>Astuce dates :</b> l'ONU (1945) vient avant la DUDH (1948). La Journée des droits de l'homme est célébrée chaque 10 décembre.</div>`,
      quiz: [
        ["Quel événement a déclenché la Première Guerre mondiale ?",["L'assassinat de François-Ferdinand en 1914","La bombe d'Hiroshima","La chute du mur de Berlin","L'invasion de la Pologne"],0,"L'attentat de Sarajevo a déclenché le jeu des alliances et les déclarations de guerre."],
        ["Quand la Déclaration universelle des droits de l'homme a-t-elle été adoptée ?",["24 octobre 1945","1er janvier 1804","9 novembre 1989","10 décembre 1948"],3,"L'Assemblée générale de l'ONU l'a adoptée à Paris le 10 décembre 1948."],
        ["Quel pays a été le premier d'Afrique subsaharienne à devenir indépendant, en 1957 ?",["Le Kenya","L'Algérie","Le Ghana","Haïti"],2,"Le Ghana, mené par Kwame Nkrumah, devient indépendant en 1957."],
        ["Pourquoi parle-t-on de guerre « froide » ?",["Elle s'est déroulée surtout en Antarctique","Les États-Unis et l'URSS ne se sont jamais affrontés directement","Elle n'avait lieu qu'en hiver","Elle n'a fait aucun mort"],1,"Les superpuissances s'opposaient par les alliances, les armes et des guerres par procuration, pas par des combats directs entre elles."],
        ["Une affiche de guerre officielle est surtout une preuve de :",["ce que le gouvernement voulait faire penser","nombre exact de morts","la météo pendant les batailles","lettres privées des soldats"],0,"La propagande révèle les buts et le message de ceux qui l'ont produite."]
      ],
      explain: "Explique pourquoi le monde a créé l'ONU et la Déclaration universelle des droits de l'homme après 1945."
    },
    {
      id: "w10",
      t: "Le monde d'aujourd'hui",
      s: "Population et villes, mondialisation, objectifs de développement durable, citoyenneté mondiale",
      goals: [
        "Je sais décrire l'évolution de la population mondiale et des villes, et pourquoi les gens migrent.",
        "Je sais expliquer la mondialisation avec des exemples, avec ses avantages et ses coûts.",
        "Je sais expliquer les objectifs de développement durable et prévoir une action de citoyen du monde."
      ],
      body: `<h4>1. Population et villes</h4>
<p>La population mondiale a dépassé <b>8 milliards</b> en novembre 2022 (Nations unies). Elle était d'environ 1 milliard en 1800. La croissance ralentit dans beaucoup de pays car les familles sont plus petites, mais elle reste rapide dans certaines régions d'Afrique et d'Asie.</p>
<p>Depuis 2007 environ, plus de la moitié de l'humanité vit en <b>ville</b>, et l'ONU prévoit environ deux tiers en 2050. Les villes de plus de 10 millions d'habitants sont des <b>mégapoles</b> : Tokyo, Delhi, Shanghai, São Paulo, Mexico, Le Caire, Lagos et d'autres. L'aire métropolitaine de Port-au-Prince compte aujourd'hui plusieurs millions d'habitants.</p>
<table><tr><th>Facteurs répulsifs (pourquoi on part)</th><th>Facteurs attractifs (pourquoi on va quelque part)</th></tr>
<tr><td>manque d'emplois, insécurité, catastrophes, services insuffisants</td><td>emplois, écoles, hôpitaux, sécurité, famille déjà sur place</td></tr></table>
<p>Une croissance rapide peut créer des problèmes : habitat informel sur des pentes dangereuses, embouteillages, pollution, eau et déchets. Un bon aménagement peut aider. Les migrants à l'étranger envoient souvent de l'argent au pays : les <b>transferts de fonds</b> représentent une grande part de l'économie haïtienne, environ un cinquième du PIB ces dernières années selon la Banque mondiale.</p>
<h4>2. La mondialisation</h4>
<p>La <b>mondialisation</b>, c'est le fait que les pays et les personnes sont de plus en plus reliés par le commerce, les voyages, la communication et la culture. Les conteneurs, Internet et le téléphone portable l'ont beaucoup accélérée.</p>
<p>Exemple : un tee-shirt peut être fait avec du coton cultivé en Inde, filé et cousu au Bangladesh ou en Haïti (usines textiles du Nord et de Port-au-Prince), puis vendu aux États-Unis ou en Europe.</p>
<table><tr><th>Avantages possibles</th><th>Coûts possibles</th></tr>
<tr><td>emplois et investissements, produits moins chers, partage d'idées, de musiques et de médicaments</td><td>bas salaires et mauvaises conditions, entreprises locales en difficulté, pollution des transports, perte de culture locale, crises qui se propagent vite (comme le COVID-19 en 2020)</td></tr></table>
<p>La culture circule dans tous les sens : le kompa haïtien, l'afrobeats nigérian et la K-pop coréenne s'écoutent partout dans le monde.</p>
<h4>3. Les objectifs de développement durable</h4>
<p>En septembre 2015, tous les États membres de l'ONU ont adopté <b>17 objectifs de développement durable</b> (ODD) à atteindre d'ici 2030. Exemples : 1 Pas de pauvreté ; 2 Faim « zéro » ; 4 Éducation de qualité ; 5 Égalité entre les sexes ; 6 Eau propre et assainissement ; 13 Lutte contre le changement climatique ; 16 Paix, justice et institutions efficaces. Les progrès sont inégaux ; beaucoup d'objectifs sont en retard.</p>
<h4>4. Être un citoyen du monde actif</h4>
<ul><li><b>S'informer</b> avec des sources fiables.</li>
<li><b>Agir localement</b> : un nettoyage, un jardin scolaire, aider les plus jeunes à lire, économiser l'eau.</li>
<li><b>Prendre la parole avec respect</b> : conseil des élèves, lettres aux responsables locaux, partage d'informations exactes.</li>
<li><b>Respecter</b> les autres cultures et opinions, et chercher des solutions ensemble.</li></ul>
<div class="ex"><b>Analyse de document : vérifier une information en ligne.</b> Tu vois une publication : « Lagos est maintenant la plus grande ville du monde ! »
<ol><li><b>Qui l'a publiée ?</b> Un compte anonyme ? Un média ? Un institut de statistique ?</li>
<li><b>Quand ?</b> La taille des villes change ; de vieux chiffres peuvent être dépassés.</li>
<li><b>Comment a-t-on mesuré ?</b> La commune seule ou toute l'agglomération ? Des définitions différentes donnent des classements différents.</li>
<li><b>Vérifier ailleurs :</b> consulte les <i>World Urbanization Prospects</i> de l'ONU ou un institut national de statistique. La plupart des classements ne mettent pas Lagos en tête ; Tokyo, Delhi, Shanghai, Dacca ou Jakarta arrivent souvent premières, selon la méthode.</li>
<li><b>Conclusion :</b> l'affirmation n'est pas fiable tant qu'une source sérieuse ne la confirme pas. Avant de partager, vérifie.</li></ol></div>
<div class="try"><b>À toi.</b> Choisis un ODD et décris une petite action que les élèves de ton école pourraient mener.
<details><summary>Réponse</summary>Exemple : ODD 6 (eau propre) : une campagne pour réparer les robinets qui fuient et apprendre aux plus jeunes à conserver l'eau proprement. Autres bonnes réponses : club de lecture (ODD 4), plantation d'arbres (ODD 13), recyclage (ODD 12). Une bonne réponse nomme l'objectif, une action réaliste et la manière de vérifier qu'elle a marché.</details></div>
<div class="tip"><b>Grands nombres :</b> 1 milliard = 1 000 millions. 8 milliards de personnes = 8 000 000 000.</div>`,
      quiz: [
        ["En quelle année la population mondiale a-t-elle dépassé 8 milliards selon l'ONU ?",["1950","2022","2000","2050"],1,"L'ONU a retenu le 15 novembre 2022 comme le jour où le monde a atteint 8 milliards d'habitants."],
        ["Lequel est un facteur ATTRACTIF de migration ?",["des offres d'emploi en ville","un cyclone qui détruit les maisons","l'insécurité dans un quartier","le manque d'écoles"],0,"Les facteurs attractifs attirent vers un lieu ; l'emploi en est l'exemple type."],
        ["Les transferts de fonds sont :",["des impôts payés à l'ONU","des prêts bancaires","un type de conteneur","l'argent que les migrants envoient à leur famille"],3,"Ce sont les envois d'argent des personnes travaillant à l'étranger à leurs proches."],
        ["Combien y a-t-il d'objectifs de développement durable ?",["8","10","17","30"],2,"Adoptés en 2015, les 17 ODD ont 2030 pour échéance."],
        ["Avant de partager une statistique surprenante en ligne, la première chose à faire est de :",["la partager vite avant les autres","vérifier qui l'a publiée et la comparer avec une source fiable","y croire si elle a beaucoup de « j'aime »","changer le chiffre pour le rendre plus clair"],1,"Vérifier l'auteur, la date, la méthode et d'autres sources permet de juger la fiabilité."]
      ],
      explain: "Explique la mondialisation à partir d'un objet que tu possèdes, et dis qui peut y gagner et qui peut y perdre tout au long de son parcours."
    }
  ]
};
