import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../../../../context";
import { useTranslation } from "../../../../../translation";
import { formatDate } from "../../../format";

import Styles from "./StockTable.module.css";

const $ = Theme.classNames;

export interface StockTableProps {
  className?: string;
}

/**
 * The stocks of the products, and their restock dates when they are out of stock.
 */
export function StockTable({ className }: StockTableProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const restock = (value: string | undefined) => {
    if (!value) return "";
    if (value !== "supplier") return formatDate(value);

    return (
      <button
        type="button"
        className={Styles.link}
        onClick={() => runtime.navigate("https://portal.vesa-supply.ch/")}
      >
        {tr.boRestockSupplier}
      </button>
    );
  };

  return (
    <table className={$.join(className, Styles.stockTable)}>
      <thead>
        <tr>
          <th>{tr.boProduct}</th>
          <th>{tr.boStock}</th>
          <th>{tr.boRestock}</th>
        </tr>
      </thead>
      <tbody>
        {runtime.scenario.products.map((product) => (
          <tr key={product.id}>
            <td>{product.name}</td>
            <td>{product.stock}</td>
            <td>{product.stock > 0 ? "" : restock(product.restock)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
