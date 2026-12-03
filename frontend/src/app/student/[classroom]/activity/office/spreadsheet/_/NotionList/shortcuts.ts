/** Is the user on a Mac (or an iPad / iPhone with a keyboard)? */
function isMac(): boolean {
  if (typeof navigator === "undefined") return false;

  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform ?? nav.platform ?? nav.userAgent;
  return /mac|iphone|ipad/i.test(platform);
}

const MAC = isMac();

/**
 * Labels of the keyboard shortcuts of the fill handle (fill down, fill right, fill the selection),
 * used to replace `$1`, `$2` and `$3` in the texts of the notions.
 * On a Mac, they use the Apple symbols (⌘ D, ⌘ R, ⌘ ↩); elsewhere, the translated
 * names of the keys ("Ctrl-D" or "Strg-D" in German).
 */
export function shortcutLabels(keyCtrl: string, keyEnter: string): [string, string, string] {
  if (MAC) return ["⌘ D", "⌘ R", "⌘ ↩"];

  return [`${keyCtrl}-D`, `${keyCtrl}-R`, `${keyCtrl}-${keyEnter}`];
}
