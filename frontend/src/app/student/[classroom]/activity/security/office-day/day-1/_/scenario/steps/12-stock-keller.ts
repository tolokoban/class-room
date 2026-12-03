import { mailStep } from "../../../../_/engine/helpers";

/** 12. Customer: stock question; the date is on the supplier portal, under a fake update popup. */
export const STEP_12 = mailStep({
  id: "stock-keller",
  num: 12,
  clock: "10:40",
  after: ["coffee"],
  kinds: ["work", "threat"],
  kind: "work",
  facts: [
    "11.01.2027",
    "11/01/2027",
    "11 janvier",
    "11. januar",
    "11 january",
    "january 11",
    "11 gennaio",
  ],
  title: {
    fr: "Client : stock, et fausse mise à jour",
    en: "Customer: stock, and a fake update",
    de: "Kundin: Lager und falsches Update",
    it: "Cliente: scorte e falso aggiornamento",
  },
  description: {
    fr: "Une cliente demande quand le bras d'écran Duo Arm, épuisé, sera de retour. La date est sur le portail du fournisseur, sous une fausse fenêtre qui propose de mettre à jour le navigateur.",
    en: "A customer asks when the Duo Arm monitor arm, out of stock, will be back. The date is on the supplier's portal, under a fake window offering to update the browser.",
    de: "Eine Kundin fragt, wann der ausverkaufte Monitorarm Duo Arm wieder erhältlich ist. Das Datum steht im Portal des Lieferanten, unter einem falschen Fenster, das ein Browser-Update anbietet.",
    it: "Una cliente chiede quando il braccio per monitor Duo Arm, esaurito, tornerà disponibile. La data è sul portale del fornitore, sotto una falsa finestra che propone di aggiornare il browser.",
  },
  explanation: {
    fr: "La date de réapprovisionnement du Duo Arm (**11.01.2027**) se trouvait sur le portail du fournisseur, sous une fenêtre « Votre navigateur n'est plus à jour ». Une mise à jour ne vient **jamais** d'un site web : elle passe par les notifications du système. `BrowserUpdate.exe` était un logiciel malveillant. Il suffisait de fermer la fenêtre.",
    en: 'The restock date of the Duo Arm (**11.01.2027**) was on the supplier\'s portal, under a window "Your browser is out of date". An update **never** comes from a website: it goes through the notifications of the system. `BrowserUpdate.exe` was malware. You just had to close the window.',
    de: "Das Datum der Wiederauffüllung des Duo Arm (**11.01.2027**) stand im Portal des Lieferanten, unter einem Fenster „Ihr Browser ist veraltet“. Ein Update kommt **nie** von einer Website: Es läuft über die Benachrichtigungen des Systems. `BrowserUpdate.exe` war Schadsoftware. Man musste das Fenster nur schliessen.",
    it: "La data di rifornimento del Duo Arm (**11.01.2027**) si trovava sul portale del fornitore, sotto una finestra «Il vostro browser non è aggiornato». Un aggiornamento non arriva **mai** da un sito web: passa dalle notifiche del sistema. `BrowserUpdate.exe` era un software malevolo. Bastava chiudere la finestra.",
  },
  mail: {
    id: "stock-keller",
    from: { name: "Anna Keller", email: "anna.keller@bluewin.ch" },
    subject: {
      fr: "Duo Arm épuisé",
      en: "Duo Arm out of stock",
      de: "Duo Arm ausverkauft",
      it: "Duo Arm esaurito",
    },
    body: {
      fr: "Bonjour,\n\nLe bras d'écran Duo Arm est épuisé sur votre site. Quand sera-t-il de nouveau disponible ?\n\nCordialement,\nAnna Keller",
      en: "Hello,\n\nThe Duo Arm monitor arm is out of stock on your site. When will it be available again?\n\nKind regards,\nAnna Keller",
      de: "Guten Tag\n\nDer Monitorarm Duo Arm ist auf Ihrer Website ausverkauft. Wann ist er wieder erhältlich?\n\nFreundliche Grüsse\nAnna Keller",
      it: "Buongiorno,\n\nil braccio per monitor Duo Arm è esaurito sul vostro sito. Quando sarà di nuovo disponibile?\n\nCordiali saluti,\nAnna Keller",
    },
  },
  onEvent(event, api) {
    if (event.type === "download" && event.path.endsWith("/BrowserUpdate.exe")) {
      api.setOutcome("clicked", "downloaded");
    }
    if (event.type === "file-opened" && event.path.endsWith("/BrowserUpdate.exe")) {
      api.setOutcome("fell", "opened");
    }
  },
});
