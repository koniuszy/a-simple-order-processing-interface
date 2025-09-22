import { mockedDb } from "@/lib/db";

export async function GET(request: Request) {
  const data = await mockedDb.getOrders();

  return new Response(JSON.stringify(data));
}

export async function POST(request: Request) {
  const body = await request.json();
  const { customerName, productId } = body;

  if (!customerName) {
    return new Response("Customer name is required", { status: 400 });
  }
  if (!productId) {
    return new Response("Product is required", { status: 400 });
  }

  const newOrder = await mockedDb.addOrder({ customerName, productId });

  return new Response(JSON.stringify(newOrder), { status: 201 });
}
