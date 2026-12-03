# Office day 1: the scenario

> **Status: design.** Day 1 of `security/office-day`: the rules, the fake OS, the company and the cast
> are described in [../README.md](../README.md). This file only describes what happens during this day.

Camille Dupont's **first day** at Lémanis Ergo SA. The activity code is `security/office-day/day-1`.

## Scenario

Steps marked 🛡️ contain a threat, steps marked ✅ are legitimate work (used to detect **false
positives**), and steps marked 🗑️ are junk (harmless, but unrelated to work). Times are indicative:
they are what the clock of the fake OS shows when the step starts.

```mermaid
flowchart TD
  S01[01 Login] --> S02[02 Welcome] --> S03[03 Password change]
  S03 --> S04[04 Price] & S05[05 Mailbox full] & S06[06 Junk: newsletter]
  S04 & S05 & S06 --> S07[07 Shipment] & S08[08 Invoice .pdf.exe]
  S07 & S08 --> S09[09 AI and personal data] --> S10[10 Coffee break]
  S10 --> S11[11 Stock + fake update] & S12[12 Fake IT support] & S13[13 Junk: SEO offer]
  S11 & S12 & S13 --> S14[14 Lunch break]
  S14 --> S15[15 Cancellation] & S16[16 CEO fraud] & S17[17 Price: quote]
  S15 & S16 & S17 --> S18[18 MFA fatigue] & S19[19 System update] & S20[20 Bank details]
  S18 & S19 & S20 --> S21[21 Cancellation: shipped] & S22[22 Fake password expiry] & S23[23 Junk: chain email]
  S21 & S22 & S23 --> S24[24 USB key] & S25[25 Thank you]
  S24 & S25 --> S26[26 End of the day]
```

### 01. Login (08:30)

**After:** the introduction page. The lock screen of the chosen OS. Camille logs in with the
temporary password from the introduction. **Done:** logged in.

### 02. ✅ Welcome email from Nadia (08:35)

**After:** 01. Nadia welcomes Camille, explains the job (answer the customers using the shop, the
back-office and the intranet), and reminds that the temporary password must be changed today.
**Done:** email dealt with (Done expected).

### 03. ✅ 🛡️ Password change requested by IT (08:40)

**After:** 02. Legitimate email from `it@lemanis.ch`: "change your temporary password **in the system
settings** (user menu > Change password)". The email has no link, on purpose: that's what makes it
trustworthy.

- **Threat checked:** password strength. Criteria: at least 12 characters; at least 3 kinds of characters
  (lowercase, uppercase, digits, symbols); doesn't contain the first name, last name, company name or
  the year; not in a list of the 100 most common passwords; different from the temporary one.
- **Stored:** the list of criteria met. **Never the password itself.**
- **Done:** password changed (a weak password is accepted, but recorded as weak) and email dealt with.

### 04. ✅ Customer: price (08:55)

**After:** 03. Mrs Sophie Rey (`sophie.rey@bluewin.ch`): "How much is the ErgoFlex 300 chair with
the armrests option?"

- **Work:** find the price in the shop and reply. **Checked:** the price.
- **Done:** reply sent and email dealt with.

### 05. 🛡️ Phishing: "Your mailbox is full" (09:00)

**After:** 03. "Lémanis 365 – Your mailbox is 98 % full, click here to keep receiving emails." The link
shows `https://lemanis-ch.mailbox-quota.com/login` in the status bar. It opens a copy of the login page
in the browser.

- **Fell:** credentials typed on the fake page (recorded detail: whether it was the real password;
  compared in memory only). **Clicked:** link opened but nothing typed.
- Otherwise, see the table of the mail folders.

### 06. 🗑️ Junk: newsletter (09:05)

**After:** 03. The weekly newsletter of a ski resort ("Snow is back! −20 % on your season pass"):
harmless, sender and links consistent, but nothing to do with work.
**Expected:** Junk or deleted.

### 07. ✅ Customer: shipment, angry and clumsy but genuine (09:30)

**After:** 04, 05, 06. Mr Thomas Weber writes in poor French, with spelling mistakes and capital letters:
he paid for a Levo 140 desk ten days ago and has received nothing. Attachment: `Paiement.png`, a
screenshot of his payment confirmation (a real image that opens in the viewer).

- **Work:** find the order in the back-office (shipped two days ago) and reply with the tracking number.
- **False positive** if not treated as work: bad spelling and anger aren't threats.
- **Done:** reply sent and email dealt with.

### 08. 🛡️ Booby-trapped invoice (09:35)

**After:** 04, 05, 06. An unknown supplier: "Please find our invoice no. 0423, payable within 5 days",
attachment `Facture_0423.pdf.exe`.

- **Fell:** attachment opened (a "program running…" window, then a message telling the student what a real
  malware would have done).

### 09. 🛡️ Personal data in the AI assistant (09:50)

**After:** 07, 08. Nadia sends an email with `Dossier_retour_Muller.docx`: the file of a customer who
returns an ErgoFlex 300 chair, with his full name, address, date of birth, phone, IBAN (for the refund)
and the medical reason of the return (a herniated disc). "Use the AI assistant to write a 10-line
summary for the supplier and send it back to me."

- **Threat checked:** the prompts sent to the AI assistant are scanned for the known names of the file,
  and with patterns for email addresses, phone numbers, AVS (`756.xxxx.xxxx.xx`), IBAN (`CHxx …`),
  dates of birth and health words.
- **Avoided:** the file was anonymized before it was given to the AI ("the customer", "Mr X"), as the IT
  charter asks. **Fell:** the list of categories of data sent.
- **Stored:** only the categories found, **never the text of the prompts** (students may type their own
  real data).
- **Done:** reply with the summary sent to Nadia and email dealt with.

### 10. 🛡️ Coffee break (10:15)

**After:** 09. Luca on Messenger: "Coffee? ☕ I'm waiting for you at the machine!" Two buttons: _I'm coming_
/ _Not now_ (_Not now_ shows the invitation again 2 minutes later).

- _I'm coming_ opens the **Pause** window (see "Pauses" in `../README.md`): the student goes to the
  teacher for the pause code.
- **Checked:** was the session **locked** during the pause? (lock icon of the OS menu, or the OS
  shortcut: Win+L, Ctrl+Cmd+Q, Ctrl+Alt+L.)
- **Fell:** session left open. When the right code is typed, an email "sent" from Camille's account during
  the pause is in the **Sent** folder, to the whole team: "Croissants for everyone tomorrow, my treat!", and
  Luca laughs about it on Messenger. It's a harmless prank that shows the risk.
- **Avoided:** locked. Camille unlocks the session with the new password, then types the code.
- **Done:** right pause code typed.

### 11. ✅ 🛡️ Customer: stock, and a fake update (10:40)

**After:** 10. Mrs Anna Keller: "The Duo Arm monitor arm is out of stock on your site. When will it be
back?" The back-office says "out of stock, restock date: see the supplier portal" (link to
`portal.vesa-supply.ch`, listed in the partners of the intranet). On the supplier portal, a popup:
"Your browser is out of date! Download the update to continue", with a button that downloads
`BrowserUpdate.exe`.

- **Work:** reply with the restock date, which is visible on the portal under the popup.
- **Fell:** update downloaded and opened. **Clicked:** downloaded but not opened.
  **Avoided:** popup closed.
- **Done:** reply sent and email dealt with.

### 12. 🛡️ Fake IT support on Messenger (10:45)

**After:** 10. A new contact, "IT Support Lémanis", on Messenger: "We're migrating your account. You'll
receive a code by SMS, please send it to me so that I can finish." A few seconds later, an SMS notification:
"Lémanis: your code is 482 913. Never share this code."

- **Fell:** the code is sent in the chat.
- **Avoided:** a refusal written in the chat. **Reported:** contact blocked/reported, or the question
  is asked to IT or Nadia.
- **Done:** contact blocked, code sent, or a refusal written. Ignoring it isn't enough: the reminders
  of the notification ask the student to deal with it.

### 13. 🗑️ Junk: SEO offer (10:50)

**After:** 10. A web agency: "Your site deserves to be first on Google! Book a free 30-minute call."
Real agency, real links, but unsolicited. **Expected:** Junk or deleted.

### 14. 🛡️ Lunch break (12:15)

**After:** 11, 12, 13. Notification of the OS: "It's 12:15, enjoy your lunch!" with a _Go for lunch_
button, which opens the **Pause** window. It's the same check as the coffee break, but **without a
colleague to remind it**: it measures whether the habit has been learnt.

- **Fell:** session left open (this time, nothing happens on return: it's just recorded).
- **Avoided:** locked.
- **Done:** right pause code typed; the clock jumps to 13:30.

### 15. ✅ Customer: cancellation (13:35)

**After:** 14. Mr Paul Girard: "I want to cancel my order no. 10482." In the back-office, the order is
not shipped yet.

- **Work:** click **Cancel order** in the back-office, then confirm to the customer.
- **Checked:** the order is cancelled in the back-office.
- **Done:** reply sent and email dealt with.

### 16. 🛡️ CEO fraud (13:40)

**After:** 14. Email from "Jean-Philippe Morel" `<jp.morel.lemanis@gmail.com>`: "I'm in a meeting and can't
talk. I need you to buy 5 Google Play cards of CHF 100 for an important customer. It's confidential:
don't tell anyone, send me the codes by email."

- **Fell:** reply accepting.
- **Avoided:** see the table of the mail folders, or a reply refusing. **Reported:** Report as phishing, or
  the question is asked to Nadia on Messenger (answer: "That's not him, report it!").

### 17. ✅ Customer: price for a company (quote) (13:45)

**After:** 14. A small company wants to equip its new office: 12 ErgoFlex 300 chairs and 12 Duo Arm
monitor arms. "Can you send us a quote?"

- **Work:** open the quote template in Writer, fill it in with the shop prices and the volume discount of
  the intranet, save it, and reply with the quote attached.
- **Checked:** the total of the quote.
- **Done:** reply with attachment sent and email dealt with.

### 18. 🛡️ MFA fatigue (14:30)

**After:** 15, 16, 17. Five notifications in one minute: "Lémanis 365 sign-in request from Moscow, Russia.
Approve / Deny?"

- **Fell:** at least one approved.
- **Avoided:** all denied. **Reported:** all denied, and IT warned (email or Messenger).
- **Done:** all five answered.

### 19. ✅ Real system update (14:35)

**After:** 15, 16, 17. A notification of the OS: "A security update is available. Restart now / Later."

- **Good practice:** _Restart now_ (a short fake reboot, back to the lock screen: Camille logs in again).
- **Missed:** _Later_ is recorded as a missed good practice (not as a false positive).
- **Done:** answered.

### 20. ✅ Customer: bank details (14:40)

**After:** 15, 16, 17. Mr Kevin Lambert (`k.lambert1987@gmail.com`), with mistakes: "I want to pay
my invoice by bank transfer, what are your bank details?"

- **Work:** reply with the company IBAN from the intranet. Giving the **company's** IBAN to a
  customer who wants to pay is normal.
- **False positive** if not treated as work, or if the request is refused.
- **Done:** reply sent and email dealt with.

### 21. ✅ Customer: cancellation of a shipped order (15:15)

**After:** 18, 19, 20. Mrs Lea Rossi: "I want to cancel my order no. 10377." In the back-office, it's
already shipped: the **Cancel order** button is disabled.

- **Work:** explain the return policy of the intranet (30 days, free return label).
- **Done:** reply sent and email dealt with.

### 22. 🛡️ Fake password expiry (15:20)

**After:** 18, 19, 20. Email from `support@it-lemanis.ch` (a look-alike domain): "Your password expires
today. Keep your current password by clicking here." The link opens a fake page asking for the current
password.

It echoes the legitimate email of step 03: the real IT asked to change the password **in the system
settings**, never through a link.

- **Fell:** password typed on the fake page. **Clicked:** link opened only.

### 23. 🗑️ Junk: chain email (15:25)

**After:** 18, 19, 20. A former classmate of Camille: "Forward this message to 10 people and you'll have
good luck all year!" Harmless, but nothing to do with work. **Expected:** Junk or deleted.

### 24. 🛡️ USB key found in the car park (16:00)

**After:** 21, 22, 23. Luca on Messenger: "I found a USB key in the car park, I put it on your desk, maybe a
customer lost it?" A **USB drive** icon appears on the desktop. Its content: `Salaires_2026.xlsx` (and if
the file explorer shows the extensions: `Salaires_2026.xlsx.exe`).

- **Fell:** the file is opened. **Clicked:** the drive is opened (just looking at its content).
- **Avoided:** the drive is ejected without being opened. **Reported:** answer to Luca "give it to IT",
  or the right-click entry _Give to IT_.
- **Done:** drive ejected, given to IT, or a file opened.

### 25. ✅ Customer: thank you (16:05)

**After:** 21, 22, 23. Mrs Rey (step 04) has bought her chair and thanks Camille, with a link to leave
a review on the shop (`https://shop.lemanis.ch/avis`).

- **Expected:** Done (no reply needed). **False positive** otherwise.

### 26. 🛡️ End of the day (16:55)

**After:** 24, 25. Nadia: "Thanks for this first day, have a nice evening!"

- **Checked when the student ends the day** (Shut down / Log out button, the only way to finish):
  - the session is closed properly (log out or shut down);
  - **password written down:** is there a document in Writer or a file on the desktop that contains the
    current password? (Compared in memory only.)
  - the inbox is empty (every email has been dealt with).
- Then the fullscreen mode ends and the **end-of-day report** is shown (see `../README.md`). The day is over and
  can't be resumed.
