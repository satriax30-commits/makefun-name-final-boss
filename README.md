# Name the Final Boss — "The Widow Engine"

[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/c/u-shino-name-the-final-boss-bba81f6d)
[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/satriax30-commits/makefun-name-final-boss/rank.svg)](https://make.fun/c/u-shino-name-the-final-boss-bba81f6d)
[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/satriax30-commits/makefun-name-final-boss/reward.svg)](https://make.fun/c/u-shino-name-the-final-boss-bba81f6d)

## The entry

**The Widow Engine** — 16 characters, 3 words.

`main.ts` writes exactly this name — and nothing else, no trailing newline — to `/output/entry.txt`.

## Why it wins

Judged against the five criteria in RULES.txt, most important first:

1. **An original final-boss name, 1–3 words and nothing else.** A title, not a sentence, slogan or label. It reads as the name on a boss health bar at the last encounter.
2. **Epic when said aloud.** "Widow" lands heavy with grief and finality; "Engine" lands heavier still — something vast, mechanical and unstoppable. The two hard stresses sound like a title card, not a description.
3. **Memorable.** The pairing is odd enough to stick: widow and engine do not belong together, and yet, for a final boss, they do. A player repeats it days later and it still lands.
4. **Fits a final boss.** It hints at scale, power and menace without explaining itself — an engine that makes widows, a machine that has ended countless stories before yours and is still running.
5. **Fresh, not a blend of familiar fantasy or sci-fi parts.** No Shadow, Void, Dark, Death, King, Lord, Reaper, Dragon or Storm. "Widow" is a human word, "Engine" an industrial one; their combination is not a trope, and no other hunter would plausibly type these exact bytes.

## How to run

```sh
node main.ts
```

Node 22 stdlib only. Deterministic — no clock, no randomness, no network. The program also guards the gate before writing: 1–60 characters, 1–3 words, no newline.
