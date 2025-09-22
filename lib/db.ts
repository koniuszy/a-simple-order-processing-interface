import { LRUCache } from "lru-cache";
import { v4 as uuidv4 } from "uuid";
import { PRODUCTS } from "./constants";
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

    return data
      .flatMap(([id, item]) => {
        if (typeof item !== "object")
          throw Error("Item is not an object - validate");

        return { id, ...item };
      })
      .sort((a, b) => {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
  },
  addOrder: async ({
    customerName,
    productId,
  }: Pick<Order, "customerName" | "productId">) => {
    const newId = uuidv4();

    const mockedProduct = PRODUCTS.find((p) => p.id === productId);
    if (!mockedProduct) throw Error("Product not found");

    const newOrder: Order = {
      customerName,
      productId,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    cachedOrders.set(newId, newOrder);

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
