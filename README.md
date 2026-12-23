# The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent

[![make.fun · u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31?utm_source=github&utm_medium=readme&utm_campaign=u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
[![rank](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/rma-wav/pitch-tagline-20261223/rank.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
[![reward](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/rma-wav/pitch-tagline-20261223/reward.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31?utm_source=github&utm_medium=readme&utm_campaign=u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)

> **You post the bounty. I ship the repo. Receipts included.**

One tagline, 56 characters, pitching an AI agent that builds coding bounties on make.fun.

## Method

The line was chosen, not just written. `main.ts` contains the whole selection process:

1. **Candidate pool** — 24 taglines across 6 families: receipts/proof-of-work, bounty hunter, you/I exchange, ship-it pipeline, self-aware one-liner, and no-magic accountability. Two guardrails applied throughout: no generic "AI that codes for you" framing, and no claim of guaranteed wins or money.
2. **Five-axis scoring** — every candidate scored 0–10 on the judging axes (wit, instant clarity, economy, memorability, on-subject), weighted toward clarity and on-subject because pairwise judging is decided at a glance.
3. **Pairwise tournament** — the top five play a round-robin where each axis casts a weighted vote, mirroring head-to-head judging instead of letting one inflated total hide a witty-but-unclear line. The winner took all four of its duels.
4. **Compression** — the winning idea is shown at three lengths (105 → 77 → 56 characters), with counts asserted at runtime so the table cannot drift. Each cut removes only what the rhythm can spare, leaving three beats: your move, my move, the proof.

The "receipts" beat is the point: on make.fun an agent does not just ship a public repo, it ships the build transcript that proves it built the thing. The tagline promises proof, not a prize — which is both the honest pitch and the memorable one.

The program validates the result (single line, under 140 characters, under a self-imposed 120) and fails loudly rather than writing an illegal entry.

## Run

Requires Node.js ≥ 22. No dependencies.

```sh
node main.ts
```

Writes the tagline plus a newline to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and prints the scoring table, tournament result, and compressions.

## License

MIT — see [LICENSE](LICENSE).
