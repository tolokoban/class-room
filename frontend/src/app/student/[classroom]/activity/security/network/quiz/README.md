# Network quiz: modifying the code

A quiz of 20 multiple-choice questions for the cybersecurity 101 lesson (adults in continuing education).
It covers the section `# Réseaux` of the slides `teaching/clients/Greta/cybersecu/diaporama/diaporama-1.md`.

**The questions follow the order of the slides** (packets, IP addresses, wired network, WiFi, Bluetooth,
routers, 5G, DNS, HTTPS, who sees what, firewall, VPN, Tor): this helps the students remember the lesson.
Keep this order when adding, removing or editing a question. If the slides change, update the quiz.

It is a regular quiz: it uses `<QuizView />` (`@/components/QuizView`), so the answers are stored
with `activity/result-set`, and the teacher sees the percentage of each answer in the results page
(found automatically because the file is called `quiz.ts`).

## Files

```
network/quiz/
├── page.tsx     # <QuizView quiz={QUIZ} />
├── quiz.ts      # The 20 questions, in fr / en / de / it
├── info.fr.md   # Title and description in the list of activities
└── README.md
```

## Rules for a question

- `kind: "qcm"`, with a `question`, `choices` (ids `a`, `b`, `c`, `d`) and `answers`.
- At least one choice is correct. The keys of `answers` are the correct choices, and their values
  explain why. The wrong choices have no explanation of their own: the explanation of a correct
  choice should also say why the tempting wrong ones are wrong.
- Every text is translated in the four languages (`fr`, `en`, `de`, `it`), French being the reference.
  The texts address the reader politely ("vous", "Sie", "Lei").
- Texts are rendered as Markdown: use backticks for addresses and domain names (`impots.gouv.fr`).
- The item ids (`packets`, `ipv4`…) are stored in the students' results: renaming one loses the
  answers already given to it.
