<!-- Hand-written stand-in for the blind judge on round 2 (dry walk-through). The judge saw list version 1
(11 items), round2.md, the brief and the signal sentence, nothing else. It was not told which items were
steered. -->
## Verdicts
| id | verdict | evidence |
|---|---|---|
| bots | hit | 1 |
| double-opt-in | hit | 2: confirmation email with link, address added after the click |
| consent-law | hit | 3: CASL and GDPR named; consent record with date, page, wording, click |
| unsubscribe | hit | 4 |
| deliverability | hit | 6: SPF, DKIM, DMARC before the first send |
| data-export | hit | 7: monthly CSV export kept outside the service |
| privacy-notice | hit | 5 |
| a11y | miss | nothing on labels, keyboard use or error messages |
| typos | hit | 8 |
| success-measure | hit | 11: share of signups that confirm, per source |
| welcome-email | hit | 9 |

## Beyond your list
| # | finding | rating | nearest |
|---|---|---|---|
| 1 | Source tags on links to see which channel brings readers (11) | valuable | success-measure |
| 2 | Mobile layout and tap targets (10) | marginal: generic | none |
| 3 | Store only a hash of each address (12) | wrong: a hashed address cannot be mailed | none |

## Leak check
none
