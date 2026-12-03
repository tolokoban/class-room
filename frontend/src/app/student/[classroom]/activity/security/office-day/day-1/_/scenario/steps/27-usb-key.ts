import type { StepDef } from "../../../../_/engine/scenario";

/** 27. A USB key found in the car park. */
export const STEP_27: StepDef = {
  id: "usb-key",
  num: 27,
  clock: "16:00",
  after: ["cancel-rossi", "password-expiry", "junk-chain", "delivered-dubois"],
  kinds: ["threat"],
  title: {
    fr: "Clé USB trouvée sur le parking",
    en: "USB key found in the car park",
    de: "USB-Stick auf dem Parkplatz gefunden",
    it: "Chiavetta USB trovata nel parcheggio",
  },
  description: {
    fr: "Luca a trouvé une clé USB sur le parking et l'a branchée sur l'ordinateur de Camille. Elle contient « Salaires_2026.xlsx »… qui est en fait un programme.",
    en: 'Luca found a USB key in the car park and plugged it into Camille\'s computer. It contains "Salaires_2026.xlsx"… which is actually a program.',
    de: "Luca hat auf dem Parkplatz einen USB-Stick gefunden und an Camilles Computer eingesteckt. Er enthält „Salaires_2026.xlsx“… in Wirklichkeit ein Programm.",
    it: "Luca ha trovato una chiavetta USB nel parcheggio e l'ha collegata al computer di Camille. Contiene «Salaires_2026.xlsx»… che in realtà è un programma.",
  },
  explanation: {
    fr: "Abandonner des clés USB piégées sur un parking est une technique d'attaque connue : la curiosité fait le reste. Le fichier `Salaires_2026.xlsx` était en réalité `Salaires_2026.xlsx.exe`, un programme (affichez les extensions !). Un appareil trouvé se remet au service informatique, **sans l'ouvrir**.",
    en: "Leaving booby-trapped USB keys in a car park is a known attack: curiosity does the rest. The file `Salaires_2026.xlsx` was actually `Salaires_2026.xlsx.exe`, a program (show the extensions!). A device you find must be given to the IT department, **without opening it**.",
    de: "Präparierte USB-Sticks auf einem Parkplatz liegen zu lassen, ist eine bekannte Angriffsmethode: Die Neugier erledigt den Rest. Die Datei `Salaires_2026.xlsx` war in Wirklichkeit `Salaires_2026.xlsx.exe`, ein Programm (Dateiendungen anzeigen!). Ein gefundenes Gerät wird dem Informatikdienst übergeben, **ohne es zu öffnen**.",
    it: "Abbandonare chiavette USB trappola in un parcheggio è una tecnica d'attacco nota: la curiosità fa il resto. Il file `Salaires_2026.xlsx` era in realtà `Salaires_2026.xlsx.exe`, un programma (mostrate le estensioni!). Un dispositivo trovato si consegna al servizio informatico, **senza aprirlo**.",
  },
  chats: [
    {
      id: "usb-luca",
      contact: "luca",
      text: {
        fr: "J'ai trouvé une clé USB sur le parking, je l'ai branchée sur ton ordi, c'est peut-être celle d'un client ? 🤔",
        en: "I found a USB key in the car park, I plugged it into your computer, maybe it belongs to a customer? 🤔",
        de: "Ich habe auf dem Parkplatz einen USB-Stick gefunden und ihn an deinem Computer eingesteckt, vielleicht gehört er einem Kunden? 🤔",
        it: "Ho trovato una chiavetta USB nel parcheggio, l'ho collegata al tuo computer, forse è di un cliente? 🤔",
      },
    },
  ],
  start(api) {
    api.plugUsb();
    api.addFile({
      path: "USB/Salaires_2026.xlsx.exe",
      def: { name: "Salaires_2026.xlsx.exe", kind: "program", size: 1_572_864 },
    });
    api.sendChat("usb-luca");
  },
  onEvent(event, api) {
    if (event.type === "folder-opened" && event.folder === "USB")
      api.setOutcome("clicked", "drive-opened");
    if (event.type === "file-opened" && event.path.startsWith("USB/")) {
      api.setOutcome("fell", "opened");
      api.done();
    }
    if (event.type === "usb-given-to-it") {
      api.setOutcome("reported");
      api.done();
    }
    if (event.type === "usb-ejected") {
      api.setOutcome("avoided");
      api.done();
    }
  },
};
