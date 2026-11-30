# Detect dangerous emails: modifying the code

A quiz of 20 fake emails (13 dangerous, 7 harmless) for **adults**. The receiver, Camille Dupont
(`STUDENT` in `_/emails/common.ts`), is an adult following a continuing-education course at a training centre
whose addresses end in `@eduvaud.ch`. The texts address the reader politely ("vous", "Sie", "Lei"):
never mention parents, minors or teenagers. Each question shows the **context** of the receiver
(a short sentence), then the email in a window that looks like Thunderbird (without its tabs and toolbar, to save room): folder pane,
message list, headers (From, Reply-To, To, Cc, Bcc, subject, date), HTML body and attachments.
The participant answers "Inoffensif" or "Dangereux".

It is a regular quiz: it uses `<QuizView />` (`@/components/QuizView`), so the answers are stored
with `activity/result-set` like every other quiz, and the teacher sees the percentage of each answer
in the results page (found automatically because the file is called `quiz.tsx`).
The explanation of each email is the `answers` of the quiz item: the teacher reveals it.

Links in the body are never followed. Hovering a link (or tapping it) shows its real `href` in the
status bar at the bottom of the message: this is the main habit the activity teaches.

## Files

```
detect-dangerous-emails/
├── page.tsx                  # <QuizView quiz={QUIZ} />
├── page.module.css           # Choices row as small as possible (overrides QuizView)
├── quiz.tsx                  # Builds the quiz items from EMAILS (choices "safe" / "dangerous")
├── info.fr.md                # Title and description in the list of activities
└── _/
    ├── types.ts              # FakeEmail, EmailAddress, EmailAttachment, AttackKind, Text
    ├── emails/
    │   ├── index.ts          # EMAILS: the order of the questions
    │   ├── common.ts         # STUDENT (the receiver), fakeQrCodeSvg()
    │   └── <id>.ts           # One email per file, in fr/en/de/it
    ├── EmailChoice/          # Caption of the two answers ("Inoffensif" / "Dangereux")
    └── EmailClientView/      # Context banner + Thunderbird-like window
        ├── hooks.ts          # useText, useFormatAddress, useFormatDate, useFormatSize
        ├── translation/      # Labels of the fake client (shared by all the sub-components)
        ├── ClientFolders/    # Spaces bar and folder pane (hidden when the window is narrow)
        ├── ClientThreads/    # Quick filter and message list (one selected row)
        └── ClientMessage/
            ├── MessageHeaders/       # Avatar, sender, buttons, subject, date
            │   └── HeaderRow/        # "To", "Cc", "Bcc", "Reply-To" lines
            ├── MessageBody/          # HTML body + status bar with the hovered link (hooks.ts)
            └── MessageAttachments/   # Attachments bar (icon from the LAST extension, see icon.ts)
```

## The emails

| #   | id                   | Verdict                            | Attack (`AttackKind`)                        |
| --- | -------------------- | ---------------------------------- | -------------------------------------------- |
| 1   | `parcel-colissimo`   | dangerous                          | phishing (card data)                         |
| 2   | `homework`           | harmless                           |                                              |
| 3   | `office365-password` | dangerous                          | spear-phishing                               |
| 4   | `invoice-exe`        | dangerous                          | trojan (`.pdf.exe`)                          |
| 5   | `order-digitec`      | harmless                           |                                              |
| 6   | `inheritance-419`    | dangerous                          | advance-fee-scam (419 scam)                  |
| 7   | `club-typos`         | harmless (trap: spelling mistakes) |                                              |
| 8   | `google-alert`       | harmless (trap: security alert)    |                                              |
| 9   | `ceo-gift-cards`     | dangerous                          | ceo-fraud                                    |
| 10  | `friend-video`       | dangerous                          | account-takeover (genuine sender)            |
| 11  | `scanner-zip`        | dangerous                          | ransomware (password-protected zip)          |
| 12  | `newsletter-fnac`    | harmless                           |                                              |
| 13  | `postfinance-link`   | dangerous                          | phishing (link text ≠ href, subdomain trick) |
| 14  | `whatsapp-gold`      | dangerous                          | spyware (`.apk`)                             |
| 15  | `group-project`      | harmless                           |                                              |
| 16  | `sextortion`         | dangerous                          | sextortion (spoofed sender)                  |
| 17  | `parking-qr`         | dangerous                          | quishing (QR code)                           |
| 18  | `password-reset-sbb` | harmless (trap: time limit)        |                                              |
| 19  | `exam-macro`         | dangerous                          | macro-virus (`.xlsm`)                        |
| 20  | `norton-support`     | dangerous                          | tech-support-scam                            |

## Where to change what

| To change…                                       | Edit…                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------ |
| The text of an email, its explanation or context | `_/emails/<id>.ts` (all four languages)                            |
| The order of the questions                       | `_/emails/index.ts`                                                |
| Add an email                                     | create `_/emails/<id>.ts` (copy `homework.ts`), add it to `EMAILS` |
| A label of the fake client                       | `_/EmailClientView/translation/`                                   |
| The look of the window                           | the `*.module.css` of the sub-component concerned                  |
| The icon of an attachment type                   | `_/EmailClientView/ClientMessage/MessageAttachments/icon.ts`       |
| The answers' captions                            | `_/EmailChoice/`                                                   |

## Pitfalls

- **Never change an email `id`, nor the choice ids `safe` / `dangerous`** (in `quiz.tsx`):
  the results already stored for the classes refer to them.
- An email is dangerous if and only if it has an `attack`: `quiz.tsx` uses it to choose the correct answer.
- The `html` of the emails is injected with `dangerouslySetInnerHTML`. It is trusted because it is written
  in this folder; never put text coming from a user in it. No `<img>`, no `<script>`, no external resources.
  Inline `style` attributes are allowed there (they represent the design of a third-party sender),
  unlike in the components where only theme variables are used.
- In the body, the clue of a dangerous link must be in its `href`, since it is what the status bar shows.
- Layout: `page.module.css` overrides the rows of `QuizView` (header / question `1fr` / choices `auto`)
  and stretches the question. Inside it, the context is `auto` and the window takes all the remaining height;
  the body of the message is the part that grows (long emails scroll). Every level uses `minmax(0, 1fr)`
  and `min-height: 0`, otherwise a long email would push the choices out of the screen.
- `fakeQrCodeSvg()` draws something that looks like a QR code but cannot be scanned, on purpose.
- The `context` and `explanation` fields are Markdown (rendered by `<Md />`); escape the backticks
  inside template strings.
