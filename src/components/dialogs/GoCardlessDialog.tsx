"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { GoCardlessPaymentForm } from "../payment/GocardlessPayment";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function GoCardlessPaymentDialog({ open, onOpenChange }: Props) {
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="text-center py-10">
        <DialogHeader>
          <DialogTitle className="text-center">Pay with Go Cardless</DialogTitle>
        </DialogHeader>
        <GoCardlessPaymentForm />
      </DialogContent>
    </Dialog>
  );
}
