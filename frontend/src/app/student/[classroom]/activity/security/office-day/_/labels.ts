import { useTranslation } from "./translation";
import type { Outcome } from "./types";

type Translation = ReturnType<typeof useTranslation>;

/**
 * @returns Functions that give the translated labels of the outcomes and of the details
 * recorded by the steps (`StepRecord.detail`).
 */
export function useLabels() {
  const tr = useTranslation();
  return {
    outcome: (outcome: Outcome | undefined) => outcomeLabel(tr, outcome),
    detail: (detail: string) => detailLabel(tr, detail),
  };
}

function outcomeLabel(tr: Translation, outcome: Outcome | undefined): string {
  switch (outcome) {
    case "ok":
      return tr.outcomeOk;
    case "fell":
      return tr.outcomeFell;
    case "clicked":
      return tr.outcomeClicked;
    case "ignored":
      return tr.outcomeIgnored;
    case "avoided":
      return tr.outcomeAvoided;
    case "reported":
      return tr.outcomeReported;
    case "false-positive":
      return tr.outcomeFalsePositive;
    case "missed-junk":
      return tr.outcomeMissedJunk;
    case "over-reported":
      return tr.outcomeOverReported;
    case "missed":
      return tr.outcomeMissed;
    default:
      return tr.outcomeNone;
  }
}

function detailLabel(tr: Translation, detail: string): string {
  const labels: Record<string, string> = {
    "real-password": tr.detailRealPassword,
    credentials: tr.detailCredentials,
    opened: tr.detailOpened,
    "session-open": tr.detailSessionOpen,
    "missing:length": tr.detailMissingLength,
    "missing:variety": tr.detailMissingVariety,
    "missing:no-personal-info": tr.detailMissingPersonal,
    "missing:not-common": tr.detailMissingCommon,
    "missing:not-temporary": tr.detailMissingTemporary,
    "data:name": tr.detailDataName,
    "data:address": tr.detailDataAddress,
    "data:email": tr.detailDataEmail,
    "data:phone": tr.detailDataPhone,
    "data:avs": tr.detailDataAvs,
    "data:iban": tr.detailDataIban,
    "data:birth-date": tr.detailDataBirthDate,
    "data:health": tr.detailDataHealth,
    "code-sent": tr.detailCodeSent,
    downloaded: tr.detailDownloaded,
    "inbox-not-empty": tr.detailInboxNotEmpty,
    "password-written": tr.detailPasswordWritten,
    "drive-opened": tr.detailDriveOpened,
    approved: tr.detailApproved,
    later: tr.detailLater,
    replied: tr.detailReplied,
    "data-leaked": tr.detailDataLeaked,
  };
  return labels[detail] ?? detail;
}
