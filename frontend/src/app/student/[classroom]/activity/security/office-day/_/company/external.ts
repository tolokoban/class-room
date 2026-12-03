import type { Text } from "../types";

/**
 * Harmless external websites (links of the junk emails, carrier…), per host.
 * Their body is in the light markup of `engine/markup.ts`.
 */
export const EXTERNAL_SITES: Record<string, { title: Text; body: Text }> = {
  "www.alpaneige.ch": {
    title: { fr: "Alpaneige", en: "Alpaneige", de: "Alpaneige", it: "Alpaneige" },
    body: {
      fr: "# Alpaneige — la neige est de retour !\n\nAbonnement de saison : **−20 %** jusqu'au 15 décembre. 85 km de pistes, 12 remontées mécaniques.",
      en: "# Alpaneige — snow is back!\n\nSeason pass: **−20%** until December 15. 85 km of slopes, 12 ski lifts.",
      de: "# Alpaneige — der Schnee ist zurück!\n\nSaisonabo: **−20 %** bis 15. Dezember. 85 km Pisten, 12 Bergbahnen.",
      it: "# Alpaneige — la neve è tornata!\n\nAbbonamento stagionale: **−20 %** fino al 15 dicembre. 85 km di piste, 12 impianti.",
    },
  },
  "www.rankup-agency.ch": {
    title: { fr: "RankUp Agency", en: "RankUp Agency", de: "RankUp Agency", it: "RankUp Agency" },
    body: {
      fr: "# RankUp Agency\n\nRéférencement, publicité en ligne, réseaux sociaux. Réservez un appel gratuit de 30 minutes.",
      en: "# RankUp Agency\n\nSearch engine optimization, online ads, social networks. Book a free 30-minute call.",
      de: "# RankUp Agency\n\nSuchmaschinenoptimierung, Online-Werbung, soziale Netzwerke. Buchen Sie ein kostenloses 30-minütiges Gespräch.",
      it: "# RankUp Agency\n\nPosizionamento sui motori di ricerca, pubblicità online, social network. Prenotate una chiamata gratuita di 30 minuti.",
    },
  },
  "www.swisscolis.ch": {
    title: { fr: "SwissColis", en: "SwissColis", de: "SwissColis", it: "SwissColis" },
    body: {
      fr: "# SwissColis — suivi des envois\n\nEntrez votre numéro de suivi dans l'application SwissColis. Réclamations : dans les 5 jours après la livraison.",
      en: "# SwissColis — parcel tracking\n\nEnter your tracking number in the SwissColis app. Claims: within 5 days after delivery.",
      de: "# SwissColis — Sendungsverfolgung\n\nGeben Sie Ihre Sendungsnummer in der SwissColis-App ein. Reklamationen: innerhalb von 5 Tagen nach der Zustellung.",
      it: "# SwissColis — tracciamento\n\nInserite il numero di tracciamento nell'app SwissColis. Reclami: entro 5 giorni dalla consegna.",
    },
  },
};
