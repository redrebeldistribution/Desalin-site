# Speeches of Haiti — data format (desalin.org/discours)

Files: discours/data/<lang>/<part>.js, lang = en (master) | fr | ht | es | pt; part = S1 (1791-1806) | S2 (1806-1915) | S3 (1915-1986) | S4 (1986-today).
```js
DATA.speech_S1 = {
  speeches: [ {
    id: "dessalines_1804_01_01",          // same in every language
    year: 1804, date: "1 January 1804", place: "Gonaïves",
    speaker: "dessalines",                 // id from the who's who (/home/claude/desalin/histoire/data/en/*.js); "" if none
    speakerName: "Jean-Jacques Dessalines", // display name (use for people not in the who's who, e.g. Pope John Paul II)
    kind: "speech" | "proclamation" | "address" | "letter" | "oath" | "sermon" | "radio" | "lecture",
    title: "Proclamation to the people of Haiti",
    context: `HTML 60-150 words: what was happening, who heard it`,
    summary: `HTML 120-250 words: what was said, in your own words`,
    key: ["Key point 1", "Key point 2"],                 // 3-6
    quote: { text: "exact words in the original language", lang: "fr", tr: "translation in this file's language" },  // optional
    why: `HTML 60-150 words: why it matters, its consequences, how it is remembered`,
    rights: "public domain" | "protected",            // published before 1929 → public domain
    links: [ { label: "Full text (French), Wikisource", url: "https://…", kind: "text" | "scan" | "audio" | "video" | "info" } ],
    note: "optional: authorship debate, e.g. written by Boisrond-Tonnerre; authenticity; tradition"
  } ]
};
```
Rules
- Accuracy first. Every speech must really exist; date, place and speaker verified (WebSearch/WebFetch). Mark tradition and
  disputed authenticity (e.g. Bois Caïman prayer known only from later accounts; Toussaint's "tree of liberty" words reported).
- Quotes: only words you verified in a reliable source; keep them SHORT (one sentence, max ~25 words for public-domain texts,
  max 15 words for "protected" ones). Never reproduce long passages; summarise in your own words. If unsure of exact wording, omit the quote.
- Links: only URLs you opened or saw in search results (Wikisource, Gallica, dloc.com, BnF, official sites, archives, UN, university pages,
  reputable press, YouTube/Radio archives for recordings). Never invent a URL.
- Neutral on politics; for controversial speeches (e.g. Aristide 27 Sept 1991) state what was said and how supporters and critics read it.
- Backtick strings only for HTML; never a backtick or "${" in text. Validate: node tools/check-speeches.js
