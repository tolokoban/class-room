import type { Order } from "../../../../engine/scenario";
import { useTranslation } from "../../../../translation";

/** @returns A function giving the translated status of an order (cancelled or not). */
export function useOrderStatus(cancelled: string[]) {
  const tr = useTranslation();
  return (order: Order) => {
    if (cancelled.includes(order.id)) return tr.boCancelled;
    if (order.status === "processing") return tr.boProcessing;
    if (order.status === "shipped") return tr.boShipped;
    return tr.boDelivered;
  };
}
