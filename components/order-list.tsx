"use client";

import { useQuery } from "@tanstack/react-query";
import type { FC } from "react";

export const OrderList: FC = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["orders"],
    refetchInterval: 2000,
    queryFn: async (): Promise<
      {
        id: number;
        label: string;
        price: number;
        status: "pending" | "completed" | "processing";
      }[]
    > => {
      const res = await fetch("/api/orders");
      return res.json();
    },
  });

  return (
    <div className="bg-muted relative">
      <ul>
        {data?.map((order) => (
          <li key={order.id} className="border-b border-border p-4">
            {order.label} - ${order.price}
          </li>
        ))}

        {isLoading && <li>Loading...</li>}
      </ul>
    </div>
  );
};
