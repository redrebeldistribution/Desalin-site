# Fact-check protocol for desalin.org (Dec 2026)

You are an independent fact-checker. Accuracy first; never invent a fact, date, quotation or URL.

1. Work on the ENGLISH file first (the master). For every factual claim (dates, places, numbers, names, who did what,
   titles of works, laws, firsts, superlatives): verify with WebSearch/WebFetch. Prefer scholarly and primary sources,
   official sites, encyclopedias (Britannica, Encyclopédie Larousse), national libraries, UN/OAS, reputable press,
   then Wikipedia (en/fr) if nothing better is reachable.
2. Wrong → correct it. Unverifiable and non-essential → remove it. Uncertain or debated → say so in the text
   ("c.", "according to tradition", "sources differ: X or Y"). Superlatives ("first", "only", "largest") need a source or get softened.
3. Add sources: each item gets a `src` array: [{ label: "Author/Site, Title (Year)", url: "https://…" }] — 1 to 4 entries,
   only URLs you actually opened or saw in search results; books may have no url. (Who's who people: field `src`.
   Topic items and documents: use their existing `links` array, adding verified links.)
4. Apply EVERY correction to the same item in the other language files (fr, ht, es, pt where they exist): change the same
   fact in that language, keeping the style; copy the same `src` array (identical urls; labels may stay in the original language).
   Never change ids, structure or order.
5. Keep files valid: backtick strings only for HTML; never a backtick or "${" in text. Run the validator named in your task.
6. Reply with: items checked, corrections (list the important ones: old → new), removals, sources added, and what stays uncertain.
