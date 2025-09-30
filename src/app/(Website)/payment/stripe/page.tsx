import { StripePayment } from "@/components/payment/StripePaymentForm";

interface PayWithStripeProps {
  searchParams: {
    planId?: string;
    planName?: string;
    planPrice?: string;
  };
}

export default function PayWithStripe({ searchParams }: PayWithStripeProps) {
  const planId = searchParams.planId || "default_plan";
  const planName = searchParams.planName || "Starter Plan";
  const planPrice = searchParams.planPrice ? Number(searchParams.planPrice) : 9.99;

  return (
    <main className="flex justify-center items-center min-h-[calc(100vh-100px)] py-12 px-4">
      <div className="w-full max-w-lg">
        <StripePayment planId={planId} planName={planName} planPrice={planPrice} />
      </div>
    </main>
  );
}
