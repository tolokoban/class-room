import { Theme } from "@tolokoban/ui";
import React from "react";

import { useRuntime } from "../../../../../context";
import { useTranslation } from "../../../../../translation";
import { useOrderStatus } from "../status";

import Site from "../../site.module.css";
import Styles from "./OrdersList.module.css";

const $ = Theme.classNames;

export interface OrdersListProps {
  className?: string;
  onOrder(id: string): void;
}

/**
 * The orders, with a search field (number, name or email).
 */
export function OrdersList({ className, onOrder }: OrdersListProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const status = useOrderStatus(runtime.result?.world.cancelledOrders ?? []);
  const [search, setSearch] = React.useState("");
  const needle = search.trim().toLowerCase();
  const orders = runtime.scenario.orders.filter((order) =>
    `${order.id} ${order.customer} ${order.email}`.toLowerCase().includes(needle),
  );

  return (
    <div className={$.join(className, Styles.ordersList)}>
      <input
        placeholder={tr.boSearch}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>{tr.boOrder}</th>
            <th>{tr.boCustomer}</th>
            <th>{tr.boStatus}</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className={Site.clickable} onClick={() => onOrder(order.id)}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{status(order)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
