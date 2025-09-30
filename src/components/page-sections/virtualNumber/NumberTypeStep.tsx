"use client";
import { motion } from "framer-motion";
import { MapPin, Globe2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";






export function NumberTypeStep({
  onNext,
  currentStep,
  totalSteps,
}: {
  onNext: (type: string) => void;
  currentStep: number;
  totalSteps: number;
}) {
  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <motion.h3
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-2xl font-semibold text-center mb-8"
      >
        Step {currentStep} of {totalSteps}: Choose Number Type
      </motion.h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNext("geographic")}
          className="cursor-pointer h-full"
        >
          <Card className="rounded-2xl border border-muted hover:shadow-xl transition-shadow h-full">
            <CardContent className="p-6 flex flex-col gap-4 h-full">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="text-lg font-bold">Geographic Number</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Numbers tied to a specific UK city/area (e.g., London 020).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNext("non-geographic")}
          className="cursor-pointer h-full"
        >
          <Card className="rounded-2xl border border-muted hover:shadow-xl transition-shadow h-full">
            <CardContent className="p-6 flex flex-col gap-4 h-full">
              <div className="flex items-start gap-4">
                <Globe2 className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="text-lg font-bold">Non-Geographic Number</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Nationwide numbers not tied to any region (e.g., 0800, 0333).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
