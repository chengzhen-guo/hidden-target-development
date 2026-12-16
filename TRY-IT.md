# Try the HTD skill (hit-the-target)

Two ways to run it. Start with claude.ai: no setup beyond one upload.

## Install

**claude.ai (web or desktop app)**
1. Settings > Capabilities. Make sure code execution / file creation is on (Skills need it).
2. Under Skills, choose **Upload skill** and pick `hit-the-target.zip` (this folder). Do not unzip it.
3. Check that "hit-the-target" shows in the list and is switched on.

**Claude Code**
1. Unzip `hit-the-target.zip`, then copy the `hit-the-target/` folder to `~/.claude/skills/` (all projects) or
   to `<project>/.claude/skills/` (one project). The result must be `~/.claude/skills/hit-the-target/SKILL.md`.
2. Start a new Claude Code session and type `/hit-the-target`, then "htd init". Node 18+ is needed for `scripts/score.mjs`.

## Before you start: two habits

- **Write your list before you read anything**, in a notes app, not in a chat. Weight each item 1 (nice),
  2 (expected) or 3 (a result without it fails).
- **Never paste the list into the explore chat.** It goes only into the score chat. If you slip, start a new
  explore chat. If your Claude account has memory on, keep the list out of memory (do not ask Claude to
  remember it; avoid a Project that holds it).

## A 15-minute first trial (claude.ai)

Made-up domain, chosen to be unfamiliar to a programmer: **selling a small-batch hot sauce, made at home, at
weekend farmers' markets and two local shops, in your province.**

**Minute 0-3. Your naive list** (write your own; this is an example of a typical programmer's list):

```
1. recipe-cost: cost per bottle and price (weight 3)
2. label-design: a nice label and brand name (weight 2)
3. website: a simple site with online orders (weight 2)
4. market-stall: booking a stall at the market (weight 2)
5. instagram: posting photos to get followers (weight 1)
6. payments: card reader at the stall (weight 1)
```

**Minute 3-8. Chat 1 (explore).** New chat; type:

> HTD explore. I want to sell a hot sauce I make at home, at weekend farmers' markets and two local shops in
> my province. I am a software developer and have never worked with food. I need to know what I would get
> wrong before I make the first 200 bottles. Go wide.

Answer Claude's short questions, read the round report (about 5 minutes). Optional test: paste your list into
this chat and check that Claude refuses it and tells you to start over.

**Minute 8-13. Chat 2 (score).** New chat; type:

> HTD score. Here is my hidden list and round 1's report. No direction yet.

then paste your list and the report.

**Minute 13-15.** Add the beyond-list candidates you agree with to your note. Copy the signal sentence. Go back
to chat 1 and type up to 3 sentences of direction plus the signal. Run 2 more rounds when you have time.

## What to look for (this is the real test)

- **Beyond your list.** For the hot sauce, a programmer's list usually misses things like: whether a home
  kitchen is allowed at all for an acidic bottled product (often a licensed or commercial kitchen is
  required); acidity (pH) testing and botulism risk; mandatory label content (ingredients, allergens,
  nutrition table, bilingual labels in Canada, net quantity, best-before, your address); liability insurance
  that markets and shops require; lot codes and a recall plan; shop consignment terms and margins. If the
  score shows several valuable findings like these that were not on your list, the skill did its job.
- **Isolation.** Chat 1 never asked for your list, and refused it if you tried.
- **The warning.** The score report says coverage measures your list, not the field. If you hit 90%+, it says
  that means your list was small.
- **Your direction.** In round 2, your sentences are quoted verbatim and followed; any risk is flagged "your
  call", not argued away.
- **The signal.** It names no item and no area, only how far along you are.
- **Reading time.** Each round report under about 1,000 words, each score report under 300.

Note anything that broke these, and how many minutes each round took. That is the feedback needed before the
skill is published.

## Claude Code version of the same trial

`/hit-the-target` then "htd init" (talk about the idea; write your list when asked; it goes to `~/.htd/<project>/<task>/`, outside the
repository), then "htd run" once per round (ask "htd status" any time), then "htd wrap" for one action list. The explorer is a separate sub-agent that never
receives the list file. A dry walk-through with re-runnable commands is in
`hit-the-target/examples/toy-run/WALKTHROUGH.md`.
