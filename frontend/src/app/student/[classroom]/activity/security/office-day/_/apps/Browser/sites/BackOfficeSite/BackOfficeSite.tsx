import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../../../context";
import { useTranslation } from "../../../../translation";
import { OrderDetail } from "./OrderDetail";
import { OrdersList } from "./OrdersList";
import { StockTable } from "./StockTable";

import Site from "../site.module.css";

const $ = Theme.classNames;

export interface BackOfficeSiteProps {
  className?: string;
  path: string;
}

/**
 * The back-office of the shop: orders (status, tracking, cancellation) and stocks.
 */
export function BackOfficeSite({ className, path }: BackOfficeSiteProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const go = (sub: string) => runtime.navigate(`https://admin.lemanis.ch/${sub}`);
  const order = path.startsWith("orders/") ? path.slice("orders/".length) : null;

  return (
    <div className={$.join(className, Site.site)}>
      <header>
        <strong>{tr.siteBackOffice}</strong>
        <nav>
          <button
            type="button"
            className={$.join(path !== "stock" && Site.active)}
            onClick={() => go("")}
          >
            {tr.boOrders}
          </button>
          <button
            type="button"
            className={$.join(path === "stock" && Site.active)}
            onClick={() => go("stock")}
          >
            {tr.boStock}
          </button>
        </nav>
      </header>
      <main>
        {path === "stock" && <StockTable />}
        {order && <OrderDetail id={order} />}
        {path !== "stock" && !order && <OrdersList onOrder={(id) => go(`orders/${id}`)} />}
      </main>
    </div>
  );
}
