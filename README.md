# Liwa Loop

**The visitor remembers the dates. Can they find the family who sold them?**

Tatweer Hackathon · Track 2, Community · Al Dhafra

## Working demo

**[Open the live app](https://arko-basu.github.io/LiwaLoop/)** · [Try the user test](https://arko-basu.github.io/LiwaLoop/#test) · [User test results](TESTS.md) · [Software checks](SOFTWARE-TESTS.md)

**What we observed in the first version.** Both visitors saved the requested product. One found the right maker again. Neither completed a fully correct draft, and both final quantities were one. Both outcomes are included in the report.

**What changed.** The revised app lets a visitor save an optional planned quantity with a product. If no quantity was saved, the draft starts blank and the visitor must enter a quantity before copying. A review line displays the stall, maker, product, quantity and indicative total together. The user test uses the same controls. The original scores stand until a new volunteer trial.

[Watch the demo](DEMO.md) · [Open the 46-second MP4](LiwaLoop-demo.mp4) · [Open the app source](index.html)

![Demonstration of a fictional Liwa stall, product card, contact QR, saved product and bilingual draft](walkthrough.gif)

## Who benefits

A family producer in Al Dhafra can give a visitor a connection to one specific item even after the market closes. At [Tatweer's own exhibition](https://tatweerhackathon.com/families), 20 indoor and 10 outdoor kiosks offer a potential setting for a small trial. The three sample makers and their prices are fictional. No stall is an announced partner.

## Two ways to take a product home

1. **On the seller's device** — Choose **Make a card**. Enter an approved public UAE business phone, a product, price, town and stall reference. Generate or print the card. A visitor scans the QR to save a phone contact with product details in the note. They can later contact the seller independently. No buyer phone list is collected.
2. **On a visitor's device running the app** — Save a displayed product to the local browser. Reopen **Saved**, create a draft in English or Arabic and copy it. The visitor chooses whether to send it. A downloaded calendar file can be imported to revisit the item after 30 days.

Scanning a contact does not populate the web app on another device. The current prototype has no shared directory, stock feed, server, messaging integration or checkout. The QR encodes a vCard, not a link. Contact apps differ in how they handle notes. Check the card before printing. Some browsers restrict storage for local files. Download a copy if needed.

## Run and reproduce

Download [index.html](index.html) using GitHub's raw download button and open the file in a browser. No build process, accounts or additional files are required. Use **Stalls** to try the fictional examples. Sample cards omit phone numbers. The **User test** tab runs a separate exercise without changing saved cards.

Run `node checks.cjs` for automated checks. During development, a separate QR decoder also read the sample codes from the rendered screen. That is a software check. Only actual volunteers count as user tests.

## What counts as evidence

The timed test asks each visitor to save the specified product among three stalls, leave the simulated market, find it again among saved cards and draft an enquiry for a given quantity. One unrelated product is already in the test collection. An accurate draft requires the correct merchant, product and quantity. An incomplete attempt counts as unsuccessful. No message is sent.

After two distinct, consenting testers complete the exercise, the app can produce a summary and anonymous TESTS.md. The data stays in the browser where supported until the user exports or clears it. Review comments before sharing. The scenario measures short-term task completion. It cannot establish a sale or a real later return.

For a 30-day pilot, ask one willing Al Dhafra producer to issue a distinct stall code. Count cards given out, later enquiries quoting that code, and completed repeat sales separately. A contact save, draft or reminder alone is not revenue. Compare with a similar event where ordinary contact cards were used if possible. Keep the pilot data aggregated.

## Implementation

A self-contained HTML file handles local storage, English and Arabic drafts, a vCard 3.0 exporter, an iCalendar event and an offline QR encoder. No QR generation service receives the phone number. This prototype was developed during the hackathon with AI assistance.

[Challenge](https://tatweerhackathon.com/hackathon) · [vCard specification](https://www.rfc-editor.org/rfc/rfc2426.html) · [iCalendar specification](https://www.rfc-editor.org/rfc/rfc5545.html)
