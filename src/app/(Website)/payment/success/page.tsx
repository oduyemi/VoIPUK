"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  const flowId = searchParams.get("flowId");
  const email = searchParams.get('email');

  useEffect(() => {
    const confirmRedirectFlow = async () => {
      if (!flowId) {
        setStatus("error");
        setMessage("Missing required data: flowId.");
        return;
      }

      try {
        const res = await fetch("https://api.linkorgvoip.com/v2/payment/gocardless/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ flowId }),
        });

        const data = await res.json();

        if (res.ok) {
          setStatus("success");
          setMessage("Your bank mandate has been successfully set up.");
        } else {
          setStatus("error");
          setMessage(data?.error || "Confirmation failed.");
        }
      } catch (err) {
        console.error("Error confirming redirect flow:", err);
        setStatus("error");
        setMessage("An unexpected error occurred.");
      }
    };

    confirmRedirectFlow();
  }, [flowId, email]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 space-y-6 text-center"
      >
        <AnimatePresence>
          {status === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <Loader2 className="mx-auto h-10 w-10 animate-spin text-blue-600" />
              <h2 className="text-xl font-semibold">Finalizing Setup...</h2>
              <p className="text-sm text-gray-600">Please wait while we confirm your bank details.</p>
            </motion.div>
          )}

          {status === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
              <h2 className="text-xl font-semibold text-green-700">Success</h2>
              <p className="text-sm text-gray-700">{message}</p>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <XCircle className="mx-auto h-12 w-12 text-red-600" />
              <h2 className="text-xl font-semibold text-red-700">Something went wrong</h2>
              <p className="text-sm text-gray-700">{message}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
