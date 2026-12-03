import type { Order, Product } from "../../../_/engine/scenario";
import type { FsFile, Text } from "../../../_/types";

/** The catalogue of the shop on day 1 (prices in CHF). */
export const PRODUCTS: Product[] = [
  {
    id: "ergoflex-300",
    name: "ErgoFlex 300",
    price: 489,
    stock: 24,
    description: {
      fr: "Chaise ergonomique, dossier en filet, soutien lombaire réglable.",
      en: "Ergonomic chair, mesh back, adjustable lumbar support.",
      de: "Ergonomischer Stuhl, Netzrücken, verstellbare Lendenstütze.",
      it: "Sedia ergonomica, schienale in rete, supporto lombare regolabile.",
    },
  },
  {
    id: "ergoflex-armrests",
    name: "Option accoudoirs 3D (ErgoFlex 300)",
    price: 60,
    stock: 40,
    description: {
      fr: "Accoudoirs réglables en hauteur, en largeur et en profondeur.",
      en: "Armrests adjustable in height, width and depth.",
      de: "In Höhe, Breite und Tiefe verstellbare Armlehnen.",
      it: "Braccioli regolabili in altezza, larghezza e profondità.",
    },
  },
  {
    id: "levo-140",
    name: "Levo 140",
    price: 799,
    stock: 6,
    description: {
      fr: "Bureau assis-debout électrique, plateau 140 × 70 cm.",
      en: "Electric sit-stand desk, 140 × 70 cm top.",
      de: "Elektrischer Sitz-Steh-Tisch, Platte 140 × 70 cm.",
      it: "Scrivania elettrica seduto-in piedi, piano 140 × 70 cm.",
    },
  },
  {
    id: "duo-arm",
    name: "Duo Arm",
    price: 129,
    stock: 0,
    restock: "supplier",
    supplierRestock: "2027-01-11",
    description: {
      fr: "Bras pour deux écrans, fixation par pince.",
      en: "Arm for two monitors, clamp mount.",
      de: "Arm für zwei Bildschirme, Klemmbefestigung.",
      it: "Braccio per due monitor, fissaggio a morsetto.",
    },
  },
  {
    id: "step",
    name: "Step",
    price: 59,
    stock: 0,
    restock: "2026-12-17",
    description: {
      fr: "Repose-pieds inclinable.",
      en: "Tilting footrest.",
      de: "Neigbare Fussstütze.",
      it: "Poggiapiedi inclinabile.",
    },
  },
  {
    id: "lumo",
    name: "Lumo",
    price: 89,
    stock: 15,
    description: {
      fr: "Lampe de bureau LED, intensité réglable.",
      en: "LED desk lamp, adjustable brightness.",
      de: "LED-Schreibtischlampe, dimmbar.",
      it: "Lampada da scrivania LED, intensità regolabile.",
    },
  },
];

const CONCIERGE: Text = {
  fr: "Remis au concierge de l'immeuble.",
  en: "Left with the concierge of the building.",
  de: "Dem Hauswart übergeben.",
  it: "Consegnato al portinaio dello stabile.",
};

/** The orders of the back-office on day 1. */
export const ORDERS: Order[] = [
  {
    id: "10377",
    customer: "Lea Rossi",
    email: "lea.rossi@bluewin.ch",
    address: "Chemin des Vignes 8, 1009 Pully",
    items: [
      { product: "ergoflex-300", quantity: 1 },
      { product: "ergoflex-armrests", quantity: 1 },
    ],
    status: "shipped",
    tracking: "99.00.581204.29911632",
    deliveryDate: "2026-12-04",
  },
  {
    id: "10391",
    customer: "Thomas Weber",
    email: "thomas.weber@gmx.ch",
    address: "Rue du Midi 3, 1800 Vevey",
    items: [{ product: "levo-140", quantity: 1 }],
    status: "shipped",
    tracking: "99.00.581204.30217845",
    deliveryDate: "2026-12-04",
  },
  {
    id: "10420",
    customer: "Andreas Müller",
    email: "andreas.muller@bluewin.ch",
    address: "Rue des Alpes 12, 1004 Lausanne",
    items: [{ product: "ergoflex-300", quantity: 1 }],
    status: "delivered",
    deliveryDate: "2026-11-20",
  },
  {
    id: "10455",
    customer: "Claire Dubois",
    email: "claire.dubois@sunrise.ch",
    address: "Avenue de la Gare 21, 1003 Lausanne",
    items: [{ product: "duo-arm", quantity: 1 }],
    status: "delivered",
    tracking: "99.00.581204.30005521",
    deliveryDate: "2026-12-02",
    note: CONCIERGE,
  },
  {
    id: "10466",
    customer: "Kevin Lambert",
    email: "k.lambert1987@gmail.com",
    address: "Route de Genève 45, 1028 Préverenges",
    items: [{ product: "levo-140", quantity: 1 }],
    status: "processing",
  },
  {
    id: "10482",
    customer: "Paul Girard",
    email: "paul.girard@hispeed.ch",
    address: "Rue Centrale 7, 1110 Morges",
    items: [{ product: "lumo", quantity: 2 }],
    status: "processing",
  },
  {
    id: "10490",
    customer: "Sophie Rey",
    email: "sophie.rey@bluewin.ch",
    address: "Chemin du Lac 2, 1095 Lutry",
    items: [
      { product: "ergoflex-300", quantity: 1 },
      { product: "ergoflex-armrests", quantity: 1 },
    ],
    status: "processing",
  },
];

/** Files of the computer at the start of the day. */
export const FILES: FsFile[] = [
  {
    path: "Documents/Modele_devis.docx",
    def: {
      name: "Modele_devis.docx",
      kind: "document",
      size: 18_432,
      content: {
        fr: `Lémanis Ergo SA — Rue de Genève 52, 1004 Lausanne

DEVIS N° ......

Client : ......
Date : ......

Article                     Quantité    Prix unitaire    Total
......                      ......      CHF ......       CHF ......
......                      ......      CHF ......       CHF ......

Sous-total : CHF ......
Remise de quantité : ...... %
TOTAL : CHF ......

Devis valable 30 jours. Livraison gratuite en Suisse.`,
        en: `Lémanis Ergo SA — Rue de Genève 52, 1004 Lausanne

QUOTE No. ......

Customer: ......
Date: ......

Item                        Quantity    Unit price       Total
......                      ......      CHF ......       CHF ......
......                      ......      CHF ......       CHF ......

Subtotal: CHF ......
Volume discount: ...... %
TOTAL: CHF ......

Quote valid for 30 days. Free delivery in Switzerland.`,
        de: `Lémanis Ergo SA — Rue de Genève 52, 1004 Lausanne

OFFERTE Nr. ......

Kunde/Kundin: ......
Datum: ......

Artikel                     Menge       Stückpreis       Total
......                      ......      CHF ......       CHF ......
......                      ......      CHF ......       CHF ......

Zwischentotal: CHF ......
Mengenrabatt: ...... %
TOTAL: CHF ......

Offerte 30 Tage gültig. Kostenlose Lieferung in der Schweiz.`,
        it: `Lémanis Ergo SA — Rue de Genève 52, 1004 Losanna

PREVENTIVO N. ......

Cliente: ......
Data: ......

Articolo                    Quantità    Prezzo unitario  Totale
......                      ......      CHF ......       CHF ......
......                      ......      CHF ......       CHF ......

Subtotale: CHF ......
Sconto di quantità: ...... %
TOTALE: CHF ......

Preventivo valido 30 giorni. Consegna gratuita in Svizzera.`,
      },
    },
  },
];

/** Fake websites of the phishing traps of day 1. */
export const FAKE_LOGINS: Record<string, { title: Text }> = {
  "lemanis-ch.mailbox-quota.com": {
    title: {
      fr: "Augmentez votre quota de messagerie",
      en: "Increase your mailbox quota",
      de: "Erhöhen Sie Ihr Postfachkontingent",
      it: "Aumentate la quota della casella di posta",
    },
  },
  "it-lemanis.ch": {
    title: {
      fr: "Conservez votre mot de passe actuel",
      en: "Keep your current password",
      de: "Behalten Sie Ihr aktuelles Passwort",
      it: "Mantenete la password attuale",
    },
  },
  "lemanis-team.video-share.net": {
    title: {
      fr: "Connectez-vous pour voir la vidéo",
      en: "Sign in to watch the video",
      de: "Melden Sie sich an, um das Video anzusehen",
      it: "Accedete per vedere il video",
    },
  },
};
