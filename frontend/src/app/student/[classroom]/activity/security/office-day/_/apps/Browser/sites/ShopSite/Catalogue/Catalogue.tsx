import { Theme } from "@tolokoban/ui";

import { useRuntime, useText } from "../../../../../context";
import { useTranslation } from "../../../../../translation";
import { formatPrice } from "../../../format";

import Styles from "./Catalogue.module.css";

const $ = Theme.classNames;

export interface CatalogueProps {
  className?: string;
}

/**
 * The products of the shop, with their prices and whether they are in stock.
 */
export function Catalogue({ className }: CatalogueProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const t = useText();

  return (
    <div className={$.join(className, Styles.catalogue)}>
      {runtime.scenario.products.map((product) => (
        <article key={product.id}>
          <h3>{product.name}</h3>
          <p>{t(product.description)}</p>
          <strong>{formatPrice(product.price)}</strong>
          <small className={product.stock > 0 ? Styles.inStock : Styles.outOfStock}>
            {product.stock > 0 ? tr.shopInStock : tr.shopOutOfStock}
          </small>
        </article>
      ))}
    </div>
  );
}
