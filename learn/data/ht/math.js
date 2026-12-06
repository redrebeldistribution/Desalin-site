DATA.math = {
  units: [
    {
      id: "m1",
      t: "Pwopòsyonalite dirèk ak envès",
      s: "Lè yon grandè chanje, kijan lòt la chanje?",
      goals: [
        "Mwen ka di si de grandè an pwopòsyon dirèk oswa an pwopòsyon envès.",
        "Mwen ka rezoud yon pwoblèm pwopòsyon lè m retounen sou inite a epi lè m fè yon modèl ba.",
        "Mwen ka ekri epi sèvi ak y = kx ak xy = k."
      ],
      body: `<p><b>Pwopòsyon dirèk:</b> lè yon grandè double, lòt la double tou. Si 1 kaye koute 30 goud, 2 kaye koute 60, 3 kaye koute 90. Kosyan y ÷ x la rete menm jan. Nou ekri <b>y = kx</b>, kote k se koyefisyan pwopòsyonalite a.</p>
<p><b>Pwopòsyon envès:</b> lè yon grandè double, lòt la vin mwatye. Plis travayè genyen, mwens jou yo bezwen pou fini yon travay. Pwodui x × y a rete menm jan. Nou ekri <b>xy = k</b>, oswa y = k ÷ x.</p>
<h4>Soti nan konkrè pou rive nan desen: modèl ba</h4>
<p>5 kaye koute 150 goud. Nou desinen 5 bwat ki egal, yon bwat pou chak kaye:</p>
<div class="bar"><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span></div>
<p>5 pati = 150 G, kidonk 1 pati = 150 ÷ 5 = 30 G. Pou 8 kaye, nou bezwen 8 pati:</p>
<div class="bar"><span style="flex:5">5 pati = 150 G</span><span style="flex:3" class="b2">3 pati anplis = ?</span></div>
<div class="ex"><b>Egzanp 1 (dirèk, retounen sou inite a).</b> 5 kaye koute 150 G. Konbyen 8 kaye koute?<br>1 kaye: 150 ÷ 5 = 30 G.<br>8 kaye: 8 × 30 = <b>240 G</b>.</div>
<div class="ex"><b>Egzanp 2 (dirèk, fòmil).</b> y an pwopòsyon dirèk ak x, epi y = 12 lè x = 3. Jwenn y lè x = 7.<br>y = kx → 12 = k × 3 → k = 4.<br>Kidonk y = 4x. Lè x = 7: y = 4 × 7 = <b>28</b>.</div>
<div class="ex"><b>Egzanp 3 (envès).</b> 6 travayè bati yon mi nan 10 jou. Konbyen jou 4 travayè ap pran si yo travay menm vitès la?<br>Tout travay la = 6 × 10 = 60 jou-travayè (chif sa a pa chanje).<br>4 travayè: 60 ÷ 4 = <b>15 jou</b>. Mwens travayè → plis jou, se lojik.</div>
<div class="ex"><b>Egzanp 4 (envès, fòmil).</b> y an pwopòsyon envès ak x, epi y = 8 lè x = 3. Jwenn y lè x = 6.<br>xy = k → k = 3 × 8 = 24.<br>Lè x = 6: y = 24 ÷ 6 = <b>4</b>.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) 3 kg diri koute 225 G. 1 kg koute 225 ÷ 3 = ___ G, kidonk 7 kg koute 7 × ___ = ___ G.<br>(b) Yon machin ki kouri 60 km/h pran 4 èdtan pou yon vwayaj. Distans lan se 60 × 4 = ___ km. Si l kouri 80 km/h, l ap pran ___ ÷ 80 = ___ èdtan.
<details><summary>Repons</summary>(a) 75 G pou chak kilo; 7 × 75 = 525 G.<br>(b) 240 km; 240 ÷ 80 = 3 èdtan (pwopòsyon envès: pi vit → mwens tan).</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> sèvi ak metòd dirèk la nan yon pwoblèm envès. Anvan ou kalkile, mande tèt ou: «Si yon grandè monte, èske lòt la monte oswa li desann?» Toude monte: se dirèk (divize, apre sa miltipliye). Youn monte, lòt la desann: se envès (miltipliye pou jwenn total ki pa chanje a, apre sa divize).</div>`,
      quiz: [
        ["4 m twal koute 200 G. Konbyen 10 m koute?", ["400 G", "500 G", "800 G", "2 000 G"], 1, "1 m koute 200 ÷ 4 = 50 G, kidonk 10 m koute 10 × 50 = 500 G."],
        ["8 tiyo plen yon rezèvwa nan 6 èdtan. Konbyen tan 12 tiyo ap pran?", ["9 èdtan", "3 èdtan", "4 èdtan", "8 èdtan"], 2, "Pwopòsyon envès: 8 × 6 = 48; 48 ÷ 12 = 4 èdtan. Plis tiyo, mwens tan."],
        ["Ki egalite ki montre yon pwopòsyon dirèk ant x ak y?", ["y = x + 5", "xy = 5", "y = 5x", "y = 5 ÷ x"], 2, "Pwopòsyon dirèk ekri y = kx. Isit la k = 5. xy = 5 ak y = 5 ÷ x se pwopòsyon envès."],
        ["y an pwopòsyon envès ak x, epi y = 6 lè x = 4. Jwenn y lè x = 8.", ["12", "10", "2", "3"], 3, "k = xy = 4 × 6 = 24. Lè x = 8, y = 24 ÷ 8 = 3. x double, kidonk y vin mwatye."],
        ["y an pwopòsyon dirèk ak x, epi y = 15 lè x = 5. Jwenn y lè x = 9.", ["27", "19", "45", "1,8"], 0, "k = 15 ÷ 5 = 3, kidonk y = 3x = 3 × 9 = 27."]
      ],
      explain: "Esplike ak pwòp mo pa w, avèk yon egzanp nan lavi chak jou, diferans ant pwopòsyon dirèk ak pwopòsyon envès. Kijan ou rekonèt ki kalite pwoblèm ou genyen devan w?"
    },
    {
      id: "m2",
      t: "Devlopman ak faktorizasyon",
      s: "Louvri ak fèmen parantèz nan aljèb",
      goals: [
        "Mwen ka devlope pwodui tankou (x + 3)(x + 5), (a + b)², (a − b)² ak (a + b)(a − b).",
        "Mwen ka faktorize a² − b² ak tri-nòm senp x² + bx + c.",
        "Mwen ka sèvi ak idantite remakab yo pou m kalkile vit."
      ],
      body: `<p><b>Devlope</b> vle di retire parantèz yo lè w miltipliye. <b>Faktorize</b> se kontrè a: ekri yon ekspresyon tankou yon pwodui faktè.</p>
<h4>Soti nan konkrè pou rive nan desen: yon kalkil sifas</h4>
<p>Yon kare ki gen kote (a + b) ka koupe an 4 moso:</p>
<table><tr><th></th><th>a</th><th>b</th></tr><tr><th>a</th><td>a²</td><td>ab</td></tr><tr><th>b</th><td>ab</td><td>b²</td></tr></table>
<p>Lè nou adisyone moso yo, nou jwenn premye idantite a. Twa <b>idantite remakab</b> yo se:</p>
<ul><li>(a + b)² = a² + 2ab + b²</li><li>(a − b)² = a² − 2ab + b²</li><li>(a + b)(a − b) = a² − b² (diferans de kare)</li></ul>
<div class="ex"><b>Egzanp 1 (devlope).</b> Devlope (x + 3)(x + 5).<br>Nou miltipliye chak tèm nan premye parantèz la pa chak tèm nan dezyèm nan:<br>x × x + x × 5 + 3 × x + 3 × 5 = x² + 5x + 3x + 15 = <b>x² + 8x + 15</b>.</div>
<div class="ex"><b>Egzanp 2 (idantite remakab).</b> Devlope (2x − 1)².<br>Nou sèvi ak (a − b)² = a² − 2ab + b² avèk a = 2x ak b = 1:<br>(2x)² − 2(2x)(1) + 1² = <b>4x² − 4x + 1</b>.</div>
<div class="ex"><b>Egzanp 3 (kalkil rapid).</b> Kalkile 99² san kalkilatris.<br>99² = (100 − 1)² = 10 000 − 200 + 1 = <b>9 801</b>.</div>
<div class="ex"><b>Egzanp 4 (faktorize x² + bx + c).</b> Faktorize x² − x − 6.<br>Nou chèche de nonb ki bay −6 lè n miltipliye yo, epi −1 lè n adisyone yo: se −3 ak +2.<br>x² − x − 6 = <b>(x − 3)(x + 2)</b>. Verifikasyon: x² + 2x − 3x − 6 = x² − x − 6 ✓.</div>
<div class="ex"><b>Egzanp 5 (diferans de kare).</b> Faktorize x² − 25.<br>x² − 25 = x² − 5² = <b>(x + 5)(x − 5)</b>.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) Devlope (x + 4)² = x² + 2(x)(___) + ___ = ___.<br>(b) Faktorize x² + 5x + 6: de nonb ki gen pwodui 6 ak sòm 5 se ___ ak ___, kidonk x² + 5x + 6 = (x + ___)(x + ___).
<details><summary>Repons</summary>(a) x² + 8x + 16.<br>(b) 2 ak 3, kidonk (x + 2)(x + 3).</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> ekri (a + b)² = a² + b². Konsa ou bliye de moso nan mitan yo, ab + ab. Verifye ak nonb: (2 + 3)² = 25, men 2² + 3² = 13.</div>`,
      quiz: [
        ["Devlope (x + 2)(x + 6).", ["x² + 12", "x² + 8x + 12", "x² + 8x + 8", "x² + 12x + 8"], 1, "x² + 6x + 2x + 12 = x² + 8x + 12."],
        ["Devlope (x − 5)².", ["x² − 25", "x² + 25", "x² − 10x − 25", "x² − 10x + 25"], 3, "(a − b)² = a² − 2ab + b²: x² − 10x + 25. Dènye tèm nan se (−5)² = +25."],
        ["Faktorize x² − 9.", ["(x + 3)(x − 3)", "(x − 3)²", "(x + 9)(x − 1)", "x(x − 9)"], 0, "x² − 9 = x² − 3², yon diferans de kare: (x + 3)(x − 3)."],
        ["Faktorize x² + x − 12.", ["(x − 4)(x + 3)", "(x + 6)(x − 2)", "(x + 4)(x − 3)", "(x + 12)(x − 1)"], 2, "Nou bezwen pwodui −12 ak sòm +1: +4 ak −3. (x + 4)(x − 3) = x² − 3x + 4x − 12 = x² + x − 12."],
        ["Sèvi ak a² − b² = (a + b)(a − b) pou kalkile 101² − 99².", ["2", "200", "4", "400"], 3, "(101 + 99)(101 − 99) = 200 × 2 = 400."]
      ],
      explain: "Desinen kare ki koupe an moso pou (x + 3)², epi sèvi avè l pou esplike poukisa repons lan se x² + 6x + 9 e non x² + 9."
    },
    {
      id: "m3",
      t: "Fraksyon aljebrik ak transfòmasyon fòmil",
      s: "Senplifye, adisyone epi izole yon lèt",
      goals: [
        "Mwen ka senplifye yon fraksyon aljebrik lè m elimine faktè komen yo.",
        "Mwen ka adisyone, soustrè, miltipliye ak divize fraksyon aljebrik senp.",
        "Mwen ka izole yon lèt nan yon fòmil."
      ],
      body: `<p>Yon <b>fraksyon aljebrik</b> gen lèt ladan l, tankou x/3 oswa (x + 2)/(x − 1). Li swiv menm règ ak fraksyon nonb yo. Pou senplifye, nou faktorize anvan, apre sa nou elimine <b>faktè komen</b> yo.</p>
<p>Pou <b>izole yon lèt</b> nan yon fòmil, nou fè menm operasyon an toude bò, etap pa etap, jiskaske lèt la rete pou kont li. Nou «defèt» sa yo te fè lèt la, nan lòd envès.</p>
<div class="ex"><b>Egzanp 1 (senplifye).</b> Senplifye (x² − 9)/(x² + 3x).<br>Nou faktorize anwo ak anba: (x + 3)(x − 3) / [x(x + 3)].<br>Nou elimine faktè komen (x + 3) a: <b>(x − 3)/x</b>.</div>
<div class="ex"><b>Egzanp 2 (adisyone).</b> Senplifye x/2 + (x + 1)/3.<br>Denominatè komen 6: 3x/6 + 2(x + 1)/6 = (3x + 2x + 2)/6 = <b>(5x + 2)/6</b>.</div>
<div class="ex"><b>Egzanp 3 (miltipliye).</b> Senplifye (2a/b) × (b²/(4a)).<br>Nou miltipliye: 2ab²/(4ab). Nou senplifye pa 2, a ak b: <b>b/2</b>.</div>
<div class="ex"><b>Egzanp 4 (izole yon lèt).</b> Izole t nan v = u + at.<br>Nou retire u: v − u = at.<br>Nou divize pa a: <b>t = (v − u)/a</b>.</div>
<div class="ex"><b>Egzanp 5 (tanperati).</b> F = 9C/5 + 32. Izole C.<br>Nou retire 32: F − 32 = 9C/5.<br>Nou miltipliye pa 5: 5(F − 32) = 9C.<br>Nou divize pa 9: <b>C = 5(F − 32)/9</b>. Verifikasyon: F = 212 bay C = 5 × 180 ÷ 9 = 100 ✓.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) Izole h nan A = ½bh. Miltipliye toude bò pa 2: 2A = ___. Divize pa b: h = ___.<br>(b) Senplifye (4x + 8)/(x + 2). Faktorize anwo a: 4(___). Senplifye: ___.
<details><summary>Repons</summary>(a) 2A = bh, kidonk h = 2A/b.<br>(b) 4(x + 2)/(x + 2) = 4.</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> elimine tèm olye de faktè. (x + 3)/3 PA egal x: 3 anwo a adisyone, li pa miltipliye. Eseye ak x = 6: (6 + 3)/3 = 3, se pa 6. Ou ka elimine sèlman sa ki miltipliye tout anwo a ak tout anba a.</div>`,
      quiz: [
        ["Senplifye 12x³/(4x).", ["3x²", "8x²", "3x³", "3x"], 0, "12 ÷ 4 = 3 epi x³ ÷ x = x², kidonk 3x²."],
        ["Senplifye a/2 + a/5.", ["2a/7", "a/7", "7a/10", "a²/10"], 2, "Denominatè komen 10: 5a/10 + 2a/10 = 7a/10."],
        ["Izole x nan y = 3x − 6.", ["x = (y − 6)/3", "x = (y + 6)/3", "x = 3y + 6", "x = y/3 − 6"], 1, "Ajoute 6: y + 6 = 3x. Divize pa 3: x = (y + 6)/3."],
        ["Senplifye (x² − 16)/(x − 4).", ["x − 4", "x − 16", "x + 16", "x + 4"], 3, "x² − 16 = (x + 4)(x − 4). Lè w elimine (x − 4), sa k rete se x + 4."],
        ["Perimèt yon rektang se P = 2(L + l). Izole l.", ["l = P − 2L", "l = P/2 − L", "l = (P − L)/2", "l = 2P − L"], 1, "Divize pa 2: P/2 = L + l. Retire L: l = P/2 − L."]
      ],
      explain: "Esplike poukisa ou ka elimine (x + 2) nan 4(x + 2)/(x + 2), men ou pa ka elimine 2 a nan (x + 2)/2."
    },
    {
      id: "m4",
      t: "Sistèm de ekwasyon premye degre",
      s: "De ekwasyon, de enkonni, yon sèl solisyon",
      goals: [
        "Mwen ka rezoud yon sistèm pa konbinezon (eliminasyon) ak pa sibstitisyon.",
        "Mwen ka tradui yon pwoblèm an de ekwasyon, avèk èd yon modèl ba.",
        "Mwen ka verifye solisyon m nan toude ekwasyon yo."
      ],
      body: `<p>De ekwasyon ak de enkonni (x ak y) fòme yon <b>sistèm</b> lè menm valè x ak y yo dwe verifye toude. Sou yon grafik, solisyon an se pwen kote de dwat yo kwaze.</p>
<p><b>Konbinezon (eliminasyon):</b> nou adisyone oswa soustrè ekwasyon yo pou fè yon lèt disparèt. <b>Sibstitisyon:</b> nou izole yon lèt nan yon ekwasyon, apre sa nou ranplase l nan lòt la.</p>
<h4>Soti nan konkrè pou rive nan desen: modèl ba</h4>
<p>Sòm de nonb se 50. Youn gen 12 plis pase lòt la. Nou desinen yo:</p>
<div class="bar"><span style="flex:19">piti</span></div>
<div class="bar"><span style="flex:19">piti</span><span style="flex:12" class="b2">12</span></div>
<p>De ba yo ansanm = 50. Retire 12 la: 2 pati egal = 38, kidonk 1 pati = 19. Nonb yo se <b>19 ak 31</b>. An aljèb: x + y = 50 ak y − x = 12.</p>
<div class="ex"><b>Egzanp 1 (konbinezon).</b> Rezoud x + y = 10 ak x − y = 4.<br>Adisyone ekwasyon yo: 2x = 14, kidonk x = 7.<br>Ranplase nan premye a: 7 + y = 10, kidonk y = 3.<br><b>x = 7, y = 3.</b> Verifikasyon: 7 − 3 = 4 ✓.</div>
<div class="ex"><b>Egzanp 2 (sibstitisyon).</b> Rezoud y = 2x + 1 ak 3x + y = 16.<br>Ranplase y nan dezyèm nan: 3x + (2x + 1) = 16 → 5x + 1 = 16 → 5x = 15 → x = 3.<br>Apre sa y = 2(3) + 1 = 7. <b>x = 3, y = 7.</b> Verifikasyon: 9 + 7 = 16 ✓.</div>
<div class="ex"><b>Egzanp 3 (miltipliye anvan).</b> Rezoud 2x + 3y = 13 ak x + 2y = 8.<br>Miltipliye dezyèm nan pa 2: 2x + 4y = 16.<br>Retire premye a: (2x + 4y) − (2x + 3y) = 16 − 13, kidonk y = 3.<br>Apre sa x + 6 = 8, kidonk x = 2. <b>x = 2, y = 3.</b> Verifikasyon: 4 + 9 = 13 ✓.</div>
<div class="ex"><b>Egzanp 4 (pwoblèm).</b> Yon liv koute 40 G plis pase yon plim. 3 plim ak 2 liv koute 230 G. Jwenn pri chak.<br>Modèl ba: chak plim se 1 pati; chak liv se 1 pati + 40.</div>
<div class="bar"><span style="flex:3">plim</span><span style="flex:3">plim</span><span style="flex:3">plim</span><span style="flex:3">plim</span><span style="flex:4" class="b2">40</span><span style="flex:3">plim</span><span style="flex:4" class="b2">40</span></div>
<p>Total 230 G. Retire 2 × 40 = 80: 5 pati = 150 G, kidonk 1 pati = 30 G. Yon plim koute <b>30 G</b> epi yon liv koute <b>70 G</b>. Verifikasyon: 3 × 30 + 2 × 70 = 90 + 140 = 230 ✓.</p>
<div class="try"><b>Se tou pa w.</b><br>(a) Rezoud x + y = 9 ak 2x − y = 6. Adisyone yo: 3x = ___, kidonk x = ___ epi y = ___.<br>(b) Yon tikè granmoun koute 100 G epi yon tikè timoun koute 50 G. 8 tikè koute 600 G. Ann di a se kantite granmoun, t se kantite timoun: a + t = 8 ak 100a + 50t = 600. Jwenn a ak t.
<details><summary>Repons</summary>(a) 3x = 15, x = 5, y = 4.<br>(b) Divize dezyèm ekwasyon an pa 50: 2a + t = 12. Retire a + t = 8: a = 4, kidonk t = 4. Verifikasyon: 400 + 200 = 600 ✓.</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> fè erè siy lè w ap soustrè de ekwasyon. Soustrè chak tèm, menm sa ki adwat siy egal la: (2x + 4y) − (2x + 3y) = y, epi 16 − 13 = 3. Toujou verifye repons ou nan TOUDE ekwasyon kòmansman yo.</div>`,
      quiz: [
        ["Rezoud x + y = 12 ak x − y = 2.", ["x = 5, y = 7", "x = 7, y = 5", "x = 6, y = 6", "x = 10, y = 2"], 1, "Adisyone: 2x = 14, x = 7. Apre sa y = 12 − 7 = 5. Verifikasyon: 7 − 5 = 2 ✓."],
        ["Rezoud y = x + 3 ak 2x + y = 18.", ["x = 5, y = 8", "x = 8, y = 5", "x = 6, y = 9", "x = 3, y = 6"], 0, "Sibstitisyon: 2x + x + 3 = 18, kidonk 3x = 15, x = 5, y = 8."],
        ["Sòm de nonb se 40 epi diferans yo se 8. Ki nonb ki pi gwo a?", ["16", "20", "24", "32"], 2, "Modèl ba: 2 ti pati + 8 = 40, kidonk yon ti pati = 16 epi pi gwo a = 16 + 8 = 24."],
        ["Rezoud 3x + 2y = 16 ak x + 2y = 8.", ["x = 2, y = 4", "x = 3, y = 3,5", "x = 4, y = 4", "x = 4, y = 2"], 3, "Soustrè: 2x = 8, x = 4. Apre sa 4 + 2y = 8, y = 2. Verifikasyon: 12 + 4 = 16 ✓."],
        ["2 mango ak 1 anana koute 110 G. 1 mango ak 1 anana koute 80 G. Konbyen yon anana koute?", ["30 G", "40 G", "50 G", "55 G"], 2, "Soustrè: 1 mango = 110 − 80 = 30 G. Kidonk anana a = 80 − 30 = 50 G."]
      ],
      explain: "Esplike kijan yon modèl ba ak yon sistèm ekwasyon dekri menm pwoblèm nan. Ki lè ou ta chwazi konbinezon, e ki lè ou ta chwazi sibstitisyon?"
    },
    {
      id: "m5",
      t: "Fonksyon afin ak grafik",
      s: "Pant, òdone alorijin ak ekwasyon y = mx + c",
      goals: [
        "Mwen ka kalkile pant (koyefisyan direktè) yon dwat apati de pwen.",
        "Mwen ka li m ak c nan y = mx + c epi trase dwat la.",
        "Mwen ka sèvi ak yon grafik afin pou rezoud yon pwoblèm nan lavi chak jou."
      ],
      body: `<p>Grafik yon <b>fonksyon afin</b> se yon dwat. Ekwasyon li se <b>y = mx + c</b>:</p>
<ul><li><b>m</b> se <b>pant</b> lan (koyefisyan direktè): pant = varyasyon y ÷ varyasyon x = (y₂ − y₁)/(x₂ − x₁).</li><li><b>c</b> se <b>òdone alorijin</b> nan: kote dwat la koupe aks y a (lè x = 0).</li></ul>
<p>Pant pozitif: dwat la monte sot agoch ale adwat. Pant negatif: li desann. Pant 0: dwat orizontal.</p>
<h4>Soti nan konkrè pou rive nan desen: eskalye a</h4>
<p>Mache sou dwat la: pou chak pa ou fè sou bò dwat, konbyen pa ou monte? Si w avanse 3 epi ou monte 6, pant lan se 6 ÷ 3 = 2.</p>
<div class="ex"><b>Egzanp 1 (pant ak ekwasyon).</b> Yon dwat pase nan (1; 3) ak (4; 9). Jwenn ekwasyon li.<br>Pant m = (9 − 3)/(4 − 1) = 6/3 = 2.<br>y = 2x + c. Avèk (1; 3): 3 = 2 + c, kidonk c = 1.<br>Ekwasyon: <b>y = 2x + 1</b>.</div>
<div class="ex"><b>Egzanp 2 (trase yon dwat).</b> Trase y = −3x + 5.<br>m = −3 (li desann), c = 5. Tablo valè:<table><tr><th>x</th><td>0</td><td>1</td><td>2</td></tr><tr><th>y</th><td>5</td><td>2</td><td>−1</td></tr></table>Mete pwen (0; 5), (1; 2), (2; −1) yo epi relye yo ak yon règ.</div>
<div class="ex"><b>Egzanp 3 (lavi chak jou).</b> Yon taksi pran 50 G lè w monte, plis 25 G pou chak km. Pri P = 25d + 50.<br>Pant 25 = pri pou chak km; òdone alorijin 50 = pri depa a.<br>Pou 6 km: P = 25 × 6 + 50 = <b>200 G</b>. Sou grafik la, monte sot nan d = 6 rive sou dwat la, apre sa ale orizontal rive nan P = 200.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) Pou y = 4x − 7, pant lan se ___ epi òdone alorijin nan se ___.<br>(b) Yon dwat pase nan (0; 2) ak (3; 8). Pant = (8 − ___)/(3 − ___) = ___. Ekwasyon: y = ___.
<details><summary>Repons</summary>(a) Pant 4, òdone alorijin −7.<br>(b) (8 − 2)/(3 − 0) = 2, epi c = 2, kidonk y = 2x + 2.</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> kalkile varyasyon x ÷ varyasyon y. Pant lan toujou se «sa ki monte sou sa ki avanse»: varyasyon <b>y</b> anwo. Kenbe menm lòd pwen yo anwo kou anba.</div>`,
      quiz: [
        ["Ki pant y = 5x − 2?", ["−2", "2", "5", "−5"], 2, "Nan y = mx + c, pant lan se m, nonb ki miltipliye x la: 5."],
        ["Jwenn pant dwat ki pase nan (2; 1) ak (6; 9).", ["1/2", "2", "4", "8"], 1, "(9 − 1)/(6 − 2) = 8/4 = 2."],
        ["Ki òdone alorijin y = −2x + 7?", ["7", "−2", "2", "−7"], 0, "c = 7: dwat la koupe aks y a nan pwen (0; 7)."],
        ["Ki ekwasyon dwat ki gen pant 3 ak òdone alorijin −4?", ["y = −4x + 3", "y = 3x + 4", "y = 3x − 4", "y = 4x − 3"], 2, "y = mx + c avèk m = 3 ak c = −4 bay y = 3x − 4."],
        ["Ki pwen ki sou dwat y = 3x + 1?", ["(1; 3)", "(0; 3)", "(3; 9)", "(2; 7)"], 3, "Lè x = 2: 3 × 2 + 1 = 7. Lòt pwen yo pa verifye ekwasyon an."]
      ],
      explain: "Esplike sa m ak c vle di nan fòmil taksi a P = 25d + 50. Kijan grafik la ta ye si taksi a pa t pran anyen lè w monte?"
    },
    {
      id: "m6",
      t: "Ekwasyon dezyèm degre ak parabòl",
      s: "Rezoud pa faktorizasyon epi trase y = ax² + bx + c",
      goals: [
        "Mwen ka rezoud yon ekwasyon dezyèm degre pa faktorizasyon.",
        "Mwen ka jwenn rasin yo, aks simetri a ak somè yon parabòl.",
        "Mwen ka di si yon parabòl louvri anlè oswa anba dapre siy a."
      ],
      body: `<p>Yon <b>ekwasyon dezyèm degre</b> gen yon tèm x², tankou x² − 5x + 6 = 0. Pou rezoud li pa faktorizasyon, nou sèvi ak <b>règ pwodui nil</b> la: si A × B = 0, kidonk A = 0 oswa B = 0.</p>
<p>Koub <b>y = ax² + bx + c</b> rele yon <b>parabòl</b>.</p>
<ul><li>Si a &gt; 0, li gen fòm U epi li gen yon <b>minimòm</b>. Si a &lt; 0, li gen fòm ∩ epi li gen yon <b>maksimòm</b>.</li><li><b>Rasin</b> yo se kote li koupe aks x la (y = 0).</li><li><b>Aks simetri</b> a se dwat vètikal ki nan mitan rasin yo.</li><li><b>Somè</b> a chita sou aks simetri a.</li></ul>
<div class="ex"><b>Egzanp 1.</b> Rezoud x² − 5x + 6 = 0.<br>Faktorize: (x − 2)(x − 3) = 0.<br>Kidonk x − 2 = 0 oswa x − 3 = 0: <b>x = 2 oswa x = 3</b>.</div>
<div class="ex"><b>Egzanp 2.</b> Rezoud x² = 4x.<br>Mete tout bagay sou yon sèl bò: x² − 4x = 0.<br>Faktorize: x(x − 4) = 0, kidonk <b>x = 0 oswa x = 4</b>.<br>(Pa divize pa x: ou ta pèdi solisyon x = 0 an.)</div>
<div class="ex"><b>Egzanp 3 (grafik).</b> Trase y = x² − 2x − 3.<br>Tablo valè:<table><tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>y</th><td>5</td><td>0</td><td>−3</td><td>−4</td><td>−3</td><td>0</td><td>5</td></tr></table>Rasin: x² − 2x − 3 = (x − 3)(x + 1) = 0, kidonk x = 3 oswa x = −1.<br>Aks simetri: x = (−1 + 3) ÷ 2 = 1.<br>Somè: y = 1 − 2 − 3 = −4, kidonk <b>(1; −4)</b>, yon minimòm paske a = 1 &gt; 0.<br>Òdone alorijin: (0; −3). Remake valè y yo simetrik ozalantou x = 1.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) Rezoud x² + x − 12 = 0. Faktorize: (x + ___)(x − ___) = 0, kidonk x = ___ oswa x = ___.<br>(b) Pou y = x² − 6x + 8: rasin x = ___ ak x = ___; aks simetri x = ___; somè (___; ___).
<details><summary>Repons</summary>(a) (x + 4)(x − 3) = 0, kidonk x = −4 oswa x = 3.<br>(b) (x − 2)(x − 4) = 0: rasin 2 ak 4; aks x = 3; y = 9 − 18 + 8 = −1, kidonk somè (3; −1).</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> faktorize anvan ou gen 0 sou yon bò. Pou x² + x = 6, ekri x² + x − 6 = 0 anvan, apre sa (x + 3)(x − 2) = 0. Règ pwodui nil lan mache sèlman si yon bò egal 0.</div>`,
      quiz: [
        ["Rezoud x² − 7x + 10 = 0.", ["x = −2 oswa x = −5", "x = 2 oswa x = 5", "x = 1 oswa x = 10", "x = 7 oswa x = 10"], 1, "(x − 2)(x − 5) = 0, kidonk x = 2 oswa x = 5. Verifikasyon: 4 − 14 + 10 = 0 ✓."],
        ["Rezoud x² = 9x.", ["x = 9", "x = 3 oswa x = −3", "x = 0 oswa x = 9", "x = 0 oswa x = −9"], 2, "x² − 9x = 0 → x(x − 9) = 0 → x = 0 oswa x = 9. Si w divize pa x, ou pèdi x = 0."],
        ["Yon parabòl koupe aks x la nan x = −2 ak x = 6. Ki aks simetri li?", ["x = 2", "x = 4", "x = −2", "x = 8"], 0, "Nan mitan rasin yo: (−2 + 6) ÷ 2 = 2."],
        ["Dekri koub y = −x² + 4.", ["fòm U, minimòm nan (0; 4)", "fòm U, minimòm nan (0; −4)", "yon dwat", "fòm ∩, maksimòm nan (0; 4)"], 3, "a = −1, li negatif, kidonk parabòl la louvri anba epi li gen yon maksimòm. Lè x = 0, y = 4."],
        ["Ki somè y = x² − 4x + 3?", ["(1; 0)", "(2; 3)", "(2; −1)", "(−2; 15)"], 2, "Rasin: (x − 1)(x − 3), kidonk 1 ak 3; aks x = 2; y = 4 − 8 + 3 = −1. Somè (2; −1)."]
      ],
      explain: "Esplike poukisa x² = 4x gen de solisyon, e poukisa si w divize toude bò pa x ou jwenn yon move repons."
    },
    {
      id: "m7",
      t: "Teyorèm Pitagò",
      s: "Règ triyang rektang yo, ak resipwòk li",
      goals: [
        "Mwen ka sèvi ak teyorèm Pitagò pou jwenn yon kote ki manke nan yon triyang rektang.",
        "Mwen ka sèvi ak resipwòk la pou konnen si yon triyang rektang.",
        "Mwen ka rezoud pwoblèm lavi chak jou ak teyorèm Pitagò."
      ],
      body: `<p>Nan yon triyang rektang, kote ki pi long lan se <b>ipoteniz</b> la. Li anfas ang dwat la. Si ipoteniz la mezire c epi de lòt kote yo mezire a ak b:</p>
<p><b>a² + b² = c²</b></p>
<h4>Soti nan konkrè pou rive nan desen</h4>
<p>Trase yon triyang ki gen de kote 3 cm ak 4 cm ozalantou yon ang dwat. Mezire twazyèm kote a: 5 cm. Bati yon kare sou chak kote: 3² = 9, 4² = 16, 5² = 25. Epi 9 + 16 = 25: de ti kare yo ansanm ranpli gwo kare a.</p>
<p><b>Resipwòk:</b> si kote yon triyang verifye a² + b² = c² (c se kote ki pi long lan), kidonk triyang lan rektang. Bòs mason sèvi ak yon kòd 3-4-5 pou yo fè kwen ki byen dwat.</p>
<div class="ex"><b>Egzanp 1 (jwenn ipoteniz la).</b> De kote ang dwat la mezire 6 cm ak 8 cm.<br>c² = 6² + 8² = 36 + 64 = 100, kidonk c = √100 = <b>10 cm</b>.</div>
<div class="ex"><b>Egzanp 2 (jwenn yon lòt kote).</b> Ipoteniz la mezire 13 cm epi yon kote mezire 5 cm.<br>a² = 13² − 5² = 169 − 25 = 144, kidonk a = √144 = <b>12 cm</b>.</div>
<div class="ex"><b>Egzanp 3 (nechèl).</b> Yon nechèl 5 m apiye sou yon mi. Pye l a 1,4 m de mi an. Ki wotè li rive sou mi an?<br>h² = 5² − 1,4² = 25 − 1,96 = 23,04, kidonk h = √23,04 = <b>4,8 m</b>.</div>
<div class="ex"><b>Egzanp 4 (resipwòk).</b> Èske yon triyang ki gen kote 7, 24 ak 25 rektang?<br>7² + 24² = 49 + 576 = 625 = 25². <b>Wi.</b><br>Kote 6, 7, 9: 36 + 49 = 85, men 9² = 81. 85 ≠ 81, kidonk <b>non</b>.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) De kote ang dwat la mezire 9 cm ak 12 cm. c² = ___ + ___ = ___, kidonk c = ___ cm.<br>(b) Yon ekran rektangilè gen 40 cm lajè ak 30 cm wotè. Ki longè dyagonal li?
<details><summary>Repons</summary>(a) 81 + 144 = 225, c = 15 cm.<br>(b) 40² + 30² = 1 600 + 900 = 2 500, kidonk dyagonal la mezire 50 cm.</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> adisyone olye pou soustrè. Pou jwenn ipoteniz la, ou ADISYONE kare yo. Pou jwenn yon lòt kote, ou SOUSTRÈ nan kare ipoteniz la. Verifye: ipoteniz la dwe kote ki pi long lan.</div>`,
      quiz: [
        ["De kote ang dwat yon triyang rektang mezire 5 cm ak 12 cm. Jwenn ipoteniz la.", ["7 cm", "17 cm", "13 cm", "169 cm"], 2, "c² = 25 + 144 = 169, kidonk c = 13 cm."],
        ["Ipoteniz la mezire 10 cm epi yon kote mezire 6 cm. Jwenn lòt kote a.", ["8 cm", "4 cm", "16 cm", "√136 cm"], 0, "a² = 100 − 36 = 64, kidonk a = 8 cm. Nou soustrè paske n ap chèche yon kote ang dwat la."],
        ["Ki longè ki fòme yon triyang rektang?", ["4, 5, 6", "5, 6, 8", "2, 3, 4", "8, 15, 17"], 3, "8² + 15² = 64 + 225 = 289 = 17². Lòt yo pa mache, pa egzanp 25 + 36 = 61 ≠ 64."],
        ["Yon teren rektangilè gen 24 m longè ak 7 m lajè. Ki longè dyagonal li?", ["31 m", "25 m", "17 m", "√527 m"], 1, "24² + 7² = 576 + 49 = 625, epi √625 = 25 m."],
        ["Yon nechèl 2,6 m rive 2,4 m wotè sou yon mi. Ki distans ki genyen ant pye l ak mi an?", ["0,2 m", "3,5 m", "1 m", "5 m"], 2, "2,6² − 2,4² = 6,76 − 5,76 = 1, epi √1 = 1 m."]
      ],
      explain: "Esplike kijan yon bòs mason ka sèvi ak yon kòd ki gen ne nan 3 m, 4 m ak 5 m pou l verifye si yon kwen byen dwat. Ki teyorèm li itilize?"
    },
    {
      id: "m8",
      t: "Figi izometrik ak figi sanblab",
      s: "Menm fòm ak menm gwosè, oswa menm fòm nan yon lòt echèl",
      goals: [
        "Mwen ka fè diferans ant figi izometrik (ki ka monte youn sou lòt) ak figi sanblab.",
        "Mwen ka sèvi ak yon koyefisyan agrandisman pou jwenn yon longè nan figi sanblab.",
        "Mwen ka sèvi ak echèl yon kat oswa yon plan."
      ],
      body: `<p>Figi <b>izometrik</b> (yo di tou kongriyan) gen menm fòm AK menm gwosè. Tout kote ak ang ki koresponn yo egal. Si w mete yon papye kalk sou youn, li kouvri lòt la egzakteman (ou ka vire l oswa ranvèse l). De triyang izometrik si yo verifye youn nan ka sa yo: KKK, KAK, AKA/AAK, oswa ka triyang rektang yo (ipoteniz ak yon kote).</p>
<p>Figi <b>sanblab</b> gen menm fòm, men yo ka pa gen menm gwosè. Ang ki koresponn yo egal, epi kote ki koresponn yo pwopòsyonèl. Rapò sa a se <b>koyefisyan agrandisman oswa rediksyon</b> k = nouvo longè ÷ longè depa.</p>
<p>Yon <b>echèl</b> tankou 1 : 50 000 sou yon kat vle di 1 cm sou kat la reprezante 50 000 cm (= 500 m) nan reyalite.</p>
<div class="ex"><b>Egzanp 1 (triyang sanblab).</b> Yon triyang gen kote 3 cm, 4 cm ak 5 cm. Yon triyang ki sanble avè l gen pi piti kote ki mezire 9 cm. Jwenn lòt kote li yo.<br>Koyefisyan k = 9 ÷ 3 = 3.<br>Lòt kote yo: 4 × 3 = <b>12 cm</b> ak 5 × 3 = <b>15 cm</b>.</div>
<div class="ex"><b>Egzanp 2 (kat).</b> Yon kat gen echèl 1 : 50 000. De vil a 6 cm youn de lòt sou kat la.<br>Distans reyèl = 6 × 50 000 = 300 000 cm = 3 000 m = <b>3 km</b>.<br>Nan lòt sans lan: 7,5 km = 750 000 cm, epi 750 000 ÷ 50 000 = <b>15 cm</b> sou kat la.</div>
<div class="ex"><b>Egzanp 3 (lonbraj).</b> Menm lè a nan jounen an, yon poto 2 m fè yon lonbraj 3 m epi yon pyebwa fè yon lonbraj 12 m. De triyang yo sanblab.<br>k = 12 ÷ 3 = 4, kidonk pyebwa a mezire 2 × 4 = <b>8 m</b>.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) Yon plan gen echèl 1 : 200. Yon chanm mezire 4,5 cm sou 3 cm sou plan an. Vrè gwosè: 4,5 × 200 = ___ cm = ___ m, epi 3 × 200 = ___ cm = ___ m.<br>(b) Rektang A mezire 4 cm sou 6 cm. Rektang B sanble avè l, epi ti kote li mezire 10 cm. k = ___, kidonk gwo kote a mezire ___ cm.
<details><summary>Repons</summary>(a) 900 cm = 9 m ak 600 cm = 6 m.<br>(b) k = 10 ÷ 4 = 2,5; gwo kote = 6 × 2,5 = 15 cm.</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> mete move kote yo ansanm. Mete pi piti a ak pi piti a, pi long lan ak pi long lan (oswa kote ki anfas ang ki egal yo). Fè atansyon tou lè w ap konvèti inite yo: 1 m = 100 cm epi 1 km = 100 000 cm.</div>`,
      quiz: [
        ["Figi izometrik genyen…", ["menm fòm ak menm gwosè", "menm fòm sèlman", "menm gwosè sèlman", "menm perimèt sèlman"], 0, "Izometrik vle di menm fòm ak menm gwosè egzakteman. Sanblab vle di menm fòm sèlman."],
        ["Yon kat gen echèl 1 : 25 000. De kote a 8 cm youn de lòt sou kat la. Ki distans reyèl la?", ["20 km", "2 km", "0,2 km", "200 km"], 1, "8 × 25 000 = 200 000 cm = 2 000 m = 2 km."],
        ["Yo agrandi yon rektang 5 cm sou 8 cm pou kote 5 cm lan vin 15 cm. Kisa kote 8 cm lan vin ye?", ["18 cm", "16 cm", "24 cm", "40 cm"], 2, "k = 15 ÷ 5 = 3, kidonk 8 × 3 = 24 cm. Ajoute 10 (pou jwenn 18) pa bon: nan figi sanblab, nou miltipliye."],
        ["Triyang A gen ang 50°, 60° ak 70°. Triyang B sanble avè l. Ki ang B genyen?", ["100°, 120°, 140°", "50°, 60°, 70°", "25°, 30°, 35°", "50°, 65°, 65°"], 1, "Figi sanblab gen ang ki koresponn ki egal. Ang yo pa chanje ak koyefisyan an (epi sòm yo dwe 180°)."],
        ["Yon plan gen echèl 1 : 100. Yon vrè mi mezire 6 m. Ki longè li sou plan an?", ["60 cm", "0,6 cm", "600 cm", "6 cm"], 3, "6 m = 600 cm, epi 600 ÷ 100 = 6 cm."]
      ],
      explain: "Esplike diferans ant figi izometrik ak figi sanblab, avèk yon egzanp chak bagay ozalantou w (foto, kat, mozayik…)."
    },
    {
      id: "m9",
      t: "Volim ak sipèfisi: piramid, kòn ak esfè",
      s: "Mezire solid ki gen pwent oswa ki won",
      goals: [
        "Mwen ka kalkile volim yon piramid, yon kòn ak yon esfè.",
        "Mwen ka kalkile sipèfisi total yon piramid, yon kòn ak yon esfè.",
        "Mwen ka chwazi ant wotè a ak jeneratris la (wotè kouche a)."
      ],
      body: `<p>Fòmil yo (r = reyon, h = wotè, l = jeneratris oswa wotè kouche):</p>
<table><tr><th>Solid</th><th>Volim</th><th>Sipèfisi</th></tr>
<tr><td>Piramid</td><td>⅓ × sipèfisi baz × h</td><td>baz + sipèfisi tout fas triyangilè yo</td></tr>
<tr><td>Kòn</td><td>⅓πr²h</td><td>lateral: πrl; total: πrl + πr²</td></tr>
<tr><td>Esfè</td><td>4/3 πr³</td><td>4πr²</td></tr></table>
<h4>Soti nan konkrè pou rive nan desen: poukisa ⅓?</h4>
<p>Plen yon kòn ak dlo oswa sab, epi vide l nan yon silenn ki gen menm baz ak menm wotè. Fòk ou vide 3 kòn egzakteman pou plen silenn nan. Kidonk kòn nan se ⅓ silenn nan: ⅓πr²h. Se menm bagay la pou yon piramid ak yon pris.</p>
<p>Nan yon kòn, h, r ak l fòme yon triyang rektang, kidonk l² = r² + h² (Pitagò).</p>
<div class="ex"><b>Egzanp 1 (piramid).</b> Yon piramid ki gen baz kare gen yon baz 6 cm sou 6 cm ak yon wotè 4 cm. Wotè chak fas triyangilè se 5 cm (paske 3² + 4² = 5²).<br>Volim = ⅓ × 36 × 4 = <b>48 cm³</b>.<br>Sipèfisi total = baz + 4 triyang = 36 + 4 × (½ × 6 × 5) = 36 + 60 = <b>96 cm²</b>.</div>
<div class="ex"><b>Egzanp 2 (kòn).</b> Yon kòn gen r = 3 cm ak h = 4 cm, kidonk l = 5 cm.<br>Volim = ⅓ × π × 3² × 4 = 12π ≈ <b>37,7 cm³</b>.<br>Sipèfisi lateral = π × 3 × 5 = 15π ≈ 47,1 cm². Sipèfisi total = 15π + 9π = 24π ≈ <b>75,4 cm²</b>.</div>
<div class="ex"><b>Egzanp 3 (esfè).</b> Yon boul gen yon reyon 6 cm.<br>Volim = 4/3 × π × 6³ = 4/3 × π × 216 = 288π ≈ <b>904,8 cm³</b>.<br>Sipèfisi = 4 × π × 6² = 144π ≈ <b>452,4 cm²</b>.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) Yon kòn gen r = 6 cm ak h = 8 cm. Jeneratris l = √(36 + 64) = ___ cm. Volim = ⅓ × π × ___ × 8 = ___π cm³. Sipèfisi lateral = π × 6 × ___ = ___π cm².<br>(b) Yon demi-esfè gen yon reyon 3 cm. Volim = ½ × 4/3 × π × 27 = ___π cm³.
<details><summary>Repons</summary>(a) l = 10 cm; volim = 96π ≈ 301,6 cm³; sipèfisi lateral = 60π ≈ 188,5 cm².<br>(b) 18π ≈ 56,5 cm³.</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> bliye ⅓ la pou piramid ak kòn; sèvi ak jeneratris l nan fòmil volim nan (volim nan bezwen wotè h); ekri cm² pou yon volim. Volim mezire an cm³, sipèfisi an cm².</div>`,
      quiz: [
        ["Yon piramid gen yon baz 30 cm² ak yon wotè 9 cm. Ki volim li?", ["270 cm³", "135 cm³", "39 cm³", "90 cm³"], 3, "⅓ × 30 × 9 = 90 cm³. 270 se lè w bliye ⅓ la."],
        ["Ki fòmil ki bay volim yon kòn?", ["πr²h", "πrl", "⅓πr²h", "4/3 πr³"], 2, "Yon kòn se yon tyè yon silenn ki gen menm baz ak menm wotè: ⅓πr²h."],
        ["Ki sipèfisi yon esfè ki gen reyon 3 cm?", ["36π cm²", "12π cm²", "9π cm²", "27π cm²"], 0, "4πr² = 4 × π × 9 = 36π cm²."],
        ["Yon kòn gen reyon 5 cm ak jeneratris 13 cm. Ki sipèfisi lateral li?", ["25π cm²", "130π cm²", "169π cm²", "65π cm²"], 3, "πrl = π × 5 × 13 = 65π cm²."],
        ["Yon kòn gen reyon 5 cm ak jeneratris 13 cm. Ki volim li?", ["325π cm³", "100π cm³", "300π cm³", "108⅓π cm³"], 1, "Anvan, h = √(13² − 5²) = √144 = 12 cm. Volim = ⅓ × π × 25 × 12 = 100π cm³. Si w sèvi ak 13 olye de 12, ou jwenn move repons 108⅓π."]
      ],
      explain: "Esplike, ak eksperyans sab oswa dlo a, poukisa fòmil volim kòn nan gen ⅓ ladan l. Poukisa nou bezwen wotè a e non jeneratris la?"
    },
    {
      id: "m10",
      t: "Estatistik ak pwobabilite",
      s: "Mwayèn, dyagram ak chans",
      goals: [
        "Mwen ka kalkile mwayèn, medyàn, mòd ak etandi yon seri done.",
        "Mwen ka li epi fè yon dyagram pwen ak yon dyagram tij-fèy.",
        "Mwen ka kalkile pwobabilite yon evènman senp."
      ],
      body: `<p><b>Valè santral</b> yo dekri mitan yon seri done:</p>
<ul><li><b>Mwayèn</b> = sòm valè yo ÷ kantite valè.</li><li><b>Medyàn</b> = valè ki nan mitan an, apre ou fin ranje seri a (si kantite a pè, mwayèn de valè ki nan mitan yo).</li><li><b>Mòd</b> = valè ki parèt pi souvan an.</li><li><b>Etandi</b> = pi gwo valè − pi piti valè (li mezire jan done yo gaye).</li></ul>
<div class="ex"><b>Egzanp 1.</b> Nòt nan yon ti egzamen: 6, 9, 7, 9, 4, 8, 9, 6.<br>Ranje: 4, 6, 6, 7, 8, 9, 9, 9 (8 valè).<br>Mwayèn = 58 ÷ 8 = <b>7,25</b>. Medyàn = (7 + 8) ÷ 2 = <b>7,5</b>. Mòd = <b>9</b>. Etandi = 9 − 4 = <b>5</b>.</div>
<h4>Dyagram pwen</h4>
<p>Gòl yo make nan 10 match foutbòl: chak • se yon match.</p>
<table><tr><th>Gòl</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>Match</th><td>• •</td><td>• • • •</td><td>• • •</td><td>•</td></tr></table>
<p>Mòd = 1 gòl. Ou wè fòm done yo yon sèl kou.</p>
<div class="ex"><b>Egzanp 2 (tij-fèy).</b> Laj 10 moun: 23, 25, 31, 34, 34, 38, 42, 45, 47, 51.<table><tr><th>Tij</th><th>Fèy</th></tr><tr><td>2</td><td>3 5</td></tr><tr><td>3</td><td>1 4 4 8</td></tr><tr><td>4</td><td>2 5 7</td></tr><tr><td>5</td><td>1</td></tr></table>Lejann: 2 | 3 vle di 23.<br>Medyàn = (5yèm + 6yèm valè) ÷ 2 = (34 + 38) ÷ 2 = <b>36</b>. Mòd = <b>34</b>. Etandi = 51 − 23 = <b>28</b>. Mwayèn = 370 ÷ 10 = <b>37</b>.</div>
<h4>Pwobabilite</h4>
<p>Lè tout rezilta yo gen menm chans: <b>P(evènman) = kantite rezilta favorab ÷ kantite total rezilta</b>. Yon pwobabilite toujou ant 0 (enposib) ak 1 (sèten). P(pa A) = 1 − P(A).</p>
<div class="ex"><b>Egzanp 3.</b> Yon sak gen 3 bi wouj, 5 bi ble ak 2 bi vèt (10 an tout). Ou pran youn san gade.<br>P(ble) = 5/10 = <b>1/2</b>. P(pa vèt) = 8/10 = <b>4/5</b>.<br>Ou voye yon zo ki byen balanse: P(nonb premye) = P(2, 3 oswa 5) = 3/6 = <b>1/2</b>.</div>
<div class="try"><b>Se tou pa w.</b><br>(a) Done: 12, 15, 15, 18, 20. Mwayèn = ___ ÷ 5 = ___. Medyàn = ___. Mòd = ___. Etandi = ___.<br>(b) Ou chwazi yon lèt nan mo HAITI san gade. P(I) = ___.
<details><summary>Repons</summary>(a) Mwayèn = 80 ÷ 5 = 16; medyàn 15; mòd 15; etandi 8.<br>(b) 2 lèt sou 5 se I, kidonk P(I) = 2/5.</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> chèche medyàn nan san ranje done yo anvan. Toujou mete valè yo nan lòd. Si kantite valè yo pè, pran mwayèn de valè ki nan mitan yo.</div>`,
      quiz: [
        ["Ki mwayèn 3, 5, 8, 10, 14?", ["10", "8", "5", "40"], 1, "Sòm = 40, epi 40 ÷ 5 = 8."],
        ["Ki medyàn 2, 9, 4, 7, 5, 8?", ["4,5", "5", "6", "7"], 2, "Ranje: 2, 4, 5, 7, 8, 9. De valè nan mitan yo se 5 ak 7, kidonk medyàn nan se 6."],
        ["Ki mòd 3, 4, 4, 6, 6, 6, 9?", ["4", "6", "5,4", "9"], 1, "6 parèt twa fwa, plis pase nenpòt lòt valè."],
        ["Ou voye yon zo ki byen balanse. Ki pwobabilite pou w jwenn yon nonb ki pi gran pase 4?", ["1/6", "1/2", "2/3", "1/3"], 3, "Rezilta favorab: 5 ak 6, kidonk 2/6 = 1/3."],
        ["Nan yon dyagram tij-fèy ki gen lejann 4 | 7 = 47, ki valè liy 5 | 0 3 8 la montre?", ["50, 53, 58", "5, 0, 3, 8", "0,5; 0,3; 0,8", "5, 3, 8"], 0, "Tij la bay dizèn yo epi chak fèy bay inite yo: 50, 53 ak 58."]
      ],
      explain: "Esplike nan ki ka medyàn nan reprezante yon seri done pi byen pase mwayèn nan. Envante yon ti seri ki gen yon valè ki gwo anpil pou montre sa."
    }
  ]
};
