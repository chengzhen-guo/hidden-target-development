# hit-the-target: Hidden-Target Development (HTD)

**Hidden-Target Development (HTD; Chinese 暗靶开发).** *Hide your list. Use it to see your blind spots, not to
steer the agent.*

A Claude skill for a solo builder (usually a programmer, no boss) exploring a field they do not know well:
customers, rules and licences, trade practice, pricing. You write a rough **naive list** of what you think
matters and keep it hidden. An AI explorer works in rounds from a short brief. After each round your list is
used to score the work, and above all to show you what was **beyond your list**: your blind spots. You stay in
charge of direction with at most three sentences per round.

## What our studies found, and how the skill uses it

| Finding | What the skill does |
|---|---|
| Showing the agent your own list narrowed its exploration (the most robust result we have) | The list never reaches the explorer, in either runtime |
| The value is the blind spots | Every round report has a "Beyond your list" section; the score leads with beyond-list findings, not coverage |
| Lists read 97-100% covered while real coverage was about 55% | Every score warns: "100% of your list covered means your list was small, not that you are done", and proposes items to grow the list |
| A coach nudging the agent toward missed items lowered quality | No coach. The explorer gets one coarse sentence ("About half of what I expected is covered. Keep going wide.") that never names an item or an area |
| Agents did not make the builder's original calls | You give at most 3 sentences of direction per round; they are quoted verbatim and followed, never overwritten |
| Generic "improve it" rounds dropped earlier content | The explorer keeps what is still valid and adds new ground |

Honest limits: in our controlled tests, hiding the list did **not** beat a plain "keep going, add more" on
total findings. The proven parts are "do not show your list" and "look at what was beyond it". The scenario
the skill is built for (an unfamiliar domain, a naive list, several rounds) is being tested now. Nothing here
is statistically established for that scenario yet.

## The round

1. **Explore.** The explorer writes a report (about 1,000 words) with findings, "Beyond your list (likely blind
   spots)", your direction so far, and at most 3 questions only you can answer.
2. **You read** it (a few minutes).
3. **Score.** A judge that is not the explorer marks each list item hit / partial / miss, computes weighted
   coverage (items your direction pointed at count half), lists every finding beyond your list (valuable /
   marginal / wrong), warns you about what coverage does not mean, and writes the one signal sentence the
   explorer may see.
4. **You update your list** with the beyond-list findings you agree with (marked `source: agent`, judged but
   not counted, so the list growing from the agent's output does not inflate coverage).
5. **Next round** with your direction sentences. Default 3 rounds.

## Two runtimes

**Claude Code** (`/hit-the-target`, then "htd init", "htd run", "htd status", "htd report", "htd wrap"): real isolation. The explorer is a fresh sub-agent
that never receives the list file; a separate judge sub-agent scores; `scripts/score.mjs` computes coverage,
the beyond-list summary, the signal and the warning, and audits every text the explorer will see for leaked
keywords. The list lives outside the repository (`~/.htd/<project>/<task>/`), never in CLAUDE.md, AGENTS.md,
rules files or memory. Install: copy this folder to `~/.claude/skills/hit-the-target/`.

**claude.ai** (Skills upload): one chat cannot hide text from itself, so HTD uses two chats. **Explore chat**:
you give only the brief; Claude runs the rounds and refuses your list if you try to paste it. **Score chat** (a
new conversation): you paste your list and the reports; Claude judges, computes coverage in the chat, lists the
beyond-list findings and gives you the signal sentence to paste back. See `templates/claude-ai.md`. Install:
upload the zip under Settings > Capabilities > Skills.

## Files

```
SKILL.md                     instructions Claude follows (mode detection, both runtimes)
templates/explorer-prompt.md explorer instructions and round report format
templates/judge-prompt.md    judge instructions (output read by score.mjs --verdicts)
templates/score-report.md    the score report the builder reads (under 300 words)
templates/claude-ai.md       the two-chat protocol, what to type, in-chat arithmetic
templates/brief.md           brief format
templates/targets.md         hidden list format
scripts/score.mjs            scorer (Node 18+, no dependencies)
examples/toy-run/            Claude Code dry walk-through with re-runnable commands
examples/claude-ai-two-chats/  claude.ai two-chat session (made-up domain)
LICENSE                      MIT
```

## score.mjs

```
# judge verdicts -> coverage, beyond-list findings, signal, warning
node scripts/score.mjs <targets.md> --verdicts <judge.md> [--hinted id1,id2] [--json]
node scripts/score.mjs <targets.md> --verdicts <judge.md> --signal     # the signal sentence only
# keyword pre-score over files or a git range (a candidate check only)
node scripts/score.mjs <targets.md> <files or folders...> [--git <range>] [--json] [--threshold 0.7]
# leak audit for anything the explorer will see: exit 1 if any list keyword appears
node scripts/score.mjs <targets.md> <brief-or-signal.md> --audit
```

Credit: hit 1, partial 0.5, miss 0; half for items your direction pointed at (`--hinted` or `- hinted: yes`);
items marked `- source: agent` are reported as learned and not counted.

## When not to use it

- A fully specified task: if you can write the checklist, give the agent the checklist and tests.
- Precision work where one miss is an incident (payments, permissions, privacy controls, data migrations,
  legal text). HTD finds blind spots; it does not verify.

## License

MIT. See `LICENSE`.
