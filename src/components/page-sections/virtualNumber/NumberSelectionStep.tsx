"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Phone } from "lucide-react";

const dummyNumbers = [
"2038839829","2038839828","2038131462",
"2039183173","2038834530","2038834531",
"2038834532","2038834534","2038834535",
"2038834536","2038834537","2038834538",
"2038834539","2038837080","2038837081",
"2038837082","2038837083","2038837084",
"2038837085","2038837086","2038837087",
"2038837088","2038837089","2038837090",
"2038837091","2038827092","2038827093",
"2038827094","2038827095","2038837097",
"2038837098","2038837099","2035821292",
"2038131435","2033557736","2039251593",
"2039303446","2034681146","2038839320",
"2038839321","2038839322","2038839323",
"2038839324","2038839826","2038839827",
"2038839497","2038839498","2038839499",
];

// Helper to build prefix from location
function getPrefix(location: { country?: string; areaCode?: string }) {
  if (!location?.country || !location?.areaCode) return null;

  // Map country codes to international dialing codes (example)
  const countryDialingCodes: Record<string, string> = {
    GB: "+44",
    DE: "+49",
    FR: "+33",
    IT: "+39",
    ES: "+34",
    NL: "+31",
  };

  const dialingCode = countryDialingCodes[location.country] || "";
  // Remove any leading zeros from areaCode and concatenate
  const cleanAreaCode = location.areaCode.replace(/^0+/, "");

  return dialingCode && cleanAreaCode ? dialingCode + cleanAreaCode : null;
}

export function NumberSelectionStep({
  location,
  onSelect,
  onBack,
  currentStep,
  totalSteps,
}: {
  location: { country?: string; areaCode?: string } | null;
  onSelect: (num: string[]) => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
}) {
  const [selectedNumbers, setSelectedNumbers] = useState<string[]>([]);

  const toggleNumber = (num: string) => {
    setSelectedNumbers((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const handleProceed = () => {
    if (selectedNumbers.length > 0) {
      onSelect(selectedNumbers);
    }
  };

  // Get prefix based on selected location
  const prefix = getPrefix(location || {});

  // Filter numbers by prefix if defined, else show none or all?
  const filteredNumbers = prefix
    ? dummyNumbers.filter((num) => num.startsWith(prefix))
    : [];

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <motion.h3
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-2xl font-semibold text-center mb-6"
      >
        Step {currentStep} of {totalSteps}: Select Numbers
      </motion.h3>

      {location && (
        <p className="text-sm text-muted-foreground text-center mb-4">
          Available numbers for{" "}
          <span className="font-medium">
            {location.areaCode}, {location.country}
          </span>
        </p>
      )}

      <div className="space-y-4">
        {filteredNumbers.length > 0 ? (
          filteredNumbers.map((num) => (
            <motion.div
              key={num}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              className="cursor-pointer"
              onClick={() => toggleNumber(num)}
            >
              <Card
                className={`rounded-2xl border transition-all ${
                  selectedNumbers.includes(num)
                    ? "border-primary bg-muted"
                    : "border-muted"
                }`}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  <Checkbox
                    checked={selectedNumbers.includes(num)}
                    onCheckedChange={() => toggleNumber(num)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{num}</span>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-muted-foreground">
            No numbers available for the selected location.
          </p>
        )}
      </div>

      <div className="flex justify-between pt-8">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleProceed} disabled={selectedNumbers.length === 0}>
          Proceed with {selectedNumbers.length || ""} Selected
        </Button>
      </div>
    </div>
  );
}
