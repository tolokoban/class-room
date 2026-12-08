/**
 * This file is auto-generated.
 */

type Activity = [name: string, children?: Activity[]];

export const ACTIVITIES: Activity[] = [
  ["office", [["selection", [["multi"], ["text"], ["file-explorer"]]], ["markdown"], ["spreadsheet"]]],
  ["AI", [["RAG", [["embedding"], ["embedding2"]]], ["bilan-1"], ["GPS"], ["chess"], ["CRAFT"], ["eliza"], ["perceptron"], ["neural-network"], ["mycin"], ["le-chat-mange-la"], ["types-ia-generatives"], ["usage"]]],
  ["security", [["cypher", [["monoalphabet", [["frequencies"]]], ["vigenere"], ["pigpen"]]], ["network", [["quiz"]]], ["personal-data", [["AI-Act"], ["anonymous"], ["RGPD"]]], ["office-day", [["day-1"]]], ["wheel-lock"], ["detect-dangerous-emails"]]],
];

export const INFOS: Record<
  string,
  {
    title?: string;
    description?: string;
  }
> = {
  AI: {
    title: "Intelligence Artificielle",
  },
  "AI/bilan-1": {
    title: "Bilan du premier jour",
    description: "Trente questions pour vérifier que les grandes idées sur l'IA et son cadre d'usage sont bien comprises.",
  },
  "AI/chess": {
    title: "Comment un ordinateur joue aux échecs ?",
    description: "L'ordinateur imagine tous les coups possibles et donne une note à chaque position obtenue.",
  },
  "AI/CRAFT": {},
  "AI/eliza": {
    title: "Eliza (1966)",
  },
  "AI/GPS": {
    title: "Comment le GPS trouve la route la plus courte ?",
    description: "Un labyrinthe aléatoire pour découvrir comment un GPS calcule le plus court chemin.",
  },
  "AI/le-chat-mange-la": {
    title: "Température",
  },
  "AI/mycin": {
    title: "Systèmes experts",
  },
  "AI/neural-network": {
    title: "Réseau de neurones",
    description: "Un tout petit réseau de neurones apprend, clic après clic, la couleur des 7 cartes d'un paquet, puis devine la 8e.",
  },
  "AI/perceptron": {
    title: "Perceptron (1958)",
    description: "Le premier réseau de neurones capable d'apprendre : il regarde le monde à travers une grille de 20×20 cases.",
  },
  "AI/RAG": {
    title: "RAG",
  },
  "AI/RAG/embedding": {
    title: "Devine l'animal",
    description: "Un jeu pour découvrir les _embeddings_ : chaque question est transformée en vecteur, puis comparée aux questions connues.",
  },
  "AI/RAG/embedding2": {
    title: "Retrouve la fable",
    description: "Une recherche sémantique dans les fables d'Ésope, de Phèdre et de La Fontaine : chaque passage est transformé en vecteur, puis comparé à la description de la fable que tu cherches.",
  },
  "AI/types-ia-generatives": {},
  "AI/usage": {},
  office: {
    title: "Bureautique",
  },
  "office/markdown": {
    title: "Écrire en Markdown",
    description: "Mettre en forme un texte avec la syntaxe Markdown : titres, gras, listes, code, liens, tableaux… Une nouvelle syntaxe à chaque exercice.",
  },
  "office/selection/file-explorer": {
    title: "Sélectionner des fichiers",
    description: "Reproduire une sélection de fichiers dans l'explorateur avec la souris et les touches `Ctrl` et `Maj`, en un minimum de clics.",
  },
  "office/selection/multi": {
    title: "Sélection multiple de fichiers (débutants)",
    description: "Créer une archive ZIP à partir d'une sélection de plusieurs fichiers : découvrir les touches `Ctrl` et `Maj` dans l'explorateur de fichiers, au rythme des diapositives de l'enseignant.",
  },
  "office/selection/text": {
    title: "Sélectionner au clavier",
    description: "Reproduire un texte en sélectionnant, copiant, coupant, collant et mettant en gras avec le clavier, en un minimum de frappes.",
  },
  "office/spreadsheet": {
    title: "Formules de tableur",
    description: "Reproduire une feuille de calcul en utilisant des formules, des références relatives et absolues, et la poignée de recopie.",
  },
  "security/cypher/monoalphabet/frequencies": {
    title: "Chiffrement par substitution monoalphabétique",
  },
  "security/cypher/pigpen": {
    title: "Le chiffre « pigpen » des francs-maçons",
  },
  "security/cypher/vigenere": {
    title: "Casser le chiffre de Vigenère",
    description: "Retrouver pas à pas la clé d'un texte historique chiffré avec le chiffre de Vigenère : repérer les répétitions, mesurer leurs distances pour deviner la longueur de la clé, puis retrouver chaque lettre de la clé grâce aux fréquences.",
  },
  "security/detect-dangerous-emails": {
    title: "Détecter les e-mails dangereux",
    description: "Vingt e-mails affichés dans une messagerie semblable à Thunderbird : pour chacun, le participant ou la participante décide s'il est inoffensif ou dangereux (hameçonnage, virus, rançongiciel, logiciel espion, arnaques…).",
  },
  "security/network/quiz": {
    title: "Quiz : les réseaux",
    description: "Vingt questions à choix multiples (au moins une bonne réponse) qui reprennent, dans l'ordre du cours, la partie « Réseaux » : paquets, adresses IP, filaire, WiFi, Bluetooth, box, 5G, DNS, HTTPS, qui voit quoi, pare-feu, VPN et Tor.",
  },
  "security/office-day": {
    title: "Une journée au bureau",
    description: "Une journée de travail dans un faux ordinateur, avec de vrais clients à servir et des pièges de cybersécurité à éviter.",
  },
  "security/office-day/day-1": {
    title: "Une journée au bureau — jour 1",
    description: "Premier jour de Camille au service client d'une boutique en ligne, dans un faux ordinateur (Windows, macOS ou Linux) : répondre aux clients, sans tomber dans les pièges (hameçonnage, pièces jointes piégées, faux support, données personnelles dans l'IA, session laissée ouverte, clé USB…).",
  },
  "security/personal-data/AI-Act": {},
  "security/personal-data/anonymous": {
    title: "Anonymisation de documents",
  },
  "security/personal-data/RGPD": {},
  "security/wheel-lock": {
    title: "Coffre fort à cadran rotatif",
  },
};
