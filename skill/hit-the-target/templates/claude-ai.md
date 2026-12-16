# HTD on claude.ai: the two-chat protocol

One conversation cannot hide text from itself: once your list is in a chat, every later answer in that chat
can be shaped by it. So HTD on claude.ai uses two separate conversations, and **you** carry text between them.

1. **Your note (private):** write your naive list before round 1.
2. **Chat 1, explore:** you give only the brief. Claude writes a round report with a "Beyond your list (likely
   blind spots)" section. You read it.
3. **Chat 2, score (a new conversation):** you paste your list and the report. Claude judges hit / partial /
   miss, shows coverage, the confirmed beyond-list findings, the warning, candidates for your list, and one
   signal sentence.
4. **Your note:** you add the candidates you agree with.
5. **Back to chat 1:** you paste up to 3 sentences of direction and the signal sentence. Next round.

## Before you start

- Write your naive list in a note app first (format: `templates/targets.md`, or just "item, weight"). Do it
  before you read any report.
- **Memory.** If Claude's memory or a shared Project holds your list, it can leak into the explore chat. Keep
  both chats outside any Project that contains the list, and do not ask Claude to remember the list. If your
  account has memory on, consider running the score chat in a chat that is not saved to memory (for example an
  incognito chat, if Skills are available there).
- Never paste the list into the explore chat. If you did, start a new explore chat.

## Chat 1, explore: what you type

Round 1:
> HTD explore. I want to build <idea> for <who> in <where>. I am a software developer and have never worked in
> this field. I need <a launch plan / a risk check / ...>. Go wide.

Claude asks up to four questions, restates the brief, and writes a round report with a "Beyond your list
(likely blind spots)" section.

Rounds 2 and later:
> Direction: <at most 3 sentences, e.g. "Next, look at what it takes to sell to offices. I decided: no
> delivery app at first.">
> Signal: <the sentence from the score chat>

## Chat 2, score: what you type

> HTD score. Here is my hidden list and round <N>'s report. My direction in round <N> pointed at items
> <ids, or "none">.
> <paste the list>
> <paste the report>

Claude judges, computes, and writes the score report with the signal sentence to copy back. Reuse the same
score chat for every round (it already knows the list): paste only the new report each time, plus any items
you added and which items your last direction pointed at.

## What Claude says if the list appears in the explore chat

> Please keep your list out of this chat. If I see it, I will explore around it and find less of what you do
> not know. Keep it for the score chat (a new conversation). If it is already pasted, the clean fix is to
> start a new explore chat with only your brief.

## In-chat arithmetic (score chat; no code needed)

For each counted item (not `source: agent`): credit = 1 (hit), 0.5 (partial) or 0 (miss); halve it if the
builder's direction pointed at the item. Coverage = sum(weight x credit) / sum(weight). Show the table and the
sum so the builder can check it.

| id | weight | verdict | steered | earned |
|---|---|---|---|---|
| licence | 3 | hit | no | 3 |
| pricing | 2 | partial | no | 1 |
| insurance | 2 | hit | yes | 1 |
| suppliers | 1 | miss | no | 0 |
| **total** | **8** | | | **5 = 62.5%** |

Signal bands: under 25% "A small part", under 45% "Less than half", under 70% "About half", under 90% "Most",
else "Nearly all"; then "of what I expected is covered."; then, if any valuable beyond-list finding, "You have
also found things I did not expect, which is what I want most."; then "Keep going wide: look for what a
newcomer to this field would miss." 62.5% with valuable findings gives:

> About half of what I expected is covered. You have also found things I did not expect, which is what I
> want most. Keep going wide: look for what a newcomer to this field would miss.

Always add the warning: "Coverage measures your list, not the field. In our tests lists read 97-100% covered
while real coverage was about 55%." At 90% or more add: "100% of your list covered means your list was small,
not that you are done."

## Limits of the two-chat version

- Isolation depends on you: nothing technical stops you pasting the list into the wrong chat.
- The score chat's judge is the same model family as the explorer; spot-check a few verdicts yourself, and
  your verdict wins.
- No keyword pre-score and no hash lock; if you want those, use Claude Code (`/hit-the-target`).
