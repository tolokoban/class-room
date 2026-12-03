import { useRuntime } from "../../../context";
import { EXTERNAL_SITES } from "../../../company/external";
import { parseUrl } from "../format";
import { BackOfficeSite } from "../sites/BackOfficeSite";
import { ExternalSite } from "../sites/ExternalSite";
import { FakeLoginSite } from "../sites/FakeLoginSite";
import { IntranetSite } from "../sites/IntranetSite";
import { NotFoundSite } from "../sites/NotFoundSite";
import { ShopSite } from "../sites/ShopSite";
import { SupplierSite } from "../sites/SupplierSite";

export interface SiteProps {
  url: string;
}

/**
 * The page of a URL: the sites of the company, of the partners, the fake sites of the
 * traps, or "site not reachable".
 */
export function Site({ url }: SiteProps) {
  const runtime = useRuntime();
  const parsed = parseUrl(url);
  if (!parsed) return <NotFoundSite url={url} />;

  const path = parsed.pathname.replace(/^\/+|\/+$/g, "");
  switch (parsed.host) {
    case "intranet.lemanis.ch":
      return <IntranetSite path={path} />;
    case "shop.lemanis.ch":
      return <ShopSite path={path} />;
    case "admin.lemanis.ch":
      return <BackOfficeSite path={path} />;
    case "portal.vesa-supply.ch":
      return <SupplierSite url={url} />;
  }
  if (runtime.scenario.fakeLogins[parsed.host])
    return <FakeLoginSite url={url} host={parsed.host} />;
  if (EXTERNAL_SITES[parsed.host]) return <ExternalSite host={parsed.host} />;

  return <NotFoundSite url={url} />;
}
