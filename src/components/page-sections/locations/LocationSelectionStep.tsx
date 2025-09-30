import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FreeTrialFormData } from "@/components/page-sections/voip/VoIPWizard";
import { COUNTRIES, DESTINATION_TYPES, AREA_CODES } from "./location-data";
import Image from "next/image";
import Flag from "@/images/flag.png";
import { ArrowRight } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';

interface LocationSelectionStepProps {
  onNext: () => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
}

const BRAND_ACCENT = "#e65d0f";

export function LocationSelectionStep({
  onNext,
  onBack,
  currentStep,
  totalSteps,
}: LocationSelectionStepProps) {
  const {
    control,
    handleSubmit,
  } = useFormContext<FreeTrialFormData>();

  // Dropdown options
  const countries = [
    { value: "UK", label: "UK (+44)" },
    { value: "US", label: "US (+1)" },
    { value: "CA", label: "Canada (+1)" },
    { value: "AU", label: "Australia (+61)" },
  ];


  const onNextStep = handleSubmit(() => {
    onNext();
  });

  return (
    <div className="w-full px-6 pb-12">
      {/* Progress Bar */}
      <div className="relative mb-10 max-w-4xl mx-auto">
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{
              width: `${(currentStep / totalSteps) * 100}%`,
              backgroundColor: BRAND_ACCENT,
            }}
          ></div>
        </div>
        <div className="text-sm text-muted-foreground text-center mt-2">
          Step {currentStep} of {totalSteps}
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Select your location
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Country */}
          <FormField
            control={control}
            name="country"
            render={({ field }) => (
              <FormItem>
  <FormLabel>Country</FormLabel>

  <FormControl>
    <div
      className="flex items-center border border-gray-300 rounded-md px-3 py-1.5 bg-transparent cursor-not-allowed"
    >
      <Image
        src={Flag}
        alt="UK Flag"
        className="w-5 h-5 mr-2 rounded-full"
      />
      <span className="text-gray-900 dark:text-gray-100 flex-1">
      {COUNTRIES.find((c) => c.value === field.value)?.label || "United Kingdom (+44)"}
    </span>
    </div>
  </FormControl>

  <FormMessage />
</FormItem>

            )}
          />

          {/* Destination Type (required) */}
          <FormField
            control={control}
            name="destinationType"
            rules={{ required: "Number Type is required" }}
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Number Type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {DESTINATION_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage>{fieldState.error?.message}</FormMessage>
              </FormItem>
            )}
          />

          {/* Area Code (required) */}
         <FormField
           control={control}
            name="areaCode"
            rules={{ required: "Area Code is required" }}
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Area Code</FormLabel>
                <Select
                  value={field.value}
                  onValueChange={(value) => {
                    if (value !== "0203") {
                      alert("We're not available there yet");
                    } else {
                      field.onChange(value);
                    }
                  }}
      >
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder="Select Area" />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          {AREA_CODES.map((code) => (
            <SelectItem key={code.value} value={code.value}>
              {code.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FormMessage>{fieldState.error?.message}</FormMessage>
    </FormItem>
  )}
/>

        </div>
<div className="flex w-full mt-5 gap-4 justify-between flex-col-reverse sm:flex-row w-full justify-between">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft />
            Go Back
          </Button>
             <Button onClick={onNextStep}>
            Continue to Step {currentStep + 1}
             <ArrowRight />
          </Button>
</div>

      </div>
    </div>
  );
}
