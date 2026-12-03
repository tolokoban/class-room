import { Theme } from "@tolokoban/ui";

import { useRuntime, useText } from "../../../../context";
import { EXTERNAL_SITES } from "../../../../company/external";
import { markupToHtml } from "../../../../engine/markup";
import { HtmlContent } from "../../../HtmlContent";

import Site from "../site.module.css";

const $ = Theme.classNames;

export interface ExternalSiteProps {
  className?: string;
  host: string;
}

/**
 * A harmless external website (see `company/external.ts`).
 */
export function ExternalSite({ className, host }: ExternalSiteProps) {
  const runtime = useRuntime();
  const t = useText();
  const site = EXTERNAL_SITES[host];

  return (
    <div className={$.join(className, Site.site, Site.external)}>
      <header>
        <strong>{t(site.title)}</strong>
      </header>
      <main>
        <HtmlContent html={markupToHtml(t(site.body))} onLink={(url) => runtime.navigate(url)} />
      </main>
    </div>
  );
}
