DATA.biz = {
  units: [
    {
      id: "b1",
      t: "Besoins, désirs et coût d'opportunité",
      s: "Chaque choix a un coût : la meilleure chose à laquelle on renonce",
      goals: [
        "Je sais classer des dépenses en besoins et en désirs et expliquer pourquoi.",
        "Je sais trouver le coût d'opportunité d'un choix.",
        "Je sais utiliser le coût d'opportunité pour mieux décider."
      ],
      body: `<p>L'argent, le temps et l'énergie sont <b>limités</b> (les économistes disent <b>rares</b>). Comme on ne peut pas tout avoir, il faut choisir.</p>
<ul>
<li>Un <b>besoin</b> est ce qu'il faut pour vivre en sécurité et en bonne santé : nourriture, eau potable, logement, vêtements de base, soins de santé, école.</li>
<li>Un <b>désir</b> est agréable mais on peut vivre sans : une nouvelle coque de téléphone, des friandises, un billet de concert, les dernières baskets.</li>
</ul>
<p>Le même objet peut être un besoin ou un désir selon la situation. Des chaussures pour l'école sont un besoin ; une troisième paire de chaussures à la mode est un désir.</p>
<h4>Le coût d'opportunité</h4>
<p>Quand on choisit une chose, on renonce à la meilleure autre possibilité. Le <b>coût d'opportunité</b> est la valeur de cette <b>meilleure alternative abandonnée</b> (une seule, la meilleure), et non la somme de toutes les autres options.</p>
<div class="ex"><b>Exemple 1 : Dépenser 500 gourdes</b><br>Rose a 500 HTG. Ses choix, du préféré au moins aimé : (1) un roman à 500 HTG, (2) un film avec des friandises pour 500 HTG, (3) une recharge de téléphone de 500 HTG.<br>Elle achète le roman. Son coût d'opportunité est le film avec les friandises (son deuxième choix). Ce n'est pas « le film plus la recharge », car avec 500 HTG elle n'aurait pu avoir qu'un seul des deux.</div>
<div class="ex"><b>Exemple 2 : Le temps aussi a un coût</b><br>Samedi, Jean peut aider 3 heures dans la boutique de sa tante pour 100 HTG l'heure, ou jouer au football avec ses amis. Il choisit le football.<br>Argent abandonné : 3 × 100 = <b>300 HTG</b>. Le coût d'opportunité du football est les 300 HTG qu'il aurait pu gagner. Cela ne veut pas dire que c'était un mauvais choix : le repos et les amis ont aussi de la valeur. Penser au coût d'opportunité aide simplement à choisir les yeux ouverts.</div>
<div class="try"><b>À toi</b><br>Mia a reçu 1 000 HTG pour son anniversaire. Elle classe ses choix : (1) économiser pour une bicyclette, (2) acheter des sandales à 1 000 HTG, (3) acheter un jeu de téléphone à 1 000 HTG. Elle décide d'économiser.<br>a) Quel est son coût d'opportunité ?<br>b) La bicyclette est-elle un besoin ou un désir ? Peut-elle être les deux ? Explique.
<details><summary>Réponse</summary>a) Les sandales (son deuxième choix). b) En général un désir ; mais si la bicyclette est son seul moyen d'aller à l'école, elle se rapproche d'un besoin. C'est la situation qui décide.</details></div>
<div class="tip"><b>Conseil :</b> Avant d'acheter, demande-toi : « En ai-je besoin ou envie ? » et « Que pourrait faire cet argent d'autre ? ». Attendre 24 heures avant d'acheter un désir évite beaucoup d'achats impulsifs.</div>`,
      quiz: [
        ["Lequel est un besoin pour la plupart des familles ?", ["L'eau potable", "Un jeu vidéo", "Un deuxième téléphone", "Un sac de marque"], 0, "L'eau est nécessaire à la vie et à la santé ; les autres sont des désirs."],
        ["Le coût d'opportunité, c'est…", ["le prix écrit sur l'étiquette", "la valeur de la meilleure alternative abandonnée", "toutes les options non choisies additionnées", "l'argent économisé"], 1, "C'est seulement la meilleure alternative abandonnée, pas toutes les options."],
        ["Paul peut travailler 2 heures à 150 HTG l'heure ou aller à la plage. Il va à la plage. Combien d'argent abandonne-t-il ?", ["150 HTG", "75 HTG", "300 HTG", "0 HTG"], 2, "2 × 150 = 300 HTG."],
        ["Pourquoi faut-il faire des choix avec l'argent ?", ["Parce que les prix ne changent jamais", "Parce que l'argent est limité (rare)", "Parce que les désirs sont toujours mauvais", "Parce que les besoins sont gratuits"], 1, "Les ressources sont rares : on ne peut pas tout avoir."],
        ["Quelle phrase est vraie ?", ["Il est toujours mal d'acheter un désir", "Un objet est toujours un besoin ou toujours un désir", "Qu'un objet soit un besoin peut dépendre de la situation", "Le coût d'opportunité ne concerne que l'argent"], 2, "Les chaussures d'école sont un besoin, des chaussures de mode en plus sont un désir ; le temps a aussi un coût d'opportunité."]
      ],
      explain: "Explique à un plus jeune ce qu'est le coût d'opportunité, à partir d'un choix que tu as fait cette semaine (argent ou temps)."
    },
    {
      id: "b2",
      t: "Budget et épargne",
      s: "La règle 50/30/20, l'objectif d'épargne et le fonds d'urgence",
      goals: [
        "Je sais faire un budget simple avec la règle 50/30/20.",
        "Je sais calculer le temps nécessaire pour atteindre un objectif d'épargne.",
        "Je sais expliquer l'importance d'un fonds d'urgence."
      ],
      body: `<p>Un <b>budget</b> est un plan pour son argent : combien entre (<b>revenu</b>) et où il ira (<b>dépenses</b> et <b>épargne</b>). On fait le budget <b>avant</b> de dépenser, pas après.</p>
<h4>La règle 50/30/20</h4>
<p>Un guide simple pour commencer partage le revenu en trois parties :</p>
<table>
<tr><th>Partie</th><th>Part</th><th>Pour</th></tr>
<tr><td>Besoins</td><td>50 %</td><td>nourriture, transport, frais scolaires, factures</td></tr>
<tr><td>Désirs</td><td>30 %</td><td>loisirs, friandises, cadeaux, divertissement</td></tr>
<tr><td>Épargne</td><td>20 %</td><td>objectifs d'épargne et fonds d'urgence</td></tr>
</table>
<p>C'est un guide, pas une loi. Une famille avec de grosses charges peut avoir besoin de plus de 50 % pour les besoins. L'idée importante : <b>se payer d'abord</b> (mettre l'épargne de côté dès que l'argent arrive) et dépenser moins que ce qu'on gagne.</p>
<div class="ex"><b>Exemple 1 : Un budget mensuel</b><br>Kervens gagne 4 000 HTG par mois en aidant dans un marché le week-end.<br>Besoins : 50 % de 4 000 = 0,5 × 4 000 = <b>2 000 HTG</b><br>Désirs : 30 % de 4 000 = 0,3 × 4 000 = <b>1 200 HTG</b><br>Épargne : 20 % de 4 000 = 0,2 × 4 000 = <b>800 HTG</b><br>Vérification : 2 000 + 1 200 + 800 = 4 000 HTG.
<div class="bar"><span style="flex:5">Besoins 2 000</span><span style="flex:3" class="b2">Désirs 1 200</span><span style="flex:2">Épargne 800</span></div></div>
<div class="ex"><b>Exemple 2 : Un objectif d'épargne</b><br>Kervens veut une bicyclette qui coûte 9 000 HTG. Il épargne 750 HTG par mois.<br>Mois nécessaires = 9 000 ÷ 750 = <b>12 mois</b>.<br>S'il épargne 900 HTG par mois : 9 000 ÷ 900 = 10 mois. Épargner un peu plus fait arriver l'objectif plus tôt.</div>
<h4>Le fonds d'urgence</h4>
<p>Un <b>fonds d'urgence</b> est de l'argent gardé seulement pour les imprévus : maladie, téléphone de travail cassé, perte de revenu. Les adultes visent souvent <b>3 à 6 mois</b> de dépenses essentielles. Exemple : une famille a besoin de 20 000 HTG par mois pour l'essentiel ; 3 mois font 3 × 20 000 = 60 000 HTG. On le construit lentement, un peu chaque mois. Garde-le en lieu sûr (par exemple un compte d'épargne qu'un adulte t'aide à ouvrir), pas dans ta poche.</p>
<div class="try"><b>À toi</b><br>Nadège reçoit 2 500 HTG par mois.<br>a) Fais son budget avec la règle 50/30/20.<br>b) Elle veut une radio de 3 000 HTG et y met toute son épargne. Combien de mois lui faut-il ?
<details><summary>Réponse</summary>a) Besoins 1 250 HTG, désirs 750 HTG, épargne 500 HTG (total 2 500). b) 3 000 ÷ 500 = 6 mois.</details></div>
<div class="tip"><b>Erreur fréquente :</b> épargner « ce qui reste à la fin du mois ». En général, il ne reste rien. Épargne d'abord, puis dépense le reste. Note tout ce que tu dépenses pendant une semaine : les petites dépenses surprennent beaucoup de gens.</div>`,
      quiz: [
        ["Avec la règle 50/30/20, combien va à l'épargne sur 6 000 HTG ?", ["600 HTG", "1 800 HTG", "1 200 HTG", "3 000 HTG"], 2, "20 % de 6 000 = 0,2 × 6 000 = 1 200 HTG."],
        ["Un objectif coûte 4 800 HTG. Tu épargnes 400 HTG par mois. Combien de mois ?", ["12", "10", "8", "48"], 0, "4 800 ÷ 400 = 12 mois."],
        ["À quoi sert un fonds d'urgence ?", ["Acheter des articles en solde", "Faire face aux imprévus comme une maladie ou une perte de revenu", "Payer les vacances", "Prêter aux amis"], 1, "Il protège des surprises pour ne pas avoir à emprunter."],
        ["« Se payer d'abord » signifie…", ["acheter d'abord ce qu'on veut", "épargner dès que l'argent arrive, puis dépenser", "rembourser d'abord ses amis", "tout dépenser, puis garder la monnaie"], 1, "Épargner en premier garantit que l'épargne se fait."],
        ["Avec la règle 50/30/20, combien pour les désirs sur 3 000 HTG ?", ["300 HTG", "600 HTG", "1 500 HTG", "900 HTG"], 3, "30 % de 3 000 = 900 HTG."]
      ],
      explain: "Explique pourquoi le budget doit être fait avant de dépenser, et comment adapter la règle 50/30/20 pour une famille aux charges très élevées."
    },
    {
      id: "b3",
      t: "Intérêts, emprunt et dette",
      s: "Intérêt simple et composé, et pourquoi les prêts à taux élevé sont dangereux",
      goals: [
        "Je sais calculer un intérêt simple et un intérêt composé sur quelques années.",
        "Je sais expliquer pourquoi l'intérêt composé aide l'épargnant et pénalise l'emprunteur.",
        "Je sais reconnaître le danger des prêts à taux élevé."
      ],
      body: `<p>L'<b>intérêt</b> est le prix de l'utilisation de l'argent. Quand tu <b>épargnes</b> à la banque, la banque te paie des intérêts. Quand tu <b>empruntes</b>, tu paies des intérêts au prêteur. La somme épargnée ou empruntée s'appelle le <b>capital</b>.</p>
<h4>Intérêt simple</h4>
<p>L'intérêt est calculé seulement sur le capital de départ : <b>intérêt = capital × taux × durée</b> (taux par an, durée en années).</p>
<h4>Intérêt composé</h4>
<p>Chaque année, l'intérêt est ajouté au solde, et l'intérêt de l'année suivante est calculé sur ce nouveau solde plus grand. On gagne des « intérêts sur les intérêts ». Chaque année : <b>nouveau solde = ancien solde × (1 + taux)</b>.</p>
<div class="ex"><b>Exemple 1 : 10 000 HTG épargnées à 5 % par an pendant 3 ans</b><br>Simple : intérêt = 10 000 × 0,05 × 3 = 1 500 HTG. Solde final : <b>11 500 HTG</b>.<br>Composé :<br>Année 1 : 10 000 × 1,05 = 10 500<br>Année 2 : 10 500 × 1,05 = 11 025<br>Année 3 : 11 025 × 1,05 = 11 576,25<br>Solde final : <b>11 576,25 HTG</b>. Le composé donne 76,25 HTG de plus, et l'écart grandit chaque année. Commencer à épargner tôt est très puissant.</div>
<h4>Emprunt et dette</h4>
<p>Emprunter peut être utile (par exemple pour acheter un outil qui aide à gagner de l'argent), mais un prêt doit être <b>remboursé avec les intérêts</b>. L'intérêt composé joue <b>contre</b> l'emprunteur. Certains prêteurs informels demandent des taux très élevés par <b>mois</b>, pas par an.</p>
<div class="ex"><b>Exemple 2 : Un prêt dangereux</b><br>Marie emprunte 5 000 HTG à un prêteur à 20 % par mois, composé, et ne rembourse rien pendant 3 mois.<br>Mois 1 : 5 000 × 1,2 = 6 000<br>Mois 2 : 6 000 × 1,2 = 7 200<br>Mois 3 : 7 200 × 1,2 = 8 640<br>Elle doit maintenant <b>8 640 HTG</b> : 3 640 HTG d'intérêts en seulement 3 mois. Un prêt à 2 % par mois en intérêt simple coûterait 5 000 × 0,02 × 3 = 300 HTG d'intérêts sur les mêmes 3 mois.</div>
<p>Signes d'un mauvais prêt : taux très élevé, taux donné « par mois » ou « par semaine », pression pour signer vite, pas d'accord écrit, ou emprunt pour payer une autre dette. Compare toujours le <b>montant total à rembourser</b> et parle à un adulte de confiance avant d'emprunter.</p>
<div class="try"><b>À toi</b><br>Tu épargnes 2 000 HTG à 10 % par an pendant 2 ans.<br>a) Solde final avec intérêt simple ?<br>b) Solde final avec intérêt composé ?<br>c) Quelle est la différence ?
<details><summary>Réponse</summary>a) 2 000 × 0,10 × 2 = 400, donc 2 400 HTG. b) 2 000 × 1,1 = 2 200, puis 2 200 × 1,1 = 2 420 HTG. c) 2 420 − 2 400 = 20 HTG.</details></div>
<div class="tip"><b>Conseil :</b> « Règle de 72 » : divise 72 par le taux annuel pour estimer en combien d'années l'argent double avec l'intérêt composé. À 6 % par an : 72 ÷ 6 ≈ 12 ans. C'est une estimation, pas une réponse exacte.</div>`,
      quiz: [
        ["L'intérêt simple sur 3 000 HTG à 4 % par an pendant 2 ans est de…", ["120 HTG", "240 HTG", "3 240 HTG", "24 HTG"], 1, "3 000 × 0,04 × 2 = 240 HTG (le solde final serait 3 240)."],
        ["Avec l'intérêt composé, l'intérêt est calculé sur…", ["seulement le capital de départ", "le solde y compris les intérêts passés", "le taux seulement", "rien après la première année"], 1, "Ce sont les « intérêts sur les intérêts »."],
        ["1 000 HTG à 10 % par an, composé, après 2 ans donnent…", ["1 200 HTG", "1 100 HTG", "1 210 HTG", "1 020 HTG"], 2, "1 000 × 1,1 = 1 100, puis 1 100 × 1,1 = 1 210."],
        ["Quel prêt est le plus dangereux ?", ["2 % par an", "5 % par an", "10 % par an", "15 % par mois"], 3, "15 % par mois est énorme : composé, il fait plus que doubler la dette en environ 5 mois."],
        ["Qui profite de l'intérêt composé ?", ["L'épargnant ; l'emprunteur paie plus", "Seulement l'emprunteur", "Personne", "Seulement les banques, jamais les épargnants"], 0, "Le composé fait grandir l'épargne, mais aussi les dettes."]
      ],
      explain: "Explique la différence entre intérêt simple et intérêt composé, et pourquoi un prêt avec un taux « par mois » peut devenir un piège."
    },
    {
      id: "b4",
      t: "Comment fonctionne une entreprise",
      s: "Clients, prix, coûts, chiffre d'affaires, bénéfice et seuil de rentabilité",
      goals: [
        "Je sais calculer le chiffre d'affaires, le coût total et le bénéfice.",
        "Je sais distinguer coûts fixes et coûts variables.",
        "Je sais trouver le seuil de rentabilité d'une petite entreprise."
      ],
      body: `<p>Une <b>entreprise</b> vend un <b>produit</b> (quelque chose qu'on peut toucher, comme du jus) ou un <b>service</b> (quelque chose qu'on fait, comme des cours particuliers) à des <b>clients</b> qui paient un <b>prix</b>.</p>
<table>
<tr><th>Mot</th><th>Sens</th></tr>
<tr><td>Chiffre d'affaires (recettes)</td><td>Tout l'argent des ventes = prix × quantité vendue</td></tr>
<tr><td>Coût variable</td><td>Un coût pour chaque article (ingrédients, emballage). Plus de ventes, plus de coût variable.</td></tr>
<tr><td>Coût fixe</td><td>Un coût qui reste le même quelles que soient les ventes (location d'un étal, une glacière)</td></tr>
<tr><td>Bénéfice</td><td>Recettes − coûts totaux. S'il est négatif, c'est une <b>perte</b>.</td></tr>
<tr><td>Seuil de rentabilité</td><td>Le nombre de ventes où recettes = coûts totaux (bénéfice = 0)</td></tr>
</table>
<div class="ex"><b>Exemple 1 : Ti Jus, un stand de jus (une semaine)</b><br>Prix : 50 HTG le gobelet. Coût variable : 20 HTG par gobelet (fruits, sucre, gobelet). Coût fixe : 600 HTG par semaine (étal et glace). Vendus : 100 gobelets.<br>Recettes = 50 × 100 = 5 000 HTG<br>Coûts variables = 20 × 100 = 2 000 HTG<br>Coûts totaux = 2 000 + 600 = 2 600 HTG<br>Bénéfice = 5 000 − 2 600 = <b>2 400 HTG</b><br><br>Seuil de rentabilité : chaque gobelet laisse 50 − 20 = 30 HTG pour payer le coût fixe. 600 ÷ 30 = <b>20 gobelets</b>. En dessous de 20 gobelets, le stand perd de l'argent ; à partir du 21<sup>e</sup>, il fait un bénéfice.</div>
<div class="ex"><b>Exemple 2 : Un prix plus bas est-il meilleur ?</b><br>Ti Jus baisse le prix à 40 HTG et vend 130 gobelets.<br>Recettes = 40 × 130 = 5 200 HTG<br>Coûts = 20 × 130 + 600 = 2 600 + 600 = 3 200 HTG<br>Bénéfice = 5 200 − 3 200 = <b>2 000 HTG</b><br>Plus de gobelets et plus de recettes, mais <b>moins de bénéfice</b> (2 000 au lieu de 2 400). Recettes ne veut pas dire bénéfice !</div>
<div class="try"><b>À toi</b><br>Lovely fabrique des bracelets. Matériel : 15 HTG par bracelet. Prix : 40 HTG. Frais d'étal : 250 HTG par semaine.<br>a) Combien de bracelets pour atteindre le seuil de rentabilité ?<br>b) Quel est son bénéfice si elle vend 30 bracelets dans la semaine ?
<details><summary>Réponse</summary>a) Chaque bracelet laisse 40 − 15 = 25 HTG ; 250 ÷ 25 = 10 bracelets. b) Recettes 40 × 30 = 1 200 ; coûts 15 × 30 + 250 = 450 + 250 = 700 ; bénéfice 1 200 − 700 = 500 HTG.</details></div>
<div class="tip"><b>Erreur fréquente :</b> oublier les coûts qu'on ne paie pas en espèces chaque jour (transport, recharge de téléphone pour les commandes, la glacière achetée). Compte tous les coûts, sinon tu croiras faire un bénéfice alors que ce n'est pas le cas.</div>`,
      quiz: [
        ["Le chiffre d'affaires, c'est…", ["prix × quantité vendue", "recettes − coûts", "seulement les coûts fixes", "l'argent emprunté"], 0, "C'est tout l'argent des ventes."],
        ["Ventes 8 000 HTG, coûts totaux 5 500 HTG. Bénéfice ?", ["13 500 HTG", "3 500 HTG", "2 500 HTG", "5 500 HTG"], 2, "8 000 − 5 500 = 2 500 HTG."],
        ["Lequel est un coût fixe pour une boulangerie ?", ["La farine de chaque pain", "Le loyer mensuel de la boutique", "Le sachet de chaque pain", "Le sucre"], 1, "Le loyer reste le même quel que soit le nombre de pains."],
        ["Prix 60 HTG, coût variable 35 HTG, coûts fixes 500 HTG. Seuil de rentabilité ?", ["20 unités", "14 unités", "25 unités", "9 unités"], 0, "60 − 35 = 25 par unité ; 500 ÷ 25 = 20 unités."],
        ["Si les coûts totaux dépassent les recettes, l'entreprise…", ["est au seuil de rentabilité", "fait une perte", "fait un bénéfice", "n'a pas de coûts"], 1, "Le bénéfice est négatif : c'est une perte."]
      ],
      explain: "Explique pourquoi une entreprise peut vendre plus et avoir plus de recettes, mais faire moins de bénéfice. Utilise des nombres."
    },
    {
      id: "b5",
      t: "Trouver une idée d'entreprise",
      s: "Résoudre un vrai problème, parler aux clients, tester avant de dépenser",
      goals: [
        "Je sais transformer un problème observé en idée d'entreprise.",
        "Je sais poser de bonnes questions aux clients sans les influencer.",
        "Je sais tester (valider) une idée à petit prix avant de dépenser beaucoup."
      ],
      body: `<p>Les bonnes entreprises <b>résolvent un vrai problème</b> pour de vraies personnes. Pars d'un problème, pas d'un produit que tu aimes.</p>
<h4>Étape 1 : Chercher des problèmes</h4>
<p>Écoute les plaintes : « Il n'y a jamais… », « Ça prend trop de temps de… », « J'aimerais que quelqu'un… ». Note 10 problèmes autour de toi : à l'école, dans ton quartier, dans ta famille.</p>
<h4>Étape 2 : Parler aux clients possibles</h4>
<p>Pose des questions sur leur vie, pas sur ton idée. Bonnes questions : « Comment fais-tu aujourd'hui ? », « Combien ça te coûte ? », « Quand est-ce arrivé la dernière fois ? ». Mauvaise question : « Achèterais-tu mon super produit ? » (les gens disent oui par politesse).</p>
<h4>Étape 3 : Valider avant de dépenser</h4>
<p><b>Valider</b>, c'est obtenir la preuve que les gens vont vraiment payer. La meilleure preuve est une <b>précommande</b> ou une première petite vente, pas un compliment. Teste petit, apprends, puis grandis.</p>
<div class="ex"><b>Exemple 1 : Écouter ses camarades</b><br>Daphnée remarque que ses camarades perdent souvent leurs stylos. Elle demande à 20 élèves comment ils transportent leurs affaires. 14 sur 20 disent que leurs crayons se perdent ou se cassent. 14 ÷ 20 = 0,7 = <b>70 %</b>. Elle montre une trousse modèle faite avec des chutes de tissu, au prix de 150 HTG. 8 élèves versent un acompte de 50 HTG chacun : 8 × 50 = 400 HTG reçus. C'est une vraie preuve, alors elle fabrique d'abord 8 trousses.</div>
<div class="ex"><b>Exemple 2 : Tester petit</b><br>Marc veut vendre du beurre d'arachide fait maison (manba). Acheter pots et ingrédients pour 50 pots coûte 50 × 75 = 3 750 HTG. Il en fait plutôt <b>10 pots</b> pour 10 × 75 = 750 HTG et les vend 150 HTG chacun. Il vend les 10 en deux jours : 10 × 150 = 1 500 HTG de recettes. Il sait maintenant que les gens achètent, et il leur demande quoi améliorer avant d'en faire plus. S'ils ne s'étaient pas vendus, il aurait perdu au plus 750 HTG, pas 3 750.</div>
<div class="try"><b>À toi</b><br>a) Tu interroges 30 personnes sur un service d'aide aux devoirs. 6 disent avoir le problème et être prêtes à payer. Quel pourcentage est-ce ?<br>b) Réécris cette mauvaise question en une bonne : « Tu ne trouves pas que mon idée de cours particuliers est géniale ? »
<details><summary>Réponse</summary>a) 6 ÷ 30 = 0,2 = 20 %. b) Par exemple : « Quelle matière est la plus difficile pour toi en ce moment, et que fais-tu quand tu bloques ? »</details></div>
<div class="tip"><b>Conseil :</b> Les amis et la famille sont gentils, donc leur « oui » est une preuve faible. Un inconnu qui paie, même un petit montant, est une preuve forte.</div>`,
      quiz: [
        ["Une bonne idée d'entreprise part en général…", ["d'un produit que tu trouves cool", "d'un vrai problème que les gens ont", "de la copie de la plus grande entreprise", "d'un gros prêt"], 1, "Résoudre un vrai problème donne aux gens une raison de payer."],
        ["Quelle question donne l'information la plus honnête ?", ["Achèterais-tu mon produit ?", "Tu n'adores pas cette idée ?", "Comment résous-tu ce problème aujourd'hui ?", "Mon prix n'est-il pas bas ?"], 2, "Elle porte sur un comportement réel, pas sur une opinion de ton idée."],
        ["Quelle est la preuve la plus forte qu'une idée marche ?", ["Les amis disent que c'est génial", "Beaucoup de j'aime sur une publication", "Les gens paient ou précommandent", "Tu l'aimes beaucoup"], 2, "L'argent versé est un vrai engagement."],
        ["12 personnes sur 40 disent qu'elles paieraient. Quel pourcentage ?", ["30 %", "12 %", "40 %", "25 %"], 0, "12 ÷ 40 = 0,3 = 30 %."],
        ["Pourquoi tester d'abord avec une petite quantité ?", ["Pour perdre plus d'argent", "Pour apprendre à petit prix et limiter les pertes", "Parce que les grandes quantités sont interdites", "Pour éviter de parler aux clients"], 1, "Si ça échoue, on perd peu ; si ça marche, on apprend quoi améliorer."]
      ],
      explain: "Décris un problème que tu vois dans ta communauté et explique comment tu testerais une idée d'entreprise pour le résoudre sans dépenser beaucoup."
    },
    {
      id: "b6",
      t: "Marketing et vente honnête",
      s: "Public cible, proposition de valeur, image de marque, confiance et vrais avis",
      goals: [
        "Je sais décrire un public cible et écrire une proposition de valeur.",
        "Je sais calculer le coût pour obtenir un client.",
        "Je sais expliquer pourquoi l'honnêteté construit une entreprise durable."
      ],
      body: `<p>Le <b>marketing</b>, c'est aider les bonnes personnes à découvrir que ton produit peut les aider. Ce n'est pas piéger les gens pour qu'ils achètent.</p>
<h4>Public cible</h4>
<p>Ton <b>public cible</b> est le groupe le plus susceptible d'avoir besoin de ton produit : âge, lieu, problème, budget. « Tout le monde » n'est pas un public cible.</p>
<h4>Proposition de valeur</h4>
<p>Une phrase qui dit pourquoi un client devrait te choisir. Un modèle utile : <b>Pour</b> [public] <b>qui</b> [problème], <b>notre</b> [produit] [principal avantage], <b>contrairement à</b> [l'alternative habituelle].</p>
<div class="ex"><b>Exemple 1 : Une proposition de valeur</b><br>« Pour les parents pressés de notre quartier qui n'ont pas le temps de préparer le petit-déjeuner, nos sachets petit-déjeuner offrent un repas sain, prêt à 6 h 30, pour 125 HTG, contrairement aux grignotages de rue pleins de sucre. »<br>Public : parents pressés du voisinage. Problème : manque de temps. Avantage : sain et prêt tôt. Alternative : grignotages sucrés.</div>
<h4>Image de marque et confiance</h4>
<p>Ta <b>marque</b>, c'est ton nom, ton logo, tes couleurs, et surtout ta <b>réputation</b> : ce que les gens disent de toi quand tu n'es pas là. La confiance se construit en tenant ses promesses : bonne quantité, à l'heure, propre, aimable, et en corrigeant ses erreurs.</p>
<h4>Vente honnête</h4>
<ul>
<li>Décris le produit avec vérité. N'affirme jamais ce qui est faux (« guérit toutes les maladies », « 100 % bio » si ce n'est pas vrai).</li>
<li><b>Les avis doivent être vrais.</b> Écrire de faux avis ou les payer est malhonnête et, dans beaucoup de pays, illégal. Demande à de vrais clients leur avis sincère et montre-le.</li>
<li>Affiche le prix complet. Les frais cachés détruisent la confiance.</li>
</ul>
<div class="ex"><b>Exemple 2 : La publicité vaut-elle le coup ?</b><br>Ti Jus imprime 200 prospectus à 5 HTG pièce : 200 × 5 = 1 000 HTG. Le mois suivant, 25 nouveaux clients disent être venus grâce au prospectus.<br><b>Coût par nouveau client</b> = 1 000 ÷ 25 = <b>40 HTG</b>. Chaque nouveau client rapporte environ 30 HTG de bénéfice par gobelet et revient plusieurs fois : les prospectus valaient le coup. Demande toujours aux nouveaux clients : « Comment nous avez-vous connus ? »</div>
<div class="try"><b>À toi</b><br>a) Une campagne d'affiches coûte 600 HTG et amène 12 nouveaux clients. Quel est le coût par client ?<br>b) Réécris honnêtement cette phrase malhonnête : « Meilleur jus d'Haïti, tout le monde est d'accord ! »
<details><summary>Réponse</summary>a) 600 ÷ 12 = 50 HTG par client. b) Par exemple : « Jus frais préparé chaque matin avec des fruits locaux. Nos clients disent que c'est leur préféré de la rue. » (seulement si des clients l'ont vraiment dit).</details></div>
<div class="tip"><b>Conseil :</b> Un client content en parle à quelques personnes ; un client mécontent en parle à beaucoup. Règle les plaintes vite et poliment : c'est le marketing le moins cher qui existe.</div>`,
      quiz: [
        ["Quel est le meilleur public cible pour une vente de collations scolaires ?", ["Tout le monde", "Les élèves et parents des écoles voisines", "Les touristes à l'étranger", "Les grandes entreprises"], 1, "Un public cible est précis."],
        ["Une proposition de valeur dit…", ["le prix des concurrents", "pourquoi un client devrait te choisir", "combien d'impôts tu paies", "ta recette secrète"], 1, "Elle donne le principal avantage pour un public précis."],
        ["Tu dépenses 900 HTG en publicité et obtiens 30 nouveaux clients. Coût par client ?", ["30 HTG", "27 HTG", "300 HTG", "90 HTG"], 0, "900 ÷ 30 = 30 HTG."],
        ["Un ami propose d'écrire 10 faux avis 5 étoiles. Que fais-tu ?", ["Les écrire, tout le monde le fait", "Refuser ; demander de vrais avis aux clients", "En écrire seulement 5", "Payer des inconnus pour les écrire"], 1, "Les faux avis sont malhonnêtes et souvent illégaux ; ils détruisent la confiance."],
        ["Une marque, c'est surtout…", ["seulement le logo", "la couleur de la boutique", "ta réputation : ce que les gens pensent et disent de toi", "le prix"], 2, "Logo et couleurs aident, mais la réputation est le cœur de la marque."]
      ],
      explain: "Explique pourquoi un marketing honnête est meilleur à long terme pour une entreprise que des affirmations exagérées ou de faux avis."
    },
    {
      id: "b7",
      t: "Tenue de comptes simple",
      s: "Le livre de caisse, recettes et dépenses, reçus, argent de l'entreprise séparé",
      goals: [
        "Je sais noter recettes et dépenses dans un livre de caisse et calculer le solde.",
        "Je sais expliquer pourquoi l'argent de l'entreprise doit être séparé de l'argent personnel.",
        "Je sais comparer l'argent compté avec le livre."
      ],
      body: `<p><b>Tenir les comptes</b>, c'est noter chaque mouvement d'argent de l'entreprise, le jour même. Sans registre, tu ne peux pas savoir si tu fais un bénéfice, ni retrouver les erreurs ou l'argent manquant.</p>
<h4>Le livre de caisse</h4>
<p>Un livre de caisse est un tableau avec : date, description, entrée, sortie et <b>solde</b> (l'argent qui devrait être dans la caisse). On commence par le <b>solde d'ouverture</b>. À chaque ligne : nouveau solde = solde précédent + entrée − sortie.</p>
<div class="ex"><b>Exemple 1 : Livre de caisse de Ti Jus</b>
<table>
<tr><th>Date</th><th>Description</th><th>Entrée</th><th>Sortie</th><th>Solde</th></tr>
<tr><td>1<sup>er</sup> déc.</td><td>Solde d'ouverture</td><td></td><td></td><td>1 000</td></tr>
<tr><td>1<sup>er</sup> déc.</td><td>Vente de 12 gobelets</td><td>600</td><td></td><td>1 600</td></tr>
<tr><td>1<sup>er</sup> déc.</td><td>Achat de fruits (reçu 1)</td><td></td><td>250</td><td>1 350</td></tr>
<tr><td>2 déc.</td><td>Achat de gobelets (reçu 2)</td><td></td><td>100</td><td>1 250</td></tr>
<tr><td>2 déc.</td><td>Vente de 15 gobelets</td><td>750</td><td></td><td>2 000</td></tr>
</table>
Total des entrées : 600 + 750 = 1 350 HTG. Total des sorties : 250 + 100 = 350 HTG.<br>Vérification : 1 000 + 1 350 − 350 = <b>2 000 HTG</b>, comme le dernier solde. Bénéfice des deux jours : 1 350 − 350 = 1 000 HTG.</div>
<h4>Les reçus</h4>
<p>Garde un <b>reçu</b> (ou écris une note avec date, article, montant et vendeur) pour chaque dépense, et numérote-les. Les reçus prouvent ce que tu as dépensé et aident à trouver les erreurs.</p>
<h4>Séparer l'argent de l'entreprise</h4>
<p>La caisse de l'entreprise n'est pas ta poche. Si tu prends de l'argent pour toi, note-le comme <b>prélèvement du propriétaire</b>, pas comme une dépense de l'entreprise. Mélanger l'argent est la raison la plus courante pour laquelle les petites entreprises ne savent pas si elles gagnent de l'argent.</p>
<div class="ex"><b>Exemple 2 : L'argent compté ne correspond pas</b><br>Le soir du 2 déc., le livre indique 2 000 HTG, mais la caisse contient 1 700 HTG. Écart : 2 000 − 1 700 = <b>300 HTG</b> manquants. Lovely se rappelle qu'elle a pris 300 HTG pour une carte de téléphone personnelle sans le noter. Elle ajoute la ligne « Prélèvement du propriétaire 300 HTG » (sortie). Nouveau solde 1 700 = argent compté. Problème réglé, parce qu'elle comptait chaque jour.</div>
<div class="try"><b>À toi</b><br>Solde d'ouverture 500 HTG. Ensuite : ventes +800, fournitures −350, transport −50, ventes +400.<br>a) Quel est le solde de clôture ?<br>b) Quels sont le total des recettes, le total des dépenses et le bénéfice ?
<details><summary>Réponse</summary>a) 500 + 800 − 350 − 50 + 400 = 1 300 HTG. b) Recettes 800 + 400 = 1 200 HTG ; dépenses 350 + 50 = 400 HTG ; bénéfice 1 200 − 400 = 800 HTG.</details></div>
<div class="tip"><b>Conseil :</b> Compte l'argent et compare-le avec le livre <b>chaque jour</b>. Un petit écart trouvé aujourd'hui s'explique facilement ; un mois d'écarts est impossible à corriger.</div>`,
      quiz: [
        ["Solde d'ouverture 300, entrées 450, sorties 200. Solde de clôture ?", ["950 HTG", "550 HTG", "50 HTG", "650 HTG"], 1, "300 + 450 − 200 = 550 HTG."],
        ["Tu prends 100 HTG à l'entreprise pour un goûter personnel. Comment le noter ?", ["Comme une vente", "Tu ne le notes pas", "Comme un prélèvement du propriétaire", "Comme un achat de fournitures"], 2, "C'est de l'argent qui sort pour le propriétaire, pas un coût de l'entreprise."],
        ["Pourquoi garder les reçus ?", ["Ils prouvent les dépenses et aident à trouver les erreurs", "Ils sont jolis", "La loi les interdit", "Pour augmenter les ventes"], 0, "Les reçus sont la preuve de chaque dépense."],
        ["Le livre indique 1 500 HTG ; la caisse contient 1 450 HTG. Que fais-tu ?", ["Tu l'ignores", "Tu changes le livre à 1 450", "Tu cherches les 50 HTG manquants et notes ce qui s'est passé", "Tu ajoutes 50 HTG de ton argent en secret"], 2, "Trouve et note la raison ; ne cache jamais un écart."],
        ["Quand faut-il noter une opération dans le livre de caisse ?", ["À la fin de l'année", "Seulement pour les gros montants", "Le jour même", "Seulement quand on s'en souvient"], 2, "Chaque mouvement se note le jour même."]
      ],
      explain: "Explique comment fonctionne un livre de caisse et pourquoi mélanger argent personnel et argent de l'entreprise empêche de connaître son bénéfice."
    },
    {
      id: "b8",
      t: "Être un entrepreneur responsable",
      s: "Éthique, travail d'équipe, service client, solidarité et bases légales",
      goals: [
        "Je sais expliquer ce qui rend une entreprise éthique et digne de confiance.",
        "Je sais partager un bénéfice de façon juste selon un accord.",
        "Je sais que les impôts et l'enregistrement existent et que les règles varient selon les pays."
      ],
      body: `<p>Un bon entrepreneur ne fait pas que gagner de l'argent : il le gagne en respectant les clients, l'équipe, la communauté et la loi.</p>
<h4>Éthique</h4>
<ul>
<li>Sois honnête sur les produits, les prix et les quantités.</li>
<li>Paie les fournisseurs et les aides ce que tu as promis, à temps.</li>
<li>Ne nuis ni aux personnes ni à l'environnement (nourriture saine, pas de produits dangereux, nettoie autour de ton étal).</li>
</ul>
<h4>Travail d'équipe</h4>
<p>Travailler avec d'autres multiplie ce qu'on peut faire. Mettez-vous d'accord <b>par écrit, avant de commencer</b> : qui fait quoi, qui gère l'argent et comment le bénéfice est partagé. La plupart des disputes d'équipe portent sur l'argent dont on n'a jamais parlé.</p>
<div class="ex"><b>Exemple 1 : Partager le bénéfice équitablement</b><br>Trois amis tiennent un lavage d'autos. Bénéfice du mois : 6 000 HTG.<br>Option A, parts égales (comme convenu) : 6 000 ÷ 3 = 2 000 HTG chacun.<br>Option B, selon les heures travaillées : Ana 10 h, Ben 20 h, Céline 30 h, total 60 h. 6 000 ÷ 60 = 100 HTG l'heure. Ana 1 000, Ben 2 000, Céline 3 000. Total 6 000. Les deux façons peuvent être justes, si tout le monde était d'accord à l'avance.</div>
<h4>Service client</h4>
<p>Salue, écoute, tiens tes promesses, et quand quelque chose ne va pas : excuse-toi, répare, apprends. Un client dont le problème a été bien réglé devient souvent ton client le plus fidèle.</p>
<h4>Rendre à la communauté</h4>
<p>Beaucoup d'entrepreneurs donnent une partie de leur bénéfice ou de leur temps à la communauté : fournitures scolaires, journée de nettoyage, formation d'un plus jeune.</p>
<div class="ex"><b>Exemple 2 : Une règle de don</b><br>Le lavage d'autos décide de donner 5 % du bénéfice de chaque mois pour acheter des livres à des enfants plus jeunes. Avec 6 000 HTG de bénéfice : 0,05 × 6 000 = <b>300 HTG</b>. Sur une année au même bénéfice : 300 × 12 = 3 600 HTG.</div>
<h4>Bases légales</h4>
<p>Quand une entreprise grandit, la loi exige en général qu'elle soit <b>enregistrée</b> auprès de l'État et qu'elle <b>paie des impôts</b> sur ses revenus ou ses ventes. Les impôts financent les services publics comme les routes et les écoles. Les règles (quand s'enregistrer, combien d'impôt, quelles licences) <b>varient d'un pays à l'autre</b> et changent avec le temps. Les jeunes ont en général besoin d'un parent ou d'un tuteur pour signer un contrat ou ouvrir un compte. Demande toujours à un adulte de confiance, et plus tard à un comptable ou au bureau des impôts, ce qui s'applique à toi.</p>
<div class="try"><b>À toi</b><br>Une équipe fait 4 500 HTG de bénéfice. Elle a convenu de partager selon les heures : Rose 5 h, Jean 10 h, Marie 15 h.<br>a) Combien reçoit chacun ?<br>b) S'ils donnent d'abord 10 % du bénéfice à un projet communautaire, combien donnent-ils ?
<details><summary>Réponse</summary>a) Total 30 h ; 4 500 ÷ 30 = 150 HTG l'heure. Rose 750, Jean 1 500, Marie 2 250 HTG. b) 0,10 × 4 500 = 450 HTG.</details></div>
<div class="tip"><b>Conseil :</b> Une réputation se construit en des années et se perd en un jour de malhonnêteté. Quand tu doutes, demande-toi : « Serais-je à l'aise si mes clients et ma famille voyaient cela ? »</div>`,
      quiz: [
        ["Un bénéfice de 9 000 HTG partagé également entre 3 associés donne à chacun…", ["3 000 HTG", "4 500 HTG", "2 700 HTG", "9 000 HTG"], 0, "9 000 ÷ 3 = 3 000 HTG."],
        ["Quand une équipe doit-elle décider du partage du bénéfice ?", ["Après la première dispute", "Avant de commencer, par écrit", "Jamais", "Quand l'entreprise ferme"], 1, "S'entendre tôt évite les conflits."],
        ["Un client se plaint que le jus était tiède. Meilleure réponse ?", ["Discuter", "L'ignorer", "S'excuser, le remplacer et mieux remplir la glacière", "Dire que c'est sa faute"], 2, "S'excuser, réparer, apprendre."],
        ["Qu'est-ce qui est vrai sur les impôts et l'enregistrement ?", ["Les règles sont les mêmes partout", "Les petites entreprises ne paient jamais d'impôts", "Les règles varient selon les pays ; demande à un adulte de confiance ou au bureau des impôts", "Seules les grandes entreprises ont des règles"], 2, "Les règles varient : il faut un bon conseil."],
        ["Donner 5 % d'un bénéfice de 8 000 HTG, c'est donner…", ["40 HTG", "400 HTG", "800 HTG", "5 HTG"], 1, "0,05 × 8 000 = 400 HTG."]
      ],
      explain: "Décris trois choses que fait un jeune entrepreneur responsable au-delà du bénéfice, et pourquoi chacune compte."
    }
  ]
};
