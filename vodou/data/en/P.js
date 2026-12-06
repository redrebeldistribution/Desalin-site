// Vodou page, part P: the religion itself (beliefs, nanchon, lwa, clergy, ritual, myths). English master.
DATA.vodou_P = {
  blocks: [

  // ===================== CORE BELIEFS =====================
  {
    id: "p_bondye",
    name: "Bondye: one God, far away",
    summary: `<p>Vodou is not polytheism in the simple sense. Practitioners believe in <b>one supreme God, Bondye</b> (from French <i>Bon Dieu</i>, "Good God"), also called <i>Gran Mèt</i> ("the Great Master"). Bondye created the world and the spirits, but is <b>distant</b>: there is no altar, no drum rhythm and no possession for Bondye. People address Bondye directly in prayer and in daily speech ("si Bondye vle", "if God wills"), but the practical work of religion is done with the <b>lwa</b>, the spirits who act as intermediaries.</p>
<p>Scholars compare this structure to West and Central African religions, where a remote high god (Mawu-Lisa among the Fon, Nzambi among the Kongo, Olodumare among the Yoruba) stands above many active deities. In Haiti the high God took the Christian name and was identified with the God of the Catholic Church, which most Vodou practitioners also attend. This is one reason why many Haitians do not experience Vodou and Catholicism as two separate "religions".</p>`,
    links: [
      { what: "The name comes from French", detail: "Bondye is the Haitian Creole form of Bon Dieu; Gran Mèt (\"Great Master\") is a common synonym. The vocabulary itself shows the Catholic layer of Haitian religion.", src: ["P21", "P19"] },
      { what: "A distant creator", detail: "Introductory and scholarly accounts agree that Bondye is remote from humanity and channels power through the lwa, who were created to help govern people and nature.", src: ["P19", "P16", "P8"] },
      { what: "Parallels with African high gods", detail: "Desmangles analyses Haitian theology as a meeting of African (Fon, Yoruba, Kongo) and Catholic cosmologies, with a remote creator above active spirits, a pattern found across West and Central Africa.", src: ["P4"] },
      { what: "No cult of Bondye", detail: "Métraux noted that Haitian peasants hold God in great respect but do not serve Him with rites: ceremonies, offerings and possession concern the lwa and the dead.", src: ["P2"] },
      { what: "Si Bondye vle", detail: "References to God's will are part of everyday Haitian speech across all religions, Vodou, Catholic and Protestant; the shared belief in one God is a bridge between Vodou practitioners and their Christian neighbours.", src: ["P3", "P8"] },
      { what: "Vodou as monotheism", detail: "Haitian scholar Gerdes Fleurant describes Vodou as a monotheistic religion with a single supreme God, against the stereotype of a 'pagan' cult.", src: ["P41"] }
    ],
    see: ["p_lwa", "p_chromos"]
  },

  {
    id: "p_lwa",
    name: "The lwa: spirits as intermediaries",
    summary: `<p>The <b>lwa</b> (also called <i>mistè</i>, <i>zanj</i>, <i>sen</i> or simply "the spirits") are the active powers of Vodou. Each lwa has a personality, a domain (the sea, iron and war, love, agriculture, death), favourite colours, foods, drinks, days, songs, drum rhythms and a ritual drawing (<i>vèvè</i>). They belong to "nations" (<i>nanchon</i>) named after African peoples and places, and many have several "faces" in different nations.</p>
<p>The lwa are not worshipped from afar: they <b>come</b>. In ceremonies they "mount" initiated and non-initiated people (possession) to speak, advise, heal, scold and dance. Many lwa are <b>inherited</b> in families, linked to a family's land (the lakou) and passed down with it. The Fon word <i>vodún</i>, meaning "spirit" or "deity", gave the religion its name. Since colonial times the lwa have been paired with <b>Catholic saints</b> whose printed images stand on Vodou altars.</p>`,
    links: [
      { what: "The word Vodou is Fon", detail: "Vodou comes from the Fon (Benin) word vodún, \"spirit\" or \"deity\"; the religion grew out of West African vodun combined with Catholicism in colonial Saint-Domingue.", src: ["P16"] },
      { what: "Made by God to help govern the world", detail: "The lwa are understood as spirits made by God to help govern humanity and nature, which is why they, not Bondye, receive service.", src: ["P16", "P19"] },
      { what: "Imperfect, demanding, close", detail: "Lwa are described as mercurial and imperfect beings who serve and accompany people in a relationship of reciprocity, not as remote moral gods.", src: ["P19", "P3"] },
      { what: "Names traceable to Africa", detail: "Linguistic work shows many lwa names correspond to Fon, Yoruba and Kongo words (Danbala, Ayida, Legba, Loko, Ayizan, Simbi), evidence of direct transmission by enslaved Africans.", src: ["P14", "P26"] },
      { what: "Spirits migrate between nations", detail: "Hebblethwaite documents 'spirit migration': lwa from Bight of Benin rites (Rada, Nago) also appear in Kongo-derived rites such as Petwo, sometimes under new epithets.", src: ["P14"] },
      { what: "Inherited with the land", detail: "Family lwa (lwa rasin, lwa eritaj) are served on the family's land; obligations to them pass from generation to generation with the lakou and its cemetery.", src: ["P2", "P44"] },
      { what: "Paired with saints", detail: "The Vodou ritual year follows the Catholic calendar: Ogou is celebrated on St James's Day, Danbala on St Patrick's Day, ancestors on All Saints and All Souls.", src: ["P16", "P4"] },
      { what: "Each lwa has its own vèvè", detail: "Every lwa has a ritual drawing, the vèvè, that recalls its attributes and is traced on the ground to call it.", src: ["P41", "P25"] }
    ],
    see: ["p_nanchon", "p_possession", "p_chromos", "p_sosyete_lakou", "h2"]
  },

  {
    id: "p_lemo",
    name: "Lemò: the dead and the ancestors",
    summary: `<p>Alongside the lwa, Vodou serves <b>the dead</b> (<i>lemò</i>, <i>zansèt</i>). The dead are not gone: they remain members of the family, must be buried properly, fed, remembered, and can protect or punish the living. Funerals involve several rites, including the <i>desounen</i> that separates the spiritual parts of the person from the body, and, a year and a day later, the ceremony that "retrieves the dead from under the water" (<i>wete mò anba dlo</i>), after which an ancestor can be honoured as a spirit, and some may even become lwa.</p>
<p>In rural Haiti the family cemetery sits inside the lakou, the extended-family compound. Historians note its double meaning: enslaved people could not keep family tombs, so a family cemetery on one's own land is also a sign of freedom. The dead are honoured especially on <b>1 and 2 November</b> (All Saints, All Souls), the time of the <b>Fèt Gede</b>.</p>`,
    links: [
      { what: "Feasts on 1-2 November", detail: "Spirits of ancestors and the recently dead are honoured with feasts on All Saints' and All Souls' Days, aligned with the Catholic calendar.", src: ["P16", "P28"] },
      { what: "Desounen at death", detail: "The desounen rite separates the elements of the soul from the corpse; Deren and Métraux both describe it in detail.", src: ["P18", "P1", "P2"] },
      { what: "A year and a day under the water", detail: "One year and one day after death, the all-night wete mò anba dlo ceremony brings the dead person's spirit back from the waters so that it can serve the family.", src: ["P17", "P18"] },
      { what: "Feeding the dead", detail: "Métraux describes the manje mò, the meal offered to the family dead, as an obligation whose neglect brings misfortune.", src: ["P2", "P18"] },
      { what: "Parallels in Benin", detail: "Desmangles notes that Fon reclamation ceremonies for the dead in Benin parallel the Haitian rite of reclaiming the dead.", src: ["P18", "P4"] },
      { what: "The family cemetery as freedom", detail: "In the lakou, the family cemetery links descendants to their origins and land; because the enslaved could not maintain tombs, it also symbolises liberty.", src: ["P44"] },
      { what: "Genealogy recited in ritual", detail: "At the start of rituals in a lakou the descent group recites the genealogy of its spirits and ancestors, keeping family history alive orally.", src: ["P44"] }
    ],
    see: ["p_nanm", "p_gede", "p_paket_govi", "p_sosyete_lakou"]
  },

  {
    id: "p_nanm",
    name: "The soul: gwo bonnanj and ti bonnanj",
    summary: `<p>Vodou teaches that a person is made of several parts. The <b>kò kadav</b> is the physical body. The <b>gwo bonnanj</b> ("big good angel") and the <b>ti bonnanj</b> ("little good angel") are two spiritual components; many accounts also mention the <i>nanm</i> (life-soul) and the <i>zetwal</i> (one's star or destiny). Roughly, one bonnanj is the life force and the seat of the self, the other the conscience and personality.</p>
<p>Which part does what is <b>not uniform</b>: scholars and practitioners describe the division differently, and they disagree on which part goes to Ginen "under the water" and which returns to God after death. What all accounts share is that the spiritual parts must be ritually separated from the body at death, and that during possession a lwa temporarily displaces part of the person's spirit. This theory of the soul also explains beliefs about the "zombi" as a stolen soul or a body without its spirit.</p>`,
    links: [
      { what: "Three components", detail: "Britannica's entry summarises Vodou theology as body, ti bonnanj (personality and conscience) and gwo bonnanj (of divine origin).", src: ["P17"] },
      { what: "Accounts differ", detail: "Britannica sends the gwo bonnanj to Ginen under the waters, while another scholarly overview says the ti bonnanj spends a year and a day under the water and the gwo bonnanj returns to God: the terms are not used uniformly. Treat any single scheme with caution.", src: ["P17", "P18"] },
      { what: "Deren's definition", detail: "Maya Deren gave one of the earliest systematic descriptions of the gros-bon-ange and ti-bon-ange as parts of the person.", src: ["P1", "P18"] },
      { what: "Possession displaces the spirit", detail: "Deren and Métraux explain possession as the lwa taking the place of the person's gwo bonnanj, which is why the 'horse' usually remembers nothing.", src: ["P1", "P2"] },
      { what: "Nanm and the 'zombi of the soul'", detail: "The nanm is a broader soul-force present in people and nature; a captured soul (zonbi nanm, 'astral zombie') is believed to be usable in sorcery, the counterpart of the bodily zombie.", src: ["P18"] },
      { what: "African parallels", detail: "Desmangles relates the multiple soul to Fon and Yoruba ideas of a person composed of several spiritual principles.", src: ["P4"] }
    ],
    see: ["p_lemo", "p_possession", "p_zonbi"]
  },

  {
    id: "p_ginen",
    name: "Ginen: Africa as spiritual home",
    summary: `<p><b>Ginen</b> (from "Guinea", the old European name for the West African coast) is both a place and a value. It is <b>Africa</b>, the homeland of the ancestors; it is the dwelling of the lwa and of the dead, imagined "<b>lòt bò dlo</b>" (on the other side of the water) or <b>under the water</b>, in a world beneath the sea; and it is a moral standard. Practitioners call themselves <i>pitit Ginen</i>, "children of Ginen", and many describe proper, family-based Vodou as <i>Vodou Ginen</i>, as opposed to practices they consider harmful.</p>
<p>The idea encodes the memory of the Middle Passage: the ocean that carried captives away became the road by which the souls of the dead return home. Spirits arrive "from Ginen" during ceremonies, and songs speak of Ginen as the place to which everyone goes.</p>`,
    links: [
      { what: "Ginen is Africa", detail: "Ginen designates Africa, the home of the lwa and the destination of part of the soul; lòt bò dlo, 'the other side of the water', refers to where spirits and ancestors dwell, usually across the Atlantic.", src: ["P18"] },
      { what: "The watery abyss", detail: "After death part of the person travels to the 'watery abyss of the ancestral world, Ginen', and must be ritually retrieved a year and a day later.", src: ["P17"] },
      { what: "The island beneath the sea", detail: "Robert Farris Thompson connected the Vodou image of an island beneath the sea, where the dead live, with Kongo ideas of the land of the dead across or under the water (kalunga).", src: ["P12", "P26"] },
      { what: "Children of Ginen", detail: "Brown and Deren record practitioners describing themselves as children of Ginen and their religion as an inheritance from Africa.", src: ["P3", "P1"] },
      { what: "Vodou Ginen as orthodoxy", detail: "'Ginen' also serves as a moral boundary: serving the lwa of Ginen with 'one hand' is contrasted with sorcery and with spirits that are 'bought' rather than inherited.", src: ["P2", "P10"] },
      { what: "A national-cultural ideal", detail: "Since Price-Mars (1928), Haitian intellectuals have used the African heritage carried by Vodou to defend a national identity rooted in Africa rather than in France.", src: ["P47", "P8"] }
    ],
    see: ["p_nanm", "p_lemo", "p_bokor", "h2"]
  },

  {
    id: "p_sevi",
    name: "Sèvi lwa: serving the spirits",
    summary: `<p>Most Haitians who practise do not say "I practise Vodou". They say <b>"m sèvi lwa"</b>, "I serve the spirits", and call themselves <b>sèvitè</b>, servants. (In parts of rural Haiti the word <i>vodou</i> traditionally named one particular dance and rhythm; its use for the whole religion owes much to scholars and outsiders.) Service is a relationship of <b>reciprocity</b>: people feed, honour and entertain the lwa; the lwa protect, heal, advise and bring luck. Neglect brings illness or misfortune, which a priest may diagnose as a sign that a lwa or the dead "want something".</p>
<p>Service is usually organised by families and temple societies, and most servants also consider themselves Catholics. Historically, many converts to Protestantism explained their conversion as a way to escape the burden, costs and dangers of obligations to the lwa, which shows how seriously those obligations are taken.</p>`,
    links: [
      { what: "'I am a servant of the spirits'", detail: "Anthropologist Ira Lowenthal recorded that practitioners describe themselves as servants of the spirits rather than adherents of 'Vodou'.", src: ["P19"] },
      { what: "Sèvitè", detail: "Vodou practitioners refer to themselves as sèvitè to highlight that they serve the lwa.", src: ["P21"] },
      { what: "Reciprocity", detail: "Brown's study of a Haitian priestess in New York shows service as a long-term relationship of mutual obligation with the spirits, comparable to family relationships.", src: ["P3"] },
      { what: "Practical life concerns", detail: "Vodou teachings and services address health, marriage, business and travel, the everyday concerns of Haitian families.", src: ["P41"] },
      { what: "Catholic and Vodou at once", detail: "Métraux observed that servants of the lwa considered themselves good Catholics and attended Mass; Desmangles analyses this dual participation as 'symbiosis'.", src: ["P2", "P4"] },
      { what: "Protestantism as escape", detail: "Métraux described conversion to Protestantism as a strategy to escape lwa who had become too demanding; later studies of Haitian Protestants confirm the opposition between the two.", src: ["P2", "P31"] }
    ],
    see: ["p_offerings", "p_sosyete_lakou", "p_oungan_manbo"]
  },

  // ===================== NANCHON (NATIONS / RITES) =====================
  {
    id: "p_nanchon",
    name: "Nanchon: the nations of spirits",
    summary: `<p>The lwa are grouped into <b>nanchon</b> ("nations"), each with its own rhythms, drums, songs, colours, temperament and ritual order. The names are a map of the slave trade: <b>Rada</b> (Allada, in today's Benin), <b>Nago</b> (Yoruba), <b>Ibo</b> (Igbo), <b>Kongo</b>, <b>Gede</b> (the Gedevi people of Dahomey), and others such as Wangol (Angola), Mondong, Bambara or Mahi. Practitioners speak of many nations, often "21 nations", served in an order called the <i>regleman</i>.</p>
<p>The deepest divide runs between <b>Rada</b> spirits, described as "cool" (<i>dous</i>), and <b>Petwo</b> spirits, described as "hot" (<i>cho</i>). Many lwa have a face in both. Different temples and lakou emphasise different rites: some old lakou keep a single African rite, while most urban temples serve several nations in one ceremony.</p>`,
    links: [
      { what: "Rite names are ethnonyms", detail: "Hebblethwaite traces Rada to Allada (Dahomey), Nago to the Fon term anagó for the Yoruba, and Gede to the Gedevi people: the rites preserve the names of African homelands.", src: ["P14"] },
      { what: "Cool and hot", detail: "Brown explains the Rada/Petwo contrast: Rada spirits are sweet-tempered and dependable, Petwo spirits are hot, fast and dangerous but effective.", src: ["P3", "P19"] },
      { what: "One lakou, one rite", detail: "Some lakou keep a single rite: Souvenance the Dahomean rite, Soukri Danach the Kongo rite, Nan Badjo the Nago rite.", src: ["P14"] },
      { what: "Spirit migration", detail: "Spirits from Bight of Benin rites migrated into West Central African rites, so the same lwa can appear in several nations.", src: ["P14"] },
      { what: "Ritual order", detail: "Ceremonies salute the nations in a fixed order, beginning with Legba and the Rada spirits and ending with Petwo and Gede; Métraux and Rigaud record the order in detail.", src: ["P2", "P6"] },
      { what: "Variation by region and lineage", detail: "There is no single church: rites differ between north and south, lakou and city temples, and lineages of initiation.", src: ["P7", "P9"] }
    ],
    see: ["p_rada", "p_petwo", "p_kongo", "p_nago", "p_ibo", "p_gede", "p_endyen", "h2"]
  },

  {
    id: "p_rada",
    name: "Rada: the rite of Dahomey and Allada",
    summary: `<p>The <b>Rada</b> rite takes its name from <b>Allada</b>, a kingdom of the Aja-Fon peoples in today's Benin, and carries the heaviest legacy of the Fon <i>vodun</i> religion. Its lwa (Legba, the Marasa, Danbala and Ayida, Ezili Freda, Agwe, Loko, Ayizan, among others) are considered "cool", benevolent and ancient, the spirits of Ginen.</p>
<p>Rada ceremonies use three drums with pegged skins played with sticks, the sacred rattle <b>ason</b>, and the joyful cry <i>Ayibobo</i>. Already in 1797 Moreau de Saint-Méry described a "Vaudoux" cult among the "Arada" in which a priest and priestess spoke for a snake: one of the oldest detailed written descriptions of the religion. Today the lakou of <b>Souvenance</b> near Gonaïves keeps the Dahomean rite; in 2017 a delegation led by a senior Vodun dignitary of Benin attended ceremonies there.</p>`,
    links: [
      { what: "From Allada", detail: "Rada derives from Allada in Dahomey; the cry Ayibobo marks the Rada rite, which comes from the Bight of Benin.", src: ["P14"] },
      { what: "1797: the Arada snake cult", detail: "Moreau de Saint-Méry described the 'Arada' Vaudoux as the cult of a non-venomous snake, with a king and queen who transmitted its orders; he saw it as a potential weapon against colonial order.", src: ["P13"] },
      { what: "Fon names", detail: "Haitian Danbala Wèdo and Ayida Wèdo correspond to Fon forms Danbadahwɛɖó and Ayìɖohuɛɖó.", src: ["P14"] },
      { what: "Pegged drums played with sticks", detail: "Rada drums come in three sizes (manman, segon, boula) with skins fastened by pegs, played with sticks.", src: ["P24"] },
      { what: "The ason belongs to Rada", detail: "The ason (sacred rattle) is used by oungan and manbo to summon the lwa in Rada ceremonies.", src: ["P21"] },
      { what: "Lakou Souvenance", detail: "Lakou Souvenance maintains the Dahomean rite and is one of the most famous Vodou centres in Haiti.", src: ["P14", "P43"] },
      { what: "Benin and Haiti reconnect", detail: "In April 2017 Daagbo Hounon Houna II, described as the highest authority of Benin's vodun, took part in ceremonies at Lakou Souvenance and met the lakou of Badjo and Soukri.", src: ["P43"] }
    ],
    see: ["p_nanchon", "p_danbala", "p_legba", "p_ason", "p_drums", "p_sosyete_lakou", "h2", "h3"]
  },

  {
    id: "p_petwo",
    name: "Petwo: the hot rite (and Don Pedro)",
    summary: `<p>The <b>Petwo</b> (Petro) rite is the "hot" side of Vodou: fast rhythms, whip cracks, whistles, flashes of gunpowder, fire, rum mixed with pepper, and powerful lwa such as Ezili Dantò, Ti Jan Petwo, Simbi Makaya or Bawon in some forms. Its music uses two hand-played drums with laced skins.</p>
<p>Its origins are <b>debated</b>. The oldest source, Moreau de Saint-Méry (1797), attributes a faster dance to <b>"Don Pèdre"</b>, a man "of Spanish origin" from Petit-Goâve, in 1768; dancers drank rum mixed with gunpowder and the authorities banned it. Most scholars today see Petwo as largely <b>Kongo</b> (West Central African) in origin, reshaped in the colony; Maya Deren proposed that it was a New World creation born from the violence of slavery, and some add Taíno elements. Petwo is widely associated with the <b>Revolution</b>: tradition holds that the Bois Caïman ceremony of 1791 was a Petwo service, an association that fits the rite's fiery character but rests on oral tradition rather than contemporary documents.</p>`,
    links: [
      { what: "Don Pèdre, Petit-Goâve, 1768", detail: "Moreau de Saint-Méry wrote that in 1768 a Black man 'of Spanish origin' at Petit-Goâve introduced a dance like the Vaudoux but faster, in which participants drank rum with crushed gunpowder; it was banned with severe penalties.", src: ["P13"] },
      { what: "Who was Don Pedro? Unknown", detail: "Moreau's account is second-hand, and nothing else is known of the man; the derivation of 'Petwo' from 'Don Pèdre' is the traditional explanation, but the rite is older and broader than any one founder.", src: ["P13", "P14"] },
      { what: "Kongo origin", detail: "Hebblethwaite reads Moreau's 'Don Pèdre' as a likely reference to a Petwo rite of Kongo origin, noting that West Central Africans had become a major part of the enslaved population by about 1720.", src: ["P14"] },
      { what: "Deren: born in the New World", detail: "Deren argued that Petwo arose in America as a response to the brutality of slavery, with a possible Indigenous contribution; this thesis is debated.", src: ["P45", "P1"] },
      { what: "Hot versus cool", detail: "Petwo spirits are 'hot': fierce, fast, effective, sometimes dangerous; Rada spirits are 'cool' and dependable.", src: ["P3", "P19"] },
      { what: "Laced drums, played by hand", detail: "Petro and Congo drums have laced goatskin heads and are played in pairs with the hands only.", src: ["P24"] },
      { what: "The tcha-tcha", detail: "Instead of the ason, Petwo ceremonies often use the tcha-tcha rattle.", src: ["P21"] },
      { what: "Revolution and memory", detail: "Deren, Dayan and others link Petwo's rage and fire to the memory of slavery and the war of independence; the Bois Caïman ceremony is remembered as Petwo, though contemporary sources do not name the rite.", src: ["P1", "P11", "P9"] }
    ],
    see: ["p_kongo", "p_danto", "p_drums", "p_endyen", "h3", "h4"]
  },

  {
    id: "p_kongo",
    name: "Kongo: the West Central African heritage",
    summary: `<p>Captives from the <b>Kingdom of Kongo</b> and neighbouring West Central Africa (today's Angola and the two Congos) formed one of the largest groups in Saint-Domingue in the eighteenth century, especially at the time of the Revolution. Their heritage runs through Vodou: the <b>Kongo</b> nation of lwa, much of <b>Petwo</b>, the water spirits <b>Simbi</b>, the <b>pakèt Kongo</b> (charm bundles descended from Kongo <i>minkisi</i>), the straw bag (<i>makout</i>) of Kouzen Zaka, and possibly the cosmogram logic of some vèvè.</p>
<p>Many Kongolese were already familiar with Catholicism, since the Kongo kingdom had been Christian since the late fifteenth century; this helped shape the Catholic layer of Haitian religion. The lakou of <b>Soukri Danach</b> near Gonaïves keeps the Kongo rite today.</p>`,
    links: [
      { what: "A major population by 1720", detail: "West Central African captives became a major part of the enslaved population of Saint-Domingue by about 1720.", src: ["P14"] },
      { what: "Lakou Soukri Danach", detail: "Lakou Soukri Danach maintains the Kongo rite.", src: ["P14", "P43"] },
      { what: "Simbi and the bisimbi", detail: "Thompson and later scholars link Simbi to the Kongo bisimbi, water and earth spirits; the first line of some vèvè is associated with 'Lord Simbi'.", src: ["P12", "P26"] },
      { what: "Charms from minkisi", detail: "The pakèt Kongo bundle continues the Kongo tradition of minkisi, containers that hold spiritual power.", src: ["P12", "P5"] },
      { what: "Zaka's bag", detail: "Thompson traced Kouzen Zaka's makout bag to Kongo nkutu and linked its lattice cord to nkisi bags.", src: ["P42"] },
      { what: "Kongo political ideas", detail: "John Thornton argues that people from the Kingdom of Kongo made up a substantial part of Saint-Domingue's population at the time of the Revolution, that Kongo's civil wars fed the slave trade, and that Kongolese ideas about legitimate power and kingship shaped the insurgents' outlook, as an alternative to purely French revolutionary inspiration.", src: ["P53"] },
      { what: "Cosmogram in the vèvè", detail: "A recent study argues that vèvè reflect Bakongo cosmology of communication between the living and the dead (an argument not shared by all).", src: ["P26"] }
    ],
    see: ["p_petwo", "p_simbi", "p_paket_govi", "p_veve", "h2"]
  },

  {
    id: "p_nago",
    name: "Nago: the Yoruba nation",
    summary: `<p><b>Nago</b> is the Fon name (<i>anagó</i>) for the <b>Yoruba</b> peoples of today's Nigeria and Benin. In Haiti the Nago nation is above all the family of <b>Ogou</b>, the spirits of iron, war and politics, descended from the Yoruba deity <b>Ògún</b>, together with spirits such as Chango (from Yoruba Ṣàngó).</p>
<p>Because Ogou is a soldier, the Nago rite became closely tied to the memory of the war of independence. A tradition recorded by Haitian scholars holds that <b>Dessalines</b> "was Nago" and that his main spirit was an Ogou. The lakou <b>Nan Badjo</b> near Gonaïves, said to be over two hundred years old, keeps the Nago rite.</p>`,
    links: [
      { what: "Anagó = Yoruba", detail: "The rite's name comes from the Fon term anagó, which refers to the Yoruba people.", src: ["P14"] },
      { what: "Ogou from Ògún", detail: "The Ogou family continues the Yoruba orisha Ògún, the iron and warrior deity, also venerated in Cuba and Brazil as Ogún/Ogum.", src: ["P9", "P5"] },
      { what: "Ogou across rites", detail: "Ogou belongs to the Bight of Benin spirits and appears in the Nago rite and in Petwo Fran.", src: ["P14"] },
      { what: "Nan Badjo", detail: "Lakou Nan Badjo keeps the Nago rite and is said to be over two hundred years old.", src: ["P14", "P43"] },
      { what: "Dessalines 'was Nago'", detail: "Emmanuel C. Paul recorded the tradition that Dessalines was Nago and that his principal god was an Ogou.", src: ["P15"] },
      { what: "Ogou Chango and the warrior's ardour", detail: "Milo Rigaud wrote that 'Hogoun Chango, the most powerful of the Nagos', gave Dessalines the ardour of the warrior.", src: ["P15", "P6"] }
    ],
    people: ["dessalines"],
    see: ["p_ogou", "p_desalin", "h2", "h4"]
  },

  {
    id: "p_ibo",
    name: "Ibo: the Igbo nation",
    summary: `<p>The <b>Ibo</b> nation is named after the <b>Igbo</b> peoples of the Bight of Biafra (south-eastern Nigeria), who were among the Africans taken to Saint-Domingue. Its spirits, such as <b>Ibo Lele</b> and Grann Ibo, are described in some houses as proud and dignified; Ibo songs and dances form a distinct segment in many ceremonies.</p>
<p>The Ibo nation illustrates how Vodou preserved the memory of different African peoples as distinct "nations" even after their languages disappeared in the colony. The artist and priest André Pierre described Grann Ibo walking with Kouzen Zaka (identified with Saint Isidore), a sign of how the nations interlock in practice.</p>`,
    links: [
      { what: "A nation named for a people", detail: "Like Rada, Nago and Kongo, the Ibo rite preserves the name of an African people, here the Igbo of southern Nigeria (Bight of Biafra).", src: ["P2", "P14"] },
      { what: "Ibo dances and songs", detail: "Métraux and Deren list the Ibo among the rites saluted in Haitian ceremonies, with their own songs and dance steps.", src: ["P2", "P1"] },
      { what: "Grann Ibo walks with Zaka", detail: "Painter-priest André Pierre said that Azaka, equivalent to Saint Isidore in the Church, 'walks with Granny Ibo'.", src: ["P42"] },
      { what: "Nations as memory", detail: "Scholars read the survival of 'nations' as a form of historical memory of the many African origins of the Haitian people.", src: ["P7", "P14"] }
    ],
    see: ["p_nanchon", "p_zaka", "h2"]
  },

  {
    id: "p_gede",
    name: "Gede: the nation and family of the dead",
    summary: `<p>The <b>Gede</b> (Guédé) are the spirits of the dead and a nation of their own, possibly named after the <b>Gedevi</b>, an early people of the Abomey plateau in Dahomey. Led by <b>Bawon Samdi</b> and <b>Grann Brijit</b>, the Gede include many figures (Gede Nibo, Brav Gede, Gede Zarenyen and others). They dress in black, purple and white, wear dark glasses, speak in a nasal voice, joke obscenely, mock the powerful and drink <i>kleren</i> steeped with hot peppers.</p>
<p>Behind the humour lies serious work: the Gede guard the boundary between life and death, protect children and heal; it is said that nobody dies if Gede refuses to "dig the grave". Their great festival, <b>Fèt Gede</b>, is held on 1-2 November in cemeteries across Haiti. As Mama Lola told Karen McCarthy Brown, "everybody got Gede": death is the one experience everyone shares.</p>`,
    links: [
      { what: "From the Gedevi", detail: "Hebblethwaite traces the rite name Gede to the word the Gedevi people of Dahomey used for a deity.", src: ["P14"] },
      { what: "Fèt Gede, 1-2 November", detail: "Fèt Gede coincides with All Saints and All Souls; followers dressed in white bring candles, food, coffee and money to the cemeteries and drink kleren with hot peppers.", src: ["P28", "P16"] },
      { what: "'Everybody got Gede'", detail: "Brown quotes the manbo Alourdes (Mama Lola) saying that everybody has Gede, and describes Gede multiplying into many characters, even a dentist or a Protestant missionary.", src: ["P18", "P3"] },
      { what: "Satire of power", detail: "Gede's sexual jokes and mockery are a licensed form of social criticism: during Gede possessions the powerful, the pious and the wealthy are laughed at.", src: ["P3", "P5"] },
      { what: "Healer of children", detail: "Brown and Cosentino emphasise Gede's role as healer and protector of children, the life-giving side of the lord of death.", src: ["P3", "P5"] },
      { what: "Leadership in a crisis", detail: "During Fèt Gede 2021 a priest at the Port-au-Prince cemetery told reporters that Baron Samedi was his leader 'because this country has no leader'.", src: ["P28"] }
    ],
    see: ["p_bawon", "p_brigitte", "p_lemo"]
  },

  {
    id: "p_endyen",
    name: "Nanchon Endyen: Taíno spirits?",
    summary: `<p>Some Vodou houses serve a nation of <b>"Indian" spirits</b> (<i>lwa Endyen</i>), associated with the Taíno, the first inhabitants of Ayiti, who were destroyed by Spanish conquest in the sixteenth century. Taíno stone axe-heads found in the fields are kept on altars as <i>pyè loray</i> ("thunderstones") housing lwa; caves and Taíno rock-art sites are visited as dwellings of spirits; and the name "Ayiti" itself, chosen in 1804, is Taíno.</p>
<p>How much of this is a <b>direct survival</b> is <b>debated</b>. Africans arrived when Taíno communities were already decimated, though contact did occur in the early colony and among maroons. Deren argued for an Indigenous element in Petwo; Haitian anthropologist Rachel Beauvoir-Dominique stresses an intricate exchange and native traits in Haitian culture; many other scholars see most "Indian" elements as later reinterpretations, in which Haitians honour the Taíno as fellow victims and ancestors of the land.</p>`,
    links: [
      { what: "Deren's thesis", detail: "Deren suggested that Petwo had an American origin, partly as the Indians' 'revenge' for the disappearance of their race; scholars treat this as speculative.", src: ["P45", "P1"] },
      { what: "Beauvoir-Dominique: native traits", detail: "Rachel Beauvoir-Dominique (2009) argues for an intricate cultural exchange between native and African populations and native traits in modern Haitian culture.", src: ["P40"] },
      { what: "Rock art as spirit dwellings", detail: "At the Roche à l'Inde site near Limbé, local people regard the Indigenous rock art as a dwelling place for Indigenous and African spirits and leave candles there.", src: ["P40"] },
      { what: "Cave Vodou", detail: "Wilkinson's study of ritual caves describes cave Vodou as an attempt to reconnect with the 'mythical Taíno roots' of Haiti.", src: ["P49"] },
      { what: "Thunderstones", detail: "Métraux recorded that 'thunder stones', often prehistoric Amerindian axe-heads found in the ground, are associated with particular lwa and kept in oil to preserve their power (Voodoo in Haiti, p. 166): a reinterpretation of Indigenous objects.", src: ["P2"] },
      { what: "Taíno echoes in music", detail: "Haitian ethnomusicologist Eddy Lubin describes Haitian music as a synthesis of Taíno, African and European music, and the conch and rattle as reminders of Taíno music.", src: ["P41"] },
      { what: "The debate remains open", detail: "Fernández Olmos and Paravisini-Gebert note the Taíno contribution while stressing that Vodou's structure is overwhelmingly African; direct continuity is hard to document.", src: ["P9", "P2"] }
    ],
    see: ["p_petwo", "p_veve", "p_ason", "h1"]
  },

  // ===================== PRINCIPAL LWA =====================
  {
    id: "p_legba",
    name: "Papa Legba: keeper of the gate",
    summary: `<p><b>Legba</b> is the first lwa saluted in every Rada ceremony: without him no spirit can pass. The opening song asks <i>"Papa Legba, louvri baryè a pou mwen"</i> ("Papa Legba, open the gate for me"). He is the master of crossroads, doors and communication, imagined in Haiti as an old man leaning on a crutch, smoking a pipe, with a straw bag. His Catholic image is most often <b>Saint Peter</b> with the keys of heaven; <b>Saint Lazarus</b> (the old beggar with dogs) and Saint Anthony are also used.</p>
<p>In Benin, the Fon <b>Legba</b> is a young, phallic, mischievous messenger guarding every house and market. Haiti kept his role as gatekeeper and interpreter but made him an old man, a transformation scholars have discussed at length. In Petwo, his hotter counterpart is <b>Met Kalfou</b> (Master of the Crossroads).</p>`,
    links: [
      { what: "From the Bight of Benin", detail: "Legba originates in the Bight of Benin; in Haiti Rada and Nago Legba also migrate into West Central African rites, for example as Legba Bwa in Petwo Fran.", src: ["P14"] },
      { what: "First to be saluted", detail: "Every ceremony begins with Legba, who 'opens the gate' between the human and spirit worlds.", src: ["P1", "P2"] },
      { what: "From youth to old age", detail: "Desmangles and Cosentino compare the virile young Legba of Dahomey with the aged, crippled Legba of Haiti and discuss why the image changed.", src: ["P4", "P5"] },
      { what: "Saint Peter, Saint Lazarus, Saint Anthony", detail: "Métraux (p. 101) and Desmangles (p. 11) associate Legba with Saint Peter, holder of the keys; Saint Lazarus and Saint Anthony are also reported as his images.", src: ["P2", "P4", "P57"] },
      { what: "Kalfou, the Petwo face", detail: "Met Kalfou, master of crossroads in the Petwo rite, is described as Legba's hot counterpart.", src: ["P1", "P2"] },
      { what: "Crossroads in daily life", detail: "Offerings at rural crossroads (kalfou) and the protection of gates and doors keep Legba present in the Haitian landscape.", src: ["P3", "P5"] }
    ],
    see: ["p_rada", "p_chromos"]
  },

  {
    id: "p_marasa",
    name: "The Marasa: the sacred twins",
    summary: `<p>The <b>Marasa</b> are the divine twins, saluted right after Legba at the start of ceremonies. They represent abundance, the mystery of doubling, and children; they are greedy and must be fed generously with sweets and children's food served in special linked dishes. A third figure, <b>Dosou</b> or <b>Dosa</b> (the child born after twins), is believed to be even stronger: the <i>Marasa twa</i>. Their Catholic images are the twin martyrs <b>Saints Cosmas and Damian</b>.</p>
<p>The cult continues West African twin traditions (Yoruba <i>ibeji</i>, Fon <i>hohovi</i>), where twins are believed to have special powers. In Haiti, families with twins hold feasts for them, and the children of the neighbourhood are fed in their name. Maya Deren made the Marasa central to her interpretation of Vodou cosmology, as a figure of the dual nature of existence.</p>`,
    links: [
      { what: "Saluted after Legba", detail: "The Marasa are honoured at the start of services, immediately after Legba, in the Rada order.", src: ["P2", "P1"] },
      { what: "West African twin cults", detail: "Thompson and Cosentino relate the Marasa to Yoruba ibeji and Fon twin cults.", src: ["P12", "P5"] },
      { what: "Saints Cosmas and Damian", detail: "Catholic images of the twin physician saints Cosmas and Damian represent the Marasa on altars (Métraux, p. 146; Houlberg in Cosentino 1995, p. 271).", src: ["P2", "P5", "P9"] },
      { what: "Dosou, Dosa: the third", detail: "The child born after twins is called Dosou (boy) or Dosa (girl) and is believed to hold the twins' power combined.", src: ["P2", "P3"] },
      { what: "Feeding children", detail: "Manje Marasa, a feast where neighbourhood children eat the twins' food, makes the cult a moment of community solidarity.", src: ["P2", "P3"] },
      { what: "Deren's cosmology", detail: "Deren interpreted the Marasa as the principle of duality and its resolution in Vodou thought.", src: ["P1"] }
    ],
    see: ["p_legba", "p_offerings"]
  },

  {
    id: "p_danbala",
    name: "Danbala Wedo and Ayida Wedo: serpent and rainbow",
    summary: `<p><b>Danbala Wedo</b> is the great white serpent, the oldest and most peaceful of the lwa, associated with water, rain, fertility and purity. When he possesses someone, the person slithers, hisses and cannot speak. He receives white offerings: eggs, milk, rice, white chickens. His wife <b>Ayida Wedo</b> is the rainbow; together they encircle the world. His Catholic image is <b>Saint Patrick</b> driving the snakes out of Ireland.</p>
<p>The cult comes from the Fon and their neighbours, where the python vodun was honoured, notably at Ouidah, and the "Wedo" in their names probably recalls the Hueda (Whydah) kingdom. The colonial author Moreau de Saint-Méry described the snake cult in 1797. Danbala and Ayida are linked to springs and waterfalls, including <b>Saut-d'Eau</b>, where pilgrims bathe every July.</p>`,
    links: [
      { what: "Fon names", detail: "Danbala Wèdo and Ayida Wèdo correspond to the Fon Danbadahwɛɖó and Ayìɖohuɛɖó.", src: ["P14"] },
      { what: "The snake in 1797", detail: "Moreau de Saint-Méry described the Arada worship of a non-venomous snake as the heart of the Vaudoux cult.", src: ["P13"] },
      { what: "Saint Patrick", detail: "Danbala is celebrated on St Patrick's Day (17 March), through the image of the saint who expelled snakes; Brown and Desmangles record the same pairing.", src: ["P16", "P3", "P4"] },
      { what: "The drums are his ears", detail: "A Dahomean legend recorded among drummers says that the drum heads were made from Danbala's ear, so drums speak directly to the ancient lwa.", src: ["P24"] },
      { what: "Saut-d'Eau waters", detail: "The waters of Saut-d'Eau are sacred to Danbala and Ayida Wedo as well as to Ezili.", src: ["P30"] },
      { what: "Purity and white offerings", detail: "Brown and Métraux describe Danbala's white foods, his silence and his serpent movements in possession.", src: ["P3", "P2"] }
    ],
    see: ["p_rada", "p_freda"]
  },

  {
    id: "p_ogou",
    name: "Ogou: iron, war and the Revolution",
    summary: `<p><b>Ogou</b> is a family of warrior lwa descended from the Yoruba <b>Ògún</b>, master of iron. In Haiti Ogou became the <b>soldier and politician</b>: he wears red, brandishes a machete or sabre, drinks rum, smokes cigars and gives orders. Members of the family include <b>Ogou Feray</b> (iron and war), <b>Ogou Badagri</b> (often linked to the port of Badagry on the Bight of Benin, though his provenance is disputed), Ogou Chango, Ogou Balendjo and others. His Catholic image is <b>Saint James the Greater</b> (Sen Jak), shown on horseback.</p>
<p>Ogou embodies the Haitian experience of <b>military power</b>: the courage of the soldiers of independence but also the violence and bragging of generals. Karen McCarthy Brown described him as the spirit through whom people think about power, anger and its limits. Each July, pilgrims gather at <b>Plaine-du-Nord</b>, near the Citadel, at the church of Saint James to bathe in Ogou's sacred mud basin. Dessalines is remembered in Vodou as a form of Ogou.</p>`,
    links: [
      { what: "From Ògún", detail: "Ogou is a Bight of Benin (Yoruba) spirit who appears in Nago and Petwo Fran.", src: ["P14", "P9"] },
      { what: "Badagri: provenance disputed", detail: "Ogou Badagri appears even in a Kongo-rite song; practitioners agree he was once a great king but disagree on where he came from.", src: ["P14"] },
      { what: "Saint James", detail: "Ogou is celebrated on St James's Day (25 July) through the image of Saint James.", src: ["P16"] },
      { what: "Plaine-du-Nord pilgrimage", detail: "In July thousands pray at the church of St James, 'known as Ogoun Feraille', bathe in a sacred mud pool and throw in rum, candles and meat; St James is believed to have appeared on a mountain near the Citadel.", src: ["P29"] },
      { what: "The soldier spirit", detail: "Brown's chapters on Ogou show him as the spirit of military and political power, of righteous anger and its destructive excess.", src: ["P3"] },
      { what: "Ogou and Dessalines", detail: "In his Vodou form Dessalines is associated with Ogou; Dayan notes the figures of Papa Desalin and Desalin Ogou.", src: ["P15", "P11"] },
      { what: "The warrior's ardour", detail: "Rigaud wrote that Ogou Chango gave Dessalines his warrior's ardour.", src: ["P15", "P6"] },
      { what: "A transatlantic deity", detail: "The same orisha is Ogún in Cuba and Ogum in Brazil, showing a common Yoruba root reshaped differently in each colony.", src: ["P9"] }
    ],
    people: ["dessalines"],
    see: ["p_nago", "p_desalin", "p_chromos", "h4"]
  },

  {
    id: "p_freda",
    name: "Ezili Freda: love, luxury and longing",
    summary: `<p><b>Ezili Freda</b> (Erzulie Fréda) is the Rada lwa of love, beauty and luxury. She loves perfume, jewellery, lace, pink and white, sweet drinks and cakes; possessed women and men become coquettish and elegant, then often end in tears, because nothing is ever enough for her. Men may "marry" her in a ritual marriage (<i>maryaj lwa</i>) and keep one night a week for her. Her Catholic image is the <b>Mater Dolorosa</b>, the Virgin of Sorrows with a pierced heart.</p>
<p>Her name links her to the Fon water vodun <b>Ázlì</b>, though the Haitian character differs greatly. Writers from Deren to Dayan read Freda as a mirror of Haitian society: the dream of wealth and light-skinned elegance in a country of poverty, and the impossibility of fulfilment. Ezili is also honoured at the <b>Saut-d'Eau</b> pilgrimage in July.</p>`,
    links: [
      { what: "Fon roots: Ázlì", detail: "Ázlì (Fon) and Èzili share water as their resting place but differ in character.", src: ["P14"] },
      { what: "Deren's 'goddess of love'", detail: "Deren devoted a famous chapter to Erzulie as the divinity of dreams and of love beyond necessity.", src: ["P1"] },
      { what: "Mater Dolorosa", detail: "Freda's printed image is the Mater Dolorosa, the sorrowing Virgin with jewels and a pierced heart.", src: ["P5", "P10", "P9"] },
      { what: "Marriage to a lwa", detail: "Brown and Métraux describe marriages in which a man takes Ezili as a spouse, with a ring and a contract, and owes her fidelity on her day.", src: ["P3", "P2"] },
      { what: "A woman's history of Haiti", detail: "Joan Dayan reads the different Ezilis as a history of Haitian women, shaped by slavery, colour and class.", src: ["P11", "P37"] },
      { what: "Saut-d'Eau", detail: "At Saut-d'Eau the Virgin of Mount Carmel, closely associated with Ezili, is said to have appeared on a palm tree; pilgrims gather 14-16 July.", src: ["P30"] }
    ],
    see: ["p_danto", "p_chromos"]
  },

  {
    id: "p_danto",
    name: "Ezili Dantò: mother of the nation",
    summary: `<p><b>Ezili Dantò</b> is the Petwo Ezili: a dark-skinned, hard-working single mother with two scars on her cheek, a knife, a child in her arms, and a fierce temper. She cannot speak and communicates with a stuttering "dè-dè-dè"; a legend says her tongue was cut out during the Revolution so she could not betray its secrets. She protects women and children, especially single mothers, and is honoured as a <b>mother of Haiti</b>; some traditions say she took part in Bois Caïman.</p>
<p>Her image is a <b>Black Madonna</b>, usually the <b>Mater Salvatoris</b> or the <b>Black Madonna of Częstochowa</b> (Poland), whose painted face bears two scars. A popular explanation says that Polish soldiers sent by Napoleon in <b>1802-1803</b>, some of whom joined the insurgents, brought this icon to Haiti. The presence of Polish troops and deserters is <b>well documented</b>; that they brought the icon that became Dantò is <b>not</b>: no contemporary evidence supports it, scholars treat it as legend or hypothesis, and the identification may well come from mass-printed Catholic images circulating much later.</p>`,
    links: [
      { what: "Petwo mother", detail: "Dantò belongs to the Petwo nation; Brown describes her as a fiercely protective, hard-working mother and patron of single women.", src: ["P3"] },
      { what: "Scars and silence", detail: "Dantò's two cheek scars (twa màk) and her inability to speak are standard in accounts; one story says revolutionaries cut her tongue out for fear of betrayal (a legend, not a historical event).", src: ["P39", "P3"] },
      { what: "Mater Salvatoris and Częstochowa", detail: "Her images include the Mater Salvatoris and, most commonly, the Black Madonna of Częstochowa, patron of Poland.", src: ["P3", "P39"] },
      { what: "Polish soldiers: documented", detail: "About 5,300 Polish soldiers landed in Saint-Domingue in 1802-1803 and about 4,000 died, mostly of yellow fever; some went over to the insurgents, and the first Haitian constitution (1805) allowed Poles (and Germans) to settle as Haitians.", src: ["P37", "P38"] },
      { what: "The icon story: unproven", detail: "The claim that Polish soldiers carried the Częstochowa image that Haitians identified as Dantò is repeated without a primary source (Rodriguez presents it as a belief; Wikipedia, citing Abbott 2011, as a hypothesis). Sosnowska, following Kolankiewicz, calls the soldiers' heroic refusal to fight a legend whose facts are 'less impressive'.", src: ["P37", "P38", "P39"] },
      { what: "Later printed images", detail: "Cheap chromolithographs of saints were already widely distributed in Haiti by the 1930s; the Dantò image may have come through this trade rather than through 1802 soldiers. This is a plausible alternative, not a proven fact.", src: ["P20", "P19"] },
      { what: "Revolution mother: oral tradition", detail: "Accounts that Dantò was born or honoured at Bois Caïman come from Haitian oral tradition; they express her role as a national mother rather than documented history.", src: ["P37", "P11"] },
      { what: "Mount Carmel and Saut-d'Eau", detail: "Britannica gives the feast of Our Lady of Mount Carmel (16 July) as Dantò's day; some accounts identify the Virgin who appeared at Saut-d'Eau with her.", src: ["P16", "P30"] }
    ],
    see: ["p_freda", "p_petwo", "p_chromos", "h4"]
  },

  {
    id: "p_agwe",
    name: "Agwe: master of the sea",
    summary: `<p><b>Agwe</b> (Agwe Tawoyo) is the lwa of the sea, imagined as a naval officer or admiral in a white uniform, with a boat named <i>Imamou</i>. His wife is <b>La Sirèn</b>, the mermaid. He protects fishermen and all who travel by sea. His great ceremony is the "<b>bark Agwe</b>": a small raft or boat laden with food, drinks and gifts is carried out to sea and sunk for him; if it goes down, Agwe has accepted.</p>
<p>Scholars link him to the Fon sea vodun (Agbe). His Catholic image is often <b>Saint Ulrich</b>, shown holding a fish. In a country where so much of life depends on the sea, from coastal fishing to the dangerous boat journeys of migrants, Agwe and La Sirèn are close to everyday experience; the sea is also the road to Ginen.</p>`,
    links: [
      { what: "Master of the seas", detail: "Agwe is defined as the lwa master of the seas.", src: ["P21"] },
      { what: "Fon roots", detail: "Agwe is a lwa of clearly Fon origin: his name corresponds to Agbe, a sea vodun of the Hevioso (thunder) pantheon.", src: ["P56"] },
      { what: "The boat offering", detail: "Deren and Métraux described the ceremony in which a loaded boat is offered to Agwe at sea.", src: ["P1", "P2"] },
      { what: "Saint Ulrich", detail: "Reference works pair Agwe with Saint Ulrich of Augsburg, whose image shows him holding a fish.", src: ["P58"] },
      { what: "La Sirèn", detail: "La Sirèn, mermaid and wife of Agwe, is one of the most popular water spirits; she brings wealth and music.", src: ["P5", "P3"] },
      { what: "The sea as road to Ginen", detail: "The ocean, home of Agwe, is also the road to Ginen, the ancestral world under the water.", src: ["P18", "P17"] }
    ],
    see: ["p_ginen", "p_chromos"]
  },

  {
    id: "p_simbi",
    name: "Simbi: springs, rivers and magic",
    summary: `<p><b>Simbi</b> is a family of lwa of fresh water (springs, rivers, ponds) associated with serpents, healing and knowledge of leaves and magic. Simbi spirits are shy and live in springs; a child who disappears by a spring may be said to have been taken by Simbi and to return with knowledge. <b>Simbi Andezo</b> ("in two waters") lives where fresh and salt water meet; <b>Simbi Makaya</b> is a powerful magician of the Petwo and Kongo rites. Simbi is often a messenger between spirits.</p>
<p>The name and character come from the Kongo <b>bisimbi</b> (singular <i>simbi</i>), spirits of water and earth in Kongo religion. In Haitian peasant life, where springs are the source of drinking and irrigation water, Simbi expresses the sacred value of water.</p>`,
    links: [
      { what: "From the Kongo bisimbi", detail: "Thompson identified Simbi with the Kongo bisimbi, local spirits of water and stone.", src: ["P12"] },
      { what: "First line of the vèvè", detail: "Following Thompson, a recent study says the first line drawn in the earth represents the Kongo-derived 'Lord Simbi', guiding spirits from beneath the sea.", src: ["P26"] },
      { what: "Water and magic", detail: "Métraux and Deren describe Simbi spirits as guardians of springs, linked to magic and healing.", src: ["P2", "P1"] },
      { what: "Simbi Makaya", detail: "Simbi Makaya, master of magic in the Petwo/Kongo rites, is honoured in secret societies and some lakou.", src: ["P10", "P9"] },
      { what: "Sacred springs", detail: "Springs and waterfalls are major Vodou sites; pilgrims bathe in sacred waters at Saut-d'Eau.", src: ["P30", "P5"] }
    ],
    see: ["p_kongo", "p_petwo"]
  },

  {
    id: "p_zaka",
    name: "Kouzen Zaka: the peasant lwa",
    summary: `<p><b>Kouzen Zaka</b> (also Azaka Mede, Papa Zaka) is the lwa of agriculture and of the peasant himself. He wears blue denim, a straw hat and a <b>makout</b> (straw shoulder bag), goes barefoot and smokes a pipe. Possessed by him, people speak like a suspicious countryman, worry about money and about thieves from the city, and eat simple foods: corn, plantains, boiled food, raw sugar. He is called "cousin", a family member, not a lord. His Catholic image is <b>Saint Isidore</b>, the farmer saint.</p>
<p>Zaka is the clearest example of a lwa created or deeply transformed in Haiti: he embodies the <b>independent peasantry</b> that grew after the Revolution on small plots, with its cooperative labour (<i>konbit</i>), markets and distrust of the state. His festivals follow the harvest calendar.</p>`,
    links: [
      { what: "Patron of agriculture", detail: "Azaka is the patron deity of agriculture.", src: ["P41"] },
      { what: "Dressed as a peasant", detail: "Thompson writes that Zaka's garb is that of a peasant: blue denim, a straw hat and a bag; artists like André Pierre paint him barefoot with a pipe and makout.", src: ["P42", "P5"] },
      { what: "The bag as signature", detail: "Thompson called the bag (alfo, makout) 'a divine signature' and traced the word to Kongo nkutu.", src: ["P42"] },
      { what: "Saint Isidore", detail: "A chromolithograph of St Isidore 'evokes Kouzen Zaka'; André Pierre said Azaka is equivalent to St Isidore in the Church; Brown records the same pairing.", src: ["P42", "P3"] },
      { what: "A Haitian peasant spirit", detail: "Brown and Métraux describe Zaka's rural speech, his greed and suspicion of townspeople, reading him as a portrait of the Haitian peasant.", src: ["P3", "P2"] },
      { what: "Peasant society after independence", detail: "Scholars connect Zaka's character to the small-holding peasantry and the lakou system that grew after 1804.", src: ["P9", "P10"] }
    ],
    see: ["p_sosyete_lakou", "p_ibo"]
  },

  {
    id: "p_loko_ayizan",
    name: "Loko and Ayizan: the first priest and priestess",
    summary: `<p><b>Loko</b> and <b>Ayizan</b> are the patrons of the priesthood. Loko, a lwa of trees and healing leaves, is regarded as the first oungan; he lives in trees such as the <b>mapou</b> (silk-cotton tree), the natural <i>poto mitan</i> of the lakou. <b>Ayizan</b>, his partner, is the first manbo, the guardian of initiation, of public places and of the <b>market</b>. Her emblem is the shredded palm frond (<i>fran</i>, <i>ayizan</i>) worn by initiates during the kanzo.</p>
<p>Both names come from the Fon: <i>Loko</i> belongs to Fon and Yoruba names of tree spirits (often related to the iroko tree), and Fon <i>Ayizã</i> is a spirit of the earth and the marketplace. Their prominence shows that the Haitian priesthood itself is understood as an African inheritance, and Ayizan's patronage of markets links Vodou to the world of market women who sustain the Haitian economy.</p>`,
    links: [
      { what: "Loko: tree spirit", detail: "The element loko enters the names of Fon and Yoruba 'tree spirits' (atinmɛ vodún).", src: ["P14"] },
      { what: "Ayizan from Fon Ayizã", detail: "Ayizan corresponds to the Fon Ayizã.", src: ["P14"] },
      { what: "Patrons of initiation", detail: "Loko and Ayizan preside over the kanzo initiation; the palm frond of Ayizan is a central symbol of the initiate.", src: ["P2", "P1"] },
      { what: "The mapou as poto mitan", detail: "In the lakou the peristil is centred on a sacred mapou tree, 'the link, the poto mitan between the spirit world and the earth'.", src: ["P44"] },
      { what: "Ayizan and the market", detail: "Ayizan protects marketplaces and public spaces, linking the priesthood to Haiti's market women.", src: ["P4", "P5"] },
      { what: "A bell for Papa Loko", detail: "Museum collections include ritual rattles and bells consecrated to Papa Loko, used by priests.", src: ["P51"] }
    ],
    see: ["p_kanzo", "p_ounfo", "p_oungan_manbo"]
  },

  {
    id: "p_bawon",
    name: "Bawon Samdi: lord of the cemetery",
    summary: `<p><b>Bawon Samdi</b> (Baron Samedi) is the head of the Gede and the guardian of the cemetery. In every Haitian cemetery, the first man buried is said to become the manifestation of the Bawon; his cross, the <b>kwa Bawon</b>, stands in the cemetery and receives candles and offerings. He wears a top hat, a black coat and dark glasses, and appears in several forms (Bawon Samdi, Bawon Lakwa, Bawon Simityè, Bawon Kriminèl).</p>
<p>The Bawon decides who dies and who lives; he is invoked to heal the dying and, in sorcery accusations, to "send" the dead against someone, which explains his fearsome reputation. He is also wise and a trickster who mocks those who take themselves too seriously.</p>`,
    links: [
      { what: "Father of the dead", detail: "Bawon Samdi is the father of the spirits of the dead, wise in knowledge of the dead, with symbols of skeleton, coffin, black cross and farm tools.", src: ["P27"] },
      { what: "The first man buried", detail: "The first male buried in a cemetery is said to become the manifestation of Bawon Samdi, guardian of the cemetery.", src: ["P27"] },
      { what: "Top hat and dark glasses", detail: "He wears dark glasses and a top hat, has a strong appetite and drinks spicy liquor.", src: ["P27"] },
      { what: "Fèt Gede at his tomb", detail: "In 2021 revellers in Port-au-Prince surrounded the tomb of the first person buried in the main cemetery, believed to hold Baron Samedi.", src: ["P28"] },
      { what: "Healer and judge", detail: "Métraux describes appeals to the Bawon to save the sick and the fear of 'expeditions' of the dead in sorcery.", src: ["P2"] }
    ],
    see: ["p_gede", "p_brigitte", "p_bokor", "h10"]
  },

  {
    id: "p_brigitte",
    name: "Grann Brijit: mother of the cemetery",
    summary: `<p><b>Grann Brijit</b> (Gran Brigitte, Manman Brijit) is the wife of Bawon Samdi and a mother of the Gede. In every cemetery, the first woman buried is said to become her manifestation. She is old, severe and powerful, a judge in matters of justice and death; in some houses she is associated with the trees of the cemetery and with the cemetery's stones.</p>
<p>Her name recalls the Catholic Saint Brigid; how and when the name entered Haitian usage is not documented, and claims of a specific Irish or Scottish origin in popular literature should be treated with caution. Like the Bawon, she reflects the Haitian conviction that the dead keep a place in the community and that justice can be sought from them.</p>`,
    links: [
      { what: "First woman buried", detail: "The first female buried in a cemetery becomes the manifestation of Bawon Samdi's wife, Gran Brijit.", src: ["P27"] },
      { what: "Mother of the Gede", detail: "Métraux and Brown list Grann Brijit among the heads of the Gede family.", src: ["P2", "P3"] },
      { what: "Justice from the dead", detail: "People appeal to the Bawon and Brijit for justice and protection, especially in matters of death and wrongs.", src: ["P2", "P10"] },
      { what: "Fèt Gede", detail: "She is honoured with the Gede at the 1-2 November festival in cemeteries.", src: ["P16", "P28"] },
      { what: "Origin of the name uncertain", detail: "Her name resembles Saint Brigid, but no study cited here documents how it entered Vodou; treat popular claims of a European origin as unproven.", src: ["P27", "P4"] }
    ],
    see: ["p_bawon", "p_gede"]
  },

  {
    id: "p_desalin",
    name: "Desalin: the founder as lwa",
    summary: `<p>Jean-Jacques <b>Dessalines</b>, leader of the final war of independence and first ruler of independent Haiti (1804-1806), is one of the only political figures to have been absorbed into the Vodou pantheon. As <b>Papa Desalin</b> or <b>Desalin Ogou</b>, he is served in some houses as a warrior lwa associated with the Ogou family and the Nago nation. Songs call on "Desalin" as the liberator, sometimes as the one betrayed and murdered at Pont-Rouge in 1806.</p>
<p>Joan Dayan argues that in Vodou Dessalines was "apotheosized but not purged of incoherence": the spirit remembers both his liberating force and his violence. His transformation into a lwa shows how Vodou keeps national history alive in memory and ritual, independently of official commemoration.</p>`,
    links: [
      { what: "Almost alone in the pantheon", detail: "Deborah Jenson notes that Dessalines is 'one of the only political figures to have been absorbed into the Vodou pantheon' (p. 618).", src: ["P15"] },
      { what: "Papa Desalin, Desalin Ogou", detail: "Dayan associates Papa Desalin and Desalin Ogou with the warrior's spirit; Dessalines was 'apotheosized but not purged of incoherence'.", src: ["P15", "P11"] },
      { what: "Nago and Ogou", detail: "Haitian tradition, recorded by Emmanuel C. Paul, holds that Dessalines was Nago and that his principal god was an Ogou.", src: ["P15"] },
      { what: "Rigaud's view", detail: "Milo Rigaud (1953) wrote that Ogou Chango, the most powerful of the Nagos, communicated the warrior's ardour to Dessalines.", src: ["P15", "P6"] },
      { what: "'Emperor Dessalines O!'", detail: "Louis Mars quoted Lorimer Denis's transcription of a Vodou ceremony of the 1930s in which Dessalines is hailed in song as emperor.", src: ["P15"] },
      { what: "Memory outside the state", detail: "Dayan shows how Vodou ritual preserved a complex popular memory of Dessalines, at times when elites downplayed him.", src: ["P11"] }
    ],
    people: ["dessalines"],
    see: ["p_ogou", "p_nago", "p_songs", "h4"]
  },

  // ===================== CLERGY AND COMMUNITY =====================
  {
    id: "p_oungan_manbo",
    name: "Oungan and manbo: priests and priestesses",
    summary: `<p>An <b>oungan</b> (houngan) is a Vodou priest, a <b>manbo</b> a priestess. Both titles are held by full initiates who lead ceremonies, consult the lwa, heal, perform initiations and funerals, and give advice. Women and men hold the same rank: Vodou is one of the few religions in which female clergy are equal to male, and manbo are especially prominent in cities and in the diaspora.</p>
<p>There is <b>no central hierarchy</b> or single doctrine: each priest leads his or her own temple and society, and authority comes from lineage of initiation, knowledge and the reputation for healing. The word <i>oungan</i>, like <i>ounsi</i> and <i>ounfò</i>, comes from the Fon ritual vocabulary of Benin. Priests are also respected (and sometimes feared) community figures, mediators in family conflicts and in local politics.</p>`,
    links: [
      { what: "Definitions", detail: "Oungan means Vodou priest, manbo Vodou priestess.", src: ["P21"] },
      { what: "No central hierarchy", detail: "Manbo and oungan lead local 'societies'; there is no centralised hierarchy.", src: ["P16"] },
      { what: "Fon vocabulary", detail: "Many clergy terms (oungan, ounsi, ounfò) are Fon-derived; Hebblethwaite traces the vocabulary of Asogwe Vodou to the Bight of Benin.", src: ["P14"] },
      { what: "Gender equality", detail: "Brown's portrait of Mama Lola shows a manbo's authority equal to an oungan's, rooted in family and healing.", src: ["P3"] },
      { what: "Healers and counsellors", detail: "Métraux describes the oungan as doctor, diviner, counsellor and organiser of community festivals.", src: ["P2"] },
      { what: "Power and the state", detail: "Ramsey shows how priests' authority was shaped by laws against 'spells', and how the state both repressed and courted them.", src: ["P10"] }
    ],
    see: ["p_kanzo", "p_ounsi_laplas", "p_bokor", "h11"]
  },

  {
    id: "p_ounsi_laplas",
    name: "Ounsi, laplas and the temple staff",
    summary: `<p>Around the priest stands a team. The <b>ounsi</b>, mostly women dressed in white, are initiates who sing, dance, cook, care for the altars and are often possessed; the ounsi chorus forms the core of a ceremony. The <b>oungenikon</b> (or <i>ounjenikon</i>) leads the songs with a rattle or bell. The <b>laplas</b> (from French <i>la place</i>, "commandant of the place") carries the ritual sword and leads the salutes, flanked by two flag-bearers (<i>pòtdrapo</i>). The drummers (<i>ountògi</i>) form a specialised group. Some societies use titles such as "queen" (<i>larenn</i>) and military-style ranks.</p>
<p>This structure mirrors both African court rituals and colonial military parades, and it gives ordinary members, especially poor women, recognised roles, discipline and prestige.</p>`,
    links: [
      { what: "Ounsi", detail: "An ounsi is a man or woman who has undergone initiation rites and assists the oungan or manbo.", src: ["P21"] },
      { what: "Fon origin of ounsi", detail: "Like oungan and ounfò, the term ounsi belongs to the Fon-derived ritual vocabulary characteristic of the Asogwe tradition.", src: ["P14", "P2"] },
      { what: "Laplas and the flags", detail: "Métraux describes the laplas with his sabre and the flag-bearers who salute the drums, the poto mitan and the priest.", src: ["P2"] },
      { what: "Drummers", detail: "Ritual drummers, the ountògi, are specialists with their own initiation.", src: ["P16", "P2"] },
      { what: "Song leader", detail: "Ceremonies are a sequence of songs and dances to drums, with a leader and a responding chorus.", src: ["P41", "P2"] },
      { what: "Military echoes", detail: "Métraux noted titles and salutes in temple societies that echo military ranks and parades.", src: ["P2"] }
    ],
    see: ["p_oungan_manbo", "p_drapo", "p_drums"]
  },

  {
    id: "p_kanzo",
    name: "Initiation: kanzo, sou pwen, asogwe",
    summary: `<p>Initiation (<b>kouche</b>, "lying down") takes place in a secluded room, the <b>djevo</b>, where candidates remain about seven days. The best-known stage is <b>kanzo</b>, which includes a fire ordeal in which initiates' hands and feet are touched to boiling food or hot pots without harm; it makes one an <b>ounsi kanzo</b>. Higher grades are <b>sou pwen</b> ("under the point"), in which the initiate receives the protection of a specific lwa, and <b>asogwe</b>, the highest grade, which confers the <b>ason</b> and the right to lead as a full oungan or manbo. Uninitiated members are <i>bosal</i> ("wild", untamed), a word once used for African-born slaves.</p>
<p>Most people who serve the lwa are <b>not initiated</b>: initiation is costly and is undertaken when the spirits demand it or for a vocation. Initiation lineages give Vodou its continuity across generations and across the diaspora.</p>`,
    links: [
      { what: "Seven days in the djevo", detail: "Initiation (kouche, or kanzo) involves about seven days of seclusion in the djevo chamber.", src: ["P19"] },
      { what: "Asogwe confers the ason", detail: "Hebblethwaite describes asogwe as the initiation that confers the ason (sacred rattle).", src: ["P14"] },
      { what: "The fire ordeal", detail: "Métraux and Deren described the fire rite that is part of the kanzo initiation.", src: ["P2", "P1"] },
      { what: "Pake on the altar", detail: "During initiation, pake (bundles) are made and placed on the initiate's altar to represent protective lwa.", src: ["P21"] },
      { what: "Sou pwen and the pwen", detail: "A pwen is a supernatural power or protective force symbolised by an object; the sou pwen grade places the initiate under such a 'point'.", src: ["P21", "P3"] },
      { what: "An initiation in Brooklyn", detail: "Brown documents Mama Lola's initiations and the transmission of priesthood across the diaspora.", src: ["P3"] },
      { what: "Different traditions", detail: "Lakou, makout and asogwe lineages differ: not all Haitian Vodou uses the ason or the asogwe grades.", src: ["P14"] }
    ],
    see: ["p_ason", "p_loko_ayizan", "p_paket_govi"]
  },

  {
    id: "p_ounfo",
    name: "The ounfò: temple, peristil, poto mitan",
    summary: `<p>The <b>ounfò</b> (temple; a Fon-derived word) usually comprises two parts. The <b>peristil</b> is a roofed, open-sided hall with a beaten-earth or cement floor where drumming, dancing and possession happen. At its centre stands the <b>poto mitan</b>, a decorated post around which the dances turn and down which the lwa are said to descend; vèvè are traced around its base. Behind are the sanctuary rooms (<i>badji</i>, <i>kay mistè</i>) with altars (<i>pe</i>) holding govi, bottles, saints' images, ason, flags and offerings, and the djevo for initiation.</p>
<p>In the countryside the peristil may stand by a sacred <b>mapou</b> tree, the natural poto mitan of a lakou. Temple walls were often painted with lwa; many were destroyed during the Catholic-led "anti-superstition" campaign of 1941-1942.</p>`,
    links: [
      { what: "Ounfò and peristil", detail: "The ounfò is the Vodou temple; the peristil is an annex that looks like a big hangar with open sides.", src: ["P21"] },
      { what: "The poto mitan", detail: "The poto mitan is 'the axis around which everything takes place'; the lwa descend along it.", src: ["P21", "P19"] },
      { what: "The mapou in the lakou", detail: "In the lakou, the peristil is centred on a mapou tree, the link between the spirit world and the earth.", src: ["P44"] },
      { what: "Painted peristils destroyed", detail: "The 1940s anti-superstition campaign of the Catholic Church and the Lescot government destroyed peristils that artists had decorated.", src: ["P52"] },
      { what: "Altars", detail: "Métraux and Brown describe sanctuary altars crowded with govi, bottles, saints' images and objects for each lwa.", src: ["P2", "P3"] },
      { what: "Cosmic axis", detail: "Desmangles interprets the poto mitan as the axis linking the world of the living to the world of the lwa, crossed by the horizontal path of the waters.", src: ["P4"] }
    ],
    people: ["lescot"],
    see: ["p_veve", "p_sosyete_lakou", "p_loko_ayizan", "h9"]
  },

  {
    id: "p_sosyete_lakou",
    name: "Sosyete and lakou: communities of service",
    summary: `<p>Vodou is organised in two main kinds of communities. The <b>lakou</b> is the rural extended-family compound (yard, houses, fields, cemetery, sanctuary) whose members serve inherited lwa and ancestors under a family head (<i>chèf lakou</i> or <i>sèvitè</i>). Famous "great lakou" near <b>Gonaïves</b> (Souvenance, Soukri Danach, Nan Badjo) are centres of pilgrimage, each keeping a distinct African rite.</p>
<p>The <b>sosyete</b> (society) is a temple community gathered around a priest, typical of towns, Port-au-Prince and the diaspora. Members are linked by initiation rather than by blood. Both forms provide mutual aid, healing, conflict resolution and festive life. The decline of the lakou with land division and migration, and the growth of urban sosyete, mirror Haiti's social transformation since the nineteenth century.</p>`,
    links: [
      { what: "Land, family and spirits", detail: "The lakou combines farm, dwellings, a communal worship area and family cemetery; the chef lakou acts as priest.", src: ["P44"] },
      { what: "Great lakou of Gonaïves", detail: "Older lakou are led by a sèvitè or manbo; Souvenance (Dahomean), Soukri Danach (Kongo) and Nan Badjo (Nago, over 200 years old) each keep one rite.", src: ["P14"] },
      { what: "Societies around a priest", detail: "Vodou is organised in local 'societies' led by an oungan or manbo, without central authority.", src: ["P16"] },
      { what: "Lakou, makout, asogwe, sosyete", detail: "Hebblethwaite distinguishes lakou, makout, asogwe and sosyete as different forms of Vodou organisation.", src: ["P14"] },
      { what: "The diaspora", detail: "Brown shows a sosyete functioning in Brooklyn, linking New York and Haiti.", src: ["P3"] },
      { what: "International ties", detail: "The lakou of Souvenance, Badjo and Soukri received a delegation of Benin's vodun leadership in 2017.", src: ["P43"] }
    ],
    see: ["p_lemo", "p_ounfo", "p_zaka", "h13"]
  },

  // ===================== RITUAL ARTS AND OBJECTS =====================
  {
    id: "p_veve",
    name: "Vèvè: ritual drawings",
    summary: `<p>A <b>vèvè</b> is a symbolic drawing of a lwa traced on the ground, usually with cornmeal, ashes or other powders, at the start of a ceremony. The priest or an initiate lets the powder fall between thumb and fingers to draw hearts for Ezili, serpents for Danbala, crosses and coffins for Bawon, swords and flags for Ogou. Offerings and sacrifices are placed on the vèvè, which is then erased by the dancers' feet: it calls and "fixes" the spirit for the moment of the ritual.</p>
<p>Their origin is <b>debated</b>. Scholars point to Fon ground drawings in palm oil or powder, to Kongo cosmograms, and some to Taíno or Arawak practices; many designs also show European decorative motifs (ironwork, embroidery, heraldry). Milo Rigaud published esoteric interpretations that others consider speculative. Vèvè are now a national visual emblem used by painters, designers and in public life.</p>`,
    links: [
      { what: "Cornmeal or ashes", detail: "Vèvè are geometric drawings representing the lwa, drawn on the earthen floor of the peristil with cornmeal or ashes.", src: ["P25"] },
      { what: "Function", detail: "They draw spiritual energy to or from a lwa; offerings and sacrifices are placed on them.", src: ["P25"] },
      { what: "Dahomey and Central Africa", detail: "Ground drawings in palm oil existed in Dahomey and similar emblems in Central Africa; Haitian practice may stem from their convergence.", src: ["P25"] },
      { what: "A Kongo reading", detail: "A recent thesis, building on Thompson, argues that vèvè express Bakongo cosmology of communication with the dead.", src: ["P26", "P12"] },
      { what: "Taíno or Arawak?", detail: "Some scholars suggest a similar practice among the Taíno and Arawak; this remains a hypothesis.", src: ["P25"] },
      { what: "Rigaud's esoteric readings", detail: "Milo Rigaud interpreted vèvè through esoteric symbolism; other scholars treat his readings with caution.", src: ["P6", "P9"] },
      { what: "Each lwa has its vèvè", detail: "Each lwa has an intricate vèvè that recalls its characteristics.", src: ["P41", "P21"] }
    ],
    see: ["p_ounfo", "p_kongo", "p_endyen"]
  },

  {
    id: "p_ason",
    name: "The ason: the priest's sacred rattle",
    summary: `<p>The <b>ason</b> (asson) is a gourd rattle covered with a net of beads and snake vertebrae, often accompanied by a small bell. With it the priest calls the lwa, directs the drummers and songs, and salutes spirits; "taking the ason" (<i>pran ason</i>) means becoming a full priest of the <b>asogwe</b> grade. The beads' colours and numbers often stand for different lwa.</p>
<p>The ason is identified with the <b>Rada</b> tradition and its Dahomean heritage, and its very form recalls Fon ritual rattles. Petwo ceremonies often use the <i>tcha-tcha</i> instead, and some lineages, notably lakou and northern traditions, work without the ason at all. A different view, held by some Haitian musicologists, sees the gourd rattle as a Taíno legacy, since rattles (<i>maracas</i>) were central to Taíno ritual: a reminder that one object can carry several histories.</p>`,
    links: [
      { what: "Calls the lwa in Rada rites", detail: "The ason is the sacred rattle used by oungan and manbo to summon the lwa during Rada ceremonies.", src: ["P21"] },
      { what: "Badge of the asogwe", detail: "The asogwe initiation confers the ason.", src: ["P14"] },
      { what: "Beads for the lwa", detail: "A museum ason shows beads in the colours of Ezili, Danbala, Zaka, Freda and Legba; each bead number and colour combination represents a lwa.", src: ["P51"] },
      { what: "Gourd, beads and vertebrae", detail: "Métraux and Deren describe the calabash covered with beads and snake vertebrae and its Dahomean affiliation.", src: ["P2", "P1"] },
      { what: "Tcha-tcha in Petwo", detail: "Petwo ceremonies use the tcha-tcha rattle rather than the ason.", src: ["P21"] },
      { what: "A Taíno rattle?", detail: "Ethnomusicologist Eddy Lubin mentions Taíno instruments such as the rattle still used in Haitian ritual music; the ason's specific origin is thus debated.", src: ["P41"] },
      { what: "Not all Vodou is 'ason Vodou'", detail: "Lakou, makout and asogwe traditions differ; asogwe lineages define themselves by the ason.", src: ["P14"] }
    ],
    see: ["p_kanzo", "p_rada", "p_endyen"]
  },

  {
    id: "p_drums",
    name: "Drums: the voice of the ceremony",
    summary: `<p>Vodou ceremonies are carried by <b>drums</b>. The <b>Rada battery</b> has three drums with skins fixed by pegs: the large <b>manman</b> (mother drum), the middle <b>segon</b> and the small <b>boula</b>, played with sticks or a stick and hand; the boula keeps a steady pattern while the manman and segon "converse" and the manman signals the arrival of the lwa. An iron bell (<i>ogan</i>) keeps time. <b>Petwo and Kongo</b> drums come in pairs with laced skins and are played with the hands.</p>
<p>Drums are consecrated and "fed"; they are regarded as living beings. Drummers (<i>ountògi</i>) are specialists. Vodou rhythms underlie Rara street bands, folkloric dance troupes, and later <i>mizik rasin</i> (roots music), and influenced Haitian popular music generally.</p>`,
    links: [
      { what: "Manman, segon, boula", detail: "Rada drums are played in groups of three sizes (manman, seconde, bula/petit); the bula gives an ostinato while the other two exchange improvised dialogue.", src: ["P24"] },
      { what: "Pegs and sticks, laces and hands", detail: "Rada drum heads are fastened with pegs and played with sticks; Petro and Congo drums have laced goatskin heads and are played in pairs with hands.", src: ["P24"] },
      { what: "The ear of Danbala", detail: "A Dahomean legend says drum heads were made from Danbala's ear, so drums communicate directly with the lwa.", src: ["P24"] },
      { what: "Drummers", detail: "Ritual drummers are known as ountògi.", src: ["P16"] },
      { what: "Baptised drums", detail: "Métraux described the baptism and feeding of drums, treated as sacred beings.", src: ["P2"] },
      { what: "Rara and roots music", detail: "Rada and Petwo drums and chants run through Haitian music; McAlister shows how Rara bands draw on Vodou rhythms and spirits.", src: ["P41", "P46"] }
    ],
    see: ["p_rada", "p_petwo", "p_songs"]
  },

  {
    id: "p_songs",
    name: "Songs: prayer, history and language",
    summary: `<p>A Vodou ceremony is a long sequence of <b>songs</b>, each addressed to a lwa, sung in call and response between a leader (oungenikon) and the ounsi chorus. Most are in Haitian Creole, mixed with <b>langaj</b>, ritual words of Fon, Yoruba and Kongo origin whose meaning has partly been forgotten. Songs greet the spirits, ask for help, complain of hardship, tell stories, and carry social and political commentary.</p>
<p>Because they are transmitted orally, songs are a living archive: linguists recover African words in them, and historians find in them the memory of slavery, of Ginen, of the Revolution and of Dessalines. Recorded since the 1930s (by Herskovits, Lomax, Deren and others), they shaped Haitian literature and music.</p>`,
    links: [
      { what: "African words in songs", detail: "Hebblethwaite's historical linguistic work traces Fon, Yoruba and Kongo vocabulary in Haitian Vodou names and songs.", src: ["P14"] },
      { what: "Ayibobo", detail: "The joyful cry Ayibobo marks the Rada rite and comes from the Bight of Benin.", src: ["P14"] },
      { what: "Songs and dances to drums", detail: "A ceremony consists of a series of songs and dances accompanied by the drums.", src: ["P41"] },
      { what: "Dessalines in song", detail: "A transcription by Lorimer Denis of a 1930s Vodou ceremony, quoted by Louis Mars, honours Dessalines as emperor.", src: ["P15"] },
      { what: "Song as theology", detail: "Deren and Brown use songs as primary texts of Vodou theology and ethics.", src: ["P1", "P3"] },
      { what: "Recorded heritage", detail: "Field recordings such as Verna Gillis's Vodun: Rada Rite for Erzulie (Folkways, 1975, recorded at Mariani) document ritual music.", src: ["P24"] }
    ],
    see: ["p_drums", "p_desalin"]
  },

  {
    id: "p_possession",
    name: "Possession: the lwa mounts its 'horse'",
    summary: `<p>In possession, a lwa "<b>mounts</b>" (<i>monte</i>) a person, who becomes its <b>chwal</b> ("horse"). The person's own spirit is believed to step aside, which is why the horse is not held responsible for what the lwa says or does and usually remembers nothing. The community recognises the lwa by its behaviour, voice, gestures and requests; it is dressed in its colours, greeted, given its drink, and consulted.</p>
<p>Possession is the heart of Vodou: the moment when the spirits are physically present to advise, heal, scold, joke and dance with their people. Scholars from Deren and Métraux to Brown reject the old colonial and psychiatric view of possession as hysteria and describe it as a learned, culturally structured religious experience with social functions, for instance allowing the voiceless to speak through the lwa.</p>`,
    links: [
      { what: "Rider and horse", detail: "The lwa mounts the devotee, called the chwal (horse), who is then ridden by the spirit.", src: ["P19", "P3"] },
      { what: "The presence of the lwa", detail: "Possession shows the incarnate presence of the lwa within the entranced devotee.", src: ["P16"] },
      { what: "Tangible communication", detail: "Through possession the lwa communicate tangibly with the people.", src: ["P41"] },
      { what: "The gwo bonnanj steps aside", detail: "Deren and Métraux explain that the lwa displaces the person's gwo bonnanj during possession.", src: ["P1", "P2"] },
      { what: "Deren's own experience", detail: "Deren, a filmmaker who was herself possessed by Ezili, described the experience from inside in Divine Horsemen.", src: ["P1"] },
      { what: "Not pathology", detail: "Métraux and later anthropologists treated possession as a codified religious role rather than mental illness.", src: ["P2", "P7"] }
    ],
    see: ["p_nanm", "p_lwa"]
  },

  {
    id: "p_offerings",
    name: "Offerings and sacrifice",
    summary: `<p>Serving the lwa means <b>feeding</b> them. Each spirit has its foods and drinks: white foods for Danbala, sweets and perfume for Freda, rum and red for Ogou, corn and plantains for Zaka, peppered kleren for Gede. Offerings are placed on the vèvè, on altars, at crossroads, in rivers, at the sea or in cemeteries.</p>
<p>Major ceremonies include <b>animal sacrifice</b>: chickens, goats, sometimes a pig (for Petwo spirits) or a bull. The animal is presented to the spirit, consecrated, killed, and its meat is <b>cooked and eaten</b> by the community, with certain parts reserved for the lwa. Like sacrifice in ancient Israel, Greece or many African religions, it is a shared meal that seals the bond between people and spirits. Because animals are costly, large sacrifices are rare and often organised by families for years.</p>`,
    links: [
      { what: "Food for each lwa", detail: "Métraux and Brown list the characteristic foods, drinks and colours offered to each lwa.", src: ["P2", "P3"] },
      { what: "Offerings on the vèvè", detail: "Offerings and sacrifices are placed on a lwa's vèvè.", src: ["P25"] },
      { what: "Offerings at Plaine-du-Nord", detail: "Pilgrims throw flowers, rum, candles and meat into Ogou's sacred mud pool.", src: ["P29"] },
      { what: "Offerings in the cemetery", detail: "At Fèt Gede people leave food, coffee and money at tombs.", src: ["P28"] },
      { what: "Sacrifice as communion", detail: "Métraux and Desmangles describe sacrifice as a consecrated meal in which the community eats with the lwa.", src: ["P2", "P4"] },
      { what: "Reciprocity", detail: "Offerings belong to a cycle of exchange: people feed the lwa, the lwa protect and assist them.", src: ["P19", "P3"] }
    ],
    see: ["p_sevi", "p_veve"]
  },

  {
    id: "p_paket_govi",
    name: "Pakèt Kongo and govi: vessels of power",
    summary: `<p>Two classes of object "contain" spiritual power. The <b>pakèt Kongo</b> is a bundle of cloth, often tied with ribbons and topped with feathers or sequins, filled with earth, leaves, powders and other ingredients; it guards a person or a house and is made especially during initiation. It continues the Kongo tradition of <i>minkisi</i>, bundles and figures in which spirits act.</p>
<p>A <b>govi</b> is a clay jar, sometimes a bottle or gourd, in which a lwa or the spirit of a dead person can reside. After the ceremony that retrieves the dead "from under the water", the spirit may be lodged in a govi kept on the altar, from which it can speak. These objects explain the presence of jars, bottles and bundles on Haitian altars, misread by outsiders as "fetishes".</p>`,
    links: [
      { what: "Kongo minkisi", detail: "Thompson linked Haitian charm bundles to Kongo minkisi, containers of spiritual force.", src: ["P12", "P5"] },
      { what: "Made in initiation", detail: "Pake are made during initiation and placed on the initiate's altar to represent protective lwa.", src: ["P21"] },
      { what: "The govi", detail: "A govi is a jug that contains spirits and into which lwa are drawn.", src: ["P21"] },
      { what: "Vessel of the dead", detail: "The govi is a consecrated clay jar or gourd holding a dead person's soul, wrapped in white and kept on the altar.", src: ["P18"] },
      { what: "Deren's description", detail: "Deren described the rite held a year and a day after death 'to reclaim his soul from the waters of the abyss' and lodge it in a govi (Divine Horsemen, p. 46, as cited).", src: ["P18", "P1"] },
      { what: "Sacred arts", detail: "Cosentino's Sacred Arts of Haitian Vodou documents bundles, bottles and govi as art objects with ritual function.", src: ["P5"] }
    ],
    see: ["p_kongo", "p_lemo", "p_kanzo"]
  },

  {
    id: "p_drapo",
    name: "Drapo: sequined flags",
    summary: `<p>Every Vodou society owns ritual <b>flags</b> (<i>drapo</i>), usually a pair, carried by flag-bearers under the command of the laplas. At the start of a ceremony they salute the poto mitan, the drums and the priest. Flags are made of satin or velvet covered with thousands of <b>sequins</b> and beads forming a lwa's vèvè, emblem or saint's image; their shimmer is said to attract the spirits.</p>
<p>The salute of flags echoes military parades of the colonial and revolutionary armies and of independent Haiti. Since the mid-twentieth century, sequined flags by named Haitian artists have also entered museums and the art market, a sign of the passage of sacred objects into international art.</p>`,
    links: [
      { what: "Saluting with flags", detail: "Métraux describes the laplas and flag-bearers saluting the sacred points of the peristil at the start of the service.", src: ["P2"] },
      { what: "Sequined flags as sacred art", detail: "Cosentino's Sacred Arts of Haitian Vodou devotes chapters to sequined flags and bottles.", src: ["P5"] },
      { what: "In museum collections", detail: "Museums hold Vodou flags with lwa names such as 'Erzilie Danthor' embroidered in sequins.", src: ["P54"] },
      { what: "Military echoes", detail: "Métraux compared the salutes of flags and sabre to military honours, an echo of colonial and Haitian armies.", src: ["P2"] },
      { what: "Flags and the laplas", detail: "The flags operate together with the laplas's sword in a ceremonial guard of honour.", src: ["P2", "P1"] }
    ],
    see: ["p_ounsi_laplas", "p_veve"]
  },

  {
    id: "p_chromos",
    name: "Saints' images: the chromolithographs",
    summary: `<p>Vodou altars are full of mass-printed colour images of Catholic saints, <b>chromolithographs</b> ("chromos"), each read as the image of a lwa: <b>Saint Peter</b> or <b>Saint Lazarus</b> for Legba, <b>Saint Patrick</b> for Danbala, <b>Saint James</b> for Ogou, the <b>Mater Dolorosa</b> for Ezili Freda, the <b>Mater Salvatoris</b> and <b>Our Lady of Częstochowa</b> for Ezili Dantò, <b>Saint Isidore</b> for Zaka, <b>Saint Ulrich</b> for Agwe, <b>Saints Cosmas and Damian</b> for the Marasa. The link is made through details in the picture: snakes, a sword, a horse, keys, scars, a fish.</p>
<p>Chromolithography, a nineteenth-century European printing technique, made such images cheap; Melville Herskovits found them widely distributed in Haiti by the 1930s. Whether the pairing of saints and lwa was a <b>mask</b> to hide African worship from slave-masters or a genuine <b>synthesis</b> is debated; Desmangles proposes "symbiosis", where both systems coexist side by side.</p>`,
    links: [
      { what: "Cheap and widespread by the 1930s", detail: "Herskovits (American Anthropologist, 1937) found chromolithographs of saints widely distributed in Haiti by the time of his 1930s research; today virtually every temple is adorned with them.", src: ["P20", "P19"] },
      { what: "Calendar correspondences", detail: "Ogou is celebrated on St James's Day and Danbala on St Patrick's Day: the saint's feast becomes the lwa's feast.", src: ["P16"] },
      { what: "Zaka and Saint Isidore", detail: "Thompson notes that a chromolith of Saint Isidore evokes Kouzen Zaka.", src: ["P42"] },
      { what: "Dantò's Black Madonnas", detail: "Dantò is represented by the Mater Salvatoris and Our Lady of Częstochowa.", src: ["P3", "P39"] },
      { what: "Mask or symbiosis?", detail: "Desmangles rejects a simple 'mask' theory and describes Vodou and Catholicism as a symbiosis of coexisting systems.", src: ["P4"] },
      { what: "Herskovits's 'reinterpretation'", detail: "Herskovits's 1937 study of African gods and Catholic saints in New World belief became the classic statement of syncretism by reinterpretation.", src: ["P20"] },
      { what: "Images and persecution", detail: "During anti-superstition campaigns, Catholic clergy targeted Vodou objects while the saints' images remained shared by both religions.", src: ["P52", "P10"] }
    ],
    see: ["p_lwa", "p_danto", "p_ogou", "h6", "h9"]
  },

  // ===================== MYTHS VS FACTS =====================
  {
    id: "p_dolls",
    name: "Myth: 'voodoo dolls'",
    summary: `<p>The doll stuck with pins, the most famous image of "voodoo", is <b>not a Haitian Vodou practice</b>. The idea of hurting someone through a figure belongs to many cultures, notably European image magic (the "poppet") and ancient Mediterranean binding figures. Its association with "voodoo" was created by <b>American popular culture</b> in the first half of the twentieth century: occupation-era books about Haiti (1915-1934), Hollywood films from <i>White Zombie</i> (1932) onward, and later the <b>New Orleans</b> tourist trade, which from the 1960s sold dolls and "voodoo" souvenirs to visitors.</p>
<p>In Haiti, dolls do occasionally appear in Vodou, but they are hung on trees or placed near graves to carry messages to the dead and the spirits, or on altars to represent lwa, not to cast spells. Some scholars think the pin-doll image also misread Kongo <i>nkisi nkondi</i> figures, into which nails were driven to activate an oath.</p>`,
    links: [
      { what: "Nothing to do with real practice", detail: "The Canadian Museum of History states that the pin-stuck doll 'has nothing, however, to do with the real practice'.", src: ["P22"] },
      { what: "How dolls are really used", detail: "Dolls are occasionally used in Haitian Vodou, placed near graves or hung from trees as messages to the dead or ancestors, not to cast spells.", src: ["P22"] },
      { what: "Occupation-era clichés", detail: "During the US occupation (1915-1934), books and films for the general public linked Vodou with evil sorcery.", src: ["P22"] },
      { what: "European poppets", detail: "Archaeologist Natalie Armitage traces the 'voodoo doll myth' to European figural magic, with a possible misreading of Kongo nkisi nkondi figures.", src: ["P23", "P48"] },
      { what: "Hollywood and pulp", detail: "Armitage cites John Houston Craige's Black Bagdad (1933) and the films White Zombie (1932) and I Walked with a Zombie (1943) among the works that spread the image.", src: ["P23", "P48"] },
      { what: "New Orleans tourism", detail: "From the 1960s the New Orleans tourist industry used 'Voodoo' to attract visitors, and French Quarter shops sold paraphernalia; the doll has little to do with Louisiana Voodoo or Haitian Vodou.", src: ["P48"] }
    ],
    see: ["p_bokor", "p_zonbi", "h7"]
  },

  {
    id: "p_bokor",
    name: "Bokor vs oungan; the 'black magic' stereotype",
    summary: `<p>Outsiders long portrayed Vodou as "black magic". Haitians themselves draw a distinction. An <b>oungan</b> or <b>manbo</b> serves the inherited lwa of Ginen "with one hand", for healing and protection. A <b>bokor</b> is a sorcerer said to "serve with both hands" (<i>sèvi ak de men</i>), working for good and for harm for payment, with "purchased" spirits (<i>lwa achte</i>) rather than inherited ones. In practice the boundary is blurry and contested: a healer may be accused by rivals of being a bokor, and the same person may be seen as both.</p>
<p>Belief in sorcery (<i>maji</i>, <i>wanga</i>, <i>expedisyon</i>) exists in Haiti, as in most societies, but it is not the core of Vodou, which is mostly about family, healing, ancestors and community. Haitian law long punished "spells" (<i>sortilèges</i>), and these laws, applied selectively, criminalised ordinary religious practice.</p>`,
    links: [
      { what: "One hand, two hands", detail: "Métraux recorded the distinction between priests who serve with one hand and sorcerers who serve with two.", src: ["P2"] },
      { what: "Inherited vs bought spirits", detail: "Vodou Ginen and inherited family lwa are contrasted with 'bought' spirits, considered dangerous.", src: ["P2", "P3"] },
      { what: "Blurry boundaries", detail: "Brown and Métraux show that accusations of sorcery are part of social conflict, and that the line between healer and sorcerer depends on the observer.", src: ["P3", "P2"] },
      { what: "Laws against 'spells'", detail: "Ramsey shows how laws against sortilèges from 1835 onward criminalised popular religion and were applied selectively.", src: ["P10"] },
      { what: "Anti-superstition campaigns", detail: "The 1940s campaign of the Church and the Lescot government destroyed peristils and sacred objects.", src: ["P52"] },
      { what: "Hurbon on stereotypes", detail: "Laënnec Hurbon analyses how the image of Haitian 'barbarism' and sorcery served colonial and racial ideologies.", src: ["P8"] }
    ],
    people: ["lescot"],
    see: ["p_ginen", "p_zonbi", "p_pact", "h5", "h9"]
  },

  {
    id: "p_zonbi",
    name: "The zombi in context",
    summary: `<p>In Haitian belief, a <b>zonbi</b> can be a body without its soul, raised from the grave by a sorcerer and made to work as a slave, or a soul captured and kept in a bottle (<i>zonbi nanm</i>). The fear is not of being attacked by zombies, as in films, but of <b>becoming one</b>: losing one's will and being enslaved again, a powerful echo of the history of slavery.</p>
<p>Real cases have been studied. Wade Davis (1985) proposed that a powder containing tetrodotoxin from puffer fish could induce a death-like state; his claims were contested by other scientists. Roland Littlewood and Chavannes Douyon studied three alleged zombies in <i>The Lancet</i> (1997) and found mental illness, learning disability and, in DNA-tested cases, mistaken identity. Haitian penal law has long treated the use of substances that cause prolonged lethargy as attempted murder, and as murder if the person is buried.</p>`,
    links: [
      { what: "Body zombie and soul zombie", detail: "Haitian belief distinguishes the bodily zombie from the captured soul (zonbi nanm, 'astral zombie') that sorcerers are believed to use.", src: ["P18", "P34"] },
      { what: "Fear of enslavement", detail: "Ackermann and Gauthier and later scholars read the zombi as a figure of enslavement and loss of will.", src: ["P34", "P11"] },
      { what: "Davis's poison hypothesis", detail: "Wade Davis argued that a tetrodotoxin-based powder could induce apparent death; the hypothesis remains contested.", src: ["P35"] },
      { what: "Three cases in The Lancet", detail: "Littlewood and Douyon examined three alleged zombies in 1997 and diagnosed catatonic schizophrenia, organic brain syndrome with epilepsy, and learning disability; DNA tests showed that two of the three were not the dead people they were taken for.", src: ["P33", "P55"] },
      { what: "Mistaken identity most likely", detail: "Littlewood concluded that misidentifying a wandering mentally ill stranger as a dead relative is the most likely explanation in many cases.", src: ["P33"] },
      { what: "Article 246 of the Penal Code", detail: "Article 246 of the Haitian Penal Code treats the use of substances producing a prolonged lethargic state as attempted murder by poisoning, and as murder if the person is then buried. These paragraphs were added in 1864; the text never uses the word zombie, a link popularised by Seabrook (1929) and the film White Zombie (1932).", src: ["P36"] },
      { what: "From Haiti to Hollywood", detail: "The film zombie, from White Zombie (1932) onward, detached the figure from its Haitian meaning.", src: ["P48", "P22"] }
    ],
    see: ["p_nanm", "p_bokor", "p_dolls", "h7"]
  },

  {
    id: "p_pact",
    name: "Myth: the 'pact with the devil' (2010)",
    summary: `<p>The day after the devastating earthquake of <b>12 January 2010</b>, the American televangelist <b>Pat Robertson</b> said on the <i>700 Club</i> that Haitians had long ago "sworn a pact to the devil" to be freed from the French: "They said, 'We will serve you if you will get us free from the French.'" He was referring to the <b>Bois Caïman</b> ceremony of 1791.</p>
<p>The claim is a <b>religious polemic, not history</b>. Contemporary sources describe Bois Caïman as a ceremony and oath of insurgents, not a contract with Satan; "the devil" is not a figure of the Vodou pantheon. The story circulates among some Haitian Protestant groups who want to "take Haiti back from the devil", and scholars note that it shifts blame for Haiti's poverty away from slavery, the 1825 indemnity to France, foreign interventions and dictatorship. The comments were widely condemned in 2010.</p>`,
    links: [
      { what: "What Robertson said", detail: "On the 700 Club the day after the quake he said Haitians told the devil: 'We will serve you if you will get us free from the French.'", src: ["P32"] },
      { what: "Bois Caïman as target", detail: "Anthropologist Bertin M. Louis Jr. explains that Robertson was referring to the Bwa Kayiman ceremony of 1791.", src: ["P31"] },
      { what: "Shared by some Haitian Protestants", detail: "Louis found Haitian Protestants who said Haiti 'got its freedom the wrong way' and was 'consecrated to the Devil' at Bois Caïman; a pastor's movement aims to 'take Haiti back from the devil'.", src: ["P31"] },
      { what: "Scapegoating", detail: "Louis argues the narrative scapegoats Vodou and the liberators and distracts from structural causes such as the indemnity paid to France and the Duvalier dictatorship's looting.", src: ["P31"] },
      { what: "No devil in the pantheon", detail: "Scholarly descriptions of Vodou theology contain one God, lwa and the dead; Satan is a Christian figure projected onto Vodou.", src: ["P4", "P8"] },
      { what: "Historians on Bois Caïman", detail: "Historians debate the details of Bois Caïman but none supports a 'pact with the devil'; see the history section of this page.", src: ["P31", "P11"] }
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
