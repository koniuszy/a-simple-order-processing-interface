import { v4 as uuidv4 } from "uuid";
import type { Order } from "./types";

const cachedItemIds: Record<string, Order> = {};

export const mockedDb = {
  getOrders: async () =>
    Object.entries(cachedItemIds).map(([id, item]) => ({ id, ...item })),
  addOrder: async ({
    customerName,
    productId,
  }: Pick<Order, "customerName" | "productId">) => {
    const newId = uuidv4();
    cachedItemIds[newId] = { customerName, productId, status: "pending" };

    setTimeout(() => {
      cachedItemIds[newId].status = "processing";
    }, 2000);

    setTimeout(() => {
      cachedItemIds[newId].status = "completed";
    }, 8000);

    return cachedItemIds[newId];
  },
};
