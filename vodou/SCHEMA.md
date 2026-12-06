# Vodou page — data format (desalin.org/vodou)

Files: vodou/data/<lang>/<part>.js, lang = en (master) | fr | ht | es | pt, part = H (history) | S (society) | P (practice).
```js
DATA.vodou_H = {
  // H: eras of a timeline.  S: domains of Haitian life.  P: elements of the religion (lwa, nanchon, ritual objects…)
  blocks: [ {
    id: "h1",                         // H: h1..  S: s_language, s_land…  P: p_legba, p_rada…
    name: "Title", years: "before 1492",           // years optional (H mainly)
    summary: `HTML 120-250 words`,
    links: [                           // the precise connections ("minute links"), 4-12 per block
      { what: "Short headline of the link", detail: "1-3 sentences explaining it", src: ["H3", "H7"] }
    ],
    people: ["dessalines"],            // optional, ids from /home/claude/desalin/histoire/data/en/*.js only
    see: ["s_politics"]                // optional cross-references to block ids in any part
  } ],
  sources: [ { id: "H3", cite: "Author, Title (Publisher, Year), p. 45", url: "https://…" } ]   // url optional
};
```
Rules
- Research-backed: every link has at least one source. Prefer peer-reviewed scholarship and recognized books
  (e.g. Métraux 1958, Deren 1953, Price-Mars 1928, Hurbon, Ramsey 2011, McAlister 2002, Brown 1991, Cosentino 1995,
  Desmangles 1992, Bellegarde-Smith, Michel, Geggus, Dubois, Fick), official texts (laws, decrees, constitutions),
  UNESCO/UN documents, and quality journalism for recent events. Cite page numbers when known. URLs only if you opened
  them (WebFetch/WebSearch); books may be cited without URL. Never invent a source or a quotation.
- Mark scholarly debates and uncertainty (e.g. Bois Caïman's historicity, extent of Taíno survivals, numbers of practitioners).
- Respectful and neutral: describe beliefs as practitioners understand them, show persecution and political misuse honestly,
  correct common myths (e.g. "pact with the devil", Hollywood "voodoo dolls", zombie sensationalism) with evidence.
- Source ids are prefixed by part (H1.., S1.., P1..) so the three parts never clash.
- Backtick strings only for HTML; never a backtick or "${" in text. Validate: node tools/check-vodou.js
