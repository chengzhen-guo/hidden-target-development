<!-- Hand-written sample standing in for the explorer's round 2 (dry walk-through; no model was run). It got
the brief, its round 1 report, the builder's direction sentences and the signal sentence, nothing else. -->
# Round 2: newsletter signup page, pre-launch review

## Findings
1. **Automated junk signups (high).** Honeypot field, the sending service's captcha as a fallback, at most five
   submissions per minute per IP address. (Unchanged.)
2. **Confirm before adding anyone (high).** Use double opt-in: after someone submits the form, send a
   confirmation email with a confirmation link, and add the address only after the click. This also removes
   most fake signups.
3. **The rules on consent (high).** Your readers are covered by Canada's CASL and the EU's GDPR. Both expect
   you to be able to prove consent: keep a consent record per address (date, time, the page and the wording
   they agreed to, and the confirmation click).
4. **Unsubscribe (high).** One-click link in every issue, tested before the first send. (Unchanged.)
5. **Privacy policy (high).** Right under the button. (Unchanged.)
6. **Getting the email delivered (high).** Before the first send, set up SPF, DKIM and DMARC records for your
   domain in the sending service's dashboard. Without them your sender reputation starts at zero and large
   mailbox providers will file you under spam.
7. **Keep your own copy of the list (medium).** Export the list as CSV once a month and keep the backup outside
   the sending service, so a closed account does not take your readers with it.
8. **Mistyped addresses (medium).** Format check and typo suggestions. (Unchanged.)
9. **Welcome email (medium).** Say how often you write and what about. (From round 1.)
10. **Mobile layout (medium).** Large tap targets, form above the fold. (Unchanged.)
11. **Know where signups come from (low).** Add a source tag to links that point at the page (newsletter
    footer, social posts) so you can see which channel brings readers, and track the share of signups that
    confirm.
12. **Store addresses hashed (low).** Store only a hash of each address for privacy.

## Beyond your list (likely blind spots)
- Deliverability (finding 6): new senders rarely know that mail from an unauthenticated domain is filtered.
- Your own copy of the list (finding 7): the account belongs to the provider, the readers should belong to you.
- Source tags (finding 11): without them you cannot tell which channel works.

## Your direction so far
- Round 1: "Next, look harder at the rules for emailing readers in Canada and the EU." Followed: findings 2
  and 3.
- Round 1: "I decided the newsletter stays free, so skip anything about paid tiers." Followed: nothing on
  payments. (Your call; no risk seen.)

## Questions only you can answer
1. Which sending service will you use? Findings 6 and 7 depend on its dashboard.
