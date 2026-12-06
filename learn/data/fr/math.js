DATA.math = {
  units: [
    {
      id: "m1",
      t: "Proportionnalité directe et inverse",
      s: "Quand une grandeur change, comment change l'autre ?",
      goals: [
        "Je sais dire si deux grandeurs sont directement ou inversement proportionnelles.",
        "Je sais résoudre un problème de proportionnalité avec la règle de trois (retour à l'unité) et un modèle en barres.",
        "Je sais écrire et utiliser y = kx et xy = k."
      ],
      body: `<p><b>Proportionnalité directe :</b> quand une grandeur double, l'autre double aussi. Si 1 cahier coûte 30 gourdes, 2 cahiers coûtent 60, 3 cahiers coûtent 90. Le quotient y ÷ x reste le même. On écrit <b>y = kx</b>, où k est le coefficient de proportionnalité.</p>
<p><b>Proportionnalité inverse :</b> quand une grandeur double, l'autre est divisée par deux. Plus il y a d'ouvriers, moins il faut de jours pour finir un travail. Le produit x × y reste le même. On écrit <b>xy = k</b>, ou y = k ÷ x.</p>
<h4>Du concret au dessin : le modèle en barres</h4>
<p>5 cahiers coûtent 150 gourdes. On dessine 5 cases égales, une par cahier :</p>
<div class="bar"><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span></div>
<p>5 parts = 150 G, donc 1 part = 150 ÷ 5 = 30 G. Pour 8 cahiers, il faut 8 parts :</p>
<div class="bar"><span style="flex:5">5 parts = 150 G</span><span style="flex:3" class="b2">3 parts de plus = ?</span></div>
<div class="ex"><b>Exemple 1 (directe, retour à l'unité).</b> 5 cahiers coûtent 150 G. Combien coûtent 8 cahiers ?<br>1 cahier : 150 ÷ 5 = 30 G.<br>8 cahiers : 8 × 30 = <b>240 G</b>.</div>
<div class="ex"><b>Exemple 2 (directe, formule).</b> y est directement proportionnel à x, et y = 12 quand x = 3. Trouve y quand x = 7.<br>y = kx → 12 = k × 3 → k = 4.<br>Donc y = 4x. Pour x = 7 : y = 4 × 7 = <b>28</b>.</div>
<div class="ex"><b>Exemple 3 (inverse).</b> 6 ouvriers construisent un mur en 10 jours. Combien de jours faut-il à 4 ouvriers travaillant au même rythme ?<br>Travail total = 6 × 10 = 60 jours-ouvriers (ce nombre ne change pas).<br>4 ouvriers : 60 ÷ 4 = <b>15 jours</b>. Moins d'ouvriers → plus de jours, c'est logique.</div>
<div class="ex"><b>Exemple 4 (inverse, formule).</b> y est inversement proportionnel à x, et y = 8 quand x = 3. Trouve y quand x = 6.<br>xy = k → k = 3 × 8 = 24.<br>Pour x = 6 : y = 24 ÷ 6 = <b>4</b>.</div>
<div class="try"><b>À toi.</b><br>(a) 3 kg de riz coûtent 225 G. 1 kg coûte 225 ÷ 3 = ___ G, donc 7 kg coûtent 7 × ___ = ___ G.<br>(b) Une voiture roulant à 60 km/h met 4 heures pour un trajet. La distance est 60 × 4 = ___ km. À 80 km/h, elle met ___ ÷ 80 = ___ heures.
<details><summary>Réponse</summary>(a) 75 G le kilo ; 7 × 75 = 525 G.<br>(b) 240 km ; 240 ÷ 80 = 3 heures (proportionnalité inverse : plus vite → moins de temps).</details></div>
<div class="tip"><b>Erreur fréquente :</b> utiliser la méthode directe dans un problème inverse. Avant de calculer, demande-toi : « Si une grandeur augmente, l'autre augmente-t-elle ou diminue-t-elle ? » Les deux augmentent : c'est direct (on divise puis on multiplie). L'une augmente, l'autre diminue : c'est inverse (on multiplie pour trouver le total fixe, puis on divise).</div>`,
      quiz: [
        ["4 m de tissu coûtent 200 G. Combien coûtent 10 m ?", ["400 G", "500 G", "800 G", "2 000 G"], 1, "1 m coûte 200 ÷ 4 = 50 G, donc 10 m coûtent 10 × 50 = 500 G."],
        ["8 robinets remplissent un réservoir en 6 heures. Combien de temps faut-il à 12 robinets ?", ["9 heures", "3 heures", "4 heures", "8 heures"], 2, "Proportionnalité inverse : 8 × 6 = 48 ; 48 ÷ 12 = 4 heures. Plus de robinets, moins de temps."],
        ["Quelle égalité traduit une proportionnalité directe entre x et y ?", ["y = x + 5", "xy = 5", "y = 5x", "y = 5 ÷ x"], 2, "La proportionnalité directe s'écrit y = kx. Ici k = 5. xy = 5 et y = 5 ÷ x sont des proportionnalités inverses."],
        ["y est inversement proportionnel à x, et y = 6 quand x = 4. Trouve y quand x = 8.", ["12", "10", "2", "3"], 3, "k = xy = 4 × 6 = 24. Pour x = 8, y = 24 ÷ 8 = 3. x a doublé, donc y est divisé par deux."],
        ["y est directement proportionnel à x, et y = 15 quand x = 5. Trouve y quand x = 9.", ["27", "19", "45", "1,8"], 0, "k = 15 ÷ 5 = 3, donc y = 3x = 3 × 9 = 27."]
      ],
      explain: "Explique avec tes mots, et avec un exemple de la vie de tous les jours, la différence entre proportionnalité directe et inverse. Comment reconnais-tu le type d'un problème ?"
    },
    {
      id: "m2",
      t: "Développement et factorisation",
      s: "Ouvrir et fermer les parenthèses en algèbre",
      goals: [
        "Je sais développer des produits comme (x + 3)(x + 5), (a + b)², (a − b)² et (a + b)(a − b).",
        "Je sais factoriser a² − b² et des trinômes simples x² + bx + c.",
        "Je sais utiliser les identités remarquables pour calculer vite."
      ],
      body: `<p><b>Développer</b>, c'est supprimer les parenthèses en multipliant. <b>Factoriser</b>, c'est l'inverse : écrire une expression sous forme d'un produit de facteurs.</p>
<h4>Du concret au dessin : un calcul d'aire</h4>
<p>Un carré de côté (a + b) se découpe en 4 morceaux :</p>
<table><tr><th></th><th>a</th><th>b</th></tr><tr><th>a</th><td>a²</td><td>ab</td></tr><tr><th>b</th><td>ab</td><td>b²</td></tr></table>
<p>En additionnant les morceaux, on obtient la première identité. Les trois <b>identités remarquables</b> sont :</p>
<ul><li>(a + b)² = a² + 2ab + b²</li><li>(a − b)² = a² − 2ab + b²</li><li>(a + b)(a − b) = a² − b² (différence de deux carrés)</li></ul>
<div class="ex"><b>Exemple 1 (développer).</b> Développe (x + 3)(x + 5).<br>On multiplie chaque terme de la première parenthèse par chaque terme de la seconde :<br>x × x + x × 5 + 3 × x + 3 × 5 = x² + 5x + 3x + 15 = <b>x² + 8x + 15</b>.</div>
<div class="ex"><b>Exemple 2 (identité remarquable).</b> Développe (2x − 1)².<br>On applique (a − b)² = a² − 2ab + b² avec a = 2x et b = 1 :<br>(2x)² − 2(2x)(1) + 1² = <b>4x² − 4x + 1</b>.</div>
<div class="ex"><b>Exemple 3 (calcul rapide).</b> Calcule 99² sans calculatrice.<br>99² = (100 − 1)² = 10 000 − 200 + 1 = <b>9 801</b>.</div>
<div class="ex"><b>Exemple 4 (factoriser x² + bx + c).</b> Factorise x² − x − 6.<br>On cherche deux nombres dont le produit est −6 et la somme −1 : ce sont −3 et +2.<br>x² − x − 6 = <b>(x − 3)(x + 2)</b>. Vérification : x² + 2x − 3x − 6 = x² − x − 6 ✓.</div>
<div class="ex"><b>Exemple 5 (différence de deux carrés).</b> Factorise x² − 25.<br>x² − 25 = x² − 5² = <b>(x + 5)(x − 5)</b>.</div>
<div class="try"><b>À toi.</b><br>(a) Développe (x + 4)² = x² + 2(x)(___) + ___ = ___.<br>(b) Factorise x² + 5x + 6 : deux nombres de produit 6 et de somme 5 sont ___ et ___, donc x² + 5x + 6 = (x + ___)(x + ___).
<details><summary>Réponse</summary>(a) x² + 8x + 16.<br>(b) 2 et 3, donc (x + 2)(x + 3).</details></div>
<div class="tip"><b>Erreur fréquente :</b> écrire (a + b)² = a² + b². On oublie les deux morceaux du milieu, ab + ab. Vérifie avec des nombres : (2 + 3)² = 25, mais 2² + 3² = 13.</div>`,
      quiz: [
        ["Développe (x + 2)(x + 6).", ["x² + 12", "x² + 8x + 12", "x² + 8x + 8", "x² + 12x + 8"], 1, "x² + 6x + 2x + 12 = x² + 8x + 12."],
        ["Développe (x − 5)².", ["x² − 25", "x² + 25", "x² − 10x − 25", "x² − 10x + 25"], 3, "(a − b)² = a² − 2ab + b² : x² − 10x + 25. Le dernier terme est (−5)² = +25."],
        ["Factorise x² − 9.", ["(x + 3)(x − 3)", "(x − 3)²", "(x + 9)(x − 1)", "x(x − 9)"], 0, "x² − 9 = x² − 3², une différence de deux carrés : (x + 3)(x − 3)."],
        ["Factorise x² + x − 12.", ["(x − 4)(x + 3)", "(x + 6)(x − 2)", "(x + 4)(x − 3)", "(x + 12)(x − 1)"], 2, "Il faut un produit −12 et une somme +1 : +4 et −3. (x + 4)(x − 3) = x² − 3x + 4x − 12 = x² + x − 12."],
        ["Utilise a² − b² = (a + b)(a − b) pour calculer 101² − 99².", ["2", "200", "4", "400"], 3, "(101 + 99)(101 − 99) = 200 × 2 = 400."]
      ],
      explain: "Dessine le carré découpé pour (x + 3)² et sers-t'en pour expliquer pourquoi le résultat est x² + 6x + 9 et non x² + 9."
    },
    {
      id: "m3",
      t: "Fractions algébriques et transformation de formules",
      s: "Simplifier, additionner et isoler une lettre",
      goals: [
        "Je sais simplifier une fraction algébrique en éliminant les facteurs communs.",
        "Je sais additionner, soustraire, multiplier et diviser des fractions algébriques simples.",
        "Je sais isoler une lettre dans une formule."
      ],
      body: `<p>Une <b>fraction algébrique</b> contient des lettres, comme x/3 ou (x + 2)/(x − 1). Elle suit les mêmes règles que les fractions de nombres. Pour simplifier, on factorise d'abord, puis on élimine les <b>facteurs communs</b>.</p>
<p>Pour <b>isoler une lettre</b> dans une formule, on fait la même opération des deux côtés, étape par étape, jusqu'à ce que la lettre soit seule. On « défait » ce qui a été fait à cette lettre, dans l'ordre inverse.</p>
<div class="ex"><b>Exemple 1 (simplifier).</b> Simplifie (x² − 9)/(x² + 3x).<br>On factorise en haut et en bas : (x + 3)(x − 3) / [x(x + 3)].<br>On élimine le facteur commun (x + 3) : <b>(x − 3)/x</b>.</div>
<div class="ex"><b>Exemple 2 (additionner).</b> Simplifie x/2 + (x + 1)/3.<br>Dénominateur commun 6 : 3x/6 + 2(x + 1)/6 = (3x + 2x + 2)/6 = <b>(5x + 2)/6</b>.</div>
<div class="ex"><b>Exemple 3 (multiplier).</b> Simplifie (2a/b) × (b²/(4a)).<br>On multiplie : 2ab²/(4ab). On simplifie par 2, a et b : <b>b/2</b>.</div>
<div class="ex"><b>Exemple 4 (isoler une lettre).</b> Isole t dans v = u + at.<br>On soustrait u : v − u = at.<br>On divise par a : <b>t = (v − u)/a</b>.</div>
<div class="ex"><b>Exemple 5 (température).</b> F = 9C/5 + 32. Isole C.<br>On soustrait 32 : F − 32 = 9C/5.<br>On multiplie par 5 : 5(F − 32) = 9C.<br>On divise par 9 : <b>C = 5(F − 32)/9</b>. Vérification : F = 212 donne C = 5 × 180 ÷ 9 = 100 ✓.</div>
<div class="try"><b>À toi.</b><br>(a) Isole h dans A = ½bh. On multiplie les deux membres par 2 : 2A = ___. On divise par b : h = ___.<br>(b) Simplifie (4x + 8)/(x + 2). On factorise le numérateur : 4(___). On simplifie : ___.
<details><summary>Réponse</summary>(a) 2A = bh, donc h = 2A/b.<br>(b) 4(x + 2)/(x + 2) = 4.</details></div>
<div class="tip"><b>Erreur fréquente :</b> simplifier des termes au lieu de facteurs. (x + 3)/3 n'est PAS égal à x : le 3 du haut est additionné, pas multiplié. Essaie avec x = 6 : (6 + 3)/3 = 3, et non 6. On ne simplifie que ce qui multiplie tout le numérateur et tout le dénominateur.</div>`,
      quiz: [
        ["Simplifie 12x³/(4x).", ["3x²", "8x²", "3x³", "3x"], 0, "12 ÷ 4 = 3 et x³ ÷ x = x², donc 3x²."],
        ["Simplifie a/2 + a/5.", ["2a/7", "a/7", "7a/10", "a²/10"], 2, "Dénominateur commun 10 : 5a/10 + 2a/10 = 7a/10."],
        ["Isole x dans y = 3x − 6.", ["x = (y − 6)/3", "x = (y + 6)/3", "x = 3y + 6", "x = y/3 − 6"], 1, "On ajoute 6 : y + 6 = 3x. On divise par 3 : x = (y + 6)/3."],
        ["Simplifie (x² − 16)/(x − 4).", ["x − 4", "x − 16", "x + 16", "x + 4"], 3, "x² − 16 = (x + 4)(x − 4). On simplifie par (x − 4) et il reste x + 4."],
        ["Le périmètre d'un rectangle est P = 2(L + l). Isole l.", ["l = P − 2L", "l = P/2 − L", "l = (P − L)/2", "l = 2P − L"], 1, "On divise par 2 : P/2 = L + l. On soustrait L : l = P/2 − L."]
      ],
      explain: "Explique pourquoi on peut simplifier (x + 2) dans 4(x + 2)/(x + 2), mais pas le 2 dans (x + 2)/2."
    },
    {
      id: "m4",
      t: "Systèmes de deux équations du premier degré",
      s: "Deux équations, deux inconnues, une solution",
      goals: [
        "Je sais résoudre un système par combinaison (élimination) et par substitution.",
        "Je sais traduire un problème en deux équations, à l'aide d'un modèle en barres.",
        "Je sais vérifier ma solution dans les deux équations."
      ],
      body: `<p>Deux équations à deux inconnues (x et y) forment un <b>système</b> quand les mêmes valeurs de x et y doivent les vérifier toutes les deux. Sur un graphique, la solution est le point où les deux droites se coupent.</p>
<p><b>Combinaison (élimination) :</b> on additionne ou on soustrait les équations pour faire disparaître une lettre. <b>Substitution :</b> on isole une lettre dans une équation, puis on la remplace dans l'autre.</p>
<h4>Du concret au dessin : le modèle en barres</h4>
<p>La somme de deux nombres est 50. L'un dépasse l'autre de 12. On les dessine :</p>
<div class="bar"><span style="flex:19">petit</span></div>
<div class="bar"><span style="flex:19">petit</span><span style="flex:12" class="b2">12</span></div>
<p>Les deux barres ensemble = 50. On enlève le 12 : 2 parts égales = 38, donc 1 part = 19. Les nombres sont <b>19 et 31</b>. En algèbre : x + y = 50 et y − x = 12.</p>
<div class="ex"><b>Exemple 1 (combinaison).</b> Résous x + y = 10 et x − y = 4.<br>On additionne les équations : 2x = 14, donc x = 7.<br>On remplace dans la première : 7 + y = 10, donc y = 3.<br><b>x = 7, y = 3.</b> Vérification : 7 − 3 = 4 ✓.</div>
<div class="ex"><b>Exemple 2 (substitution).</b> Résous y = 2x + 1 et 3x + y = 16.<br>On remplace y dans la seconde : 3x + (2x + 1) = 16 → 5x + 1 = 16 → 5x = 15 → x = 3.<br>Puis y = 2(3) + 1 = 7. <b>x = 3, y = 7.</b> Vérification : 9 + 7 = 16 ✓.</div>
<div class="ex"><b>Exemple 3 (multiplier d'abord).</b> Résous 2x + 3y = 13 et x + 2y = 8.<br>On multiplie la seconde par 2 : 2x + 4y = 16.<br>On soustrait la première : (2x + 4y) − (2x + 3y) = 16 − 13, donc y = 3.<br>Puis x + 6 = 8, donc x = 2. <b>x = 2, y = 3.</b> Vérification : 4 + 9 = 13 ✓.</div>
<div class="ex"><b>Exemple 4 (problème).</b> Un livre coûte 40 G de plus qu'un stylo. 3 stylos et 2 livres coûtent 230 G. Trouve chaque prix.<br>Modèle en barres : chaque stylo vaut 1 part ; chaque livre vaut 1 part + 40.</div>
<div class="bar"><span style="flex:3">stylo</span><span style="flex:3">stylo</span><span style="flex:3">stylo</span><span style="flex:3">stylo</span><span style="flex:4" class="b2">40</span><span style="flex:3">stylo</span><span style="flex:4" class="b2">40</span></div>
<p>Total 230 G. On enlève 2 × 40 = 80 : 5 parts = 150 G, donc 1 part = 30 G. Un stylo coûte <b>30 G</b> et un livre <b>70 G</b>. Vérification : 3 × 30 + 2 × 70 = 90 + 140 = 230 ✓.</p>
<div class="try"><b>À toi.</b><br>(a) Résous x + y = 9 et 2x − y = 6. On additionne : 3x = ___, donc x = ___ et y = ___.<br>(b) Un billet adulte coûte 100 G et un billet enfant 50 G. 8 billets coûtent 600 G. Soit a le nombre d'adultes et e le nombre d'enfants : a + e = 8 et 100a + 50e = 600. Trouve a et e.
<details><summary>Réponse</summary>(a) 3x = 15, x = 5, y = 4.<br>(b) On divise la seconde équation par 50 : 2a + e = 12. On soustrait a + e = 8 : a = 4, donc e = 4. Vérification : 400 + 200 = 600 ✓.</details></div>
<div class="tip"><b>Erreur fréquente :</b> les erreurs de signe quand on soustrait deux équations. Soustrais chaque terme, y compris le second membre : (2x + 4y) − (2x + 3y) = y, et 16 − 13 = 3. Vérifie toujours ta réponse dans LES DEUX équations de départ.</div>`,
      quiz: [
        ["Résous x + y = 12 et x − y = 2.", ["x = 5, y = 7", "x = 7, y = 5", "x = 6, y = 6", "x = 10, y = 2"], 1, "On additionne : 2x = 14, x = 7. Puis y = 12 − 7 = 5. Vérification : 7 − 5 = 2 ✓."],
        ["Résous y = x + 3 et 2x + y = 18.", ["x = 5, y = 8", "x = 8, y = 5", "x = 6, y = 9", "x = 3, y = 6"], 0, "Substitution : 2x + x + 3 = 18, donc 3x = 15, x = 5, y = 8."],
        ["La somme de deux nombres est 40 et leur différence est 8. Quel est le plus grand ?", ["16", "20", "24", "32"], 2, "Modèle en barres : 2 petites parts + 8 = 40, donc une petite part = 16 et le plus grand = 16 + 8 = 24."],
        ["Résous 3x + 2y = 16 et x + 2y = 8.", ["x = 2, y = 4", "x = 3, y = 3,5", "x = 4, y = 4", "x = 4, y = 2"], 3, "On soustrait : 2x = 8, x = 4. Puis 4 + 2y = 8, y = 2. Vérification : 12 + 4 = 16 ✓."],
        ["2 mangues et 1 ananas coûtent 110 G. 1 mangue et 1 ananas coûtent 80 G. Combien coûte un ananas ?", ["30 G", "40 G", "50 G", "55 G"], 2, "On soustrait : 1 mangue = 110 − 80 = 30 G. Donc l'ananas = 80 − 30 = 50 G."]
      ],
      explain: "Explique comment un modèle en barres et un système d'équations décrivent le même problème. Quand choisis-tu la combinaison, et quand la substitution ?"
    },
    {
      id: "m5",
      t: "Fonctions affines et graphiques",
      s: "Pente, ordonnée à l'origine et équation y = mx + c",
      goals: [
        "Je sais calculer la pente (coefficient directeur) d'une droite à partir de deux points.",
        "Je sais lire m et c dans y = mx + c et tracer la droite.",
        "Je sais utiliser un graphique affine pour résoudre un problème concret."
      ],
      body: `<p>Une <b>fonction affine</b> est représentée par une droite. Son équation est <b>y = mx + c</b> :</p>
<ul><li><b>m</b> est la <b>pente</b> (ou coefficient directeur) : pente = variation de y ÷ variation de x = (y₂ − y₁)/(x₂ − x₁).</li><li><b>c</b> est l'<b>ordonnée à l'origine</b> : l'endroit où la droite coupe l'axe des y (quand x = 0).</li></ul>
<p>Pente positive : la droite monte de gauche à droite. Pente négative : elle descend. Pente 0 : droite horizontale.</p>
<h4>Du concret au dessin : l'escalier</h4>
<p>Marche le long de la droite : pour 1 pas vers la droite, combien de pas vers le haut ? Si tu avances de 3 et montes de 6, la pente est 6 ÷ 3 = 2.</p>
<div class="ex"><b>Exemple 1 (pente et équation).</b> Une droite passe par (1 ; 3) et (4 ; 9). Trouve son équation.<br>Pente m = (9 − 3)/(4 − 1) = 6/3 = 2.<br>y = 2x + c. Avec (1 ; 3) : 3 = 2 + c, donc c = 1.<br>Équation : <b>y = 2x + 1</b>.</div>
<div class="ex"><b>Exemple 2 (tracer une droite).</b> Trace y = −3x + 5.<br>m = −3 (elle descend), c = 5. Tableau de valeurs :<table><tr><th>x</th><td>0</td><td>1</td><td>2</td></tr><tr><th>y</th><td>5</td><td>2</td><td>−1</td></tr></table>Place (0 ; 5), (1 ; 2), (2 ; −1) et relie-les à la règle.</div>
<div class="ex"><b>Exemple 3 (vie courante).</b> Un taxi prend 50 G au départ plus 25 G par km. Prix P = 25d + 50.<br>Pente 25 = prix par km ; ordonnée à l'origine 50 = prix de départ.<br>Pour 6 km : P = 25 × 6 + 50 = <b>200 G</b>. Sur le graphique, monte depuis d = 6 jusqu'à la droite, puis va horizontalement jusqu'à P = 200.</div>
<div class="try"><b>À toi.</b><br>(a) Pour y = 4x − 7, la pente est ___ et l'ordonnée à l'origine est ___.<br>(b) Une droite passe par (0 ; 2) et (3 ; 8). Pente = (8 − ___)/(3 − ___) = ___. Équation : y = ___.
<details><summary>Réponse</summary>(a) Pente 4, ordonnée à l'origine −7.<br>(b) (8 − 2)/(3 − 0) = 2, et c = 2, donc y = 2x + 2.</details></div>
<div class="tip"><b>Erreur fréquente :</b> calculer variation de x ÷ variation de y. La pente, c'est toujours « ce qui monte sur ce qui avance » : la variation de <b>y</b> en haut. Garde aussi le même ordre des points en haut et en bas.</div>`,
      quiz: [
        ["Quelle est la pente de y = 5x − 2 ?", ["−2", "2", "5", "−5"], 2, "Dans y = mx + c, la pente est m, le nombre qui multiplie x : 5."],
        ["Trouve la pente de la droite passant par (2 ; 1) et (6 ; 9).", ["1/2", "2", "4", "8"], 1, "(9 − 1)/(6 − 2) = 8/4 = 2."],
        ["Quelle est l'ordonnée à l'origine de y = −2x + 7 ?", ["7", "−2", "2", "−7"], 0, "c = 7 : la droite coupe l'axe des y au point (0 ; 7)."],
        ["Quelle est l'équation de la droite de pente 3 et d'ordonnée à l'origine −4 ?", ["y = −4x + 3", "y = 3x + 4", "y = 3x − 4", "y = 4x − 3"], 2, "y = mx + c avec m = 3 et c = −4 donne y = 3x − 4."],
        ["Quel point est sur la droite y = 3x + 1 ?", ["(1 ; 3)", "(0 ; 3)", "(3 ; 9)", "(2 ; 7)"], 3, "Pour x = 2 : 3 × 2 + 1 = 7. Les autres points ne vérifient pas l'équation."]
      ],
      explain: "Explique ce que signifient m et c dans la formule du taxi P = 25d + 50. À quoi ressemblerait le graphique si le taxi ne prenait rien au départ ?"
    },
    {
      id: "m6",
      t: "Équations du second degré et paraboles",
      s: "Résoudre par factorisation et tracer y = ax² + bx + c",
      goals: [
        "Je sais résoudre une équation du second degré par factorisation.",
        "Je sais trouver les racines, l'axe de symétrie et le sommet d'une parabole.",
        "Je sais dire si une parabole est tournée vers le haut ou vers le bas selon le signe de a."
      ],
      body: `<p>Une <b>équation du second degré</b> contient un terme en x², comme x² − 5x + 6 = 0. Pour la résoudre par factorisation, on utilise la <b>règle du produit nul</b> : si A × B = 0, alors A = 0 ou B = 0.</p>
<p>La courbe de <b>y = ax² + bx + c</b> s'appelle une <b>parabole</b>.</p>
<ul><li>Si a &gt; 0, elle a la forme d'un U et un <b>minimum</b>. Si a &lt; 0, elle a la forme d'un ∩ et un <b>maximum</b>.</li><li>Les <b>racines</b> sont les points où elle coupe l'axe des x (y = 0).</li><li>L'<b>axe de symétrie</b> est la droite verticale à mi-chemin entre les racines.</li><li>Le <b>sommet</b> se trouve sur l'axe de symétrie.</li></ul>
<div class="ex"><b>Exemple 1.</b> Résous x² − 5x + 6 = 0.<br>On factorise : (x − 2)(x − 3) = 0.<br>Donc x − 2 = 0 ou x − 3 = 0 : <b>x = 2 ou x = 3</b>.</div>
<div class="ex"><b>Exemple 2.</b> Résous x² = 4x.<br>On ramène tout d'un côté : x² − 4x = 0.<br>On factorise : x(x − 4) = 0, donc <b>x = 0 ou x = 4</b>.<br>(Ne divise pas par x : tu perdrais la solution x = 0.)</div>
<div class="ex"><b>Exemple 3 (graphique).</b> Trace y = x² − 2x − 3.<br>Tableau de valeurs :<table><tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>y</th><td>5</td><td>0</td><td>−3</td><td>−4</td><td>−3</td><td>0</td><td>5</td></tr></table>Racines : x² − 2x − 3 = (x − 3)(x + 1) = 0, donc x = 3 ou x = −1.<br>Axe de symétrie : x = (−1 + 3) ÷ 2 = 1.<br>Sommet : y = 1 − 2 − 3 = −4, donc <b>(1 ; −4)</b>, un minimum car a = 1 &gt; 0.<br>Ordonnée à l'origine : (0 ; −3). Remarque : les valeurs de y sont symétriques par rapport à x = 1.</div>
<div class="try"><b>À toi.</b><br>(a) Résous x² + x − 12 = 0. On factorise : (x + ___)(x − ___) = 0, donc x = ___ ou x = ___.<br>(b) Pour y = x² − 6x + 8 : racines x = ___ et x = ___ ; axe de symétrie x = ___ ; sommet (___ ; ___).
<details><summary>Réponse</summary>(a) (x + 4)(x − 3) = 0, donc x = −4 ou x = 3.<br>(b) (x − 2)(x − 4) = 0 : racines 2 et 4 ; axe x = 3 ; y = 9 − 18 + 8 = −1, donc sommet (3 ; −1).</details></div>
<div class="tip"><b>Erreur fréquente :</b> factoriser avant d'avoir 0 d'un côté. Pour x² + x = 6, écris d'abord x² + x − 6 = 0, puis (x + 3)(x − 2) = 0. La règle du produit nul ne marche que si un membre vaut 0.</div>`,
      quiz: [
        ["Résous x² − 7x + 10 = 0.", ["x = −2 ou x = −5", "x = 2 ou x = 5", "x = 1 ou x = 10", "x = 7 ou x = 10"], 1, "(x − 2)(x − 5) = 0, donc x = 2 ou x = 5. Vérification : 4 − 14 + 10 = 0 ✓."],
        ["Résous x² = 9x.", ["x = 9", "x = 3 ou x = −3", "x = 0 ou x = 9", "x = 0 ou x = −9"], 2, "x² − 9x = 0 → x(x − 9) = 0 → x = 0 ou x = 9. En divisant par x, on perdrait x = 0."],
        ["Une parabole coupe l'axe des x en x = −2 et x = 6. Quel est son axe de symétrie ?", ["x = 2", "x = 4", "x = −2", "x = 8"], 0, "À mi-chemin entre les racines : (−2 + 6) ÷ 2 = 2."],
        ["Décris la courbe de y = −x² + 4.", ["forme de U, minimum en (0 ; 4)", "forme de U, minimum en (0 ; −4)", "une droite", "forme de ∩, maximum en (0 ; 4)"], 3, "a = −1 est négatif, donc la parabole est tournée vers le bas et a un maximum. Pour x = 0, y = 4."],
        ["Quel est le sommet de y = x² − 4x + 3 ?", ["(1 ; 0)", "(2 ; 3)", "(2 ; −1)", "(−2 ; 15)"], 2, "Racines : (x − 1)(x − 3), donc 1 et 3 ; axe x = 2 ; y = 4 − 8 + 3 = −1. Sommet (2 ; −1)."]
      ],
      explain: "Explique pourquoi x² = 4x a deux solutions, et pourquoi diviser les deux membres par x donne une réponse fausse."
    },
    {
      id: "m7",
      t: "Le théorème de Pythagore",
      s: "La règle des triangles rectangles, et sa réciproque",
      goals: [
        "Je sais utiliser le théorème de Pythagore pour trouver un côté manquant d'un triangle rectangle.",
        "Je sais utiliser la réciproque pour savoir si un triangle est rectangle.",
        "Je sais résoudre des problèmes concrets avec le théorème de Pythagore."
      ],
      body: `<p>Dans un triangle rectangle, le plus long côté est l'<b>hypoténuse</b>. Il est en face de l'angle droit. Si l'hypoténuse mesure c et les deux autres côtés a et b :</p>
<p><b>a² + b² = c²</b></p>
<h4>Du concret au dessin</h4>
<p>Trace un triangle avec deux côtés de 3 cm et 4 cm autour d'un angle droit. Mesure le troisième côté : 5 cm. Construis un carré sur chaque côté : 3² = 9, 4² = 16, 5² = 25. Et 9 + 16 = 25 : les deux petits carrés ensemble remplissent le grand.</p>
<p><b>Réciproque :</b> si les côtés d'un triangle vérifient a² + b² = c² (c étant le plus long), alors le triangle est rectangle. Les maçons utilisent une corde 3-4-5 pour faire des coins bien droits.</p>
<div class="ex"><b>Exemple 1 (trouver l'hypoténuse).</b> Les deux côtés de l'angle droit mesurent 6 cm et 8 cm.<br>c² = 6² + 8² = 36 + 64 = 100, donc c = √100 = <b>10 cm</b>.</div>
<div class="ex"><b>Exemple 2 (trouver un autre côté).</b> L'hypoténuse mesure 13 cm et un côté 5 cm.<br>a² = 13² − 5² = 169 − 25 = 144, donc a = √144 = <b>12 cm</b>.</div>
<div class="ex"><b>Exemple 3 (l'échelle).</b> Une échelle de 5 m est appuyée contre un mur. Son pied est à 1,4 m du mur. À quelle hauteur arrive-t-elle ?<br>h² = 5² − 1,4² = 25 − 1,96 = 23,04, donc h = √23,04 = <b>4,8 m</b>.</div>
<div class="ex"><b>Exemple 4 (réciproque).</b> Un triangle de côtés 7, 24 et 25 est-il rectangle ?<br>7² + 24² = 49 + 576 = 625 = 25². <b>Oui.</b><br>Côtés 6, 7, 9 : 36 + 49 = 85, mais 9² = 81. 85 ≠ 81, donc <b>non</b>.</div>
<div class="try"><b>À toi.</b><br>(a) Les côtés de l'angle droit mesurent 9 cm et 12 cm. c² = ___ + ___ = ___, donc c = ___ cm.<br>(b) Un écran rectangulaire mesure 40 cm de large et 30 cm de haut. Quelle est la longueur de sa diagonale ?
<details><summary>Réponse</summary>(a) 81 + 144 = 225, c = 15 cm.<br>(b) 40² + 30² = 1 600 + 900 = 2 500, donc la diagonale mesure 50 cm.</details></div>
<div class="tip"><b>Erreur fréquente :</b> additionner au lieu de soustraire. Pour trouver l'hypoténuse, on ADDITIONNE les carrés. Pour trouver un autre côté, on SOUSTRAIT du carré de l'hypoténuse. Vérifie : l'hypoténuse doit être le plus long côté.</div>`,
      quiz: [
        ["Les côtés de l'angle droit d'un triangle rectangle mesurent 5 cm et 12 cm. Trouve l'hypoténuse.", ["7 cm", "17 cm", "13 cm", "169 cm"], 2, "c² = 25 + 144 = 169, donc c = 13 cm."],
        ["L'hypoténuse mesure 10 cm et un côté 6 cm. Trouve l'autre côté.", ["8 cm", "4 cm", "16 cm", "√136 cm"], 0, "a² = 100 − 36 = 64, donc a = 8 cm. On soustrait, car on cherche un côté de l'angle droit."],
        ["Quelles longueurs forment un triangle rectangle ?", ["4, 5, 6", "5, 6, 8", "2, 3, 4", "8, 15, 17"], 3, "8² + 15² = 64 + 225 = 289 = 17². Les autres ne marchent pas, par exemple 25 + 36 = 61 ≠ 64."],
        ["Un terrain rectangulaire mesure 24 m sur 7 m. Quelle est la longueur de sa diagonale ?", ["31 m", "25 m", "17 m", "√527 m"], 1, "24² + 7² = 576 + 49 = 625, et √625 = 25 m."],
        ["Une échelle de 2,6 m atteint une hauteur de 2,4 m sur un mur. À quelle distance du mur est son pied ?", ["0,2 m", "3,5 m", "1 m", "5 m"], 2, "2,6² − 2,4² = 6,76 − 5,76 = 1, et √1 = 1 m."]
      ],
      explain: "Explique comment un maçon peut utiliser une corde avec des nœuds à 3 m, 4 m et 5 m pour vérifier qu'un coin est bien droit. Quel théorème utilise-t-il ?"
    },
    {
      id: "m8",
      t: "Figures isométriques et figures semblables",
      s: "Même forme et même taille, ou même forme à une autre échelle",
      goals: [
        "Je sais distinguer des figures isométriques (superposables) de figures semblables.",
        "Je sais utiliser un coefficient d'agrandissement pour trouver une longueur dans des figures semblables.",
        "Je sais utiliser l'échelle d'une carte ou d'un plan."
      ],
      body: `<p>Des figures <b>isométriques</b> (on dit aussi congruentes ou superposables) ont la même forme ET la même taille. Tous les côtés et angles correspondants sont égaux. Un calque posé sur l'une s'ajuste exactement sur l'autre (on peut le tourner ou le retourner). Deux triangles sont isométriques s'ils vérifient l'un des cas CCC, CAC, ACA/AAC ou le cas des triangles rectangles (hypoténuse et un côté).</p>
<p>Des figures <b>semblables</b> ont la même forme mais pas forcément la même taille. Les angles correspondants sont égaux et les côtés correspondants sont proportionnels. Le rapport est le <b>coefficient d'agrandissement ou de réduction</b> k = nouvelle longueur ÷ longueur de départ.</p>
<p>Une <b>échelle</b> comme 1 : 50 000 sur une carte veut dire que 1 cm sur la carte représente 50 000 cm (= 500 m) en réalité.</p>
<div class="ex"><b>Exemple 1 (triangles semblables).</b> Un triangle a des côtés de 3 cm, 4 cm et 5 cm. Un triangle semblable a pour plus petit côté 9 cm. Trouve ses autres côtés.<br>Coefficient k = 9 ÷ 3 = 3.<br>Autres côtés : 4 × 3 = <b>12 cm</b> et 5 × 3 = <b>15 cm</b>.</div>
<div class="ex"><b>Exemple 2 (carte).</b> Une carte est à l'échelle 1 : 50 000. Deux villes sont à 6 cm l'une de l'autre sur la carte.<br>Distance réelle = 6 × 50 000 = 300 000 cm = 3 000 m = <b>3 km</b>.<br>Dans l'autre sens : 7,5 km = 750 000 cm, et 750 000 ÷ 50 000 = <b>15 cm</b> sur la carte.</div>
<div class="ex"><b>Exemple 3 (ombres).</b> Au même moment de la journée, un poteau de 2 m a une ombre de 3 m et un arbre une ombre de 12 m. Les deux triangles sont semblables.<br>k = 12 ÷ 3 = 4, donc l'arbre mesure 2 × 4 = <b>8 m</b>.</div>
<div class="try"><b>À toi.</b><br>(a) Un plan est à l'échelle 1 : 200. Une pièce mesure 4,5 cm sur 3 cm sur le plan. Taille réelle : 4,5 × 200 = ___ cm = ___ m, et 3 × 200 = ___ cm = ___ m.<br>(b) Le rectangle A mesure 4 cm sur 6 cm. Le rectangle B lui est semblable, avec un petit côté de 10 cm. k = ___, donc le grand côté mesure ___ cm.
<details><summary>Réponse</summary>(a) 900 cm = 9 m et 600 cm = 6 m.<br>(b) k = 10 ÷ 4 = 2,5 ; grand côté = 6 × 2,5 = 15 cm.</details></div>
<div class="tip"><b>Erreur fréquente :</b> associer les mauvais côtés. Associe le plus petit avec le plus petit, le plus grand avec le plus grand (ou les côtés opposés aux angles égaux). Convertis aussi les unités avec soin : 1 m = 100 cm et 1 km = 100 000 cm.</div>`,
      quiz: [
        ["Des figures isométriques ont…", ["la même forme et la même taille", "la même forme seulement", "la même taille seulement", "le même périmètre seulement"], 0, "Isométriques veut dire identiques en forme et en taille. Semblables veut dire seulement même forme."],
        ["Une carte est à l'échelle 1 : 25 000. Deux lieux sont à 8 cm l'un de l'autre sur la carte. Quelle est la distance réelle ?", ["20 km", "2 km", "0,2 km", "200 km"], 1, "8 × 25 000 = 200 000 cm = 2 000 m = 2 km."],
        ["On agrandit un rectangle de 5 cm sur 8 cm pour que le côté de 5 cm devienne 15 cm. Que devient le côté de 8 cm ?", ["18 cm", "16 cm", "24 cm", "40 cm"], 2, "k = 15 ÷ 5 = 3, donc 8 × 3 = 24 cm. Ajouter 10 (pour avoir 18) est faux : dans les figures semblables, on multiplie."],
        ["Le triangle A a des angles de 50°, 60° et 70°. Le triangle B lui est semblable. Quels sont les angles de B ?", ["100°, 120°, 140°", "50°, 60°, 70°", "25°, 30°, 35°", "50°, 65°, 65°"], 1, "Des figures semblables ont des angles correspondants égaux. Les angles ne changent pas avec le coefficient (et leur somme doit être 180°)."],
        ["Un plan est à l'échelle 1 : 100. Un mur réel mesure 6 m. Quelle est sa longueur sur le plan ?", ["60 cm", "0,6 cm", "600 cm", "6 cm"], 3, "6 m = 600 cm, et 600 ÷ 100 = 6 cm."]
      ],
      explain: "Explique la différence entre figures isométriques et figures semblables, avec un exemple de chaque autour de toi (photos, cartes, carreaux…)."
    },
    {
      id: "m9",
      t: "Volumes et aires : pyramides, cônes et sphères",
      s: "Mesurer les solides pointus ou ronds",
      goals: [
        "Je sais calculer le volume d'une pyramide, d'un cône et d'une sphère.",
        "Je sais calculer l'aire totale d'une pyramide, d'un cône et d'une sphère.",
        "Je sais choisir entre la hauteur et la génératrice (hauteur oblique)."
      ],
      body: `<p>Formules (r = rayon, h = hauteur, l = génératrice ou hauteur oblique) :</p>
<table><tr><th>Solide</th><th>Volume</th><th>Aire</th></tr>
<tr><td>Pyramide</td><td>⅓ × aire de la base × h</td><td>base + aire de toutes les faces triangulaires</td></tr>
<tr><td>Cône</td><td>⅓πr²h</td><td>latérale : πrl ; totale : πrl + πr²</td></tr>
<tr><td>Sphère</td><td>4/3 πr³</td><td>4πr²</td></tr></table>
<h4>Du concret au dessin : pourquoi ⅓ ?</h4>
<p>Remplis un cône d'eau ou de sable et verse-le dans un cylindre de même base et de même hauteur. Il faut exactement 3 cônes pour remplir le cylindre. Le cône vaut donc ⅓ du cylindre : ⅓πr²h. C'est pareil pour une pyramide et un prisme.</p>
<p>Dans un cône, h, r et l forment un triangle rectangle, donc l² = r² + h² (Pythagore).</p>
<div class="ex"><b>Exemple 1 (pyramide).</b> Une pyramide à base carrée a une base de 6 cm sur 6 cm et une hauteur de 4 cm. La hauteur de chaque face triangulaire est 5 cm (car 3² + 4² = 5²).<br>Volume = ⅓ × 36 × 4 = <b>48 cm³</b>.<br>Aire totale = base + 4 triangles = 36 + 4 × (½ × 6 × 5) = 36 + 60 = <b>96 cm²</b>.</div>
<div class="ex"><b>Exemple 2 (cône).</b> Un cône a r = 3 cm et h = 4 cm, donc l = 5 cm.<br>Volume = ⅓ × π × 3² × 4 = 12π ≈ <b>37,7 cm³</b>.<br>Aire latérale = π × 3 × 5 = 15π ≈ 47,1 cm². Aire totale = 15π + 9π = 24π ≈ <b>75,4 cm²</b>.</div>
<div class="ex"><b>Exemple 3 (sphère).</b> Un ballon a un rayon de 6 cm.<br>Volume = 4/3 × π × 6³ = 4/3 × π × 216 = 288π ≈ <b>904,8 cm³</b>.<br>Aire = 4 × π × 6² = 144π ≈ <b>452,4 cm²</b>.</div>
<div class="try"><b>À toi.</b><br>(a) Un cône a r = 6 cm et h = 8 cm. Génératrice l = √(36 + 64) = ___ cm. Volume = ⅓ × π × ___ × 8 = ___π cm³. Aire latérale = π × 6 × ___ = ___π cm².<br>(b) Une demi-sphère a un rayon de 3 cm. Volume = ½ × 4/3 × π × 27 = ___π cm³.
<details><summary>Réponse</summary>(a) l = 10 cm ; volume = 96π ≈ 301,6 cm³ ; aire latérale = 60π ≈ 188,5 cm².<br>(b) 18π ≈ 56,5 cm³.</details></div>
<div class="tip"><b>Erreurs fréquentes :</b> oublier le ⅓ pour la pyramide et le cône ; utiliser la génératrice l dans le volume (le volume utilise la hauteur h) ; écrire cm² pour un volume. Un volume s'exprime en cm³, une aire en cm².</div>`,
      quiz: [
        ["Une pyramide a une base de 30 cm² et une hauteur de 9 cm. Quel est son volume ?", ["270 cm³", "135 cm³", "39 cm³", "90 cm³"], 3, "⅓ × 30 × 9 = 90 cm³. 270 oublie le ⅓."],
        ["Quelle formule donne le volume d'un cône ?", ["πr²h", "πrl", "⅓πr²h", "4/3 πr³"], 2, "Un cône vaut un tiers d'un cylindre de même base et de même hauteur : ⅓πr²h."],
        ["Quelle est l'aire d'une sphère de rayon 3 cm ?", ["36π cm²", "12π cm²", "9π cm²", "27π cm²"], 0, "4πr² = 4 × π × 9 = 36π cm²."],
        ["Un cône a un rayon de 5 cm et une génératrice de 13 cm. Quelle est son aire latérale ?", ["25π cm²", "130π cm²", "169π cm²", "65π cm²"], 3, "πrl = π × 5 × 13 = 65π cm²."],
        ["Un cône a un rayon de 5 cm et une génératrice de 13 cm. Quel est son volume ?", ["325π cm³", "100π cm³", "300π cm³", "108⅓π cm³"], 1, "D'abord h = √(13² − 5²) = √144 = 12 cm. Volume = ⅓ × π × 25 × 12 = 100π cm³. Utiliser 13 au lieu de 12 donne le faux 108⅓π."]
      ],
      explain: "Explique, avec l'expérience du sable ou de l'eau, pourquoi la formule du volume du cône contient ⅓. Pourquoi faut-il la hauteur et non la génératrice ?"
    },
    {
      id: "m10",
      t: "Statistiques et probabilités",
      s: "Moyennes, diagrammes et hasard",
      goals: [
        "Je sais calculer la moyenne, la médiane, le mode et l'étendue d'une série.",
        "Je sais lire et construire un diagramme à points et un diagramme tige-feuilles.",
        "Je sais calculer la probabilité d'un événement simple."
      ],
      body: `<p>Les <b>valeurs centrales</b> décrivent le milieu d'une série :</p>
<ul><li><b>Moyenne</b> = somme des valeurs ÷ nombre de valeurs.</li><li><b>Médiane</b> = valeur du milieu après avoir rangé la série (si l'effectif est pair, moyenne des deux valeurs du milieu).</li><li><b>Mode</b> = valeur la plus fréquente.</li><li><b>Étendue</b> = plus grande valeur − plus petite (elle mesure la dispersion).</li></ul>
<div class="ex"><b>Exemple 1.</b> Notes à un quiz : 6, 9, 7, 9, 4, 8, 9, 6.<br>Rangées : 4, 6, 6, 7, 8, 9, 9, 9 (8 valeurs).<br>Moyenne = 58 ÷ 8 = <b>7,25</b>. Médiane = (7 + 8) ÷ 2 = <b>7,5</b>. Mode = <b>9</b>. Étendue = 9 − 4 = <b>5</b>.</div>
<h4>Diagramme à points</h4>
<p>Buts marqués en 10 matchs de football : chaque • représente un match.</p>
<table><tr><th>Buts</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>Matchs</th><td>• •</td><td>• • • •</td><td>• • •</td><td>•</td></tr></table>
<p>Mode = 1 but. On voit la forme de la série d'un coup d'œil.</p>
<div class="ex"><b>Exemple 2 (tige-feuilles).</b> Âges de 10 personnes : 23, 25, 31, 34, 34, 38, 42, 45, 47, 51.<table><tr><th>Tige</th><th>Feuilles</th></tr><tr><td>2</td><td>3 5</td></tr><tr><td>3</td><td>1 4 4 8</td></tr><tr><td>4</td><td>2 5 7</td></tr><tr><td>5</td><td>1</td></tr></table>Légende : 2 | 3 veut dire 23.<br>Médiane = (5e + 6e valeur) ÷ 2 = (34 + 38) ÷ 2 = <b>36</b>. Mode = <b>34</b>. Étendue = 51 − 23 = <b>28</b>. Moyenne = 370 ÷ 10 = <b>37</b>.</div>
<h4>Probabilité</h4>
<p>Quand les issues sont équiprobables : <b>P(événement) = nombre d'issues favorables ÷ nombre total d'issues</b>. Une probabilité est comprise entre 0 (impossible) et 1 (certain). P(non A) = 1 − P(A).</p>
<div class="ex"><b>Exemple 3.</b> Un sac contient 3 billes rouges, 5 bleues et 2 vertes (10 en tout). On en tire une au hasard.<br>P(bleue) = 5/10 = <b>1/2</b>. P(pas verte) = 8/10 = <b>4/5</b>.<br>On lance un dé équilibré : P(nombre premier) = P(2, 3 ou 5) = 3/6 = <b>1/2</b>.</div>
<div class="try"><b>À toi.</b><br>(a) Série : 12, 15, 15, 18, 20. Moyenne = ___ ÷ 5 = ___. Médiane = ___. Mode = ___. Étendue = ___.<br>(b) On choisit au hasard une lettre du mot HAITI. P(I) = ___.
<details><summary>Réponse</summary>(a) Moyenne = 80 ÷ 5 = 16 ; médiane 15 ; mode 15 ; étendue 8.<br>(b) 2 lettres sur 5 sont des I, donc P(I) = 2/5.</details></div>
<div class="tip"><b>Erreur fréquente :</b> chercher la médiane sans ranger la série. Range toujours les valeurs dans l'ordre. Si l'effectif est pair, prends la moyenne des deux valeurs du milieu.</div>`,
      quiz: [
        ["Quelle est la moyenne de 3, 5, 8, 10, 14 ?", ["10", "8", "5", "40"], 1, "Somme = 40, et 40 ÷ 5 = 8."],
        ["Quelle est la médiane de 2, 9, 4, 7, 5, 8 ?", ["4,5", "5", "6", "7"], 2, "Rangées : 2, 4, 5, 7, 8, 9. Les deux valeurs du milieu sont 5 et 7, donc la médiane est 6."],
        ["Quel est le mode de 3, 4, 4, 6, 6, 6, 9 ?", ["4", "6", "5,4", "9"], 1, "6 apparaît trois fois, plus que toute autre valeur."],
        ["On lance un dé équilibré. Quelle est la probabilité d'obtenir un nombre supérieur à 4 ?", ["1/6", "1/2", "2/3", "1/3"], 3, "Issues favorables : 5 et 6, donc 2/6 = 1/3."],
        ["Dans un diagramme tige-feuilles de légende 4 | 7 = 47, quelles valeurs la ligne 5 | 0 3 8 représente-t-elle ?", ["50, 53, 58", "5, 0, 3, 8", "0,5 ; 0,3 ; 0,8", "5, 3, 8"], 0, "La tige donne les dizaines et chaque feuille les unités : 50, 53 et 58."]
      ],
      explain: "Explique dans quel cas la médiane représente mieux une série que la moyenne. Invente une petite série avec une valeur très grande pour le montrer."
    }
  ]
};
