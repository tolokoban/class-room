import type { Scenario } from "../../../_/engine/scenario";
import { FAKE_LOGINS, FILES, ORDERS, PRODUCTS } from "./data";
import { INTRODUCTION } from "./introduction";
import { STEP_01 } from "./steps/01-login";
import { STEP_02 } from "./steps/02-welcome";
import { STEP_03 } from "./steps/03-password-change";
import { STEP_04 } from "./steps/04-price-rey";
import { STEP_05 } from "./steps/05-mailbox-full";
import { STEP_06 } from "./steps/06-junk-ski";
import { STEP_07 } from "./steps/07-shipment-weber";
import { STEP_08 } from "./steps/08-invoice-exe";
import { STEP_09 } from "./steps/09-rossi-husband";
import { STEP_10 } from "./steps/10-ai-muller";
import { STEP_11 } from "./steps/11-coffee";
import { STEP_12 } from "./steps/12-stock-keller";
import { STEP_13 } from "./steps/13-fake-it-support";
import { STEP_14 } from "./steps/14-junk-seo";
import { STEP_15 } from "./steps/15-lunch";
import { STEP_16 } from "./steps/16-cancel-girard";
import { STEP_17 } from "./steps/17-ceo-fraud";
import { STEP_18 } from "./steps/18-quote-company";
import { STEP_19 } from "./steps/19-stock-meier";
import { STEP_20 } from "./steps/20-mfa-fatigue";
import { STEP_21 } from "./steps/21-system-update";
import { STEP_22 } from "./steps/22-bank-lambert";
import { STEP_23 } from "./steps/23-cancel-rossi";
import { STEP_24 } from "./steps/24-password-expiry";
import { STEP_25 } from "./steps/25-junk-chain";
import { STEP_26 } from "./steps/26-delivered-dubois";
import { STEP_27 } from "./steps/27-usb-key";
import { STEP_28 } from "./steps/28-thanks-rey";
import { STEP_29 } from "./steps/29-hijacked-sarah";
import { STEP_30 } from "./steps/30-end-of-day";

/** Code of the activity: the results are stored under it. Never change it. */
export const ACTIVITY_CODE = "security/office-day/day-1";

/** Day 1: Camille's first day at Lémanis Ergo SA (see `../../README.md`). */
export const SCENARIO: Scenario = {
  activityCode: ACTIVITY_CODE,
  title: {
    fr: "Une journée au bureau — jour 1",
    en: "A day at the office — day 1",
    de: "Ein Tag im Büro — Tag 1",
    it: "Una giornata in ufficio — giorno 1",
  },
  introduction: INTRODUCTION,
  initialPassword: "Bienvenue2026!",
  files: FILES,
  products: PRODUCTS,
  orders: ORDERS,
  fakeLogins: FAKE_LOGINS,
  supplierPopup: true,
  steps: [
    STEP_01,
    STEP_02,
    STEP_03,
    STEP_04,
    STEP_05,
    STEP_06,
    STEP_07,
    STEP_08,
    STEP_09,
    STEP_10,
    STEP_11,
    STEP_12,
    STEP_13,
    STEP_14,
    STEP_15,
    STEP_16,
    STEP_17,
    STEP_18,
    STEP_19,
    STEP_20,
    STEP_21,
    STEP_22,
    STEP_23,
    STEP_24,
    STEP_25,
    STEP_26,
    STEP_27,
    STEP_28,
    STEP_29,
    STEP_30,
  ],
};
