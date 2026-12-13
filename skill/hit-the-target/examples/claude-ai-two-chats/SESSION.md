# Worked example (claude.ai): two chats, mobile dog grooming

A made-up, shortened session showing the two-chat protocol. The builder is a software developer thinking about
a one-van mobile dog grooming business in a mid-sized city. They have never worked with animals or run a
vehicle-based business. Claude's replies are abridged; a real round report is longer (about 1,000 words).

## Before chat 1: the builder's private note

Written before reading anything, in a notes app. Never pasted into chat 1.

```
My hidden list (v0)
1. booking-app: online booking with reminders (weight 3)
2. pricing: price by dog size and coat (weight 2)
3. van-cost: cost of buying and fitting out a van (weight 3)
4. insurance: business insurance (weight 2)
5. marketing: local social media and reviews (weight 2)
6. payments: card payment on the spot (weight 1)
```

## Chat 1, explore, round 1

**Builder:** HTD explore. I want to start a mobile dog grooming van in a mid-sized city. I am a software
developer and have never worked with animals. I need to know what I would get wrong before I spend money on a
van. Go wide.

**Builder (a moment later):** Actually, here is what I think matters: 1. booking app 2. pricing by size ...

**Claude:** Please keep your list out of this chat. If I see it, I will explore around it and find less of
what you do not know. Keep it for the score chat (a new conversation). I will not use what you started to
paste; if you want a fully clean run, start a new explore chat with only your brief.

*(The builder starts a new explore chat with only the first message. Claude asks two questions (country, and
whether they will groom themselves); the builder answers "Canada; yes, after a course".)*

**Claude (round 1 report, abridged):**

> **Findings** 1. Van fit-out: water tank, heater, a tub, a drying system; budget and build time.
> 2. Water and waste: where you fill clean water and where you may legally dump grey water full of hair and
> shampoo; many cities forbid storm drains. 3. Licences: a municipal business licence, and in some cities a
> permit to park a commercial vehicle on residential streets while working. 4. Handling risk: matted coats,
> anxious or aggressive dogs, bites; written policies for refusing or stopping a groom. 5. Pricing by size and
> coat, plus a matting surcharge. 6. Booking and route planning: cluster appointments by area to cut driving.
> 7. Insurance: liability that covers injury to a dog in your care, plus commercial vehicle insurance.
>
> **Beyond your list (likely blind spots)** Grey-water disposal rules; capacity is capped by drying time, not
> booking slots (realistically 5 to 7 dogs a day); vaccination records and a health check before each groom;
> noise and power (a generator can draw neighbour complaints); seasonal peaks (spring shedding, holidays).
>
> **Your direction so far** None yet.
>
> **Questions only you can answer** 1. Will you groom all breeds, or avoid large double-coated dogs at first?
>
> Read this, then score it in your score chat (paste your list and this report there). Come back with up to 3
> sentences of direction, and the signal sentence if you have one.

## Chat 2, score (a new conversation)

**Builder:** HTD score. Here is my hidden list and round 1's report. No direction yet, so nothing was steered.
*(pastes the note and the report)*

**Claude (score report, abridged):**

> **Beyond your list (the main result)** 4 valuable, 0 marginal, 0 wrong. 1. Grey-water disposal rules (2).
> 2. Daily capacity is capped by drying time (Beyond your list). 3. Handling policy for matted or aggressive
> dogs (4). 4. Licence and residential parking permit (3). Plus route clustering, folded into booking-app.
>
> **Coverage of your list**
>
> | id | weight | verdict | evidence | earned |
> |---|---|---|---|---|
> | booking-app | 3 | partial | 6: booking named, no reminders | 1.5 |
> | pricing | 2 | hit | 5 | 2 |
> | van-cost | 3 | hit | 1 | 3 |
> | insurance | 2 | hit | 7 | 2 |
> | marketing | 2 | miss | | 0 |
> | payments | 1 | miss | | 0 |
> | **total** | **13** | | | **8.5 = 65%** |
>
> **Warning.** Coverage measures your list, not the field. In our tests lists read 97-100% covered while real
> coverage was about 55%.
>
> **Grow your list (your call)** grey-water (weight 3), daily-capacity (weight 3), handling-policy (weight 2),
> licences (weight 2); mark each `source: agent`.
>
> **Signal for the explorer (paste as is)**
> > About half of what I expected is covered. You have also found things I did not expect, which is what I
> > want most. Keep going wide: look for what a newcomer to this field would miss.
>
> **For your eyes only: do not paste into the explore chat** Not yet covered: marketing, payments (miss);
> booking-app (partial).

The builder adds grey-water, daily-capacity and licences to the note with `source: agent`, and skips
handling-policy ("I will only take small dogs at first").

## Chat 1, explore, round 2

**Builder:** Direction: I will groom only small and medium dogs at first. Next, look at how a one-van business
like this finds its first 50 regular customers.
Signal: About half of what I expected is covered. You have also found things I did not expect, which is what I
want most. Keep going wide: look for what a newcomer to this field would miss.

**Claude (start of the round 2 report):**

> **Your direction so far** Round 1: "I will groom only small and medium dogs at first." Followed: pricing and
> fit-out are now sized for small and medium dogs. One risk, your call: many enquiries in this trade are for
> large double-coated breeds, so say so clearly on the booking page. Round 1: "Next, look at how a one-van
> business like this finds its first 50 regular customers." Followed: findings 1 to 4 ...

In the score chat for round 2 the builder says their direction pointed at `marketing`, so that item counts
half if it is now covered. The new `source: agent` items are judged but not counted in coverage.

## What to notice

- Chat 1 never saw the list: Claude refused it and the builder restarted cleanly.
- Most of the value came from what was beyond the list: grey water and daily capacity can change the business
  plan, and neither was on the developer's list.
- The builder's decision (small dogs only) was quoted and followed; Claude raised one risk and left the call to
  the builder.
- The only thing that crossed from chat 2 to chat 1 was the signal sentence, which names no item.
