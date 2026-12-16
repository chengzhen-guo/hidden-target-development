# Dry walk-through (Claude Code): newsletter signup page

A fictional solo developer wants a pre-launch review of a newsletter signup page, a field they know little
about. No model was run: the explorer reports and the judge answers are hand-written stand-ins, so that every
step of `htd run` (start with `/hit-the-target`) and every `score.mjs` command can be followed and re-run. Run the commands from the skill
folder (`hit-the-target/`). For the claude.ai two-chat version, see `../claude-ai-two-chats/`.

In real use `secret/` is `~/.htd/<project>/<task>/` (outside the repository) and `work/` is `.htd/<task>/`
(gitignored). Here they sit side by side so you can read them.

| File | Who sees it |
|---|---|
| `work/brief.md`, `work/direction.md`, `work/signal-r1.md` | the explorer (plus its own earlier round reports) |
| `work/round1.md`, `work/round2.md` | explorer output; the builder reads the top of each |
| `secret/targets.md`, `secret/targets.sha256` | builder and orchestrator only |
| `secret/judge-r1.md`, `secret/judge-r2.md` | blind judge output |
| `secret/hints.md` | which items the builder's direction pointed at (they count half) |
| `secret/score-r1.md`, `secret/score-r2.md` | the builder (under 300 words each) |

## 1. `htd init`

The builder gave the idea in three lines; the orchestrator drafted `work/brief.md`. The builder wrote their own
naive list (10 items, weight 18) without help. It was saved to the secret folder and hashed (v0 in
`secret/targets.sha256`). Brief audit:

```
$ node scripts/score.mjs examples/toy-run/secret/targets.md examples/toy-run/work/brief.md --audit
Leak audit: CLEAN (no keyword of 11 targets found in 1 documents)          (exit 0)
```

## 2. Round 1: explore, read, score

A fresh explorer sub-agent got `templates/explorer-prompt.md` and the brief, nothing else, and wrote
`work/round1.md`. It has a "Beyond your list (likely blind spots)" section: the explorer's guess, made without
seeing the list. The builder read the findings and that section (about 400 words).

A fresh judge sub-agent scored it against the list (`secret/judge-r1.md`). Then:

```
$ node scripts/score.mjs examples/toy-run/secret/targets.md --verdicts examples/toy-run/secret/judge-r1.md
HTD score (judge verdicts): coverage 47.2% of your list (8.5/18 weight): 4 hit, 1 partial, 5 miss  FAIL (threshold 70%)
...
Beyond your list: 1 valuable, 1 marginal, 0 wrong
  1. [valuable] Welcome email says how often and about what, ...; nearest: deliverability
Signal you may pass to the explorer: "About half of what I expected is covered. You have also found ..."
Warning: Coverage measures your list, not the field. ...
```

(The file in the folder is already list v1, so `welcome-email` shows as "learned, not counted".) The builder
read `secret/score-r1.md`.

## 3. The builder updates the list and gives direction

- The builder had never thought of the welcome email and added it as `welcome-email` with `source: agent` and
  `added: r2` (list v1, new hash logged). It is judged from now on but never counted in coverage: the list
  growing from the agent's own output must not make coverage look better.
- Direction, two sentences, saved verbatim to `work/direction.md`: "Next, look harder at the rules for emailing
  readers in Canada and the EU. I decided the newsletter stays free, so skip anything about paid tiers."
- Asked "did this point at any item on your list?", the builder said yes: consent-law and double-opt-in. Logged
  in `secret/hints.md`; those two count half from now on.
- Signal for round 2, audited:

```
$ node scripts/score.mjs examples/toy-run/secret/targets.md --verdicts examples/toy-run/secret/judge-r1.md --signal > examples/toy-run/work/signal-r1.md
$ node scripts/score.mjs examples/toy-run/secret/targets.md examples/toy-run/work/signal-r1.md --audit
Leak audit: CLEAN (no keyword of 11 targets found in 1 documents)          (exit 0)
```

## 4. Round 2

A fresh explorer got the instructions, the brief, `round1.md`, `direction.md` and the signal. Its report quotes
the builder's two sentences under "Your direction so far" and follows both. The judge scored list v1:

```
$ node scripts/score.mjs examples/toy-run/secret/targets.md --verdicts examples/toy-run/secret/judge-r2.md --hinted consent-law,double-opt-in
HTD score (judge verdicts): coverage 80.6% of your list (14.5/18 weight): 9 hit, 0 partial, 1 miss  PASS (threshold 70%)
[x] double-opt-in - ... (w3, you steered toward it: half credit) ...
Learned from the agent (on your list now, not counted): welcome-email
Beyond your list: 1 valuable, 1 marginal, 1 wrong
```

Deliverability and data-export were found without any pointer from the builder (full credit); the two steered
items earn half. The judge caught one wrong claim (store only a hash of each address), which the score report
tells the builder to delete.

## 5. What to notice

- The explorer never saw the list, its items or its areas. Its only feedback was one coarse sentence.
- The builder's direction is quoted and followed, not replaced.
- The main result each round is "Beyond your list", not the coverage number. At 81% after two rounds the
  warning already says: one more round will read near 100%, which will mean the list was small.
- Optional keyword pre-score (`score.mjs <targets> work/round1.md`) is a candidate check only: it gave 44% for
  round 1 and cannot judge items without keywords.
- It does not show that HTD finds more than other ways of working; see the README's "Evidence so far".
