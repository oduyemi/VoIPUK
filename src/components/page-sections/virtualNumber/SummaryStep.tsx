"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Phone, Smartphone, Hash, LayoutList, BadgeDollarSign } from "lucide-react";

export function SummaryStep({
  numberType,
  number,
  plan,
  device,
  onBack,
  onProceedToCart,
  currentStep,
  totalSteps,
}: {
  numberType: string | null;
  number: string[] | null;
  plan: string | null;
  device: string | null;
  onBack: () => void;
  onProceedToCart: () => void;
  currentStep: number;
  totalSteps: number;
}) {
  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-2xl font-semibold text-center mb-8"
      >
        Step {currentStep} of {totalSteps}: Review & Proceed
      </motion.h3>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="rounded-2xl border border-muted bg-muted/40 shadow-sm backdrop-blur-md">
          <CardContent className="p-6 space-y-6">
            {/* Number Type */}
            <SummaryItem
              icon={<LayoutList className="w-6 h-6 text-primary" />}
              label="Number Type"
              value={numberType}
            />

            {/* Selected Number(s) */}
            <SummaryItem
              icon={<Hash className="w-6 h-6 text-primary" />}
              label="Selected Number(s)"
              value={number?.join(", ") || "—"}
            />

            {/* Selected Plan */}
            <SummaryItem
              icon={<BadgeDollarSign className="w-6 h-6 text-primary" />}
              label="Selected Plan"
              value={plan}
            />

            {/* Device Type */}
            <SummaryItem
              icon={
                device === "softphone" ? (
                  <Smartphone className="w-6 h-6 text-primary" />
                ) : (
                  <Phone className="w-6 h-6 text-primary" />
                )
              }
              label="Device"
              value={device === "softphone" ? "Softphone" : "VoIP Hardware"}
            />
          </CardContent>
        </Card>
      </motion.div>

      <div className="flex justify-between pt-10">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onProceedToCart}>Proceed to Payment</Button>
      </div>
    </div>
  );
}

function SummaryItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1">{icon}</div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-base font-semibold text-foreground">{value || "—"}</p>
      </div>
    </div>
  );
}
