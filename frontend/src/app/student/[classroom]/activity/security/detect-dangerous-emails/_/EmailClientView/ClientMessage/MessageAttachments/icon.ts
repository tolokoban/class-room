const ICONS: Record<string, string> = {
  pdf: "📕",
  zip: "🗜",
  rar: "🗜",
  exe: "⚙",
  apk: "📦",
  doc: "📘",
  docx: "📘",
  docm: "📘",
  xls: "📗",
  xlsx: "📗",
  xlsm: "📗",
  ppt: "📙",
  pptx: "📙",
  pptm: "📙",
  html: "🌐",
  htm: "🌐",
  jpg: "🖼",
  png: "🖼",
};

/**
 * @returns An emoji for the type of a file, based on its LAST extension only
 * (as Windows does: `facture.pdf.exe` gets the icon of a program).
 */
export function attachmentIcon(filename: string): string {
  const extension = filename.split(".").pop()?.toLowerCase() ?? "";
  return ICONS[extension] ?? "📄";
}
