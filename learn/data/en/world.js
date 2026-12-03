DATA.world = {
  units: [
    {
      id: "w1",
      t: "Maps and location",
      s: "Latitude, longitude, scale, projections, continents, oceans and time zones",
      goals: [
        "I can give the location of a place using latitude and longitude.",
        "I can use a map scale to work out real distances.",
        "I can explain why every flat map distorts the Earth and question who made a map and why."
      ],
      body: `<p>Geographers ask three questions: <b>Where is it? Why is it there? How do we know?</b> Maps are the main tool for answering them, but every map is made by a person, for a purpose.</p>
<h4>1. Latitude and longitude</h4>
<p>Imagine a grid of lines drawn on the globe.</p>
<ul>
<li><b>Latitude</b> lines run east-west and measure how far north or south of the <b>Equator</b> (0°) a place is, up to 90° at each pole.</li>
<li><b>Longitude</b> lines (meridians) run from pole to pole and measure how far east or west of the <b>Prime Meridian</b> (0°, through Greenwich, London) a place is, up to 180°.</li>
</ul>
<p>We always write latitude first. Port-au-Prince is at about <b>18.5° N, 72.3° W</b>. Dakar (Senegal) is at about 14.7° N, 17.5° W, so it is a little closer to the Equator than Port-au-Prince.</p>
<h4>2. Scale</h4>
<p>A scale tells you how much the real world has been shrunk. A scale of <b>1 : 50 000</b> means 1 cm on the map = 50 000 cm = 500 m in real life.</p>
<table><tr><th>Scale</th><th>1 cm on the map =</th><th>Good for</th></tr>
<tr><td>1 : 10 000</td><td>100 m</td><td>a town, streets</td></tr>
<tr><td>1 : 50 000</td><td>500 m</td><td>a district, hiking</td></tr>
<tr><td>1 : 1 000 000</td><td>10 km</td><td>a whole country</td></tr></table>
<h4>3. Projections: why all flat maps are a little wrong</h4>
<p>You cannot flatten an orange peel without stretching or tearing it. A <b>map projection</b> is a method for flattening the round Earth, and each one distorts something: size, shape, distance or direction.</p>
<ul>
<li>The <b>Mercator projection</b> (1569) keeps directions correct, which helped sailors, but it makes lands near the poles look far too big. Greenland looks about as big as Africa, yet Africa is about 14 times larger.</li>
<li><b>Equal-area projections</b> (such as Gall-Peters) show true sizes but stretch shapes.</li>
<li>Compromise projections (such as Robinson or Winkel Tripel) distort a little of everything.</li>
</ul>
<h4>4. Continents, oceans and time zones</h4>
<p>Most schools count <b>7 continents</b> (Africa, Antarctica, Asia, Australia/Oceania, Europe, North America, South America) and <b>5 oceans</b> (Pacific, Atlantic, Indian, Southern, Arctic). Some countries teach 5 or 6 continents: this is a convention, not a fact of nature. Haiti is on the island of Hispaniola (Ayiti), in the Caribbean Sea, part of North America.</p>
<p>The Earth turns 360° in 24 hours, so it turns <b>15° per hour</b>. That is why the world is divided into about 24 <b>time zones</b>, measured from UTC (the time at 0°). Haiti uses UTC−5 (UTC−4 when daylight saving time is applied). When it is 12:00 UTC, it is 7:00 in Port-au-Prince (UTC−5) and 13:00 in Lagos (UTC+1).</p>
<div class="ex"><b>Source analysis: a map is an argument.</b> In 1154, the scholar al-Idrisi made a famous world map for King Roger II of Sicily. South is at the top, and Europe is small at the bottom.
<ol><li><b>Who made it?</b> A Muslim geographer working for a Christian king in Sicily, using reports from travellers and merchants.</li>
<li><b>When?</b> The 12th century, before Europeans knew about the Americas, so the Americas are missing.</li>
<li><b>Why?</b> To show the known world to a ruler interested in trade and power.</li>
<li><b>Is it reliable?</b> Very useful for what people around the Mediterranean knew in 1154, but not for exact distances. Putting north at the top is only a habit; neither choice is "correct".</li></ol></div>
<div class="try"><b>Your turn.</b> On a map with scale 1 : 200 000, Port-au-Prince and Léogâne are about 15 cm apart (in a straight line). What is the real distance?
<details><summary>Answer</summary>1 cm = 200 000 cm = 2 km. So 15 cm × 2 km = <b>30 km</b> (in a straight line; the road is longer).</details></div>
<div class="tip"><b>Common mistake:</b> mixing up the order. Say "latitude first, then longitude", and always add N/S and E/W. "18° 72°" means nothing without directions.</div>`,
      quiz: [
        ["Which line is at 0° latitude?",["The Equator","The Prime Meridian","The Tropic of Cancer","The International Date Line"],0,"Latitude is measured north and south from the Equator, which is 0°."],
        ["On a map with scale 1 : 50 000, 4 cm represents:",["200 m","20 km","50 km","2 km"],3,"1 cm = 50 000 cm = 500 m, so 4 cm = 2 000 m = 2 km."],
        ["Why does Greenland look huge on a Mercator map?",["It really is bigger than Africa","The map was drawn by people from Greenland","Mercator stretches areas more and more towards the poles","It was measured by satellite"],2,"Mercator keeps directions correct for sailors but enlarges areas far from the Equator. Africa is about 14 times bigger."],
        ["The Earth turns 15° every:",["minute","hour","day","week"],1,"360° in 24 hours = 15° per hour, which is why time zones are about 15° wide."],
        ["When it is 12:00 UTC, what time is it in a place at UTC−5, like Port-au-Prince?",["7:00","5:00","17:00","12:00"],0,"UTC−5 means five hours behind: 12 − 5 = 7:00."]
      ],
      explain: "Explain to a friend why there is no perfect flat map of the world, and why someone might choose one projection over another."
    },
    {
      id: "w2",
      t: "Our restless planet",
      s: "Plate tectonics, earthquakes, volcanoes, hurricanes and being prepared",
      goals: [
        "I can describe how tectonic plates move and what happens at their boundaries.",
        "I can explain how earthquakes, volcanoes and hurricanes form.",
        "I can describe how people and communities prepare for natural hazards."
      ],
      body: `<p>The Earth looks solid, but its surface is always moving. A <b>natural hazard</b> (earthquake, volcano, storm) becomes a <b>disaster</b> when it seriously harms people. How much harm it does depends a lot on human choices: buildings, planning, warnings and preparation.</p>
<h4>1. Inside the Earth and plate tectonics</h4>
<p>The Earth has layers: the thin <b>crust</b>, the hot <b>mantle</b>, the liquid <b>outer core</b> and the solid <b>inner core</b>. The crust and upper mantle are broken into about 15 large <b>tectonic plates</b> that move a few centimetres a year, about as fast as your fingernails grow.</p>
<table><tr><th>Boundary</th><th>Movement</th><th>Example</th></tr>
<tr><td>Divergent</td><td>plates move apart</td><td>Mid-Atlantic Ridge; East African Rift</td></tr>
<tr><td>Convergent</td><td>plates collide; one may sink (subduction)</td><td>Andes; Himalayas; Lesser Antilles volcanoes</td></tr>
<tr><td>Transform</td><td>plates slide past each other</td><td>San Andreas Fault; the faults through Haiti</td></tr></table>
<h4>2. Earthquakes</h4>
<p>At plate boundaries, rocks get stuck, stress builds, then they suddenly slip. The energy spreads as <b>seismic waves</b>. The point underground is the <b>focus</b>; the point on the surface above it is the <b>epicentre</b>. Size is measured by <b>magnitude</b>; each step of 1 releases about 32 times more energy.</p>
<p>Haiti lies on the boundary between the <b>North American</b> and <b>Caribbean</b> plates, which slide past each other. On <b>12 January 2010</b> at 16:53, a magnitude 7.0 earthquake struck near Léogâne, about 25 km from Port-au-Prince. The shaking was shallow and close to a crowded capital where many buildings were not built to resist earthquakes. Schools, homes, hospitals and the National Palace collapsed. Estimates of the number of people killed differ greatly between sources, from around 100 000 to over 300 000; behind every number are families still remembering. Haitians showed huge courage, digging out neighbours with their hands. On 14 August 2021, a magnitude 7.2 earthquake hit the southern peninsula (Nippes, Sud, Grand'Anse), killing more than 2 000 people.</p>
<h4>3. Volcanoes</h4>
<p>Most volcanoes form at convergent or divergent boundaries, or over "hot spots" (Hawaii). Around the Pacific, so many volcanoes and earthquakes occur that it is called the <b>Ring of Fire</b>. In the Caribbean, the Soufrière Hills volcano on Montserrat erupted from 1995 and destroyed the capital, Plymouth; La Soufrière on Saint Vincent erupted in April 2021. Thanks to monitoring, thousands were evacuated in time.</p>
<h4>4. Tropical cyclones (hurricanes)</h4>
<p>Hurricanes, typhoons and cyclones are the same kind of storm with different regional names. They form over warm ocean water (about 26.5 °C or more), which gives them energy. The Atlantic season runs from <b>1 June to 30 November</b>. The Saffir-Simpson scale rates them from Category 1 (winds 119 km/h or more) to Category 5 (252 km/h or more). The greatest dangers are often the <b>storm surge</b> (sea pushed onto land) and flooding from rain. Hurricane Matthew (October 2016) hit south-western Haiti as a Category 4 storm.</p>
<h4>5. Being prepared</h4>
<ul><li>Earthquake: <b>Drop, Cover, Hold on</b>. Get under a strong table, away from windows. Outside, move away from buildings and walls.</li>
<li>Build or strengthen houses with proper foundations, steel reinforcement and good concrete.</li>
<li>Hurricane: follow official warnings, know your shelter, prepare a kit (water, food, torch, radio, documents in plastic, medicines).</li>
<li>Tsunami: if the sea suddenly pulls back or a strong quake hits near the coast, go to high ground at once.</li></ul>
<div class="ex"><b>Source analysis: why do the death figures for 2010 differ?</b>
<ol><li><b>Who produced them?</b> The Haitian government, international agencies, and independent researchers using surveys.</li>
<li><b>When?</b> Some in the first weeks (chaos, many people missing), others months or a year later.</li>
<li><b>How?</b> Counting bodies buried, estimating from surveys of households, or estimating from damaged buildings: different methods give different results.</li>
<li><b>Why might numbers be affected?</b> Mass burials without records; the need to draw help and funding; political pressure; real difficulty counting.</li>
<li><b>Conclusion:</b> a careful historian says "estimates range from ... to ..." and names the sources, instead of choosing one number as certain.</li></ol></div>
<div class="try"><b>Your turn.</b> Two earthquakes have magnitudes 6.0 and 7.0. A classmate says "The second is a little bit stronger." Is that right?
<details><summary>Answer</summary>No. Each step of 1 in magnitude means about 32 times more energy released. A 7.0 earthquake releases about 32 times more energy than a 6.0. Damage also depends on depth, distance from people and the quality of buildings.</details></div>
<div class="tip"><b>Remember:</b> "Earthquakes don't kill people; collapsing buildings do." Good construction and preparation save the most lives.</div>`,
      quiz: [
        ["What kind of plate boundary runs through Haiti?",["Divergent (plates moving apart)","Transform (plates sliding past each other)","Hot spot","There is no boundary near Haiti"],1,"The Caribbean and North American plates slide past each other along faults through Haiti, a mainly transform boundary."],
        ["The point on the Earth's surface directly above where an earthquake starts is the:",["epicentre","magma chamber","focus","fault line"],0,"The focus is underground; the epicentre is the surface point directly above it."],
        ["Hurricanes get their energy mainly from:",["cold polar winds","earthquakes under the sea","volcanic ash","warm ocean water"],3,"Warm ocean water (about 26.5 °C or more) evaporates and releases heat that powers the storm."],
        ["During an earthquake inside a building, the best action is to:",["run down the stairs at once","stand next to a window","drop, cover under a strong table and hold on","use the elevator to get out"],2,"Drop, Cover, Hold on protects you from falling objects; running during shaking causes many injuries."],
        ["Why do sources give different death tolls for the 2010 earthquake?",["Because only one source is honest","Because of different methods, dates and purposes of counting","Because the earthquake happened twice","Because nobody tried to count"],1,"Figures were produced at different times by different groups using different methods, so historians give a range and cite sources."]
      ],
      explain: "Explain why the same size of earthquake can cause a disaster in one place and much less damage in another."
    },
    {
      id: "w3",
      t: "Weather, climate and climate change",
      s: "Climate zones, the greenhouse effect, effects and adaptation, small island states",
      goals: [
        "I can explain the difference between weather and climate and name the main climate zones.",
        "I can explain the causes and effects of climate change using evidence.",
        "I can compare adaptation and mitigation, with examples from small island states."
      ],
      body: `<p><b>Weather</b> is the state of the atmosphere at one time and place: "It is raining in Jacmel today." <b>Climate</b> is the average pattern over a long period, usually 30 years: "Jacmel is warm all year with a rainy season." Weather is your mood today; climate is your personality.</p>
<h4>1. What controls climate?</h4>
<ul><li><b>Latitude:</b> near the Equator the Sun's rays are more direct, so it is hotter.</li>
<li><b>Altitude:</b> temperature drops roughly 6 °C for every 1 000 m you climb. That is why Kenscoff is cooler than Port-au-Prince.</li>
<li><b>Distance from the sea:</b> the ocean keeps coastal places milder.</li>
<li><b>Winds and ocean currents:</b> the trade winds bring rain to the north-east sides of Caribbean islands; mountains leave a dry "rain shadow" on the other side.</li></ul>
<table><tr><th>Climate zone</th><th>Features</th><th>Examples</th></tr>
<tr><td>Tropical</td><td>hot all year, wet or wet-and-dry seasons</td><td>Haiti, Amazon, Congo Basin, Indonesia</td></tr>
<tr><td>Dry (arid)</td><td>very little rain</td><td>Sahara, Atacama, Arabian Desert</td></tr>
<tr><td>Temperate</td><td>mild, four seasons</td><td>France, southern Chile, eastern China</td></tr>
<tr><td>Continental</td><td>hot summers, very cold winters</td><td>Canada, Russia</td></tr>
<tr><td>Polar</td><td>cold all year</td><td>Antarctica, Greenland</td></tr></table>
<h4>2. The greenhouse effect and climate change</h4>
<p>Gases such as carbon dioxide (CO<sub>2</sub>) and methane trap some of the heat leaving the Earth, like a blanket. This natural <b>greenhouse effect</b> keeps the planet liveable. Since the Industrial Revolution, humans have added much more of these gases, mainly by burning coal, oil and gas, and by cutting down forests. CO<sub>2</sub> in the air has risen from about 280 parts per million (ppm) before 1800 to over 420 ppm today. The planet has warmed by roughly 1.1 to 1.3 °C since the late 1800s. Scientists' reports (IPCC) state that human activity is the main cause.</p>
<h4>3. Effects</h4>
<ul><li>Sea levels rise (water expands as it warms, and ice on land melts).</li>
<li>More intense heatwaves, heavy rain and droughts; stronger hurricanes on average.</li>
<li>Coral reefs bleach; fisheries and farming are affected.</li></ul>
<p><b>Small island developing states</b> (such as Haiti, Jamaica, the Bahamas, Fiji, Tuvalu, the Maldives) produce a very small share of emissions but face some of the biggest risks. Together in the Alliance of Small Island States, they pushed for the 1.5 °C goal written into the <b>Paris Agreement (2015)</b>, which aims to keep warming well below 2 °C.</p>
<h4>4. Responding: mitigation and adaptation</h4>
<table><tr><th>Mitigation (reduce the cause)</th><th>Adaptation (live with the effects)</th></tr>
<tr><td>solar and wind power, efficient cookstoves</td><td>planting and protecting mangroves against storm surges</td></tr>
<tr><td>planting trees, protecting forests</td><td>drought-resistant crops, collecting rainwater</td></tr>
<tr><td>public transport</td><td>early-warning systems, stronger buildings</td></tr></table>
<div class="ex"><b>Source analysis: the "Keeling Curve".</b> Since 1958, CO<sub>2</sub> has been measured on the Mauna Loa volcano in Hawaii, a project started by scientist Charles David Keeling. The graph rises every year, with a small zigzag each season.
<ol><li><b>Who?</b> Scientists at research institutions, measuring with instruments.</li>
<li><b>Where and why there?</b> Far from cities and factories, so local pollution does not distort the result.</li>
<li><b>Reliable?</b> Yes, very: the same method for over 60 years, checked against other stations around the world.</li>
<li><b>Limit:</b> it shows CO<sub>2</sub> levels, not temperature. To link the two you need other sources.</li></ol>
Compare: you may read that "Haiti has only 2% forest left". Studies give very different figures for Haiti's tree cover, depending on whether they count only old natural forest or all trees, including fruit trees and farmland. Always ask: <b>what exactly was measured, and how?</b></div>
<div class="try"><b>Your turn.</b> Decide if each action is mitigation or adaptation: (a) raising a house on pillars in a flood area; (b) a school installing solar panels; (c) restoring mangroves on the coast.
<details><summary>Answer</summary>(a) adaptation; (b) mitigation; (c) both: mangroves protect the coast from waves (adaptation) and store carbon (mitigation).</details></div>
<div class="tip"><b>Watch out:</b> one cold day does not disprove climate change, and one hot day does not prove it. Climate is about long-term averages.</div>`,
      quiz: [
        ["Which sentence describes climate, not weather?",["It is cloudy this morning.","There is a storm tonight.","Cap-Haïtien is warm all year, with a rainy season.","It rained 20 mm yesterday."],2,"Climate describes the average pattern over many years."],
        ["Why is Kenscoff cooler than Port-au-Prince?",["It is further from the Equator","It is at a higher altitude","It has more cars","It is in a different time zone"],1,"Temperature falls about 6 °C for each 1 000 m of altitude."],
        ["The main human cause of recent climate change is:",["burning fossil fuels and cutting forests","volcanoes","the Moon getting closer","earthquakes"],0,"Burning coal, oil and gas and deforestation add greenhouse gases that trap heat."],
        ["Planting mangroves to reduce storm-surge damage is mainly an example of:",["a hot spot","deforestation","the greenhouse effect","adaptation"],3,"It helps people live with the effects of climate change; mangroves also store carbon."],
        ["Why is the Mauna Loa CO2 record considered reliable?",["It is located in a big city","It was written by a politician","It uses the same careful method since 1958 and is checked against other stations","It measures temperature directly"],2,"Long, consistent measurements far from pollution, checked by other stations, make it strong evidence."]
      ],
      explain: "Explain why small island states like Haiti are at high risk from climate change even though they produce very little of the emissions."
    },
    {
      id: "w4",
      t: "Early civilisations",
      s: "Mesopotamia, Egypt, the Indus Valley, China and the Americas (Maya, Inca, Taíno)",
      goals: [
        "I can identify the common features of early civilisations and why many began near rivers.",
        "I can compare civilisations in Asia, Africa and the Americas.",
        "I can explain how historians and archaeologists know about peoples who left few written records."
      ],
      body: `<p>About 10 000 years ago, people in several parts of the world began farming. Farming produced <b>surpluses</b> (extra food), so not everyone had to farm. Some people became priests, soldiers, traders, scribes or craftspeople. Villages grew into cities. Historians call this a <b>civilisation</b> when we find: cities, a government, specialised jobs, social classes, organised religion, and often writing and monumental buildings.</p>
<h4>1. River valley civilisations</h4>
<table><tr><th>Civilisation</th><th>Where / when (approx.)</th><th>Remembered for</th></tr>
<tr><td>Mesopotamia (Sumer, Babylon)</td><td>Tigris and Euphrates rivers (today Iraq), from c. 3500 BCE</td><td>cuneiform writing (c. 3200 BCE), the wheel, the laws of Hammurabi (c. 1754 BCE)</td></tr>
<tr><td>Ancient Egypt</td><td>Nile River, united c. 3100 BCE</td><td>hieroglyphs, pharaohs, Great Pyramid of Giza (c. 2560 BCE)</td></tr>
<tr><td>Indus Valley (Harappan)</td><td>Indus River (today Pakistan and north-west India), c. 2600-1900 BCE</td><td>planned cities like Mohenjo-daro with drains and baths; script not yet deciphered</td></tr>
<tr><td>Ancient China (Shang)</td><td>Yellow River (Huang He), c. 1600-1046 BCE</td><td>bronze work, oracle bones with the earliest Chinese writing</td></tr></table>
<p>Rivers gave water for crops, fertile soil from floods, fish, and a route for trade. But floods could also destroy, so people built canals and dykes, which needed organisation and leaders.</p>
<h4>2. The Americas</h4>
<p>Civilisations in the Americas developed on their own, without contact with Asia or Europe.</p>
<ul><li><b>Caral (Norte Chico, Peru)</b>, from about 3000 BCE: one of the oldest cities in the world, with pyramids.</li>
<li><b>The Maya</b> (Mexico and Central America), Classic period c. 250-900 CE: city-states like Tikal and Palenque, a full writing system, very precise calendars and a symbol for zero. Millions of Maya people still live in the region today.</li>
<li><b>The Inca</b> (Andes, 15th-16th century CE): capital Cusco, about 40 000 km of roads, terraces for farming, and the <b>quipu</b>, knotted cords for recording numbers.</li>
<li><b>The Taíno</b> (Greater Antilles, including Ayiti, about 1200-1500 CE): Ayiti was divided into five chiefdoms (caciquats) led by caciques, such as Xaragua, where Anacaona was a respected leader. They grew cassava, maize and sweet potatoes in mounds called <b>conucos</b>, built canoes, played a ball game (batey) and honoured spirits represented by <b>zemis</b>. The name "Ayiti" and words like hammock (hamaca), canoe and hurricane (huracán) come from Taíno languages.</li></ul>
<div class="ex"><b>Source analysis: how do we know about the Taíno?</b> The Taíno did not leave long written texts, so we use two kinds of evidence.
<ol><li><b>Written sources by Spaniards</b>, such as Bartolomé de las Casas (1500s). <i>Who?</i> A Spanish priest who first owned land worked by Taíno people, then became a strong critic of their mistreatment. <i>Why?</i> To persuade the Spanish king to protect Indigenous peoples. <i>Reliable?</i> He was an eyewitness to some events, but he may have exaggerated numbers to make his case, and he saw Taíno life through European and Christian eyes.</li>
<li><b>Archaeology</b>: pottery, zemis, tools, remains of houses and ball courts. These were not made to persuade anyone, but they need interpretation.</li>
<li>Also: DNA studies show that many people in the Caribbean today have some Taíno ancestry, and Taíno words and foods (like cassava bread, kasav) survive.</li></ol>
<b>Best practice:</b> combine several types of sources and compare them.</div>
<div class="try"><b>Your turn.</b> Give two reasons why so many early civilisations grew up near rivers, and one danger of living there.
<details><summary>Answer</summary>Reasons: water for drinking and crops; fertile soil left by floods; fish; transport and trade by boat. Danger: destructive floods (or diseases near water).</details></div>
<div class="tip"><b>Dates:</b> BCE ("Before the Common Era") counts backwards: 3000 BCE is earlier than 1000 BCE. CE dates count forwards like normal years.</div>`,
      quiz: [
        ["Why did farming make cities possible?",["It replaced the need for water","It ended all wars","It made people move constantly","It created food surpluses, so some people could do other jobs"],3,"Extra food allowed specialised jobs such as priests, scribes and traders."],
        ["Which civilisation developed along the Nile?",["Mesopotamia","The Inca","Ancient Egypt","The Shang"],2,"Egyptian civilisation depended on the Nile's floods and water."],
        ["What is special about the Indus Valley script?",["It was the first alphabet","It has not yet been deciphered","It was carved only on pyramids","It was invented by the Maya"],1,"Scholars still cannot read the Indus script, so we rely mostly on archaeology."],
        ["The Inca recorded numbers using:",["quipu (knotted cords)","clay tablets","oracle bones","hieroglyphs on papyrus"],0,"Quipu were knotted cords used for accounts and records."],
        ["Bartolomé de las Casas is a useful but limited source on the Taíno because:",["he was Taíno himself","he lived in the 20th century","he never visited the Caribbean","he witnessed events but wrote to persuade and may have exaggerated"],3,"He was an eyewitness with a clear purpose, so historians check his claims against other evidence."]
      ],
      explain: "Explain how historians can learn about a people, like the Taíno, who did not leave long written records."
    },
    {
      id: "w5",
      t: "Classical empires and trade",
      s: "Greece, Rome, Han China, Mali, the Silk Roads and the spread of ideas",
      goals: [
        "I can describe key features of Greece, Rome, Han China and the Mali Empire.",
        "I can explain how trade routes connected Africa, Asia and Europe.",
        "I can explain how ideas, inventions and religions spread along trade routes."
      ],
      body: `<p>Between about 500 BCE and 1500 CE, large states and empires grew across Afro-Eurasia. They were linked by trade routes that carried not only goods but also <b>ideas, technologies, religions and diseases</b>.</p>
<h4>1. Four powers</h4>
<table><tr><th>Power</th><th>Dates (approx.)</th><th>Key features</th></tr>
<tr><td>Ancient Greece (city-states like Athens and Sparta)</td><td>c. 800-146 BCE</td><td>Athens developed an early <b>democracy</b> in the 5th century BCE, but only free adult male citizens could vote; women and enslaved people could not. Philosophy, theatre, mathematics.</td></tr>
<tr><td>Rome</td><td>Republic from 509 BCE; Empire from 27 BCE; western empire ended 476 CE</td><td>Laws, roads, aqueducts, Latin language. The eastern (Byzantine) empire lasted until 1453.</td></tr>
<tr><td>Han China</td><td>206 BCE-220 CE</td><td>Exams and educated officials; paper (improved around 105 CE); silk; opened routes west.</td></tr>
<tr><td>Mali Empire (West Africa)</td><td>c. 1235-1600 CE</td><td>Founded by Sundiata Keita; rich from gold and trade; Timbuktu a centre of learning.</td></tr></table>
<h4>2. Mansa Musa and the trans-Saharan trade</h4>
<p>Mali controlled gold fields and trade across the Sahara, where camel caravans exchanged West African <b>gold</b> for <b>salt</b> from the desert, plus cloth, copper and books. <b>Mansa Musa</b> (ruled c. 1312-1337) made the pilgrimage to Mecca in 1324. He travelled with thousands of people and so much gold that, according to the Egyptian writer al-Umari, the price of gold in Cairo fell for years. He brought back scholars and architects; mosques and libraries in Timbuktu became famous.</p>
<h4>3. The Silk Roads and the Indian Ocean</h4>
<p>The <b>Silk Roads</b> were a network of land routes linking China, Central Asia, Persia, India, Arabia and the Mediterranean. Few traders went the whole way; goods passed from hand to hand. Sea routes across the <b>Indian Ocean</b> used the seasonal <b>monsoon winds</b> to link East Africa (Kilwa, Mombasa), Arabia, India and South-East Asia.</p>
<table><tr><th>Travelled east → west</th><th>Travelled west → east</th></tr>
<tr><td>silk, paper, porcelain, tea, gunpowder (later)</td><td>horses, glass, gold and silver, wool</td></tr></table>
<h4>4. How ideas and religions spread</h4>
<ul><li><b>Buddhism</b> began in India (around the 5th century BCE) and spread along the Silk Roads to China, Korea and Japan, carried by monks and merchants.</li>
<li><b>Christianity</b> began in the 1st century CE in the eastern Roman Empire and spread through its cities and roads; it became the official religion of the empire in 380 CE. It also reached Ethiopia (Aksum) in the 4th century.</li>
<li><b>Islam</b> began in Arabia in the 7th century CE. It spread through conquest in some regions and, in West Africa and South-East Asia, mainly through traders and scholars.</li>
<li>Ideas such as the Indian number system (including zero), which reached Europe through Arab scholars, travelled the same way. Diseases too: the Black Death spread along trade routes in the 1340s.</li></ul>
<div class="ex"><b>Source analysis: the Catalan Atlas (1375).</b> This map, made on the island of Majorca (Spain), shows a crowned African king holding a large gold nugget. The label names him as the ruler of Mali.
<ol><li><b>Who made it?</b> A mapmaker workshop in Majorca, probably the Jewish cartographer Abraham Cresques, for a European king.</li>
<li><b>When?</b> About 50 years after Mansa Musa's pilgrimage.</li>
<li><b>Why?</b> To show the known world and its riches to a powerful patron.</li>
<li><b>What does it tell us?</b> That Mali's wealth was famous in Europe. The mapmaker never visited Mali, so details came from merchants' stories.</li>
<li><b>Reliability:</b> good evidence of Mali's reputation; weaker evidence of what Mali actually looked like. Compare with Arab sources such as al-Umari and Ibn Battuta, who visited Mali in 1352-1353.</li></ol></div>
<div class="try"><b>Your turn.</b> A Han Chinese silk scarf is found in a Roman grave. No Chinese merchant ever went to Rome. How could it have got there?
<details><summary>Answer</summary>Along the Silk Roads, passed from trader to trader: from China to Central Asian merchants, then Persian and other traders, then to Mediterranean ports and Rome. Each sold it on for a profit.</details></div>
<div class="tip"><b>Be balanced:</b> when describing religions, say what believers believe ("Buddhists follow the teachings of the Buddha") and how the religion spread, without judging which is true.</div>`,
      quiz: [
        ["Who could vote in the democracy of ancient Athens?",["Free adult male citizens only","Everyone who lived in Athens","Women and enslaved people only","Only the king"],0,"Athenian democracy excluded women, enslaved people and foreigners."],
        ["The trans-Saharan trade mainly exchanged:",["silk for tea","coffee for sugar","horses for rice","gold for salt"],3,"Caravans carried West African gold north and Saharan salt south."],
        ["Why is Mansa Musa's 1324 pilgrimage famous?",["He conquered Egypt","He discovered America","He gave away so much gold that its value in Cairo fell","He founded Rome"],2,"Writers such as al-Umari reported that his spending lowered the value of gold in Cairo."],
        ["Indian Ocean sailors timed their voyages using:",["hurricanes","the monsoon winds","the Silk Roads","the Prime Meridian"],1,"Monsoon winds blow in one direction for half the year and reverse for the other half."],
        ["How did Islam mainly reach West Africa?",["Through merchants and scholars crossing the Sahara","Through the Silk Roads in China","Through Spanish explorers","Through the Inca"],0,"Muslim traders and scholars brought the religion along trans-Saharan routes."]
      ],
      explain: "Explain, with one example, how a trade route could spread something other than goods."
    },
    {
      id: "w6",
      t: "Encounters: exploration, exchange and enslavement",
      s: "The age of exploration, the Columbian Exchange, the Transatlantic slave trade and resistance",
      goals: [
        "I can explain why European states sent out voyages and what happened when they reached the Americas.",
        "I can describe the Columbian Exchange and its effects on different peoples.",
        "I can describe the Transatlantic slave trade and the many ways enslaved Africans resisted."
      ],
      body: `<p>In the 1400s, several powers explored the oceans. Between 1405 and 1433, Chinese fleets led by <b>Zheng He</b> sailed as far as East Africa. Portugal and Spain wanted direct sea routes to the spices and gold of Asia and Africa, without paying Middle Eastern and Italian middlemen. New ship designs, the compass and better maps made long voyages possible.</p>
<h4>Timeline</h4>
<table><tr><th>Date</th><th>Event</th></tr>
<tr><td>1492</td><td>Christopher Columbus, sailing for Spain, reaches the Bahamas (October), then Cuba and Ayiti (December), which he names Hispaniola.</td></tr>
<tr><td>1494</td><td>Treaty of Tordesillas: Spain and Portugal divide newly "found" lands between themselves, without asking the people living there.</td></tr>
<tr><td>1498</td><td>Vasco da Gama (Portugal) reaches India by sailing around Africa.</td></tr>
<tr><td>1519-1522</td><td>The expedition started by Magellan sails around the world.</td></tr>
<tr><td>1519-1533</td><td>Spanish conquest of the Aztec (Mexica) and Inca empires.</td></tr></table>
<h4>What happened to the Taíno?</h4>
<p>Within a few decades, the Taíno population of Ayiti collapsed. Causes included diseases such as smallpox, to which they had no immunity, forced labour in gold mines and fields (the <b>encomienda</b> system), violence and hunger. In 1503, Anacaona was captured and later executed by the Spanish. Some Taíno resisted: the cacique <b>Enriquillo</b> led a rebellion in the mountains of Bahoruco from 1519 to 1533 and won a peace agreement.</p>
<h4>The Columbian Exchange</h4>
<p>Contact created a huge exchange of plants, animals, people and diseases between the hemispheres.</p>
<table><tr><th>From the Americas to the world</th><th>From Africa, Europe and Asia to the Americas</th></tr>
<tr><td>maize, potatoes, cassava, tomatoes, cacao, peppers, peanuts</td><td>horses, cattle, pigs, wheat, rice, sugar cane, coffee, bananas</td></tr>
<tr><td>(some diseases)</td><td>smallpox, measles, influenza, malaria, yellow fever</td></tr></table>
<p>Cassava and maize became major foods in Africa; potatoes helped Europe's population grow. But sugar cane in the Caribbean was grown on <b>plantations</b> that demanded enormous labour.</p>
<h4>The Transatlantic slave trade</h4>
<p>From the 1500s to the 1800s, about <b>12.5 million</b> Africans were forced onto ships for the Americas; around 10.7 million survived the crossing (the "Middle Passage"), according to the SlaveVoyages database. Ships often followed a "triangular trade": European goods to West and Central Africa, captives to the Americas, and sugar, coffee, cotton and tobacco back to Europe. In Saint-Domingue (French from 1697), the richest colony in the Caribbean in the 1700s, enslaved Africans greatly outnumbered the free population.</p>
<h4>Resistance</h4>
<ul><li>Revolts on ships and plantations; slowing work; breaking tools.</li>
<li>Keeping languages, religions, music and memory alive: this culture shaped Kreyòl, vodou, and Caribbean music.</li>
<li><b>Marronnage</b>: escaping to form free communities, like Palmares in Brazil (destroyed in 1694-1695; leader Zumbi), the Maroons of Jamaica led by Queen Nanny, and maroons in the mountains of Saint-Domingue.</li></ul>
<div class="ex"><b>Source analysis: the "Brookes" ship diagram (1788).</b> This famous drawing shows hundreds of captives packed tightly into a British slave ship.
<ol><li><b>Who made it?</b> British campaigners against the slave trade (abolitionists).</li>
<li><b>Why?</b> To shock the public and persuade Parliament to end the trade.</li>
<li><b>Reliable?</b> It was based on official measurements of a real ship, but it shows a neat, calm scene, so it may actually <i>understate</i> the suffering. Its purpose was persuasion, yet that does not make it false.</li>
<li><b>Compare with:</b> the 1789 autobiography of Olaudah Equiano, a formerly enslaved man who became an abolitionist. Historians debate some details of his early life, which shows why we compare sources.</li></ol></div>
<div class="try"><b>Your turn.</b> Sort into "benefit for someone" or "harm for someone": (a) potatoes reach Europe; (b) smallpox reaches the Caribbean; (c) sugar plantations in Saint-Domingue. Then say <i>who</i> benefited or was harmed.
<details><summary>Answer</summary>(a) benefit: Europeans gained a cheap, nourishing food. (b) harm: Indigenous peoples died in very large numbers. (c) both: planters and merchants in France grew rich; enslaved Africans suffered forced labour and violence. Asking "for whom?" is key in history.</details></div>
<div class="tip"><b>Words matter:</b> historians often say "enslaved people" rather than "slaves", to remember that slavery was something done to human beings, not who they were.</div>`,
      quiz: [
        ["Which explorer led Chinese fleets to East Africa in the early 1400s?",["Vasco da Gama","Zheng He","Magellan","Ibn Battuta"],1,"Zheng He led seven great voyages between 1405 and 1433."],
        ["What was the main cause of the collapse of the Taíno population?",["Diseases, forced labour and violence after 1492","A volcano","They all moved to Africa","A long drought before 1492"],0,"Epidemics, the encomienda system and violence devastated the Taíno."],
        ["Which crop went FROM the Americas to the rest of the world?",["sugar cane","coffee","wheat","cassava"],3,"Cassava (manioc) is native to South America; sugar cane, coffee and wheat came from the Old World."],
        ["About how many Africans were forced onto ships in the Transatlantic slave trade?",["about 125 000","about 1.2 million","about 12.5 million","about 125 million"],2,"Ship records compiled in the SlaveVoyages database give about 12.5 million embarked."],
        ["Why did abolitionists publish the Brookes ship diagram?",["To advertise ships for sale","To persuade the public and Parliament to end the slave trade","To train sailors","To celebrate the trade"],1,"Its purpose was persuasion; it was based on real measurements of a ship."]
      ],
      explain: "Explain how the Columbian Exchange could be good for one group of people and terrible for another."
    },
    {
      id: "w7",
      t: "The age of revolutions",
      s: "American, French, Haitian (1791-1804) and Latin American revolutions",
      goals: [
        "I can explain the causes and results of the American and French revolutions.",
        "I can tell the story of the Haitian Revolution and explain why it was unique.",
        "I can explain how Haiti helped Latin American independence."
      ],
      body: `<p>Between 1775 and 1825, revolutions spread around the Atlantic. They were linked by ideas (liberty, equality, the rights of people) and by events. But each revolution asked a different question: <b>liberty for whom?</b></p>
<h4>1. The American Revolution (1775-1783)</h4>
<p>Thirteen British colonies in North America objected to taxes decided without their representation. The <b>Declaration of Independence</b> (4 July 1776) said that "all men are created equal", yet slavery continued in the new United States. France helped the rebels. Around 500 to 800 free men of colour from Saint-Domingue, the <b>Chasseurs-Volontaires</b>, fought at the Siege of Savannah (1779); some, like Henri Christophe according to tradition, later became leaders in Haiti. Independence was recognised in 1783.</p>
<h4>2. The French Revolution (from 1789)</h4>
<p>France was in debt, partly from helping the Americans, and its people were divided into unequal "estates". On 14 July 1789 crowds stormed the Bastille. In August 1789 the <b>Declaration of the Rights of Man and of the Citizen</b> proclaimed that men are born free and equal in rights. The king was executed in 1793. In 1794 the National Convention abolished slavery in the colonies. In 1802, under Napoleon Bonaparte, France restored slavery in some colonies (such as Guadeloupe) and sent an army to retake Saint-Domingue.</p>
<h4>3. The Haitian Revolution (1791-1804)</h4>
<table><tr><th>Date</th><th>Event</th></tr>
<tr><td>August 1791</td><td>Bois Caïman ceremony; days later (22-23 August) a massive uprising of enslaved people begins in the North.</td></tr>
<tr><td>1793</td><td>French commissioner Sonthonax declares the end of slavery in the North; it is later extended to the whole colony.</td></tr>
<tr><td>1794-1801</td><td>Toussaint Louverture becomes the leading general and governor; his 1801 constitution names him governor for life.</td></tr>
<tr><td>1802</td><td>Napoleon sends General Leclerc's army; Toussaint is captured and sent to France, where he dies at Fort de Joux in April 1803.</td></tr>
<tr><td>18 November 1803</td><td>Battle of Vertières: the Indigenous Army led by Jean-Jacques Dessalines defeats the French.</td></tr>
<tr><td>1 January 1804</td><td>At Gonaïves, Dessalines proclaims the independence of <b>Haiti</b>, the name of the island in the Taíno language.</td></tr></table>
<p>Why is it unique? It was the <b>only successful revolution of enslaved people</b> that created an independent state. Haiti became the first country in the Americas to abolish slavery permanently and the second independent country in the Americas. Many powers refused to recognise it. In 1825, France demanded an "indemnity" of 150 million francs (later reduced to 90 million) under threat of war; paying it, with loans, weighed on Haiti's economy for generations. Dessalines became Emperor in 1804 and was assassinated on 17 October 1806.</p>
<h4>4. Latin American independence and Haiti's help</h4>
<p>In 1815, Simón Bolívar, defeated and in exile, came to Haiti. President <b>Alexandre Pétion</b> gave him weapons, ships, money and volunteers, and asked in return that Bolívar free the enslaved people in the lands he liberated. Bolívar's expeditions sailed from Les Cayes and Jacmel in 1816. He later freed many enslaved people, though slavery was fully abolished in those countries only later. Independence followed across the region: Gran Colombia (1819-1821), Mexico (1821, after Hidalgo's 1810 call), Peru (1821-1824), Brazil (1822).</p>
<div class="ex"><b>Source analysis: Haiti's Act of Independence (1 January 1804).</b>
<ol><li><b>Who?</b> Written by Louis Boisrond-Tonnerre, Dessalines's secretary, and signed by the generals.</li>
<li><b>When and where?</b> At Gonaïves, right after the victory, while a French return was still feared.</li>
<li><b>Why?</b> To declare independence to the people and the world, and to promise never to accept French rule again.</li>
<li><b>Tone:</b> very angry towards France. Ask: does that make it unreliable? It is a reliable source for the leaders' feelings and aims in 1804; for exact military events, compare with other sources (soldiers' letters, French reports).</li>
<li><b>Compare:</b> French officers' letters of 1802-1803 describe the same war from the other side. Neither side is neutral.</li></ol></div>
<div class="try"><b>Your turn.</b> The US Declaration (1776) and the French Declaration (1789) both spoke of liberty and equality. Using one fact from this lesson, explain why the Haitian Revolution went further.
<details><summary>Answer</summary>The USA kept slavery after 1776, and France restored it in some colonies in 1802. Haiti ended slavery permanently and built a state led by formerly enslaved people, applying "liberty and equality" to everyone.</details></div>
<div class="tip"><b>Cause and consequence:</b> in an essay, link events with words like "because", "as a result", "this led to". Revolutions influenced each other; they did not happen in isolation.</div>`,
      quiz: [
        ["Why did the Declaration of Independence of 1776 not bring liberty to all?",["It was never signed","It applied only to France","Slavery continued in the United States","It was written in Haiti"],2,"Despite saying 'all men are created equal', the new nation kept slavery."],
        ["Who sent the Leclerc expedition to Saint-Domingue in 1802?",["Simón Bolívar","Napoleon Bonaparte","George Washington","Alexandre Pétion"],1,"Napoleon wanted to retake control of the colony."],
        ["What happened at Vertières on 18 November 1803?",["The Indigenous Army defeated the French","Toussaint wrote a constitution","Bolívar arrived in Haiti","France recognised Haiti"],0,"This decisive victory led to independence on 1 January 1804."],
        ["What did Pétion ask of Bolívar in return for his help?",["Gold","Nothing at all","To make Haiti part of Gran Colombia","To free the enslaved people in the lands he liberated"],3,"Pétion's condition was the freedom of the enslaved."],
        ["Why is the Haitian Revolution unique in world history?",["It was the first revolution ever","It happened without any battles","It was the only successful revolt of enslaved people that created an independent state","It was led by France"],2,"Formerly enslaved people defeated a colonial power and founded a nation."]
      ],
      explain: "Explain why historians say the Haitian Revolution asked the most radical question of the age: liberty for whom?"
    },
    {
      id: "w8",
      t: "Industrial Revolution and imperialism",
      s: "Factories, steam and railways; the Scramble for Africa and its effects",
      goals: [
        "I can explain what changed during the Industrial Revolution and where its raw materials came from.",
        "I can explain the causes and decisions of the Scramble for Africa, including the Berlin Conference.",
        "I can describe effects of colonial rule and how colonised peoples resisted."
      ],
      body: `<h4>1. The Industrial Revolution</h4>
<p>From about 1760, production in Britain began to move from homes and small workshops to <b>factories</b> with machines. Key changes:</p>
<ul><li>Spinning and weaving machines produced cloth fast.</li>
<li>James Watt's improved <b>steam engine</b> (patented 1769) powered factories, then trains and ships.</li>
<li><b>Railways</b>: the Liverpool-Manchester line opened in 1830. Travel and trade became much faster.</li>
<li>People moved from the countryside to fast-growing cities. Many workers, including children, worked long hours in dangerous conditions; trade unions and laws slowly improved this.</li></ul>
<p>Industry spread to Belgium, France, Germany, the USA and Japan (after 1868). It needed <b>raw materials</b> and <b>markets</b>: for example, Britain's cotton mills depended on cotton grown by enslaved people in the southern United States until 1865.</p>
<h4>2. Imperialism</h4>
<p><b>Imperialism</b> means a powerful country taking control of other lands and peoples. In the 1800s, industrial powers wanted raw materials (rubber, cotton, palm oil, minerals), new markets, strategic ports and national prestige. Many Europeans also claimed they were "civilising" others: a racist idea used to justify conquest. New weapons such as the machine gun, and quinine against malaria, made conquest easier.</p>
<table><tr><th>Date</th><th>Event</th></tr>
<tr><td>1839-1842</td><td>First Opium War: Britain forces China to open ports and hand over Hong Kong.</td></tr>
<tr><td>1858</td><td>India placed under direct British Crown rule.</td></tr>
<tr><td>Nov 1884-Feb 1885</td><td><b>Berlin Conference</b>: 14 states (European powers, the USA and the Ottoman Empire) set rules for claiming Africa. No African was invited.</td></tr>
<tr><td>1896</td><td>Battle of Adwa: Ethiopia under Menelik II defeats Italy.</td></tr>
<tr><td>1904-1908</td><td>German forces kill tens of thousands of Herero and Nama people in today's Namibia (recognised by Germany as genocide).</td></tr>
<tr><td>1914</td><td>About 90% of Africa is under European control; only Ethiopia and Liberia remain independent.</td></tr></table>
<h4>3. Effects on colonised peoples</h4>
<ul><li><b>Borders</b> drawn in Europe cut across peoples and kingdoms, joined rivals, and still shape many African states.</li>
<li><b>Economies</b> were reorganised to export raw materials (cash crops, minerals), often with forced labour and taxes that pushed people into wage work.</li>
<li>In the <b>Congo Free State</b>, ruled personally by King Leopold II of Belgium (1885-1908), forced rubber collection led to brutal punishments and the deaths of very many people.</li>
<li>Some built schools, railways and hospitals, but mainly to serve the colonial economy and a small number of people.</li>
<li><b>Resistance</b> was constant: Samori Touré in West Africa, the Maji Maji rising in German East Africa (1905-1907), Yaa Asantewaa in Ghana (1900), and Ethiopia's victory at Adwa.</li></ul>
<p><b>Haiti and the Caribbean:</b> the United States occupied Haiti from 1915 to 1934. Haitian Cacos fighters led by Charlemagne Péralte resisted; Péralte was killed in 1919.</p>
<div class="ex"><b>Source analysis: photographs from the Congo (about 1904).</b> Missionary Alice Seeley Harris photographed Congolese people harmed under the rubber system.
<ol><li><b>Who?</b> A British missionary working with the Congo Reform Association.</li>
<li><b>Why?</b> To expose abuses and campaign for change in Europe and America.</li>
<li><b>Reliable?</b> Photographs show real people and events, but the photographer chose what to show. They were used as campaign evidence, alongside testimonies collected from Congolese people and an official enquiry (1904-1905).</li>
<li><b>Missing voices:</b> what would Congolese people themselves have chosen to record? Historians also use oral histories to hear them.</li></ol></div>
<div class="try"><b>Your turn.</b> Give one economic reason and one non-economic reason for the Scramble for Africa.
<details><summary>Answer</summary>Economic: raw materials (rubber, minerals, palm oil) or new markets for factory goods. Non-economic: national prestige/rivalry between European powers, strategic ports, or racist "civilising" claims.</details></div>
<div class="tip"><b>Look at the map:</b> straight lines on a map of Africa are often colonial borders drawn with rulers in Europe, not natural or local boundaries.</div>`,
      quiz: [
        ["Where did the Industrial Revolution begin, around 1760?",["China","Brazil","Haiti","Britain"],3,"Factories, machines and steam power first developed on a large scale in Britain."],
        ["Who was invited to represent Africans at the Berlin Conference (1884-1885)?",["The king of Ethiopia","Leaders from every African kingdom","No African representative","The Mali Empire"],2,"European powers, the USA and the Ottoman Empire divided Africa without Africans."],
        ["Which African state defeated an invading European army at Adwa in 1896?",["Congo","Ethiopia","Egypt","Ghana"],1,"Menelik II's forces defeated Italy, keeping Ethiopia independent."],
        ["What was a common economic effect of colonial rule?",["Economies focused on exporting raw materials","All colonies became industrial powers","Taxes were abolished","Trade with Europe stopped"],0,"Colonies were organised to supply raw materials to industrial countries."],
        ["Who led Haitian Cacos resistance during the US occupation?",["Toussaint Louverture","Menelik II","Simón Bolívar","Charlemagne Péralte"],3,"Péralte led armed resistance until he was killed in 1919."]
      ],
      explain: "Explain how the Industrial Revolution in Europe was connected to the colonisation of Africa."
    },
    {
      id: "w9",
      t: "The 20th century",
      s: "Two World Wars, the United Nations, human rights, decolonisation and the Cold War",
      goals: [
        "I can describe the causes and scale of the two World Wars.",
        "I can explain why the United Nations and the Universal Declaration of Human Rights were created.",
        "I can explain decolonisation and the Cold War and give examples from different continents."
      ],
      body: `<h4>1. Two World Wars</h4>
<table><tr><th></th><th>First World War</th><th>Second World War</th></tr>
<tr><td>Dates</td><td>1914-1918</td><td>1939-1945</td></tr>
<tr><td>Trigger</td><td>Assassination of Archduke Franz Ferdinand in Sarajevo (28 June 1914)</td><td>Germany invades Poland (1 September 1939)</td></tr>
<tr><td>Deeper causes</td><td>alliances, arms race, rivalry for empires, nationalism</td><td>harsh peace of 1919, economic depression, aggressive dictatorships (Nazi Germany, fascist Italy, militarist Japan)</td></tr>
<tr><td>Deaths (estimates)</td><td>about 15-20 million</td><td>about 70-85 million, most of them civilians</td></tr></table>
<p>These were global wars. More than a million soldiers from India, and hundreds of thousands from Africa and the Caribbean (such as the <i>tirailleurs sénégalais</i>), fought for the colonial powers. In the Second World War, Nazi Germany carried out the <b>Holocaust</b>, the genocide of about six million Jews, along with Roma people, disabled people and others. The war ended in Europe on 8 May 1945, and in Asia after the USA dropped atomic bombs on Hiroshima and Nagasaki (6 and 9 August 1945); Japan surrendered on 2 September 1945.</p>
<h4>2. The United Nations and human rights</h4>
<p>To avoid another such war, 51 countries founded the <b>United Nations</b> on 24 October 1945. Haiti was one of the founding members. The UN works for peace, human rights and development; today it has 193 member states.</p>
<p>On <b>10 December 1948</b>, in Paris, the UN adopted the <b>Universal Declaration of Human Rights</b> (UDHR): 30 articles saying that all human beings are born free and equal in dignity and rights. It was drafted by a committee from many countries, chaired by Eleanor Roosevelt (USA), with René Cassin (France), Peng-chun Chang (China) and Charles Malik (Lebanon). Hansa Mehta of India argued successfully for the wording "all human beings" instead of "all men".</p>
<h4>3. Decolonisation</h4>
<p>After 1945, colonised peoples won independence, sometimes by negotiation and protest, sometimes through war.</p>
<table><tr><th>Year</th><th>Example</th></tr>
<tr><td>1947</td><td>India and Pakistan (with a violent partition)</td></tr>
<tr><td>1949</td><td>Indonesia (independence declared 1945, recognised by the Netherlands 1949)</td></tr>
<tr><td>1957</td><td>Ghana, led by Kwame Nkrumah: first sub-Saharan colony to gain independence</td></tr>
<tr><td>1960</td><td>"Year of Africa": 17 African countries become independent</td></tr>
<tr><td>1962</td><td>Algeria after a long war with France; Jamaica and Trinidad and Tobago</td></tr></table>
<h4>4. The Cold War (about 1947-1991)</h4>
<p>The USA (capitalist, with elected governments) and the USSR (communist, one-party state) became rival superpowers. They never fought each other directly, but competed through alliances (NATO 1949, Warsaw Pact 1955), a nuclear arms race, the space race, and "proxy wars" in other countries such as Korea (1950-1953), Vietnam, Angola and Afghanistan. The <b>Berlin Wall</b> divided Berlin from 1961 to 1989. During the <b>Cuban Missile Crisis</b> (October 1962), the world came close to nuclear war, right next to Haiti. Many newly independent countries joined the <b>Non-Aligned Movement</b> (1961) to avoid taking sides. The USSR broke up in December 1991.</p>
<div class="ex"><b>Source analysis: a wartime poster.</b> Imagine a 1942 poster showing a heroic soldier and the words "Victory needs you!".
<ol><li><b>Who made it?</b> Usually a government ministry.</li>
<li><b>Why?</b> To recruit soldiers, sell war bonds or raise morale. This is <b>propaganda</b>: information designed to persuade, often by showing only one side.</li>
<li><b>Is it reliable?</b> Not as evidence of what the war was really like. But it is excellent evidence of what the government <i>wanted</i> people to think and feel.</li>
<li><b>Key idea:</b> every source is useful for something. The question is: useful for what?</li></ol></div>
<div class="try"><b>Your turn.</b> Why might a newly independent country in 1961, like Ghana, choose to join the Non-Aligned Movement?
<details><summary>Answer</summary>To keep its freedom of choice after winning independence, to avoid being drawn into superpower conflicts or proxy wars, and to cooperate with other new nations while trading or receiving help from both sides.</details></div>
<div class="tip"><b>Dates trick:</b> the UN (1945) came before the UDHR (1948). Human Rights Day is celebrated every year on 10 December.</div>`,
      quiz: [
        ["What event triggered the First World War?",["The assassination of Franz Ferdinand in 1914","The bombing of Hiroshima","The fall of the Berlin Wall","The invasion of Poland"],0,"The killing in Sarajevo set off a chain of alliances and declarations of war."],
        ["When was the Universal Declaration of Human Rights adopted?",["24 October 1945","1 January 1804","9 November 1989","10 December 1948"],3,"The UN General Assembly adopted it in Paris on 10 December 1948."],
        ["Which country was the first in sub-Saharan Africa to gain independence from colonial rule, in 1957?",["Kenya","Algeria","Ghana","Haiti"],2,"Ghana, led by Kwame Nkrumah, became independent in 1957."],
        ["Why is it called the 'Cold' War?",["It took place mainly in Antarctica","The USA and USSR never fought each other directly","It happened only in winter","No one died in it"],1,"The superpowers competed through alliances, arms and proxy wars, not direct battles with each other."],
        ["A government war poster is best used as evidence of:",["what the government wanted people to think","exact casualty numbers","the weather during battles","soldiers' private letters"],0,"Propaganda shows the aims and message of those who made it."]
      ],
      explain: "Explain why the world created the United Nations and the Universal Declaration of Human Rights after 1945."
    },
    {
      id: "w10",
      t: "Today's world",
      s: "Population and cities, globalisation, the Sustainable Development Goals, global citizenship",
      goals: [
        "I can describe how world population and cities are changing and why people migrate.",
        "I can explain globalisation with examples, including its benefits and costs.",
        "I can explain the Sustainable Development Goals and plan one action as an active global citizen."
      ],
      body: `<h4>1. Population and cities</h4>
<p>World population passed <b>8 billion</b> in November 2022 (United Nations). It was about 1 billion in 1800. Growth is now slowing in many countries as families become smaller, but it is still fast in parts of Africa and Asia.</p>
<p>Since about 2007, more than half of humanity lives in <b>cities</b>, and the UN expects about two-thirds by 2050. Cities with over 10 million people are called <b>megacities</b>: Tokyo, Delhi, Shanghai, São Paulo, Mexico City, Cairo, Lagos and others. The Port-au-Prince metropolitan area has grown to several million people.</p>
<table><tr><th>Push factors (why people leave)</th><th>Pull factors (why people go somewhere)</th></tr>
<tr><td>lack of jobs, insecurity, disasters, poor services</td><td>jobs, schools, hospitals, safety, family already there</td></tr></table>
<p>Rapid growth can bring problems: informal housing on unsafe slopes, traffic, pollution, water and waste issues. Good planning can help. Migrants abroad often send money home: <b>remittances</b> are a large share of Haiti's economy, roughly a fifth of its GDP in recent years according to the World Bank.</p>
<h4>2. Globalisation</h4>
<p><b>Globalisation</b> means that countries and people are more and more connected through trade, travel, communication and culture. Shipping containers, the internet and mobile phones made this much faster.</p>
<p>Example: a T-shirt might use cotton grown in India, be spun and sewn in Bangladesh or Haiti (garment factories in the north and Port-au-Prince), and be sold in the USA or Europe.</p>
<table><tr><th>Possible benefits</th><th>Possible costs</th></tr>
<tr><td>jobs and investment, cheaper goods, sharing of ideas, music and medicine</td><td>low wages and poor conditions, local businesses struggle, pollution from transport, loss of local culture, crises spread fast (like COVID-19 in 2020)</td></tr></table>
<p>Culture flows in many directions: Haitian kompa, Nigerian Afrobeats and Korean K-pop are all heard around the world.</p>
<h4>3. The Sustainable Development Goals</h4>
<p>In September 2015, all UN member states adopted <b>17 Sustainable Development Goals</b> (SDGs) to reach by 2030. Examples: 1 No poverty; 2 Zero hunger; 4 Quality education; 5 Gender equality; 6 Clean water and sanitation; 13 Climate action; 16 Peace, justice and strong institutions. Progress is mixed; many goals are behind schedule.</p>
<h4>4. Being an active global citizen</h4>
<ul><li><b>Inform yourself</b> with reliable sources.</li>
<li><b>Act locally</b>: a clean-up, a school garden, helping younger students read, saving water.</li>
<li><b>Speak up respectfully</b>: student councils, letters to local leaders, sharing accurate information.</li>
<li><b>Respect</b> other cultures and opinions, and look for solutions together.</li></ul>
<div class="ex"><b>Source analysis: checking a claim online.</b> You see a post: "Lagos is now the biggest city in the world!"
<ol><li><b>Who posted it?</b> An anonymous account? A news organisation? A statistics office?</li>
<li><b>When?</b> City sizes change; old figures may be out of date.</li>
<li><b>How was it measured?</b> City limits or the whole metropolitan area? Different definitions give different rankings.</li>
<li><b>Check elsewhere:</b> look at the UN's <i>World Urbanization Prospects</i> or a national statistics office. Most rankings do not place Lagos first; Tokyo, Delhi, Shanghai, Dhaka or Jakarta usually top the lists, depending on the method.</li>
<li><b>Conclusion:</b> the claim is unreliable unless a trusted source supports it. Before you share, check.</li></ol></div>
<div class="try"><b>Your turn.</b> Choose one SDG and describe one small action students at your school could take for it.
<details><summary>Answer</summary>Example: SDG 6 (Clean water): set up a campaign to fix leaking taps and teach younger students to store water safely. Other good answers: SDG 4 reading club, SDG 13 tree planting, SDG 12 recycling. A strong answer names the goal, a realistic action and how you would know it worked.</details></div>
<div class="tip"><b>Big numbers:</b> 1 billion = 1 000 million. 8 billion people = 8 000 000 000.</div>`,
      quiz: [
        ["In which year did world population pass 8 billion, according to the UN?",["1950","2022","2000","2050"],1,"The UN marked 15 November 2022 as the day the world reached 8 billion people."],
        ["Which is a PULL factor for migration?",["job opportunities in a city","a hurricane destroying homes","insecurity in a neighbourhood","lack of schools"],0,"Pull factors attract people to a place; jobs are a classic example."],
        ["Remittances are:",["taxes paid to the UN","loans from banks","a type of shipping container","money migrants send home to family"],3,"Remittances are transfers from people working abroad to relatives at home."],
        ["How many Sustainable Development Goals are there?",["8","10","17","30"],2,"Adopted in 2015, there are 17 SDGs with a 2030 deadline."],
        ["Before sharing a surprising statistic online, the best first step is to:",["share it quickly before others","check who published it and compare with a trusted source","trust it if it has many likes","change the number to make it clearer"],1,"Checking the author, date, method and other sources is how we judge reliability."]
      ],
      explain: "Explain globalisation using an object you own, and say who might benefit and who might lose along its journey."
    }
  ]
};
