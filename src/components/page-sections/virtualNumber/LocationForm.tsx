"use client";
import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { MapPin, Landmark } from "lucide-react";

// List of European countries (simplified)
const countries = [
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "IT", name: "Italy" },
  { code: "ES", name: "Spain" },
  { code: "NL", name: "Netherlands" },
];

// Example area codes mapped by country code
const areaCodesByCountry: Record<string, string[]> = {
  GB: ["020", "0161", "0131", "0141"],
  DE: ["030", "040", "069", "089"],
  FR: ["01", "02", "03", "04"],
  IT: ["06", "02", "011", "081"],
  ES: ["91", "93", "95", "96"],
  NL: ["020", "010", "030", "070"],
};

export function LocationForm({
  numberType,
  onNext,
  onBack,
  currentStep,
  totalSteps,
}: {
  numberType: string | null;
  onNext: (data: any) => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
}) {
  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      country: "",
      areaCode: "",
    },
  });

  const selectedCountry = watch("country");
  const areaCodes = selectedCountry ? areaCodesByCountry[selectedCountry] || [] : [];

  // Reset areaCode if country changes
  useEffect(() => {
    // no direct reset method here, but can be handled in form context or parent if needed
  }, [selectedCountry]);

  const onSubmit = (data: any) => {
    onNext(data);
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-xl mx-auto px-6 py-12 space-y-6"
    >
      <h3 className="text-2xl font-semibold text-center mb-2">
        Step {currentStep} of {totalSteps}: Location Details
      </h3>

      {numberType && (
        <p className="text-sm text-muted-foreground text-center">
          Provide location info for <span className="font-medium">{numberType} number</span>
        </p>
      )}

      <Card className="border border-muted rounded-2xl shadow-sm bg-muted/40">
        <CardContent className="p-6 space-y-5">
          {/* Country dropdown */}
          <div className="space-y-2">
            <Label htmlFor="country" className="flex items-center gap-2 text-sm font-medium">
              <MapPin className="w-4 h-4 text-primary" />
              Country
            </Label>
            <Controller
              control={control}
              name="country"
              rules={{ required: "Country is required" }}
              render={({ field }) => (
                <Select {...field} onValueChange={(value) => field.onChange(value)} defaultValue="">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map(({ code, name }) => (
                      <SelectItem key={code} value={code}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {/* Area Code dropdown */}
          <div className="space-y-2">
            <Label htmlFor="areaCode" className="flex items-center gap-2 text-sm font-medium">
              <Landmark className="w-4 h-4 text-primary" />
              Area Code
            </Label>
            <Controller
              control={control}
              name="areaCode"
              rules={{ required: "Area code is required" }}
              render={({ field }) => (
                <Select
                  {...field}
                  onValueChange={(value) => field.onChange(value)}
                  disabled={!selectedCountry}
                  defaultValue=""
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={selectedCountry ? "Select area code" : "Select country first"} />
                  </SelectTrigger>
                  <SelectContent>
                    {areaCodes.length === 0 && (
                    <SelectItem value="no-codes" disabled>
                        No area codes available
                    </SelectItem>
                    )}
                    {areaCodes.map((code) => (
                      <SelectItem key={code} value={code}>
                        {code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between pt-4">
        <Button type="button" onClick={onBack} variant="ghost">
          Back
        </Button>
        <Button type="submit">Next</Button>
      </div>
    </motion.form>
  );
}
