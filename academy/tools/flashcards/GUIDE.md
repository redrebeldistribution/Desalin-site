# Build your own tool — Spaced-repetition flashcards (French, Spanish, Kreyòl)

**Why:** remembering vocabulary works best when you review a word just before you'd forget it (spaced repetition). Subscription apps do this; you'll build your own.

**Rule you'll code:** each card has a *box* from 1 to 5. Correct → move up one box. Wrong → back to box 1. Box 1 is reviewed every day, box 2 every 2 days, box 3 every 4, box 4 every 8, box 5 every 16 (the Leitner system).

## Steps (3 sessions)
1. **Data:** a card is `{front, back, box, due}`. Save the list with `localStorage.setItem('cards', JSON.stringify(cards))`.
2. **Add cards:** a form with two inputs. Start with this week's 10 French words from your Academy plan.
3. **Review:** show only cards where `due <= today`. Show the front, then "Show answer", then "I knew it" / "I didn't".
4. **Schedule:** write `nextDue(box)` that returns today + 1, 2, 4, 8 or 16 days.
5. **Stretch:** add a button that reads the word aloud with `speechSynthesis` in French (`fr-FR`) or Spanish (`es-ES`); export and import cards as a file.

Start from `starter.html` — the self-checks tell you when `nextDue` and `grade` work.
