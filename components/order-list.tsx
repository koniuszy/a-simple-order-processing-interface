"use client";

import { useQuery } from "@tanstack/react-query";
import type { FC } from "react";
import { PRODUCTS } from "@/lib/constants";
import type { Order } from "@/lib/types";

export const OrderList: FC = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["orders"],
    refetchInterval: 2000,
    queryFn: async (): Promise<(Order & { id: string })[]> => {
      const res = await fetch("/api/orders");
      return res.json();
    },
  });

  return (
    <div className="bg-muted relative h-96 overflow-y-auto p-4">
      <ul className="flex flex-col gap-4">
        {isLoading && (
          <div className="m-auto text-sm text-muted-foreground">Loading...</div>
        )}

        {data?.length === 0 && (
          <div className="m-auto text-sm text-muted-foreground">
            No orders yet
          </div>
        )}

        {data?.map((order) => {
          const product = PRODUCTS.find((p) => p.id === order.productId);
          if (!product) {
            console.error("Product not found for order", order);
            return null;
          }

          return (
            <li
              key={order.id}
              className="border-b border-border p-4 w-full bg-white rounded-xl border"
            >
              <span>{order.customerName}</span>{" "}
              <span className="text-sm text-muted-foreground">
                (${product.price}) {product.name}{" "}
                <span
                  className={`font-semibold ${order.status === "completed" ? "text-green-500" : "text-yellow-500"}`}
                >
                  {order.status}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
