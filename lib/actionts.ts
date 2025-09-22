"use server";

import { mockedDb } from "./db";
import type { Order } from "./types";

export const handleAddOrder = async ({
  customerName,
  productId,
}: Pick<Order, "customerName" | "productId">) => {
  if (!customerName) throw Error("Customer name is required");
  if (!productId) throw Error("Product is required");

  await mockedDb.addOrder({ customerName, productId });
};
