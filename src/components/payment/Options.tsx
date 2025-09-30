"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Banknote, CreditCard } from "lucide-react";
import { motion } from "framer-motion";
import GoCardlessPaymentDialog from "../dialogs/GoCardlessDialog";
import StripePaymentDialog from "../dialogs/StripeDialog";

export default function PaymentOptions() {
  const [openStripe, setOpenStripe] = useState(false);
  const [openGC, setOpenGC] = useState(false);

  return (
    <motion.div
      className="max-w-lg mx-auto mt-24 p-6 rounded-2xl shadow-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
          Choose Your Payment Method
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Secure and trusted options to complete your purchase
        </p>
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <Button
            onClick={() => setOpenStripe(true)}
            className="w-full py-6 text-lg font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition"
          >
            <CreditCard className="mr-3 h-5 w-5" /> Pay with Stripe
          </Button>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <Button
            onClick={() => setOpenGC(true)}
            className="w-full py-6 text-lg font-semibold rounded-xl bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition"
          >
            <Banknote className="mr-3 h-5 w-5" /> Pay with GoCardless
          </Button>
        </motion.div>
      </div>

      {/* Dialogs */}
      <StripePaymentDialog open={openStripe} onOpenChange={setOpenStripe} />
      <GoCardlessPaymentDialog open={openGC} onOpenChange={setOpenGC} />
    </motion.div>
  );
}
