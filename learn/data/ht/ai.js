DATA.ai = {
  units: [
    {
      id: "a1",
      t: "Kisa IA ye?",
      s: "Règ oswa aprann ak done, ak IA ou deja itilize chak jou",
      goals: [
        "Mwen ka eksplike diferans ant yon pwogram ki swiv règ ak yon sistèm ki aprann ak done.",
        "Mwen ka nonmen omwen kat zouti nou itilize chak jou ki gen IA ladan yo, epi di kisa chak fè.",
        "Mwen ka eksplike IA se yon zouti moun fè, se pa yon moun ki reflechi."
      ],
      body: `<p><b>Entèlijans atifisyèl (IA)</b> se non nou bay sistèm enfòmatik ki fè travay nou konn mete sou kont lespri moun: rekonèt figi, konprann lè moun ap pale, tradui, rekòmande, reponn kesyon. IA pa "reflechi" ni li pa "santi" anyen tankou yon moun. Se yon zouti moun konstwi, ak matematik ak anpil egzanp.</p>
<h4>De fason pou fè yon òdinatè fè yon travay</h4>
<table>
<tr><th></th><th>Règ (pwogram klasik)</th><th>Aprann ak done (aprantisaj otomatik)</th></tr>
<tr><td>Kijan sa mache</td><td>Yon pwogramè ekri chak etap: "SI sa rive, LÈ SA A fè sa".</td><td>Nou montre òdinatè a anpil egzanp, epi li jwenn modèl yo pou kont li.</td></tr>
<tr><td>Bon pou</td><td>Travay klè ki gen règ egzat: yon kalkilatris, yon orè, total frè lekòl.</td><td>Travay ki pa klè, ki difisil pou dekri ak règ: rekonèt yon vwa, yon chat sou yon foto, ekriti moun.</td></tr>
<tr><td>Erè</td><td>Sèlman si règ yo pa bon.</td><td>Li ka twonpe l menm lè li sanble sèten, sitou sou ka ki pa sanble ak egzanp li te aprann yo.</td></tr>
</table>
<p>Pifò IA jodi a sèvi ak <b>aprantisaj otomatik</b> (an angle <i>machine learning</i>): yo aprann ak done olye yo swiv sèlman règ moun ekri ak men yo. Yon <b>algorit</b> se yon lis etap pou rezoud yon pwoblèm. Yon <b>modèl</b> se sa nou jwenn apre yon algorit aprantisaj fin etidye done yo.</p>
<div class="ex"><b>Egzanp 1: règ</b><br>Yon pwogram deside si yon elèv pase: SI mwayèn li se 5 sou 10 oswa plis, LÈ SA A "pase", SINON "double". Se yon moun ki ekri règ la. Òdinatè a pa aprann anyen tou nèf; li jis swiv règ la.</div>
<div class="ex"><b>Egzanp 2: aprann ak done</b><br>Klavye yon telefòn pwopoze pwochen mo ou pral ekri. Pèsonn pa ekri yon règ pou chak fraz. Sistèm nan etidye yon gwo kantite tèks epi li aprann ki mo ki konn vin apre lòt: apre "Bon", li ka pwopoze "maten".</div>
<h4>IA nan lavi chak jou</h4>
<ul>
<li><b>Kat ak GPS</b>: yo estime blokis ak wout ki pi rapid gras ak deplasman anpil telefòn.</li>
<li><b>Tradiksyon</b>: fè yon fraz pase soti nan franse rive nan angle (oswa nan kreyòl) apre yo fin etidye plizyè milyon fraz ki te deja tradui.</li>
<li><b>Rekòmandasyon</b>: aplikasyon videyo ak mizik pwopoze sa pou w gade apre, dapre sa ou menm ak lòt moun ki sanble w te chwazi.</li>
<li><b>Asistan vokal</b>: yo chanje vwa w an tèks, yo devine sa ou vle, epi yo reponn.</li>
<li><b>Filt kont spam</b>: yo mete mesaj ki sanble move yo nan yon dosye apa.</li>
<li><b>Aplikasyon foto</b>: yo jwenn figi moun oswa yo regwoupe foto yo dapre kote yo te pran yo.</li>
</ul>
<div class="try"><b>Pa w kounye a</b><br>Di si chak travay pi bon ak <b>règ</b> oswa ak <b>aprann ak done</b>:<br>a) Adisyone pri 3 atik nan yon boutik.<br>b) Rekonèt ki zwazo ki sou yon foto.<br>c) Konvèti 100 goud nan yon lòt lajan ak yon to fiks.<br>d) Konprann yon moun k ap pale vit ak anpil bri bò kote l.
<details><summary>Repons</summary>a) Règ (kalkil egzat). b) Done (zwazo yo parèt diferan sou chak foto). c) Règ (yon sèl fòmil fiks). d) Done (vwa ak bri chanje twòp pou nou ta ekri yon règ pou chak ka).</details></div>
<div class="tip"><b>Konsèy:</b> "Entèlijan" pa vle di "toujou gen rezon". IA fò anpil sou modèl ki nan done antrènman li, men li ka fèb andeyò yo. Toujou mande: ak ki done li te aprann?</div>`,
      quiz: [
        ["Ki fraz ki pi byen dekri entèlijans atifisyèl?", ["Yon òdinatè ki gen santiman tankou moun", "Sistèm enfòmatik ki fè travay ki mande panse moun, souvan lè yo aprann ak done", "Nenpòt machin ki sèvi ak kouran", "Yon robo ki sanble ak yon moun"], 1, "IA sèvi pou rekonèt, prevwa, tradui... Li pa bezwen yon kò, e li pa gen santiman."],
        ["Yon kalkilatris fè 25 + 17. Ki kalite sistèm sa a ye?", ["Aprantisaj otomatik", "Yon asistan vokal", "Yon pwogram ak règ", "Yon sistèm rekòmandasyon"], 2, "Adisyon swiv règ egzat pwogramè yo ekri. Li pa bezwen aprann ak egzanp."],
        ["Poukisa yo sèvi ak aprantisaj otomatik pou rekonèt ekriti moun?", ["Paske chak moun ekri yon fason diferan, e li difisil pou dekri sa ak règ egzat", "Paske papye pi bon mache", "Paske règ yo entèdi", "Paske òdinatè pa konn swiv règ"], 0, "Ekriti chanje anpil; li pi fasil pou aprann modèl yo ak anpil egzanp."],
        ["Yon aplikasyon mizik pwopoze w yon nouvo chante. Kisa li gen chans itilize?", ["Yon orè fiks", "Sèlman yon chif o aza", "Yon kalkilatris", "Modèl nan sa ou menm ak lòt moun ki tankou w te chwazi anvan"], 3, "Sistèm rekòmandasyon aprann ak chwa anpil itilizatè te fè anvan."],
        ["Ki fraz ki vre?", ["IA toujou gen rezon paske se yon òdinatè", "IA ka fè erè, sitou sou ka ki pa sanble ak done antrènman li", "IA aprann san okenn done", "IA egziste sèlman nan fim"], 1, "IA aprann modèl nan done. Lè yon ka diferan anpil ak egzanp li yo, li ka twonpe l."]
      ],
      explain: "Eksplike yon ti kouzen w diferans ant yon òdinatè ki swiv règ ak yon òdinatè ki aprann ak egzanp. Bay yon egzanp nan lavi chak jou pou chak."
    },
    {
      id: "a2",
      t: "Kijan machin aprann",
      s: "Done, modèl, antrènman ak tès, epi ou menm ou jwe wòl algorit la",
      goals: [
        "Mwen ka dekri etap aprantisaj otomatik yo: ranmase done, antrene, teste, itilize.",
        "Mwen ka eksplike poukisa nou teste yon modèl ak egzanp li poko janm wè.",
        "Mwen ka klase egzanp ak men m, ak karakteristik senp, tankou yon modèl."
      ],
      body: `<p>Aprantisaj otomatik sanble yon ti jan ak lè w ap aprann rekonèt yon mango ki mi: apre w fin wè anpil mango, epi yo di w "mi" oswa "pa mi", ou remake siy yo (koulè, si li mou, sant li). Òdinatè a fè yon bagay ki sanble, men ak chif.</p>
<h4>Etap yo</h4>
<ol>
<li><b>Ranmase done</b>: anpil egzanp. Chak egzanp gen <b>karakteristik</b> (siy nou ka mezire) epi souvan yon <b>etikèt</b> (bon repons lan).</li>
<li><b>Antrene</b>: algorit la chèche <b>modèl</b> (rapò ki repete) ki mare karakteristik yo ak etikèt yo. Rezilta a se yon <b>modèl</b> IA.</li>
<li><b>Teste</b>: nou bay modèl la nouvo egzanp li poko <b>janm wè</b>, epi nou konte konbyen li reponn byen. Konsa nou konnen si li vrèman aprann oswa si li jis aprann pa kè.</li>
<li><b>Itilize epi amelyore</b>: modèl la fè prediksyon. Moun tcheke erè li yo epi yo ajoute pi bon done.</li>
</ol>
<div class="ex"><b>Egzanp 1: yon filt kont spam</b><br>Done: 10 000 mesaj, chak gen etikèt "spam" oswa "pa spam". Karakteristik: èske li gen "ou genyen", anpil lyen, yon moun ou pa konnen ki voye l? Antrènman: modèl la aprann "ou genyen" ak anpil lyen souvan vle di spam. Tès: sou 2 000 nouvo mesaj, li gen rezon 1 900 fwa, kidonk <b>presizyon</b> li se 1 900 / 2 000 = 95%.</div>
<div class="ex"><b>Egzanp 2: poukisa nou teste ak nouvo done</b><br>Yon elèv aprann repons egzamen ane pase a pa kè san li pa konprann. Sou ansyen egzamen an: 100%. Sou yon nouvo egzamen: 40%. Yon modèl ka fè menm bagay la. Se poutèt sa nou toujou kenbe yon pati nan done yo apa pou tès la.</div>
<h4>Bon done enpòtan</h4>
<p>Yon modèl ka aprann sèlman sa ki nan done li yo. Si done yo twò piti, si etikèt yo pa bon, oswa si yo montre yon sèl kalite egzanp, modèl la ap fè plis erè. Move done bay move rezilta.</p>
<div class="try"><b>Pa w kounye a: se ou ki algorit la</b><br>Done antrènman (fwi, karakteristik, etikèt):<br>
<table><tr><th>Fwi</th><th>Koulè</th><th>Mou?</th><th>Etikèt</th></tr>
<tr><td>1</td><td>jòn-zoranj</td><td>wi</td><td>mi</td></tr>
<tr><td>2</td><td>vèt</td><td>non</td><td>pa mi</td></tr>
<tr><td>3</td><td>jòn-zoranj</td><td>wi</td><td>mi</td></tr>
<tr><td>4</td><td>vèt</td><td>non</td><td>pa mi</td></tr>
<tr><td>5</td><td>vèt-jòn</td><td>yon ti kras</td><td>pa mi</td></tr>
<tr><td>6</td><td>zoranj</td><td>wi</td><td>mi</td></tr></table>
Sou papye: 1) Ekri yon règ ki mache pou tout 6 egzanp yo. 2) Sèvi ak règ ou a pou bay etikèt fwi tès sa yo: A (zoranj, mou), B (vèt, di), C (jòn-zoranj, pa mou). 3) Ki fwi tès ki pi difisil, e ki lòt done ki ta ede w?
<details><summary>Repons</summary>1) Egzanp règ: "Si li mou EPI li jòn-zoranj oswa zoranj, li mi; si se pa sa, li pa mi." 2) A: mi. B: pa mi. C: règ ou a di "pa mi", men ka sa a pa t janm parèt nan antrènman an, kidonk ou pa sèten. 3) C pi difisil. Plis egzanp fwi jòn-zoranj ki pa mou (ak vrè etikèt yo), oswa yon nouvo karakteristik tankou sant, ta ede. Se egzakteman pwoblèm vrè modèl yo genyen devan ka ki pa abityèl.</details></div>
<div class="tip"><b>Erè moun konn fè:</b> kwè yon bon nòt sou done antrènman yo pwouve modèl la bon. Se sèlman rezilta sou <b>nouvo</b> done tès ki ka montre sa.</div>`,
      quiz: [
        ["Nan aprantisaj otomatik, kisa yon etikèt ye?", ["Mak òdinatè a", "Bon repons ki mare ak yon egzanp antrènman", "Koulè ekran an", "Non pwogramè a"], 1, "Etikèt tankou \"spam\" oswa \"mi\" bay algorit la bon repons lan pandan antrènman an."],
        ["Poukisa nou teste yon modèl ak egzanp li poko janm wè?", ["Pou fè òdinatè a mache pi vit", "Paske done antrènman yo toujou fo", "Pou verifye li aprann modèl jeneral, li pa jis aprann pa kè", "Paske lalwa mande sa"], 2, "Bon rezilta sou nouvo done montre modèl la konn jeneralize, tankou yon elèv ki konprann toutbon."],
        ["Yon modèl gen rezon sou 45 egzanp tès sou 50. Ki presizyon li?", ["90%", "45%", "95%", "5%"], 0, "45 / 50 = 0,9 = 90%."],
        ["Ki done ki ta pwobableman bay PI MOVE modèl pou rekonèt mango ki mi?", ["2 000 foto mango nan tout etap, ak bon etikèt", "1 000 foto ki soti nan plizyè mache ak plizyè limyè", "Foto kiltivatè ki gen eksperyans te bay etikèt", "20 foto, tout se mango vèt, kèk ladan yo gen move etikèt"], 3, "Twò piti egzanp, yon sèl kalite, ak move etikèt: modèl la pa ka aprann vrè modèl la."],
        ["Kisa yon karakteristik ye?", ["Yon siy nou ka mezire pou fè yon prediksyon, tankou koulè oswa gwosè", "Repons final modèl la", "Yon kalite ekran", "Yon piblisite"], 0, "Karakteristik se sa modèl la itilize pou jwenn modèl yo."]
      ],
      explain: "Sèvi ak aktivite mango a pou eksplike kat etap aprantisaj otomatik yo, ak poukisa li enpòtan pou teste ak nouvo egzanp."
    },
    {
      id: "a3",
      t: "Chatbot ak gwo modèl langaj",
      s: "Prevwa pwochen mo a, ak poukisa yon chatbot ka sanble sèten epi li twonpe l",
      goals: [
        "Mwen ka eksplike an mo senp kijan yon gwo modèl langaj ekri tèks lè li prevwa pwochen mo ki gen plis chans vini.",
        "Mwen ka eksplike kisa yon \"alisinasyon\" ye ak poukisa sa rive.",
        "Mwen ka bay sitiyasyon kote mwen oblije verifye repons yon chatbot."
      ],
      body: `<p>Yon <b>chatbot</b> se yon pwogram ou ka pale avè l nan lang nòmal. Anpil chatbot jodi a mache ak yon <b>gwo modèl langaj</b> (an angle <i>LLM</i>): yon modèl yo antrene ak yon kantite tèks ki soti nan liv, sit entènèt ak lòt sous.</p>
<h4>Kijan li ekri: li prevwa pwochen mo a</h4>
<p>Pandan antrènman an, modèl la jwe "devine pwochen mo a" plizyè milya fwa. Li aprann ki mo (oswa ki moso mo) ki gen chans vini apre lòt. Lè w poze l yon kesyon, li konstwi repons lan moso pa moso, chak fwa li chwazi yon kontinyasyon ki gen chans, dapre tout sa ki vin anvan.</p>
<div class="ex"><b>Egzanp 1: devine pwochen mo a</b><br>"Kapital Ayiti se ..." Mo ki gen plis chans vini apre a se "Pòtoprens", paske fraz sa a parèt anpil fwa nan tèks antrènman yo. Isit la, sa ki gen chans ak sa ki vre se menm bagay.</div>
<div class="ex"><b>Egzanp 2: yon alisinasyon</b><br>Yon elèv mande yon chatbot "twa liv yo ekri sou istwa ti bouk mwen an". Modèl la bay twa tit ak non otè ak ane. Yo sanble vre, men elèv la pa jwenn yo okenn kote: se modèl la ki envante yo. Yon tèks ki <b>sonnen byen</b> pa toujou <b>vre</b>.</div>
<h4>Poukisa yon chatbot ka twonpe l avèk asirans</h4>
<ul>
<li>Yo fè modèl la pou li bay tèks ki sanble kòrèk, se pa pou li verifye fè nan yon baz done.</li>
<li>Done antrènman li yo gen erè, twou ak enfòmasyon ki fin vye; li ka pa konnen anpil bagay sou ti kote oswa sou sa ki fèk pase.</li>
<li>Souvan li pale ak menm ton sèten an, kit li gen rezon kit li pa genyen.</li>
<li>Yon ti chanjman nan fason w poze kesyon an ka chanje repons lan.</li>
</ul>
<p>Lè li envante yon fè, yon sitasyon, yon sous, yon chif oswa yon evènman, nou rele sa yon <b>alisinasyon</b>. Gen chatbot ki ka chèche sou entènèt oswa montre sous yo, sa ede, men ou toujou oblije verifye sous sa yo ou menm.</p>
<p>Chatbot yo rete itil anpil: eksplike yon nosyon yon lòt jan, bay egzèsis, ede w òganize lide w, oswa pwopoze yon premye bouyon ou menm ou amelyore apre.</p>
<div class="try"><b>Pa w kounye a</b><br>Pou chak demann, di si ou ka aksepte repons chatbot la jan l ye a, oswa si ou dwe verifye l:<br>a) "Ban m 5 lide pou yon pwojè foire syans."<br>b) "Kisa minis Edikasyon an te di yè?"<br>c) "Ban m dat egzak ak paj yon sitasyon sou Desalin."<br>d) "Eksplike m fotosentèz pi senp."
<details><summary>Repons</summary>a) Li bon kòm lide; se ou ki chwazi epi verifye si yo posib e si yo pa danjere. b) Fòk ou verifye: nouvèl ki fèk pase ka manke oswa yo ka envante. c) Fòk ou verifye byen: dat, sitasyon ak nimewo paj egzak se alisinasyon ki rive souvan. d) An jeneral li itil, men konpare ak liv lekòl ou pou w sèten.</details></div>
<div class="tip"><b>Konsèy:</b> Plis repons lan presi (non, chif, dat, sitasyon, referans, lwa, medikaman), plis ou dwe verifye l ak yon sous ou ka fè konfyans.</div>`,
      quiz: [
        ["Kijan yon gwo modèl langaj bay yon repons?", ["Chak fwa li chèche sèl bon repons lan nan yon gwo baz done", "Li prevwa moso tèks ki gen chans vini apre, youn apre lòt, dapre sa li te aprann", "Yon moun tape chak repons an dirèk", "Li kopye premye sit entènèt li jwenn"], 1, "Gwo modèl langaj ekri tèks lè yo prevwa pwochen mo ki gen chans vini, san rete."],
        ["Kisa yon \"alisinasyon\" ye nan IA?", ["Lè ekran an ap tranble", "Lè IA refize reponn", "Lè IA bay enfòmasyon li envante ki sanble vre", "Lè IA pale ak yon vwa"], 2, "Yon alisinasyon se yon bagay ki fo, tankou yon sous envante, li prezante tankou si se vre."],
        ["Poukisa yon chatbot ka sanble sèten epi li twonpe l?", ["Yo antrene l pou li bay tèks ki sanble kòrèk, se pa pou li verifye chak fè", "Li bay manti espre pou pran w nan pyèj", "Òdinatè pa konn ekri fraz", "Li toujou konnen lè li twonpe l"], 0, "Tèks ki koule byen e ki sanble sèten se sa modèl la aprann fè; asirans pa yon prèv."],
        ["Ki repons chatbot ki pi bezwen verifye?", ["Yon lis lide pou yon powèm", "Yon eksplikasyon pi senp pou yon mo", "Yon tit li pwopoze pou istwa w", "Yon sitasyon ak non otè a, dat la ak paj la"], 3, "Sitasyon, dat ak referans egzak fasil pou envante, fòk ou verifye yo."],
        ["Yon chatbot ba w yon lyen pou yon sous. Kisa pou w fè?", ["Kwè l, paske li bay yon lyen", "Louvri sous la epi verifye li egziste e li di vrèman sa chatbot la di a", "Pa janm gade okenn lyen", "Kopye l nan devwa w san w pa li l"], 1, "Yon sous ka fo, yo ka mal konprann li, oswa yo ka envante l. Louvri l epi li l ou menm."]
      ],
      explain: "Eksplike yon zanmi kijan yon chatbot ekri repons li yo, epi ba l de règ pou l konnen ki lè pou l verifye sa li di."
    },
    {
      id: "a4",
      t: "Sèvi ak IA byen",
      s: "Bon konsiy, mande eksplikasyon, IA kòm titè, ak onètete lekòl",
      goals: [
        "Mwen ka ekri yon konsiy klè ki bay kontèks la, travay la ak fòma mwen vle a.",
        "Mwen ka sèvi ak IA pou m konprann epi pou m pratike, pa pou l fè travay mwen pou mwen.",
        "Mwen ka eksplike règ onètete lekòl mwen ak ki lè mwen dwe di mwen te sèvi ak IA."
      ],
      body: `<p>Yon <b>konsiy</b> (an angle <i>prompt</i>) se sa ou ekri bay yon zouti IA. Pi bon konsiy bay pi bon èd. Men kesyon ki pi enpòtan an se pa "kijan pou m jwenn repons lan?". Se "kijan pou m <b>aprann</b>?".</p>
<h4>Yon bon konsiy gen 4 pati</h4>
<ol>
<li><b>Ki moun ou ye / kontèks la</b>: "Mwen nan 8yèm ane, m ap etidye fraksyon."</li>
<li><b>Travay la</b>: "Eksplike m kijan pou m adisyone fraksyon ki pa gen menm denominatè."</li>
<li><b>Kijan</b>: "Sèvi ak yon egzanp senp ak manje, etap pa etap."</li>
<li><b>Fòma ak limit</b>: "Apre sa, ban m 3 egzèsis san repons yo."</li>
</ol>
<div class="ex"><b>Egzanp 1: konsiy fèb oswa konsiy fò</b><br>Fèb: "fraksyon"<br>Fò: "Mwen gen 13 an, mwen pa konprann kijan pou m fè 1/3 + 1/4. Eksplike m lide a etap pa etap ak yon pitza. Apre sa, ban m 2 egzèsis ki sanble, epi tann repons mwen anvan w korije."</div>
<div class="ex"><b>Egzanp 2: titè, pa trikè</b><br>Devwa: ekri yon paragraf sou poukisa larivyè debòde.<br>Triche: "Ekri paragraf mwen sou inondasyon", epi kopye l.<br>Aprann: "Poze m 4 kesyon pou ede m reflechi sou poukisa larivyè debòde." Apre sa, ou ekri pwòp paragraf ou epi ou mande: "Kisa ki pa klè nan paragraf mwen an? Pa reekri l, ban m 2 konsèy sèlman."</div>
<h4>Fason IA ka ede w aprann</h4>
<ul>
<li>Eksplike yon nosyon difisil yon lòt jan, oswa nan lang ou.</li>
<li>Poze w kesyon anvan yon egzamen epi eksplike erè w yo.</li>
<li>Ba w kòmantè sou bouyon w (se ou ki fè koreksyon yo).</li>
<li>Ede w planifye: koupe yon gwo pwojè an ti etap.</li>
</ul>
<h4>Onètete lekòl</h4>
<p>Pwofesè w vle wè <b>pwòp</b> refleksyon pa w. Remèt yon travay IA ekri tankou se ou ki ekri l, se yon zak ki pa onèt, menm jan ak kopye sou yon kanmarad. Règ yo chanje dapre lekòl la ak devwa a, kidonk:</p>
<ul>
<li>Mande pwofesè w si IA pèmèt pou travay sa a, e kijan.</li>
<li>Si ou te sèvi ak IA, di kijan ("yon chatbot te poze m kesyon" oswa "pou verifye òtograf").</li>
<li>Pa janm sèvi ak IA pandan yon egzamen si pwofesè a pa pèmèt sa.</li>
</ul>
<p>Sonje: si IA fè tout travay la, sèvo w pa pratike, epi w ap gen difikilte nan egzamen an, kote pa gen IA.</p>
<div class="try"><b>Pa w kounye a</b><br>Reekri konsiy sa a pou li ede w aprann olye li ba w repons lan: "Rezoud 2x + 5 = 17."
<details><summary>Repons</summary>Egzanp: "Mwen nan 8yèm ane. Mwen vle aprann rezoud ekwasyon tankou 2x + 5 = 17. Pa ban m repons final la. Ban m yon ti endis pou premye etap la, epi tann. Lè m fin eseye, di m si m gen rezon epi eksplike erè m si m fè youn." (Ou dwe jwenn x = 6.)</details></div>
<div class="tip"><b>Konsèy:</b> Men yon bon tès: èske ou ta ka eksplike travay ou bay pwofesè w san IA? Si non, ou poko aprann li.</div>`,
      quiz: [
        ["Ki konsiy ki pi ka ede w aprann?", ["\"Fè devwa m\"", "\"Eksplike m etap yo pou jwenn sifas yon triyang ak yon egzanp, epi ban m 2 egzèsis\"", "\"Reponn\"", "\"Ekri tout bagay pou mwen\""], 1, "Li bay kontèks, yon travay klè, epi li mande pratik: se ou ki reflechi."],
        ["Kisa yon konsiy (prompt) ye?", ["Enstriksyon oswa kesyon ou bay yon zouti IA", "Yon kalite viris", "Nòt final IA a", "Yon pyès òdinatè"], 0, "Konsiy la se sa ou ekri; plis li klè, plis repons lan itil."],
        ["Pwofesè w pa di si IA pèmèt pou yon redaksyon. Kisa pou w fè?", ["Sèvi avè l an kachèt", "Kopye sou yon zanmi pito", "Mande pwofesè a sa ki pèmèt anvan w sèvi avè l", "Pa janm ekri redaksyon an"], 2, "Règ yo chanje dapre lekòl la ak devwa a. Mande anvan se chwa ki onèt la."],
        ["Ki fason sèvi ak IA ki se yon aprantisaj onèt?", ["Remèt yon istwa IA ekri tankou se pa w", "Sèvi ak yon chatbot pandan yon egzamen san pèmisyon", "Mande IA ekri tout repons ou yo", "Mande IA poze w kesyon epi eksplike erè w anvan yon egzamen"], 3, "Lè w sèvi ak IA tankou yon patnè pratik, ou devlope pwòp konpetans ou."],
        ["Poukisa li se yon pwoblèm pou kite IA fè tout devwa w, menm si pèsonn pa wè?", ["Sèvo w pa pratike, kidonk ou p ap gen konpetans yo lè w bezwen yo", "Devwa IA toujou pi long", "Pwofesè pi renmen travay IA", "Li sèvi ak twòp papye"], 0, "Se ak pwòp efò ou ou aprann; si w sote l, sa ap fè w tò pita."]
      ],
      explain: "Eksplike diferans ant sèvi ak IA kòm titè ak sèvi avè l pou triche. Bay yon egzanp pou chak ak yon bon konsiy."
    },
    {
      id: "a5",
      t: "Verifye enfòmasyon ak dekouvri sa ki fo",
      s: "Sous serye, metòd SIFT, imaj ak videyo IA fè, ak deepfake",
      goals: [
        "Mwen ka sèvi ak kat etap SIFT yo pou m verifye yon enfòmasyon anvan m kwè l oswa pataje l.",
        "Mwen ka bay siy ki montre yon imaj, yon odyo oswa yon videyo ka soti nan IA oswa yo modifye l.",
        "Mwen ka chwazi sous ki pi serye epi konpare plizyè."
      ],
      body: `<p>Jodi a, IA ka kreye tèks, imaj, vwa ak videyo ki sanble vre anpil. Gen ladan yo ki pou fè moun ri, men gen lòt yo fè pou twonpe moun. Yon <b>deepfake</b> se yon fo videyo, imaj oswa odyo ki fè moun kwè yon vrè moun te di oswa fè yon bagay li pa t janm di ni fè. Ou bezwen pran abitid verifye anvan w kwè oswa anvan w pataje.</p>
<h4>Metòd SIFT la</h4>
<p>Non an soti nan angle (<i>Stop, Investigate, Find, Trace</i>):</p>
<ol>
<li><b>S - Stop (Kanpe).</b> Anvan w reyaji oswa pataje, pran yon poz. Èske mesaj la fè w fache anpil, pè, oswa eksite? Yon gwo emosyon se yon siy danje.</li>
<li><b>I - Investigate (Mennen ankèt sou sous la).</b> Ki moun ki pibliye l? Yon medya moun konnen, yon lekòl, yon ministè, oswa yon kont moun pa konnen yo kreye semèn pase?</li>
<li><b>F - Find (Chèche lòt sous).</b> Chèche enfòmasyon an. Èske plizyè sous serye di menm bagay la?</li>
<li><b>T - Trace (Remonte nan sous orijinal la).</b> Chèche kote sitasyon an, foto a oswa videyo a soti an premye. Èske yo koupe l, chanje l, oswa pran l nan yon lòt evènman?</li>
</ol>
<div class="ex"><b>Egzanp 1: yon mesaj ki choke moun</b><br>Yon mesaj vokal di: "Lekòl yo pral fèmen pandan 3 mwa, Ministè a anonse sa." Kanpe: sa fè moun pè. Ankèt: yo transfere l anpil fwa, pa gen non okenn moun. Lòt sous: okenn sit nouvèl ni paj ofisyèl Ministè a pa pale de sa. Konklizyon: pa pataje l; tann yon anons ofisyèl.</div>
<div class="ex"><b>Egzanp 2: vye foto, nouvo istwa</b><br>Yon foto lari ki inonde ap sikile ak "jodi a nan vil nou an". Yon rechèch imaj alanvè montre menm foto a te sou entènèt depi plizyè ane, nan yon lòt peyi. Foto a vre, men istwa a fo.</div>
<h4>Siy ki montre IA fè oswa modifye yon imaj oswa yon videyo</h4>
<ul>
<li>Detay ki dwòl: kantite dwèt ki pa bon, ekriti ki defòme sou panno, zanno ki pa menm, kontou ki twoub bò cheve.</li>
<li>Limyè oswa lonbraj ki pa koresponn.</li>
<li>Nan videyo: bouch ki pa suiv mo yo, je ki bat yon jan ki pa nòmal, yon vwa plat tankou robo.</li>
<li>Okenn sous ou ka fè konfyans pa gen menm imaj la oswa menm videyo a.</li>
</ul>
<p>Atansyon: fo bagay IA fè yo ap vin pi bon, kidonk siy sa yo pa toujou parèt. Verifye <b>sous</b> la epi jwenn <b>lòt sous</b> pi serye pase chèche erè nan imaj la.</p>
<h4>Sous ki pi serye</h4>
<p>Sit ofisyèl (ministè, òganizasyon sante, inivèsite), medya moun konnen ki korije erè yo, ansiklopedi ak liv lekòl. Konpare omwen de sous ki pa depann youn de lòt.</p>
<div class="try"><b>Pa w kounye a</b><br>Yon videyo montre yon chantèz ki popilè k ap di l ap bay 50 000 goud a tout moun ki pataje videyo a. Aplike SIFT: ekri yon aksyon pou chak lèt.
<details><summary>Repons</summary>S: kanpe, pwomès la twò bèl epi li pouse w pataje vit. I: gade ki moun ki pibliye l: èske se kont ofisyèl chantèz la? F: chèche nan medya yo ak sou paj ofisyèl li si òf sa a egziste. T: eseye jwenn videyo orijinal la; vwa a ka fo oswa yo ka pran moso a nan yon lòt diskou. Gen anpil chans se yon eskwokri oswa yon deepfake: pa pataje l, epi pa bay okenn enfòmasyon pèsonèl.</details></div>
<div class="tip"><b>Konsèy:</b> Si w pa sèten, pa pataje. Lè w pataje yon fo enfòmasyon, menm pou w ri, ou ede l gaye.</div>`,
      quiz: [
        ["Kisa lèt S nan SIFT vle di?", ["Pataje", "Chèche", "Kanpe", "Anrejistre"], 2, "Premye etap la se kanpe, pa reyaji ni pataje touswit."],
        ["Kisa yon deepfake ye?", ["Yon pisin ki fon anpil", "Yon fo videyo, imaj oswa odyo ki fè moun kwè yon vrè moun te di oswa fè yon bagay", "Yon telefòn ki kraze", "Yon kalite modpas"], 1, "Deepfake sèvi ak IA pou imite figi oswa vwa vrè moun."],
        ["Yon foto vre, men li soti nan yon lòt peyi depi plizyè ane, epi yo pataje l tankou se \"jodi a isit la\". Ki pwoblèm nan?", ["Yo retire foto a nan kontèks li, kidonk istwa a fo", "Pa gen pwoblèm, foto a vre", "Foto a se yon desen", "Foto a twò piti"], 0, "Yo ka sèvi ak vrè imaj pou rakonte fo istwa. Lè w remonte nan sous orijinal la, ou wè sa."],
        ["Ki fason ki PI serye pou verifye yon enfòmasyon ki etone w?", ["Konte konbyen \"like\" li genyen", "Mande moun ki transfere l la si li sèten", "Gade sèlman si imaj la sanble vre", "Gade si plizyè sous serye ki pa depann youn de lòt pale de li"], 3, "\"Like\" ak bèl imaj pa pwouve anyen; sous serye ki endepandan, wi."],
        ["Poukisa ou pa dwe konte sèlman sou siy vizyèl tankou dwèt ki dwòl pou dekouvri imaj IA?", ["Dwèt pa janm fo sou foto", "Zouti IA yo ap amelyore, kidonk anpil fo imaj pa gen erè ou ka wè ankò", "Li entèdi pou sèvi ak siy vizyèl", "Se sèlman ekspè ki ka wè imaj"], 1, "Plis IA ap pwogrese, plis li enpòtan pou verifye sous la ak lòt sous."]
      ],
      explain: "Eksplike fanmi w metòd SIFT la epi montre yo kijan pou yo sèvi avè l sou yon mesaj yo transfere nan yon gwoup."
    },
    {
      id: "a6",
      t: "Patipri ak jistis",
      s: "Kote patipri soti, kijan li parèt nan IA, ak kijan pou w kesyone rezilta yo",
      goals: [
        "Mwen ka eksplike kijan patipri nan done ka bay rezilta IA ki pa jis.",
        "Mwen ka dekri kèk kalite patipri IA ki rive souvan, ak egzanp jeneral.",
        "Mwen ka poze bon kesyon pou m verifye si yon rezilta IA jis."
      ],
      body: `<p>Yon <b>patipri</b> (an franse <i>biais</i>) se lè yon bagay favorize oswa defavorize kèk moun oswa kèk lide yon fason ki pa jis. IA aprann ak done moun fè, kidonk li ka aprann epi menm repete patipri moun genyen, souvan san pèsonn pa remake.</p>
<h4>Kote patipri soti</h4>
<ul>
<li><b>Gwoup ki pa nan done yo</b>: si yon sistèm aprann sitou ak yon sèl kalite moun, li ka mache mwens byen pou lòt moun yo.</li>
<li><b>Enjistis ki te la nan tan pase</b>: si desizyon ansyen yo pa t jis, yon modèl ki aprann ak yo ka kopye enjistis la.</li>
<li><b>Etikèt moun chwazi</b>: moun k ap bay done yo etikèt pote pwòp opinyon pa yo.</li>
<li><b>Lang</b>: anpil zouti IA te aprann sitou nan kèk gwo lang, kidonk yo ka mache mwens byen nan lang tankou kreyòl.</li>
</ul>
<div class="ex"><b>Egzanp 1: rekonèt figi moun</b><br>Chèchè yo montre kèk sistèm rekonesans figi te fè plis erè pou moun ki gen po nwa ak pou fanm, lè foto antrènman yo te montre sitou gason ki gen po klè. Solisyon an kòmanse ak done ki pi ekilibre ak tès serye sou tout gwoup yo.</div>
<div class="ex"><b>Egzanp 2: kopye desizyon tan pase</b><br>Imajine yon konpayi antrene yon modèl ak 10 ane desizyon anbochaj li. Si li te konn anboche sitou gason, modèl la ka aprann "gason" vle di "bon kandida" epi li ka mete fanm pi ba. Yo rapòte ka konsa: se pou sa desizyon otomatik sou moun dwe gen moun ki verifye yo.</div>
<div class="ex"><b>Egzanp 3: estereyotip nan imaj IA fè</b><br>Lè yo mande "foto yon doktè" oswa "foto yon enfimyè", kèk zouti ki fè imaj te konn toujou montre menm sèks la oswa menm koulè po a, epi konsa yo repete estereyotip ki te nan done yo.</div>
<h4>Kijan pou w kesyone yon rezilta</h4>
<ul>
<li>Ki moun repons sa a ka bliye oswa trete yon lòt jan?</li>
<li>Èske repons lan ta chanje si m chanje non moun nan, sèks li, rejyon li oswa lang li?</li>
<li>Èske li dekri peyi m oswa kilti m byen, oswa ak kliche?</li>
<li>Èske gen yon moun ki verifye desizyon enpòtan yo (lekòl, travay, sante, prè)?</li>
</ul>
<div class="try"><b>Pa w kounye a</b><br>Yon lekòl vle yon IA chwazi ki elèv ki pral jwenn yon bous. Yo antrene modèl la sèlman ak done elèv lekòl prive nan kapital la. Bay 2 pwoblèm ki ka genyen ak 2 fason pou rann li pi jis.
<details><summary>Repons</summary>Pwoblèm: elèv lekòl andeyò oswa lekòl leta pa nan done yo, kidonk modèl la ka mal evalye yo; modèl la ka favorize bagay ki mache ak lajan (tankou kou prive) olye efò oswa talan. Pi jis: mete done plizyè kalite lekòl ak plizyè rejyon; tcheke rezilta yo apa pou chak gwoup; kite yon komite moun pran desizyon final la epi pèmèt elèv yo fè apèl.</details></div>
<div class="tip"><b>Konsèy:</b> IA pa net paske se yon machin. Li reflete done li yo ak chwa moun ki konstwi l yo.</div>`,
      quiz: [
        ["Poukisa yon sistèm IA ka gen patipri?", ["Machin pa renmen kèk moun", "Li aprann ak done ak chwa moun fè, e yo ka gen modèl ki pa jis ladan yo", "Kouran lakoz patipri", "IA toujou jis nèt ale"], 1, "Patipri soti an jeneral nan done yo, nan etikèt yo oswa nan chwa moun ki fè sistèm nan."],
        ["Yon asistan vokal konprann kèk aksan pi byen anpil pase lòt. Ki sa ki ka lakòz sa?", ["Mikwo a kraze", "Moun ki gen aksan sa yo pale mal", "Done antrènman li te gen plis anrejistreman kèk aksan pase lòt", "Asistan vokal pa tande"], 2, "Gwoup ki pa byen reprezante nan done yo souvan jwenn pi move rezilta."],
        ["Yon modèl yo antrene ak desizyon anbochaj ki pa t jis nan tan pase...", ["ka repete menm enjistis la", "ap vin jis otomatikman", "pa ka aprann anyen", "ap anboche robo sèlman"], 0, "Modèl yo kopye modèl ki nan done yo, menm sa ki pa jis."],
        ["Ki kesyon ki ede w tcheke si yon repons IA gen patipri?", ["Konbyen tan li pran pou l reponn?", "Ki koulè ekran an?", "Konbyen longè repons lan?", "Èske repons lan ta chanje si m chanje non moun nan, sèks li oswa rejyon li?"], 3, "Chanje detay sa yo se yon fason senp pou teste si gen tretman ki pa egal."],
        ["Ki bon fason pou diminye patipri nan yon sistèm IA?", ["Sèvi ak done yon sèl gwoup", "Teste sistèm nan sou anpil gwoup diferan epi mete done ki varye", "Kache rezilta yo", "Retire tout moun nan desizyon yo"], 1, "Done ekilibre, tès sou tout gwoup ak kontwòl moun diminye patipri."]
      ],
      explain: "Eksplike, ak yon egzanp, kijan yon patipri ka antre nan yon sistèm IA ak kisa moun ka fè kont sa."
    },
    {
      id: "a7",
      t: "Vi prive ak sekirite",
      s: "Pwoteje done w, respekte lòt moun, tcheke laj yo mande, chèche èd",
      goals: [
        "Mwen ka bay lis enfòmasyon mwen pa dwe janm pataje ak yon zouti IA oswa sou entènèt.",
        "Mwen ka eksplike poukisa mwen dwe tcheke laj yon zouti mande epi sèvi avè l ak yon paran oswa yon pwofesè.",
        "Mwen ka di kisa pou m fè si yon bagay sou entènèt fè m santi m mal alèz."
      ],
      body: `<p>Sa ou ekri nan yon zouti IA ka anrejistre, konpayi an ka li l, oswa yo ka sèvi avè l pou amelyore sistèm yo. Yon fwa yon enfòmasyon sou entènèt, li difisil pou efase l. Pwoteje tèt ou ak lòt moun.</p>
<h4>Pa janm pataje</h4>
<ul>
<li>Non konplè w ansanm ak adrès ou, lekòl ou, nimewo telefòn ou oswa kote egzak ou ye.</li>
<li><b>Modpas</b>, kòd yo voye pa SMS, kòd PIN bank oswa lajan mobil.</li>
<li>Nimewo pyès idantite oswa foto dokiman.</li>
<li>Foto prive ou, oswa <b>foto lòt moun san pèmisyon yo</b>.</li>
<li>Enfòmasyon prive sou zanmi w oswa fanmi w (sante, pwoblèm, sekrè).</li>
</ul>
<div class="ex"><b>Egzanp 1: kesyon ki san danje oswa ki riske</b><br>Riske: "Mwen rele Mari Jozèf, m rete 12 ri ... Petyonvil, m al lekòl ... Ede m ak redaksyon m." San danje: "Mwen se yon elèv 8yèm ane. Ede m prepare yon redaksyon sou dlo nan zòn mwen." Ou jwenn menm èd la san w pa di ki moun ou ye.</div>
<div class="ex"><b>Egzanp 2: foto lòt moun</b><br>Yon elèv mete foto yon kanmarad nan yon aplikasyon ki chanje figi, epi li pataje rezilta a pou l ri. Menm si se pou ri, sa ka blese, imilye oswa mete kanmarad la an danje, epi nan anpil kote sa ka kont règ oswa kont lalwa. Nou pa dwe janm fè fo imaj vrè moun pou pase yo nan betiz oswa pou fè yo mal.</div>
<h4>Règ sou laj</h4>
<p>Anpil zouti IA ekri nan kondisyon itilizasyon yo fòk ou gen omwen 13 an, epi moun ki gen mwens pase 18 an bezwen pèmisyon yon paran oswa yon gadyen. Gen zouti ki mande yon laj ki pi wo. Règ yo diferan pou chak zouti epi yo ka chanje, kidonk:</p>
<ul>
<li>Tcheke kondisyon chak zouti (laj yo mande a) anvan w sèvi avè l.</li>
<li>Sèvi ak zouti IA ansanm ak yon paran, yon gadyen oswa yon pwofesè, sitou nan laj ou.</li>
<li>Sèvi ak zouti lekòl la apwouve lè genyen.</li>
</ul>
<h4>Si yon bagay fè w santi w mal alèz</h4>
<ul>
<li>Kanpe. Pa reponn, pa voye anyen.</li>
<li>Kenbe yon prèv (kapti ekran) si sa pa danjere, men pa fè l sikile.</li>
<li>Pale ak yon granmoun ou fè konfyans: paran, pwofesè, konseye lekòl la.</li>
<li>Sèvi ak bouton "bloke" ak "siyale".</li>
<li>Pèsonn, ni moun ni IA, pa gen dwa mande w foto sekrè oswa fè w kache sekrè pou paran w. Sa se yon siy danje.</li>
</ul>
<div class="try"><b>Pa w kounye a</b><br>Pou chak ka, ekri "OK" oswa "Pa pataje": a) matyè ou pi renmen; b) kòd ou fèk resevwa pa SMS; c) yon foto zanmi w sou plaj la; d) "Mwen rete nan depatman Sid"; e) non lekòl ou ak orè klas ou.
<details><summary>Repons</summary>a) OK. b) Pa pataje (janm pataje kòd ni modpas). c) Pa pataje san pèmisyon zanmi w (e menm avèk pèmisyon, reflechi byen). d) An jeneral OK, se yon enfòmasyon jeneral. e) Pa pataje: ansanm, enfòmasyon sa yo di moun ou pa konnen egzakteman ki kote ak ki lè pou yo jwenn ou.</details></div>
<div class="tip"><b>Konsèy:</b> Anvan w ekri, mande tèt ou: "Èske sa t ap deranje m si yon etranje li sa?" Si wi, pa ekri l.</div>`,
      quiz: [
        ["Kisa ou ka di yon zouti IA san danje?", ["Modpas ou", "\"Mwen nan 8yèm ane, mwen bezwen èd nan fraksyon\"", "Adrès lakay ou", "Kòd PIN bank paran w"], 1, "Yon enfòmasyon jeneral sou nivo w ede zouti a san li pa idantifye w."],
        ["Kisa pou w fè anvan w sèvi ak yon nouvo aplikasyon IA?", ["Tcheke laj li mande nan kondisyon yo epi sèvi avè l ak yon paran oswa yon pwofesè", "Ba l tout kontak ou", "Pataje l ak moun ou pa konnen", "Anyen, tout aplikasyon se pou tout laj"], 0, "Laj yo mande chanje dapre zouti a; anpil mande omwen 13 an ak pèmisyon paran anba 18 an."],
        ["Yon moun sou entènèt mande w foto prive epi li di \"Pa di paran w\". Kisa pou w fè?", ["Voye yo pou l sispann mande", "Kenbe sa an sekrè", "Sispann reponn, bloke l, siyale l, epi pale ak yon granmoun ou fè konfyans", "Mande yon chatbot epi pa fè anyen ankò"], 2, "Sa se yon siy danje. Mande èd yon granmoun ou fè konfyans touswit."],
        ["Poukisa li se yon pwoblèm pou mete foto yon kanmarad nan yon aplikasyon ki chanje figi?", ["Foto yo twò gwo", "Aplikasyon pa ka sèvi ak foto", "Li toujou pèmèt", "Ou sèvi ak imaj yon moun san pèmisyon epi sa ka fè l mal"], 3, "Chak moun gen dwa kontwole pwòp imaj li."],
        ["Poukisa pou w fè atansyon ak sa ou ekri nan zouti IA?", ["Sa ou ekri ka anrejistre epi konpayi an ka sèvi avè l", "Zouti IA bliye tout bagay touswit nan tout ka", "Ekri kraze klavye a", "Zouti IA pa konn li"], 0, "Mesaj ou yo ka anrejistre; konsidere yo pa prive."]
      ],
      explain: "Fè yon ti lis règ pou rete an sekirite ak zouti IA epi eksplike chak règ bay yon elèv ki pi piti."
    },
    {
      id: "a8",
      t: "IA ak lavni",
      s: "Metye k ap chanje, konpetans moun, IA pou kominote w, ak etik",
      goals: [
        "Mwen ka eksplike kijan IA ka chanje metye yo ak ki konpetans ki rete pou moun.",
        "Mwen ka dekri kijan IA ta ka ede yon kominote ann Ayiti, ak limit li.",
        "Mwen ka diskite yon kesyon etik sou IA epi bay rezon pou opinyon m."
      ],
      body: `<p>IA pral chanje fason anpil moun travay ak viv. Gen kèk travay machin pral fè, nouvo metye pral parèt, epi anpil metye pral chanje. Pèsonn pa konnen egzakteman ak ki vitès. Sa ou ka fè, se devlope konpetans ki ap toujou gen valè.</p>
<h4>Metye k ap chanje</h4>
<ul>
<li>Travay ki repete menm bagay (antre done, klase fòmilè, tradiksyon senp) pi fasil pou otomatize.</li>
<li>Anpil metye pral sèvi ak IA kòm zouti: yon doktè verifye sa IA pwopoze, yon agwonòm sèvi ak IA pou analize foto jaden, yon pwofesè prepare egzèsis pi vit.</li>
<li>Nouvo metye ap parèt: moun ki konstwi, teste, eksplike, repare ak siveye sistèm IA, ak moun ki prepare bon done.</li>
</ul>
<h4>Konpetans ki rete pou moun</h4>
<table>
<tr><th>Konpetans</th><th>Poukisa li enpòtan</th></tr>
<tr><td>Kreyativite</td><td>Imajine lide, zèv, solisyon ki byen chita ak kominote w.</td></tr>
<tr><td>Anpati</td><td>Konprann santiman lòt moun, pran swen moun, bati konfyans.</td></tr>
<tr><td>Jijman</td><td>Deside sa ki jis, sa ki vre ak sa ki enpòtan; verifye IA.</td></tr>
<tr><td>Travay an ekip ak kominikasyon</td><td>Travay ak lòt moun, rezoud konfli, eksplike klè.</td></tr>
</table>
<p>Baz solid yo (li, ekri, matematik, syans) vin pi enpòtan toujou: ou bezwen yo pou w konprann epi verifye sa IA di.</p>
<div class="ex"><b>Egzanp 1: agrikilti</b><br>Gen aplikasyon ki eseye idantifye maladi plant ak yon foto fèy. Yon kiltivatè nan Atibonit ta ka jwenn yon premye lide sou yon pwoblèm nan diri l oswa legim li. Men aplikasyon an ka twonpe l sou varyete lokal yo, kidonk yon agwonòm oswa yon kiltivatè ki gen eksperyans dwe konfime anvan l depanse lajan pou yon tretman.</div>
<div class="ex"><b>Egzanp 2: sante ak lang</b><br>IA ka ede tradui enfòmasyon sante an kreyòl pou plis moun konprann, oswa ede yon klinik òganize randevou. Men yon moun ki pale kreyòl byen e ki konn sante dwe verifye tradiksyon yon konsèy medikal, paske yon ti erè ka danjere. Plis bon tèks ak anrejistreman an kreyòl ta ede zouti IA yo mache pi byen an kreyòl.</div>
<h4>Etik: kesyon pou poze</h4>
<ul>
<li><b>Ki moun ki jwenn benefis, e ki moun ki ka soufri?</b></li>
<li><b>Ki moun ki responsab</b> lè IA fè erè? (Yon moun oswa yon konpayi, pa janm "machin nan".)</li>
<li><b>Èske li jis</b> pou tout moun, menm moun ki pa gen entènèt oswa ki rete andeyò?</li>
<li><b>Èske li onèt</b>: èske moun konnen lè y ap pale ak yon IA oswa lè y ap gade yon bagay IA fè?</li>
<li><b>E anviwònman an?</b> Gwo sistèm IA yo sèvi ak anpil kouran ak dlo nan sant done yo.</li>
</ul>
<div class="try"><b>Pa w kounye a</b><br>Chwazi yon pwoblèm nan katye w (pa egzanp: fatra, dlo, enfòmasyon sou vaksen, aprann li). Ekri: 1) kijan IA ta ka ede; 2) yon risk oswa yon limit; 3) ki konpetans moun ki toujou nesesè.
<details><summary>Repons</summary>Egzanp: pwoblèm: fanmi yo pa konnen dat vaksinasyon yo. 1) Yon chatbot senp pa SMS an kreyòl ta ka raple paran yo dat yo epi reponn kesyon moun konn poze. 2) Risk: move repons sou sante, epi fanmi ki pa gen telefòn rete dèyè; enfòmasyon an dwe soti nan sant sante a. 3) Konpetans moun: anpati ak kominikasyon ajan sante k ap pale ak fanmi yo, ak jijman pou verifye mesaj yo. Gen anpil lòt repons ki bon tou.</details></div>
<div class="tip"><b>Konsèy:</b> Ou pa bezwen pè IA ni adore l. Aprann kijan li mache, sèvi avè l ak bon sans, epi kontinye reflechi pou tèt ou. Lavni bezwen moun ki konn fè toude.</div>`,
      quiz: [
        ["Ki travay ki gen PLIS chans IA otomatize?", ["Konsole yon zanmi ki tris", "Dirije yon reyinyon nan katye a", "Kopye done ki sou fòmilè papye nan yon òdinatè", "Deside ki valè yon fanmi genyen"], 2, "Travay ki repete, ki sanble ak règ, se yo ki pi fasil pou otomatize."],
        ["Ki konpetans ki pi difisil pou IA ranplase?", ["Anpati: konprann lòt moun epi pran swen yo", "Klase chif", "Korije òtograf", "Fè kalkil rapid"], 0, "Anpati, jijman ak vrè relasyon ant moun rete fòs moun."],
        ["Yon aplikasyon IA di plant yon kiltivatè malad. Kisa ki pi saj pou l fè apre?", ["Achte touswit tout pwodui li pwopoze", "Pa janm sèvi ak aplikasyon an ankò", "Efase foto a", "Fè yon agwonòm oswa yon kiltivatè ki gen eksperyans konfime anvan l aji"], 3, "IA bay yon premye lide, men ekspè lokal dwe konfime, sitou anvan w depanse lajan."],
        ["Ki moun ki responsab lè yon sistèm IA fè dega?", ["Pèsonn, se machin nan", "Moun ak òganizasyon ki konstwi l, chwazi l oswa sèvi avè l", "Konpayi kouran an", "Entènèt"], 1, "Responsablite a toujou pou moun ak òganizasyon, pa pou zouti a."],
        ["Poukisa li enpòtan pou gen plis bon tèks ak anrejistreman an kreyòl?", ["Pou zouti IA yo aprann lang nan pi byen epi sèvi moun ki pale kreyòl byen", "Paske kreyòl se sèl lang ki egziste sou latè", "Pou fè òdinatè mache pi dousman", "Sa pa enpòtan"], 0, "IA aprann ak done; plis bon done an kreyòl ede zouti yo sèvi Ayisyen pi byen."]
      ],
      explain: "Eksplike kijan IA ta ka chanje yon metye ki enterese w, ak ki konpetans moun ou vle devlope pou lavni."
    }
  ]
};
