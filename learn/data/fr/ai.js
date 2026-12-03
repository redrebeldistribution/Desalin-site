DATA.ai = {
  units: [
    {
      id: "a1",
      t: "Qu'est-ce que l'IA ?",
      s: "Des règles ou l'apprentissage à partir de données, et l'IA que tu utilises déjà",
      goals: [
        "Je peux expliquer la différence entre un programme qui suit des règles et un système qui apprend à partir de données.",
        "Je peux nommer au moins quatre outils de tous les jours qui utilisent l'IA et dire ce que fait chacun.",
        "Je peux expliquer que l'IA est un outil fabriqué par des humains, pas une personne qui pense."
      ],
      body: `<p>L'<b>intelligence artificielle (IA)</b> désigne des systèmes informatiques qui font des tâches que l'on associe à la pensée humaine : reconnaître des visages, comprendre la parole, traduire, recommander, répondre à des questions. L'IA ne « pense » pas et ne « ressent » rien comme une personne. C'est un outil construit par des humains, avec des mathématiques et beaucoup d'exemples.</p>
<h4>Deux façons de faire faire une tâche à un ordinateur</h4>
<table>
<tr><th></th><th>Des règles (programme classique)</th><th>Apprendre à partir de données (apprentissage automatique)</th></tr>
<tr><td>Comment ça marche</td><td>Un programmeur écrit chaque étape : « SI ceci, ALORS fais cela ».</td><td>On montre à l'ordinateur beaucoup d'exemples et il trouve lui-même les régularités.</td></tr>
<tr><td>Utile pour</td><td>Des tâches claires avec des règles exactes : une calculatrice, un horaire, le total des frais scolaires.</td><td>Des tâches floues, difficiles à décrire par des règles : reconnaître une voix, un chat sur une photo, une écriture.</td></tr>
<tr><td>Erreurs</td><td>Seulement si les règles sont fausses.</td><td>Peut se tromper même en ayant l'air sûr, surtout sur des cas différents de ses exemples.</td></tr>
</table>
<p>La plupart des IA modernes utilisent l'<b>apprentissage automatique</b> (en anglais <i>machine learning</i>) : elles apprennent à partir de données au lieu de suivre seulement des règles écrites à la main. Un <b>algorithme</b> est une suite d'étapes pour résoudre un problème. Un <b>modèle</b> est ce qu'on obtient après qu'un algorithme d'apprentissage a étudié les données.</p>
<div class="ex"><b>Exemple 1 : des règles</b><br>Un programme décide si un élève passe : SI la moyenne est de 5 sur 10 ou plus, ALORS « admis », SINON « redouble ». Une personne a écrit la règle. L'ordinateur n'apprend rien de nouveau ; il applique la règle.</div>
<div class="ex"><b>Exemple 2 : apprendre à partir de données</b><br>Le clavier d'un téléphone propose le mot suivant. Personne n'a écrit une règle pour chaque phrase. Le système a étudié énormément de textes et a appris quels mots viennent souvent après d'autres : après « Bonne », il peut proposer « journée ».</div>
<h4>L'IA dans la vie de tous les jours</h4>
<ul>
<li><b>Cartes et GPS</b> : estiment la circulation et le chemin le plus rapide grâce aux déplacements de nombreux téléphones.</li>
<li><b>Traduction</b> : passer une phrase du français à l'anglais (ou au créole) après avoir étudié des millions de phrases traduites.</li>
<li><b>Recommandations</b> : les applications de vidéos et de musique proposent quoi regarder ensuite d'après tes choix et ceux de personnes semblables.</li>
<li><b>Assistants vocaux</b> : transforment ta voix en texte, devinent ce que tu veux et répondent.</li>
<li><b>Filtres anti-spam</b> : rangent les messages suspects dans un dossier à part.</li>
<li><b>Applications photo</b> : retrouvent des visages ou regroupent les photos par lieu.</li>
</ul>
<div class="try"><b>À toi</b><br>Dis si chaque tâche se fait mieux avec des <b>règles</b> ou en <b>apprenant à partir de données</b> :<br>a) Additionner le prix de 3 articles dans une boutique.<br>b) Reconnaître quel oiseau est sur une photo.<br>c) Convertir 100 gourdes dans une autre monnaie à un taux fixe.<br>d) Comprendre une personne qui parle vite avec du bruit autour.
<details><summary>Réponse</summary>a) Règles (calcul exact). b) Données (les oiseaux sont différents sur chaque photo). c) Règles (une seule formule fixe). d) Données (les voix et les bruits varient trop pour écrire une règle pour chaque cas).</details></div>
<div class="tip"><b>Astuce :</b> « intelligent » ne veut pas dire « toujours juste ». L'IA est très forte sur les régularités de ses données d'entraînement et peut être faible en dehors. Demande-toi toujours : à partir de quelles données a-t-elle appris ?</div>`,
      quiz: [
        ["Quelle phrase décrit le mieux l'intelligence artificielle ?", ["Un ordinateur qui a des sentiments comme un humain", "Des systèmes informatiques qui font des tâches liées à la pensée humaine, souvent en apprenant à partir de données", "N'importe quelle machine qui utilise l'électricité", "Un robot qui ressemble à une personne"], 1, "L'IA sert à reconnaître, prédire, traduire... Elle n'a pas besoin d'un corps et n'a pas de sentiments."],
        ["Une calculatrice fait 25 + 17. Quel type de système est-ce ?", ["De l'apprentissage automatique", "Un assistant vocal", "Un programme à règles", "Un système de recommandation"], 2, "L'addition suit des règles exactes écrites par des programmeurs. Aucun apprentissage n'est nécessaire."],
        ["Pourquoi utilise-t-on l'apprentissage automatique pour reconnaître l'écriture à la main ?", ["Parce que chaque personne écrit différemment et c'est difficile à décrire par des règles exactes", "Parce que le papier coûte moins cher", "Parce que les règles sont interdites", "Parce que les ordinateurs ne savent pas suivre des règles"], 0, "L'écriture varie beaucoup : il est plus facile d'apprendre les régularités à partir de nombreux exemples."],
        ["Une application de musique te propose une nouvelle chanson. Qu'utilise-t-elle probablement ?", ["Un horaire fixe", "Seulement un nombre au hasard", "Une calculatrice", "Les régularités dans ce que toi et des auditeurs semblables avez choisi avant"], 3, "Les systèmes de recommandation apprennent des choix passés de nombreux utilisateurs."],
        ["Quelle phrase est vraie ?", ["L'IA a toujours raison parce que c'est un ordinateur", "L'IA peut se tromper, surtout sur des cas différents de ses données d'entraînement", "L'IA apprend sans aucune donnée", "L'IA n'existe que dans les films"], 1, "L'IA apprend des régularités. Devant un cas très différent de ses exemples, elle peut se tromper."]
      ],
      explain: "Explique à un plus jeune cousin la différence entre un ordinateur qui suit des règles et un ordinateur qui apprend à partir d'exemples. Donne un exemple de la vie courante pour chacun."
    },
    {
      id: "a2",
      t: "Comment les machines apprennent",
      s: "Données, régularités, entraînement et test, et toi dans le rôle de l'algorithme",
      goals: [
        "Je peux décrire les étapes de l'apprentissage automatique : collecter, entraîner, tester, utiliser.",
        "Je peux expliquer pourquoi on teste un modèle sur des exemples qu'il n'a jamais vus.",
        "Je peux classer des exemples à la main avec des caractéristiques simples, comme un modèle."
      ],
      body: `<p>L'apprentissage automatique ressemble un peu à apprendre à reconnaître une mangue mûre : après avoir vu beaucoup de mangues et entendu « mûre » ou « pas mûre », tu remarques les indices (couleur, souplesse, odeur). L'ordinateur fait quelque chose de semblable, mais avec des nombres.</p>
<h4>Les étapes</h4>
<ol>
<li><b>Collecter des données</b> : beaucoup d'exemples. Chaque exemple a des <b>caractéristiques</b> (des indices mesurables) et souvent une <b>étiquette</b> (la bonne réponse).</li>
<li><b>Entraîner</b> : l'algorithme cherche des <b>régularités</b> qui relient les caractéristiques aux étiquettes. Le résultat est un <b>modèle</b>.</li>
<li><b>Tester</b> : on donne au modèle de nouveaux exemples qu'il n'a <b>jamais vus</b> et on compte ses bonnes réponses. On voit ainsi s'il a vraiment appris ou seulement mémorisé.</li>
<li><b>Utiliser et améliorer</b> : le modèle fait des prédictions. Des personnes vérifient ses erreurs et ajoutent de meilleures données.</li>
</ol>
<div class="ex"><b>Exemple 1 : un filtre anti-spam</b><br>Données : 10 000 messages, chacun étiqueté « spam » ou « pas spam ». Caractéristiques : contient-il « vous avez gagné », beaucoup de liens, un expéditeur inconnu ? Entraînement : le modèle apprend que « vous avez gagné » avec beaucoup de liens signifie souvent spam. Test : sur 2 000 nouveaux messages, il a raison 1 900 fois, donc sa <b>précision</b> est 1 900 / 2 000 = 95 %.</div>
<div class="ex"><b>Exemple 2 : pourquoi tester sur de nouvelles données</b><br>Un élève apprend par cœur les réponses de l'examen de l'an dernier sans comprendre. Sur l'ancien examen : 100 %. Sur un nouvel examen : 40 %. Un modèle peut faire pareil (on dit qu'il « surapprend »). C'est pourquoi on garde toujours une partie des données pour le test.</div>
<h4>De bonnes données comptent</h4>
<p>Un modèle ne peut apprendre que ce qui se trouve dans ses données. Si elles sont trop peu nombreuses, mal étiquetées ou ne montrent qu'une sorte d'exemples, le modèle fera plus d'erreurs. Des données de mauvaise qualité donnent des résultats de mauvaise qualité.</p>
<div class="try"><b>À toi : sois l'algorithme</b><br>Données d'entraînement (fruit, caractéristiques, étiquette) :<br>
<table><tr><th>Fruit</th><th>Couleur</th><th>Mou ?</th><th>Étiquette</th></tr>
<tr><td>1</td><td>jaune-orange</td><td>oui</td><td>mûr</td></tr>
<tr><td>2</td><td>vert</td><td>non</td><td>pas mûr</td></tr>
<tr><td>3</td><td>jaune-orange</td><td>oui</td><td>mûr</td></tr>
<tr><td>4</td><td>vert</td><td>non</td><td>pas mûr</td></tr>
<tr><td>5</td><td>vert-jaune</td><td>un peu</td><td>pas mûr</td></tr>
<tr><td>6</td><td>orange</td><td>oui</td><td>mûr</td></tr></table>
Sur papier : 1) Écris une règle qui convient aux 6 exemples. 2) Utilise ta règle pour étiqueter ces fruits de test : A (orange, mou), B (vert, dur), C (jaune-orange, pas mou). 3) Quel fruit de test est le plus difficile, et quelles données en plus t'aideraient ?
<details><summary>Réponse</summary>1) Exemple de règle : « S'il est mou ET jaune-orange ou orange, il est mûr ; sinon, pas mûr. » 2) A : mûr. B : pas mûr. C : ta règle dit « pas mûr », mais ce cas n'est jamais apparu à l'entraînement, donc tu n'es pas sûr. 3) C est le plus difficile. D'autres exemples de fruits jaune-orange pas mous (avec leur vraie étiquette), ou une nouvelle caractéristique comme l'odeur, aideraient. C'est exactement le problème des vrais modèles devant des cas inhabituels.</details></div>
<div class="tip"><b>Erreur fréquente :</b> croire qu'un bon score sur les données d'entraînement prouve que le modèle est bon. Seuls les résultats sur de <b>nouvelles</b> données de test le montrent.</div>`,
      quiz: [
        ["En apprentissage automatique, qu'est-ce qu'une étiquette ?", ["La marque de l'ordinateur", "La bonne réponse attachée à un exemple d'entraînement", "La couleur de l'écran", "Le nom du programmeur"], 1, "Des étiquettes comme « spam » ou « mûr » donnent la bonne réponse à l'algorithme pendant l'entraînement."],
        ["Pourquoi teste-t-on un modèle sur des exemples qu'il n'a jamais vus ?", ["Pour rendre l'ordinateur plus rapide", "Parce que les données d'entraînement sont toujours fausses", "Pour vérifier qu'il a appris des régularités générales et pas seulement mémorisé", "Parce que la loi l'exige"], 2, "De bons résultats sur de nouvelles données montrent que le modèle sait généraliser."],
        ["Un modèle a raison sur 45 exemples de test sur 50. Quelle est sa précision ?", ["90 %", "45 %", "95 %", "5 %"], 0, "45 / 50 = 0,9 = 90 %."],
        ["Quelles données entraîneraient probablement le PIRE modèle pour reconnaître les mangues mûres ?", ["2 000 photos de mangues à tous les stades, bien étiquetées", "1 000 photos de différents marchés et éclairages", "Des photos étiquetées par des agriculteurs expérimentés", "20 photos, toutes de mangues vertes, certaines mal étiquetées"], 3, "Trop peu d'exemples, d'une seule sorte et mal étiquetés : le modèle ne peut pas apprendre la vraie régularité."],
        ["Qu'est-ce qu'une caractéristique ?", ["Un indice mesurable utilisé pour prédire, comme la couleur ou la taille", "La réponse finale du modèle", "Un type d'écran", "Une publicité"], 0, "Les caractéristiques sont les entrées que le modèle utilise pour trouver des régularités."]
      ],
      explain: "À partir de l'activité des mangues, explique les quatre étapes de l'apprentissage automatique et pourquoi il est important de tester sur de nouveaux exemples."
    },
    {
      id: "a3",
      t: "Les chatbots et les grands modèles de langage",
      s: "Prédire le mot suivant, et pourquoi un chatbot peut avoir l'air sûr et se tromper",
      goals: [
        "Je peux expliquer simplement comment un grand modèle de langage produit du texte en prédisant les mots suivants probables.",
        "Je peux expliquer ce qu'est une « hallucination » et pourquoi elle arrive.",
        "Je peux citer des situations où je dois vérifier la réponse d'un chatbot."
      ],
      body: `<p>Un <b>chatbot</b> (ou agent conversationnel) est un programme avec lequel on peut discuter en langage ordinaire. Beaucoup de chatbots modernes reposent sur un <b>grand modèle de langage</b> (en anglais <i>LLM</i>) : un modèle entraîné sur une énorme quantité de textes venant de livres, de sites web et d'autres sources.</p>
<h4>Comment il écrit : prédire le mot suivant</h4>
<p>Pendant l'entraînement, le modèle joue des milliards de fois à « devine le mot suivant ». Il apprend quels mots (ou morceaux de mots) suivent probablement d'autres mots. Quand tu poses une question, il construit la réponse morceau par morceau, en choisissant chaque fois une suite probable d'après tout ce qui précède.</p>
<div class="ex"><b>Exemple 1 : devine le mot suivant</b><br>« La capitale d'Haïti est ... » Le mot suivant le plus probable est « Port-au-Prince », car cette phrase apparaît très souvent dans les textes d'entraînement. Ici, probable et vrai se rejoignent.</div>
<div class="ex"><b>Exemple 2 : une hallucination</b><br>Un élève demande à un chatbot « trois livres écrits sur l'histoire de mon petit village ». Le modèle donne trois titres avec auteurs et années. Ils ont l'air réels, mais l'élève ne les trouve nulle part : le modèle les a inventés. Un texte qui <b>sonne juste</b> n'est pas toujours <b>vrai</b>.</div>
<h4>Pourquoi un chatbot peut se tromper avec assurance</h4>
<ul>
<li>Le modèle est fait pour produire un texte qui a l'air juste, pas pour vérifier des faits dans une base de données.</li>
<li>Ses données d'entraînement contiennent des erreurs, des trous et des informations anciennes ; il peut connaître peu de choses sur les petites localités ou les événements récents.</li>
<li>Il garde souvent le même ton assuré, qu'il ait raison ou tort.</li>
<li>Une petite différence dans la question peut changer la réponse.</li>
</ul>
<p>Un fait, une citation, une source, un nombre ou un événement inventé s'appelle une <b>hallucination</b>. Certains chatbots peuvent chercher sur le web ou montrer leurs sources, ce qui aide, mais tu dois quand même vérifier ces sources toi-même.</p>
<p>Les chatbots restent très utiles : expliquer une notion autrement, proposer des exercices, aider à organiser tes idées, ou suggérer un premier brouillon que tu améliores ensuite.</p>
<div class="try"><b>À toi</b><br>Pour chaque demande, dis si tu peux accepter la réponse telle quelle ou si tu dois vérifier :<br>a) « Donne-moi 5 idées pour un projet d'expo-sciences. »<br>b) « Qu'a dit le ministre de l'Éducation hier ? »<br>c) « Donne-moi la date exacte et la page d'une citation sur Dessalines. »<br>d) « Explique la photosynthèse plus simplement. »
<details><summary>Réponse</summary>a) Correct comme idées ; c'est toi qui choisis et vérifies qu'elles sont faisables et sans danger. b) À vérifier : les nouvelles récentes peuvent manquer ou être inventées. c) À vérifier avec soin : les dates, citations et numéros de page exacts sont des hallucinations fréquentes. d) En général utile, mais compare avec ton manuel pour être sûr.</details></div>
<div class="tip"><b>Astuce :</b> plus la réponse est précise (noms, nombres, dates, citations, références, lois, médicaments), plus tu dois la vérifier avec une source fiable.</div>`,
      quiz: [
        ["Comment un grand modèle de langage produit-il une réponse ?", ["Il cherche chaque fois la seule bonne réponse dans une grande base de données", "Il prédit les morceaux de texte suivants probables, l'un après l'autre, d'après ce qu'il a appris", "Une personne tape chaque réponse en direct", "Il copie le premier site web qu'il trouve"], 1, "Les grands modèles de langage génèrent du texte en prédisant sans cesse les mots suivants probables."],
        ["Qu'est-ce qu'une « hallucination » en IA ?", ["Quand l'écran clignote", "Quand l'IA refuse de répondre", "Quand l'IA donne des informations inventées qui semblent crédibles", "Quand l'IA parle avec une voix"], 2, "Une hallucination est un contenu faux, comme une source inventée, présenté comme vrai."],
        ["Pourquoi un chatbot peut-il paraître sûr de lui et se tromper ?", ["Il est entraîné à produire un texte qui a l'air juste, pas à vérifier chaque fait", "Il ment exprès pour te piéger", "Les ordinateurs ne savent pas écrire de phrases", "Il sait toujours quand il se trompe"], 0, "Un texte fluide et assuré est ce que le modèle a appris à produire ; l'assurance ne prouve rien."],
        ["Quelle réponse d'un chatbot faut-il le plus vérifier ?", ["Une liste d'idées pour un poème", "Une explication plus simple d'un mot", "Un titre proposé pour ton histoire", "Une citation avec le nom de l'auteur, la date et la page"], 3, "Les citations, dates et références exactes sont faciles à inventer et doivent être vérifiées."],
        ["Un chatbot te donne un lien vers une source. Que dois-tu faire ?", ["Le croire, puisqu'il a donné un lien", "Ouvrir la source et vérifier qu'elle existe et dit vraiment ce que le chatbot affirme", "Ignorer tous les liens pour toujours", "Le copier dans ton devoir sans le lire"], 1, "Une source peut être fausse, mal comprise ou inventée. Ouvre-la et lis-la toi-même."]
      ],
      explain: "Explique à un ami comment un chatbot écrit ses réponses et donne-lui deux règles pour savoir quand il faut vérifier ce qu'il dit."
    },
    {
      id: "a4",
      t: "Bien utiliser l'IA",
      s: "De bonnes consignes, demander des explications, l'IA comme tuteur, et l'honnêteté à l'école",
      goals: [
        "Je peux écrire une consigne claire avec le contexte, la tâche et la forme voulue.",
        "Je peux utiliser l'IA pour comprendre et m'entraîner, pas pour faire mon travail à ma place.",
        "Je peux expliquer les règles d'honnêteté de mon école et quand je dois dire que j'ai utilisé l'IA."
      ],
      body: `<p>Une <b>consigne</b> (en anglais <i>prompt</i>) est ce que tu écris à un outil d'IA. De meilleures consignes donnent une meilleure aide. Mais la question la plus importante n'est pas « comment obtenir la réponse ? ». C'est « comment <b>apprendre</b> ? ».</p>
<h4>Une bonne consigne a 4 parties</h4>
<ol>
<li><b>Qui tu es / le contexte</b> : « Je suis en 8e année et j'étudie les fractions. »</li>
<li><b>La tâche</b> : « Explique comment additionner des fractions qui n'ont pas le même dénominateur. »</li>
<li><b>Comment</b> : « Utilise un exemple simple avec de la nourriture, étape par étape. »</li>
<li><b>Forme et limites</b> : « Ensuite, donne-moi 3 exercices sans les réponses. »</li>
</ol>
<div class="ex"><b>Exemple 1 : consigne faible ou forte</b><br>Faible : « fractions »<br>Forte : « J'ai 13 ans et je ne comprends pas comment faire 1/3 + 1/4. Explique l'idée étape par étape avec une pizza. Ensuite donne-moi 2 exercices semblables et attends mes réponses avant de corriger. »</div>
<div class="ex"><b>Exemple 2 : tuteur, pas tricheur</b><br>Devoir : écrire un paragraphe sur les causes des crues des rivières.<br>Tricher : « Écris mon paragraphe sur les crues », puis le recopier.<br>Apprendre : « Pose-moi 4 questions pour m'aider à réfléchir aux causes des crues. » Puis tu écris ton propre paragraphe et tu demandes : « Qu'est-ce qui n'est pas clair dans mon paragraphe ? Ne le réécris pas, donne-moi seulement 2 conseils. »</div>
<h4>Comment l'IA peut t'aider à apprendre</h4>
<ul>
<li>Expliquer une notion difficile d'une autre manière, ou dans ta langue.</li>
<li>T'interroger avant un contrôle et expliquer tes erreurs.</li>
<li>Commenter ton brouillon (c'est toi qui fais les corrections).</li>
<li>T'aider à t'organiser : découper un grand projet en petites étapes.</li>
</ul>
<h4>L'honnêteté à l'école</h4>
<p>Ton professeur veut voir <b>ta</b> réflexion. Rendre un travail écrit par l'IA comme si c'était le tien est malhonnête, comme copier sur un camarade. Les règles changent selon l'école et le devoir, donc :</p>
<ul>
<li>Demande à ton professeur si l'IA est permise pour ce travail, et comment.</li>
<li>Si tu as utilisé l'IA, dis comment (« un chatbot m'a interrogé » ou « pour vérifier l'orthographe »).</li>
<li>N'utilise jamais l'IA pendant un contrôle sauf si le professeur le permet.</li>
</ul>
<p>Souviens-toi : si l'IA fait tout le travail, ton cerveau ne s'entraîne pas, et tu auras du mal à l'examen, où il n'y a pas d'IA.</p>
<div class="try"><b>À toi</b><br>Réécris cette consigne pour qu'elle t'aide à apprendre au lieu de te donner la réponse : « Résous 2x + 5 = 17. »
<details><summary>Réponse</summary>Exemple : « Je suis en 8e année. Je veux apprendre à résoudre des équations comme 2x + 5 = 17. Ne me donne pas la réponse finale. Donne-moi un indice pour la première étape, puis attends. Quand j'ai essayé, dis-moi si j'ai raison et explique mon erreur s'il y en a une. » (Tu dois trouver x = 6.)</details></div>
<div class="tip"><b>Astuce :</b> un bon test : pourrais-tu expliquer ton travail à ton professeur sans l'IA ? Sinon, tu ne l'as pas encore appris.</div>`,
      quiz: [
        ["Quelle consigne t'aidera le plus à apprendre ?", ["« Fais mes devoirs »", "« Explique les étapes pour trouver l'aire d'un triangle avec un exemple, puis donne-moi 2 exercices »", "« Réponds »", "« Écris tout à ma place »"], 1, "Elle donne le contexte, une tâche claire et demande de l'entraînement : c'est toi qui réfléchis."],
        ["Qu'est-ce qu'une consigne (prompt) ?", ["L'instruction ou la question que tu donnes à un outil d'IA", "Un type de virus", "La note finale de l'IA", "Une pièce d'ordinateur"], 0, "La consigne est ce que tu écris ; plus elle est claire, plus la réponse est utile."],
        ["Ton professeur n'a pas dit si l'IA est permise pour une rédaction. Que fais-tu ?", ["Je l'utilise en cachette", "Je copie un ami à la place", "Je demande au professeur ce qui est permis avant de l'utiliser", "Je n'écris jamais la rédaction"], 2, "Les règles changent selon l'école et le devoir. Demander d'abord est le choix honnête."],
        ["Quelle utilisation de l'IA est un apprentissage honnête ?", ["Rendre une histoire écrite par l'IA comme la tienne", "Utiliser un chatbot pendant un contrôle sans permission", "Demander à l'IA d'écrire toutes tes réponses", "Demander à l'IA de t'interroger et d'expliquer tes erreurs avant un examen"], 3, "Utiliser l'IA comme partenaire d'entraînement développe tes propres compétences."],
        ["Pourquoi laisser l'IA faire tous tes devoirs pose-t-il problème, même si personne ne le voit ?", ["Ton cerveau ne s'entraîne pas, et tu n'auras pas les compétences quand tu en auras besoin", "Les devoirs de l'IA sont toujours plus longs", "Les professeurs préfèrent le travail de l'IA", "Cela utilise trop de papier"], 0, "On apprend par son propre effort ; le sauter te fait du tort plus tard."]
      ],
      explain: "Explique la différence entre utiliser l'IA comme tuteur et l'utiliser pour tricher. Donne un exemple de chaque et une bonne consigne."
    },
    {
      id: "a5",
      t: "Vérifier les faits et repérer les faux",
      s: "Sources fiables, méthode SIFT, images, vidéos générées par l'IA et hypertrucages",
      goals: [
        "Je peux utiliser les quatre étapes SIFT pour vérifier une information avant de la croire ou de la partager.",
        "Je peux citer des signes qu'une image, un audio ou une vidéo peut être généré par l'IA ou modifié.",
        "Je peux choisir des sources plus fiables et en comparer plusieurs."
      ],
      body: `<p>L'IA peut aujourd'hui créer des textes, des images, des voix et des vidéos très réalistes. Certains sont amusants, d'autres sont faits pour tromper. Un <b>hypertrucage</b> (en anglais <i>deepfake</i>) est une fausse vidéo, image ou piste audio qui fait croire qu'une vraie personne a dit ou fait quelque chose qu'elle n'a jamais dit ou fait. Il faut prendre l'habitude de vérifier avant de croire ou de partager.</p>
<h4>La méthode SIFT</h4>
<p>Le nom vient de l'anglais (<i>Stop, Investigate, Find, Trace</i>) :</p>
<ol>
<li><b>S - Stop (Arrête-toi).</b> Avant de réagir ou de partager, fais une pause. Le message te met-il très en colère, te fait-il peur ou t'excite-t-il ? Une émotion forte est un signal d'alerte.</li>
<li><b>I - Investigate (Enquête sur la source).</b> Qui l'a publié ? Un média connu, une école, un ministère, ou un compte inconnu créé la semaine dernière ?</li>
<li><b>F - Find (Trouve d'autres sources).</b> Cherche l'information. Plusieurs sources fiables disent-elles la même chose ?</li>
<li><b>T - Trace (Remonte à l'original).</b> Retrouve d'où viennent la citation, la photo ou la vidéo. Ont-elles été coupées, modifiées ou prises d'un autre événement ?</li>
</ol>
<div class="ex"><b>Exemple 1 : un message choquant</b><br>Un message vocal dit : « Les écoles vont fermer 3 mois, le Ministère l'a annoncé. » Arrête-toi : c'est alarmant. Enquête : il a été transféré de nombreuses fois, sans nom. Autres sources : aucun site d'information ni page officielle du Ministère n'en parle. Conclusion : ne pas partager ; attendre une annonce officielle.</div>
<div class="ex"><b>Exemple 2 : vieille photo, nouvelle histoire</b><br>Une photo de rue inondée circule avec « aujourd'hui dans notre ville ». Une recherche d'image inversée montre la même photo en ligne il y a des années, dans un autre pays. La photo est vraie, mais l'histoire est fausse.</div>
<h4>Signes d'images ou de vidéos faites ou modifiées par l'IA</h4>
<ul>
<li>Détails bizarres : mauvais nombre de doigts, texte déformé sur les panneaux, boucles d'oreilles différentes, contours flous autour des cheveux.</li>
<li>Lumière ou ombres qui ne correspondent pas.</li>
<li>Dans les vidéos : lèvres qui ne suivent pas les mots, clignements d'yeux étranges, voix plate ou robotique.</li>
<li>Aucune source de confiance ne montre la même image ou vidéo.</li>
</ul>
<p>Attention : les faux deviennent meilleurs, donc ces signes n'apparaissent pas toujours. Vérifier la <b>source</b> et trouver <b>d'autres sources</b> est plus sûr que chercher des erreurs dans l'image.</p>
<h4>Des sources plus fiables</h4>
<p>Sites officiels (ministères, organisations de santé, universités), médias reconnus qui corrigent leurs erreurs, encyclopédies et manuels scolaires. Compare au moins deux sources indépendantes.</p>
<div class="try"><b>À toi</b><br>Une vidéo montre une chanteuse célèbre qui dit qu'elle donnera 50 000 gourdes à tous ceux qui partagent la vidéo. Applique SIFT : écris une action pour chaque lettre.
<details><summary>Réponse</summary>S : arrête-toi, la promesse est trop belle et te pousse à partager vite. I : vérifie qui l'a publiée : est-ce le compte officiel de la chanteuse ? F : cherche dans les médias et sur ses pages officielles si cette offre existe. T : essaie de retrouver la vidéo originale ; la voix est peut-être fausse ou l'extrait vient d'un autre discours. C'est très probablement une arnaque ou un hypertrucage : ne la partage pas et ne donne aucune information personnelle.</details></div>
<div class="tip"><b>Astuce :</b> dans le doute, ne partage pas. Partager une fausse information, même pour rire, l'aide à se répandre.</div>`,
      quiz: [
        ["Que signifie le S de SIFT ?", ["Partager", "Chercher", "Arrête-toi", "Enregistrer"], 2, "La première étape est de s'arrêter et de ne pas réagir ni partager tout de suite."],
        ["Qu'est-ce qu'un hypertrucage (deepfake) ?", ["Une piscine très profonde", "Une fausse vidéo, image ou audio qui fait croire qu'une vraie personne a dit ou fait quelque chose", "Un téléphone cassé", "Un type de mot de passe"], 1, "Les hypertrucages utilisent l'IA pour imiter le visage ou la voix de vraies personnes."],
        ["Une photo est vraie mais vient d'un autre pays il y a des années, partagée comme « aujourd'hui ici ». Quel est le problème ?", ["La photo est sortie de son contexte, donc l'histoire est fausse", "Aucun problème, la photo est vraie", "La photo est un dessin", "La photo est trop petite"], 0, "De vraies images peuvent servir à raconter de fausses histoires. Remonter à l'original le révèle."],
        ["Quelle est la façon la PLUS fiable de vérifier une information surprenante ?", ["Compter ses mentions « J'aime »", "Demander à la personne qui l'a transférée si elle est sûre", "Regarder seulement si l'image a l'air vraie", "Vérifier si plusieurs sources fiables et indépendantes en parlent"], 3, "Les « J'aime » et une belle image ne prouvent rien ; des sources fiables et indépendantes, oui."],
        ["Pourquoi ne pas compter seulement sur des indices visuels comme des doigts bizarres ?", ["Les doigts ne sont jamais faux sur les photos", "Les outils d'IA s'améliorent, donc beaucoup de faux n'ont plus d'erreurs visibles", "Il est interdit d'utiliser des indices visuels", "Seuls les experts peuvent voir les images"], 1, "Plus l'IA progresse, plus il est important de vérifier la source et d'autres sources."]
      ],
      explain: "Explique la méthode SIFT à ta famille et montre comment l'utiliser sur un message transféré dans un groupe de discussion."
    },
    {
      id: "a6",
      t: "Biais et équité",
      s: "D'où viennent les biais, comment ils apparaissent dans l'IA, et comment questionner les résultats",
      goals: [
        "Je peux expliquer comment des biais dans les données peuvent donner des résultats injustes.",
        "Je peux décrire des types courants de biais de l'IA avec des exemples généraux.",
        "Je peux poser de bonnes questions pour vérifier si un résultat de l'IA est équitable."
      ],
      body: `<p>Un <b>biais</b> est une tendance à favoriser ou à défavoriser injustement certaines personnes ou idées. L'IA apprend à partir de données produites par des humains ; elle peut donc apprendre et même répéter des biais humains, souvent sans que personne ne le remarque.</p>
<h4>D'où viennent les biais</h4>
<ul>
<li><b>Des groupes absents des données</b> : si un système a appris surtout avec un seul type de personnes, il peut moins bien marcher pour les autres.</li>
<li><b>Des injustices passées dans les données</b> : si des décisions passées étaient injustes, un modèle entraîné dessus peut copier l'injustice.</li>
<li><b>Des étiquettes choisies par des humains</b> : ceux qui étiquettent les données apportent leurs propres opinions.</li>
<li><b>La langue</b> : beaucoup d'outils d'IA ont surtout appris dans quelques grandes langues ; ils peuvent moins bien marcher dans des langues comme le créole.</li>
</ul>
<div class="ex"><b>Exemple 1 : reconnaître les visages</b><br>Des chercheurs ont montré que certains systèmes de reconnaissance faciale faisaient plus d'erreurs pour les personnes à la peau foncée et pour les femmes, quand les photos d'entraînement montraient surtout des hommes à la peau claire. La solution commence par des données plus équilibrées et des tests soigneux sur tous les groupes.</div>
<div class="ex"><b>Exemple 2 : copier des décisions passées</b><br>Imagine qu'une entreprise entraîne un modèle sur 10 ans de ses décisions d'embauche. Si elle embauchait surtout des hommes, le modèle peut apprendre que « homme » annonce « bon candidat » et classer les femmes plus bas. Des cas de ce genre ont été signalés : c'est pourquoi les décisions automatiques sur des personnes doivent être vérifiées par des humains.</div>
<div class="ex"><b>Exemple 3 : stéréotypes dans les images générées</b><br>Quand on leur demande « l'image d'un médecin » ou « l'image d'une infirmière », certains générateurs d'images ont eu tendance à montrer toujours le même sexe ou la même couleur de peau, répétant les stéréotypes de leurs données.</div>
<h4>Comment questionner un résultat</h4>
<ul>
<li>Qui pourrait être oublié ou traité différemment par cette réponse ?</li>
<li>La réponse changerait-elle si je changeais le nom, le sexe, la région ou la langue de la personne ?</li>
<li>Décrit-elle mon pays ou ma culture correctement, ou avec des clichés ?</li>
<li>Un humain vérifie-t-il les décisions importantes (école, emploi, santé, prêts) ?</li>
</ul>
<div class="try"><b>À toi</b><br>Une école veut qu'une IA choisisse les élèves qui recevront une bourse. Le modèle est entraîné seulement avec des données d'élèves des écoles privées de la capitale. Cite 2 problèmes possibles et 2 façons de rendre le système plus juste.
<details><summary>Réponse</summary>Problèmes : les élèves des écoles rurales ou publiques sont absents des données, donc le modèle peut mal les évaluer ; le modèle peut favoriser des choses liées à l'argent (comme les cours particuliers) plutôt que l'effort ou le talent. Plus juste : inclure des données de nombreuses écoles et régions ; vérifier les résultats séparément pour chaque groupe ; laisser un comité humain prendre la décision finale et permettre aux élèves de faire appel.</details></div>
<div class="tip"><b>Astuce :</b> l'IA n'est pas neutre parce que c'est une machine. Elle reflète ses données et les choix des personnes qui l'ont construite.</div>`,
      quiz: [
        ["Pourquoi un système d'IA peut-il être biaisé ?", ["Les machines n'aiment pas certaines personnes", "Il apprend à partir de données et de choix humains qui peuvent contenir des régularités injustes", "L'électricité cause des biais", "L'IA est toujours parfaitement juste"], 1, "Les biais viennent en général des données, des étiquettes ou des choix de conception."],
        ["Un assistant vocal comprend certains accents beaucoup mieux que d'autres. Quelle est une cause probable ?", ["Le micro est cassé", "Les personnes avec ces accents parlent mal", "Ses données d'entraînement avaient beaucoup plus d'enregistrements de certains accents", "Les assistants vocaux n'entendent pas"], 2, "Les groupes peu représentés dans les données obtiennent souvent de moins bons résultats."],
        ["Un modèle entraîné sur des décisions d'embauche injustes du passé...", ["peut répéter la même injustice", "deviendra automatiquement juste", "ne peut rien apprendre", "n'embauchera que des robots"], 0, "Les modèles copient les régularités des données, même injustes."],
        ["Quelle question t'aide à vérifier si une réponse de l'IA est biaisée ?", ["En combien de temps a-t-elle répondu ?", "De quelle couleur est l'écran ?", "Quelle est la longueur de la réponse ?", "La réponse changerait-elle si je changeais le nom, le sexe ou la région de la personne ?"], 3, "Changer ces détails est un moyen simple de tester un traitement inégal."],
        ["Quel est un bon moyen de réduire les biais d'un système d'IA ?", ["Utiliser des données d'un seul groupe", "Tester le système sur beaucoup de groupes différents et inclure des données variées", "Cacher les résultats", "Retirer tous les humains des décisions"], 1, "Des données équilibrées, des tests sur tous les groupes et un contrôle humain réduisent les biais."]
      ],
      explain: "Explique, avec un exemple, comment un biais peut entrer dans un système d'IA et ce que les gens peuvent faire contre cela."
    },
    {
      id: "a7",
      t: "Vie privée et sécurité",
      s: "Protéger tes données, respecter les autres, vérifier l'âge requis, demander de l'aide",
      goals: [
        "Je peux citer les informations que je ne dois jamais partager avec un outil d'IA ou en ligne.",
        "Je peux expliquer pourquoi je dois vérifier l'âge requis par un outil et l'utiliser avec un parent ou un professeur.",
        "Je peux dire quoi faire si quelque chose en ligne me met mal à l'aise."
      ],
      body: `<p>Ce que tu écris dans un outil d'IA peut être enregistré, lu par l'entreprise ou utilisé pour améliorer ses systèmes. Une fois en ligne, une information est difficile à effacer. Protège-toi et protège les autres.</p>
<h4>Ne partage jamais</h4>
<ul>
<li>Ton nom complet avec ton adresse, ton école, ton numéro de téléphone ou l'endroit exact où tu es.</li>
<li>Tes <b>mots de passe</b>, les codes reçus par SMS, les codes PIN de banque ou de paiement mobile.</li>
<li>Des numéros de pièce d'identité ou des photos de documents.</li>
<li>Des photos privées de toi, ou des <b>photos d'autres personnes sans leur permission</b>.</li>
<li>Des informations privées sur tes amis ou ta famille (santé, problèmes, secrets).</li>
</ul>
<div class="ex"><b>Exemple 1 : question sûre ou risquée</b><br>Risquée : « Je m'appelle Marie Joseph, j'habite au 12 rue ... à Pétion-Ville, je vais à l'école ... Aide-moi pour ma rédaction. » Sûre : « Je suis élève de 8e année. Aide-moi à préparer une rédaction sur l'eau dans ma région. » Tu reçois la même aide sans dire qui tu es.</div>
<div class="ex"><b>Exemple 2 : les photos des autres</b><br>Un élève met la photo d'un camarade dans une application qui change les visages, puis partage le résultat pour rire. Même pour rire, cela peut blesser, humilier ou mettre en danger le camarade, et dans beaucoup d'endroits cela peut être contraire aux règles ou à la loi. On ne doit jamais fabriquer de fausses images de vraies personnes pour se moquer d'elles ou leur nuire.</div>
<h4>L'âge requis</h4>
<p>Beaucoup d'outils d'IA indiquent dans leurs conditions d'utilisation qu'il faut avoir au moins 13 ans, et que les moins de 18 ans ont besoin de la permission d'un parent ou d'un tuteur. Certains outils demandent un âge plus élevé. Les règles sont différentes pour chaque outil et peuvent changer, donc :</p>
<ul>
<li>Vérifie les conditions (l'âge requis) de chaque outil avant de l'utiliser.</li>
<li>Utilise les outils d'IA avec un parent, un tuteur ou un professeur, surtout à ton âge.</li>
<li>Utilise les outils approuvés par l'école quand il y en a.</li>
</ul>
<h4>Si quelque chose te met mal à l'aise</h4>
<ul>
<li>Arrête. Ne réponds pas, n'envoie rien.</li>
<li>Garde une preuve (capture d'écran) si c'est sans danger, mais ne la fais pas circuler.</li>
<li>Parle à un adulte de confiance : parent, professeur, conseiller de l'école.</li>
<li>Utilise les boutons « bloquer » et « signaler ».</li>
<li>Personne, humain ou IA, n'a le droit de te demander des photos secrètes ou de te faire garder des secrets envers tes parents. C'est un signal de danger.</li>
</ul>
<div class="try"><b>À toi</b><br>Pour chaque cas, écris « OK » ou « Ne pas partager » : a) ta matière préférée ; b) le code que tu viens de recevoir par SMS ; c) une photo de ton ami à la plage ; d) « J'habite dans le département du Sud » ; e) le nom de ton école et ton emploi du temps.
<details><summary>Réponse</summary>a) OK. b) Ne pas partager (jamais de codes ni de mots de passe). c) Ne pas partager sans la permission de ton ami (et même avec, réfléchis bien). d) En général OK, c'est une information générale. e) Ne pas partager : ensemble, ces informations disent à des inconnus exactement où et quand te trouver.</details></div>
<div class="tip"><b>Astuce :</b> avant d'écrire, demande-toi : « Est-ce que ça me dérangerait qu'un inconnu lise ceci ? » Si oui, ne l'écris pas.</div>`,
      quiz: [
        ["Que peux-tu dire sans danger à un outil d'IA ?", ["Ton mot de passe", "« Je suis en 8e année et j'ai besoin d'aide en fractions »", "Ton adresse", "Le code PIN bancaire de tes parents"], 1, "Une information générale sur ton niveau aide l'outil sans t'identifier."],
        ["Que dois-tu faire avant d'utiliser une nouvelle application d'IA ?", ["Vérifier l'âge requis dans les conditions et l'utiliser avec un parent ou un professeur", "Lui donner tous tes contacts", "La partager avec des inconnus", "Rien, toutes les applications sont pour tous les âges"], 0, "L'âge requis change selon l'outil ; beaucoup exigent au moins 13 ans et la permission d'un parent avant 18 ans."],
        ["Quelqu'un en ligne te demande des photos privées et dit « Ne le dis pas à tes parents ». Que fais-tu ?", ["Je les envoie pour qu'il arrête", "Je garde le secret", "J'arrête de répondre, je bloque et je signale, et je parle à un adulte de confiance", "Je demande à un chatbot et je ne fais rien d'autre"], 2, "C'est un signal de danger. Demande tout de suite l'aide d'un adulte de confiance."],
        ["Pourquoi mettre la photo d'un camarade dans une application qui change les visages pose-t-il problème ?", ["Les photos sont trop grandes", "Les applications ne peuvent pas utiliser de photos", "C'est toujours permis", "On utilise l'image de quelqu'un sans permission et cela peut lui faire du mal"], 3, "Chacun a le droit de contrôler sa propre image."],
        ["Pourquoi faire attention à ce que tu écris dans les outils d'IA ?", ["Ce que tu écris peut être enregistré et utilisé par l'entreprise", "Les outils d'IA oublient tout immédiatement dans tous les cas", "Écrire abîme le clavier", "Les outils d'IA ne savent pas lire"], 0, "Tes messages peuvent être enregistrés ; considère qu'ils ne sont pas privés."]
      ],
      explain: "Fais une courte liste de règles pour rester en sécurité avec les outils d'IA et explique chaque règle à un élève plus jeune."
    },
    {
      id: "a8",
      t: "L'IA et l'avenir",
      s: "Des métiers qui changent, des compétences humaines, l'IA pour ta communauté, et l'éthique",
      goals: [
        "Je peux expliquer comment l'IA peut changer les métiers et quelles compétences restent humaines.",
        "Je peux décrire comment l'IA pourrait aider une communauté en Haïti, et ses limites.",
        "Je peux discuter d'une question éthique sur l'IA et justifier mon avis."
      ],
      body: `<p>L'IA va changer la façon de travailler et de vivre de beaucoup de gens. Certaines tâches seront faites par des machines, de nouveaux métiers apparaîtront, et beaucoup de métiers vont changer. Personne ne sait exactement à quelle vitesse. Ce que tu peux faire, c'est développer des compétences qui gardent leur valeur.</p>
<h4>Des métiers qui changent</h4>
<ul>
<li>Les tâches répétitives (saisir des données, trier des formulaires, traductions simples) sont plus faciles à automatiser.</li>
<li>Beaucoup de métiers utiliseront l'IA comme outil : un médecin vérifie une suggestion de l'IA, un agronome utilise l'IA pour analyser des photos de cultures, un professeur prépare des exercices plus vite.</li>
<li>De nouveaux métiers apparaissent : des personnes qui construisent, testent, expliquent, réparent et surveillent les systèmes d'IA, et qui préparent de bonnes données.</li>
</ul>
<h4>Des compétences qui restent humaines</h4>
<table>
<tr><th>Compétence</th><th>Pourquoi elle compte</th></tr>
<tr><td>Créativité</td><td>Imaginer des idées, des œuvres, des solutions adaptées à ta communauté.</td></tr>
<tr><td>Empathie</td><td>Comprendre les sentiments, prendre soin des gens, créer la confiance.</td></tr>
<tr><td>Jugement</td><td>Décider de ce qui est juste, vrai et important ; vérifier l'IA.</td></tr>
<tr><td>Travail d'équipe et communication</td><td>Travailler avec les autres, régler les conflits, expliquer clairement.</td></tr>
</table>
<p>Les bases solides (lecture, écriture, mathématiques, sciences) comptent encore plus : il faut les maîtriser pour comprendre et vérifier ce que dit l'IA.</p>
<div class="ex"><b>Exemple 1 : l'agriculture</b><br>Il existe des applications qui essaient d'identifier les maladies des plantes à partir d'une photo de feuille. Un agriculteur de l'Artibonite pourrait avoir une première idée d'un problème sur son riz ou ses légumes. Mais l'application peut se tromper sur les variétés locales : un agronome ou un agriculteur expérimenté doit confirmer avant de dépenser de l'argent pour un traitement.</div>
<div class="ex"><b>Exemple 2 : la santé et la langue</b><br>L'IA peut aider à traduire des informations de santé en créole pour que plus de gens les comprennent, ou aider une clinique à organiser ses rendez-vous. Mais la traduction d'un conseil médical doit être vérifiée par une personne qui parle bien créole et connaît la santé, car une petite erreur peut être dangereuse. Plus de bons textes et d'enregistrements en créole aideraient les outils d'IA à mieux fonctionner en créole.</div>
<h4>L'éthique : les questions à poser</h4>
<ul>
<li><b>Qui en profite, et qui pourrait en souffrir ?</b></li>
<li><b>Qui est responsable</b> quand l'IA se trompe ? (Une personne ou une entreprise, jamais « la machine ».)</li>
<li><b>Est-ce juste</b> pour tout le monde, y compris les gens sans internet ou en zone rurale ?</li>
<li><b>Est-ce honnête</b> : les gens savent-ils quand ils parlent à une IA ou voient un contenu fait par l'IA ?</li>
<li><b>Et l'environnement ?</b> Les grands systèmes d'IA consomment beaucoup d'électricité et d'eau dans les centres de données.</li>
</ul>
<div class="try"><b>À toi</b><br>Choisis un problème de ton quartier (par exemple : les déchets, l'eau, l'information sur les vaccins, apprendre à lire). Écris : 1) comment l'IA pourrait aider ; 2) un risque ou une limite ; 3) quelle compétence humaine reste nécessaire.
<details><summary>Réponse</summary>Exemple : problème : les familles ne connaissent pas les dates de vaccination. 1) Un chatbot simple par SMS en créole pourrait rappeler les dates aux parents et répondre aux questions fréquentes. 2) Risque : de mauvaises réponses sur la santé, et les familles sans téléphone sont oubliées ; l'information doit venir du centre de santé. 3) Compétences humaines : l'empathie et la communication des agents de santé qui parlent avec les familles, et le jugement pour vérifier les messages. Beaucoup de réponses sont possibles.</details></div>
<div class="tip"><b>Astuce :</b> tu n'as ni à avoir peur de l'IA ni à l'adorer. Apprends comment elle marche, utilise-la avec sagesse et continue à penser par toi-même. L'avenir a besoin de gens qui savent faire les deux.</div>`,
      quiz: [
        ["Quelle tâche a le PLUS de chances d'être automatisée par l'IA ?", ["Consoler un ami triste", "Diriger une réunion de quartier", "Recopier les données de formulaires papier dans un ordinateur", "Décider des valeurs d'une famille"], 2, "Les tâches répétitives, proches de règles, sont les plus faciles à automatiser."],
        ["Quelle compétence est la plus difficile à remplacer par l'IA ?", ["L'empathie : comprendre les autres et prendre soin d'eux", "Trier des nombres", "Corriger l'orthographe", "Faire des calculs rapides"], 0, "L'empathie, le jugement et les vraies relations humaines restent des forces humaines."],
        ["Une application d'IA dit que la plante d'un agriculteur est malade. Quelle est la suite la plus sage ?", ["Acheter tout de suite tous les produits qu'elle propose", "Ne plus jamais utiliser l'application", "Effacer la photo", "Faire confirmer par un agronome ou un agriculteur expérimenté avant d'agir"], 3, "L'IA donne une première idée, mais des experts locaux doivent confirmer, surtout avant de dépenser de l'argent."],
        ["Qui est responsable quand un système d'IA cause du tort ?", ["Personne, c'est la machine", "Les personnes et les organisations qui l'ont construit, choisi ou utilisé", "La compagnie d'électricité", "Internet"], 1, "La responsabilité appartient toujours à des personnes et des organisations, pas à l'outil."],
        ["Pourquoi est-il important d'avoir plus de bons textes et d'enregistrements en créole ?", ["Pour que les outils d'IA apprennent mieux la langue et servent bien les créolophones", "Parce que le créole est la seule langue au monde", "Pour rendre les ordinateurs plus lents", "Ce n'est pas important"], 0, "L'IA apprend à partir de données ; plus de données de qualité en créole aident les outils à mieux servir les Haïtiens."]
      ],
      explain: "Explique comment l'IA pourrait changer un métier qui t'intéresse, et quelles compétences humaines tu veux développer pour l'avenir."
    }
  ]
};
