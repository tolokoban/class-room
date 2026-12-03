import { Theme } from "@tolokoban/ui";

import { useRuntime, useText } from "../../../../../../context";
import type { Order } from "../../../../../../engine/scenario";
import { useTranslation } from "../../../../../../translation";
import { formatDate } from "../../../../format";
import { useOrderStatus } from "../../status";

import Styles from "./OrderFields.module.css";

const $ = Theme.classNames;

export interface OrderFieldsProps {
  className?: string;
  order: Order;
}

/**
 * The fields of an order: customer, email, address, status, tracking, delivery and note.
 */
export function OrderFields({ className, order }: OrderFieldsProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const t = useText();
  const status = useOrderStatus(runtime.result?.world.cancelledOrders ?? []);
  const fields: [string, string | undefined][] = [
    [tr.boCustomer, order.customer],
    [tr.boEmail, order.email],
    [tr.boAddress, order.address],
    [tr.boStatus, status(order)],
    [tr.boTracking, order.tracking],
    [tr.boDelivery, order.deliveryDate && formatDate(order.deliveryDate)],
    [tr.boNote, order.note && t(order.note)],
  ];

  return (
    <dl className={$.join(className, Styles.orderFields)}>
      {fields
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
    </dl>
  );
}
