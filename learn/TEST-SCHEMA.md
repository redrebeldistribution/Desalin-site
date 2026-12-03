# Placement test data (7th-grade level = Singapore Secondary 1)

Files: learn/data/<lang>/test-<section>.js with lang = fr | ht | en, section = math | lang | sci | world.

```js
DATA.test_math = {
  skills: { M1: "Integers and order of operations", ... },   // localized skill names
  passages: { P1: `HTML passage` },                             // optional (reading texts, a source to analyse)
  items: [
    { id: "tm1", skill: "M1", q: "Question text", o: ["A", "B", "C", "D"], a: 2, p: "P1" /* optional passage id */ },
  ],
  writing: "Writing prompt"                                     // language section only
};
```
Rules
- Diagnostic test, NOT a lesson: no explanations shown, no hints. Exactly one correct option, 4 options, plausible
  distractors built from typical mistakes (so wrong answers reveal the misconception). Vary the correct position.
- Same item ids, skills, numbers and answer positions in fr/ht/en for math, sci and world (translate faithfully).
  Language section is native per language (ids tlfr1.., tlht1.., tlen1..) but uses the same skill codes L1..L8.
- Level: what a strong student should know at the END of 7th grade (Singapore Secondary 1), mixing easy, medium and hard
  in each skill (roughly 1 easy, 1 medium, 1 hard).
- French: standard French. Kreyòl: standard IPN orthography, natural as a Haitian teacher would write it.
- Backtick strings only for passages; never put a backtick or "${" in text. Validate: node tools/check-test.js
