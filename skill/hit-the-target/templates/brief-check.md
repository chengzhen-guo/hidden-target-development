# Brief check: move the builder's solutions out of the brief

<!--
Run this on the builder's raw words (their first message, a pasted idea, a pitch) BEFORE writing brief.md.
A brief that contains the builder's own answers is a leading question: the explorer builds around them and
never tests them. In our replay study the founder's first message said the UI should be "similar to
<a common chat app>"; every run built a chat-app clone, while the founder's own design later moved away from it.
-->

Sort every sentence (or clause) of the builder's raw words into one of five kinds:

| Kind | Test | Where it goes |
|---|---|---|
| **Goal / problem** | What they want to exist, for whom, what pain it removes. True whatever the solution. | Brief, in neutral words |
| **Scope** | How wide the use is meant to be, said abstractly: who it serves, which kinds of use (play, work, learning), whether serious settings matter. | Brief, in abstract words, **no examples** |
| **Hard limit** | Breaking it makes the result useless or illegal: budget, deadline, platform they must ship on, a law, a thing they refuse to do. | Brief, under "Limits", stated as a limit, not a design |
| **Current state** | Facts about where the project stands now: stock or assets already held, what is already built or sold, the packaging and its known defects, prices already paid or charged, people and suppliers already in place. True today, whatever happens next. | Brief, as facts. Hide only what the builder plans to **do** with them (that is a solution) |
| **Solution / preference** | A specific way to do it: "like X", "use Y", "the UI should...", "a feature that...", a list of examples, a named mechanism, a style. | **Hidden list by default** (weight 2 unless the builder says otherwise) |

Signals of a solution: "like / similar to <product>", named products, a fixed list of examples ("for example A,
B, C"), UI or layout words, a named mechanism ("an AI butler deals the roles"), a business model chosen in
advance, a technology.

Then show the builder one table and ask once:

```
I found N things in your words that are solutions rather than goals. By default I hide them from the
explorer, so it can find its own way and we can see whether it reaches yours (or a better one).
Mark any that are a must-have; those stay in the brief as a limit.

| # | Your words | Hide (default) / Keep as must-have |
| 1 | "UI similar to <app>" | Hide |
| 2 | "e.g. game A, meeting B, training C" | Hide |
...
```

Rules:
- Current state is not a solution. "I already own a food truck with a broken fridge" is a fact the
  explorer needs; "park it at office parks at lunch" is a solution and is hidden. When unsure, ask the builder in the table
  ("fact about now, or a plan?").
- A list of examples often carries scope. Split it: keep the scope ("for play and also for work meetings,
  learning and practice"), hide the examples (the named games, the named meeting types). In our comparison,
  hiding the whole list of example uses also hid the founder's intent that the product serve serious uses;
  all runs then narrowed to party games and moved further from where the founder ended up.
- **The builder confirms; you never decide for them.** Do not start round 1 until the builder has answered
  the table. (In our comparison the orchestrator chose the must-haves alone; that is a protocol deviation.)
  If the builder said in advance "use your defaults", record that sentence and go on.
- **Intent check.** Show the rewritten brief and ask one question: "Is this still what you want? Is any kind
  of use or user missing?" A lost scope is visible to the builder at a glance and invisible to the explorer.
- Default is **hide**. Keep only what the builder marks must-have, and keep it as a limit ("must run on
  phones"), not as a design ("looks like <app>").
- A must-have that stays in the brief and is also on the list gets `source: given`: it is checked, not
  counted (otherwise the brief makes the list look "covered").
- Hidden items go into `targets.md` with `source: brief` so the score can show whether the explorer reached
  them alone. They are the builder's own guesses, so they are fair targets.
- Rewrite the goal sentences in neutral words: no product names, no example lists. Keep the builder's intent.
- Audit the rewritten brief against the list (`score.mjs --audit`). A brief that still implies a hidden item
  is a leak.
- Report in one line what moved: "3 solution sentences moved to your hidden list; 1 kept as a must-have."
- If almost everything is a solution and the goal is unclear, ask one question: "What problem does this solve,
  for whom, if none of these features existed yet?"
