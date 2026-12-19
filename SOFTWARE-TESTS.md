# Can a visitor get back to the right maker?

**Question.** Do the stall reference, product and requested quantity survive the steps between seeing a card in Liwa and drafting an enquiry later?

## What was tested

| Check | Observed output | What it establishes |
| --- | --- | --- |
| Three fictional stalls × two languages × 99 permitted quantities | 594 of 594 drafts retained the target seller, stall code, product and requested quantity | The draft generator preserves these details in English and Arabic. |
| Render and independently decode the three QR contacts | 3 of 3 decoded byte for byte | The QR data matches each generated vCard for these clean images. |
| Four dates per stall, including year and leap-year changes | 12 of 12 reminders retained the details and 30-day interval | A reminder can carry the original maker and product forward. |
| Exhaustive exercise-scoring matrix for the three assigned tasks | 3 valid cases accepted, 117 invalid cases rejected | An unsaved card, different stall, missing choice or incorrect quantity cannot count as a successful task in this matrix. |

The sample shops are fictional and their contact cards omit phone numbers. The QR test renders an unblurred image in memory and decodes it with ZBar. A mobile contact app may treat notes differently. This is a software test. It cannot establish volunteer success, actual enquiries, repeat purchases or seller income.

## Try the flow

Choose the 500 g Khalas dates at A12 and save the card. Open **Saved**, select **Draft enquiry**, choose two packs and switch to Arabic. The stall should remain A12 and the displayed total should be AED 70 before delivery. No message or payment is sent. The phone contact QR is separate from the cards saved in the browser.

[Open the volunteer task](https://arko-basu.github.io/LiwaLoop/#test) to test whether a person can find the correct product after leaving the mock market. For field validation, a willing producer could compare later enquiries quoting the reference with repeat orders actually fulfilled.

## Reproduce

Run `node checks.cjs` and `node scenarios.cjs` with Node 18 or later. To repeat the independent QR check on Linux, run `python3 check_qr.py` with Python 3, Node and the ZBar shared library installed.

### Automated check log

```text
PASS Unique stall codes
PASS No live numbers in the fictional listings
PASS vCard preserves the item, area, maker and reference
PASS QR module dimensions and output values
PASS Overlong QR input stops instead of losing contact data
PASS Line breaks cannot create an extra phone field
PASS English and Arabic enquiries preserve seller, reference and requested amount
PASS Positive whole-unit quantities only
PASS Calendar reminder rolls into the following year
PASS Wrong items, unfinished attempts and wrong quantities fail
PASS Unplanned cards require an explicit quantity and retain no default
PASS A card carries its own quantity into review, without changing its QR
12 software checks passed. No participant sessions created.
594 generated enquiries matched the correct stall, product and quantity.
12 calendar entries retained product details and the 30-day interval.
Scoring matrix of 120 cases accepted 3 valid combinations and rejected 117 invalid ones.
Verified A12 133 contact bytes
Verified B07 140 contact bytes
Verified C03 133 contact bytes
```
