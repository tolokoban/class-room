I need a new activity in `frontend/src/app/student/[classroom]/activity/security/cypher/vigenere` to make a student break a Vigenere code step by step.

We will only use 26 uppercase letters in all the texts. No accent, no cédille, etc... The spaces are just ignored.

First chose a piece of french text with 50 lines or so.
Choose a random key: a french word of 5 letters.
Cypher the text with this key.

# Step 1

On the left column, show the encoded text.

On the right column, a text explains that the student must select three consecutive letters that appear often in the cyphered text.
Have students highlight identical groups of 3+ letters in different colors. Let the student select 3 groups or  more.
Note that short repeats can happen by chance, so longer or more frequent repeats give stronger signals.
Students clic on a color in the right column to highlight consecutives letter in the left column with this color. As soon as a group of letters is selected (at least 3 letters) all the other matching groups are highlighted with the same color.
When the students found agnough groups to go to the next step, enable a button (in the right column) to go to the next step.

# Step 2: Measure Distances and Factor Them

For each repeated sequence, count the number of characters from the start of one occurrence to the start of the next, then find the factors (divisors) of each distance.
Explain this in the right column, with a "Continuer" button. The button will then write the counts for each fgroup and the common divisors.
A text explains that this will give us a hint on the size of the key.

# Step 3: Split the Ciphertext into Monoalphabetic Streams

Once the student picks a candidate key length $m$ (say $m = 5$), slice the ciphertext into $m$ separate streams.
Because every letter in a given stream was shifted by the same single key letter, each stream is just a plain Caesar cipher.
Display $m rows with the following columns:

- An input with the letter of the key. When focused, all the letters of this stream must be highlighted in the left column, and the most frequent letter must be in bold with a border.
- "Lettre la plus fréquente :". put in bold the most frequent letter of this stream
- A text button "Plus...". When clicked, it will show a list of occurences for all the letters of this stream, in a modal. It should have the same look at the occurences in activity `frontend/src/app/student/[classroom]/activity/security/cypher/monoalphabet`.

When all the letters of the key have been found, a congratulation message must appear.

# Global thinks to know

The left column will always show the encrypted text.
And when we reach steps with resolution, the letters that are decoded will appear in blue with orange background as we did in activity `frontend/src/app/student/[classroom]/activity/security/cypher/monoalphabet`.
