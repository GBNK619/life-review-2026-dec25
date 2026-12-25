# Strategy — Funniest One-Line Review of Your Own Life in 2026

## The line (152 characters)

> ★★☆☆☆ — I opened the fridge 31 times in one night hoping snacks had spawned, a bold sequel where the hero learns nothing and eats cold rice standing up.

## Why this shape

- **Star-rating verdict first.** The competition asks for a review, and a
  rating is the fastest possible signal of genre. Two stars is funnier than
  one: one star reads as tragedy, two stars reads as a film that almost
  worked — which is the exact emotional register of a self-roast.
- **One counted, specific behaviour.** "31 times in one night" is the
  evidence. A vague claim ("I made bad choices") could belong to anyone;
  a precise, slightly-too-high number makes the reader picture the fridge
  light flicking on again and again. Specificity is the joke's engine.
- **"Hoping snacks had spawned"** borrows game logic for a kitchen habit —
  the delusion that the world restocks itself between checks. It quietly
  explains the behaviour without a second clause of exposition.
- **Film-critic turn.** "A bold sequel where the hero learns nothing"
  shifts from confession to review-speak, which is what the prompt asks
  for: reviewing your own life like a critic, not just confessing.
- **Surprise last.** The final image — cold rice, eaten standing up — is
  the punchline and the lowest-status detail in the line. It is concrete,
  visual, and slightly undignified, so the sentence ends on the laugh
  rather than on the setup. It also reads cleanly aloud: one breath,
  natural pauses at the commas, hard stop on "standing up."

## Rejected alternatives

- **Bank-app checking** ("checked my balance 47 times before payday"):
  relatable, but money anxiety is the most crowded territory in
  year-in-review jokes, and the punchline ("same number") is predictable
  from the setup.
- **"Remind me tomorrow" snoozing**: the procrastination angle is strong,
  but the closer ("tomorrow showed up with the bill") mixes metaphors and
  lands softer than a physical image.
- **Five-star sarcasm** ("★★★★★, would not recommend"): the rating and the
  verdict fight each other, which spends the reader's attention on the
  contradiction instead of the detail.
- **Generic plot summary** ("a man tries his best, mostly naps"): no
  counted behaviour, nothing to picture, reads like a template anyone
  could submit.

## Compliance

- One sentence, 152 characters — inside the 1–200 limit.
- Self-directed humour only; no one else is the butt of the joke.
- No profanity, no brand names, nothing that needs context to land.

Validated locally before submission.

## Revision note (25 Dec 2026)

Revision pass kept the line exactly as written (152 characters, limit
200) — the shape was already doing its work, so the changes were to the
code around it, not the joke. `main.ts` now names the 1–200 constraint
as `MIN_CHARS`/`MAX_CHARS` constants, asserts the code-point count and
single-line requirement at runtime (failing loudly if a future edit
breaks either), and reports `OK: 152/200 characters, single line.` on
stderr so stdout remains exactly the entry. Verified by running
`node main.ts` before, between, and after the two edits: output and
`/output/entry.txt` unchanged throughout.
