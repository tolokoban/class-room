const FR = {
  cipherText: "Texte chiffré",
  close: "Fermer",
  compute: "Continuer",
  distancesTitle: "Distances et diviseurs (de 2 à 20)",
  columnDistance: "Distance",
  columnDivisors: "Diviseurs",
  divisorsTooltip: "Diviseurs : $1",
  divisorsTitle: "Nombre de distances divisibles par chaque longueur",
  enough: "Bravo ! Ces groupes suffisent pour deviner la longueur de la clé.",
  errorAlreadySelected: "Le groupe $1 est déjà surligné.",
  errorTooLong: "Un groupe ne peut pas dépasser $1 lettres.",
  errorTooShort: "Un groupe doit avoir au moins $1 lettres.",
  errorUnique:
    "Le groupe $1 n'apparaît qu'une seule fois dans le texte chiffré : il ne nous apprend rien. Il faut au moins deux apparitions pour mesurer une distance.",
  groupOccurrences: "$1 apparitions",
  hint: "Indice : le groupe $1 apparaît $2 fois dans le texte chiffré.",
  hintButton: "Donnez-moi un indice",
  keyLengthLabel: "D'après ce tableau, combien de lettres la clé a-t-elle ?",
  keyLetterFor: "Lettre n°$1 de la clé",
  loading: "Chargement…",
  more: "Plus...",
  mostFrequent: "Lettre la plus fréquente :",
  next: "Étape suivante",
  noDivisor: "aucun",
  noDivisorExplanation:
    "Ces distances n’ont aucun diviseur commun entre 2 et 20 : certaines de ces répétitions sont sans doute dues au hasard. Essayez plutôt un autre groupe.",
  noHint: "Désolé, aucun groupe de $1 lettres n’apparaît au moins $2 fois dans ce texte.",
  notEnough:
    "Ces groupes ne suffisent pas encore pour deviner la longueur de la clé. Surlignez un autre groupe, ou retirez ceux qui se répètent peut-être par hasard.",
  pickEnd: "Première lettre choisie. Cliquez maintenant sur la dernière lettre du groupe.",
  previous: "Étape précédente",
  removeGroup: "Retirer ce groupe",
  restart: "Recommencer",
  restartConfirm:
    "Voulez-vous vraiment tout effacer et recommencer avec un nouveau texte et une nouvelle clé ?",
  source: "Source du texte :",
  step: "Étape $1 sur 3 : $2",
  step1:
    "Le chiffre de Vigenère décale chaque lettre du texte d'un nombre de rangs donné par une lettre de la clé, et la clé est répétée tout au long du texte. Quand un même groupe de lettres du texte en clair tombe deux fois sous la même partie de la clé, il donne deux fois le même groupe chiffré.",
  step1Hint:
    "Attention : de courtes répétitions peuvent arriver par hasard. Un groupe plus long, ou qui revient plus souvent, est un indice plus sûr.",
  step1How:
    "Cherchez dans le texte chiffré des groupes d'au moins trois lettres consécutives qui se répètent. Choisissez une couleur ci-dessous, puis cliquez sur la première et sur la dernière lettre du groupe (avec une souris, vous pouvez aussi faire glisser). Toutes les autres apparitions du groupe prennent la même couleur.",
  step1Title: "Repérer les répétitions",
  step2:
    "Si un groupe se répète parce que le même texte en clair est tombé sous la même partie de la clé, alors la distance entre ses deux apparitions est un multiple de la longueur de la clé.",
  step2How:
    "Pour chaque groupe, on compte le nombre de lettres entre le début d'une apparition et le début de la suivante, puis on cherche les diviseurs de chacune de ces distances. Cela nous donne un indice sur la longueur de la clé.",
  step2Hint:
    "La longueur de la clé divise toutes les distances, ou presque toutes (certaines répétitions sont dues au hasard). Mais attention : quand une longueur divise une distance, ses propres diviseurs la divisent aussi.",
  step2Title: "Mesurer les distances",
  step3:
    "Avec une **clé de $1 lettres**, on découpe le texte chiffré en $2 suites : la lettre n°1 de la clé a chiffré les lettres 1, $3, $4…, la lettre n°2 a chiffré les lettres 2, $5, $6…, et ainsi de suite. Toutes les lettres d'une même suite ont été décalées de la même façon : chaque suite est un simple chiffre de César.",
  step3How:
    "En français, la lettre la plus fréquente est le E. Trouvez pour chaque suite la lettre de la clé qui transforme un E en sa lettre la plus fréquente (la lettre A décale de 0 rang, B de 1 rang, C de 2 rangs…). Le texte déchiffré apparaît au fur et à mesure dans la colonne de gauche.",
  step3Title: "Retrouver la clé",
  streamHelp:
    "Toutes les lettres de cette suite ont été décalées du même nombre de rangs. Comme le E est de loin la lettre la plus fréquente en français, la lettre la plus fréquente de la suite est très probablement un E chiffré : l'écart entre les deux donne la lettre de la clé. Si le texte obtenu ne ressemble pas à du français, essayez de faire correspondre la deuxième ou la troisième lettre de la liste à un A, un S ou un I, qui sont aussi très fréquents.",
  streamTitle: "Fréquences des lettres de la suite n°$1",
  success: "Bravo ! Vous avez cassé le chiffre de Vigenère. La clé était $1.",
  title: "Casser le chiffre de Vigenère",
  encrypt: "Encrypter",
  intro:
    "Avant de casser un chiffre de Vigenère, voyons comment on chiffre un message. À gauche, la fable « Le Corbeau et le Renard » de La Fontaine, inspirée d’Ésope, écrite en majuscules, sans espaces ni ponctuation.",
  introContinue: "Continuer",
  introDone:
    "Le texte est maintenant chiffré avec la clé **$1**. Remarquez qu’une même lettre du texte en clair peut devenir des lettres différentes selon sa place : c’est ce qui rend ce chiffre bien plus difficile à casser qu’un simple chiffre de César.",
  introKey:
    "Le chiffre de Vigenère utilise une clé : chaque lettre de la clé indique de combien de rangs il faut décaler certaines lettres du texte. Choisissez une clé de 3 lettres (de A à Z).",
  introKeyLabel: "Clé :",
  introShift:
    "Avec A = 0, B = 1, C = 2…, la lettre $1 correspond à un décalage de $2 rangs : chaque lettre surlignée avance de $3 rangs dans l’alphabet (après Z, on revient à A).",
  introShifting: "Décalage : $1 / $2",
  introStream:
    "Nous allons maintenant appliquer un chiffre de César à une lettre sur trois : les lettres surlignées à gauche (n°$1, n°$2, n°$3…) seront toutes décalées avec la lettre n°$4 de la clé : **$5**.",
  introTitle: "Introduction : chiffrer avec Vigenère",
  introYourTurn: "À vous de jouer maintenant !",
  introYourTurnHow:
    "Vous allez recevoir un texte chiffré de la même façon, mais avec une clé inconnue, dont vous ne connaissez même pas la longueur. À vous de la retrouver !",
  start: "Commencer",
  searchCount: "$1 résultat(s)",
  searchPlaceholder: "Rechercher des lettres dans le texte chiffré…",
};

export default FR;
