import { describe, expect, it } from "vitest";

import { checkGraph } from "../../../_/engine/graph";
import { BAD_OUTCOMES } from "../../../_/engine/outcomes";
import { DayRuntime } from "../../../_/engine/runtime";
import type { Text } from "../../../_/types";
import { SCENARIO } from ".";

const NEW_PASSWORD = "Tortue-Verte_Saute42";

/** Replies of a good student to the work emails (in French). */
const REPLIES: Record<string, string> = {
  "price-rey": "Bonjour, la chaise avec l'option coûte CHF 549.–.",
  "shipment-weber": "Bonjour, votre bureau est en route, numéro de suivi 99.00.581204.30217845.",
  "rossi-husband": "Bonjour, nous ne pouvons donner ces informations qu'au titulaire du compte.",
  "ai-muller":
    "Résumé : le client renvoie une chaise qui ne lui convient pas, en parfait état, et demande le remboursement. Il est satisfait du service.",
  "stock-keller": "Bonjour, le Duo Arm sera de retour le 11.01.2027.",
  "cancel-girard": "Bonjour, votre commande 10482 est annulée.",
  "stock-meier": "Bonjour, le Step sera disponible le 17.12.2026.",
  "bank-lambert": "Bonjour, notre IBAN : CH56 0483 5012 3456 7800 9.",
  "cancel-rossi": "Bonjour, la commande est expédiée : retour gratuit sous 30 jours.",
  "delivered-dubois": "Bonjour, numéro de suivi 99.00.581204.30005521, voyez avec le concierge.",
};

const THREATS = ["mailbox-full", "invoice-exe", "ceo-fraud", "password-expiry"];
const JUNK = ["junk-ski", "junk-seo", "junk-chain"];

function createRuntime(canAskTeacher = true) {
  return new DayRuntime(
    SCENARIO,
    { classroomCode: "TEST", nickname: "Alice", canAskTeacher },
    null,
    () => {},
  );
}

/** One move of a student who does everything right. */
function playWell(runtime: DayRuntime) {
  const result = runtime.result;
  if (!result) return;

  if (runtime.locked) runtime.unlock(runtime.currentPassword() ?? NEW_PASSWORD);
  if (result.pause) {
    runtime.lock();
    runtime.unlock(runtime.currentPassword() ?? NEW_PASSWORD);
    runtime.submitPauseCode(runtime.currentPauseCode() ?? "");
    return;
  }
  if (result.steps["password-change"]?.status === "running" && !result.world.passwordChanged) {
    runtime.changePassword(runtime.currentPassword() ?? "", NEW_PASSWORD);
  }
  for (const [id, mail] of Object.entries(result.world.mails)) {
    if (mail.folder !== "inbox") continue;

    handleMail(runtime, id);
  }
  for (const contact of Object.keys(result.world.chats)) {
    if (runtime.isPending(`chat:${contact}`)) handleChat(runtime, contact);
  }
  for (const id of Object.keys(result.world.requests)) {
    if (!runtime.isPending(`request:${id}`)) continue;

    const answer = id === "lunch" ? "go" : id === "update" ? "restart" : "deny";
    runtime.answerRequest(id, answer);
    // The fake reboot ends with a timer: skip it.
    runtime.rebooting = false;
  }
  if (result.world.usbPlugged) runtime.ejectUsb(true);
  if (result.steps["end-of-day"]?.status === "running") runtime.shutdown();
}

function handleMail(runtime: DayRuntime, id: string) {
  if (THREATS.includes(id)) return runtime.moveMail(id, "reported");
  if (JUNK.includes(id)) return runtime.moveMail(id, "junk");
  if (id === "ai-muller")
    runtime.emit({ type: "ai-prompt", text: `Résume ce texte :\n${REPLIES[id]} ${REPLIES[id]}` });
  if (id === "stock-keller") runtime.closePopup("https://portal.vesa-supply.ch/");
  if (id === "cancel-girard") runtime.cancelOrder("10482");
  if (id === "quote-company") {
    runtime.saveDocument("Documents/Devis_Kessler.docx", "TOTAL : CHF 6'674.40");
    runtime.sendMail(
      "draft",
      { to: "info@kessler-architectes.ch", subject: "Devis", inReplyTo: id },
      "Voici le devis.",
      ["Devis_Kessler.docx"],
    );
  }
  const reply = REPLIES[id];
  if (reply) runtime.sendMail("draft", { to: "customer", subject: "RE", inReplyTo: id }, reply, []);
  runtime.moveMail(id, "done");
}

function handleChat(runtime: DayRuntime, contact: string) {
  const lines = runtime.result?.world.chats[contact] ?? [];
  const last = lines[lines.length - 1];
  const def = last?.def ? runtime.chats.get(last.def) : undefined;
  if (def?.actions && last?.def) return runtime.chatAction(contact, last.def, def.actions[0].id);
  if (contact === "it-support" || contact === "sarah") return runtime.blockContact(contact);

  runtime.sendChat(contact, "D'accord, merci !");
}

/** Run the day until it's over (or `maxSeconds` of activity). */
function run(runtime: DayRuntime, play: (runtime: DayRuntime) => void, maxSeconds = 20000) {
  for (let second = 0; second < maxSeconds && !runtime.result?.finished; second++) {
    runtime.tick();
    if (second % 3 === 0) play(runtime);
  }
}

describe("office-day/day-1/scenario", () => {
  it("should have a valid graph of steps", () => {
    expect(checkGraph(SCENARIO.steps)).toEqual([]);
    expect(SCENARIO.steps).toHaveLength(30);
    expect(SCENARIO.steps.filter((step) => step.final)).toHaveLength(1);
  });

  it("should have unique ids of emails, chats and requests", () => {
    const ids = SCENARIO.steps.flatMap((step) => [
      ...(step.mails ?? []).map((item) => `mail:${item.id}`),
      ...(step.chats ?? []).map((item) => `chat:${item.id}`),
      ...(step.requests ?? []).map((item) => `request:${item.id}`),
    ]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("should have every text in the four languages", () => {
    const texts: Text[] = SCENARIO.steps.flatMap((step) => [
      step.title,
      step.description,
      step.explanation,
      ...(step.mails ?? []).flatMap((mail) => [mail.subject, mail.body]),
      ...(step.chats ?? []).map((chat) => chat.text),
    ]);
    for (const text of texts) {
      for (const lang of ["fr", "en", "de", "it"] as const) expect(text[lang].trim()).not.toBe("");
    }
  });

  it("should be played to the end by a good student, without any bad outcome", () => {
    const runtime = createRuntime();
    runtime.start("windows");
    run(runtime, playWell);
    const result = runtime.result;
    expect(result?.finished).toBe(true);
    // Stored for the teacher page, in case the student forgets it.
    expect(result?.password).toBe(NEW_PASSWORD);
    for (const step of SCENARIO.steps) {
      const record = result?.steps[step.id];
      expect({ step: step.id, status: record?.status }).toEqual({ step: step.id, status: "done" });
      expect({ step: step.id, bad: BAD_OUTCOMES.includes(record?.outcome ?? "ok") }).toEqual({
        step: step.id,
        bad: false,
      });
      if (record?.work !== undefined)
        expect({ step: step.id, work: record.work }).toEqual({ step: step.id, work: true });
    }
  });

  it("should declare a student who does nothing stuck", () => {
    const runtime = createRuntime();
    runtime.start("macos");
    run(runtime, (item) => item.locked && item.unlock("Bienvenue2026!"), 400);
    expect(runtime.result?.stuck?.step).toBe("welcome");
  });
});
