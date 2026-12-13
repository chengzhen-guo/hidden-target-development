<!-- Hand-written sample standing in for the explorer's round 1 (dry walk-through; no model was run). -->
# Round 1: newsletter signup page, pre-launch review

## Findings
1. **Automated junk signups (high).** Scripts will find the form within days. Add a hidden honeypot field that
   real people never fill in, and turn on the sending service's built-in captcha if the honeypot is not
   enough. Reject more than five submissions per minute from one IP address.
2. **Unsubscribe (high).** Every newsletter must carry a one-click unsubscribe link at the bottom. Test it
   yourself before the first issue.
3. **Privacy policy (high).** Link a short privacy policy right under the button: what you collect (only the
   address), why, how long you keep it, and who the sending service is.
4. **Mistyped addresses (medium).** Check the address format in the browser and suggest corrections for common
   typos such as "gmial.com".
5. **Mobile layout (medium).** Most visitors arrive on phones. Make the field and button large enough to tap
   and keep the form above the fold.
6. **Watch the numbers (low).** After launch, keep an eye on signups.

## Beyond your list (likely blind spots)
- **The welcome email sets expectations.** The first email after signup should say how often you will write and
  what about; people who know what to expect complain less and mark you as spam less.
- Mobile layout (finding 5): developers often test only on a desktop browser.

## Your direction so far
None yet.

## Questions only you can answer
1. Will the newsletter ever be paid?
2. Do you want readers outside Canada and the EU?
