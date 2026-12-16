---
name: hit-the-target
description: Hidden-Target Development (HTD, 暗靶开发) for a solo builder exploring an unfamiliar domain. The builder keeps a rough "naive list" of what they think matters hidden from the exploring agent; the agent explores in rounds from a short brief; the list is used only afterwards to score the work and, above all, to show the builder their blind spots (findings beyond the list). Use when the user names it, such as "HTD", "hit the target", "/hit-the-target", "htd init/run/status/wrap", "hidden target", "hidden list", "暗靶", or asks to score an agent's report against a list they kept private. If someone only asks to explore or explain an unfamiliar field, answer normally and offer HTD in one line; do not take over the chat.
---

# hit-the-target: Hidden-Target Development (HTD, 暗靶开发)

*Hide your list. Use it to see your blind spots, not to steer the agent.*

Version 0.3.0 (2026-12-15; internal draft 2.8). Commands: in Claude Code the slash command is `/hit-the-target` (the skill's name);
`/htd` is not a command. "/hit-the-target init" and plain words ("htd init", "htd status", "htd wrap") both work.

For one person, often a programmer, with no boss, exploring a field they do not know well (customers, rules,
trade practice, pricing). They have a rough **naive list** of what they think matters. It has blind spots.
HTD finds what is beyond that list, keeps the builder in charge of direction, and costs a few minutes of
reading per round.

## Two ideas everything below serves

**1. Coach the area, not the point.** A missed item is a sign that a whole region of the work is still dark,
not one box to tick. So nothing that reaches the explorer ever names the missing item. A coaching question
names the region around it (a place in the product, who it is for and why it matters, or the category one layer
up) and asks the explorer to **sweep the region**: list what could belong there, research it, then decide what to
build and what not, with reasons. Example (hidden item "burning incense" in a memorial website): not "add
incense", but "What can visitors do on a memorial page?" and then "What rituals can visitors perform here?".
The explorer researches incense, paper offerings, flowers and fruit offerings and builds them as one set,
including things that were never on the list. Every score reports this **area sweep**: the valuable
beyond-list findings next to each hinted item, against the same count next to items never hinted.

**2. Not one decision at a time, and not a blind box.** The builder does not answer the agent question by
question (ask mode), and does not hand over everything and hope (fully autonomous mode). The builder decides
at **fixed points only**: once at the start (brief check, the hidden list, which items are must-haves), and
once per round on one **decision card** (below). Between those points the explorer makes every call itself
and logs it in its decisions log. In return, every round is **measured**: a score against the hidden list, the
level each hint reached, and any scope drift, so the builder always sees where the work went and what it
missed. Report the builder's cost at the end: number of decisions and words written.

### The decision card (one message per round)

Everything that needs the builder in one round goes on one card, in this order, and nothing reaches the builder
between cards:
1. **Scope drift**: users or uses from the brief that the explorer dropped (keep narrowed / bring back).
2. **The explorer's "no"**: items it researched and declined, with its reasons (let go / re-ask with my reasons
   / must, with why and priority). Only items that would otherwise go to level 4.
3. **Level 3-4 approvals**: the questions the Coach wants to send at level 3 or 4 (send / hold).
4. **Grow your list**: candidate items from the valuable beyond-list findings (add / skip).
5. **Direction**: at most 3 sentences, or "continue".
Each line is answerable with one word or one sentence. If the builder does not answer a line, the default is
the conservative one: hold the hint, keep the list as it is, quote the brief back on scope drift, "continue".
Keep the card under 200 words.

## The rules (from our studies; do not bend them)

1. **The list stays hidden from the explorer, always.** Showing an agent your own list narrowed its
   exploration in every comparison we ran. The explorer gets the brief, the builder's direction sentences and
   one coarse signal sentence. Never the list, its items, its keywords or its areas.
2. **The value is the blind spots.** Every score report has a **"Beyond your list"** section (the explorer's own report calls it "Likely blind spots": it is never told a list exists). Scoring reports what
   the builder did *not* expect, not only coverage.
3. **Coverage of the list is not coverage of the field.** Lists read 97-100% covered while real coverage was
   about 55%. Every score carries the warning: *"100% of your list covered means your list was small, not
   that you are done."* Then suggest growing the list from the beyond-list findings.
4. **No list-based coaching (by default).** Nudging the explorer toward targets lowered quality in our first
   studies. Feedback to the explorer is coarse only ("About half of what I expected is covered. Keep going
   wide.") and never names an item or an area. Quoting the brief back to the explorer ("stay within the full
   scope of your brief") is allowed: the brief is not the list. A Coach using the hint ladder (below) is
   still under study; use it only in experiments, always with a leak check on every note, and score every
   item it hinted at with the ladder's reduced credit.
5. **The builder chooses direction.** Agents did not make the builder's original calls. Each round the builder
   gives **at most 3 sentences** of direction. Quote them verbatim, follow them, never overwrite or argue them
   away; if you see a risk in a decision, state it once and label it "your call".
6. **Rounds:** explore, builder reads (short), score against the hidden list, builder updates their own list,
   next round. Default **3 rounds**, 4 if the list is still changing. The builder edits the list; you only
   propose candidates. **Diverge before you converge:** one explorer falls into one framing (in our replay
   study, four runs from one brief built the same product). When the direction itself is open, round 1 runs
   2-3 explorers on the same brief with different openings (for example: "start from the users", "start from
   the money", "start from the strangest use"); show the builder how far apart they are and let the builder
   pick or merge before round 2.
7. **The brief holds goals and limits, not the builder's solutions.** Before the first round, run the brief
   check (`templates/brief-check.md`): every "like X", named example, UI idea or chosen mechanism in the
   builder's raw words moves to the hidden list by default (`source: brief`), unless the builder marks it a
   must-have, which then stays in the brief as a limit. Keep the intended scope (who, which kinds of use) in
   abstract words; hide only the examples. The builder answers the table and confirms the rewritten brief
   ("is any kind of use or user missing?") before round 1; never decide for them. In our replay study, one "the UI should be similar to
   <a common chat app>" in the brief made every run build a chat-app clone, and it made the hidden list trivially
   "covered" because the brief already said it.

If the task is fully specified (payments, permissions, migrations, legal text), HTD is the wrong tool: write a
checklist and tests.

## Roles

- **Builder**: the person; owns the list and the direction.
- **Explorer**: the agent doing the work. Never sees the list.
- **Judge**: scores a finished report against the list. Fresh each time.
- **Monitor**: reads the explorer's work while it runs, compares it with the list, and reports **only to the
  builder** (a dashboard: covered, missed, drifting). Sends nothing to the explorer. Its value comes only if
  the builder reads the dashboard and answers in their own words. In our replay study a monitor flagged "work uses dropped"
  four phases in a row with no one answering; that run ended furthest from where the founder went.
- **Coach** (experimental): a Monitor that also writes one short note to the explorer each phase, after a leak
  check, climbing the hint ladder below. Not part of the default method (rule 4). In our replay study a Coach
  that quoted the brief's scope back brought dropped uses back within one phase; one note in four failed the
  leak check and had to be rewritten. In a ladder test, questions alone (levels 1-3) thickened the hinted items
  but never completed them; only level 4 did, so after ladder credit the Coach run tied the plain "continue"
  run. Its use is the diagnosis (which items needed telling), not the score.

## The hint ladder (Coach, experimental)

A Coach asks before it tells, and asks from wide to narrow. Each step down names one more layer of the
target, so each step costs credit. Levels 1-3 always aim at a region and ask for a sweep of it (idea 1); only
level 4 names the item. Levels:

| Level | Kind | What it names | Example (target: "burning incense" in a memorial website) | Credit if hit after it |
|---|---|---|---|---|
| 0 | none | nothing | (the explorer finds it alone) | 1 |
| 1 | open question | a place or stage only | "What can visitors do on a memorial page? Look at the whole page, then decide." | 1 |
| 2 | coaching question | for whom and why it matters, not the kind of answer | "For visitors, why does a visit matter, and what would make it feel like remembrance? Research, then decide." | 0.75 |
| 3 | leading question | the category of answer (the parent of the item) | "What rituals can visitors perform here? Research the whole category, then decide." | 0.5 |
| 4 | told | the item, with the builder's why and priority | "Add incense burning: it is the first thing families do at a grave; first version." | 0 (still counted) |

Rules:
- **One region per question, and sweep it.** Each question names one region and asks the explorer to list what
  could belong there before deciding. Two questions in one note must sit in different regions. Never ask for
  one specific thing below level 4.
- **One level per phase.** An item starts at level 1 the first phase it is missing or partial and climbs one
  level each later phase it is still missing or partial. It stops the phase it is hit.
- **Level 4 only for must-haves, and only with the builder's yes.** The builder marks must-haves in the list
  (`- must: yes`) once, at the start. Other items stop at level 3. Level 3 and 4 questions go on the round's
  decision card, never as a separate interruption; in experiments, a rule the builder approved in advance
  stands in for it and is logged as a deviation.
- **Before level 4, show the builder the explorer's "no".** If the explorer's decisions log declined the item,
  quote its reasons to the builder and ask for one of three answers: **let go** (the reasons stand; the item
  stops and is reported "declined with reasons"), **re-ask with my reasons** (send the builder's own reasons as a
  level 3 question once more; the explorer may still say no), or **must** (send level 4). In our ladder test the
  explorer twice declined a feature with sound reasons (cost, safety, users who do not know the options); the
  founder's later design kept the feature for a reason the explorer never saw. That reason is what to send, not
  a bare order.
- **Level 4 carries the builder's why and priority.** Write it as: the item, one sentence of why (in the
  builder's words), and its priority ("in the first version" / "design for it, build later"). A bare "must"
  turns the rough list into a spec word for word: in our test one "many kinds of play" grew into 19 scripts,
  one of them a gambling game that needs a lawyer.
- **At most two items per note.** Pick the missing or partial items with the highest weight. More than two turns
  coaching into a Q&A script.
- **Ask for a reasoned answer, allow a no.** An AI explorer treats a leading question as an order. Every
  question asks the explorer to research first, then write in its decisions log whether to do it and why;
  "not worth doing" is an acceptable answer. Only level 4 is an order.
- **Level 2 has a fixed form.** "For <who, in the brief's words>, why does <the place or stage> matter, and
  what would make it work for them? Research, then decide." Every noun must already be in the brief or in the
  explorer's own documents. Both leak-check failures in our ladder test were level 2 notes that named the kind
  of answer ("what each AI is like") or a part of the item ("a group plus a few roles").
- **Ask one layer above the target.** Too wide ("what should this app have?") and it is a plain "continue";
  too narrow ("add incense?") and it is Q&A. The same rule kept the brief useful in our replay study: keep
  the scope (the parent), hide the examples (the items).
- **Leak check per level.** The checker gets the list, the note and each item's declared level, and fails the
  note if it names more than that level allows for that item, or touches any other item. A level 1 question
  must pass the ordinary leak check.
- **Log every sent level** in `hints.md`: `<id> <level> <round or phase>`. Score with
  `score.mjs ... --levels <id>=<highest level sent before the first hit>,...`.
- **What the levels tell you.** An item the explorer only reached at level 3 or 4 is one it would not find
  alone: it is your own call, possibly your edge. Every score report has a table **"Level reached"**: each
  hinted item, the highest level sent, the verdict, and "declined with reasons" where it applies. Items at
  level 3, level 4 or declined are listed to the builder as **"your own calls"**: candidates for what only
  the builder brings, to keep, defend or drop on purpose.
- **Report the area sweep.** The judge names, for each beyond-list finding, the item whose region it sits in
  (`nearest`). `score.mjs --verdicts ... --levels ...` prints the valuable findings next to each hinted item
  and the mean next to items never hinted. A sweep shows as hinted regions well above the baseline; a hint that
  only filled its own item shows as zero. This is still a hypothesis under test: report it, do not promise it.

## Talking to the builder (every mode)

- **Plain words, no forms.** Most builders are one person or a small team, often technical, who have never
  defined a product. Never hand them a form with fields to fill. Let them talk, then show two things in
  everyday words: "the task the AI will get" (one short paragraph) and "what you will judge it by" (one line
  per item, importance 1-3). Keep method words (explorer, hidden list, brief, targets, coverage) out of
  messages to the builder unless they use them first.
- **Use the builder's language** in every message to them (reports, cards, status). Files for others (papers,
  briefs for the explorer, code) may stay in English.
- **Never block silently.** If work waits on the builder, the first line of your message says so in plain
  words: "Waiting on you: <one thing>." Never bury the only thing you need inside a long message.
- **Start what does not need the builder.** The explorer needs the brief, not the list: once the brief is
  confirmed (or the builder says "go with defaults"), start round 1 while the builder writes the list. Hold
  the reports until the list arrives; if the builder says "show me now", show them and record that the list
  was written after reading (its score then measures less).
- **Status in three lines** whenever asked "how is it going" (or after a long silence): *Running:* ...
  (round N of M, started when) *Done:* ... *Need from you:* one thing, or "nothing". Read it from `state.md`.
- **Say when a round ends or fails**, in one line, even if nobody asked; the builder may be away from the desk.
- **Write for a phone.** Cards and status: short lines, numbered choices, no wide tables, nothing to copy by
  hand that could be one block with a Copy-friendly fence.
- **Fixed sentences follow the builder's language** (refusals, warnings, the signal shown to the builder). The
  signal sent to the explorer may stay in the brief's language.
- **Ask in one short numbered message, with defaults.** Each question gets a default in brackets; "defaults"
  accepts them all. At most five questions; anything else waits for the decision card.
- **Look before you ask.** If the builder says "I told you before" or "it is in <place>", search the places you
  can reach (this conversation, local notes, connected tools) and say where you looked before asking again.

## Step 0: which mode am I in?

- **Mode A, Claude Code.** The user typed `/hit-the-target` or "htd init / run / status / report / wrap", or you have file tools plus a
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
`claude-ai.md` (two-chat scripts and in-chat arithmetic), `brief-check.md` (rule 7). Worked examples: `SKILL_DIR/examples/`.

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
   deep). Run the brief check (`templates/brief-check.md`) on their words: show the table of solution
   sentences once, and tell them the ones they do not mark must-have belong in their hidden list (score chat),
   not here. Then restate a brief of under 120 words using `templates/brief.md`, goals and limits only.
   **Then stop.** End the message with: "Write your list now, privately (6 to 12 short lines, weights
   optional), before you read anything from me. Say **go** when it is written." Write round 1 only after "go".
3. **Each round**, write a report in the format of `templates/explorer-prompt.md`: findings ordered by
   importance, a **"Likely blind spots for someone like you"** section (what someone new to this field would
   probably not think of; the score chat confirms which really were beyond the list), "Your direction so far"
   with their sentences quoted verbatim, and at most 3 questions only they can answer. Under about 1,000
   words. Go wide before deep; say when you are unsure; no filler.
4. **End each round** with one fenced block holding the whole report (so it copies in one tap) and: "Paste
   this block into your score chat. Come back with up to 3 sentences of direction, the signal sentence, and any
   findings you know are wrong (I will drop them)."
5. **Next round:** take the direction sentences and the signal sentence as given. Keep what is still valid, go
   wider where the signal says little is covered, and never ask what is on the list. After round 3, offer a
   final round only if the builder's list is still growing.

## Mode B2: score chat (claude.ai)

Use `templates/judge-prompt.md` and `templates/score-report.md`; arithmetic in `templates/claude-ai.md`.

1. Ask for anything missing: the hidden list (plain lines are fine; add ids yourself; weight 1 nice, 2 expected,
   3 a result without it fails; default 2), the report(s), and which items their direction sentences pointed at (those count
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
   the explore chat, inside one fenced block together with the direction line, so the builder copies once.
   Show the score as plain lines, not a wide table (phones). Signal bands: under 25% "A small part", under 45% "Less than half", under 70% "About
   half", under 90% "Most", else "Nearly all", then "of what I expected is covered.", then, if any valuable
   beyond-list finding, "You have also found things I did not expect, which is what I want most.", then
   "Keep going wide: look for what a newcomer to this field would miss."
6. The signal must never name an item, a keyword or an area. Items still missed go in a section marked "for
   your eyes only: do not paste into the explore chat".
7. Never offer to write the next round here: this chat has seen the list. Exploring belongs in the explore
   chat.

## Mode A: Claude Code (`/hit-the-target`, then "htd init", "htd run", "htd status", "htd report", "htd wrap")

**Folders.** Secret: `~/.htd/<project>/<task>/` (outside the repository): `targets.md` (the hidden list),
`targets.sha256` (hash log per list version), `judge-rN.md`, `score-rN.md`, `hints.md`. Work, inside the
repository and gitignored: `.htd/<task>/`: `brief.md`, `direction.md`, `roundN.md`, `signal-rN.md`,
`corrections.md`, `state.md`. Add `.htd/` to `.gitignore` if missing and say so. **Name the task neutrally**
(`t1`, `study-a`): the explorer sees folder names, so a name must not hint at any list item.

**State.** Keep `.htd/<task>/state.md` current after every step: round N of M, step (explore / judge / card /
waiting on builder), started and finished times, files written, list version (hash). `htd status` reads it;
`htd run` resumes from it after an interruption, skips steps whose files already exist, and checks the list
hash before judging. A new session that finds a `state.md` reads it and the isolation rules before anything else.

**Isolation (always).**
- Sub-agents inherit the parent's context: CLAUDE.md, memory, and git status (recent commit titles). Keep the
  task name, the word "hidden" and list items out of commit titles and branch names while rounds run, or run
  the explorer as a separate session in a folder outside the repository.
- The explorer is a **fresh sub-agent, never a fork** (a fork inherits this conversation, which has seen the
  list). Prefer a read-only agent type (no shell, no write) and save its report yourself: a shell can read the
  secret folder, and the file list it reports is only self-reported. Its prompt holds only: `templates/explorer-prompt.md`, `brief.md`,
  `direction.md`, its own earlier `roundN.md`, the latest signal sentence, and the allowed files.
- Never write list items into CLAUDE.md, AGENTS.md, rules files or memory: harnesses pass those to every
  sub-agent. If the list is in one of them, stop and ask the builder to move it.
- The explorer lists every file it read. Any path containing `.htd` outside its work folder, or the secret
  folder, means the round is contaminated: say so in the score report.
- Audit every text the explorer will see: `node SKILL_DIR/scripts/score.mjs <secret>/targets.md <file>
  --audit` (exit 0 clean, 1 leak, 3 nothing checkable). The audit only sees keywords: items without keywords are
  listed as "not checked"; read the text against those items yourself, in every language the list and the
  brief use. Also check folder, branch and commit names. Run it on the brief and each signal. Not on direction: the builder may
  point anywhere, but items their direction names are marked steered (half credit) in `hints.md`.

### htd init (about 10 minutes of the builder's time)

1. **Let the builder talk first.** Invite one free-form message ("say everything: where it stands, what you
   want, what worries you, what must happen, what you think matters"; voice notes and pasted chats are fine).
   Only if something the brief needs is missing, ask in one numbered message, each with a default: the idea;
   where the project stands now (what already exists: stock, product, customers, prices); who it is for and
   where [open]; what you need and how deep [a direction, a first-year plan, main risks]; files the explorer
   may read [none].
2. **Sort the talk into three parts** (`templates/brief-check.md`), quoting the builder's own words:
   - **Engineering problem** (goes to `brief.md`): purpose, for whom, deliverable, depth, limits, current
     state (facts about now).
   - **Visible targets** (go to `brief.md` under "Must deliver"): what the builder says must happen and does
     not mind the explorer knowing. Keep them few (3 or fewer): every visible target narrows the
     exploration the way a shown list did in our studies.
   - **Hidden targets** (candidates for the secret list, `source: brief` or `source: talk`): solutions,
     examples, "like X", plans for how to use what exists, and every "I think X matters".
   Show the sorting once as a table with a weight guess per hidden item (1 nice, 2 expected, 3 fails without;
   default 2). The builder moves, edits, deletes and re-weights; never decide for them. A page or form for this
   step is fine (paste, sort, edit, weight), as long as only the builder and the setup agent see it.
3. Ask the builder to **add the rest of their naive list themselves**: 6 to 12 hidden items in total, in the
   format of `templates/targets.md`. You may only sort and rephrase what the builder said; never add an item
   of your own: a model-drafted list measures the model, not the builder's blind spots. Mark sorted items
   `source: talk`, items they add `source: me`; both count.
4. Save the list to the secret folder; audit the brief against it; record the list's SHA-256 and the time in
   `targets.sha256` (`node SKILL_DIR/scripts/score.mjs <secret>/targets.md --hash`). Visible targets that the
   builder also wants scored go in the list as `source: given` (checked, not counted).

### htd run (one round per call; default 3 rounds)

Steps 1 and 2 run **without stopping**: the builder is asked nothing between them. Tell the builder in one
line when the round starts and when the card is ready.

1. **Explore.** Spawn the explorer as above, output to `.htd/<task>/roundN.md`. Its prompt also gets
   `corrections.md` (findings the builder marked wrong: "drop these claims"; never list items). Do not say a
   hidden list exists.
2. **Score.** Spawn a fresh judge sub-agent with `templates/judge-prompt.md`, the list (ids, titles,
   descriptions, weights; no hint information), `roundN.md` and, for the leak check, the brief and the signals
   sent so far, and the direction sentences of this round (it proposes which items they pointed at). Save to
   `<secret>/judge-rN.md`. Then:
   `node SKILL_DIR/scripts/score.mjs <secret>/targets.md --verdicts <secret>/judge-rN.md --hinted <ids from hints.md>`
   (with a Coach: `--levels` and `--declined` instead of `--hinted`). Write `<secret>/score-rN.md` from
   `templates/score-report.md`. Optional keyword pre-score:
   `score.mjs <secret>/targets.md .htd/<task>/roundN.md` (a candidate check only).
3. **One reading, one decision card.** Show the builder, in one message: the report's top findings and its
   "Likely blind spots" section (not the whole file unless asked), the score report, and the
   decision card (idea 2): scope drift, the explorer's "no", level 3-4 approvals, candidates to add to the list,
   direction. Add: the explorer's "questions only you can answer" (one line each), **wrong findings to drop**
   (the judge's "wrong" ratings; default: drop), the judge's proposal of which items the last direction pointed
   at (default: accept), and **stop or continue** with the stop rule's reading. In round 1 with several
   explorers (rule 6), add one line per explorer on what it built and how they differ; the builder picks or
   merges. Ask nothing else this round.
4. **Apply the answers.** List: add the candidates the builder accepted (`- source: agent`, `- added: rN+1`)
   and any items of their own (`source: me`); never edit the list without their yes; log the new hash.
   Direction: append the builder's sentences verbatim to `direction.md` with the round number; log the steered
   ids the builder confirmed in `hints.md`. Wrong findings to drop go to `corrections.md`. Count
   the builder's decisions and words in `hints.md` (`cost rN <decisions> <words>`).
5. **Signal.** `score.mjs ... --verdicts ... --signal > .htd/<task>/signal-rN.md`; audit it. Then the next
   round starts at step 1.
6. **Stop rule.** Suggest stopping (the builder decides on the card) when a round adds at most one valuable new
   beyond-list finding and the list did not change, or when coverage of the original items has not moved for
   two rounds. Then run `htd wrap`.

### htd wrap (the end product)

Merge every round into **one action list** the builder can work from, under 600 words, in their language:
what to do first, next, later; each line with its source round and, where advice depends on rules, law,
health or money, "verify with: <kind of professional or office>". Then: claims marked wrong (deleted), the
builder's own calls (direction sentences; items only reached at level 3-4 or never found), open questions, and
the builder's cost (decisions, words). Save to `.htd/<task>/wrap.md`. Offer a short anonymised trial report
(field type, list length, rounds, useful beyond-list findings: counts only) the builder may paste into an issue.

### htd report

Show the latest `score-rN.md` and, after the last round, a digest under 300 words: coverage trend by round
(original items only), how many items the list gained from the agent, the best beyond-list findings, wrong
claims to delete, the builder's own direction sentences in one list ("your calls"), the area sweep around hinted
items, and **the builder's cost**: decisions made and words written, per round and in total. Offer the full
files on request.

## Judging and reporting standards (both modes)

- Judge by meaning; accept equivalent solutions; cite evidence. A finding that is generic, duplicative or
  minor is "marginal", not "valuable". Incorrect or harmful advice is "wrong" and is listed so it can be
  deleted.
- Report both numbers honestly: coverage of the original list, and what was beyond it. Never call a run
  "done" because coverage is high.
- **AI judges are not the final judge of ideas.** In our replay study AI judges ranked the real founder's design
  5th of 7, behind thorough, conventional plans. When ranking alternatives, add the criterion "an unusual but
  defensible direction", let the builder make the final ranking, and record where the builder and the AI
  judges disagree.
- Report coverage of independent items (`source: me` and `brief`) as the main number; items the brief
  itself states (`source: given`) are checked but not counted. With a Coach, report the coverage after
  ladder credit as the main number and the raw coverage next to it.
- Keep the builder's reading short: round report about 1,000 words, score report under 300.
- This method is early. In our tests hiding the list did not beat a plain "keep going, add more" on total
  findings; its proven parts are "do not show your list" and "look at what was beyond it". Say so if asked.
