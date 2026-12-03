# Lesson data format (desalin.org/learn)

One file per subject per language: `learn/data/<lang>/<subject>.js`, lang = fr | ht | en,
subject = math | lang | sci | world | ai | biz | proj. Plain JavaScript, no imports:

```js
DATA.math = {
  units: [
    {
      id: "m1",                 // SAME id in fr/ht/en for math, sci, world (m1..m10, s1..s10, w1..w10).
                                // lang subject: "lfr1".., "lht1".., "len1".. (native per language)
      t: "Lesson title",
      s: "One-line subtitle",
      goals: ["I can ...", "I can ..."],   // 2-3 learning goals ("success criteria")
      body: `HTML string`,       // the lesson. Allowed tags: p, b, i, ul, ol, li, h4, table, tr, th, td, br, sup, sub,
                                 // and these classes: <div class="ex"> worked example, <div class="try"> faded example
                                 // ("your turn", answer hidden in <details><summary>…</summary>…</details>),
                                 // <div class="tip"> tip/common mistake, <div class="bar"> bar model (see below)
      quiz: [                    // 5 questions (exactly one correct option each)
        ["Question", ["option A", "option B", "option C", "option D"], 1, "Why the answer is right"]
      ],
      explain: "Prompt for the student to explain the idea in their own words"
    }
  ]
};
```

Bar model (math, Singapore style): `<div class="bar"><span style="flex:3">3 parts = 24</span><span style="flex:1" class="b2">?</span></div>`
renders as a row of proportional boxes. Use for ratio/percentage/word problems.

Rules
- Content must be factually correct. Ages 13-14, clear short sentences, no fluff.
- Use backtick template strings for body; do not use backticks or `${` inside the text.
- Quiz: answer index (0-based) must point at the one correct option; vary its position.
- French: standard French as taught in Haitian schools. Kreyòl: standard Haitian Creole orthography
  (IPN spelling: "ou", "yo", "nan", "pou", "ki", "sa", "konsa", "egzanp", "repons", accents è/ò only),
  natural sentences a Haitian teacher would write, math/science terms in common Haitian school usage.
- Validate with: node tools/check.js
