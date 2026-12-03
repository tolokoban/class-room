import type { FileKind as LibraryKind } from "@/utils/library";
import type { FileKind } from "../types";

/** @returns The kind of icon of `<FileIcon />` for a file of the fake OS. */
export function iconKind(kind: FileKind): LibraryKind {
  switch (kind) {
    case "image":
      return "image";
    case "pdf":
      return "pdf";
    case "spreadsheet":
      return "spreadsheet";
    case "archive":
      return "archive";
    case "document":
      return "document";
    default:
      return "other";
  }
}

/**
 * @returns The name of a file as the file explorer shows it: without its last extension
 * when the extensions are hidden (the default of Windows and macOS), so that
 * `Salaires_2026.xlsx.exe` looks like `Salaires_2026.xlsx`.
 */
export function displayedName(name: string, showExtensions: boolean): string {
  if (showExtensions) return name;

  const index = name.lastIndexOf(".");
  return index > 0 ? name.slice(0, index) : name;
}
