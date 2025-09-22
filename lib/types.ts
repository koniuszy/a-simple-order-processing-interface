export type Order = {
  customerName: string;
  productId: number;
  createdAt: string;
  status: "pending" | "completed" | "processing";
};
