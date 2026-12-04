# Topic sections (culture, cuisine, Haiti in the world) — data format

Files: sujets/data/<lang>/<kind>.js, lang = fr | ht | en | es | pt, kind = culture | cuisine | monde.
```js
DATA.topic_culture = {
  title: "Haitian culture", sub: "One line under the title",
  sections: [ { id: "music", name: "Music", intro: `HTML 60-120 words` } ],
  items: [ {
    id: "kompa",                 // same ids in all languages
    section: "music",
    title: "Kompa", sub: "One line", year: "1955",   // year/period text, optional
    body: `HTML 120-250 words`,
    facts: ["Short fact 1", "Short fact 2"],          // 2-5
    people: ["dessalines"],                            // ids from /home/claude/desalin/histoire/data/en/*.js only, optional
    links: [ { label: "UNESCO", url: "https://..." } ], // only URLs you verified with WebFetch/WebSearch; else []
    recipe: { serves: "4-6", time: "2 h", ingredients: ["…"], steps: ["…"] }   // cuisine only, optional
  } ]
};
```
Rules: accurate, respectful, neutral on religion and politics; mark tradition/uncertainty. Same ids, years and urls in every language.
Kreyòl: IPN orthography. Spanish: neutral Latin-American Spanish. Portuguese: Brazilian Portuguese.
Backtick strings only for HTML; never a backtick or "${" in text. Validate: node tools/check-topics.js
