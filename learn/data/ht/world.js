DATA.world = {
  units: [
    {
      id: "w1",
      t: "Kat ak lokalizasyon",
      s: "Latitid, lonjitid, echèl, pwojeksyon, kontinan, oseyan ak fizo orè",
      goals: [
        "Mwen konn bay pozisyon yon kote ak latitid li ak lonjitid li.",
        "Mwen konn sèvi ak echèl yon kat pou m kalkile vrè distans.",
        "Mwen konn eksplike poukisa tout kat plat defòme Latè, epi mwen konn mande kiyès ki fè yon kat ak poukisa."
      ],
      body: `<p>Yon jeograf poze twa kesyon: <b>Ki kote li ye? Poukisa li la? Kòman nou fè konnen?</b> Kat se zouti prensipal pou reponn yo, men chak kat se yon moun ki fè l, pou yon rezon.</p>
<h4>1. Latitid ak lonjitid</h4>
<p>Imajine yon kadriyaj liy ki trase sou glòb la.</p>
<ul>
<li>Liy <b>latitid</b> yo (paralèl) kouri lès-lwès. Latitid di nou konbyen yon kote lwen nan nò oswa nan sid <b>ekwatè</b> a (0°), jiska 90° nan chak pòl.</li>
<li>Liy <b>lonjitid</b> yo (meridyen) kouri soti nan yon pòl rive nan lòt la. Lonjitid di nou konbyen yon kote lwen nan lès oswa nan lwès <b>meridyen orijin</b> nan (0°, ki pase Greenwich, bò Lond), jiska 180°.</li>
</ul>
<p>Nou toujou ekri latitid la anvan. Pòtoprens chita a anviwon <b>18,5° N, 72,3° W</b>. Dakar (Senegal) chita a anviwon 14,7° N, 17,5° W: li yon ti jan pi pre ekwatè a pase Pòtoprens.</p>
<h4>2. Echèl</h4>
<p>Echèl la di nou konbyen fwa yo redui reyalite a. Yon echèl <b>1 : 50 000</b> vle di 1 cm sou kat la = 50 000 cm = 500 m nan reyalite.</p>
<table><tr><th>Echèl</th><th>1 cm sou kat la =</th><th>Bon pou</th></tr>
<tr><td>1 : 10 000</td><td>100 m</td><td>yon vil, lari yo</td></tr>
<tr><td>1 : 50 000</td><td>500 m</td><td>yon komin, fè randone</td></tr>
<tr><td>1 : 1 000 000</td><td>10 km</td><td>yon peyi antye</td></tr></table>
<h4>3. Pwojeksyon: poukisa tout kat plat yon ti jan fo</h4>
<p>Ou pa ka plati po yon zoranj san ou pa rale l oswa chire l. Yon <b>pwojeksyon</b> se yon fason pou mete Latè ki won an plat, e chak pwojeksyon defòme yon bagay: sifas, fòm, distans oswa direksyon.</p>
<ul>
<li><b>Pwojeksyon Mercator</b> (1569) kenbe direksyon yo kòrèk, sa te ede maren yo, men li fè tè ki toupre pòl yo parèt twòp gwo. Sou li, Groenland parèt prèske gwo tankou Afrik, poutan Afrik anviwon 14 fwa pi gwo.</li>
<li><b>Pwojeksyon ekivalan</b> (tankou Gall-Peters) respekte sifas yo, men yo rale fòm yo.</li>
<li>Pwojeksyon konpwomi (Robinson, Winkel Tripel) defòme yon ti kras nan tout bagay.</li>
</ul>
<h4>4. Kontinan, oseyan ak fizo orè</h4>
<p>Anpil lekòl konte <b>7 kontinan</b> (Afrik, Amerik di Nò, Amerik di Sid, Antatik, Azi, Ewòp, Oseyani) ak <b>5 oseyan</b> (Pasifik, Atlantik, Endyen, Oseyan Antatik, Oseyan Atik). Gen lòt lekòl ki aprann 5 oswa 6 kontinan (yon sèl "Amerik"): se yon abitid, se pa yon lwa lanati. Ayiti chita sou zile Ayiti (Ispayola), nan lanmè Karayib, nan kontinan Amerik.</p>
<p>Latè fè yon tou 360° nan 24 èdtan, sa vle di <b>15° chak èdtan</b>. Se poutèt sa yo divize mond lan an anviwon 24 <b>fizo orè</b>, apati lè UTC (lè nan 0°). Ayiti nan UTC−5 (UTC−4 lè yo aplike lè ete). Lè li 12 è UTC, li 7 è nan Pòtoprens (UTC−5) epi 1 è apremidi (13 è) nan Lagos (UTC+1).</p>
<div class="ex"><b>Analiz sous: yon kat se yon pwen de vi.</b> Nan ane 1154, savan al-Idrisi te fè yon kat mond ki vin byen popilè pou wa Roger II nan Sisil. Sid la anlè, epi Ewòp piti anba.
<ol><li><b>Kiyès ki fè l?</b> Yon jeograf mizilman ki t ap travay pou yon wa kretyen, ak istwa vwayajè ak komèsan te rakonte l.</li>
<li><b>Ki lè?</b> Nan 12yèm syèk, anvan Ewopeyen yo te konnen Amerik: se poutèt sa Amerik pa ladan l.</li>
<li><b>Poukisa?</b> Pou montre yon wa ki te enterese nan komès ak pouvwa kijan mond yo te konnen an te ye.</li>
<li><b>Èske li fyab?</b> Li itil anpil pou konnen sa moun bò Mediterane te konnen an 1154, men se pa pou mezire distans egzak. Mete nò anlè se jis yon abitid; okenn nan de chwa yo pa "bon an".</li></ol></div>
<div class="try"><b>Ann eseye.</b> Sou yon kat 1 : 200 000, Pòtoprens ak Leyogàn separe anviwon 15 cm (an liy dwat). Ki vrè distans la?
<details><summary>Repons</summary>1 cm = 200 000 cm = 2 km. Donk 15 cm × 2 km = <b>30 km</b> an liy dwat (wout la pi long).</details></div>
<div class="tip"><b>Erè moun fè souvan:</b> chanje lòd la. Di "latitid anvan, lonjitid apre", epi toujou mete N/S ak E/W. "18° 72°" pa vle di anyen san direksyon.</div>`,
      quiz: [
        ["Ki liy ki nan 0° latitid?",["Ekwatè a","Meridyen Greenwich","Twopik Kansè","Liy chanjman dat"],0,"Nou mezire latitid nan nò ak nan sid apati ekwatè a, ki nan 0°."],
        ["Sou yon kat 1 : 50 000, 4 cm reprezante:",["200 m","20 km","50 km","2 km"],3,"1 cm = 50 000 cm = 500 m, donk 4 cm = 2 000 m = 2 km."],
        ["Poukisa Groenland parèt tèlman gwo sou yon kat Mercator?",["Li vrèman pi gwo pase Afrik","Se moun Groenland ki desinen kat la","Mercator agrandi sifas yo plis toujou toupre pòl yo","Yo te mezire l ak satelit"],2,"Mercator kenbe direksyon pou maren yo, men li agrandi rejyon ki lwen ekwatè. Afrik anviwon 14 fwa pi gwo."],
        ["Latè vire 15° chak:",["minit","èdtan","jou","semèn"],1,"360° nan 24 èdtan = 15° chak èdtan; se sa ki fè fizo orè yo anviwon 15°."],
        ["Lè li 12 è UTC, ki lè li ye nan yon kote ki nan UTC−5, tankou Pòtoprens?",["7 è","5 è","17 è","12 è"],0,"UTC−5 vle di senk èdtan mwens: 12 − 5 = 7 è."]
      ],
      explain: "Eksplike yon zanmi poukisa pa gen okenn kat plat ki pafè, epi poukisa yon moun ka chwazi yon pwojeksyon olye yon lòt."
    },
    {
      id: "w2",
      t: "Yon planèt ki pa janm chita",
      s: "Plak tektonik, tranblemanntè, vòlkan, siklòn ak preparasyon",
      goals: [
        "Mwen konn dekri kijan plak tektonik yo deplase ak sa k pase nan limit yo.",
        "Mwen konn eksplike kijan tranblemanntè, vòlkan ak siklòn fòme.",
        "Mwen konn dekri kijan moun ak kominote yo prepare pou danje natirèl yo."
      ],
      body: `<p>Latè sanble solid, men sifas li toujou ap deplase. Yon <b>danje natirèl</b> (tranblemanntè, vòlkan, tanpèt) tounen yon <b>katastwòf</b> lè li fè moun anpil mal. Kantite domaj la depann anpil de chwa moun fè: kalite kay, planifikasyon, avètisman ak preparasyon.</p>
<h4>1. Anndan Latè ak plak tektonik</h4>
<p>Latè gen plizyè kouch: <b>kwout</b> la ki mens, <b>manto</b> a ki cho anpil, <b>nwayo eksteryè</b> a ki likid ak <b>nwayo enteryè</b> a ki solid. Kwout la ak tèt manto a kase an kenzèn gwo <b>plak tektonik</b> ki deplase kèk santimèt pa ane, apeprè menm vitès ak zong ou k ap pouse.</p>
<table><tr><th>Limit</th><th>Mouvman</th><th>Egzanp</th></tr>
<tr><td>Divèjan</td><td>plak yo ap separe</td><td>Dòsal Mitan Atlantik; Rift Afrik de Lès</td></tr>
<tr><td>Konvèjan</td><td>plak yo ap frape; youn ka plonje anba lòt (sibdiksyon)</td><td>And; Imalaya; vòlkan Ti Zantiy yo</td></tr>
<tr><td>Transfòm</td><td>plak yo ap glise youn bò lòt</td><td>Fay San Andreas; fay ki travèse Ayiti</td></tr></table>
<h4>2. Tranblemanntè</h4>
<p>Nan limit plak yo, wòch yo bloke, fòs la ap akimile, epi toudenkou yo glise. Enèji a gaye an <b>ond sismik</b>. Pwen kote sa kòmanse anba tè a se <b>fwaye</b> a; pwen sou sifas la ki dirèkteman anwo l se <b>episant</b> lan. Nou mezire fòs yon tranblemanntè ak <b>mayitid</b>; chak fwa mayitid la monte 1, li lage anviwon 32 fwa plis enèji.</p>
<p>Ayiti chita sou limit ant plak <b>Amerik di Nò</b> ak plak <b>Karayib</b>, ki ap glise youn bò lòt. <b>12 janvye 2010</b>, a 4 è 53 apremidi, yon tranblemanntè mayitid 7,0 frape toupre Leyogàn, anviwon 25 km de Pòtoprens. Li pa t fon, li te toupre yon kapital ki te gen anpil moun, kote anpil bilding pa t bati pou reziste tranblemanntè. Lekòl, kay, lopital ak Palè Nasyonal la kraze. Kantite moun ki mouri a chanje anpil selon sous yo, depi anviwon 100 000 rive plis pase 300 000; dèyè chak chif, gen fanmi ki toujou ap sonje. Ayisyen te montre anpil kouraj, yo t ap retire vwazen yo anba dekonm ak men yo. 14 out 2021, yon tranblemanntè mayitid 7,2 frape Grand Sid la (Nip, Sid, Grandans), plis pase 2 000 moun mouri.</p>
<h4>3. Vòlkan</h4>
<p>Pifò vòlkan fòme nan limit konvèjan oswa divèjan, oswa anwo "pwen cho" (Hawaï). Bò Pasifik la, gen tèlman tranblemanntè ak vòlkan yo rele l <b>Sentiwon dife</b>. Nan Karayib la, vòlkan Soufrière Hills sou zile Monsera te pete apati 1995 e li te detwi kapital la, Plymouth; Soufrière nan Sen Vensan te pete an avril 2021. Gras a siveyans, yo te evakye plizyè milye moun atan.</p>
<h4>4. Siklòn twopikal</h4>
<p>Siklòn, ouragan ak tifon se menm kalite tanpèt, se non an ki chanje selon rejyon an. Yo fòme sou dlo lanmè ki cho (anviwon 26,5 °C oswa plis), se la yo pran enèji yo. Nan Atlantik la, sezon siklòn nan kòmanse <b>1ye jen pou l fini 30 novanm</b>. Echèl Saffir-Simpson klase yo depi kategori 1 (van 119 km/è oswa plis) rive kategori 5 (252 km/è oswa plis). Pi gwo danje yo souvan se <b>lanmè k ap monte</b> sou tè a ak inondasyon lapli. Siklòn Matthew (oktòb 2016) te frape sidwès Ayiti an kategori 4.</p>
<h4>5. Pare tèt nou</h4>
<ul><li>Tranblemanntè: <b>Bese, Kouvri, Kenbe</b>. Anba yon tab solid, lwen fenèt. Deyò, ale lwen kay ak mi.</li>
<li>Bati oswa ranfòse kay: bon fondasyon, fè, bon beton.</li>
<li>Siklòn: swiv avètisman ofisyèl yo, konnen ki kote abri a ye, prepare yon twous (dlo, manje, flach, radyo, papye nan plastik, medikaman).</li>
<li>Tsunami: si lanmè a rale toudenkou oswa si yon gwo tranblemanntè souke bò lanmè a, monte sou wotè touswit.</li></ul>
<div class="ex"><b>Analiz sous: poukisa chif moun ki mouri an 2010 yo pa menm?</b>
<ol><li><b>Kiyès ki bay yo?</b> Leta ayisyen, ajans entènasyonal, chèchè endepandan ki fè ankèt.</li>
<li><b>Ki lè?</b> Gen sa ki soti nan premye semèn yo (dezòd, anpil moun disparèt), gen lòt ki soti kèk mwa oswa yon ane apre.</li>
<li><b>Kijan?</b> Konte kò yo te antere, estime apati ankèt nan kay moun, oswa apati bilding ki kraze: metòd diferan bay rezilta diferan.</li>
<li><b>Kisa ki ka enfliyanse chif yo?</b> Antèman an mas san rejis; bezwen pou rale èd; presyon politik; difikilte reyèl pou konte.</li>
<li><b>Konklizyon:</b> yon istoryen serye ekri "estimasyon yo varye ant ... ak ...", epi li site sous li yo, olye li bay yon sèl chif kòm si li te sèten.</li></ol></div>
<div class="try"><b>Ann eseye.</b> De tranblemanntè gen mayitid 6,0 ak 7,0. Yon kanmarad di: "Dezyèm nan jis yon ti kras pi fò." Èske li gen rezon?
<details><summary>Repons</summary>Non. Chak fwa mayitid la monte 1, enèji a anviwon 32 fwa pi plis. Yon tranblemanntè 7,0 lage anviwon 32 fwa plis enèji pase yon 6,0. Domaj yo depann tou de pwofondè a, distans ak moun yo ak kalite konstriksyon yo.</details></div>
<div class="tip"><b>Sonje:</b> "Se pa tranblemanntè a ki touye moun, se kay ki kraze sou yo." Bon konstriksyon ak preparasyon se sa ki sove plis lavi.</div>`,
      quiz: [
        ["Ki kalite limit plak ki travèse Ayiti?",["Divèjan (plak yo ap separe)","Transfòm (plak yo ap glise youn bò lòt)","Yon pwen cho","Pa gen okenn limit toupre Ayiti"],1,"Plak Karayib la ak plak Amerik di Nò ap glise youn bò lòt sou fay ki travèse Ayiti."],
        ["Pwen sou sifas tè a ki dirèkteman anwo kote yon tranblemanntè kòmanse rele:",["episant","chanm magma","fwaye","fay"],0,"Fwaye a anba tè; episant lan se pwen sou sifas la ki dirèkteman anwo l."],
        ["Siklòn yo pran enèji yo sitou nan:",["van frèt ki soti nan pòl yo","tranblemanntè anba lanmè","sann vòlkan","dlo cho lanmè a"],3,"Dlo cho (anviwon 26,5 °C oswa plis) evapore e li lage chalè ki bay tanpèt la fòs."],
        ["Pandan yon tranblemanntè, si w anndan yon bilding, pi bon bagay pou w fè se:",["kouri desann eskalye a touswit","kanpe bò yon fenèt","bese, kouvri anba yon tab solid epi kenbe","pran asansè a"],2,"Bese, Kouvri, Kenbe pwoteje w kont sa k ap tonbe; kouri pandan tè a ap tranble lakòz anpil blese."],
        ["Poukisa sous yo bay chif diferan pou tranblemanntè 2010 la?",["Paske se yon sèl sous ki onèt","Paske metòd, dat ak objektif konte yo diferan","Paske tranblemanntè a te fèt de fwa","Paske pèsonn pa t eseye konte"],1,"Diferan gwoup te bay chif nan diferan moman ak diferan metòd; se poutèt sa istoryen yo bay yon fouchèt epi yo site sous yo."]
      ],
      explain: "Eksplike poukisa yon tranblemanntè ki gen menm fòs ka lakòz yon katastwòf yon kote, epi fè mwens domaj yon lòt kote."
    },
    {
      id: "w3",
      t: "Tan an, klima ak chanjman klimatik",
      s: "Zòn klimatik, efè sè, konsekans, adaptasyon ak ti peyi zile",
      goals: [
        "Mwen konn fè diferans ant tan an ak klima, epi mwen konn nonmen gwo zòn klimatik yo.",
        "Mwen konn eksplike kòz ak konsekans chanjman klimatik ak prèv.",
        "Mwen konn konpare adaptasyon ak atenyasyon, ak egzanp ti peyi zile yo."
      ],
      body: `<p><b>Tan an</b> (meteyo) se kijan atmosfè a ye nan yon moman ak nan yon kote: "Lapli ap tonbe Jakmèl jodi a." <b>Klima</b> se mwayèn sou yon long peryòd, anjeneral 30 an: "Jakmèl fè cho tout ane a, ak yon sezon lapli." Tan an se imè w jodi a; klima se karaktè w.</p>
<h4>1. Kisa ki detèmine klima?</h4>
<ul><li><b>Latitid:</b> toupre ekwatè a, reyon solèy yo tonbe pi dwat, donk li fè pi cho.</li>
<li><b>Altitid:</b> tanperati a bese anviwon 6 °C chak 1 000 m ou monte. Se poutèt sa Kenskòf pi fre pase Pòtoprens.</li>
<li><b>Distans ak lanmè:</b> lanmè a fè klima bò kot yo pi dous.</li>
<li><b>Van ak kouran lanmè:</b> alize yo pote lapli sou bò nòdès zile Karayib yo; lòt bò mòn yo, li fè pi sèk.</li></ul>
<table><tr><th>Zòn klimatik</th><th>Karakteristik</th><th>Egzanp</th></tr>
<tr><td>Twopikal</td><td>cho tout ane a, imid oswa ak sezon sèk ak sezon lapli</td><td>Ayiti, Amazoni, basen Kongo, Endonezi</td></tr>
<tr><td>Sèk (dezè)</td><td>prèske pa gen lapli</td><td>Sahara, Atacama, dezè Arabi</td></tr>
<tr><td>Tanpere</td><td>dous, kat sezon</td><td>Lafrans, sid Chili, lès Lachin</td></tr>
<tr><td>Kontinantal</td><td>ete cho, ivè frèt anpil</td><td>Kanada, Larisi</td></tr>
<tr><td>Polè</td><td>frèt tout ane a</td><td>Antatik, Groenland</td></tr></table>
<h4>2. Efè sè ak chanjman klimatik</h4>
<p>Gen gaz tankou gaz kabonik (CO<sub>2</sub>) ak metàn ki kenbe yon pati nan chalè k ap kite Latè, tankou yon dra. <b>Efè sè</b> natirèl sa a fè planèt la bon pou viv. Depi Revolisyon endistriyèl la, moun mete anpil plis nan gaz sa yo, sitou lè yo boule chabon, petwòl ak gaz, epi lè yo koupe forè. CO<sub>2</sub> nan lè a pase de anviwon 280 pati pa milyon (ppm) anvan 1800 a plis pase 420 ppm jodi a. Planèt la chofe anviwon 1,1 a 1,3 °C depi fen 19yèm syèk la. Rapò syantifik yo (GIEC/IPCC) di aktivite moun se kòz prensipal la.</p>
<h4>3. Konsekans</h4>
<ul><li>Nivo lanmè a ap monte (dlo a gonfle lè l chofe, epi glas ki sou tè yo ap fonn).</li>
<li>Plis gwo chalè, gwo lapli ak sechrès; siklòn ki pi fò an mwayèn.</li>
<li>Koray yo ap blanchi; lapèch ak agrikilti soufri.</li></ul>
<p><b>Ti peyi zile ki an devlopman</b> (Ayiti, Jamayik, Bahamas, Fidji, Tuvalu, Maldiv...) voye trè piti gaz, men se yo ki pi an danje. Ansanm nan Alyans ti Eta zile yo, yo te goumen pou objektif 1,5 °C ki ekri nan <b>Akò Pari (2015)</b>, ki vle kenbe rechofman an byen anba 2 °C.</p>
<h4>4. Reyaji: atenyasyon ak adaptasyon</h4>
<table><tr><th>Atenyasyon (diminye kòz la)</th><th>Adaptasyon (viv ak efè yo)</th></tr>
<tr><td>enèji solè ak van, recho ki pa boule twòp chabon</td><td>plante ak pwoteje mangwòv kont lanmè k ap monte</td></tr>
<tr><td>plante pyebwa, pwoteje forè</td><td>plant ki reziste sechrès, ranmase dlo lapli</td></tr>
<tr><td>transpò an komen</td><td>sistèm avètisman, kay ki pi solid</td></tr></table>
<div class="ex"><b>Analiz sous: "Koub Keeling" la.</b> Depi 1958, yo mezire CO<sub>2</sub> sou vòlkan Mauna Loa, nan Hawaï, gras a yon pwojè syantifik Charles David Keeling te lanse. Koub la monte chak ane, ak yon ti zigzag selon sezon yo.
<ol><li><b>Kiyès?</b> Syantifik nan enstiti rechèch, ak enstriman pou mezire.</li>
<li><b>Ki kote e poukisa la?</b> Lwen vil ak faktori, pou polisyon zòn nan pa fose rezilta a.</li>
<li><b>Fyab?</b> Wi, anpil: menm metòd la depi plis pase 60 an, lòt estasyon nan mond lan verifye l.</li>
<li><b>Limit:</b> li montre CO<sub>2</sub>, se pa tanperati. Pou konekte de bagay yo, fòk ou gen lòt sous.</li></ol>
Konpare: ou konn tande "Ayiti gen sèlman 2 % forè ki rete". Etid yo bay chif ki diferan anpil sou kantite pyebwa Ayiti genyen, selon si yo konte sèlman vye forè natirèl oswa tout pyebwa, menm pyebwa fwi ak pyebwa nan jaden. Toujou mande: <b>kisa egzakteman yo te mezire, e kijan?</b></div>
<div class="try"><b>Ann eseye.</b> Atenyasyon oswa adaptasyon? (a) bati yon kay sou poto nan yon zòn ki konn inonde; (b) yon lekòl ki mete panno solè; (c) replante mangwòv bò lanmè.
<details><summary>Repons</summary>(a) adaptasyon; (b) atenyasyon; (c) toude: mangwòv pwoteje kot la kont lanm yo (adaptasyon) epi li stoke kabòn (atenyasyon).</details></div>
<div class="tip"><b>Atansyon:</b> yon jou ki fè frèt pa pwouve chanjman klimatik pa egziste, e yon jou ki fè cho pa pwouve l non plis. Klima se mwayèn sou anpil tan.</div>`,
      quiz: [
        ["Ki fraz ki dekri klima, pa tan an?",["Li fè nwaj maten an.","Ap gen loraj aswè a.","Okap fè cho tout ane a, ak yon sezon lapli.","Yè 20 mm lapli te tonbe."],2,"Klima dekri mwayèn sou anpil ane."],
        ["Poukisa Kenskòf pi fre pase Pòtoprens?",["Li pi lwen ekwatè a","Li pi wo an altitid","Li gen plis machin","Li nan yon lòt fizo orè"],1,"Tanperati a bese anviwon 6 °C chak 1 000 m altitid."],
        ["Pi gwo kòz moun lakòz nan chanjman klimatik jodi a se:",["boule kabiran fosil ak koupe forè","vòlkan","Lalin k ap pwoche","tranblemanntè"],0,"Boule chabon, petwòl ak gaz epi koupe forè ajoute gaz ki kenbe chalè."],
        ["Plante mangwòv pou diminye domaj lanmè k ap monte se sitou yon egzanp:",["pwen cho","debwazman","efè sè","adaptasyon"],3,"Sa ede moun viv ak efè chanjman klimatik; mangwòv la stoke kabòn tou."],
        ["Poukisa yo konsidere mezi CO2 Mauna Loa yo fyab?",["Estasyon an nan yon gwo vil","Se yon politisyen ki ekri l","Menm metòd serye depi 1958, lòt estasyon verifye l","Li mezire tanperati dirèkteman"],2,"Mezi ki long e regilye, lwen polisyon, lòt kote verifye, se yon prèv solid."]
      ],
      explain: "Eksplike poukisa ti peyi zile tankou Ayiti an gwo danje ak chanjman klimatik, alòske yo voye trè piti gaz."
    },
    {
      id: "w4",
      t: "Premye sivilizasyon yo",
      s: "Mezopotami, Ejip, Vale Endis, Lachin ak Amerik (Maya, Enka, Tayino)",
      goals: [
        "Mwen konn rekonèt karakteristik premye sivilizasyon yo genyen an komen ak poukisa anpil ladan yo te fèt bò larivyè.",
        "Mwen konn konpare sivilizasyon nan Azi, Afrik ak Amerik.",
        "Mwen konn eksplike kijan istoryen ak akeyològ konnen pèp ki pa t kite anpil ekriti."
      ],
      body: `<p>Gen anviwon 10 000 an, nan plizyè rejyon nan mond lan, moun te kòmanse fè jaden. Agrikilti te bay <b>sipli</b> (manje an plis), konsa se pa tout moun ki te oblije travay tè. Gen moun ki te vin prèt, sòlda, komèsan, skrib oswa atizan. Bouk yo vin tounen vil. Istoryen yo pale de <b>sivilizasyon</b> lè nou jwenn: vil, yon gouvènman, metye espesyalize, klas sosyal, yon relijyon òganize, e souvan ekriti ak gwo moniman.</p>
<h4>1. Sivilizasyon bò gwo rivyè</h4>
<table><tr><th>Sivilizasyon</th><th>Ki kote / ki lè (apeprè)</th><th>Sa nou sonje</th></tr>
<tr><td>Mezopotami (Simè, Babilòn)</td><td>ant rivyè Tig ak Efrat (Irak jodi a), depi 3500 anvan epòk nou an (av. E.N.)</td><td>ekriti kineyifòm (vè 3200 av. E.N.), wou, lwa Amoura (vè 1754 av. E.N.)</td></tr>
<tr><td>Ansyen Ejip</td><td>rivyè Nil, inifye vè 3100 av. E.N.</td><td>yewoglif, farawon, Gran piramid Giza (vè 2560 av. E.N.)</td></tr>
<tr><td>Vale Endis (sivilizasyon Arapa)</td><td>rivyè Endis (Pakistan ak nòdwès Lend jodi a), vè 2600-1900 av. E.N.</td><td>vil ki te byen planifye tankou Mohenjo-daro, ak kanal egou ak basen; pèsonn poko konn li ekriti yo</td></tr>
<tr><td>Ansyen Lachin (Shang)</td><td>Larivyè Jòn (Huang He), vè 1600-1046 av. E.N.</td><td>travay an bwonz, zo divinasyon ak pi ansyen karaktè chinwa yo</td></tr></table>
<p>Larivyè te bay dlo pou jaden, tè fètil gras a inondasyon, pwason, ak yon wout pou komès. Men inondasyon te ka kraze tou: fòk moun te fouye kanal e bati dig, sa ki te mande òganizasyon ak chèf.</p>
<h4>2. Amerik yo</h4>
<p>Sivilizasyon nan Amerik yo te devlope poukont yo, san kontak ak Azi oswa Ewòp.</p>
<ul><li><b>Caral (Norte Chico, Perou)</b>, vè 3000 av. E.N.: youn nan pi ansyen vil sou latè, ak piramid.</li>
<li><b>Maya yo</b> (Meksik ak Amerik Santral), peryòd klasik vè 250-900 epòk nou an: vil-Eta tankou Tikal ak Palenque, yon sistèm ekriti konplè, kalandriye ki te presi anpil, ak yon siy pou zewo. Gen plizyè milyon moun Maya ki toujou ap viv nan rejyon an jodi a.</li>
<li><b>Enka yo</b> (mòn And, 15yèm-16yèm syèk): kapital Kouzko, anviwon 40 000 km wout, jaden an tèras, ak <b>kipou</b>, kòd ak ne pou anrejistre chif.</li>
<li><b>Tayino yo</b> (Gran Zantiy, ladan l Ayiti, vè 1200-1500): Ayiti te divize an senk kasika ki te gen kasik ki dirije yo, tankou Zaragwa, kote Anakawona te yon chèf yo te respekte anpil. Yo te plante manyòk, mayi ak patat sou ti bit tè yo rele <b>konouko</b>, yo te fè kannòt, yo te jwe yon jwèt boul (batey), epi yo te onore lespri yo te reprezante ak <b>zemi</b>. Non "Ayiti" ak mo tankou amak, kannòt ak siklòn (huracán) soti nan lang tayino.</li></ul>
<div class="ex"><b>Analiz sous: kijan nou konnen Tayino yo?</b> Tayino yo pa t kite gwo tèks ekri; donk nou sèvi ak de kalite sous.
<ol><li><b>Sa Panyòl te ekri</b>, tankou Bartolomé de las Casas (16yèm syèk). <i>Kiyès?</i> Yon prèt panyòl ki te gen tè Tayino t ap travay pou li anvan, epi ki te vin denonse jan yo t ap maltrete yo. <i>Poukisa?</i> Pou konvenk wa Espay pwoteje pèp endijèn yo. <i>Fyab?</i> Li te wè kèk nan evènman yo ak pwòp je l, men li ka te grosi kèk chif pou defann kòz li, epi li t ap gade lavi Tayino yo ak je yon Ewopeyen ak yon kretyen.</li>
<li><b>Akeyoloji</b>: kanari, zemi, zouti, tras kay ak teren jwèt boul. Bagay sa yo pa t fèt pou konvenk pèsonn, men fòk nou entèprete yo.</li>
<li>Epitou: etid ADN montre anpil moun nan Karayib la jodi a gen zansèt tayino, e kèk mo ak manje tayino (tankou kasav) toujou la.</li></ol>
<b>Bon metòd:</b> mete plizyè kalite sous ansanm epi konpare yo.</div>
<div class="try"><b>Ann eseye.</b> Bay de rezon ki fè anpil sivilizasyon te fèt bò larivyè, ak yon danje ki genyen lè w rete la.
<details><summary>Repons</summary>Rezon: dlo pou bwè ak pou jaden; tè fètil inondasyon yo kite; pwason; transpò ak komès an batiman. Danje: inondasyon ki kraze tout bagay (oswa maladi ki gen rapò ak dlo).</details></div>
<div class="tip"><b>Dat yo:</b> anvan epòk nou an (av. E.N., oswa av. J.-K.), nou konte an aryè: 3000 av. E.N. pi ansyen pase 1000 av. E.N. Apre, nou konte nòmalman.</div>`,
      quiz: [
        ["Poukisa agrikilti te pèmèt vil yo fèt?",["Li te ranplase bezwen dlo","Li te fini ak tout lagè","Li te fòse moun toujou ap deplase","Li te bay sipli, konsa kèk moun te ka fè lòt metye"],3,"Sipli manje yo te pèmèt metye espesyalize tankou prèt, skrib ak komèsan."],
        ["Ki sivilizasyon ki te devlope bò rivyè Nil?",["Mezopotami","Enka yo","Ansyen Ejip","Shang yo"],2,"Sivilizasyon ejipsyen an te depann de dlo ak inondasyon Nil la."],
        ["Kisa ki espesyal nan ekriti Vale Endis la?",["Se premye alfabè a","Pèsonn poko rive li l","Yo te grave l sèlman sou piramid","Se Maya yo ki te envante l"],1,"Chèchè yo toujou pa konn li l; se sitou akeyoloji ki ede nou."],
        ["Enka yo te anrejistre chif ak:",["kipou (kòd ak ne)","tablèt ajil","zo divinasyon","yewoglif sou papiris"],0,"Kipou te sèvi pou fè kont ak rejis."],
        ["Las Casas se yon sous ki itil men ki gen limit sou Tayino yo paske:",["li menm li te Tayino","li te viv nan 20yèm syèk","li pa t janm vin nan Karayib","li te wè evènman yo men li t ap ekri pou konvenk e li ka te grosi bagay"],3,"Se yon temwen ki te gen yon objektif klè; istoryen yo verifye sa l di ak lòt prèv."]
      ],
      explain: "Eksplike kijan istoryen yo ka konnen yon pèp, tankou Tayino yo, ki pa t kite gwo tèks ekri."
    },
    {
      id: "w5",
      t: "Gran anpi ansyen yo ak komès",
      s: "Lagrès, Wòm, Lachin Han, Mali, wout swa ak jan lide yo gaye",
      goals: [
        "Mwen konn dekri prensipal karakteristik Lagrès, Wòm, Lachin Han ak anpi Mali.",
        "Mwen konn eksplike kijan wout komès yo te konekte Afrik, Azi ak Ewòp.",
        "Mwen konn eksplike kijan lide, envansyon ak relijyon te gaye sou wout sa yo."
      ],
      body: `<p>Ant anviwon 500 anvan epòk nou an ak 1500 epòk nou an, gwo Eta ak anpi te grandi an Afrik, an Azi ak an Ewòp. Wout komès te konekte yo, e wout sa yo pa t pote machandiz sèlman, men tou <b>lide, teknik, relijyon ak maladi</b>.</p>
<h4>1. Kat gwo pouvwa</h4>
<table><tr><th>Pouvwa</th><th>Dat (apeprè)</th><th>Karakteristik</th></tr>
<tr><td>Ansyen Lagrès (vil-Eta tankou Atèn ak Spat)</td><td>vè 800-146 av. E.N.</td><td>Atèn te kreye yon premye <b>demokrasi</b> nan 5yèm syèk av. E.N., men se sèlman gason sitwayen lib ki te granmoun ki te ka vote; ni fanm ni esklav pa t ka vote. Filozofi, teyat, matematik.</td></tr>
<tr><td>Wòm</td><td>Repiblik depi 509 av. E.N.; Anpi depi 27 av. E.N.; anpi lwès la fini an 476</td><td>Lwa, wout, akedik, lang laten. Anpi lès la (Bizans) te dire jiska 1453.</td></tr>
<tr><td>Lachin Han</td><td>206 av. E.N.-220 epòk nou an</td><td>Fonksyonè ki pase egzamen; papye (yo te amelyore l vè ane 105); swa; louvri wout nan direksyon lwès.</td></tr>
<tr><td>Anpi Mali (Afrik de Lwès)</td><td>vè 1235-1600</td><td>Soundyata Keyita te fonde l; li te rich ak lò ak komès; Tonbouktou te yon sant konesans.</td></tr></table>
<h4>2. Mansa Mousa ak komès travè Sahara</h4>
<p>Mali te kontwole min lò ak komès travè dezè Sahara a: karavàn chamo te boukante <b>lò</b> Afrik de Lwès kont <b>sèl</b> dezè a, ansanm ak twal, kwiv ak liv. <b>Mansa Mousa</b> (te gouvènen vè 1312-1337) te fè pelerinaj Lamèk an 1324. Li te vwayaje ak plizyè milye moun ak tèlman lò, dapre ekriven ejipsyen al-Umari, pri lò te bese nan Kairo pandan plizyè ane. Li te tounen ak savan ak achitèk; moske ak bibliyotèk Tonbouktou te vin byen popilè.</p>
<h4>3. Wout swa ak Oseyan Endyen</h4>
<p><b>Wout swa</b> yo se te yon rezo wout atè ki te konekte Lachin, Azi Santral, Pès, Lend, Arabi ak Mediterane. Se pa anpil komèsan ki te fè tout wout la: machandiz yo te pase de men an men. Sou <b>Oseyan Endyen</b>, batiman yo te sèvi ak <b>van mouson</b>, ki chanje direksyon selon sezon an, pou konekte Afrik de Lès (Kilwa, Mombasa), Arabi, Lend ak Azi di Sidès.</p>
<table><tr><th>Soti lès ale lwès</th><th>Soti lwès ale lès</th></tr>
<tr><td>swa, papye, pòslèn, te, pita poud zam</td><td>chwal, vè, lò ak ajan, lenn</td></tr></table>
<h4>4. Kijan lide ak relijyon te gaye</h4>
<ul><li><b>Boudis</b> la te fèt an Lend (vè 5yèm syèk av. E.N.) epi li te gaye sou wout swa yo jiska Lachin, Kore ak Japon, gras a mwàn ak komèsan.</li>
<li><b>Krisyanis</b> la te fèt nan 1ye syèk la nan lès Anpi women an epi li te gaye nan vil ak wout anpi a; li te vin relijyon ofisyèl anpi a an 380. Li te rive an Etyopi (Aksoum) tou nan 4yèm syèk la.</li>
<li><b>Islam</b> te fèt an Arabi nan 7yèm syèk la. Li te gaye pa konkèt nan kèk rejyon, e an Afrik de Lwès ak an Azi di Sidès, sitou gras a komèsan ak moun lèt.</li>
<li>Lide tankou sistèm chif endyen an (ak zewo), ki te rive an Ewòp gras a savan arab, te swiv menm wout yo. Maladi tou: lapès nwa te gaye sou wout komès yo nan ane 1340 yo.</li></ul>
<div class="ex"><b>Analiz sous: Atlas katalan an (1375).</b> Kat sa a, yo te fè l Majòk (Espay), montre yon wa afriken ki gen kouwòn ki kenbe yon gwo moso lò. Ekriti a prezante l kòm wa Mali.
<ol><li><b>Kiyès ki fè l?</b> Yon atelye kat nan Majòk, petèt kat jwif Abraham Cresques, pou yon wa ewopeyen.</li>
<li><b>Ki lè?</b> Anviwon 50 an apre pelerinaj Mansa Mousa.</li>
<li><b>Poukisa?</b> Pou montre yon chèf pwisan mond yo te konnen ak richès li yo.</li>
<li><b>Kisa li aprann nou?</b> Ke richès Mali te popilè an Ewòp. Moun ki fè kat la pa t janm al Mali: detay yo soti nan istwa komèsan te rakonte.</li>
<li><b>Fyabilite:</b> bon prèv pou repitasyon Mali; prèv ki pi fèb pou kijan Mali te ye vre. Fòk nou konpare l ak sous arab tankou al-Umari ak Ibn Battuta, ki te vizite Mali an 1352-1353.</li></ol></div>
<div class="try"><b>Ann eseye.</b> Yo jwenn yon echap swa chinwa epòk Han nan yon kavo women. Pa gen okenn komèsan chinwa ki te janm rive Wòm. Kijan echap la fè rive la?
<details><summary>Repons</summary>Sou wout swa yo, de komèsan an komèsan: soti Lachin rive nan men komèsan Azi Santral, apre sa nan men moun Pès ak lòt, jiska pò Mediterane yo ak Wòm. Chak moun te revann li ak benefis.</details></div>
<div class="tip"><b>Rete net:</b> lè w ap pale de yon relijyon, di sa fidèl yo kwè ("boudis yo swiv ansèyman Bouda") ak kijan li te gaye, san w pa jije kiyès ki vre.</div>`,
      quiz: [
        ["Kiyès ki te ka vote nan demokrasi ansyen Atèn?",["Sèlman gason sitwayen lib ki te granmoun","Tout moun ki te rete Atèn","Sèlman fanm ak esklav","Sèlman wa a"],0,"Demokrasi Atèn pa t konte fanm, esklav ak etranje."],
        ["Komès travè Sahara a te boukante sitou:",["swa kont te","kafe kont sik","chwal kont diri","lò kont sèl"],3,"Karavàn yo te pote lò Afrik de Lwès monte nan nò, e sèl Sahara desann nan sid."],
        ["Poukisa pelerinaj Mansa Mousa an 1324 popilè konsa?",["Li te konkeri Ejip","Li te dekouvri Amerik","Li te depanse tèlman lò, valè lò te bese nan Kairo","Li te fonde Wòm"],2,"Dapre al-Umari, depans li yo te fè valè lò bese nan Kairo."],
        ["Maren Oseyan Endyen yo te planifye vwayaj yo selon:",["siklòn","van mouson","wout swa","meridyen Greenwich"],1,"Mouson soufle nan yon direksyon mwatye ane a, apre sa li vire nan lòt direksyon an."],
        ["Kijan Islam te rive sitou an Afrik de Lwès?",["Gras a komèsan ak moun lèt ki te travèse Sahara","Pa wout swa nan Lachin","Gras a eksploratè panyòl","Gras a Enka yo"],0,"Komèsan ak savan mizilman te pote l sou wout travè Sahara yo."]
      ],
      explain: "Eksplike, ak yon egzanp, kijan yon wout komès te ka pote lòt bagay pase machandiz."
    },
    {
      id: "w6",
      t: "Rankont: eksplorasyon, echanj ak esklavaj",
      s: "Gwo eksplorasyon yo, echanj kolonbyen an, trèt atlantik la ak rezistans",
      goals: [
        "Mwen konn eksplike poukisa Eta ewopeyen yo te voye ekspedisyon ak sa k te pase lè yo rive nan Amerik.",
        "Mwen konn dekri echanj kolonbyen an ak efè li sou diferan pèp.",
        "Mwen konn dekri trèt atlantik la ak tout fason Afriken yo te fè esklav yo te reziste."
      ],
      body: `<p>Nan 15yèm syèk la, plizyè pouvwa t ap eksplore oseyan yo. Ant 1405 ak 1433, flòt chinwa amiral <b>Zheng He</b> te navige jiska Afrik de Lès. Pòtigal ak Espay te vle rive dirèkteman pa lanmè kote epis ak lò Azi ak Afrik yo te ye, san yo pa peye entèmedyè Mwayen Oryan ak Itali. Nouvo batiman, bousòl ak pi bon kat te fè gwo vwayaj yo posib.</p>
<h4>Liy tan</h4>
<table><tr><th>Dat</th><th>Evènman</th></tr>
<tr><td>1492</td><td>Kristòf Kolon, k ap travay pou Espay, rive Bahamas (oktòb), apre sa Kiba ak Ayiti (desanm), li rele l Ispayola.</td></tr>
<tr><td>1494</td><td>Trete Tòdesiyas: Espay ak Pòtigal separe tè yo "dekouvri" ant yo, san yo pa mande pèp ki t ap viv ladan yo anyen.</td></tr>
<tr><td>1498</td><td>Vasco de Gama (Pòtigal) rive an Lend lè l fè wonn Afrik.</td></tr>
<tr><td>1519-1522</td><td>Ekspedisyon Magellan te kòmanse a fè wonn latè.</td></tr>
<tr><td>1519-1533</td><td>Espay konkeri anpi aztèk (Mexica) ak anpi enka.</td></tr></table>
<h4>Kisa k te rive Tayino yo?</h4>
<p>Nan kèk dizèn ane, popilasyon tayino Ayiti a te prèske disparèt. Kòz yo: maladi tankou varyòl, kò yo pa t gen defans kont yo; travay fòse nan min lò ak nan jaden (sistèm <b>ankomyenda</b>); vyolans ak grangou. An 1503, Panyòl yo te arete Anakawona epi pita yo touye l. Gen Tayino ki te reziste: kasik <b>Anrikiyo</b> te dirije yon revòlt nan mòn Bawoko depi 1519 rive 1533, e li te jwenn yon akò lapè.</p>
<h4>Echanj kolonbyen an</h4>
<p>Kontak la te kreye yon gwo echanj plant, bèt, moun ak maladi ant de bò Atlantik la.</p>
<table><tr><th>Soti nan Amerik ale nan rès mond lan</th><th>Soti Afrik, Ewòp ak Azi vin nan Amerik</th></tr>
<tr><td>mayi, pòmdetè, manyòk, tomat, kakawo, piman, pistach</td><td>chwal, bèf, kochon, ble, diri, kann, kafe, bannann</td></tr>
<tr><td>(kèk maladi)</td><td>varyòl, lawoujòl, grip, malarya, lafyèv jòn</td></tr></table>
<p>Manyòk ak mayi te vin manje enpòtan an Afrik; pòmdetè te ede popilasyon Ewòp ogmante. Men nan Karayib la, yo te plante kann nan <b>plantasyon</b> ki te bezwen yon kantite travayè ki pa t gen limit.</p>
<h4>Trèt atlantik la</h4>
<p>Depi 16yèm rive 19yèm syèk, anviwon <b>12,5 milyon</b> Afriken te mete nan batiman pa fòs pou al nan Amerik; anviwon 10,7 milyon te sove nan travèse a ("Pasaj Mitan an"), dapre baz done SlaveVoyages. Batiman yo te konn fè yon "komès triyangilè": machandiz ewopeyen al Afrik de Lwès ak Afrik Santral, kaptif yo al nan Amerik, epi sik, kafe, koton ak tabak al Ewòp. Nan Sendomeng (franse depi 1697), koloni ki te pi rich nan Karayib la nan 18yèm syèk, Afriken yo te fè esklav yo te pi plis anpil pase moun lib yo.</p>
<h4>Rezistans</h4>
<ul><li>Revòlt sou batiman ak sou plantasyon; travay dousman; kase zouti.</li>
<li>Kenbe lang, relijyon, mizik ak memwa vivan: kilti sa a te bay kreyòl, vodou ak mizik karayibeyen.</li>
<li><b>Mawonaj</b>: sove pou fòme kominote lib, tankou Palmares nan Brezil (detwi an 1694-1695; chèf Zumbi), Mawon Jamayik yo ak rèn Nanny, ak mawon nan mòn Sendomeng yo.</li></ul>
<div class="ex"><b>Analiz sous: plan batiman "Brookes" la (1788).</b> Desen popilè sa a montre plizyè santèn kaptif yo sere youn sou lòt nan yon batiman negriye britanik.
<ol><li><b>Kiyès ki fè l?</b> Militan britanik ki te kont trèt la (abolisyonis).</li>
<li><b>Poukisa?</b> Pou choke piblik la e konvenk Palman an entèdi trèt la.</li>
<li><b>Fyab?</b> Li baze sou mezi ofisyèl yon vrè batiman, men li montre yon sèn ki an lòd e ki kalm: li ka menm <i>montre mwens</i> soufrans pase sa k te genyen. Objektif li se te konvenk, men sa pa fè l fo.</li>
<li><b>Konpare ak:</b> otobiyografi (1789) Olaudah Equiano, yon ansyen esklav ki te vin abolisyonis. Istoryen yo diskite kèk detay sou anfans li, sa montre poukisa nou konpare sous yo.</li></ol></div>
<div class="try"><b>Ann eseye.</b> Klase an "avantaj pou yon moun" oswa "malè pou yon moun": (a) pòmdetè rive an Ewòp; (b) varyòl rive nan Karayib; (c) plantasyon kann nan Sendomeng. Apre sa di <i>pou kiyès</i>.
<details><summary>Repons</summary>(a) avantaj: Ewopeyen yo jwenn yon manje bon mache e ki nourisan. (b) malè: pèp endijèn yo mouri an kantite. (c) toude: kolon ak gwo komèsan an Frans vin rich; Afriken yo te fè esklav yo sibi travay fòse ak vyolans. Mande "pou kiyès?" se yon kesyon esansyèl nan istwa.</details></div>
<div class="tip"><b>Mo yo konte:</b> istoryen yo souvan di "moun yo te fè esklav" olye "esklav", pou yo raple esklavaj se yon bagay yo te fè sou moun, se pa sa moun sa yo te ye.</div>`,
      quiz: [
        ["Ki navigatè ki te mennen flòt chinwa jiska Afrik de Lès nan kòmansman 15yèm syèk la?",["Vasco de Gama","Zheng He","Magellan","Ibn Battuta"],1,"Zheng He te dirije sèt gwo ekspedisyon ant 1405 ak 1433."],
        ["Ki pi gwo kòz ki fè popilasyon tayino a disparèt?",["Maladi, travay fòse ak vyolans apre 1492","Yon vòlkan","Yo tout te ale an Afrik","Yon gwo sechrès anvan 1492"],0,"Epidemi, ankomyenda ak vyolans te kraze Tayino yo."],
        ["Ki plant ki soti NAN Amerik ale nan rès mond lan?",["kann","kafe","ble","manyòk"],3,"Manyòk soti Amerik di Sid; kann, kafe ak ble soti nan Ansyen Mond lan."],
        ["Apeprè konbyen Afriken yo te mete pa fòs nan batiman nan trèt atlantik la?",["anviwon 125 000","anviwon 1,2 milyon","anviwon 12,5 milyon","anviwon 125 milyon"],2,"Rejis batiman yo ranmase nan SlaveVoyages bay anviwon 12,5 milyon moun yo te anbake."],
        ["Poukisa abolisyonis yo te pibliye plan batiman Brookes la?",["Pou vann batiman","Pou konvenk piblik la ak Palman an entèdi trèt la","Pou fòme maren","Pou selebre trèt la"],1,"Objektif li se te konvenk; li te baze sou vrè mezi yon batiman."]
      ],
      explain: "Eksplike kijan echanj kolonbyen an te ka bon pou yon gwoup moun e terib pou yon lòt."
    },
    {
      id: "w7",
      t: "Epòk revolisyon yo",
      s: "Revolisyon ameriken, franse, ayisyen (1791-1804) ak endepandans Amerik Latin",
      goals: [
        "Mwen konn eksplike kòz ak rezilta revolisyon ameriken an ak revolisyon franse a.",
        "Mwen konn rakonte Revolisyon ayisyen an e eksplike poukisa li inik.",
        "Mwen konn eksplike kijan Ayiti te ede endepandans peyi Amerik Latin yo."
      ],
      body: `<p>Ant 1775 ak 1825, revolisyon te eklate toupatou bò Atlantik la. Lide yo (libète, egalite, dwa pèp yo) ak evènman yo te konekte yo. Men chak revolisyon te reponn yon kesyon nan fason pa l: <b>libète, pou kiyès?</b></p>
<h4>1. Revolisyon ameriken an (1775-1783)</h4>
<p>Trèz koloni britanik nan Amerik di Nò pa t dakò peye taks yo te vote san reprezantan yo. <b>Deklarasyon Endepandans</b> lan (4 jiyè 1776) di "tout moun kreye egal", poutan esklavaj te kontinye nan nouvo Etazini an. Lafrans te ede rebèl yo. Anviwon 500 a 800 nonm lib koulè ki soti Sendomeng, <b>Chasè-Volontè</b> yo, te goumen nan syèj Savana (1779); dapre tradisyon an, kèk ladan yo, tankou Henri Christophe, te vin chèf an Ayiti pita. Yo rekonèt endepandans lan an 1783.</p>
<h4>2. Revolisyon franse a (apati 1789)</h4>
<p>Lafrans te gen gwo dèt, an pati paske li te ede Ameriken yo, e sosyete a te divize an "lòd" ki pa t egal. 14 jiyè 1789, foul la pran Bastiy. An out 1789, <b>Deklarasyon dwa moun ak sitwayen</b> an di moun fèt lib e egal an dwa. Yo touye wa a an 1793. An 1794, Konvansyon an aboli esklavaj nan koloni yo. An 1802, anba Napoleyon Bonapat, Lafrans retabli esklavaj nan kèk koloni (tankou Gwadloup) epi li voye yon lame pou repran Sendomeng.</p>
<h4>3. Revolisyon ayisyen an (1791-1804)</h4>
<table><tr><th>Dat</th><th>Evènman</th></tr>
<tr><td>Out 1791</td><td>Seremoni Bwa Kayiman; kèk jou apre (22-23 out), yon gwo soulèvman esklav kòmanse nan Nò.</td></tr>
<tr><td>1793</td><td>Komisè franse Sonthonax deklare fen esklavaj nan Nò; pita yo pwolonje l nan tout koloni an.</td></tr>
<tr><td>1794-1801</td><td>Tousen Louvèti vin pi gwo jeneral la, apre sa gouvènè; Konstitisyon 1801 li a nonmen l gouvènè pou tout lavi.</td></tr>
<tr><td>1802</td><td>Napoleyon voye lame jeneral Leclerc; yo arete Tousen epi depòte l an Frans, kote li mouri nan fò Joux an avril 1803.</td></tr>
<tr><td>18 novanm 1803</td><td>Batay Vètyè: Lame endijèn Jan-Jak Desalin t ap kòmande a bat Franse yo.</td></tr>
<tr><td>1ye janvye 1804</td><td>Nan Gonayiv, Desalin pwoklame endepandans <b>Ayiti</b>, non tayino zile a.</td></tr></table>
<p>Poukisa li inik? Se <b>sèl revolisyon esklav ki te genyen</b> e ki te fonde yon Eta endepandan. Ayiti vin premye peyi nan Amerik ki aboli esklavaj pou tout tan, e dezyèm peyi endepandan nan Amerik. Anpil pouvwa te refize rekonèt li. An 1825, Lafrans egzije, ak menas bato lagè, yon "endamnite" 150 milyon fran (yo bese l a 90 milyon an 1838); peye l, ak prè, te peze sou ekonomi Ayiti pandan plizyè jenerasyon. Desalin vin anperè an 1804, e yo asasinen l 17 oktòb 1806.</p>
<h4>4. Endepandans Amerik Latin ak èd Ayiti</h4>
<p>An 1815, Simón Bolívar, ki te pèdi e ki te an egzil, vin Ayiti. Prezidan <b>Alexandre Pétion</b> ba li zam, bato, lajan ak volontè, epi li mande l an echanj pou l libere esklav yo nan peyi l ap libere yo. Ekspedisyon Bolívar yo pati Okay ak Jakmèl an 1816. Pita li libere anpil esklav, menm si abolisyon total la te rive pi ta nan peyi sa yo. Endepandans yo swiv nan tout rejyon an: Gran Kolonbi (1819-1821), Meksik (1821, apre apèl Hidalgo an 1810), Perou (1821-1824), Brezil (1822).</p>
<div class="ex"><b>Analiz sous: Ak Endepandans Ayiti (1ye janvye 1804).</b>
<ol><li><b>Kiyès?</b> Louis Boisrond-Tonnerre, sekretè Desalin, te ekri l, e jeneral yo te siyen l.</li>
<li><b>Ki lè e ki kote?</b> Nan Gonayiv, touswit apre viktwa a, lè moun te toujou pè Franse yo ta retounen.</li>
<li><b>Poukisa?</b> Pou anonse endepandans lan bay pèp la ak bay mond lan, e pou fè sèman pa janm aksepte dominasyon franse ankò.</li>
<li><b>Ton an:</b> li di anpil kont Lafrans. Èske sa fè l pa fyab? Se yon sous ki fyab sou santiman ak objektif chèf yo an 1804; pou detay batay yo, fòk nou konpare l ak lòt sous (lèt sòlda, rapò franse).</li>
<li><b>Konpare:</b> lèt ofisye franse yo nan ane 1802-1803 rakonte menm lagè a nan lòt bò a. Okenn bò pa net.</li></ol></div>
<div class="try"><b>Ann eseye.</b> Deklarasyon ameriken an (1776) ak Deklarasyon franse a (1789) toude te pale de libète ak egalite. Ak yon fè nan leson an, eksplike poukisa Revolisyon ayisyen an te ale pi lwen.
<details><summary>Repons</summary>Etazini te kenbe esklavaj apre 1776, e Lafrans te retabli l nan kèk koloni an 1802. Ayiti te aboli esklavaj pou tout tan e li te fonde yon Eta ansyen esklav t ap dirije, li te aplike "libète ak egalite" pou tout moun.</details></div>
<div class="tip"><b>Kòz ak konsekans:</b> nan yon redaksyon, konekte fè yo ak mo tankou "paske", "kidonk", "sa te mennen". Revolisyon yo te enfliyanse youn lòt; yo pa t fèt poukont yo.</div>`,
      quiz: [
        ["Poukisa Deklarasyon Endepandans 1776 la pa t pote libète pou tout moun?",["Yo pa t janm siyen l","Li te konsène Lafrans sèlman","Esklavaj te kontinye Ozetazini","Yo te ekri l an Ayiti"],2,"Malgre li di 'tout moun kreye egal', nouvo peyi a te kenbe esklavaj."],
        ["Kiyès ki te voye ekspedisyon Leclerc la Sendomeng an 1802?",["Simón Bolívar","Napoleyon Bonapat","George Washington","Alexandre Pétion"],1,"Napoleyon te vle repran kontwòl koloni an."],
        ["Kisa k te pase Vètyè 18 novanm 1803?",["Lame endijèn nan te bat Franse yo","Tousen te ekri yon konstitisyon","Bolívar te rive Ayiti","Lafrans te rekonèt Ayiti"],0,"Gwo viktwa sa a te mennen nan endepandans 1ye janvye 1804."],
        ["Kisa Pétion te mande Bolívar an echanj pou èd li?",["Lò","Anyen ditou","Pou l mete Ayiti nan Gran Kolonbi","Pou l libere esklav yo nan peyi l ap libere yo"],3,"Kondisyon Pétion se te libète esklav yo."],
        ["Poukisa Revolisyon ayisyen an inik nan istwa mond lan?",["Se premye revolisyon ki te janm fèt","Li te fèt san okenn batay","Se sèl revòlt esklav ki te genyen e ki te fonde yon Eta endepandan","Se Lafrans ki te dirije l"],2,"Ansyen esklav te bat yon pouvwa kolonyal e yo te fonde yon nasyon."]
      ],
      explain: "Eksplike poukisa istoryen yo di Revolisyon ayisyen an te poze kesyon ki pi radikal nan epòk li a: libète, pou kiyès?"
    },
    {
      id: "w8",
      t: "Revolisyon endistriyèl ak enperyalis",
      s: "Faktori, vapè ak tren; separasyon Afrik la ak konsekans li",
      goals: [
        "Mwen konn eksplike sa ki te chanje pandan Revolisyon endistriyèl la ak ki kote matyè premyè li yo te soti.",
        "Mwen konn eksplike kòz ak desizyon separasyon Afrik la, ladan l Konferans Bèlen an.",
        "Mwen konn dekri efè kolonizasyon an ak rezistans pèp yo te kolonize yo."
      ],
      body: `<h4>1. Revolisyon endistriyèl la</h4>
<p>Apati anviwon 1760, an Grann Bretay, pwodiksyon an kòmanse kite kay ak ti atelye pou l al nan <b>faktori</b> ki gen machin. Gwo chanjman yo:</p>
<ul><li>Machin pou file ak tise te fè twal byen vit.</li>
<li><b>Machin a vapè</b> James Watt te amelyore a (brevè 1769) te fè faktori mache, apre sa tren ak bato.</li>
<li><b>Chemen fè</b>: liy Liverpool-Manchester louvri an 1830. Vwayaj ak komès vin pi rapid anpil.</li>
<li>Moun kite andeyò pou al nan vil k ap grandi vit. Anpil travayè, menm timoun, te travay lontan anpil nan kondisyon ki danjere; sendika ak lwa te amelyore sa dousman.</li></ul>
<p>Endistri a gaye an Bèljik, an Frans, an Almay, Ozetazini ak o Japon (apre 1868). Li te bezwen <b>matyè premyè</b> ak <b>mache</b>: pa egzanp, faktori koton Grann Bretay yo te depann de koton esklav yo te plante nan sid Etazini jiska 1865.</p>
<h4>2. Enperyalis</h4>
<p><b>Enperyalis</b> se lè yon peyi pwisan pran kontwòl lòt teritwa ak lòt pèp. Nan 19yèm syèk la, pouvwa endistriyèl yo te vle matyè premyè (kawoutchou, koton, lwil palmis, minrè), nouvo mache, pò estratejik ak prestij. Anpil Ewopeyen te pretann tou yo t ap "sivilize" lòt pèp: yon lide rasis yo te sèvi pou jistifye konkèt. Nouvo zam tankou mitrayèz, ak kinin kont malarya, te fè konkèt la pi fasil.</p>
<table><tr><th>Dat</th><th>Evènman</th></tr>
<tr><td>1839-1842</td><td>Premye lagè opyòm: Grann Bretay fòse Lachin louvri pò li yo e ba li Hong Kong.</td></tr>
<tr><td>1858</td><td>Lend tonbe anba otorite dirèk Kouwòn britanik la.</td></tr>
<tr><td>Nov. 1884-fev. 1885</td><td><b>Konferans Bèlen</b>: 14 Eta (pouvwa ewopeyen, Etazini, Anpi otoman) fikse règ pou pran Afrik. Yo pa t envite okenn Afriken.</td></tr>
<tr><td>1896</td><td>Batay Adwa: Etyopi Menelik II bat Itali.</td></tr>
<tr><td>1904-1908</td><td>Twoup alman touye plizyè dizèn milye moun Herero ak Nama nan Namibi jodi a (Almay rekonèt se te yon jenosid).</td></tr>
<tr><td>1914</td><td>Anviwon 90 % Afrik anba kontwòl ewopeyen; se sèlman Etyopi ak Liberya ki rete endepandan.</td></tr></table>
<h4>3. Efè sou pèp yo te kolonize yo</h4>
<ul><li><b>Fwontyè</b> yo te trase an Ewòp koupe pèp ak wayòm an de, mete rival ansanm, e yo toujou make anpil Eta afriken.</li>
<li>Yo te reòganize <b>ekonomi</b> yo pou ekspòte matyè premyè (kilti pou ekspòtasyon, minrè), souvan ak travay fòse ak taks ki fòse moun travay pou salè.</li>
<li>Nan <b>Eta lib Kongo</b>, ki te pwopriyete pèsonèl wa Bèlj Leopold II (1885-1908), rekòt kawoutchou pa fòs te mennen pinisyon terib ak lanmò yon trè gwo kantite moun.</li>
<li>Yo te bati lekòl, chemen fè ak lopital, men sitou pou sèvi ekonomi kolonyal la ak yon ti gwoup moun.</li>
<li><b>Rezistans</b> pa t janm sispann: Samori Touré an Afrik de Lwès, revòlt Maji Maji nan Afrik de Lès alman (1905-1907), Yaa Asantewaa nan Ghana (1900), ak viktwa Etyopi nan Adwa.</li></ul>
<p><b>Ayiti ak Karayib la:</b> Etazini te okipe Ayiti depi 1915 rive 1934. Kako yo, ak Chalmay Peralt alatèt yo, te reziste; yo touye Peralt an 1919.</p>
<div class="ex"><b>Analiz sous: foto Kongo yo (vè 1904).</b> Misyonè Alice Seeley Harris te pran foto Kongolè ki te viktim sistèm kawoutchou a.
<ol><li><b>Kiyès?</b> Yon misyonè britanik ki t ap travay ak Asosyasyon pou refòm Kongo.</li>
<li><b>Poukisa?</b> Pou denonse abi yo e fè kanpay an Ewòp ak Ozetazini.</li>
<li><b>Fyab?</b> Foto yo montre vrè moun ak vrè evènman, men fotograf la te chwazi sa l montre. Yo te sèvi kòm prèv nan yon kanpay, ansanm ak temwayaj Kongolè ak yon komisyon ankèt ofisyèl (1904-1905).</li>
<li><b>Vwa ki manke:</b> kisa Kongolè yo menm t ap chwazi montre? Istoryen yo sèvi tou ak tradisyon oral pou tande yo.</li></ol></div>
<div class="try"><b>Ann eseye.</b> Bay yon rezon ekonomik ak yon rezon ki pa ekonomik pou separasyon Afrik la.
<details><summary>Repons</summary>Ekonomik: matyè premyè (kawoutchou, minrè, lwil palmis) oswa nouvo mache pou pwodui faktori yo. Pa ekonomik: prestij ak rivalite ant pouvwa ewopeyen yo, pò estratejik, oswa pretansyon rasis pou "sivilize".</details></div>
<div class="tip"><b>Gade kat la:</b> liy dwat sou yon kat Afrik se souvan fwontyè kolonyal yo te trase ak règ an Ewòp, se pa limit natirèl oswa lokal.</div>`,
      quiz: [
        ["Ki kote Revolisyon endistriyèl la te kòmanse, vè 1760?",["Lachin","Brezil","Ayiti","Grann Bretay"],3,"Faktori, machin ak vapè te devlope an gran premye an Grann Bretay."],
        ["Kiyès ki te reprezante Afriken yo nan Konferans Bèlen (1884-1885)?",["Wa Etyopi","Chèf tout wayòm afriken yo","Pa t gen okenn reprezantan afriken","Anpi Mali"],2,"Pouvwa ewopeyen yo, Etazini ak Anpi otoman te separe Afrik san Afriken yo."],
        ["Ki Eta afriken ki te bat yon lame ewopeyen nan Adwa an 1896?",["Kongo","Etyopi","Ejip","Ghana"],1,"Twoup Menelik II te bat Itali, konsa Etyopi rete endepandan."],
        ["Kisa ki te yon efè ekonomik kolonizasyon an souvan?",["Ekonomi ki vire sou ekspòtasyon matyè premyè","Tout koloni te vin endistriyèl","Yo te elimine taks","Komès ak Ewòp te kanpe"],0,"Yo te òganize koloni yo pou bay peyi endistriyèl yo matyè premyè."],
        ["Kiyès ki te dirije rezistans Kako yo pandan okipasyon ameriken an Ayiti?",["Tousen Louvèti","Menelik II","Simón Bolívar","Chalmay Peralt"],3,"Peralt te dirije rezistans ame a jiskaske yo touye l an 1919."]
      ],
      explain: "Eksplike ki lyen ki genyen ant Revolisyon endistriyèl la an Ewòp ak kolonizasyon Afrik la."
    },
    {
      id: "w9",
      t: "Ventyèm syèk la",
      s: "De gè mondyal, ONI, dwa moun, dekolonizasyon ak lagè frèt",
      goals: [
        "Mwen konn dekri kòz ak gwosè de gè mondyal yo.",
        "Mwen konn eksplike poukisa yo te kreye ONI ak Deklarasyon inivèsèl dwa moun.",
        "Mwen konn eksplike dekolonizasyon ak lagè frèt ak egzanp nan plizyè kontinan."
      ],
      body: `<h4>1. De gè mondyal</h4>
<table><tr><th></th><th>Premye Gè mondyal</th><th>Dezyèm Gè mondyal</th></tr>
<tr><td>Dat</td><td>1914-1918</td><td>1939-1945</td></tr>
<tr><td>Sa ki deklanche l</td><td>Asasina achidik Franz Ferdinand nan Sarajevo (28 jen 1914)</td><td>Almay anvayi Polòy (1ye septanm 1939)</td></tr>
<tr><td>Kòz pwofon</td><td>alyans, kous pou zam, rivalite pou koloni, nasyonalis</td><td>lapè ki te twò di an 1919, kriz ekonomik, diktati agresif (Almay nazi, Itali fachis, Japon militaris)</td></tr>
<tr><td>Moun ki mouri (estimasyon)</td><td>anviwon 15 a 20 milyon</td><td>anviwon 70 a 85 milyon, pifò se sivil</td></tr></table>
<p>Se te lagè mondyal vre. Plis pase yon milyon sòlda Lend ak plizyè santèn milye Afriken ak Karayibeyen (tankou <i>tirayè senegalè</i> yo) te goumen pou pouvwa kolonyal yo. Pandan Dezyèm Gè a, Almay nazi te fè <b>Olokòs</b> (Shoah), jenosid anviwon sis milyon Jwif, ansanm ak Rom, moun ki gen andikap ak lòt ankò. Lagè a fini an Ewòp 8 me 1945, e an Azi apre Etazini lage bonm atomik sou Iwochima ak Nagazaki (6 ak 9 out 1945); Japon rann tèt li 2 septanm 1945.</p>
<h4>2. ONI ak dwa moun</h4>
<p>Pou evite yon lòt lagè konsa, 51 peyi fonde <b>Òganizasyon Nasyonzini</b> (ONI) 24 oktòb 1945. Ayiti se youn nan manm fondatè yo. ONI travay pou lapè, dwa moun ak devlopman; jodi a li gen 193 Eta manm.</p>
<p><b>10 desanm 1948</b>, nan Pari, ONI adopte <b>Deklarasyon inivèsèl dwa moun</b> (DIDM): 30 atik ki di tout moun fèt lib e egal nan diyite ak nan dwa. Se yon komite plizyè peyi ki te ekri l, Eleanor Roosevelt (Etazini) te prezide l, avèk René Cassin (Frans), Peng-chun Chang (Lachin) ak Charles Malik (Liban). Hansa Mehta, yon Endyèn, te fè yo ekri "tout moun" (tout èt imen) olye "tout gason".</p>
<h4>3. Dekolonizasyon</h4>
<p>Apre 1945, pèp yo te kolonize yo jwenn endepandans yo, pafwa ak negosyasyon ak manifestasyon, pafwa ak lagè.</p>
<table><tr><th>Ane</th><th>Egzanp</th></tr>
<tr><td>1947</td><td>Lend ak Pakistan (ak yon separasyon ki te vyolan)</td></tr>
<tr><td>1949</td><td>Endonezi (pwoklame endepandans an 1945, Peyiba rekonèt li an 1949)</td></tr>
<tr><td>1957</td><td>Ghana, ak Kwame Nkrumah: premye koloni Afrik sid Sahara ki vin endepandan</td></tr>
<tr><td>1960</td><td>"Ane Afrik": 17 peyi afriken vin endepandan</td></tr>
<tr><td>1962</td><td>Aljeri apre yon long lagè ak Lafrans; Jamayik ak Trinite-e-Tobago</td></tr></table>
<h4>4. Lagè frèt (apeprè 1947-1991)</h4>
<p>Etazini (kapitalis, gouvènman eli) ak URSS (kominis, yon sèl pati) vin de gwo pisans rival. Yo pa t janm goumen dirèkteman youn ak lòt, men yo te konpetisyone ak alyans (OTAN 1949, Pak Varsovi 1955), kous zam nikleyè, kous nan lespas ak "lagè pa entèmedyè" nan lòt peyi tankou Kore (1950-1953), Vyetnam, Angola ak Afganistan. <b>Mi Bèlen</b> te koupe vil la an de depi 1961 rive 1989. Pandan <b>kriz misil Kiba</b> (oktòb 1962), mond lan te prèske tonbe nan yon lagè nikleyè, tou pre Ayiti. Anpil nouvo peyi endepandan te antre nan <b>Mouvman peyi ki pa aliyen</b> (1961) pou yo pa pran pou okenn bò. URSS te kraze an desanm 1991.</p>
<div class="ex"><b>Analiz sous: yon afich lagè.</b> Imajine yon afich 1942 ki montre yon sòlda ewo ak mo "Viktwa a bezwen ou!".
<ol><li><b>Kiyès ki fè l?</b> Anjeneral, yon ministè.</li>
<li><b>Poukisa?</b> Pou rekrite sòlda, vann bon lagè oswa remonte moral moun. Sa se <b>pwopagann</b>: enfòmasyon ki fèt pou konvenk, souvan lè yo montre yon sèl bò.</li>
<li><b>Èske li fyab?</b> Non, pou konnen kijan lagè a te ye vre. Men se yon trè bon prèv pou sa gouvènman an te <i>vle</i> moun panse ak santi.</li>
<li><b>Lide kle:</b> tout sous itil pou yon bagay. Kesyon an se: itil pou kisa?</li></ol></div>
<div class="try"><b>Ann eseye.</b> Poukisa yon peyi ki fèk endepandan an 1961, tankou Ghana, te ka chwazi antre nan Mouvman peyi ki pa aliyen?
<details><summary>Repons</summary>Pou l kenbe libète chwa l apre li fin genyen endepandans li, pou l pa antre nan konfli gwo pisans yo oswa nan lagè pa entèmedyè, e pou l travay ak lòt jèn nasyon pandan l ap fè komès oswa resevwa èd nan de bò yo.</details></div>
<div class="tip"><b>Ti trik pou dat yo:</b> ONI (1945) vin anvan DIDM (1948). Jounen dwa moun fete chak 10 desanm.</div>`,
      quiz: [
        ["Ki evènman ki te deklanche Premye Gè mondyal la?",["Asasina Franz Ferdinand an 1914","Bonm Iwochima","Mi Bèlen ki tonbe","Envazyon Polòy"],0,"Asasina Sarajevo a te mete alyans yo an mouvman ak deklarasyon lagè yo."],
        ["Ki lè yo te adopte Deklarasyon inivèsèl dwa moun?",["24 oktòb 1945","1ye janvye 1804","9 novanm 1989","10 desanm 1948"],3,"Asanble jeneral ONI te adopte l nan Pari 10 desanm 1948."],
        ["Ki premye peyi Afrik sid Sahara ki te vin endepandan, an 1957?",["Kenya","Aljeri","Ghana","Ayiti"],2,"Ghana, ak Kwame Nkrumah, te vin endepandan an 1957."],
        ["Poukisa yo rele l lagè 'frèt'?",["Li te fèt sitou nan Antatik","Etazini ak URSS pa t janm goumen dirèkteman youn ak lòt","Li te fèt sèlman nan ivè","Pèsonn pa t mouri"],1,"Gwo pisans yo te konpetisyone ak alyans, zam ak lagè pa entèmedyè, men yo pa t goumen youn ak lòt dirèkteman."],
        ["Yon afich lagè gouvènman an fè se sitou yon prèv pou:",["sa gouvènman an te vle moun panse","kantite egzak moun ki mouri","kijan tan an te ye pandan batay yo","lèt prive sòlda yo"],0,"Pwopagann montre objektif ak mesaj moun ki fè l la."]
      ],
      explain: "Eksplike poukisa mond lan te kreye ONI ak Deklarasyon inivèsèl dwa moun apre 1945."
    },
    {
      id: "w10",
      t: "Mond jodi a",
      s: "Popilasyon ak vil, globalizasyon, objektif devlopman dirab, sitwayen mond",
      goals: [
        "Mwen konn dekri kijan popilasyon mond lan ak vil yo ap chanje, ak poukisa moun migre.",
        "Mwen konn eksplike globalizasyon ak egzanp, ak avantaj li ak pri li.",
        "Mwen konn eksplike objektif devlopman dirab yo e planifye yon aksyon kòm sitwayen mond."
      ],
      body: `<h4>1. Popilasyon ak vil</h4>
<p>Popilasyon mond lan depase <b>8 milya</b> moun an novanm 2022 (Nasyonzini). An 1800, se te anviwon 1 milya. Kwasans lan ap ralanti nan anpil peyi paske fanmi yo vin pi piti, men li toujou rapid nan kèk rejyon an Afrik ak an Azi.</p>
<p>Depi anviwon 2007, plis pase mwatye limanite ap viv nan <b>vil</b>, e ONI prevwa anviwon de tyè an 2050. Vil ki gen plis pase 10 milyon moun rele <b>megalopòl</b>: Tokyo, Delhi, Shanghai, São Paulo, Meksiko, Kairo, Lagos ak lòt ankò. Zòn metwopoliten Pòtoprens lan gen plizyè milyon moun jodi a.</p>
<table><tr><th>Faktè ki pouse moun ale (poukisa yo kite)</th><th>Faktè ki rale moun (poukisa yo ale yon kote)</th></tr>
<tr><td>pa gen travay, ensekirite, katastwòf, sèvis ki pa bon</td><td>travay, lekòl, lopital, sekirite, fanmi ki deja la</td></tr></table>
<p>Lè yon vil grandi twò vit, sa ka bay pwoblèm: kay ki bati sou pant ki danjere, blokis, polisyon, pwoblèm dlo ak fatra. Bon planifikasyon ka ede. Moun ki lòt bò souvan voye lajan lakay: <b>transfè lajan</b> se yon gwo pati nan ekonomi Ayiti, anviwon yon senkyèm PIB la nan dènye ane yo dapre Bank mondyal.</p>
<h4>2. Globalizasyon</h4>
<p><b>Globalizasyon</b> se lè peyi ak moun vin pi konekte toujou gras a komès, vwayaj, kominikasyon ak kilti. Kontenè, entènèt ak telefòn selilè fè sa vin pi rapid anpil.</p>
<p>Egzanp: yon mayo ka fèt ak koton yo plante an Lend, yo file l e koud li nan Bangladèch oswa an Ayiti (faktori nan Nò ak nan Pòtoprens), epi yo vann li Ozetazini oswa an Ewòp.</p>
<table><tr><th>Avantaj posib</th><th>Pri posib</th></tr>
<tr><td>travay ak envestisman, pwodui ki pi bon mache, pataj lide, mizik ak medikaman</td><td>ti salè ak move kondisyon, ti biznis lokal soufri, polisyon transpò, kilti lokal ap pèdi, kriz ki gaye vit (tankou COVID-19 an 2020)</td></tr></table>
<p>Kilti a vwayaje nan tout direksyon: konpa ayisyen, afrobeats nijeryen ak K-pop koreyen tande toupatou sou latè.</p>
<h4>3. Objektif devlopman dirab yo</h4>
<p>An septanm 2015, tout Eta manm ONI te adopte <b>17 objektif devlopman dirab</b> (ODD) pou atenn anvan 2030. Egzanp: 1 Pa gen povrete; 2 Zewo grangou; 4 Edikasyon kalite; 5 Egalite fanm ak gason; 6 Dlo pwòp ak sanitasyon; 13 Aksyon pou klima; 16 Lapè, jistis ak enstitisyon solid. Pwogrè yo pa menm toupatou; anpil objektif an reta.</p>
<h4>4. Yon sitwayen mond ki aktif</h4>
<ul><li><b>Enfòme tèt ou</b> ak sous ki fyab.</li>
<li><b>Aji kote w ye</b>: netwaye yon zòn, fè yon jaden lekòl, ede pi piti yo li, ekonomize dlo.</li>
<li><b>Pran lapawòl ak respè</b>: konsèy elèv, lèt bay otorite lokal, pataje enfòmasyon ki egzat.</li>
<li><b>Respekte</b> lòt kilti ak lòt opinyon, e chèche solisyon ansanm.</li></ul>
<div class="ex"><b>Analiz sous: verifye yon enfòmasyon sou entènèt.</b> Ou wè yon piblikasyon: "Lagos se pi gwo vil sou latè kounye a!"
<ol><li><b>Kiyès ki pibliye l?</b> Yon kont anonim? Yon medya? Yon enstiti estatistik?</li>
<li><b>Ki lè?</b> Gwosè vil yo chanje; ansyen chif ka depase.</li>
<li><b>Kijan yo mezire?</b> Komin nan sèlman oswa tout zòn metwopoliten an? Definisyon diferan bay klasman diferan.</li>
<li><b>Verifye yon lòt kote:</b> gade <i>World Urbanization Prospects</i> ONI oswa yon enstiti estatistik nasyonal. Pifò klasman pa mete Lagos an premye; Tokyo, Delhi, Shanghai, Dhaka oswa Jakarta konn an tèt, selon metòd la.</li>
<li><b>Konklizyon:</b> afimasyon an pa fyab toutotan yon sous serye pa konfime l. Anvan ou pataje, verifye.</li></ol></div>
<div class="try"><b>Ann eseye.</b> Chwazi yon ODD epi dekri yon ti aksyon elèv lekòl ou a ta ka fè pou li.
<details><summary>Repons</summary>Egzanp: ODD 6 (dlo pwòp): yon kanpay pou ranje tiyo k ap koule e montre pi piti yo kijan pou yo konsève dlo pwòp. Lòt bon repons: klib lekti (ODD 4), plante pyebwa (ODD 13), resiklaj (ODD 12). Yon bon repons bay non objektif la, yon aksyon ki reyalis ak kijan w ap konnen li mache.</details></div>
<div class="tip"><b>Gwo chif:</b> 1 milya = 1 000 milyon. 8 milya moun = 8 000 000 000.</div>`,
      quiz: [
        ["Nan ki ane popilasyon mond lan te depase 8 milya dapre ONI?",["1950","2022","2000","2050"],1,"ONI te chwazi 15 novanm 2022 kòm jou mond lan te rive 8 milya moun."],
        ["Kiyès ki se yon faktè ki RALE moun nan migrasyon?",["posiblite travay nan yon vil","yon siklòn ki kraze kay","ensekirite nan yon katye","pa gen lekòl"],0,"Faktè ki rale yo atire moun nan yon kote; travay se egzanp klasik la."],
        ["Transfè lajan se:",["taks yo peye ONI","prè labank","yon kalite kontenè","lajan moun ki lòt bò voye bay fanmi yo"],3,"Se lajan moun k ap travay aletranje voye bay fanmi yo lakay."],
        ["Konbyen objektif devlopman dirab ki genyen?",["8","10","17","30"],2,"Yo te adopte 17 ODD an 2015, ak 2030 kòm dat limit."],
        ["Anvan ou pataje yon chif ki sezi w sou entènèt, premye bagay pou w fè se:",["pataje l vit anvan lòt moun","verifye kiyès ki pibliye l epi konpare l ak yon sous ki fyab","kwè l si li gen anpil 'like'","chanje chif la pou l pi klè"],1,"Verifye otè a, dat la, metòd la ak lòt sous se fason pou nou jije si yon bagay fyab."]
      ],
      explain: "Eksplike globalizasyon apati yon objè ou genyen, epi di kiyès ki ka genyen e kiyès ki ka pèdi pandan tout vwayaj li."
    }
  ]
};
