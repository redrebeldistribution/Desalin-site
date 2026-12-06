DATA.sci = {
  units: [
    {
      id: "s1",
      t: "Scientific inquiry",
      s: "Questions, hypotheses, variables, fair tests, data and lab safety",
      goals: [
        "I can write a testable hypothesis and name the independent, dependent and controlled variables.",
        "I can plan a fair test and read a simple table or graph of results.",
        "I can follow basic lab safety rules and explain why they matter."
      ],
      body: `<p>Science is a way of finding out about the world by asking questions and testing ideas with evidence. Scientists follow a cycle called <b>scientific inquiry</b>.</p>
<ol>
<li><b>Ask a question</b> that can be tested. Example: "Does salt make water boil at a different temperature?"</li>
<li><b>Make a hypothesis</b>: a possible answer you can test. It often has the form "If ... then ... because ...".</li>
<li><b>Plan a fair test</b> and choose the variables.</li>
<li><b>Collect data</b>: measure carefully, repeat, record in a table.</li>
<li><b>Analyse</b>: look for patterns, draw a graph.</li>
<li><b>Conclude</b>: does the evidence support the hypothesis? What could be improved?</li>
</ol>
<h4>Variables</h4>
<table>
<tr><th>Variable</th><th>What it is</th><th>Question to ask</th></tr>
<tr><td>Independent</td><td>The one thing you change on purpose</td><td>What am I changing?</td></tr>
<tr><td>Dependent</td><td>What you measure (it depends on the change)</td><td>What am I measuring?</td></tr>
<tr><td>Controlled</td><td>Everything you keep the same</td><td>What must stay the same to be fair?</td></tr>
</table>
<p>A test is <b>fair</b> when you change only <b>one</b> variable and keep all the others the same. Then any difference in results must come from that one change. Repeating the test (at least 3 times) and taking the <b>average</b> makes results more <b>reliable</b>.</p>
<div class="ex"><b>Example 1: Which charcoal cooks fastest?</b><br>Question: Does the mass of charcoal affect how fast 1 litre of water boils?<br>Hypothesis: If I use more charcoal, then the water will boil faster, because more fuel releases more heat each minute.<br>Independent: mass of charcoal (0.5 kg, 1 kg, 1.5 kg). Dependent: time for the water to boil (minutes). Controlled: same pot, same volume of water, same starting temperature, same stove, same type of charcoal.</div>
<div class="ex"><b>Example 2: Reading data</b><br>A student measured how far a ball rolls down ramps of different heights (average of 3 trials).
<table><tr><th>Ramp height (cm)</th><th>10</th><th>20</th><th>30</th><th>40</th></tr><tr><td>Distance rolled (cm)</td><td>52</td><td>98</td><td>151</td><td>203</td></tr></table>
Pattern: as the ramp height increases, the distance increases. Doubling the height (10 to 20 cm) roughly doubles the distance. On a graph, the independent variable (height) goes on the x-axis and the dependent variable (distance) on the y-axis.</div>
<h4>Lab safety</h4>
<ul>
<li>Wear safety goggles when heating or using chemicals; tie back long hair.</li>
<li>Never taste or smell chemicals directly; waft the air towards your nose with your hand.</li>
<li>Point a heated test tube away from people. Never leave a flame unattended.</li>
<li>Report every spill, cut or broken glass to the teacher at once.</li>
<li>Know the hazard symbols: flammable, corrosive, toxic, irritant.</li>
</ul>
<div class="try"><b>Your turn.</b> Marie wants to know if the amount of sunlight affects how tall bean plants grow. She puts 3 plants in full sun, 3 in half shade and 3 in a dark room for two weeks. Name the independent, dependent and two controlled variables.
<details><summary>Answer</summary>Independent: amount of sunlight. Dependent: height of the plants (cm) after two weeks. Controlled (any two): same type of bean, same soil, same pot size, same amount of water, same temperature, same starting height.</details></div>
<div class="tip"><b>Common mistake:</b> "My experiment proved my hypothesis." One experiment can <b>support</b> a hypothesis, not prove it forever. Also, a result that does not match the hypothesis is not a failure: it is still useful evidence.</div>`,
      quiz: [
        ["In a test of how water temperature affects how fast sugar dissolves, what is the dependent variable?", ["The water temperature", "The time for the sugar to dissolve", "The type of sugar", "The size of the cup"], 1, "The dependent variable is what you measure: the dissolving time."],
        ["Why do scientists change only one variable at a time?", ["To save time", "So the experiment looks neat", "So any change in the results can be linked to that one variable", "Because they have few materials"], 2, "If two things change at once, you cannot tell which one caused the result."],
        ["Which is a testable hypothesis?", ["Plants are beautiful.", "If plants get more water, then they grow taller, up to a limit.", "Plants are the best living things.", "Do plants like music?"], 1, "It names a change and a measurable effect, so it can be tested."],
        ["Why repeat a measurement three times and take the average?", ["To make results more reliable", "To change the independent variable", "To make the graph bigger", "Because the first result is always wrong"], 0, "Repeats reduce the effect of random errors and show if results are consistent."],
        ["You must smell a chemical in the lab. What is the safe way?", ["Put your nose right over the beaker", "Taste a tiny drop instead", "Waft the vapour towards your nose with your hand", "Heat it first to make it stronger"], 2, "Wafting lets you smell a small amount without breathing in a strong dose."]
      ],
      explain: "Explain to a friend what a fair test is, using your own example from home (cooking, plants or sport). Name the three kinds of variables."
    },
    {
      id: "s2",
      t: "The particulate nature of matter",
      s: "Particles, states of matter, changes of state, diffusion and expansion",
      goals: [
        "I can describe solids, liquids and gases using the kinetic particle model.",
        "I can explain melting, boiling, evaporation, condensation and freezing in terms of particles and energy.",
        "I can use the particle model to explain diffusion and expansion."
      ],
      body: `<p>All matter is made of tiny <b>particles</b> (atoms, molecules or ions) that are always moving. This is the <b>kinetic particle model</b>. The more energy the particles have, the faster they move. Temperature is a measure of the average kinetic (movement) energy of the particles.</p>
<table>
<tr><th></th><th>Solid</th><th>Liquid</th><th>Gas</th></tr>
<tr><td>Arrangement</td><td>Closely packed, regular pattern</td><td>Closely packed, irregular</td><td>Far apart, random</td></tr>
<tr><td>Movement</td><td>Vibrate about fixed positions</td><td>Slide past each other</td><td>Move fast in all directions</td></tr>
<tr><td>Attraction between particles</td><td>Very strong</td><td>Strong</td><td>Very weak</td></tr>
<tr><td>Shape / volume</td><td>Fixed shape, fixed volume</td><td>Takes shape of container, fixed volume</td><td>Fills container: no fixed shape or volume</td></tr>
<tr><td>Can it be compressed?</td><td>No</td><td>Hardly</td><td>Yes, easily</td></tr>
</table>
<h4>Changes of state</h4>
<ul>
<li><b>Melting</b> (solid to liquid) and <b>boiling</b> or <b>evaporation</b> (liquid to gas) need energy (heat is absorbed).</li>
<li><b>Freezing</b> (liquid to solid) and <b>condensation</b> (gas to liquid) release energy.</li>
<li><b>Boiling</b> happens throughout the liquid at one temperature (100 °C for pure water at sea level). <b>Evaporation</b> happens only at the surface, at any temperature.</li>
<li>During a change of state the temperature stays constant: the energy is used to overcome the attraction between particles.</li>
</ul>
<div class="ex"><b>Example 1: Drying clothes in Port-au-Prince</b><br>Wet clothes on a line dry even though the water never reaches 100 °C. This is evaporation: the fastest water particles at the surface escape into the air. Clothes dry faster on a hot, sunny, windy day: heat gives particles more energy, and wind carries away the water vapour so more particles can escape.</div>
<div class="ex"><b>Example 2: Propane in a cylinder</b><br>Propane is a gas at room temperature, but in a cylinder it is kept under high pressure, which pushes the particles close together so most of it is a liquid. When you open the valve, the pressure drops and the liquid boils into gas that goes to the stove. Because liquid propane takes up about 270 times less space than the same mass of propane gas, a lot of propane fits into a small cylinder.</div>
<h4>Diffusion</h4>
<p><b>Diffusion</b> is the spreading of particles from a region of higher concentration to a region of lower concentration, caused by their random movement. The smell of fried plantain reaches the next room by diffusion. Diffusion is faster in gases than in liquids, and faster at higher temperature.</p>
<h4>Expansion</h4>
<p>When a substance is heated, its particles move or vibrate more and take up more space, so the substance <b>expands</b>. The particles themselves do <b>not</b> get bigger. Examples: gaps are left between sections of a bridge or railway; the liquid in a thermometer rises when it is hot; a full bottle of soda left in a hot car can burst.</p>
<div class="try"><b>Your turn.</b> A cold glass of juice on a hot day in Les Cayes gets covered with water drops on the outside. Where does the water come from? Use the words particles and energy.
<details><summary>Answer</summary>The water comes from water vapour in the air, not from the juice. Water vapour particles hit the cold glass, lose energy, slow down and come closer together: they condense into liquid water drops.</details></div>
<div class="tip"><b>Common mistake:</b> "When something expands, its particles get bigger" or "Particles in a solid don't move." Particles never change size when heated; the spaces between them grow. And particles in a solid always vibrate.</div>`,
      quiz: [
        ["Which statement describes particles in a liquid?", ["Far apart and moving fast in all directions", "Close together and able to slide past each other", "Fixed in a regular pattern, only vibrating", "Not moving at all"], 1, "Liquid particles are close but not fixed, so liquids can flow."],
        ["Why can a gas be compressed easily?", ["Its particles are very small", "Its particles are soft", "There are large spaces between its particles", "Gas particles have no mass"], 2, "Large empty spaces let gas particles be pushed closer together."],
        ["What happens to the temperature of pure ice while it is melting?", ["It stays the same until all the ice has melted", "It rises quickly", "It drops", "It goes up and down"], 0, "The energy absorbed is used to break the attraction between particles, not to raise the temperature."],
        ["Why does a metal lid become easier to open after you run it under hot water?", ["The metal particles get bigger", "The metal expands more than the glass", "The glass shrinks to nothing", "The heat makes the metal lighter"], 1, "Metal expands more than glass when heated, so the lid loosens. Particles vibrate more and take up more space."],
        ["A drop of ink spreads through a glass of still water. What is this process called?", ["Condensation", "Expansion", "Diffusion", "Freezing"], 2, "Random particle movement spreads the ink from high to low concentration."]
      ],
      explain: "Use the particle model to explain why the smell of food cooking on a charcoal stove spreads faster on a hot day than on a cool evening."
    },
    {
      id: "s3",
      t: "Elements, compounds and mixtures",
      s: "Pure substances, mixtures and how to separate them",
      goals: [
        "I can tell the difference between an element, a compound and a mixture.",
        "I can choose a suitable separation technique for a given mixture.",
        "I can explain how filtration, evaporation, crystallisation, distillation, chromatography and magnetic separation work."
      ],
      body: `<p>An <b>element</b> is a substance made of only one type of atom. It cannot be broken down into simpler substances by chemical means. Examples: oxygen (O), iron (Fe), carbon (C), gold (Au).</p>
<p>A <b>compound</b> is a substance made of two or more elements <b>chemically joined</b> in a fixed ratio. Its properties are different from those of its elements. Example: water (H<sub>2</sub>O) is a liquid, but it is made of hydrogen and oxygen, both gases. Table salt, sodium chloride (NaCl), is made of sodium (a dangerous, reactive metal) and chlorine (a poisonous gas).</p>
<p>A <b>mixture</b> contains two or more substances <b>not chemically joined</b>. The parts keep their own properties, can be in any proportion and can be separated by physical methods. Examples: air, sea water, soil, rice and beans.</p>
<table>
<tr><th></th><th>Compound</th><th>Mixture</th></tr>
<tr><td>Proportion</td><td>Fixed</td><td>Any</td></tr>
<tr><td>Properties</td><td>Different from its elements</td><td>Same as its parts</td></tr>
<tr><td>Separation</td><td>Only by chemical reactions</td><td>By physical methods</td></tr>
<tr><td>Energy change when formed</td><td>Usually yes (heat or light)</td><td>Usually none</td></tr>
</table>
<h4>Separation techniques</h4>
<table>
<tr><th>Technique</th><th>Use it to separate</th><th>Example</th></tr>
<tr><td>Filtration</td><td>An insoluble solid from a liquid</td><td>Sand from water</td></tr>
<tr><td>Evaporation (to dryness)</td><td>A dissolved solid from a solution, when you only want the solid</td><td>Salt from sea water</td></tr>
<tr><td>Crystallisation</td><td>A dissolved solid as pure crystals (heat to make a saturated solution, then let it cool)</td><td>Sugar or copper sulfate crystals</td></tr>
<tr><td>Simple distillation</td><td>A liquid (solvent) from a solution: the liquid boils, the vapour is cooled and condensed</td><td>Pure water from sea water</td></tr>
<tr><td>Chromatography</td><td>Different dissolved substances, such as dyes, that travel at different speeds on paper</td><td>The colours in black ink or a food colouring</td></tr>
<tr><td>Magnetic separation</td><td>A magnetic material (iron, nickel, cobalt) from non-magnetic ones</td><td>Iron filings from sand; steel from rubbish</td></tr>
</table>
<div class="ex"><b>Example 1: Salt from the sea</b><br>In salt flats along the coast of Haiti, sea water is let into shallow ponds. The Sun's heat evaporates the water and salt crystals stay behind. This is evaporation, a physical separation. The salt did not change chemically: it was only dissolved.</div>
<div class="ex"><b>Example 2: Sugar cane juice</b><br>Cane juice contains water, sugar and bits of fibre. First the fibre is removed by filtering (straining). Then the juice is heated so water evaporates, and when the syrup is concentrated and cools, sugar crystallises. To make clairin or rum, fermented cane juice is distilled: alcohol boils at a lower temperature (about 78 °C) than water, so the vapour that comes off first is richer in alcohol.</div>
<div class="try"><b>Your turn.</b> You have a mixture of sand, salt and iron filings. Describe, in order, how to get each one separately.
<details><summary>Answer</summary>1. Use a magnet to remove the iron filings. 2. Add water and stir: the salt dissolves, the sand does not. 3. Filter: the sand stays in the filter paper (residue). 4. Evaporate the water from the salt solution (filtrate) to get the salt.</details></div>
<div class="tip"><b>Common mistake:</b> "Salt water is a compound because the salt disappears." Salt water is a mixture: the salt is only dissolved and can be recovered by evaporation. Also, "pure" in science means one substance only, not "clean" or "natural".</div>`,
      quiz: [
        ["Which of these is a compound?", ["Oxygen", "Air", "Carbon dioxide", "Iron"], 2, "Carbon dioxide (CO2) is carbon and oxygen chemically joined in a fixed ratio. Air is a mixture; oxygen and iron are elements."],
        ["Which technique would you use to get pure drinking water from sea water?", ["Filtration", "Distillation", "Magnetic separation", "Chromatography"], 1, "Distillation boils the water and condenses the vapour, leaving the salt behind. Filtration cannot remove dissolved salt."],
        ["What is the main difference between a mixture and a compound?", ["A mixture is always a liquid", "In a compound, the substances are chemically joined in a fixed ratio", "A compound can be separated with a filter", "A mixture has only one type of atom"], 1, "Compounds have chemical bonds and a fixed ratio; mixtures do not."],
        ["A forensic scientist wants to know if two black pens have the same ink. Which technique should she use?", ["Chromatography", "Evaporation", "Filtration", "Magnetic separation"], 0, "Chromatography separates the dyes in each ink so they can be compared."],
        ["Muddy water is poured through filter paper. What is the sand left on the paper called?", ["Filtrate", "Solvent", "Residue", "Solute"], 2, "The solid left on the filter paper is the residue; the liquid that passes through is the filtrate."]
      ],
      explain: "Explain the difference between an element, a compound and a mixture, using water, oxygen and sea water as your three examples."
    },
    {
      id: "s4",
      t: "Atoms, the periodic table and chemical changes",
      s: "Atoms, elements, reactions, word equations, acids and alkalis",
      goals: [
        "I can describe the structure of an atom and find elements in the periodic table.",
        "I can recognise signs of a chemical reaction and write a word equation.",
        "I can use the pH scale and explain neutralisation."
      ],
      body: `<h4>Atoms</h4>
<p>An <b>atom</b> has a tiny central <b>nucleus</b> containing <b>protons</b> (positive charge) and <b>neutrons</b> (no charge). Around the nucleus move <b>electrons</b> (negative charge, very light). An atom has equal numbers of protons and electrons, so it is neutral overall. The number of protons (the <b>atomic number</b>) tells you which element it is: every carbon atom has 6 protons.</p>
<h4>The periodic table</h4>
<p>The periodic table lists all the elements (about 118) in order of atomic number. <b>Groups</b> are the vertical columns: elements in the same group have similar properties (Group 1 metals such as sodium all react strongly with water). <b>Periods</b> are the horizontal rows. Metals are on the left and centre; non-metals are on the right. Group 18 (noble gases such as helium and neon) hardly react at all.</p>
<h4>Physical and chemical changes</h4>
<p>In a <b>physical change</b> no new substance forms and it is usually easy to reverse (melting ice, dissolving sugar). In a <b>chemical change</b> (a reaction) new substances form, and it is usually hard to reverse. Signs of a chemical reaction:</p>
<ul><li>a gas is given off (bubbles), </li><li>a colour change, </li><li>a temperature change (heat given out or taken in), </li><li>light or a flame, </li><li>a solid (precipitate) forms in a liquid.</li></ul>
<p>A <b>word equation</b> shows reactants (starting substances) on the left and products on the right: <b>reactants → products</b>. Atoms are rearranged, never created or destroyed, so the total mass stays the same.</p>
<div class="ex"><b>Example 1: Burning propane on a stove</b><br>propane + oxygen → carbon dioxide + water (+ heat and light)<br>The blue flame and the heat are signs of a chemical reaction. If there is not enough air, the burning is incomplete and can produce poisonous carbon monoxide: that is why kitchens with gas or charcoal stoves need good ventilation.</div>
<div class="ex"><b>Example 2: Rusting</b><br>iron + oxygen + water → hydrated iron(III) oxide (rust)<br>The tin roofs and cars near the sea rust faster because salt water speeds up the reaction. Paint, oil or a zinc coating (galvanising) keep air and water away.</div>
<h4>Acids, alkalis and pH</h4>
<p>The <b>pH scale</b> goes from 0 to 14. pH below 7: <b>acid</b> (lemon juice about pH 2, vinegar about pH 3). pH 7: <b>neutral</b> (pure water). pH above 7: <b>alkali</b> (soap about pH 9 to 10, bleach about pH 12 to 13). An <b>indicator</b> changes colour depending on pH: universal indicator is red in strong acid, green at pH 7 and purple in strong alkali; litmus turns red in acid and blue in alkali.</p>
<p><b>Neutralisation</b>: acid + alkali → salt + water. The pH moves towards 7.</p>
<table><tr><th>Everyday neutralisation</th><th>How it works</th></tr>
<tr><td>Indigestion tablet</td><td>An antacid (a base) neutralises extra stomach acid.</td></tr>
<tr><td>Bee sting (acidic)</td><td>Baking soda, a weak alkali, can soothe it.</td></tr>
<tr><td>Acidic soil</td><td>Farmers add lime (calcium oxide or carbonate) to raise the pH.</td></tr></table>
<div class="try"><b>Your turn.</b> Write the word equation for hydrochloric acid reacting with sodium hydroxide. Name the salt formed.
<details><summary>Answer</summary>hydrochloric acid + sodium hydroxide → sodium chloride + water. The salt is sodium chloride (common table salt).</details></div>
<div class="tip"><b>Common mistake:</b> "All acids are dangerous and all alkalis are safe." Strong alkalis such as bleach or caustic soda burn skin just like strong acids. And we eat weak acids every day (citrus fruits, vinegar). Also: in a reaction the mass does not disappear; when wood burns, the "lost" mass leaves as gases.</div>`,
      quiz: [
        ["What determines which element an atom is?", ["The number of neutrons", "The number of protons", "Its mass", "Its colour"], 1, "The atomic number (number of protons) defines the element."],
        ["Which is a sign of a chemical change?", ["Ice melting", "Sugar dissolving in water", "Bubbles of a new gas when baking soda is added to vinegar", "Water boiling"], 2, "A new gas forms, so a new substance is made. The others are physical changes."],
        ["A solution has pH 11. It is:", ["a strong acid", "neutral", "an alkali", "a weak acid"], 2, "pH above 7 means alkaline."],
        ["Complete: acid + alkali →", ["salt + water", "salt + oxygen", "acid + water", "hydrogen only"], 0, "Neutralisation produces a salt and water."],
        ["Elements in the same group of the periodic table:", ["have the same mass", "have similar chemical properties", "are all gases", "are in the same horizontal row"], 1, "Groups are columns; their elements react in similar ways."]
      ],
      explain: "Explain how you could tell that cooking an egg is a chemical change, while melting butter is a physical change."
    },
    {
      id: "s5",
      t: "Cells: the building blocks of life",
      s: "Plant and animal cells, organelles, the microscope and levels of organisation",
      goals: [
        "I can compare plant and animal cells and state the function of each part.",
        "I can explain how a specialised cell is adapted to its job.",
        "I can describe the order cell → tissue → organ → system → organism and use a microscope correctly."
      ],
      body: `<p>All living things are made of <b>cells</b>, the smallest units of life. Some organisms are a single cell (bacteria, yeast, amoeba); humans have tens of trillions.</p>
<h4>Parts of a cell</h4>
<table>
<tr><th>Part</th><th>Function</th><th>Plant</th><th>Animal</th></tr>
<tr><td>Cell membrane</td><td>Controls what enters and leaves the cell</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Cytoplasm</td><td>Jelly where most chemical reactions happen</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Nucleus</td><td>Contains genetic material (DNA); controls the cell's activities</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Mitochondria</td><td>Release energy from food by respiration</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Cell wall</td><td>Made of cellulose; gives support and a fixed shape</td><td>Yes</td><td>No</td></tr>
<tr><td>Chloroplasts</td><td>Contain chlorophyll; carry out photosynthesis</td><td>Yes (green parts)</td><td>No</td></tr>
<tr><td>Large central vacuole</td><td>Stores cell sap; keeps the cell firm</td><td>Yes</td><td>No (only small, temporary ones)</td></tr>
</table>
<h4>Using a light microscope</h4>
<ol><li>Start with the lowest-power objective lens.</li><li>Place the slide on the stage and clip it.</li><li>Use the coarse focus to bring the stage close, then move it away while looking until the image is clear.</li><li>Use the fine focus, then switch to a higher power if needed.</li></ol>
<p><b>Magnification</b> = eyepiece magnification × objective magnification. A ×10 eyepiece with a ×40 objective gives ×400.</p>
<div class="ex"><b>Example 1: Onion and cheek cells</b><br>Under the microscope, onion skin cells look like bricks: regular shape (cell wall), a nucleus, but no chloroplasts because the onion bulb grows underground and does not photosynthesise. Cheek cells are rounder and irregular, with a nucleus, membrane and cytoplasm but no cell wall. So "no chloroplasts" does not always mean "animal cell".</div>
<div class="ex"><b>Example 2: Specialised cells</b>
<table><tr><th>Cell</th><th>Job</th><th>Adaptation</th></tr>
<tr><td>Red blood cell</td><td>Carry oxygen</td><td>No nucleus, contains haemoglobin, biconcave disc shape for a large surface area</td></tr>
<tr><td>Nerve cell (neurone)</td><td>Carry electrical messages</td><td>Very long, with branches to connect to many cells</td></tr>
<tr><td>Root hair cell</td><td>Absorb water and minerals</td><td>Long thin extension gives a large surface area</td></tr>
<tr><td>Sperm cell</td><td>Reach and fertilise the egg</td><td>Tail for swimming, many mitochondria for energy</td></tr>
<tr><td>Palisade (leaf) cell</td><td>Photosynthesis</td><td>Packed with chloroplasts, near the top of the leaf</td></tr></table></div>
<h4>Levels of organisation</h4>
<p><b>cell → tissue → organ → organ system → organism</b><br>Example: muscle cell → muscle tissue → heart → circulatory system → human. A <b>tissue</b> is a group of similar cells doing the same job. An <b>organ</b> is made of several tissues working together. In a plant: leaf cells → leaf tissues → leaf (organ) → shoot system → mango tree.</p>
<div class="try"><b>Your turn.</b> A student uses a ×10 eyepiece and a ×10 objective. What is the total magnification? Then she sees a cell with a cell wall and chloroplasts. Is it from a plant or an animal?
<details><summary>Answer</summary>Total magnification = 10 × 10 = ×100. A cell wall and chloroplasts mean it is a plant cell (for example from a leaf).</details></div>
<div class="tip"><b>Common mistake:</b> "Plant cells don't have mitochondria because they have chloroplasts." Plant cells have both: chloroplasts make food (glucose) and mitochondria release energy from it, day and night.</div>`,
      quiz: [
        ["Which part is found in plant cells but NOT in animal cells?", ["Nucleus", "Cell membrane", "Cell wall", "Mitochondria"], 2, "Only plant cells (and some others such as fungi and bacteria) have a cell wall."],
        ["What is the function of the mitochondria?", ["Photosynthesis", "Release energy by respiration", "Control the cell", "Give shape"], 1, "Mitochondria are where aerobic respiration releases energy from glucose."],
        ["Which list is in the correct order, from smallest to largest?", ["Organ, tissue, cell, system", "Cell, tissue, organ, system", "Tissue, cell, system, organ", "Cell, organ, tissue, system"], 1, "Cells form tissues, tissues form organs, organs form systems."],
        ["Why does a root hair cell have a long thin extension?", ["To make glucose", "To swim through the soil", "To give a large surface area for absorbing water", "To store starch"], 2, "A larger surface area means more water and minerals can be absorbed."],
        ["An eyepiece of ×10 and an objective of ×40 give a total magnification of:", ["×50", "×400", "×4", "×30"], 1, "Multiply: 10 × 40 = 400."]
      ],
      explain: "Pick one specialised cell (for example a red blood cell) and explain how its structure helps it do its job."
    },
    {
      id: "s6",
      t: "Human body systems",
      s: "Digestive, respiratory and circulatory systems working together",
      goals: [
        "I can describe the path of food through the digestive system and what happens in each organ.",
        "I can explain breathing and gas exchange in the lungs.",
        "I can describe how the heart and blood vessels carry oxygen and food to the cells, and how the three systems work together."
      ],
      body: `<h4>1. The digestive system</h4>
<p><b>Digestion</b> breaks large, insoluble food molecules into small, soluble ones that can pass into the blood. <b>Mechanical digestion</b>: teeth and stomach muscles break food into smaller pieces. <b>Chemical digestion</b>: <b>enzymes</b> break molecules apart.</p>
<table>
<tr><th>Organ</th><th>What happens</th></tr>
<tr><td>Mouth</td><td>Teeth chew; saliva contains amylase, which starts breaking starch into sugar</td></tr>
<tr><td>Oesophagus (gullet)</td><td>Muscles push food down by peristalsis (waves of contraction)</td></tr>
<tr><td>Stomach</td><td>Churns food; acid kills germs; the enzyme protease starts digesting protein</td></tr>
<tr><td>Liver and pancreas</td><td>Liver makes bile (helps digest fats); pancreas makes enzymes</td></tr>
<tr><td>Small intestine</td><td>Digestion is completed; nutrients are absorbed into the blood through villi (tiny finger-like folds with a huge surface area)</td></tr>
<tr><td>Large intestine</td><td>Water is absorbed; the remains (faeces) leave through the anus</td></tr>
</table>
<div class="ex"><b>Example 1: A plate of rice and beans</b><br>Rice is mostly starch: digestion starts in the mouth (amylase) and finishes in the small intestine, giving glucose. Beans add protein: digestion starts in the stomach and finishes in the small intestine, giving amino acids. Fibre (from beans and vegetables) is not digested but helps food move through the intestines.</div>
<h4>2. The respiratory system</h4>
<p>Air enters through the nose (or mouth), goes down the <b>trachea</b> (windpipe), into two <b>bronchi</b>, then smaller <b>bronchioles</b>, and ends in millions of tiny air sacs, the <b>alveoli</b>. <b>Breathing in</b>: the diaphragm contracts and flattens, the ribs move up and out, the chest gets bigger and air rushes in. <b>Breathing out</b>: the diaphragm relaxes, the ribs move down and in, air is pushed out.</p>
<p><b>Gas exchange</b> happens in the alveoli: oxygen diffuses from the air into the blood, and carbon dioxide diffuses from the blood into the air. Alveoli are good at this because they have a huge surface area, very thin walls (one cell thick), a moist lining and a rich blood supply.</p>
<h4>3. The circulatory system</h4>
<p>The <b>heart</b> is a muscular pump with four chambers. The right side pumps blood to the lungs to pick up oxygen; the left side pumps oxygen-rich blood to the whole body. This is a <b>double circulation</b>.</p>
<table><tr><th>Vessel</th><th>Job</th><th>Feature</th></tr>
<tr><td>Artery</td><td>Carries blood away from the heart</td><td>Thick, elastic, muscular wall (high pressure)</td></tr>
<tr><td>Vein</td><td>Carries blood back to the heart</td><td>Thinner wall, valves stop blood flowing backwards</td></tr>
<tr><td>Capillary</td><td>Exchange with cells</td><td>Wall one cell thick, very narrow</td></tr></table>
<p>Blood contains red cells (carry oxygen), white cells (fight disease), platelets (help clotting) and plasma (carries dissolved food, carbon dioxide, hormones).</p>
<div class="ex"><b>Example 2: Running a football match</b><br>During a match, muscles need more energy, so they respire faster and need more oxygen and glucose. You breathe faster and deeper (respiratory system) and your heart beats faster (circulatory system) to deliver oxygen from the lungs and glucose absorbed from the small intestine (digestive system). The blood also carries extra carbon dioxide back to the lungs to be breathed out. Three systems, one team.</div>
<div class="try"><b>Your turn.</b> Put these in the order an oxygen particle travels: alveolus, trachea, capillary in the lung, nose, bronchiole, left side of the heart.
<details><summary>Answer</summary>nose → trachea → bronchiole → alveolus → capillary in the lung → left side of the heart (which then pumps it to the body).</details></div>
<div class="tip"><b>Common mistake:</b> "Arteries carry oxygen-rich blood and veins carry blood without oxygen." Not always: arteries carry blood <b>away</b> from the heart, veins carry it <b>back</b>. The pulmonary artery carries low-oxygen blood to the lungs. Also, breathing and respiration are not the same: breathing moves air; respiration releases energy in cells.</div>`,
      quiz: [
        ["Where are most digested nutrients absorbed into the blood?", ["Stomach", "Large intestine", "Small intestine", "Oesophagus"], 2, "The small intestine's villi give a huge surface area for absorption."],
        ["Where does gas exchange happen in the lungs?", ["Trachea", "Alveoli", "Bronchi", "Diaphragm"], 1, "Oxygen and carbon dioxide diffuse across the thin walls of the alveoli."],
        ["Which blood vessels have valves to stop blood flowing backwards?", ["Arteries", "Capillaries", "Veins", "All of them equally"], 2, "Blood in veins is at low pressure, so valves keep it moving towards the heart."],
        ["What does the diaphragm do when you breathe in?", ["Relaxes and moves up", "Contracts and flattens", "Pushes air out", "Stops moving"], 1, "When the diaphragm contracts it flattens, making the chest bigger so air flows in."],
        ["Why does your heart rate increase during exercise?", ["To cool the heart down", "To carry more oxygen and glucose to the working muscles", "Because the stomach needs more blood", "To slow down breathing"], 1, "Muscles respire faster and need more oxygen and glucose; they also produce more carbon dioxide to remove."]
      ],
      explain: "Explain how the digestive, respiratory and circulatory systems work together to give a muscle cell the energy it needs."
    },
    {
      id: "s7",
      t: "Ecosystems",
      s: "Food chains and webs, energy flow, photosynthesis, respiration and human impact",
      goals: [
        "I can draw and interpret food chains and food webs, naming producers, consumers and decomposers.",
        "I can write the word equations for photosynthesis and respiration and explain how energy flows.",
        "I can explain how human activities such as deforestation and pollution affect ecosystems."
      ],
      body: `<p>An <b>ecosystem</b> is all the living things (plants, animals, microorganisms) in an area together with their non-living environment (water, soil, light, temperature). Examples: a mangrove, a coral reef, a mountain forest like Pic Macaya.</p>
<h4>Photosynthesis and respiration</h4>
<p><b>Photosynthesis</b> (in chloroplasts, using light energy):<br><b>carbon dioxide + water → glucose + oxygen</b><br><b>Respiration</b> (in mitochondria of all living cells, day and night):<br><b>glucose + oxygen → carbon dioxide + water</b> (+ energy released)</p>
<p>Plants respire all the time. In daylight they photosynthesise faster than they respire, so overall they take in carbon dioxide and give out oxygen.</p>
<h4>Food chains and webs</h4>
<p>A <b>food chain</b> shows what eats what. The arrow means "is eaten by" and shows the direction of energy flow.<br>seagrass → parrotfish → barracuda → shark<br><b>Producers</b> (plants, algae) make their own food by photosynthesis. <b>Primary consumers</b> (herbivores) eat producers. <b>Secondary</b> and <b>tertiary consumers</b> eat other consumers. A <b>food web</b> is many linked food chains: it shows that most animals eat more than one thing.</p>
<p><b>Decomposers</b> (bacteria and fungi) break down dead organisms and waste, returning nutrients such as nitrogen to the soil so plants can use them again.</p>
<h4>Energy flow</h4>
<p>Energy enters the ecosystem as sunlight. At each step of a food chain, only about <b>10%</b> of the energy is passed on; the rest is used for movement and life processes and lost as heat, or stays in parts that are not eaten. That is why food chains rarely have more than 4 or 5 levels, and why there are fewer top predators than plants.</p>
<div class="ex"><b>Example 1: The mangrove</b><br>Mangrove leaves fall into the water. Decomposers break them down; small crabs and shrimp eat the bits; fish eat the shrimp; herons and people eat the fish. The roots shelter young fish and protect the coast from storm surges during hurricanes. If the mangrove is cut for charcoal, fish numbers fall and the coast erodes faster.</div>
<div class="ex"><b>Example 2: Energy calculation</b><br>Grass captures 10 000 kJ of energy. About 10% passes to goats: 1 000 kJ. About 10% of that passes to people who eat the goats: 100 kJ. If people ate the plants directly (for example beans and maize), much more of the original energy would reach them.</div>
<h4>Human impact</h4>
<ul>
<li><b>Deforestation</b>: cutting trees for charcoal or farming removes habitats, reduces photosynthesis, and leaves soil exposed. Rain washes the topsoil away (erosion), causing landslides and floods, and mud smothers coral reefs. Haiti has lost most of its original forest cover.</li>
<li><b>Pollution</b>: plastic waste blocks canals and is eaten by turtles and seabirds; sewage and fertiliser running into the sea feed algae that use up oxygen when they die, killing fish.</li>
<li><b>Solutions</b>: replanting trees, protecting mangroves, cleaner cooking fuels (such as propane instead of charcoal), recycling, and managing waste.</li>
</ul>
<div class="try"><b>Your turn.</b> In this food web: grass is eaten by goats and grasshoppers; grasshoppers are eaten by lizards and birds; lizards are eaten by birds. What would probably happen to the grasshoppers if all the lizards died? Explain.
<details><summary>Answer</summary>The grasshopper population would probably increase at first, because fewer animals eat them. But birds might eat more grasshoppers (they lost lizards as food), and more grasshoppers would eat more grass, so food could run short later. Food webs are linked: one change affects many species.</details></div>
<div class="tip"><b>Common mistake:</b> "Plants get their food from the soil." Plants make their own food (glucose) from carbon dioxide and water using light. From the soil they take only water and minerals. And "plants photosynthesise, animals respire" is wrong: plants respire too.</div>`,
      quiz: [
        ["In a food chain, what does the arrow show?", ["Which animal is bigger", "The direction energy flows", "Where the animal lives", "Which one is the predator"], 1, "Arrows point from the food to the feeder: the direction of energy flow."],
        ["Which is the word equation for photosynthesis?", ["glucose + oxygen → carbon dioxide + water", "carbon dioxide + water → glucose + oxygen", "oxygen + water → glucose + carbon dioxide", "glucose + water → oxygen + carbon dioxide"], 1, "Plants use light energy to turn carbon dioxide and water into glucose, releasing oxygen."],
        ["What is the role of decomposers?", ["To make food from sunlight", "To eat living plants", "To break down dead material and recycle nutrients", "To hunt herbivores"], 2, "Bacteria and fungi return nutrients to the soil."],
        ["Why are there usually only 4 or 5 levels in a food chain?", ["Animals stop eating", "A lot of energy is lost at each level", "Top predators are too big", "Plants cannot grow fast enough"], 1, "Only about 10% of energy passes to the next level, so little is left at the top."],
        ["How does cutting down trees on hillsides increase flooding?", ["Trees attract rain clouds", "Without roots, soil washes away and less water soaks into the ground", "Trees make rivers deeper", "Cutting trees makes the sea warmer instantly"], 1, "Roots hold soil and help water soak in; bare soil erodes and water runs off quickly."]
      ],
      explain: "Explain why protecting mangroves helps fish, people and the coast. Use the words producer, consumer and decomposer."
    },
    {
      id: "s8",
      t: "Forces and energy",
      s: "Types of forces, mass and weight, moments, work, and energy conversion",
      goals: [
        "I can name types of forces and calculate weight using W = mg.",
        "I can calculate a moment and use the principle of moments in simple cases.",
        "I can calculate work done and describe energy conversions, knowing that energy is conserved."
      ],
      body: `<h4>Forces</h4>
<p>A <b>force</b> is a push or a pull. It is measured in <b>newtons (N)</b> with a spring balance (newton meter). Forces can change an object's speed, direction or shape.</p>
<table>
<tr><th>Force</th><th>Description</th><th>Example</th></tr>
<tr><td>Gravity (weight)</td><td>Pull of the Earth on a mass</td><td>A mango falls from the tree</td></tr>
<tr><td>Friction</td><td>Opposes motion between surfaces</td><td>Brakes slow a tap-tap</td></tr>
<tr><td>Air or water resistance (drag)</td><td>Friction from air or water</td><td>A parachute slows a fall</td></tr>
<tr><td>Normal (contact) force</td><td>Push of a surface on an object</td><td>A table holding a book up</td></tr>
<tr><td>Tension</td><td>Pull in a stretched rope or string</td><td>Pulling a bucket from a well</td></tr>
<tr><td>Magnetic, electrostatic</td><td>Act at a distance</td><td>A magnet picks up nails</td></tr>
</table>
<p>If the forces on an object are <b>balanced</b> (equal and opposite), it stays still or keeps moving at the same speed in a straight line. If they are <b>unbalanced</b>, it speeds up, slows down or changes direction.</p>
<h4>Mass and weight</h4>
<p><b>Mass</b> is the amount of matter in an object, in kilograms (kg). It is the same everywhere. <b>Weight</b> is the force of gravity on that mass, in newtons. <b>W = m × g</b>, where g is the gravitational field strength: about 10 N/kg on Earth, about 1.6 N/kg on the Moon.</p>
<div class="ex"><b>Example 1: A full propane cylinder</b><br>A full 25 lb cylinder (gas plus metal) has a mass of about 20 kg. On Earth: W = 20 × 10 = 200 N. On the Moon: W = 20 × 1.6 = 32 N. The mass is still 20 kg on the Moon; only the weight changes.</div>
<h4>Moments (turning effect)</h4>
<p>A force can make an object turn around a <b>pivot</b>. <b>Moment = force × perpendicular distance from the pivot</b>, measured in newton metres (N m). A longer distance gives a bigger turning effect: that is why a door handle is far from the hinges, and why a long spanner makes it easier to undo a nut.</p>
<p><b>Principle of moments</b>: when an object is balanced, total clockwise moment = total anticlockwise moment.</p>
<div class="ex"><b>Example 2: A seesaw</b><br>Jean (500 N) sits 1.2 m from the pivot. Where must Lucie (400 N) sit to balance?<br>500 × 1.2 = 400 × d, so 600 = 400 × d, d = 1.5 m. The lighter person sits further away.</div>
<h4>Work and energy</h4>
<p><b>Work done = force × distance moved in the direction of the force</b>. W = F × d, in joules (J). 1 J = 1 N m. Doing work transfers energy.</p>
<p>Energy stores include: kinetic (moving objects), gravitational potential (raised objects), elastic potential (stretched spring), chemical (food, fuel, batteries), thermal (hot objects), nuclear. Energy is transferred by forces, heating, electricity, light and sound.</p>
<p><b>Conservation of energy</b>: energy cannot be created or destroyed, only converted from one form to another. Some energy is usually "wasted", often as heat.</p>
<table><tr><th>Device or situation</th><th>Main energy conversion</th></tr>
<tr><td>Propane or charcoal stove</td><td>chemical → thermal (+ light)</td></tr>
<tr><td>Solar panel</td><td>light → electrical</td></tr>
<tr><td>Ball falling</td><td>gravitational potential → kinetic</td></tr>
<tr><td>Péligre dam (hydroelectric)</td><td>gravitational potential of water → kinetic → electrical</td></tr></table>
<div class="try"><b>Your turn.</b> A worker pushes a wheelbarrow with a force of 150 N for 20 m. How much work does he do? Where does the energy come from?
<details><summary>Answer</summary>W = F × d = 150 × 20 = 3 000 J. The energy comes from the chemical energy stored in his food, released by respiration in his muscles.</details></div>
<div class="tip"><b>Common mistake:</b> "My weight is 50 kg." That is your mass. Your weight is about 50 × 10 = 500 N. Also, "energy is used up" is not correct: it is transferred to less useful forms, mostly heat in the surroundings.</div>`,
      quiz: [
        ["A bag of rice has a mass of 5 kg. What is its weight on Earth (g = 10 N/kg)?", ["5 N", "0.5 N", "50 N", "500 N"], 2, "W = m × g = 5 × 10 = 50 N."],
        ["An astronaut goes to the Moon. What happens to her mass?", ["It decreases", "It stays the same", "It increases", "It becomes zero"], 1, "Mass is the amount of matter and does not depend on gravity. Her weight decreases."],
        ["A force of 20 N acts 0.5 m from a pivot. What is the moment?", ["40 N m", "10 N m", "20.5 N m", "0.025 N m"], 1, "Moment = F × d = 20 × 0.5 = 10 N m."],
        ["A car moves at constant speed in a straight line. The forces on it are:", ["unbalanced, forward force bigger", "balanced", "zero, there are no forces", "unbalanced, friction bigger"], 1, "Constant speed in a straight line means the driving force equals the resistive forces."],
        ["What is the main energy conversion when a coconut falls from a tree?", ["Kinetic → chemical", "Gravitational potential → kinetic", "Thermal → light", "Electrical → kinetic"], 1, "As it falls, it loses height (potential energy) and gains speed (kinetic energy)."]
      ],
      explain: "Explain the difference between mass and weight, and why a long handle makes it easier to open a heavy gate."
    },
    {
      id: "s9",
      t: "Light and sound",
      s: "Reflection, refraction, dispersion, how we see; vibrations, pitch and loudness",
      goals: [
        "I can state the law of reflection and explain refraction and dispersion.",
        "I can explain how we see objects and colours.",
        "I can explain how sound is made and travels, and link pitch to frequency and loudness to amplitude."
      ],
      body: `<h4>Light</h4>
<p>Light travels in straight lines, very fast (about 300 000 km/s in a vacuum). Light can travel through empty space. <b>Luminous</b> objects give out their own light (the Sun, a flame, a lamp). We see <b>non-luminous</b> objects because light reflects off them into our eyes.</p>
<h4>Reflection</h4>
<p><b>Law of reflection</b>: the angle of incidence = the angle of reflection. Both angles are measured from the <b>normal</b>, a line drawn at 90° to the surface. Smooth surfaces such as mirrors and calm water give a clear image (regular reflection). Rough surfaces such as paper scatter light in all directions (diffuse reflection).</p>
<h4>Refraction</h4>
<p><b>Refraction</b> is the bending of light when it passes from one material into another, because its speed changes. Going from air into water or glass, light slows down and bends <b>towards</b> the normal. Going from water or glass into air, it speeds up and bends <b>away</b> from the normal.</p>
<div class="ex"><b>Example 1: Fishing with a spear</b><br>A fish in clear water looks closer to the surface than it really is, because light from the fish bends away from the normal as it leaves the water. Experienced fishermen aim <b>below</b> where the fish appears. A straw in a glass of water looks bent for the same reason.</div>
<h4>Dispersion and colour</h4>
<p>White light is a mixture of colours: <b>red, orange, yellow, green, blue, indigo, violet</b>. A prism splits white light into this spectrum because each colour refracts by a different amount (violet the most, red the least). This is <b>dispersion</b>. A rainbow after an afternoon shower forms when sunlight is refracted, reflected and dispersed by raindrops.</p>
<p>An object looks a certain colour because it reflects that colour and absorbs the others. A ripe mango looks yellow-orange because it reflects yellow and orange light. A white shirt reflects all colours; a black car absorbs almost all of them (so it gets hotter in the sun).</p>
<h4>How we see</h4>
<p>Light from an object enters the eye through the <b>pupil</b>. The <b>lens</b> (with the cornea) refracts it to form an image on the <b>retina</b>. Cells in the retina send signals along the <b>optic nerve</b> to the brain. The <b>iris</b> changes the pupil size: small in bright light, large in dim light.</p>
<h4>Sound</h4>
<p>Sound is made by <b>vibrations</b>. The vibrating object pushes the air particles, which pass the vibration on as a wave. Sound needs a medium (solid, liquid or gas); it <b>cannot</b> travel through a vacuum. It travels at about 340 m/s in air, faster in water (about 1 500 m/s) and faster still in solids.</p>
<table><tr><th>Property</th><th>Depends on</th><th>Example</th></tr>
<tr><td>Pitch (high or low)</td><td><b>Frequency</b>: number of vibrations per second, in hertz (Hz)</td><td>A small, tight drum skin or a thin guitar string gives a high pitch</td></tr>
<tr><td>Loudness</td><td><b>Amplitude</b>: size of the vibration</td><td>Hitting a drum harder makes a louder sound</td></tr></table>
<p>Humans hear roughly 20 Hz to 20 000 Hz. Sound above 20 000 Hz is <b>ultrasound</b> (used in medical scans). An <b>echo</b> is reflected sound.</p>
<div class="ex"><b>Example 2: Lightning and thunder</b><br>During a storm you see the lightning before you hear the thunder, because light is much faster than sound. If the thunder comes 3 seconds later, the storm is about 340 × 3 = 1 020 m, roughly 1 km, away.</div>
<div class="try"><b>Your turn.</b> At a rara band, a musician plays a bamboo vaksen. How could he make a note with a higher pitch? How could he make it louder?
<details><summary>Answer</summary>Higher pitch: use a shorter vaksen (a shorter air column vibrates at a higher frequency). Louder: blow harder, which makes vibrations with a bigger amplitude.</details></div>
<div class="tip"><b>Common mistake:</b> "We see because light comes out of our eyes." Light enters our eyes from objects. And "loud sounds are high-pitched" is wrong: loudness depends on amplitude, pitch depends on frequency. A deep bass drum can be very loud.</div>`,
      quiz: [
        ["A light ray hits a mirror at an angle of incidence of 35°. What is the angle of reflection?", ["55°", "35°", "70°", "90°"], 1, "Law of reflection: angle of incidence = angle of reflection."],
        ["Why does a straw look bent in a glass of water?", ["Reflection", "Refraction", "Dispersion", "Diffusion"], 1, "Light changes speed and bends as it passes from water into air."],
        ["A red shirt seen in white light looks red because it:", ["absorbs red light", "reflects red light and absorbs other colours", "makes red light", "reflects all colours"], 1, "The colour we see is the colour reflected into our eyes."],
        ["Why can astronauts on the Moon not hear each other directly?", ["Sound is too slow there", "There is no air (medium) to carry sound", "Their ears stop working", "The Moon is too cold"], 1, "Sound needs particles to travel; the Moon has almost no atmosphere."],
        ["A sound wave has a higher frequency than before. The sound will be:", ["louder", "quieter", "higher in pitch", "lower in pitch"], 2, "Higher frequency means more vibrations per second, so a higher pitch."]
      ],
      explain: "Explain how a rainbow forms after rain, and why you see lightning before you hear thunder."
    },
    {
      id: "s10",
      t: "Electricity",
      s: "Circuits, current, voltage, resistance, series and parallel, safety and cost",
      goals: [
        "I can draw simple circuits and measure current and voltage correctly.",
        "I can use V = IR and compare series and parallel circuits.",
        "I can explain electrical safety and calculate the cost of electrical energy."
      ],
      body: `<p>An electric <b>circuit</b> is a complete loop that lets charge flow from one terminal of a cell or battery, through components, back to the other terminal. If there is a gap (open switch, broken wire) the current stops.</p>
<table>
<tr><th>Quantity</th><th>Meaning</th><th>Unit</th><th>Measured with</th></tr>
<tr><td>Current (I)</td><td>Rate of flow of charge</td><td>ampere (A)</td><td>Ammeter, connected in <b>series</b></td></tr>
<tr><td>Voltage (V)</td><td>The "push" that drives the current; energy given to each unit of charge</td><td>volt (V)</td><td>Voltmeter, connected in <b>parallel</b> across the component</td></tr>
<tr><td>Resistance (R)</td><td>How much a component opposes the current</td><td>ohm (Ω)</td><td>Calculated from V and I</td></tr>
</table>
<p><b>V = I × R</b>. So I = V ÷ R and R = V ÷ I.</p>
<div class="ex"><b>Example 1: Using V = IR</b><br>A torch bulb has a resistance of 6 Ω and is connected to a 3 V battery. Current: I = V ÷ R = 3 ÷ 6 = 0.5 A. If the battery is replaced by a 6 V one, I = 6 ÷ 6 = 1 A: double the voltage, double the current (for the same resistance).</div>
<h4>Series and parallel</h4>
<table>
<tr><th></th><th>Series (one loop)</th><th>Parallel (several branches)</th></tr>
<tr><td>Current</td><td>Same everywhere in the loop</td><td>Splits between branches; total = sum of branch currents</td></tr>
<tr><td>Voltage</td><td>Shared between components</td><td>Same across each branch</td></tr>
<tr><td>Adding more bulbs</td><td>All bulbs get dimmer</td><td>Each bulb stays just as bright</td></tr>
<tr><td>One bulb breaks</td><td>All go out</td><td>Others stay on</td></tr>
<tr><td>Total resistance</td><td>R = R<sub>1</sub> + R<sub>2</sub> + ...</td><td>Less than the smallest single resistance</td></tr>
</table>
<p>Houses are wired in <b>parallel</b> so each appliance gets the full voltage and can be switched on and off separately. Some cheap decorative light strings are in series: when one bulb fails, the whole string goes dark.</p>
<h4>Electrical safety</h4>
<ul>
<li>Never touch switches or sockets with wet hands: water lowers your skin's resistance, so a dangerous current can flow through your body.</li>
<li>A <b>fuse</b> or <b>circuit breaker</b> cuts the circuit if the current is too high, preventing overheating and fires.</li>
<li>The <b>earth wire</b> carries current safely to the ground if a metal case becomes live.</li>
<li>Do not overload a socket or multi-plug; do not use damaged cables; stay away from fallen power lines after a hurricane.</li>
<li>Never connect wires illegally to street lines ("prise"): it causes deadly shocks and fires.</li>
</ul>
<h4>Energy cost</h4>
<p>Power (P) is how fast energy is used, in watts (W) or kilowatts (kW). <b>Energy (kWh) = power (kW) × time (h)</b>. <b>Cost = energy (kWh) × price per kWh</b>.</p>
<div class="ex"><b>Example 2: A fan on a hot night</b><br>A 50 W fan runs for 8 hours. 50 W = 0.05 kW. Energy = 0.05 × 8 = 0.4 kWh. If electricity costs 15 gourdes per kWh, cost = 0.4 × 15 = 6 gourdes per night. A 1 000 W iron used for just 1 hour uses 1 kWh: more than 2 nights of fan.</div>
<div class="try"><b>Your turn.</b> Two identical lamps are connected in parallel to a 12 V battery. Each lamp has a resistance of 24 Ω. (a) What is the voltage across each lamp? (b) What is the current in each lamp? (c) What is the total current from the battery?
<details><summary>Answer</summary>(a) 12 V each (parallel: same voltage across each branch). (b) I = V ÷ R = 12 ÷ 24 = 0.5 A. (c) 0.5 + 0.5 = 1 A.</details></div>
<div class="tip"><b>Common mistake:</b> "Current gets used up as it goes round the circuit." The current is the same before and after a bulb in series; what the bulb uses is <b>energy</b>, which it changes into light and heat. Also, an ammeter goes in series, a voltmeter in parallel: mixing them up gives wrong readings and can damage the meter.</div>`,
      quiz: [
        ["How should an ammeter be connected?", ["In parallel across the bulb", "In series with the bulb", "Either way", "Only to the switch"], 1, "An ammeter measures the current flowing through it, so it goes in series."],
        ["A 12 V battery drives a current of 2 A through a resistor. What is its resistance?", ["24 Ω", "6 Ω", "10 Ω", "14 Ω"], 1, "R = V ÷ I = 12 ÷ 2 = 6 Ω."],
        ["Why are homes wired in parallel?", ["It uses less wire", "Each appliance gets the full voltage and can be switched separately", "The current is the same everywhere", "It increases the total resistance"], 1, "In parallel each branch has the full supply voltage and works independently."],
        ["A 2 kW water heater is on for 3 hours. How much energy does it use?", ["6 kWh", "1.5 kWh", "5 kWh", "0.67 kWh"], 0, "Energy = P × t = 2 kW × 3 h = 6 kWh."],
        ["What is the job of a fuse?", ["To increase the current", "To store electricity", "To break the circuit if the current gets too large", "To make the lamp brighter"], 2, "The fuse wire melts if the current is too high, preventing fires."]
      ],
      explain: "Explain the difference between series and parallel circuits, and say which one you would choose to light a house and why."
    }
  ]
};
