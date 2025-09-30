"use client";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession } from "@/context/SessionContext";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);

interface CheckoutFormProps {
  planId?: string;
  planName?: string;
  subtotal?: number;
  vat?: number;
  total?: number;
}

const CheckoutForm = ({ planId: propPlanId, planName: propPlanName, subtotal: propSubtotal, vat: propVat, total: propTotal }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useSession();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const storedData = typeof window !== "undefined" ? localStorage.getItem("voipFormData") : null;
  const reviewData = storedData ? JSON.parse(storedData) : null;

  const planId = propPlanId || reviewData?.planId;
  const planName = propPlanName || reviewData?.planName;
  const subtotal = propSubtotal || reviewData?.subtotal || 0;
  const vat = propVat || reviewData?.vat || 0;
  const total = propTotal || reviewData?.total || 0;

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!stripe || !elements) return;

  setLoading(true);
  try {
    const setupRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/payment/setup-intent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: user?.email }),
    });
    const { clientSecret, customerId } = await setupRes.json();
    const cardElement = elements.getElement(CardNumberElement);
    const { setupIntent, error } = await stripe.confirmCardSetup(clientSecret, {
      payment_method: { card: cardElement! },
    });
    if (error) throw new Error(error.message);

    // 3. Create subscription
    const subRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}/payment/stripe/create-subscription`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          email: user?.email,
          name: user?.fullName,
          planId,
          customerId,  
          paymentMethodId: setupIntent.payment_method,
          trial: true,
          basePrice: subtotal,                // use subtotal as base price
          priceBeforeVAT: subtotal,           // before VAT = subtotal
          vatAmount: vat,                     // VAT amount
          price: total,                       // total with VAT
        }),
      }
    );

    const data = await subRes.json();
    if (!subRes.ok) throw new Error(data.error || "Subscription failed");

    setSuccess(true);
  } catch (err: any) {
    console.error(err);
    alert(err.message);
  }
  setLoading(false);
};


  const elementStyle = {
    base: {
      fontSize: "16px",
      color: "#1a1a1a",
      "::placeholder": { color: "#a0aec0" },
      fontFamily: "Inter, sans-serif",
    },
    invalid: { color: "#fa755a" },
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-md p-6 sm:p-8 transition-all duration-200">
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
            <button
              type="button"
              onClick={() => window.history.back()}
              className="flex items-center text-gray-600 hover:text-[#010156] text-sm font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </button>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Start your 14-day trial</h2>
              <p className="text-gray-500 text-sm sm:text-base mt-1">
                Start using your VOIP number for free today
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg border p-4 sm:p-5 space-y-2 text-sm sm:text-base">
              <div className="flex justify-between"><span>{planName}</span><span>£{subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>VAT</span><span>£{vat.toFixed(2)}</span></div>
              <div className="flex justify-between font-semibold text-gray-800">
                <span>Total due in 14 days</span><span>£{total.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t flex justify-between text-[#E65D0F] font-semibold">
                <span>Total Due Today</span><span>£0</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border border-gray-300 rounded-lg p-3 focus-within:border-[#010156] transition-colors">
                <label className="block text-sm text-gray-600 mb-1">Card Number</label>
                <CardNumberElement options={{ style: elementStyle }} />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 border border-gray-300 rounded-lg p-3 focus-within:border-[#010156] transition-colors">
                  <label className="block text-sm text-gray-600 mb-1">Expiry Date</label>
                  <CardExpiryElement options={{ style: elementStyle }} />
                </div>
                <div className="flex-1 border border-gray-300 rounded-lg p-3 focus-within:border-[#010156] transition-colors">
                  <label className="block text-sm text-gray-600 mb-1">Security Code (CVV)</label>
                  <CardCvcElement options={{ style: elementStyle }} />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <img src="https://flagcdn.com/gb.svg" alt="UK" className="w-6 h-4 rounded shadow-sm" />
                <span>United Kingdom</span>
              </div>
              <input
                type="text"
                placeholder="Postal Code"
                className="border border-gray-300 rounded-md px-2 py-2 w-full sm:w-28 focus:outline-none focus:ring-1 focus:ring-[#010156] transition"
              />
            </div>

            <p className="text-xs text-gray-500 leading-relaxed">
              By providing your card information, you allow <span className="font-semibold">LinkOrg Networks</span> to charge your card for future payments.
            </p>

            <Button
              type="submit"
              disabled={loading || !stripe || !elements}
              className="w-full bg-[#010156] hover:bg-[#E65D0F] text-white py-3 rounded-lg text-base font-medium transition-colors"
            >
              {loading && <Loader2 className="animate-spin mr-2 h-5 w-5" />}
              {loading ? "Processing..." : "Activate Free Trial"}
            </Button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center space-y-4 py-10 text-center"
          >
            <CheckCircle2 className="text-green-500 w-16 h-16" />
            <h3 className="text-lg font-semibold text-gray-800">Trial Activated 🎉</h3>
            <p className="text-gray-600 max-w-sm">
              You’ll be charged £{total.toFixed(2)} after 14 days unless you cancel.
            </p>
            <Button
              onClick={() => (window.location.href = "/dashboard")}
              className="mt-4 bg-[#010156] hover:bg-[#E65D0F] text-white px-6 py-2 rounded-lg transition-colors"
            >
              Go to Dashboard
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const PayLater = ({ planId, planName, subtotal, vat, total }: CheckoutFormProps) => (
  <Elements stripe={stripePromise}>
    <CheckoutForm planId={planId} planName={planName} subtotal={subtotal} vat={vat} total={total} />
  </Elements>
);
