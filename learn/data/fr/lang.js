DATA.lang = {
  units: [
    {
      id: "lfr1",
      t: "Comprendre un texte",
      s: "Idée principale, inférences et point de vue",
      goals: [
        "Je peux dire en une phrase l'idée principale d'un texte.",
        "Je peux faire une inférence et la justifier par un indice du texte.",
        "Je peux repérer le point de vue du narrateur ou de l'auteur."
      ],
      body: `<p>Comprendre un texte, ce n'est pas seulement lire les mots. C'est répondre à trois questions : <b>De quoi parle le texte ?</b> <b>Que veut-il dire sans le dire ?</b> <b>Qui parle, et que pense-t-il ?</b></p>
<h4>1. L'idée principale</h4>
<p>Le <b>thème</b> est le sujet (en un ou deux mots). L'<b>idée principale</b> est ce que le texte dit sur ce thème (en une phrase complète). Pour la trouver, lis le titre, la première et la dernière phrase de chaque paragraphe, puis demande-toi : « Si je devais garder une seule phrase, laquelle ? »</p>
<h4>2. L'inférence</h4>
<p>Une <b>inférence</b> est une information que le texte ne dit pas directement, mais que l'on peut déduire à partir d'<b>indices</b>. Une bonne inférence s'appuie toujours sur le texte : « Je pense que… parce que le texte dit… ».</p>
<h4>3. Le point de vue</h4>
<p>Le <b>point de vue</b>, c'est la position de celui qui raconte ou qui écrit. Repère les <b>pronoms</b> (je, nous = narrateur présent dans l'histoire), les <b>mots qui jugent</b> (magnifique, hélas, malheureusement, injuste) et les <b>sentiments</b> exprimés. Un texte peut être neutre (il informe) ou engagé (il donne un avis).</p>
<div class="ex"><b>Exemple 1 — idée principale</b><br>
« Chaque matin, Nadège marche une heure pour aller à l'école. Elle part avant le lever du soleil et revient fatiguée. Pourtant, elle n'a jamais manqué un seul cours cette année. »<br>
Thème : l'école de Nadège.<br>
Idée principale : <i>Malgré la distance et la fatigue, Nadège est très assidue à l'école.</i><br>
La phrase « Pourtant… » est la clé : le connecteur d'opposition montre ce que l'auteur veut souligner.</div>
<div class="ex"><b>Exemple 2 — inférence et point de vue</b><br>
« Je regardai le ciel noir au-dessus de la mer. Mon père rangea vite les filets et tira la barque sur le sable. Hélas, notre maison était trop près de l'eau. »<br>
Inférence : <i>un orage approche.</i> Indices : « ciel noir », le père range « vite » les filets et met la barque à l'abri.<br>
Point de vue : un narrateur interne (« je », « mon père », « notre ») qui est inquiet. Le mot « Hélas » montre sa crainte.</div>
<div class="try"><b>À toi.</b> « Le marché de Croix-des-Bossales était presque vide. Les marchandes regardaient la route en silence. Depuis trois jours, aucun camion n'était arrivé de la campagne. »<br>
1. Quelle est l'idée principale ? 2. Fais une inférence et cite un indice.
<details><summary>Réponse</summary>1. Le marché est presque vide parce que les marchandises n'arrivent plus de la campagne. 2. Inférence possible : la route est peut-être coupée ou bloquée, et les marchandes s'inquiètent. Indices : « aucun camion n'était arrivé », « regardaient la route en silence ».</details></div>
<div class="tip"><b>Erreur fréquente :</b> confondre une inférence avec une invention. Si tu ne peux pas montrer un mot ou une phrase du texte qui soutient ton idée, ce n'est pas une inférence, c'est une supposition.</div>`,
      quiz: [
        ["Quelle est la différence entre le thème et l'idée principale ?", ["Ce sont deux mots pour la même chose", "Le thème est le sujet ; l'idée principale est ce que le texte affirme sur ce sujet", "L'idée principale est toujours le titre", "Le thème est toujours dans la dernière phrase"], 1, "Le thème tient en un ou deux mots (ex. : la pêche) ; l'idée principale est une phrase complète (ex. : la pêche devient difficile à cause des tempêtes)."],
        ["« Il ouvrit son parapluie et releva le col de sa veste. » Quelle inférence est la mieux justifiée ?", ["Il est en retard", "Il est riche", "Il pleut et il fait frais", "Il va au marché"], 2, "Le parapluie et le col relevé sont des indices de pluie et de froid. Les autres idées ne s'appuient sur aucun indice."],
        ["Quel mot montre le mieux que l'auteur donne son avis ?", ["Malheureusement", "Ensuite", "Lundi", "Trois"], 0, "« Malheureusement » exprime un jugement. Les autres mots indiquent l'ordre, le temps ou une quantité."],
        ["Un texte écrit avec « je » et « nous » qui raconte une histoire vécue a généralement…", ["un narrateur absent de l'histoire", "un point de vue neutre", "aucun point de vue", "un narrateur interne, présent dans l'histoire"], 3, "Les pronoms de la 1re personne montrent que le narrateur participe à l'histoire."],
        ["Pour trouver l'idée principale d'un paragraphe, quelle stratégie est la plus utile ?", ["Relever le mot le plus long", "Lire la première et la dernière phrase et repérer les connecteurs comme « pourtant » ou « donc »", "Compter les phrases", "Chercher les noms propres"], 1, "Les phrases d'ouverture et de conclusion, ainsi que les connecteurs logiques, signalent souvent ce que l'auteur veut dire."]
      ],
      explain: "Explique avec tes mots ce qu'est une inférence et pourquoi il faut toujours citer un indice du texte pour la justifier."
    },
    {
      id: "lfr2",
      t: "Résumer un texte",
      s: "Dire l'essentiel, avec ses propres mots, en moins de mots",
      goals: [
        "Je peux repérer les idées essentielles d'un texte et les distinguer des détails.",
        "Je peux reformuler sans recopier et respecter un nombre de mots.",
        "Je peux garder l'ordre des idées et le point de vue de l'auteur."
      ],
      body: `<p>Un <b>résumé</b> est un texte court qui reprend les <b>idées essentielles</b> d'un texte, dans le <b>même ordre</b>, avec <b>tes propres mots</b>. En général, on réduit le texte au quart ou au tiers de sa longueur.</p>
<h4>Les règles du résumé</h4>
<ul>
<li><b>Fidélité :</b> pas d'idée nouvelle, pas d'opinion personnelle.</li>
<li><b>Ordre :</b> on suit le plan du texte de départ.</li>
<li><b>Reformulation :</b> on ne recopie pas des phrases entières.</li>
<li><b>Point de vue :</b> on parle comme l'auteur. On n'écrit pas « l'auteur dit que… ».</li>
<li><b>Concision :</b> on supprime les exemples, les répétitions et les détails.</li>
</ul>
<h4>La méthode en 4 étapes</h4>
<ol>
<li>Lire tout le texte et trouver l'idée principale.</li>
<li>Découper le texte en parties (souvent un paragraphe = une idée).</li>
<li>Pour chaque partie, écrire l'idée en une phrase courte.</li>
<li>Relier ces phrases avec des connecteurs (d'abord, mais, donc, ainsi) et compter les mots.</li>
</ol>
<p>Astuce pour réduire : remplace une liste par un mot général. « Les mangues, les avocats, les oranges et les bananes » devient « les fruits ».</p>
<div class="ex"><b>Exemple 1</b><br>
Texte (environ 60 mots) : « Les arbres sont précieux pour nos montagnes. Leurs racines retiennent la terre quand il pleut, ce qui évite les glissements de terrain. Ils donnent aussi de l'ombre, des fruits et un abri aux oiseaux. Pourtant, chaque année, on en coupe beaucoup pour faire du charbon. Si l'on veut protéger les mornes, il faut replanter et trouver d'autres sources d'énergie. »<br>
Résumé (30 mots) : <i>Les arbres protègent les montagnes de l'érosion et sont utiles aux hommes et aux animaux. Mais on les abat pour le charbon. Il faut donc reboiser et utiliser d'autres énergies.</i></div>
<div class="ex"><b>Exemple 2 — ce qu'il ne faut pas faire</b><br>
<i>« L'auteur dit que les arbres sont précieux. Je trouve qu'il a raison parce que mon grand-père plantait des manguiers. »</i><br>
Deux erreurs : « l'auteur dit que » (on change le point de vue) et une opinion personnelle avec un souvenir qui n'est pas dans le texte.</div>
<div class="try"><b>À toi.</b> Résume en 25 mots environ : « Le téléphone portable a changé la vie des jeunes. Il permet d'appeler sa famille, de chercher une information ou de suivre un cours en ligne. Cependant, beaucoup d'élèves passent des heures sur les réseaux sociaux et dorment moins. Il faut donc apprendre à l'utiliser avec mesure. »
<details><summary>Réponse</summary>Exemple de résumé (23 mots) : Le portable aide les jeunes à communiquer et à apprendre, mais son usage excessif nuit à leur sommeil. Il faut l'utiliser avec modération.</details></div>
<div class="tip"><b>Erreur fréquente :</b> garder les exemples et oublier l'idée. Dans un résumé, l'exemple disparaît presque toujours ; seule l'idée qu'il illustre reste.</div>`,
      quiz: [
        ["Dans un résumé, que doit-on supprimer en priorité ?", ["L'idée principale", "Les exemples et les détails", "Les connecteurs logiques", "La conclusion de l'auteur"], 1, "Les exemples illustrent une idée ; on garde l'idée et on retire l'exemple."],
        ["Laquelle de ces phrases peut commencer un résumé correct ?", ["L'auteur nous explique que l'eau est rare.", "Selon moi, l'eau est rare.", "L'eau devient rare dans nos villes.", "Dans ce texte très intéressant, on parle d'eau."], 2, "On garde le point de vue de l'auteur, sans « l'auteur explique » et sans jugement personnel."],
        ["Un texte fait 200 mots. Quelle longueur de résumé est la plus raisonnable ?", ["Environ 50 mots", "Environ 150 mots", "Environ 200 mots", "Environ 5 mots"], 0, "On réduit en général au quart (200 ÷ 4 = 50) ou au tiers."],
        ["Comment réduire « les crayons, les cahiers, les règles et les gommes » ?", ["les objets", "les crayons", "le matériel scolaire", "les choses de la maison"], 2, "Un mot général précis remplace la liste sans changer le sens. « Les objets » est trop vague."],
        ["Quel est le rôle des connecteurs dans un résumé ?", ["Ajouter des mots pour atteindre la longueur", "Montrer les liens logiques entre les idées", "Remplacer les verbes", "Donner l'avis de l'élève"], 1, "Mais, donc, ainsi… montrent l'opposition, la conséquence, etc., et gardent la logique du texte."]
      ],
      explain: "Explique les quatre étapes pour résumer un texte et dis pourquoi on ne doit pas écrire « l'auteur dit que »."
    },
    {
      id: "lfr3",
      t: "Les temps du récit",
      s: "Passé simple, imparfait et passé composé",
      goals: [
        "Je peux conjuguer les verbes courants au passé simple et à l'imparfait.",
        "Je peux expliquer quand utiliser le passé simple ou l'imparfait dans un récit.",
        "Je peux reconnaître le passé composé et son usage."
      ],
      body: `<p>Dans un récit au passé, deux temps travaillent ensemble : l'<b>imparfait</b> pour le décor et le <b>passé simple</b> pour les actions.</p>
<h4>L'imparfait : l'arrière-plan</h4>
<p>Il sert à décrire (lieux, personnages, sentiments), à dire ce qui était en train de se passer, ou une habitude. Terminaisons pour tous les verbes : <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. Ex. : je marchais, nous finissions, ils prenaient.</p>
<h4>Le passé simple : le premier plan</h4>
<p>Il sert aux actions <b>soudaines, ponctuelles, qui font avancer l'histoire</b>. Il s'emploie surtout à la 3<sup>e</sup> personne, à l'écrit.</p>
<table>
<tr><th>Groupe</th><th>il / elle</th><th>ils / elles</th></tr>
<tr><td>1er groupe (marcher)</td><td>il marcha</td><td>ils marchèrent</td></tr>
<tr><td>2e groupe (finir)</td><td>il finit</td><td>ils finirent</td></tr>
<tr><td>prendre</td><td>il prit</td><td>ils prirent</td></tr>
<tr><td>venir</td><td>il vint</td><td>ils vinrent</td></tr>
<tr><td>être / avoir</td><td>il fut / il eut</td><td>ils furent / ils eurent</td></tr>
<tr><td>faire / voir</td><td>il fit / il vit</td><td>ils firent / ils virent</td></tr>
</table>
<h4>Le passé composé</h4>
<p>Formé avec <b>avoir</b> ou <b>être</b> au présent + participe passé (j'ai marché, elle est venue). On l'utilise à l'oral, dans les lettres, les dialogues et les récits écrits à la 1<sup>re</sup> personne d'aujourd'hui. Il exprime une action passée qui a un lien avec le présent.</p>
<div class="ex"><b>Exemple 1</b><br>
« Le soleil <b>brillait</b> sur la place. Des enfants <b>jouaient</b> au foot. Soudain, un cheval <b>surgit</b> de la ruelle et <b>traversa</b> la place au galop. »<br>
brillait, jouaient = imparfait (décor, action en cours). surgit, traversa = passé simple (actions soudaines).</div>
<div class="ex"><b>Exemple 2 — habitude contre action unique</b><br>
« Chaque dimanche, ma grand-mère <b>préparait</b> du riz aux pois. Ce dimanche-là, elle <b>prépara</b> un gâteau. »<br>
L'imparfait dit l'habitude ; le passé simple dit l'événement unique qui rompt l'habitude.</div>
<div class="try"><b>À toi.</b> Mets les verbes au temps qui convient : « Il (pleuvoir) depuis le matin. Les rues (être) pleines de boue. Tout à coup, le courant (revenir) et les enfants (crier) de joie. »
<details><summary>Réponse</summary>Il <b>pleuvait</b> depuis le matin. Les rues <b>étaient</b> pleines de boue. Tout à coup, le courant <b>revint</b> et les enfants <b>crièrent</b> de joie. (Décor à l'imparfait ; actions soudaines, signalées par « tout à coup », au passé simple.)</details></div>
<div class="tip"><b>Erreur fréquente :</b> confondre « il finit » (passé simple) et « il finit » (présent) : c'est la même forme ! Le contexte du récit tranche. Autre piège : au 1er groupe, « je marchai » (passé simple) s'écrit sans <b>s</b>, alors que « je marchais » est l'imparfait.</div>`,
      quiz: [
        ["Quel temps utilise-t-on pour décrire le décor d'un récit au passé ?", ["Le passé simple", "L'imparfait", "Le futur", "Le subjonctif"], 1, "L'imparfait sert à la description et aux actions en cours (l'arrière-plan)."],
        ["Quelle est la forme correcte du passé simple de « venir » à la 3e personne du pluriel ?", ["ils venirent", "ils venaient", "ils vinrent", "ils vènent"], 2, "Venir : il vint, ils vinrent. « Ils venaient » est l'imparfait."],
        ["« Elle lisait quand le téléphone ___. »", ["sonna", "sonnait", "sonnera", "sonne"], 0, "Une action brève (sonner) interrompt une action en cours (lisait) : passé simple."],
        ["Dans quelle phrase le verbe est-il au passé composé ?", ["Nous partîmes à l'aube.", "Nous partions à l'aube.", "Nous partirons à l'aube.", "Nous sommes partis à l'aube."], 3, "Passé composé = auxiliaire au présent (sommes) + participe passé (partis)."],
        ["« Tous les soirs, il ___ ses leçons. » (réviser)", ["révisa", "révisait", "révisera", "réviserait"], 1, "« Tous les soirs » indique une habitude : imparfait."]
      ],
      explain: "Explique, avec un exemple inventé, la différence entre l'imparfait et le passé simple dans un récit."
    },
    {
      id: "lfr4",
      t: "Le subjonctif présent et l'impératif",
      s: "Exprimer un souhait, une obligation, un ordre",
      goals: [
        "Je peux conjuguer les verbes réguliers et les principaux irréguliers au subjonctif présent.",
        "Je peux reconnaître les expressions qui demandent le subjonctif.",
        "Je peux former l'impératif présent, y compris les cas particuliers."
      ],
      body: `<h4>Le subjonctif présent</h4>
<p>Le subjonctif exprime ce qui est <b>voulu, souhaité, obligatoire, douteux ou ressenti</b>, et non un fait certain. Il apparaît presque toujours après <b>que</b>.</p>
<p><b>Formation :</b> on prend le radical de « ils » au présent de l'indicatif et on ajoute <b>-e, -es, -e, -ions, -iez, -ent</b>. Ex. : ils finiss-ent → que je finisse, que nous finissions.</p>
<table>
<tr><th></th><th>chanter</th><th>être</th><th>avoir</th><th>faire</th></tr>
<tr><td>que je / j'</td><td>chante</td><td>sois</td><td>aie</td><td>fasse</td></tr>
<tr><td>que tu</td><td>chantes</td><td>sois</td><td>aies</td><td>fasses</td></tr>
<tr><td>qu'il / elle</td><td>chante</td><td>soit</td><td>ait</td><td>fasse</td></tr>
<tr><td>que nous</td><td>chantions</td><td>soyons</td><td>ayons</td><td>fassions</td></tr>
<tr><td>que vous</td><td>chantiez</td><td>soyez</td><td>ayez</td><td>fassiez</td></tr>
<tr><td>qu'ils / elles</td><td>chantent</td><td>soient</td><td>aient</td><td>fassent</td></tr>
</table>
<p>Autres irréguliers : aller (que j'aille, que nous allions), pouvoir (que je puisse), savoir (que je sache), vouloir (que je veuille).</p>
<p><b>Après quoi ?</b> il faut que, je veux que, je souhaite que, j'ai peur que, bien que, pour que, avant que, à condition que.</p>
<h4>L'impératif présent</h4>
<p>Il sert à donner un ordre, un conseil ou une consigne. Il n'a que trois personnes et <b>pas de pronom sujet</b> : tu, nous, vous.</p>
<ul>
<li>chanter : chante, chantons, chantez (pas de <b>s</b> à « chante » !)</li>
<li>finir : finis, finissons, finissez</li>
<li>être : sois, soyons, soyez — avoir : aie, ayons, ayez — savoir : sache, sachons, sachez</li>
<li>aller : va, allons, allez</li>
</ul>
<div class="ex"><b>Exemple 1</b><br>
« Il faut que tu <b>fasses</b> tes devoirs avant que ta mère <b>revienne</b>. »<br>
« il faut que » (obligation) et « avant que » demandent le subjonctif.</div>
<div class="ex"><b>Exemple 2</b><br>
Consignes d'un professeur : « <b>Prenez</b> votre cahier. <b>Lis</b> le texte, puis <b>réponds</b> aux questions. <b>Soyons</b> attentifs ! »<br>
Pas de sujet exprimé ; la personne se lit dans la terminaison.</div>
<div class="try"><b>À toi.</b> Complète : 1. Je veux que vous (être) à l'heure. 2. Bien qu'il (avoir) de la fièvre, il est venu. 3. (Manger, 2e pers. du singulier) ta soupe !
<details><summary>Réponse</summary>1. que vous <b>soyez</b> 2. bien qu'il <b>ait</b> 3. <b>Mange</b> ta soupe ! (impératif du 1er groupe, sans s)</details></div>
<div class="tip"><b>Erreur fréquente :</b> « après que » se construit avec l'<b>indicatif</b> : « après qu'il est parti » (fait réel), alors que « avant que » demande le subjonctif : « avant qu'il parte ». Autre piège : « que nous ayons » et « que vous ayez » s'écrivent <b>sans i</b> après le y.</div>`,
      quiz: [
        ["Complète : « Il faut que nous ___ à l'heure. »", ["sommes", "soyons", "soyions", "serons"], 1, "Subjonctif de être : que nous soyons, sans i après le y."],
        ["Quelle expression est suivie de l'indicatif ?", ["avant que", "bien que", "après que", "pour que"], 2, "Après que introduit un fait réel : indicatif. Les trois autres demandent le subjonctif."],
        ["Impératif de « regarder » à la 2e personne du singulier :", ["regarde", "regardes", "regardez", "tu regardes"], 0, "Au 1er groupe, l'impératif à « tu » ne prend pas de s (sauf devant en et y : « manges-en »)."],
        ["« Je souhaite qu'elle ___ réussir. »", ["peut", "pourra", "pouvait", "puisse"], 3, "Souhaiter que demande le subjonctif : qu'elle puisse."],
        ["Quel est l'impératif de « avoir » à la 2e personne du pluriel ?", ["avez", "ayez", "ayiez", "aviez"], 1, "Avoir : aie, ayons, ayez."]
      ],
      explain: "Explique avec tes mots à quoi sert le subjonctif et comment on le forme pour un verbe régulier."
    },
    {
      id: "lfr5",
      t: "L'accord du participe passé",
      s: "Avec être, avec avoir, et le COD placé avant",
      goals: [
        "Je peux accorder le participe passé employé avec être.",
        "Je peux appliquer la règle du participe passé employé avec avoir.",
        "Je peux trouver le COD et savoir s'il est placé avant le verbe."
      ],
      body: `<h4>Règle 1 — avec l'auxiliaire être</h4>
<p>Le participe passé s'accorde en genre et en nombre avec le <b>sujet</b>.</p>
<p>Ex. : Les filles <b>sont arrivées</b>. Mon frère <b>est parti</b>. Elles <b>étaient fatiguées</b>.</p>
<h4>Règle 2 — avec l'auxiliaire avoir</h4>
<p>Le participe passé <b>ne s'accorde jamais avec le sujet</b>. Il s'accorde avec le <b>COD</b> (complément d'objet direct) <b>seulement si le COD est placé avant le verbe</b>.</p>
<p>Pour trouver le COD, pose la question <b>« quoi ? »</b> ou <b>« qui ? »</b> juste après le verbe.</p>
<ul>
<li>COD après le verbe → pas d'accord : Elles ont <b>mangé</b> des mangues.</li>
<li>COD avant (pronom l', la, les, me, te, nous, vous) → accord : Ces mangues, elles <b>les</b> ont <b>mangées</b>.</li>
<li>COD avant (pronom relatif <b>que</b>) → accord avec l'antécédent : Les lettres <b>que</b> j'ai <b>écrites</b>.</li>
<li>Pas de COD → pas d'accord : Elles ont <b>dormi</b>.</li>
</ul>
<div class="ex"><b>Exemple 1</b><br>
« La chanson que nous avons <b>apprise</b> est belle. »<br>
On a appris quoi ? → « que », qui remplace « la chanson » (féminin singulier). Le COD est avant : apprise.</div>
<div class="ex"><b>Exemple 2</b><br>
« Marie a <b>rencontré</b> ses cousins. Elle les a <b>invités</b> chez elle. »<br>
1re phrase : COD « ses cousins » après le verbe → pas d'accord. 2e phrase : COD « les » (= les cousins, masculin pluriel) avant le verbe → invités.</div>
<div class="try"><b>À toi.</b> Accorde si nécessaire : 1. Les élèves sont (sorti) à midi. 2. Elle a (acheté) des sandales. 3. Les sandales qu'elle a (acheté) sont rouges. 4. Ma tante ? Je l'ai (vu) hier.
<details><summary>Réponse</summary>1. sorti<b>s</b> (être, accord avec « les élèves ») 2. acheté (COD après) 3. acheté<b>es</b> (COD « que » = les sandales, avant) 4. vu<b>e</b> (COD « l' » = ma tante, avant)</details></div>
<div class="tip"><b>Erreur fréquente :</b> accorder avec le sujet quand l'auxiliaire est avoir : « Elles ont mangées » est faux ; on écrit « Elles ont mangé ». Astuce : avec avoir, cherche d'abord le COD et regarde où il se trouve.</div>`,
      quiz: [
        ["« Mes sœurs sont ___ au marché. »", ["allé", "allés", "allées", "allée"], 2, "Avec être, accord avec le sujet « mes sœurs » (féminin pluriel) : allées."],
        ["« Nous avons ___ des oranges. »", ["acheté", "achetés", "achetées", "achetée"], 0, "Avec avoir, le COD « des oranges » est après le verbe : pas d'accord."],
        ["« Les photos que tu as ___ sont floues. »", ["pris", "prises", "prise", "prit"], 1, "COD « que » = les photos (féminin pluriel), placé avant : prises."],
        ["Dans « Je les ai entendus », que remplace « les » ?", ["Un mot féminin singulier", "Un mot féminin pluriel", "Rien, c'est un sujet", "Un mot masculin pluriel (ou un groupe mixte)"], 3, "Entendus porte la marque du masculin pluriel, donc « les » remplace un nom masculin pluriel ou un groupe mixte."],
        ["Quelle phrase est correcte ?", ["Elles ont dormies tard.", "Elles ont dormi tard.", "Elles sont dormies tard.", "Elles ont dormie tard."], 1, "Dormir se conjugue avec avoir et n'a pas de COD : le participe reste invariable."]
      ],
      explain: "Explique la règle de l'accord du participe passé avec avoir, en donnant un exemple où il s'accorde et un autre où il ne s'accorde pas."
    },
    {
      id: "lfr6",
      t: "Les figures de style",
      s: "Comparaison, métaphore, personnification, hyperbole, anaphore, antithèse",
      goals: [
        "Je peux reconnaître six figures de style dans une phrase.",
        "Je peux expliquer l'effet produit par une figure de style.",
        "Je peux distinguer une comparaison d'une métaphore."
      ],
      body: `<p>Une <b>figure de style</b> est une façon particulière d'utiliser les mots pour rendre une idée plus forte, plus belle ou plus frappante.</p>
<table>
<tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td>Comparaison</td><td>Rapproche deux éléments avec un <b>outil de comparaison</b> (comme, tel, pareil à, ressembler à).</td><td>Ses yeux brillent comme des étoiles.</td></tr>
<tr><td>Métaphore</td><td>Rapproche deux éléments <b>sans outil</b> de comparaison.</td><td>Ses yeux sont des étoiles.</td></tr>
<tr><td>Personnification</td><td>Donne des traits humains à un objet, un animal ou une idée.</td><td>Le vent hurlait sa colère.</td></tr>
<tr><td>Hyperbole</td><td>Exagère pour frapper l'esprit.</td><td>Je te l'ai dit mille fois !</td></tr>
<tr><td>Anaphore</td><td>Répète le même mot ou groupe <b>au début</b> de plusieurs phrases ou vers.</td><td>Liberté pour nos pères, liberté pour nos fils, liberté pour toujours.</td></tr>
<tr><td>Antithèse</td><td>Oppose deux idées contraires dans une même phrase.</td><td>Il est riche en rêves mais pauvre en argent.</td></tr>
</table>
<p>Pour analyser, on suit trois étapes : <b>nommer</b> la figure, <b>citer</b> les mots, <b>expliquer l'effet</b> (insister, émouvoir, faire voir, opposer…).</p>
<div class="ex"><b>Exemple 1</b><br>
« La ville dort sous la lune. »<br>
Figure : personnification (une ville ne dort pas). Effet : on imagine une ville calme et silencieuse, comme un être vivant au repos.</div>
<div class="ex"><b>Exemple 2</b><br>
« La mer était un miroir ; le ciel, un incendie. »<br>
Figure : deux métaphores (pas de « comme »). Effet : on voit une mer très calme qui reflète tout, et un coucher de soleil rouge et orange. L'opposition eau calme / feu crée aussi un contraste.</div>
<div class="try"><b>À toi.</b> Nomme la figure et son effet : 1. « Ce sac pèse une tonne ! » 2. « Petit par la taille, grand par le courage. » 3. « Le soleil, tel un roi, régnait sur la plaine. »
<details><summary>Réponse</summary>1. Hyperbole : exagération qui montre que le sac est très lourd. 2. Antithèse (petit / grand) : met en valeur le courage malgré la petite taille. 3. Comparaison (outil « tel ») et aussi personnification (« régnait ») : le soleil paraît puissant et domine tout le paysage.</details></div>
<div class="tip"><b>Erreur fréquente :</b> appeler « comparaison » toute phrase qui rapproche deux choses. Vérifie l'outil : s'il y a « comme », « tel », « pareil à », c'est une comparaison ; sinon, c'est une métaphore. Et ne t'arrête jamais au nom de la figure : explique toujours l'effet.</div>`,
      quiz: [
        ["« Ta chambre est un champ de bataille. » Quelle figure ?", ["Comparaison", "Métaphore", "Anaphore", "Antithèse"], 1, "Deux éléments sont rapprochés sans outil de comparaison : métaphore."],
        ["« Les arbres levaient leurs bras vers le ciel. » Quelle figure ?", ["Personnification", "Hyperbole", "Comparaison", "Antithèse"], 0, "Les arbres reçoivent des « bras » et une action humaine : personnification."],
        ["Quelle phrase contient une anaphore ?", ["Il court comme le vent.", "J'ai une faim de loup.", "Nous voulons du pain, nous voulons de l'eau, nous voulons la paix.", "Le jour et la nuit."], 2, "« Nous voulons » est répété au début de chaque groupe : anaphore."],
        ["« J'ai attendu un siècle devant la porte. » Effet de cette hyperbole ?", ["Dire l'heure exacte", "Comparer deux personnes", "Montrer une opposition", "Montrer que l'attente a paru très longue"], 3, "L'exagération exprime l'impatience ou l'agacement."],
        ["Quel mot est un outil de comparaison ?", ["mais", "donc", "pareil à", "parce que"], 2, "« Pareil à », comme « comme » et « tel », introduit une comparaison."]
      ],
      explain: "Explique la différence entre une comparaison et une métaphore, puis invente un exemple de chaque."
    },
    {
      id: "lfr7",
      t: "Le texte argumentatif",
      s: "Thèse, arguments, exemples, connecteurs et concession",
      goals: [
        "Je peux repérer la thèse, les arguments et les exemples d'un texte.",
        "Je peux utiliser des connecteurs logiques pour organiser mes idées.",
        "Je peux faire une concession puis la réfuter."
      ],
      body: `<p>Un texte <b>argumentatif</b> cherche à convaincre le lecteur. Il s'organise autour de quatre éléments.</p>
<ul>
<li><b>La thèse :</b> l'opinion défendue. Ex. : « L'uniforme scolaire est une bonne chose. »</li>
<li><b>Les arguments :</b> les raisons qui soutiennent la thèse. Ex. : « Il réduit les inégalités entre élèves. »</li>
<li><b>Les exemples :</b> des faits concrets qui illustrent un argument. Ex. : « Un élève pauvre et un élève riche portent la même chemise. »</li>
<li><b>La thèse adverse :</b> l'opinion contraire, que l'on peut discuter.</li>
</ul>
<h4>Les connecteurs logiques</h4>
<table>
<tr><th>Rôle</th><th>Connecteurs</th></tr>
<tr><td>Ajouter</td><td>d'abord, ensuite, de plus, enfin</td></tr>
<tr><td>Cause</td><td>car, parce que, en effet, puisque</td></tr>
<tr><td>Conséquence</td><td>donc, ainsi, c'est pourquoi, par conséquent</td></tr>
<tr><td>Opposition</td><td>mais, cependant, pourtant, au contraire</td></tr>
<tr><td>Concession</td><td>certes… mais, bien que, même si</td></tr>
<tr><td>Conclusion</td><td>en conclusion, pour finir, en somme</td></tr>
</table>
<h4>La concession</h4>
<p>Faire une <b>concession</b>, c'est reconnaître qu'une partie de l'avis adverse est juste, pour mieux montrer ensuite que sa propre thèse est plus forte. Structure : <b>Certes</b> + idée adverse, <b>mais</b> + ta réponse.</p>
<div class="ex"><b>Exemple 1 — repérer les éléments</b><br>
« Il faut planter des arbres dans chaque cour d'école (<b>thèse</b>). En effet, les arbres rafraîchissent l'air (<b>argument</b>) : sous un manguier, on se sent beaucoup mieux qu'au soleil en plein midi (<b>exemple</b>). De plus, ils apprennent aux élèves à prendre soin de la nature (<b>argument</b>). »</div>
<div class="ex"><b>Exemple 2 — une concession</b><br>
« <b>Certes</b>, un arbre demande de l'eau et de l'entretien, <b>mais</b> les élèves peuvent s'en occuper à tour de rôle, ce qui leur donne le sens des responsabilités. »<br>
On accepte l'objection (l'entretien), puis on la retourne en faveur de sa thèse.</div>
<div class="try"><b>À toi.</b> Thèse : « Les élèves devraient lire au moins vingt minutes par jour. » Écris un argument, un exemple, puis une concession avec « certes… mais ».
<details><summary>Réponse</summary>Exemple de réponse : La lecture enrichit le vocabulaire (argument). Par exemple, un élève qui lit des contes découvre chaque semaine des mots nouveaux qu'il réutilise dans ses rédactions (exemple). Certes, les élèves ont déjà beaucoup de devoirs, mais vingt minutes, c'est court, et cela peut se faire avant de dormir (concession).</details></div>
<div class="tip"><b>Erreur fréquente :</b> confondre argument et exemple. L'argument est une idée générale (« le sport améliore la santé ») ; l'exemple est un fait précis (« depuis qu'il joue au foot, mon cousin s'essouffle moins »). Un exemple seul ne suffit pas à convaincre.</div>`,
      quiz: [
        ["Qu'est-ce que la thèse ?", ["Un exemple concret", "L'opinion que l'auteur défend", "La conclusion d'un récit", "Un connecteur logique"], 1, "La thèse est la position principale du texte argumentatif."],
        ["« De nombreux élèves ont amélioré leurs notes après avoir rejoint le club de lecture. » C'est…", ["une thèse", "une concession", "un exemple", "un connecteur"], 2, "C'est un fait précis qui illustre un argument : un exemple."],
        ["Quel connecteur exprime la conséquence ?", ["par conséquent", "pourtant", "car", "certes"], 0, "Par conséquent annonce un résultat. Car = cause ; pourtant = opposition ; certes = concession."],
        ["Quelle phrase contient une concession ?", ["Le sport est utile car il renforce le corps.", "Ensuite, le sport développe l'esprit d'équipe.", "En conclusion, faisons du sport.", "Certes, le sport fatigue, mais il donne de l'énergie à long terme."], 3, "On admet un point adverse (le sport fatigue) avant de le dépasser."],
        ["Pourquoi faire une concession ?", ["Pour changer de thèse", "Pour montrer qu'on connaît l'avis contraire et le dépasser", "Pour allonger le texte", "Pour donner raison à l'adversaire"], 1, "La concession rend l'argumentation plus solide et plus honnête."]
      ],
      explain: "Explique la différence entre un argument et un exemple, puis montre comment construire une concession."
    },
    {
      id: "lfr8",
      t: "Lire un poème",
      s: "Vers, strophe, rimes et syllabes",
      goals: [
        "Je peux nommer les éléments d'un poème : vers, strophe, rime.",
        "Je peux compter les syllabes d'un vers en tenant compte du e muet.",
        "Je peux identifier la disposition des rimes (plates, croisées, embrassées)."
      ],
      body: `<h4>Le vocabulaire du poème</h4>
<ul>
<li><b>Vers :</b> une ligne du poème. Il commence souvent par une majuscule.</li>
<li><b>Strophe :</b> un groupe de vers séparé par un blanc. Distique (2 vers), tercet (3), quatrain (4).</li>
<li><b>Rime :</b> le retour du même son à la fin de deux vers.</li>
<li><b>Mètre :</b> le nombre de syllabes d'un vers. Alexandrin = 12, décasyllabe = 10, octosyllabe = 8.</li>
</ul>
<h4>Compter les syllabes</h4>
<p>On compte les syllabes prononcées. Le <b>e muet</b> :</p>
<ul>
<li>se compte devant une <b>consonne</b> : « une rose blanche » en fin de vers se dit u / ne / ro / se / blanche = 5 syllabes ;</li>
<li>ne se compte pas devant une <b>voyelle</b> (élision) ni en <b>fin de vers</b>.</li>
</ul>
<h4>La disposition des rimes</h4>
<ul>
<li><b>Plates :</b> AABB</li>
<li><b>Croisées :</b> ABAB</li>
<li><b>Embrassées :</b> ABBA</li>
</ul>
<div class="ex"><b>Exemple 1 — compter un alexandrin</b> (Victor Hugo, <i>Les Contemplations</i>, 1856)<br>
« Demain, dès l'aube, à l'heure où blanchit la campagne, »<br>
De / main / dès / l'au / be à (élision) / l'heu / re où (élision) / blan / chit / la / cam / pagne (e final non compté) = <b>12 syllabes</b> : c'est un alexandrin. Le e de « aube » et celui de « heure » s'effacent devant une voyelle.</div>
<div class="ex"><b>Exemple 2 — rimes et strophe</b> (Paul Verlaine, « Chanson d'automne », 1866)<br>
« Les sanglots longs<br>Des violons<br>De l'automne<br>Blessent mon cœur<br>D'une langueur<br>Monotone. »<br>
Rimes : longs / violons (A), automne (B), cœur / langueur (C), monotone (B) → AAB CCB. Vers courts (4 et 3 syllabes) : le rythme lent et répétitif imite la plainte des violons.</div>
<div class="try"><b>À toi.</b> Voici le début d'une fable de Jean de La Fontaine (1668) :<br>« La Cigale, ayant chanté<br>Tout l'été,<br>Se trouva fort dépourvue<br>Quand la bise fut venue. »<br>1. Quelle est la disposition des rimes ? 2. Combien de syllabes a le 2e vers ?
<details><summary>Réponse</summary>1. chanté / été (A), dépourvue / venue (B) → AABB : rimes plates. 2. « Tout / l'é / té » = 3 syllabes.</details></div>
<div class="tip"><b>Erreur fréquente :</b> compter le e muet partout. Dis le vers à voix haute et regarde le mot suivant : voyelle ou fin de vers → le e ne compte pas. Et la rime se juge au <b>son</b>, pas à l'orthographe : « longs » et « violons » riment.</div>`,
      quiz: [
        ["Combien de vers compte un quatrain ?", ["2", "3", "4", "12"], 2, "Un quatrain est une strophe de quatre vers."],
        ["Des rimes disposées ABBA sont…", ["embrassées", "plates", "croisées", "libres"], 0, "Les rimes B sont « embrassées » par les rimes A."],
        ["Combien de syllabes a un alexandrin ?", ["8", "10", "12", "14"], 2, "L'alexandrin est le vers de 12 syllabes, très utilisé en poésie classique."],
        ["Dans « une étoile », combien de syllabes compte-t-on pour « une » ?", ["Deux, car on prononce u-ne", "Trois", "Zéro", "Une seule, car le e s'élide devant la voyelle de « étoile »"], 3, "Le e muet devant une voyelle ne se compte pas : u-n'é-toile."],
        ["Qu'est-ce qu'une rime ?", ["Le premier mot d'un vers", "Le retour du même son à la fin de deux vers", "Un groupe de vers", "Le titre du poème"], 1, "La rime est la répétition d'un son en fin de vers."]
      ],
      explain: "Explique comment on compte les syllabes d'un vers et quand le e muet ne se compte pas."
    }
  ]
};
