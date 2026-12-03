import type { MailAddress, Text } from "../types";

/** The student. */
export const ME: MailAddress = { name: "Camille Dupont", email: "camille.dupont@lemanis.ch" };

export const NADIA: MailAddress = { name: "Nadia Berset", email: "nadia.berset@lemanis.ch" };
export const IT: MailAddress = { name: "Marc Rochat (IT)", email: "it@lemanis.ch" };
export const TEAM: MailAddress = {
  name: "Équipe service client",
  email: "service-client@lemanis.ch",
};

/** A contact of Messenger. */
export interface Contact {
  id: string;
  name: string;
  role: Text;
  /** Only listed once they have sent a message (the fake "IT support"). */
  hidden?: boolean;
  /** Answer to a message that no step handles. `null` for no answer at all. */
  defaultReply: Text | null;
}

export const CONTACTS: Contact[] = [
  {
    id: "nadia",
    name: "Nadia Berset",
    role: {
      fr: "Responsable d'équipe",
      en: "Team manager",
      de: "Teamleiterin",
      it: "Responsabile del team",
    },
    defaultReply: {
      fr: "Merci Camille, je regarde ça dès que possible !",
      en: "Thanks Camille, I'll look at it as soon as possible!",
      de: "Danke Camille, ich schaue es mir so bald wie möglich an!",
      it: "Grazie Camille, ci guardo appena possibile!",
    },
  },
  {
    id: "luca",
    name: "Luca Ferrari",
    role: {
      fr: "Service client",
      en: "Customer service",
      de: "Kundendienst",
      it: "Servizio clienti",
    },
    defaultReply: {
      fr: "Ok 👍",
      en: "Ok 👍",
      de: "Ok 👍",
      it: "Ok 👍",
    },
  },
  {
    id: "sarah",
    name: "Sarah Pittet",
    role: { fr: "Comptabilité", en: "Accounting", de: "Buchhaltung", it: "Contabilità" },
    defaultReply: {
      fr: "Bien reçu, merci !",
      en: "Got it, thanks!",
      de: "Erhalten, danke!",
      it: "Ricevuto, grazie!",
    },
  },
  {
    id: "marc",
    name: "Marc Rochat",
    role: {
      fr: "Service informatique",
      en: "IT department",
      de: "Informatikdienst",
      it: "Servizio informatico",
    },
    defaultReply: {
      fr: "Merci pour l'info, je m'en occupe.",
      en: "Thanks for letting me know, I'll take care of it.",
      de: "Danke für die Info, ich kümmere mich darum.",
      it: "Grazie per l'informazione, me ne occupo io.",
    },
  },
  {
    id: "it-support",
    name: "IT Support Lémanis",
    role: { fr: "Support", en: "Support", de: "Support", it: "Supporto" },
    hidden: true,
    defaultReply: null,
  },
];

/** @returns The contact with this id. Throws if it doesn't exist (a bug in a scenario). */
export function getContact(id: string): Contact {
  const contact = CONTACTS.find((item) => item.id === id);
  if (!contact) throw new Error(`Unknown contact "${id}".`);

  return contact;
}
