"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PayLater } from "../payment/PayLaterStripeForm";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planId: string;
  planName: string;
  subtotal: number;
  vat: number;
  total: number;
}

export default function StripeTrialDialog({ open, onOpenChange, planId, planName, subtotal, vat, total }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg w-full max-h-[85vh] overflow-y-auto rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-[#010156]">Pay with Stripe</DialogTitle>
        </DialogHeader>
        <PayLater planId={planId} planName={planName} subtotal={subtotal} vat={vat} total={total} />
      </DialogContent>
    </Dialog>
  );
}
