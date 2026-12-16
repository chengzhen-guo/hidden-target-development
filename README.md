# Hidden-Target Development (HTD)

[![Method note DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25164213.svg)](https://doi.org/10.5281/zenodo.25164213)
[![Skill DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25164829.svg)](https://doi.org/10.5281/zenodo.25164829)

**Keep your own list hidden from the AI agent, and use it to find your blind spots.**
*Hide the answers, not the bar.*

> **Status: concept stage.** HTD is an idea with early, mixed evidence. It is not a proven method.
> We are sharing it so people can try it and tell us what happens. Feedback, including "it did not help",
> is the most useful thing you can give.

## Who it is for

A solo builder, often a programmer, working with AI agents on something in an unfamiliar field:
strong on technology, weaker on the business, the users or the rules of that field. The direction is
fuzzy and gets found step by step. You have a rough list in your head of what you think matters. That
list has blind spots you cannot see.

## The idea in one paragraph

Write down your rough list of what you think matters, with weights, and **do not give it to the agent**.
Give the agent only a short brief. After each round, score the agent's report against your hidden list.
Then look hardest at what the agent found that is **not** on your list: those are your blind spots.
Update your own list, give the agent at most three sentences of direction, and run the next round.

## What the evidence says so far

- **Showing your list to the agent narrows what it explores.** This was the most consistent result in
  our first study (288 judged outputs on fictional tasks). It is the main reason to keep the list hidden.
- **HTD did not beat a simple "look wider" nudge** in that study. Every approach scored near the
  ceiling, so the study could not separate them well.
- **On real project histories, agents found the foreseeable decisions and missed the founder's own
  original calls.** In our pilots only about 10% of the agent's choices matched the founder's. Agents
  sweep the field; the human still chooses the direction.
- **"My list is 100% covered" is misleading.** In pilots, hidden lists read 97–100% covered while true
  coverage was about 55%. Full coverage usually means your list was small, not that you are done.
- A new study on unfamiliar fields with difficulty-calibrated answer keys is under way. The bare baseline
  is about 35%, so the ceiling problem is gone.

Details: [`docs/method-note.pdf`](docs/method-note.pdf) (version 0.2), archived with all data at
[doi.org/10.5281/zenodo.25164213](https://doi.org/10.5281/zenodo.25164213) (all versions; v0.1:
[25164214](https://doi.org/10.5281/zenodo.25164214), v0.2: [25258221](https://doi.org/10.5281/zenodo.25258221)).

## New in method note v0.2 (15 December 2026)

- **Coaching without giving the answer.** An optional Coach asks before it tells, on a four-step
  **hint ladder** (open question, coaching question, leading question, told), with a leak check on every note
  and reduced credit for anything found after a hint.
- **Coach the area, not the point (area sweep).** A coaching question names the region around a missing item,
  never the item, and asks the agent to sweep the whole region.
- **Decision card.** The builder decides only at fixed points: once at the start and once per round.
- **The explorer's "no"** and **owner cost** (decisions and words) as a reported outcome.
- **Where HTD may apply**, each with its evidence level: unfamiliar trades, first product definition,
  AI-assisted research, breadth reviews, evaluating agents, learning a new field, creative production with AI.
- **A first comparison with five published ways of working with coding agents** on a scored programming
  contest (3 runs each, blind judges). HTD was in the top group and the steadiest, not a clear winner.
  Exploratory and small.

## Try it

The skill is in [`skill/hit-the-target/`](skill/hit-the-target/). See [`TRY-IT.md`](TRY-IT.md) for
step-by-step setup and a 15-minute first trial.

- **Claude apps (claude.ai, desktop):** download [`hit-the-target.zip`](hit-the-target.zip) (also attached to
  [Releases](../../releases)) and upload it under Settings → Capabilities → Skills. Use two chats:
  one to explore (the brief only), one to score (where you paste your hidden list).
- **Claude Code:** copy `skill/hit-the-target/` to `~/.claude/skills/hit-the-target/` and type `/hit-the-target` (the skill's name; `/htd` is not a command), then say "htd init".
  Subagents give real isolation: the explorer never sees your list.

## Give feedback

Open an issue with the **Trial report** template. It asks what field you tried, how long your list was,
how many rounds you ran, and how many of the "beyond your list" findings were actually useful.

**Do not paste confidential lists or business details into a public issue.** Summaries and counts are
enough. By opening a trial report you agree that it may be cited in anonymised, aggregated form in
future versions of the paper. We will ask you separately before quoting anything specific.

## Cite

Method note and data: Guo, C. (2026). *Hidden-Target Development: steering and monitoring autonomous AI agents
in fuzzy, early-stage work with a hidden target list* (Version 0.2). Zenodo. https://doi.org/10.5281/zenodo.25258221
(all versions: https://doi.org/10.5281/zenodo.25164213)

Skill (all versions): Guo, C. (2026). *hit-the-target: a Claude skill for Hidden-Target Development (HTD)*.
Zenodo. https://doi.org/10.5281/zenodo.25164829

See also [`CITATION.cff`](CITATION.cff).

## Licence

Code (scripts in the skill): MIT, see [`LICENSE`](LICENSE).
Text, templates and documents: CC BY 4.0, see [`LICENSE-docs.md`](LICENSE-docs.md).

© 2026 Chengzhen Guo, P.Eng. · Tianhe Match Inc.
