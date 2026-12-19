# Liwa Loop | User test results

**19 December 2026 · Two visitor sessions · Fictional stalls**

Both visitors saved the requested product. Neither completed an enquiry with the correct combination of seller, product and quantity. The failure occurred after the save step.

| Measure | Result |
| --- | ---: |
| Requested card saved | 2/2 |
| Correct seller and product selected at home | 1/2 |
| Correct quantity selected | 0/2 |
| Fully correct draft | 0/2 |
| Mean time, including both unsuccessful attempts | 75.6 s |

## Method

A visitor received a product and quantity to remember. A different card was already in the wallet. The visitor could save additional products, leave the simulated market and draft a follow-up enquiry from the saved cards. A correct result required the intended card to have been saved and the final stall and quantity to match the task. Timing began at task start and ended when the visitor finished the draft or reported difficulty.

## Anonymous observations

The second export included the first visitor’s record. We counted that record once. Both visitors had all three cards in their wallets at departure. A12 is Khalas dates, B07 is a woven palm basket and C03 is a handmade coffee cup.

| Visitor | Requested | Wallet at departure | Final choice | Time | Outcome |
| --- | --- | --- | --- | ---: | --- |
| 1 | A12 × 2 | B07, A12, C03 | A12 × 1 | 120.37 s | Wrong quantity |
| 2 | B07 × 3 | C03, B07, A12 | A12 × 1 | 30.78 s | Wrong product and quantity |

## Interpretation

Both drafts ended at quantity one, the original default. The logs cannot tell us whether visitors left that default unchanged or deliberately chose one. Both visitors had to distinguish the requested product from two alternatives. These observations suggest testing a saved quantity beside each product, an explicit quantity choice and a final review of the stall, item and quantity.

The test did not measure QR scanning, enquiries sent, sales or return visits. An independent pilot with a willing producer could track stall-coded enquiries and actual repeat orders separately.

## Changes after the test

The revised app lets a visitor save an optional planned quantity with a product. If no quantity was saved, the draft starts blank and the visitor must enter a quantity before copying. A review line displays the stall, maker, product, quantity and indicative total together. The user test uses the same controls. The original scores stand until a new volunteer trial. New exports mark the interface version for each session. Future comparisons should keep the two versions separate.

[App version used for this test](https://github.com/arko-basu/LiwaLoop/blob/409bb1a14c3642fa0c0cdf31ef8ad967d304cc93/index.html) · [Separate software checks](SOFTWARE-TESTS.md) · [Live app](https://arko-basu.github.io/LiwaLoop/)
