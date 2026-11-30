import FR from "./translation.fr";

const EN: typeof FR = {
  cipherText: "Encrypted text",
  close: "Close",
  compute: "Continue",
  distancesTitle: "Distances and divisors (from 2 to 20)",
  columnDistance: "Distance",
  columnDivisors: "Divisors",
  divisorsTooltip: "Divisors: $1",
  divisorsTitle: "Number of distances divisible by each length",
  enough: "Well done! These groups are enough to guess the length of the key.",
  errorAlreadySelected: "The group $1 is already highlighted.",
  errorTooLong: "A group cannot have more than $1 letters.",
  errorTooShort: "A group must have at least $1 letters.",
  errorUnique:
    "The group $1 appears only once in the encrypted text: it tells us nothing. We need at least two occurrences to measure a distance.",
  groupOccurrences: "$1 occurrences",
  hint: "Hint: the group $1 appears $2 times in the encrypted text.",
  hintButton: "Give me a hint",
  keyLengthLabel: "According to this table, how many letters does the key have?",
  keyLetterFor: "Letter #$1 of the key",
  loading: "Loading…",
  more: "More...",
  mostFrequent: "Most frequent letter:",
  next: "Next step",
  noDivisor: "none",
  noDivisorExplanation:
    "These distances share no divisor between 2 and 20: some of these repeats probably happen by chance. Try another group instead.",
  noHint: "Sorry, no group of $1 letters appears at least $2 times in this text.",
  notEnough:
    "These groups are not enough yet to guess the length of the key. Highlight another group, or remove the ones that may repeat by chance.",
  pickEnd: "First letter chosen. Now click on the last letter of the group.",
  previous: "Previous step",
  removeGroup: "Remove this group",
  restart: "Start over",
  restartConfirm:
    "Do you really want to erase everything and start over with a new text and a new key?",
  source: "Source of the text:",
  step: "Step $1 of 3: $2",
  step1:
    "The Vigenère cipher shifts each letter of the text by a number of places given by a letter of the key, and the key is repeated all along the text. When the same group of plain letters falls twice under the same part of the key, it gives the same encrypted group twice.",
  step1Hint:
    "Beware: short repeats can happen by chance. A longer group, or one that comes back more often, is a stronger clue.",
  step1How:
    "Look in the encrypted text for groups of at least three consecutive letters that repeat. Choose a color below, then click on the first and on the last letter of the group (with a mouse, you can also drag). All the other occurrences of the group get the same color.",
  step1Title: "Spot the repeats",
  step2:
    "If a group repeats because the same plain text fell under the same part of the key, then the distance between its two occurrences is a multiple of the length of the key.",
  step2How:
    "For each group, we count the number of letters from the start of one occurrence to the start of the next, then we look for the divisors of each of these distances. This gives us a clue about the length of the key.",
  step2Hint:
    "The length of the key divides all the distances, or almost all of them (some repeats happen by chance). But beware: when a length divides a distance, its own divisors divide it too.",
  step2Title: "Measure the distances",
  step3:
    "With a **key of $1 letters**, we split the encrypted text into $2 streams: letter #1 of the key encrypted letters 1, $3, $4…, letter #2 encrypted letters 2, $5, $6…, and so on. All the letters of a stream were shifted the same way: each stream is a simple Caesar cipher.",
  step3How:
    "In French, the most frequent letter is E. For each stream, find the letter of the key that turns an E into the most frequent letter of the stream (the letter A shifts by 0 places, B by 1 place, C by 2 places…). The decrypted text appears little by little in the left column.",
  step3Title: "Find the key",
  streamHelp:
    "All the letters of this stream were shifted by the same number of places. As E is by far the most frequent letter in French, the most frequent letter of the stream is very likely an encrypted E: the gap between them gives the letter of the key. If the result does not look like French, try to match the second or third letter of the list with an A, an S or an I, which are also very frequent.",
  streamTitle: "Frequencies of the letters of stream #$1",
  success: "Well done! You broke the Vigenère cipher. The key was $1.",
  title: "Breaking the Vigenère cipher",
  encrypt: "Encrypt",
  intro:
    "Before breaking a Vigenère cipher, let's see how a message is encrypted. On the left, the fable “Le Corbeau et le Renard” (The Crow and the Fox) by La Fontaine, after Aesop, written in uppercase, without spaces or punctuation.",
  introContinue: "Continue",
  introDone:
    "The text is now encrypted with the key **$1**. Notice that the same plain letter can become different encrypted letters depending on its position: this is what makes this cipher much harder to break than a simple Caesar cipher.",
  introKey:
    "The Vigenère cipher uses a key: each letter of the key tells by how many places some letters of the text must be shifted. Choose a key of 3 letters (from A to Z).",
  introKeyLabel: "Key:",
  introShift:
    "With A = 0, B = 1, C = 2…, the letter $1 means a shift of $2 places: each highlighted letter moves $3 places forward in the alphabet (after Z, we go back to A).",
  introShifting: "Shift: $1 / $2",
  introStream:
    "We will now apply a Caesar cipher to one letter every three: the letters highlighted on the left (#$1, #$2, #$3…) will all be shifted with letter #$4 of the key: **$5**.",
  introTitle: "Introduction: encrypting with Vigenère",
  introYourTurn: "Your turn now!",
  introYourTurnHow:
    "You will get a text encrypted the same way, but with an unknown key, whose length you do not even know. It's up to you to find it!",
  start: "Start",
  searchCount: "$1 match(es)",
  searchPlaceholder: "Search letters in the encrypted text…",
};

export default EN;
