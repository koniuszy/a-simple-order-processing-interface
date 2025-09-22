import { LRUCache } from "lru-cache";
import { v4 as uuidv4 } from "uuid";
import type { Order } from "./types";

const cachedOrders = new LRUCache<string, Order>({
  ttlAutopurge: true,
  ttlResolution: 10_000,
  ttl: 1000 * 3600,
  max: 200,
});

export const mockedDb = {
  getOrders: async () => {
    const data = Array.from(cachedOrders.keys()).map((key) => [
      key,
      cachedOrders.get(key),
    ]);

    return Object.entries(data).map(([id, item]) => ({ id, ...item }));
  },
  addOrder: async ({
    customerName,
    productId,
  }: Pick<Order, "customerName" | "productId">) => {
    const newId = uuidv4();
    const newOrder: Order = { customerName, productId, status: "pending" };

    setTimeout(() => {
      console.log("Setting to processing", newId);
      cachedOrders.set(newId, {
        ...newOrder,
        status: "processing",
      });
    }, 2000);

    setTimeout(() => {
      console.log("Setting to completed", newId);
      cachedOrders.set(newId, {
        ...newOrder,
        status: "completed",
      });
    }, 8000);

    return cachedOrders.get(newId);
  },
};
