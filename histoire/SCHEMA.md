# Who's who of Haitian history — data format

Files: histoire/data/<lang>/<part>.js, lang = fr | ht | en, part = A | B | C | D | E.
Each file:
```js
DATA.hist_A = {
  eras: [ { id: "A1", name: "Taíno Ayiti", years: "before 1492", summary: `HTML, 120-200 words: what happened, why, and how it leads to the next era` } ],
  people: [ {
    id: "anacaona",                 // MUST use the id from the master list below
    name: "Anacaona", also: "other names / Kreyòl spelling", born: "c. 1474", died: "1503", place: "Jaragua",
    era: "A1", tags: ["liberator"|"leader"|"woman"|"culture"|"foreign"|"resistance"|"intellectual"|"religious"],
    role: "One line: who they were",
    bio: `HTML, 150-300 words, plain facts, what they did and why it mattered`,
    did: ["Key action 1 (with year)", "Key action 2"],
    links: [ ["caonabo", "husband"], ["ovando", "executed by"] ]   // ids from the master list, relation in the file's language
  } ],
  events: [ { y: "1492", t: "What happened (one sentence)", who: ["colomb"] } ]
};
```
Rules: accurate, neutral, sourced from mainstream history (state uncertainty: "c.", "according to tradition"); for disputed or political
modern topics describe facts and what supporters and critics say, no verdicts. No long quotations. Backtick strings only for HTML;
never a backtick or "${" in text. Same ids, dates and links in fr/ht/en. Kreyòl: IPN orthography, natural.

## Master id list (link only to these ids)
A (before 1492 - 1791): anacaona, caonabo, guarionex, enriquillo, hatuey, colomb (Christopher Columbus), lascasas (Bartolomé de las Casas), ovando (Nicolás de Ovando), ogeron (Bertrand d'Ogeron), makandal (François Makandal), oge (Vincent Ogé), chavannes (Jean-Baptiste Chavannes), raimond (Julien Raimond)
B (1791 - 1806): boukman (Dutty Boukman), fatiman (Cécile Fatiman), romaine (Romaine-la-Prophétesse), jeanfrancois (Jean-François Papillon), biassou (Georges Biassou), sonthonax (Léger-Félicité Sonthonax), polverel (Étienne Polverel), toussaint (Toussaint Louverture), suzanne (Suzanne Simon Baptiste Louverture), moise (General Moïse), rigaud (André Rigaud), dessalines, felicite (Marie-Claire Heureuse Félicité), christophe (Henri Christophe — whole life incl. kingdom), petion (Alexandre Pétion — whole life incl. presidency), leclerc (Charles Leclerc), rochambeau (Donatien de Rochambeau), napoleon (Napoleon Bonaparte), belair_s (Sanité Bélair), belair_c (Charles Bélair), lamartiniere (Marie-Jeanne Lamartinière), capois (François Capois, Capois-La-Mort), flon (Catherine Flon), boisrond (Louis Boisrond-Tonnerre), geffrard_n (Nicolas Geffrard), clervaux (Augustin Clervaux), defilee (Dédée Bazile, Défilée)
C (1806 - 1915): coidavid (Marie-Louise Coidavid), boyer (Jean-Pierre Boyer), bolivar (Simón Bolívar), goman, acaau (Louis Jean-Jacques Acaau), riviere (Charles Rivière-Hérard), duarte (Juan Pablo Duarte), soulouque (Faustin Soulouque), geffrard_f (Fabre Geffrard), salnave (Sylvain Salnave), salomon (Lysius Salomon), firmin (Anténor Firmin), janvier (Louis-Joseph Janvier), hyppolite_f (Florvil Hyppolite), nordalexis (Nord Alexis), durand (Oswald Durand), lherisson (Justin Lhérisson), sam (Vilbrun Guillaume Sam)
D (1915 - 1986): peralte (Charlemagne Péralte), batraville (Benoît Batraville), dartiguenave (Philippe Sudre Dartiguenave), borno (Louis Borno), pricemars (Jean Price-Mars), vincent (Sténio Vincent), roumain (Jacques Roumain), trujillo (Rafael Trujillo), lescot (Élie Lescot), estime (Dumarsais Estimé), garoute (Alice Garoute), sylvain (Madeleine Sylvain-Bouchereau), fignole (Daniel Fignolé), dejoie (Louis Déjoie), magloire (Paul Magloire), alexis (Jacques Stephen Alexis), hyppolite_h (Hector Hyppolite), duvalier_f (François Duvalier), duvalier_jc (Jean-Claude Duvalier)
E (1986 - today): namphy (Henri Namphy), manigat (Leslie Manigat), avril (Prosper Avril), trouillot (Ertha Pascal-Trouillot), aristide (Jean-Bertrand Aristide), cedras (Raoul Cédras), preval (René Préval), werleigh (Claudette Werleigh), latortue (Gérard Latortue), pierrelouis (Michèle Pierre-Louis), martelly (Michel Martelly), privert (Jocelerme Privert), jmoise (Jovenel Moïse), henry (Ariel Henry), conille (Garry Conille), filsaime (Alix Didier Fils-Aimé), franketienne (Frankétienne), danticat (Edwidge Danticat)
(Agent E may add other people who matter for 2024-2026 with new ids prefixed e_ .)
