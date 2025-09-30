'use client';
import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { Loader2, Mail, User, CreditCard, Lock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import useUser from "@/hooks/use-user";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);

interface CheckoutFormProps {
  planId: string;
  planName: string;
  planPrice: number;
}

const CheckoutForm = ({ planId, planName, planPrice }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
    const { user } = useUser();
      const useremail = user?.email ?? "";
  const fullName = user?.fullName ?? ""; 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/payment/stripe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId, email, name }),
      });
      const data = await res.json();
      if (!data.clientSecret) throw new Error(data.error || "Failed to get client secret");

      const cardNumber = elements.getElement(CardNumberElement);
      if (!cardNumber) throw new Error("Card Number Element not found");

      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: cardNumber,
          billing_details: { name, email },
        },
      });

      if (result.error) throw new Error(result.error.message || "Payment failed");
      else if (result.paymentIntent?.status === "succeeded") {
        setSuccess(true); // 🎉 show success screen
      }
    } catch (err: any) {
      console.error(err);
      alert(err.message);
    }
    setLoading(false);
  };

  const elementStyle = {
    base: {
      fontSize: "16px",
      color: "#32325d",
      "::placeholder": { color: "#a0aec0" },
      fontFamily: "Inter, sans-serif",
      padding: "14px",
    },
    invalid: { color: "#fa755a" },
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!success ? (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <h2 className="font-bold text-center text-gray-800 text-xl">
              Subscribe to {planName} – £{planPrice}/month
            </h2>

            <div className="space-y-4">
              <input
                required
                type="text"
                placeholder="Full Name on card"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#010156]"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#010156]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <div className="border border-gray-300 rounded-md p-3">
                <label className="block text-sm font-medium text-gray-600 mb-1">Card Number</label>
                <CardNumberElement options={{ style: elementStyle }} />
              </div>

              <div className="flex gap-3">
                <div className="flex-1 border border-gray-300 rounded-md p-3">
                  <label className="block text-sm font-medium text-gray-600 mb-1">Expiry</label>
                  <CardExpiryElement options={{ style: elementStyle }} />
                </div>
                <div className="flex-1 border border-gray-300 rounded-md p-3">
                  <label className="block text-sm font-medium text-gray-600 mb-1">CVC</label>
                  <CardCvcElement options={{ style: elementStyle }} />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading || !stripe || !elements}
              className="w-full bg-[#010156] hover:bg-[#E65D0F] text-white font-semibold py-3 rounded-md shadow-md flex items-center justify-center"
            >
              {loading && <Loader2 className="animate-spin mr-2 h-5 w-5" />}
              {loading ? "Processing..." : "Pay Now"}
            </Button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center space-y-4 py-10"
          >
            <CheckCircle2 className="text-green-500 w-16 h-16" />
            <h3 className="text-lg font-semibold text-gray-800">Payment Successful 🎉</h3>
            <p className="text-gray-600 text-center">
              You’re now subscribed to <strong>{planName}</strong>.
            </p>
            <Button onClick={() => window.location.href = "/dashboard"} className="mt-4 bg-[#010156] text-white">
              Go to Dashboard
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const StripePayment = ({
  planId,
  planName,
  planPrice,
}: {
  planId: string;
  planName: string;
  planPrice: number;
}) => (
  <Elements stripe={stripePromise}>
    <CheckoutForm planId={planId} planName={planName} planPrice={planPrice} />
  </Elements>
);
