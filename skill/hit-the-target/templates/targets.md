# My hidden list: <task>

<!--
YOUR naive list: what you, today, think matters. Write it yourself, before you read any report: a list
drafted by a model measures the model, not your blind spots. 6 to 12 items is plenty. Being wrong or
incomplete is the point: the beyond-list findings are what you will learn.

Never show this list to the explorer.
- claude.ai: keep it in a note; paste it only into the score chat (a separate conversation).
- Claude Code: keep it outside the repository (~/.htd/<project>/<task>/targets.md); never in CLAUDE.md,
  AGENTS.md, rules files or memory.

Format (read by scripts/score.mjs; on claude.ai a plain list with weights is enough):
  ## <id>: <one line: what a good exploration should cover>
  - weight: <1 nice to have, 2 expected (default), 3 a result without it fails>
  - keywords: <optional, for the keyword pre-score: synonyms, comma separated; prefix*; /regex/>
  - source: <me (default) | talk: sorted from the builder's own free-form words at init; counted like me | brief: a solution moved out of the brief by the brief check; counted like me | agent: added after reading an agent's finding; reported as learned, not counted | given: the final brief states it (a must-have); checked, not counted>
  - added: <optional: the round it was added, e.g. r2>
  - must: <optional: yes if a Coach may, with your yes, finally tell the explorer to do it (hint ladder level 4)>
  <optional: one sentence on what counts as covered>

Items your direction sentences pointed at are "steered": they count half. Do not mark them here; tell the
score step (Claude Code: hints.md / --hinted; claude.ai: tell the score chat).
-->

## <id-1>: <title>
- weight: 3
- keywords: <word>, <phrase>, <prefix*>
<What counts as covered.>

## <id-2>: <title>
- weight: 2

## <id-3>: <title, added in round 2 from a beyond-list finding>
- weight: 2
- source: agent
- added: r2
