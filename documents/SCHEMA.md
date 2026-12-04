# Haitian documents archive — data format

Files: documents/data/<lang>/<part>.js, lang = fr | ht | en, part = K1 | K2 | L | F.
```js
DATA.docs_K1 = {
  groups: [ { id: "const", name: "Constitutions", intro: `HTML, 60-120 words` } ],   // group ids: const, codes, founding, treaties, symbols
  docs: [ {
    id: "c1805",                      // unique, stable, same in all languages
    group: "const",
    title: "Imperial Constitution of Haiti",
    date: "20 May 1805",  year: 1805,
    by: "Jean-Jacques Dessalines and his generals",        // who made / signed it
    status: "repealed" | "in force" | "partly in force" | "historical",
    summary: `HTML, 120-250 words: context, what it says, why it matters, what replaced it`,
    key: ["Key provision 1 (article number if known)", "Key provision 2"],   // 3-7 items
    people: ["dessalines", "christophe"],   // ids from the who's who master list in /home/claude/desalin/histoire/SCHEMA.md (only those ids)
    links: [ { label: "Full text (French)", url: "https://...", kind: "text" | "scan" | "info", lang: "fr" } ]
  } ]
};
```
Rules
- EVERY url must be checked with WebFetch (or WebSearch result) and must open a page that really holds that document
  (full text, scan, or authoritative description). Prefer: Wikisource, Digital Library of the Caribbean (dloc.com),
  Gallica (BnF), Georgetown Political Database of the Americas, official Haitian government/parliament sites, UN/OAS,
  university archives, Wikipedia only as "info". If no reliable link is found, use links: [] — never invent a URL.
- Facts accurate and neutral; mark uncertainty. Same ids, dates, people and urls in fr/ht/en (labels translated).
- Kreyòl in IPN orthography, natural. Backtick strings only for HTML; never a backtick or "${" in text.
- Validate: node tools/check-docs.js
