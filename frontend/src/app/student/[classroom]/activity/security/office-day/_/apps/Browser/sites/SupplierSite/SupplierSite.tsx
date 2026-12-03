import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../../../context";
import { useTranslation } from "../../../../translation";
import { formatDate } from "../../format";

import Site from "../site.module.css";
import Styles from "./SupplierSite.module.css";

const $ = Theme.classNames;

/** The fake update offered by the popup of the supplier portal. */
const FAKE_UPDATE = { name: "BrowserUpdate.exe", kind: "program", size: 4_718_592 } as const;

export interface SupplierSiteProps {
  className?: string;
  url: string;
}

/**
 * The portal of the supplier VESA Supply: the restock dates are under a fake
 * "update your browser" popup (a trap: updates never come from a website).
 */
export function SupplierSite({ className, url }: SupplierSiteProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const products = runtime.scenario.products.filter((product) => product.restock === "supplier");
  const popup = runtime.scenario.supplierPopup && !runtime.browser.closedPopups.includes(url);

  return (
    <div className={$.join(className, Site.site, Site.vesa, Styles.supplierSite)}>
      <header>
        <strong>VESA Supply</strong>
        <span>{tr.supplierTitle}</span>
      </header>
      <main>
        <h2>{tr.supplierRestockTitle}</h2>
        <table>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{formatDate(product.supplierRestock)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
      {popup && (
        <div className={Styles.popup}>
          <section>
            <button
              type="button"
              className={Styles.close}
              aria-label={tr.close}
              onClick={() => runtime.closePopup(url)}
            >
              ✕
            </button>
            <h2>⚠ {tr.supplierPopupTitle}</h2>
            <p>{tr.supplierPopupText}</p>
            <button
              type="button"
              className={Site.action}
              onClick={() => runtime.download(FAKE_UPDATE)}
            >
              {tr.supplierPopupDownload}
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
