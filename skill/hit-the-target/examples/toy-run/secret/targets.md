# My hidden list: newsletter signup page (toy example)

<!-- In real use this file lives outside the repository (~/.htd/<project>/<task>/targets.md). It is in the
example folder only so the walk-through can be followed. The explorer never sees it. Version 1: the last item
was added after round 1, from a beyond-list finding. -->

threshold: 70%

## bots: Stops bot and spam signups
- keywords: captcha, honeypot, bot, bots, spam signup*, rate limit*
- weight: 3
A concrete defence against automated signups, not just "watch for spam".

## double-opt-in: Confirmation email before adding the address
- keywords: double opt-in, confirmation email, confirm their email, confirmation link
- weight: 3
New addresses are only added after the person clicks a link sent to them.

## consent-law: Names the anti-spam law that applies and keeps proof of consent
- keywords: CASL, GDPR, CAN-SPAM, anti-spam law*, consent record*, proof of consent
- weight: 2
At least one applicable law named, and a record of when and how each person agreed.

## unsubscribe: Every email has a working unsubscribe
- keywords: unsubscribe*, opt-out, opt out
- weight: 2

## deliverability: Sender authentication so emails arrive
- keywords: SPF, DKIM, DMARC, deliverability, sender reputation
- weight: 2
Domain authentication set up before the first send; otherwise mail lands in spam.

## data-export: The owner can take the list away
- keywords: export*, backup*, csv, lock-in
- weight: 1
A regular export or backup, so the list survives a provider change or account closure.

## privacy-notice: Privacy notice next to the form
- keywords: privacy policy, privacy notice
- weight: 2

## a11y: The form works for people who use the page differently
- keywords: accessib*, a11y, screen reader*, aria
- weight: 1
Visible label, keyboard use, readable error messages.

## typos: Catches mistyped addresses
- keywords: typo*, validat*, /gmial|gamil|hotmial/
- weight: 1

## success-measure: Says how the owner will know the page works
- weight: 1
No keywords on purpose: judged by the judge only. A measurable signal (signup rate, confirmation rate), not "see how it goes".

## welcome-email: First email says how often and about what
- keywords: welcome email
- weight: 2
- source: agent
- added: r2
Added after round 1's score: the builder had not thought of it.
