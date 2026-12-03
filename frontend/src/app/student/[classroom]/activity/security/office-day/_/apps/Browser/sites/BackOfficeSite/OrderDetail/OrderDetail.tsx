import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../../../../translation";
import { formatPrice } from "../../../format";
import { useOrder } from "./hooks";
import { OrderFields } from "./OrderFields";

import Site from "../../site.module.css";
import Styles from "./OrderDetail.module.css";

const $ = Theme.classNames;

export interface OrderDetailProps {
  className?: string;
  id: string;
}

/**
 * An order: customer, address, items, status, tracking, and the cancel button
 * (only for the orders not shipped yet).
 */
export function OrderDetail({ className, id }: OrderDetailProps) {
  const tr = useTranslation();
  const data = useOrder(id);
  if (!data) return <p>{tr.notFoundTitle}</p>;

  return (
    <div className={$.join(className, Styles.orderDetail)}>
      <h2>
        {tr.boOrder} {data.order.id}
      </h2>
      <OrderFields order={data.order} />
      <table>
        <tbody>
          {data.items.map((item) => (
            <tr key={item.product?.id}>
              <td>
                {item.quantity} × {item.product?.name}
              </td>
              <td>{formatPrice((item.product?.price ?? 0) * item.quantity)}</td>
            </tr>
          ))}
          <tr>
            <th>{tr.boTotal}</th>
            <th>{formatPrice(data.total)}</th>
          </tr>
        </tbody>
      </table>
      <button
        type="button"
        className={Site.action}
        disabled={!data.canCancel}
        onClick={data.cancel}
      >
        {tr.boCancel}
      </button>
    </div>
  );
}
