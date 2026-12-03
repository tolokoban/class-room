import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../../../translation";
import { Catalogue } from "./Catalogue";
import { ReviewForm } from "./ReviewForm";

import Site from "../site.module.css";

const $ = Theme.classNames;

export interface ShopSiteProps {
  className?: string;
  path: string;
}

/**
 * The online shop: the catalogue with the prices, and the page of the reviews (`/avis`).
 */
export function ShopSite({ className, path }: ShopSiteProps) {
  const tr = useTranslation();

  return (
    <div className={$.join(className, Site.site)}>
      <header>
        <strong>Lémanis Ergo</strong>
        <span>{tr.siteShop}</span>
      </header>
      <main>{path === "avis" ? <ReviewForm /> : <Catalogue />}</main>
    </div>
  );
}
