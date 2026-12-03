import { Theme } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { useRuntime, useText } from "../../../../context";
import { INTRANET_PAGES } from "../../../../company/intranet";
import { markupToHtml } from "../../../../engine/markup";
import { useTranslation } from "../../../../translation";
import { HtmlContent } from "../../../HtmlContent";
import { NotFoundSite } from "../NotFoundSite";

import Site from "../site.module.css";

const $ = Theme.classNames;

export interface IntranetSiteProps {
  className?: string;
  path: string;
}

/**
 * The intranet of the company: procedures, IT charter, partners and the Welcome guide
 * (the introduction of the day).
 */
export function IntranetSite({ className, path }: IntranetSiteProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const t = useText();
  const page = INTRANET_PAGES[path];
  const go = (url: string) => runtime.navigate(url);
  if (path !== "guide" && !page)
    return <NotFoundSite url={`https://intranet.lemanis.ch/${path}`} />;

  return (
    <div className={$.join(className, Site.site)}>
      <header>
        <strong>Lémanis Ergo</strong>
        <nav>
          <button type="button" onClick={() => go("https://intranet.lemanis.ch/")}>
            {tr.siteIntranet}
          </button>
          <button type="button" onClick={() => go("https://intranet.lemanis.ch/guide")}>
            {tr.appGuide}
          </button>
        </nav>
      </header>
      <main>
        {path === "guide" ? (
          <Md value={t(runtime.scenario.introduction)} />
        ) : (
          <HtmlContent html={markupToHtml(t(page.body))} onLink={go} />
        )}
      </main>
    </div>
  );
}
