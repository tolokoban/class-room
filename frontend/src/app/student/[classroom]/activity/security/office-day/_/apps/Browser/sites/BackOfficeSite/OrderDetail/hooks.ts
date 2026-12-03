import { useRuntime } from "../../../../../context";

/** @returns The order `id` with its products and its total (`null` if it doesn't exist). */
export function useOrder(id: string) {
  const runtime = useRuntime();
  const order = runtime.scenario.orders.find((item) => item.id === id);
  if (!order) return null;

  const items = order.items.map((item) => ({
    ...item,
    product: runtime.scenario.products.find((product) => product.id === item.product),
  }));
  const cancelled = runtime.result?.world.cancelledOrders.includes(order.id) ?? false;
  return {
    order,
    items,
    total: items.reduce((sum, item) => sum + (item.product?.price ?? 0) * item.quantity, 0),
    canCancel: order.status === "processing" && !cancelled,
    cancel: () => runtime.cancelOrder(order.id),
  };
}
