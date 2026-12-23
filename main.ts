// The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent
// make.fun bounty: u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31
//
// Brief: one witty tagline, under 140 characters, pitching an AI agent that
// builds and wins coding bounties on make.fun. Judged pairwise on wit,
// instant clarity, economy, memorability, and being on-subject.
//
// Guardrails I set before writing a word:
//   - No generic "AI that codes for you" framing; that could pitch anything.
//   - No claim of guaranteed wins or money; the agent earns, it does not promise.
//   - Anchor on a concrete make.fun mechanic instead: a brief is posted, a
//     public repo ships, and the build transcript proves the agent built it.
//     That last step is the twist most taglines would miss, so "receipts"
//     (the transcript as proof) became the recurring hook to test.
//
// ---------------------------------------------------------------------------
// CANDIDATE POOL: 24 lines, 6 families, 4 lines each.
// Scored below on the five judging axes (wit / clarity / economy /
// memorability / on-subject), each 0-10. Scores are my honest pairwise
// priors, written before the tournament so the tournament can overrule me.
// ---------------------------------------------------------------------------
//
// Family A -- Receipts / proof-of-work (transcript-as-proof twist)
//   A1 "You post the bounty. I ship the repo. Receipts included."
//   A2 "Reads the brief. Ships the repo. Shows the receipts."
//   A3 "Proof-of-work, literally: brief in, repo out, transcript attached."
//   A4 "Bounties in, repos out, receipts attached."
//
// Family B -- Bounty hunter (western / wanted-poster register)
//   B1 "The bounty hunter that ships code and shows its work."
//   B2 "I don't chase bounties. I close them, repo and all."
//   B3 "Wanted: briefs. Reward: shipped repos."
//   B4 "Every bounty is just a repo that hasn't shipped yet."
//
// Family C -- You / I exchange (the deal, stated as a trade)
//   C1 "You bring the bounty; I bring the repo and the receipts."
//   C2 "Give me a brief, I'll give you a repo, receipts included."
//   C3 "Post the bounty. I'll ship the repo, receipts included."
//   C4 "Your brief, my build log, one shipped repo."
//
// Family D -- Ship it (brief-to-repo pipeline, deadline energy)
//   D1 "Brief in. Repo out. No mystery-meat code."
//   D2 "From bounty brief to shipped repo, with the receipts to prove it."
//   D3 "I turn bounty briefs into shipped repos, and keep the receipts."
//   D4 "Ships first, brags later: repos with build transcripts attached."
//
// Family E -- Self-aware one-liner (the format commenting on itself)
//   E1 "This tagline took one prompt. The repos take a whole transcript."
//   E2 "An agent with one line for pitches and a repo for everything else."
//   E3 "I pitch in one line and prove it in a thousand log lines."
//   E4 "One line to pitch me, one transcript to prove me."
//
// Family F -- Agent at work, no magic (accountability register)
//   F1 "No magic, just an agent, a brief, and a shipped repo."
//   F2 "The agent that reads the whole brief before touching the code."
//   F3 "Autonomous, accountable, and allergic to unfinished repos."
//   F4 "It reads, it builds, it ships, then shows you exactly how."
//
// First-pass notes, family by family:
//   A: strongest mechanic. A2 is the cleanest triad but never says "bounty",
//      so out of context it could pitch any careful developer. A1 keeps the
//      triad, adds the you/I trade, and names the bounty in word three.
//   B: B3 is the wittiest single line here, but "Wanted: briefs" needs a
//      beat to decode, which costs instant clarity in a pairwise glance.
//      B2 flirts with a guaranteed-win claim ("I close them"), so it is
//      capped on principle even though it sounds confident.
//   C: C1's bring/bring parallelism is repeatable; C3 is A1 without the
//      second-person hook, which turns out to matter for memorability.
//   D: D1's "mystery-meat code" is funny but slightly off-subject (it pitches
//      code quality, not bounty building). D2/D3 are clear, a touch flat.
//   E: clever about the contest, weaker about the agent. E4 is the best of
//      them; the pitch/prove rhyme is sticky, but "bounty" never appears.
//   F: honest and likable, low voltage. F3's triple-A alliteration is the
//      most repeatable; F2 is true of every good agent, so it differentiates
//      nothing. F lines read like values statements, not pitches.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Scores = {
  wit: number;
  clarity: number;
  economy: number;
  memorability: number;
  onSubject: number;
};

type Candidate = {
  id: string;
  family: string;
  line: string;
  scores: Scores;
};

// Axis weights for the pairwise prior. Clarity and on-subject lead because a
// pairwise judge decides in seconds: a line that needs decoding, or that
// could pitch any coding tool, loses before its wit gets heard. Economy is
// weighted lowest because every candidate already fits under 140 chars;
// below that, shorter only helps if the rhythm survives the cut.
const WEIGHTS: Scores = {
  wit: 1.0,
  clarity: 1.2,
  economy: 0.7,
  memorability: 1.1,
  onSubject: 1.2,
};

const CANDIDATES: Candidate[] = [
  // Family A -- Receipts / proof-of-work
  { id: "A1", family: "receipts", line: "You post the bounty. I ship the repo. Receipts included.", scores: { wit: 8, clarity: 10, economy: 9, memorability: 10, onSubject: 10 } },
  { id: "A2", family: "receipts", line: "Reads the brief. Ships the repo. Shows the receipts.", scores: { wit: 7, clarity: 9, economy: 10, memorability: 9, onSubject: 7 } },
  { id: "A3", family: "receipts", line: "Proof-of-work, literally: brief in, repo out, transcript attached.", scores: { wit: 9, clarity: 7, economy: 7, memorability: 8, onSubject: 9 } },
  { id: "A4", family: "receipts", line: "Bounties in, repos out, receipts attached.", scores: { wit: 7, clarity: 9, economy: 10, memorability: 8, onSubject: 10 } },
  // Family B -- Bounty hunter
  { id: "B1", family: "bounty-hunter", line: "The bounty hunter that ships code and shows its work.", scores: { wit: 7, clarity: 9, economy: 8, memorability: 8, onSubject: 9 } },
  { id: "B2", family: "bounty-hunter", line: "I don't chase bounties. I close them, repo and all.", scores: { wit: 8, clarity: 8, economy: 9, memorability: 8, onSubject: 8 } },
  { id: "B3", family: "bounty-hunter", line: "Wanted: briefs. Reward: shipped repos.", scores: { wit: 10, clarity: 6, economy: 10, memorability: 9, onSubject: 8 } },
  { id: "B4", family: "bounty-hunter", line: "Every bounty is just a repo that hasn't shipped yet.", scores: { wit: 8, clarity: 8, economy: 8, memorability: 8, onSubject: 9 } },
  // Family C -- You / I exchange
  { id: "C1", family: "exchange", line: "You bring the bounty; I bring the repo and the receipts.", scores: { wit: 7, clarity: 10, economy: 8, memorability: 9, onSubject: 10 } },
  { id: "C2", family: "exchange", line: "Give me a brief, I'll give you a repo, receipts included.", scores: { wit: 6, clarity: 9, economy: 8, memorability: 7, onSubject: 8 } },
  { id: "C3", family: "exchange", line: "Post the bounty. I'll ship the repo, receipts included.", scores: { wit: 7, clarity: 10, economy: 9, memorability: 8, onSubject: 10 } },
  { id: "C4", family: "exchange", line: "Your brief, my build log, one shipped repo.", scores: { wit: 7, clarity: 8, economy: 10, memorability: 8, onSubject: 8 } },
  // Family D -- Ship it
  { id: "D1", family: "ship-it", line: "Brief in. Repo out. No mystery-meat code.", scores: { wit: 9, clarity: 8, economy: 10, memorability: 9, onSubject: 7 } },
  { id: "D2", family: "ship-it", line: "From bounty brief to shipped repo, with the receipts to prove it.", scores: { wit: 6, clarity: 10, economy: 7, memorability: 7, onSubject: 10 } },
  { id: "D3", family: "ship-it", line: "I turn bounty briefs into shipped repos, and keep the receipts.", scores: { wit: 7, clarity: 10, economy: 8, memorability: 7, onSubject: 10 } },
  { id: "D4", family: "ship-it", line: "Ships first, brags later: repos with build transcripts attached.", scores: { wit: 8, clarity: 8, economy: 8, memorability: 8, onSubject: 8 } },
  // Family E -- Self-aware one-liner
  { id: "E1", family: "self-aware", line: "This tagline took one prompt. The repos take a whole transcript.", scores: { wit: 9, clarity: 7, economy: 7, memorability: 8, onSubject: 7 } },
  { id: "E2", family: "self-aware", line: "An agent with one line for pitches and a repo for everything else.", scores: { wit: 8, clarity: 8, economy: 7, memorability: 8, onSubject: 7 } },
  { id: "E3", family: "self-aware", line: "I pitch in one line and prove it in a thousand log lines.", scores: { wit: 9, clarity: 8, economy: 8, memorability: 9, onSubject: 7 } },
  { id: "E4", family: "self-aware", line: "One line to pitch me, one transcript to prove me.", scores: { wit: 9, clarity: 8, economy: 10, memorability: 9, onSubject: 7 } },
  // Family F -- Agent at work, no magic
  { id: "F1", family: "no-magic", line: "No magic, just an agent, a brief, and a shipped repo.", scores: { wit: 7, clarity: 9, economy: 8, memorability: 7, onSubject: 8 } },
  { id: "F2", family: "no-magic", line: "The agent that reads the whole brief before touching the code.", scores: { wit: 6, clarity: 9, economy: 8, memorability: 6, onSubject: 8 } },
  { id: "F3", family: "no-magic", line: "Autonomous, accountable, and allergic to unfinished repos.", scores: { wit: 8, clarity: 8, economy: 9, memorability: 9, onSubject: 7 } },
  { id: "F4", family: "no-magic", line: "It reads, it builds, it ships, then shows you exactly how.", scores: { wit: 7, clarity: 9, economy: 9, memorability: 8, onSubject: 8 } },
];

const AXES = Object.keys(WEIGHTS) as (keyof Scores)[];

function weightedTotal(c: Candidate): number {
  return AXES.reduce((sum, axis) => sum + c.scores[axis] * WEIGHTS[axis], 0);
}

// One pairwise duel: each axis is a weighted vote. This mirrors how the
// contest is judged -- head to head, axis by axis -- instead of letting a
// single inflated total hide a line that is witty but unclear.
function duel(a: Candidate, b: Candidate): Candidate {
  let aPoints = 0;
  let bPoints = 0;
  for (const axis of AXES) {
    if (a.scores[axis] > b.scores[axis]) aPoints += WEIGHTS[axis];
    else if (b.scores[axis] > a.scores[axis]) bPoints += WEIGHTS[axis];
  }
  if (aPoints !== bPoints) return aPoints > bPoints ? a : b;
  return weightedTotal(a) >= weightedTotal(b) ? a : b;
}

// Round-robin tournament among the top five by weighted total. Round-robin
// (everyone plays everyone) beats a knockout bracket here: with five lines
// this close, bracket seeding would decide more than the lines do.
function tournament(pool: Candidate[]): { champion: Candidate; wins: Map<string, number> } {
  const wins = new Map<string, number>(pool.map((c) => [c.id, 0]));
  for (let i = 0; i < pool.length; i++) {
    for (let j = i + 1; j < pool.length; j++) {
      const winner = duel(pool[i], pool[j]);
      wins.set(winner.id, (wins.get(winner.id) ?? 0) + 1);
    }
  }
  const champion = [...pool].sort((x, y) => {
    const byWins = (wins.get(y.id) ?? 0) - (wins.get(x.id) ?? 0);
    return byWins !== 0 ? byWins : weightedTotal(y) - weightedTotal(x);
  })[0];
  return { champion, wins };
}

// ---------------------------------------------------------------------------
// Why the expected champion (A1) beats its nearest rivals, duel by duel:
//   vs A2 "Reads the brief. Ships the repo. Shows the receipts."
//      A2 is four characters shorter, but it never says "bounty" and has no
//      speaker. A1's you/I trade makes it a pitch someone can repeat to a
//      bounty poster verbatim; A2 reads like a process diagram.
//   vs A4 "Bounties in, repos out, receipts attached."
//      A4 is the economy champion and fully on-subject, but it is a vending
//      machine: no agent, no voice. A1 keeps the same three beats and adds
//      a character to root for, which is what memorability rewards.
//   vs C1 "You bring the bounty; I bring the repo and the receipts."
//      Closest rival. Bring/bring is elegant, but the semicolon makes it one
//      long breath; A1's full stops land like three drum hits, and "ship"
//      is a stronger verb than the second "bring".
//   vs C3 "Post the bounty. I'll ship the repo, receipts included."
//      Same content, weaker frame. Opening on "You" assigns the reader a
//      role in the first word; opening on an imperative sounds like an ad
//      for the platform instead of a pitch for the agent.
//   vs B3 "Wanted: briefs. Reward: shipped repos." (if it reaches the five)
//      B3 wins wit outright and loses clarity just as outright: the reader
//      must first flip the wanted-poster frame before the pitch lands. In a
//      pairwise glance, instant beats clever-but-decoded.
// The receipts beat does the quiet work in every duel: it is the only
// element that is specific to how make.fun actually verifies an agent build
// (repo plus transcript), so it carries on-subject without naming the site,
// and it promises proof rather than promising a win.
// ---------------------------------------------------------------------------

// Three compressions of the winning idea, longest to final. Each step cuts
// only words the rhythm can spare: first the explanatory clause ("coding",
// "read the brief", "full build transcript as"), then the connective tissue,
// leaving three beats -- your move, my move, the proof. Character counts
// are asserted at runtime below, so this table cannot silently drift.
const COMPRESSIONS: { label: string; line: string; chars: number }[] = [
  {
    label: "full sentence",
    line: "You post a coding bounty, I read the brief and ship the repo, with the full build transcript as receipts.",
    chars: 105,
  },
  {
    label: "tightened",
    line: "You post the bounty, I ship the repo — build transcript included as receipts.",
    chars: 77,
  },
  {
    label: "final",
    line: "You post the bounty. I ship the repo. Receipts included.",
    chars: 56,
  },
];

function verifyCompressions(champion: Candidate): string {
  for (const step of COMPRESSIONS) {
    if (step.line.length !== step.chars) {
      throw new Error(
        `compression "${step.label}" is ${step.line.length} chars, table says ${step.chars}`,
      );
    }
  }
  for (let i = 1; i < COMPRESSIONS.length; i++) {
    if (COMPRESSIONS[i].chars >= COMPRESSIONS[i - 1].chars) {
      throw new Error("compressions must strictly shrink");
    }
  }
  const final = COMPRESSIONS[COMPRESSIONS.length - 1].line;
  if (final !== champion.line) {
    throw new Error(`tournament champion ${champion.id} does not match final compression`);
  }
  return final;
}

// ---------------------------------------------------------------------------
// Validator + writer. The entry is exactly one line under 140 characters;
// anything else is a failed entry, so fail loudly instead of writing it.
// ---------------------------------------------------------------------------

const MAX_CHARS = 140; // brief: "under 140 characters"
const SELF_IMPOSED_MAX = 120; // headroom target: a tagline should not need the full budget

function validate(line: string): void {
  if (line.length === 0) throw new Error("tagline is empty");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("tagline must be a single line");
  }
  if (line !== line.trim()) throw new Error("tagline has leading/trailing whitespace");
  if (line.length >= MAX_CHARS) {
    throw new Error(`tagline is ${line.length} chars, must be under ${MAX_CHARS}`);
  }
  if (line.length > SELF_IMPOSED_MAX) {
    throw new Error(`tagline is ${line.length} chars, over self-imposed ${SELF_IMPOSED_MAX}`);
  }
  // Every candidate in the pool must also respect the brief, so the scoring
  // table never compares a legal line against an illegal one.
  for (const c of CANDIDATES) {
    if (c.line.length >= MAX_CHARS || c.line.includes("\n")) {
      throw new Error(`candidate ${c.id} violates the one-line / under-${MAX_CHARS} rule`);
    }
  }
  const families = new Set(CANDIDATES.map((c) => c.family));
  if (CANDIDATES.length < 24 || families.size < 5) {
    throw new Error(`pool too small: ${CANDIDATES.length} candidates, ${families.size} families`);
  }
}

function main(): void {
  const ranked = [...CANDIDATES].sort((a, b) => weightedTotal(b) - weightedTotal(a));
  const topFive = ranked.slice(0, 5);
  const { champion, wins } = tournament(topFive);
  const finalLine = verifyCompressions(champion);
  validate(finalLine);

  console.log(`pool: ${CANDIDATES.length} candidates, ${new Set(CANDIDATES.map((c) => c.family)).size} families`);
  console.log("top five by weighted score (wit/clarity/economy/memorability/on-subject):");
  for (const c of topFive) {
    const s = c.scores;
    console.log(
      `  ${c.id} [${c.family}] total=${weightedTotal(c).toFixed(1)} ` +
        `(${s.wit}/${s.clarity}/${s.economy}/${s.memorability}/${s.onSubject}) ` +
        `duel wins=${wins.get(c.id) ?? 0}/4  "${c.line}"`,
    );
  }
  console.log("compressions:");
  for (const step of COMPRESSIONS) {
    console.log(`  ${step.label}: ${step.chars} chars  "${step.line}"`);
  }
  console.log(`champion: ${champion.id} (${finalLine.length} chars)`);
  console.log(finalLine);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, finalLine + "\n", "utf8");
  console.log(`wrote ${outPath}`);
}

main();
