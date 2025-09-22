import { OrderForm } from "@/components/order-form";
import { OrderList } from "@/components/order-list";
import { Card, CardContent } from "@/components/ui/card";

export default function Page() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-3xl">
        <div className={"flex flex-col gap-6"}>
          <Card className="overflow-hidden p-0">
            <CardContent className="grid p-0 md:grid-cols-2">
              <OrderForm />
              <OrderList />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
