# HTD score, round <N>: <task>

<!-- Under 350 words with the decision card. The builder reads this after each round. Claude Code: <secret>/score-rN.md (never in the
work folder: the last section names list items). claude.ai: written in the score chat. -->

<date> · list version <first 12 hex of SHA-256, or "v1"> · round <N> of <planned>

## Beyond your list (the main result)
<valuable> valuable, <marginal> marginal, <wrong> wrong.
1. <valuable finding, one line, and where it is in the report>
2. <...>
Wrong, delete: <one line each, or "none">.

## Scope drift (decide now)
<From the judge's scope check: each user or use from your brief that the explorer dropped, with its quote; or
"none". Your call: keep it narrowed, or say "stay within the full brief" in your direction. If you do not
answer, the next signal adds "Stay within the full scope of your brief.">

## Coverage of your list
<X>% (<hit> hit, <partial> partial, <miss> miss; weight <earned>/<total>). Steered items (half credit):
<ids or "none">. Learned from the agent, not counted: <ids or "none">. Trend: <r1 X%, r2 Y%, ...>.

> **Warning.** Coverage measures your list, not the field. In our tests lists read 97-100% covered while real
> coverage was about 55%. <If coverage >= 90%: "100% of your list covered means your list was small, not that
> you are done.">

## Level reached (only with a Coach)
<From `score.mjs --levels ... --declined ...`: each hinted item, the highest level sent before it was hit, the
verdict, and "declined with reasons" if you let it go. Then "Your own calls": items at level 3 or 4 and the
declined ones. The explorer did not reach these alone; keep, defend or drop each on purpose. Omit this section
without a Coach.>

## Area sweep (only with a Coach)
<From the same score.mjs output: valuable beyond-list findings next to each hinted item, and the mean next to
items never hinted. One line: did the questions light up the regions around the gaps, or only the gaps?>

## Your decision card (answer each line in a word or a sentence)
1. Scope drift: <keep narrowed / bring back, or "none">
2. The explorer's "no": <item, its reason in one line: let go / re-ask with my reasons / must (why, priority)>
3. Level 3-4 questions to send: <send / hold, each>
4. Add to your list: <the candidates below: add / skip>
5. Direction: <up to 3 sentences, or "continue">
No answer means: hold, keep, quote the brief back, continue.

## Grow your list (your call)
Candidates from the valuable findings above, written as items; copy the ones you agree with and mark them
`source: agent`:
- <id>: <title> (weight <suggested>)

## Signal for the explorer (paste as is)
> <coarse signal sentence: never an item, keyword or area>

## For your eyes only: do not paste into the explore chat
Not yet covered: <ids and titles of misses and partials>. If you want the explorer to look there, say so in
your own direction sentence (that item will then count half).
