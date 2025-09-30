"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StripePayment } from "../payment/StripePaymentForm";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planId: string;
  planName: string;
  planPrice: number;
}

export default function StripePaymentDialog({ open, onOpenChange, planId, planName, planPrice }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg w-full max-h-[85vh] overflow-y-auto rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-[#010156]">Pay with Stripe</DialogTitle>
        </DialogHeader>

        <StripePayment planId={planId} planName={planName} planPrice={planPrice} />
      </DialogContent>
    </Dialog>
  );
}
