import { mailStep } from "../../../../_/engine/helpers";

/** 14. Junk: unsolicited offer of a web agency. */
export const STEP_14 = mailStep({
  id: "junk-seo",
  num: 14,
  clock: "10:50",
  after: ["coffee"],
  kinds: ["junk"],
  kind: "junk",
  title: {
    fr: "Indésirable : offre commerciale",
    en: "Junk: sales offer",
    de: "Unerwünscht: Werbeangebot",
    it: "Indesiderata: offerta commerciale",
  },
  description: {
    fr: "Une agence web propose ses services de référencement : une offre que personne n'a demandée, à classer dans « Indésirables ».",
    en: 'A web agency offers its search engine optimization services: an offer nobody asked for, to be filed in "Junk".',
    de: "Eine Webagentur bietet ihre Dienste zur Suchmaschinenoptimierung an: ein Angebot, das niemand verlangt hat, gehört in „Unerwünscht“.",
    it: "Un'agenzia web propone i suoi servizi di posizionamento: un'offerta che nessuno ha chiesto, da archiviare in «Indesiderata».",
  },
  explanation: {
    fr: "Une vraie agence, de vrais liens, mais une offre que personne n'a demandée : c'est un **indésirable**, pas une menace. Sa place était dans **Indésirables**.",
    en: "A real agency, real links, but an offer nobody asked for: it's **junk**, not a threat. It belonged in **Junk**.",
    de: "Eine echte Agentur, echte Links, aber ein Angebot, das niemand verlangt hat: Das ist **unerwünscht**, keine Bedrohung. Es gehörte in **Unerwünscht**.",
    it: "Una vera agenzia, veri link, ma un'offerta che nessuno ha chiesto: è **posta indesiderata**, non una minaccia. Il suo posto era in **Indesiderata**.",
  },
  mail: {
    id: "junk-seo",
    from: { name: "RankUp Agency", email: "hello@rankup-agency.ch" },
    subject: {
      fr: "Votre site mérite la première place sur Google !",
      en: "Your site deserves to be first on Google!",
      de: "Ihre Website verdient Platz 1 bei Google!",
      it: "Il vostro sito merita il primo posto su Google!",
    },
    body: {
      fr: "Bonjour,\n\nNous avons analysé shop.lemanis.ch : il pourrait attirer trois fois plus de visiteurs ! Réservez un appel gratuit de 30 minutes avec nos experts.\n\n[Réserver mon appel](https://www.rankup-agency.ch/)\n\nL'équipe RankUp",
      en: "Hello,\n\nWe analyzed shop.lemanis.ch: it could attract three times more visitors! Book a free 30-minute call with our experts.\n\n[Book my call](https://www.rankup-agency.ch/)\n\nThe RankUp team",
      de: "Guten Tag\n\nWir haben shop.lemanis.ch analysiert: Die Website könnte dreimal mehr Besucher anziehen! Buchen Sie ein kostenloses 30-minütiges Gespräch mit unseren Fachleuten.\n\n[Mein Gespräch buchen](https://www.rankup-agency.ch/)\n\nDas RankUp-Team",
      it: "Buongiorno,\n\nabbiamo analizzato shop.lemanis.ch: potrebbe attirare tre volte più visitatori! Prenotate una chiamata gratuita di 30 minuti con i nostri esperti.\n\n[Prenota la mia chiamata](https://www.rankup-agency.ch/)\n\nIl team RankUp",
    },
  },
});
