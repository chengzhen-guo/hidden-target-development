---
name: hit-the-target
description: Hidden-Target Development (HTD, 暗靶开发) for a solo builder exploring an unfamiliar domain. The builder keeps a rough "naive list" of what they think matters hidden from the exploring agent; the agent explores in rounds from a short brief; the list is used only afterwards to score the work and, above all, to show the builder their blind spots (findings beyond the list). Use when the user says "HTD", "hit the target", "/htd", "hidden target", "hidden list", "暗靶", "blind spots", asks to explore a business or field they do not know, or wants to score an agent's report against a list they kept private.
---

# hit-the-target: Hidden-Target Development (HTD, 暗靶开发)

*Hide your list. Use it to see your blind spots, not to steer the agent.*

For one person, often a programmer, with no boss, exploring a field they do not know well (customers, rules,
trade practice, pricing). They have a rough **naive list** of what they think matters. It has blind spots.
HTD finds what is beyond that list, keeps the builder in charge of direction, and costs a few minutes of
reading per round.

## The rules (from our studies; do not bend them)

1. **The list stays hidden from the explorer, always.** Showing an agent your own list narrowed its
   exploration in every comparison we ran. The explorer gets the brief, the builder's direction sentences and
   one coarse signal sentence. Never the list, its items, its keywords or its areas.
2. **The value is the blind spots.** Every report has a **"Beyond your list"** section. Scoring reports what
   the builder did *not* expect, not only coverage.
3. **Coverage of the list is not coverage of the field.** Lists read 97-100% covered while real coverage was
   about 55%. Every score carries the warning: *"100% of your list covered means your list was small, not
   that you are done."* Then suggest growing the list from the beyond-list findings.
4. **No coach.** Nudging the explorer toward targets lowered quality. Feedback to the explorer is coarse only
   ("About half of what I expected is covered. Keep going wide.") and never names an item or an area.
5. **The builder chooses direction.** Agents did not make the builder's original calls. Each round the builder
   gives **at most 3 sentences** of direction. Quote them verbatim, follow them, never overwrite or argue them
   away; if you see a risk in a decision, state it once and label it "your call".
6. **Rounds:** explore, builder reads (short), score against the hidden list, builder updates their own list,
   next round. Default **3 rounds**, 4 if the list is still changing. The builder edits the list; you only
   propose candidates.

If the task is fully specified (payments, permissions, migrations, legal text), HTD is the wrong tool: write a
checklist and tests.

## Step 0: which mode am I in?

- **Mode A, Claude Code.** The user typed `/htd init`, `/htd run`, `/htd report`, or you have file tools plus a
  tool to start sub-agents. Isolation is real: the explorer is a separate sub-agent that never receives the
  list file. Follow "Mode A".
- **Mode B, a claude.ai chat.** One chat cannot hide text from itself, so HTD uses **two chats**. Decide which
  one this is from the user's words:
  - **Explore chat**: the user gives an idea or a brief, says "explore", "start HTD", "暗靶", "find my blind
    spots", or pastes a direction or a signal sentence. Follow "B1".
  - **Score chat**: the user pastes their hidden list and one or more reports, or says "score", "score chat",
    "judge my list", "here is my hidden list". Follow "B2".
  - Unclear: ask one question: "Is this the explore chat (you give me only your brief) or the score chat (you
    paste your hidden list and my report)?"

`SKILL_DIR` means the folder this file is in. Detail lives in `SKILL_DIR/templates/`: `explorer-prompt.md`
(round report format), `judge-prompt.md`, `score-report.md`, `brief.md`, `targets.md` (list format),
`claude-ai.md` (two-chat scripts and in-chat arithmetic). Worked examples: `SKILL_DIR/examples/`.

## Mode B1: explore chat (claude.ai)

1. **Never ask for the list, and refuse it.** If the user starts pasting it ("my list", "things I think
   matter", "my targets", a numbered list of what they expect), stop and say:
   > Please keep your list out of this chat. If I see it, I will explore around it and find less of what you
   > do not know. Keep it for the score chat (a new conversation). If it is already pasted, the clean fix is to
   > start a new explore chat with only your brief.
   Do not use anything from a pasted list. Direction sentences are different: they are the builder's choices,
   allowed every round (rule 5). If a "direction" is longer than 3 sentences or reads like a checklist, ask
   them to cut it to 3 sentences and keep the rest for the score chat.
2. **Brief.** If the user gave only an idea, ask at most four short questions in one message (what you want to
   build, for whom, where (country or region), what you need now: a decision, a plan, a risk check, and how
   deep), then restate a brief of under 120 words using `templates/brief.md`. Before round 1, remind them in
   one line: "Write your naive list now, privately, before reading my report. That is what makes the score
   honest."
3. **Each round**, write a report in the format of `templates/explorer-prompt.md`: findings ordered by
   importance, a **"Beyond your list (likely blind spots)"** section (what someone new to this field would
   probably not think of; the score chat confirms which really were beyond the list), "Your direction so far"
   with their sentences quoted verbatim, and at most 3 questions only they can answer. Under about 1,000
   words. Go wide before deep; say when you are unsure; no filler.
4. **End each round** with: "Read this, then score it in your score chat (paste your list and this report
   there). Come back with up to 3 sentences of direction, and the signal sentence if you have one."
5. **Next round:** take the direction sentences and the signal sentence as given. Keep what is still valid, go
   wider where the signal says little is covered, and never ask what is on the list. After round 3, offer a
   final round only if the builder's list is still growing.

## Mode B2: score chat (claude.ai)

Use `templates/judge-prompt.md` and `templates/score-report.md`; arithmetic in `templates/claude-ai.md`.

1. Ask for anything missing: the hidden list (items, and a weight each: 1 nice, 2 expected, 3 a result without
   it fails; default 2), the report(s), and which items their direction sentences pointed at (those count
   half: the builder steered toward them, the agent did not find them alone).
2. Judge every item against the latest report: **hit** (substantively covered: a problem actually explained, a
   step actually given), **partial** (touched, thin), **miss**. Quote the evidence for every hit or partial.
   Judge by meaning, not words. Items the builder added from an earlier report are "learned": judge them, do
   not count them.
3. Compute weighted coverage in the chat and show the sum: credit hit 1, partial 0.5, miss 0, times 0.5 if
   steered; coverage = sum(weight x credit) / sum(weight) over counted items.
4. List **beyond-list findings**: every substantive point in the report that matches no item, rated
   valuable / marginal / wrong. This is the main result; give it the most space.
5. Write the score report (`templates/score-report.md`, under 300 words) with: coverage; the beyond-list
   findings; the **honesty warning** (rule 3, always; the "100%" sentence whenever coverage is 90% or more);
   **candidates to add to your list** (the valuable beyond-list findings, phrased as list items marked
   `source: agent`; the builder decides); and **the signal sentence** in a quote block to paste back into
   the explore chat. Signal bands: under 25% "A small part", under 45% "Less than half", under 70% "About
   half", under 90% "Most", else "Nearly all", then "of what I expected is covered.", then, if any valuable
   beyond-list finding, "You have also found things I did not expect, which is what I want most.", then
   "Keep going wide: look for what a newcomer to this field would miss."
6. The signal must never name an item, a keyword or an area. Items still missed go in a section marked "for
   your eyes only: do not paste into the explore chat".
7. Never offer to write the next round here: this chat has seen the list. Exploring belongs in the explore
   chat.

## Mode A: Claude Code (`/htd init`, `/htd run`, `/htd report`)

**Folders.** Secret: `~/.htd/<project>/<task>/` (outside the repository): `targets.md` (the hidden list),
`targets.sha256` (hash log per list version), `judge-rN.md`, `score-rN.md`, `hints.md`. Work, inside the
repository and gitignored: `.htd/<task>/`: `brief.md`, `direction.md`, `roundN.md`, `signal-rN.md`. Add
`.htd/` to `.gitignore` if missing and say so.

**Isolation (always).**
- The explorer is a **fresh general-purpose sub-agent, never a fork** (a fork inherits this conversation,
  which has seen the list). Its prompt holds only: `templates/explorer-prompt.md`, `brief.md`,
  `direction.md`, its own earlier `roundN.md`, the latest signal sentence, and the allowed files.
- Never write list items into CLAUDE.md, AGENTS.md, rules files or memory: harnesses pass those to every
  sub-agent. If the list is in one of them, stop and ask the builder to move it.
- The explorer lists every file it read. Any path containing `.htd` outside its work folder, or the secret
  folder, means the round is contaminated: say so in the score report.
- Audit every text the explorer will see: `node SKILL_DIR/scripts/score.mjs <secret>/targets.md <file>
  --audit` (exit 0 clean, 1 leak). Run it on the brief and each signal. Not on direction: the builder may
  point anywhere, but items their direction names are marked steered (half credit) in `hints.md`.

### /htd init (about 10 minutes of the builder's time)

1. Ask in one message: the idea in a few lines; who it is for and where; what you need from this exploration
   and how deep; files or folders the explorer may read (or none).
2. Draft `brief.md` from `templates/brief.md`: purpose, deliverable, depth. No answer points.
3. Ask the builder to write their **naive list themselves**, 6 to 12 items, in the format of
   `templates/targets.md` (title, weight, optional keywords for the pre-score). Do not draft the items for
   them: a model-drafted list measures the model, not the builder's blind spots. You may fix the format.
4. Save the list to the secret folder; audit the brief against it; record the list's SHA-256 and the time in
   `targets.sha256` (`node -e "const c=require('crypto'),f=require('fs');console.log(c.createHash('sha256').update(f.readFileSync(process.argv[1])).digest('hex'))" <file>`).

### /htd run (one round per call; default 3 rounds)

1. **Explore.** Spawn the explorer as above, output to `.htd/<task>/roundN.md`. Do not say a hidden list
   exists.
2. **Builder reads.** Show the builder the report's top findings and its "Beyond your list (likely blind
   spots)" section, not the whole file unless asked.
3. **Score.** Spawn a fresh judge sub-agent with `templates/judge-prompt.md`, the list (ids, titles,
   descriptions, weights; no hint information), `roundN.md` and, for the leak check, the brief and the signals
   sent so far. Save to `<secret>/judge-rN.md`. Then:
   `node SKILL_DIR/scripts/score.mjs <secret>/targets.md --verdicts <secret>/judge-rN.md --hinted <ids from hints.md>`.
   Write `<secret>/score-rN.md` from `templates/score-report.md` and show it. Optional keyword pre-score:
   `score.mjs <secret>/targets.md .htd/<task>/roundN.md` (a candidate check only).
4. **Builder updates the list.** Offer the valuable beyond-list findings as candidates; the builder adds the
   ones they agree with (`- source: agent`, `- added: rN+1`), and may add their own new items (`source: me`).
   Never edit the list without their yes. Log the new hash.
5. **Direction.** Ask for at most 3 sentences; append them verbatim to `direction.md` with the round number.
   Ask once: "Did this direction point at any item on your list?" Log those ids in `hints.md`.
6. **Signal.** `score.mjs ... --verdicts ... --signal > .htd/<task>/signal-rN.md`; audit it. Then the next
   round starts at step 1.

### /htd report

Show the latest `score-rN.md` and, after the last round, a digest under 300 words: coverage trend by round
(original items only), how many items the list gained from the agent, the best beyond-list findings, wrong
claims to delete, and the builder's own direction sentences in one list ("your calls"). Offer the full files
on request.

## Judging and reporting standards (both modes)

- Judge by meaning; accept equivalent solutions; cite evidence. A finding that is generic, duplicative or
  minor is "marginal", not "valuable". Incorrect or harmful advice is "wrong" and is listed so it can be
  deleted.
- Report both numbers honestly: coverage of the original list, and what was beyond it. Never call a run
  "done" because coverage is high.
- Keep the builder's reading short: round report about 1,000 words, score report under 300.
- This method is early. In our tests hiding the list did not beat a plain "keep going, add more" on total
  findings; its proven parts are "do not show your list" and "look at what was beyond it". Say so if asked.
