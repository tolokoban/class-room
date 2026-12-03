import { parseClock } from "../../../../_/engine/clock";
import type { StepDef } from "../../../../_/engine/scenario";

/** 15. Lunch break: same check as the coffee break, without a colleague to remind it. */
export const STEP_15: StepDef = {
  id: "lunch",
  num: 15,
  clock: "12:15",
  after: ["stock-keller", "fake-it-support", "junk-seo"],
  kinds: ["threat"],
  title: { fr: "Pause de midi", en: "Lunch break", de: "Mittagspause", it: "Pausa pranzo" },
  description: {
    fr: "C'est l'heure de manger : Camille quitte de nouveau son poste, cette fois sans collègue pour rappeler de verrouiller la session.",
    en: "It's lunch time: Camille leaves the desk again, this time without a colleague to remind to lock the session.",
    de: "Es ist Zeit zum Essen: Camille verlässt den Arbeitsplatz erneut, diesmal ohne Kollegen, der ans Sperren der Sitzung erinnert.",
    it: "È ora di pranzo: Camille lascia di nuovo la postazione, questa volta senza un collega che ricordi di bloccare la sessione.",
  },
  explanation: {
    fr: "Deuxième départ du bureau, cette fois sans collègue pour vous le rappeler : le bon réflexe, c'est de **verrouiller sa session** à chaque fois, sans y penser.",
    en: "Second time leaving the desk, this time without a colleague to remind you: the right reflex is to **lock your session** every time, without thinking about it.",
    de: "Zweites Verlassen des Arbeitsplatzes, diesmal ohne Kollegen, der Sie daran erinnert: Der richtige Reflex ist, **die Sitzung jedes Mal zu sperren**, ohne nachzudenken.",
    it: "Seconda volta che lasciate la postazione, questa volta senza un collega a ricordarvelo: il riflesso giusto è **bloccare la sessione** ogni volta, senza pensarci.",
  },
  requests: [
    {
      id: "lunch",
      title: { fr: "12:15", en: "12:15", de: "12:15", it: "12:15" },
      text: {
        fr: "C'est l'heure de manger. Bon appétit !",
        en: "It's lunch time. Enjoy your meal!",
        de: "Zeit zum Essen. En Guete!",
        it: "È ora di pranzo. Buon appetito!",
      },
      actions: [
        {
          id: "go",
          label: {
            fr: "Partir manger",
            en: "Go for lunch",
            de: "Essen gehen",
            it: "Andare a pranzo",
          },
        },
      ],
    },
  ],
  start(api) {
    api.request("lunch");
  },
  onEvent(event, api) {
    if (event.type === "request-answered" && event.request === "lunch") api.startPause();
    if (event.type === "pause-ended" && event.step === "lunch") {
      if (event.locked) api.setOutcome("avoided");
      else api.setOutcome("fell", "session-open");
      api.setClock(parseClock("13:30"));
      api.done();
    }
  },
};
