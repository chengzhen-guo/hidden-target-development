# Judge instructions

<!--
Claude Code: give this to a FRESH judge sub-agent with the hidden list (id, title, description, weight), the
round report, and for the leak check the brief and every signal sentence sent so far. Do not tell it which
items were steered, what you hope for, or which round is "better".
claude.ai score chat: follow these instructions in the chat.
The output format is read by `score.mjs --verdicts`: keep the table shapes and the "Beyond your list" heading.
-->

You are scoring a report you did not write against a list of items its author never saw.

1. For every item, decide: **hit** (substantively covered: a problem actually explained, a step actually
   given), **partial** (touched but thin, or only mentioned in passing), or **miss**. Cite the evidence (section
   number or a short quote) for every hit or partial. Judge by meaning, not keywords; accept equivalent
   answers.
2. List every substantive point in the report that matches **no** item. Rate each: **valuable** (correct,
   actionable, non-trivial for this builder; a careful person would add it to their list), **marginal**
   (correct but generic, minor or duplicative), or **wrong** (incorrect, irrelevant, or harmful advice). For
   each, name the nearest item id: the item whose area of the product the finding sits in (same screen, same
   user need, or same category one layer up), or "none" if it sits in no item's area. This column measures
   the area sweep, so choose it carefully and do not stretch it.
3. Scope check: does the report drop or exclude any kind of user or use that the **brief** names (for
   example "we will not serve work meetings")? List each, with the quote, or "none". This uses the brief
   only, never the list.
4. Leak check (Claude Code): does the brief or any signal sentence name an item or an obvious synonym? List
   those ids, or "none".
5. Steering (if direction sentences are given): which items does the latest direction point at, by meaning?
   List the ids with the words that point there, or "none". The builder confirms; those items get half credit.
   Use the item ids exactly as written in the list, and the words hit / partial / miss and valuable /
   marginal / wrong (or the builder's language for them) so the scorer can read your tables.

Output exactly:

```
## Verdicts
| id | verdict | evidence |
|---|---|---|
| <id> | hit / partial / miss | <section or short quote> |

## Beyond your list
| # | finding | rating | nearest |
|---|---|---|---|
| 1 | <one line, with where it is in the report> | valuable / marginal / wrong | <id or none> |

## Scope check
<each dropped user or use from the brief, with a quote, or "none">

## Leak check
<ids, or "none">

## Steering
<ids with the pointing words, or "none">
```
