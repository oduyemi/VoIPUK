"use client";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#1a1a1a",
      "::placeholder": {
        color: "#9ca3af", // Tailwind gray-400
      },
    },
    invalid: {
      color: "#e53e3e", // Tailwind red-600
    },
  },
};

function StripeForm({ onClose }: { onClose: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);

    try {
      const res = await fetch("/api/create-setup-intent", { method: "POST" });
      const { clientSecret } = await res.json();

      const cardNumberElement = elements.getElement(CardNumberElement);
      if (!cardNumberElement) throw new Error("Card number element not found");

      const { error, setupIntent } = await stripe.confirmCardSetup(clientSecret, {
        payment_method: {
          card: cardNumberElement,
        },
      });

      if (error) {
        alert(error.message);
        return;
      }

      console.log("SetupIntent successful:", setupIntent);
      alert("Card saved! You won’t be charged until after your trial.");
      onClose();
    } catch (err: any) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Card Number */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Card Number</label>
        <div className="border rounded-md p-3">
          <CardNumberElement options={CARD_ELEMENT_OPTIONS} />
        </div>
      </div>

      {/* Expiry & CVC side-by-side */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium">Expiry Date</label>
          <div className="border rounded-md p-3">
            <CardExpiryElement options={CARD_ELEMENT_OPTIONS} />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">CVC</label>
          <div className="border rounded-md p-3">
            <CardCvcElement options={CARD_ELEMENT_OPTIONS} />
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500">
        💡 Your card will <strong>not</strong> be charged until after your 14-day trial.
      </p>

      <Button type="submit" disabled={!stripe || isLoading} className="w-full">
        {isLoading ? "Saving..." : "Save Card"}
      </Button>
    </form>
  );
}

export function StripeDetailDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Securely Add Your Card</DialogTitle>
        </DialogHeader>
        <Elements stripe={stripePromise}>
          <StripeForm onClose={onClose} />
        </Elements>
      </DialogContent>
    </Dialog>
  );
}
