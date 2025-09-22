export type Order = {
  customerName: string;
  productId: number;
  status: "pending" | "completed" | "processing";
};
