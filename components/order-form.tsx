"use client";
import { useMutation } from "@tanstack/react-query";
import { type FC, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PRODUCTS } from "@/lib/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export const OrderForm: FC = () => {
  const [customerName, setCustomerName] = useState("");
  const [productId, setProductId] = useState<number | null>(null);

  const addOrderMutation = useMutation({
    mutationFn: async (_, ctx) => {
      await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ customerName, productId }),
      });

      ctx.client.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();

        if (!productId)
          throw Error("Product is required - wrong FE validation");

        addOrderMutation.mutate();
      }}
      className="p-6 md:p-8"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold">Order list</h1>
          <p className="text-muted-foreground text-balance">
            Add a new order and see the entire list below.
          </p>
        </div>
        <div className="grid gap-3">
          <Label htmlFor="customerName">Customer Name*</Label>
          <Input
            id="customerName"
            type="text"
            placeholder="Michael Scott"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>
        <div className="grid gap-3">
          <div className="flex items-center">
            <Label htmlFor="product">Product*</Label>
          </div>
          <Select onValueChange={(value) => setProductId(Number(value))}>
            <SelectTrigger className="w-full cursor-pointer">
              <SelectValue placeholder="Select a product…" />
            </SelectTrigger>
            <SelectContent>
              {PRODUCTS.map((product) => (
                <SelectItem
                  className="cursor-pointer"
                  key={product.id}
                  value={String(product.id)}
                >
                  <span className="text-muted-foreground">
                    (${product.price})
                  </span>
                  {product.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          disabled={!customerName || !productId || addOrderMutation.isPending}
          type="submit"
          className="w-full cursor-pointer"
        >
          {addOrderMutation.isPending ? "Submitting…" : "Submit Order"}
        </Button>
      </div>
    </form>
  );
};
