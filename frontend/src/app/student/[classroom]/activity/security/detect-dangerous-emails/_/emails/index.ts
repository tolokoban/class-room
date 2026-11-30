import { FakeEmail } from "../types";
import { EMAIL_CEO_GIFT_CARDS } from "./ceo-gift-cards";
import { EMAIL_CLUB_TYPOS } from "./club-typos";
import { EMAIL_EXAM_MACRO } from "./exam-macro";
import { EMAIL_FRIEND_VIDEO } from "./friend-video";
import { EMAIL_GOOGLE_ALERT } from "./google-alert";
import { EMAIL_GROUP_PROJECT } from "./group-project";
import { EMAIL_HOMEWORK } from "./homework";
import { EMAIL_INHERITANCE_419 } from "./inheritance-419";
import { EMAIL_INVOICE_EXE } from "./invoice-exe";
import { EMAIL_NEWSLETTER_FNAC } from "./newsletter-fnac";
import { EMAIL_NORTON_SUPPORT } from "./norton-support";
import { EMAIL_OFFICE365_PASSWORD } from "./office365-password";
import { EMAIL_ORDER_DIGITEC } from "./order-digitec";
import { EMAIL_PARCEL_COLISSIMO } from "./parcel-colissimo";
import { EMAIL_PARKING_QR } from "./parking-qr";
import { EMAIL_PASSWORD_RESET_SBB } from "./password-reset-sbb";
import { EMAIL_POSTFINANCE_LINK } from "./postfinance-link";
import { EMAIL_SCANNER_ZIP } from "./scanner-zip";
import { EMAIL_SEXTORTION } from "./sextortion";
import { EMAIL_WHATSAPP_GOLD } from "./whatsapp-gold";

/**
 * All the emails of the quiz, in the order of the questions.
 * Harmless and dangerous emails are deliberately mixed, without any regular pattern.
 * Changing this order does not lose the results (they are stored by email id).
 */
export const EMAILS: FakeEmail[] = [
  EMAIL_PARCEL_COLISSIMO,
  EMAIL_HOMEWORK,
  EMAIL_OFFICE365_PASSWORD,
  EMAIL_INVOICE_EXE,
  EMAIL_ORDER_DIGITEC,
  EMAIL_INHERITANCE_419,
  EMAIL_CLUB_TYPOS,
  EMAIL_GOOGLE_ALERT,
  EMAIL_CEO_GIFT_CARDS,
  EMAIL_FRIEND_VIDEO,
  EMAIL_SCANNER_ZIP,
  EMAIL_NEWSLETTER_FNAC,
  EMAIL_POSTFINANCE_LINK,
  EMAIL_WHATSAPP_GOLD,
  EMAIL_GROUP_PROJECT,
  EMAIL_SEXTORTION,
  EMAIL_PARKING_QR,
  EMAIL_PASSWORD_RESET_SBB,
  EMAIL_EXAM_MACRO,
  EMAIL_NORTON_SUPPORT,
];
