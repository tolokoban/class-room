/**
 * Convert the light markup of the emails and pages of the scenario to HTML:
 * - blocks are separated by blank lines, single line breaks are kept;
 * - a block starting with `# ` is a heading, a block whose lines all start with `- ` is a list;
 * - `[label](href)` is a link, `**text**` is bold;
 * - everything else is escaped.
 * The result is injected with `dangerouslySetInnerHTML`: only use it on texts of this folder.
 */
export function markupToHtml(text: string): string {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .map((block) => {
      if (block.startsWith("# ")) return `<h2>${inline(block.slice(2))}</h2>`;

      const lines = block.split("\n");
      if (lines.every((line) => line.startsWith("- "))) {
        return `<ul>${lines.map((line) => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>`;
      }
      return `<p>${inline(block).replace(/\n/g, "<br>")}</p>`;
    })
    .join("");
}

function inline(text: string): string {
  return escape(text)
    .replace(
      /\[([^\]]+)\]\(([^)\s]+)\)/g,
      (_, label: string, href: string) => `<a href="${href}">${label}</a>`,
    )
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
}

function escape(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
