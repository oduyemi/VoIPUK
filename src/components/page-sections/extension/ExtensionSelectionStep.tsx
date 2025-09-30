"use client";

import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FreeTrialFormData } from "@/components/page-sections/voip/VoIPWizard";
import { Plus } from 'lucide-react';
import { Minus } from 'lucide-react';
import { Montserrat } from "next/font/google";
import { ArrowRight } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"], 
});

interface ExtensionSelectionStepProps {
  onNext: () => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
}

const BRAND_ACCENT = "#e65d0f";

export function ExtensionSelectionStep({
  onNext,
  onBack,
  currentStep,
  totalSteps,
}: ExtensionSelectionStepProps) {
  const { setValue, watch } = useFormContext<FreeTrialFormData>();
  const extensionsCount = watch("extensionsCount") || 1;

  const handleExtensionChange = (count: number) => {
    setValue("extensionsCount", count);
  };

  return (
    <div className="w-full px-6 pb-12">
      {/* Progress Bar */}
      <div className="relative mb-10 max-w-4xl mx-auto">
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full transition-all duration-500"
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
          Select the number of users you want
        </h3>
        
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleExtensionChange(Math.max(1, extensionsCount - 1))}
              disabled={extensionsCount <= 1}
            >
                <Minus />
            </Button>
            <span className={`text-2xl font-bold ${montserrat.className}`}>{extensionsCount}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleExtensionChange(extensionsCount + 1)}
            >
              <Plus size={32} />
            </Button>
          </div>
        </div>

<div className="flex w-full mt-5 gap-4 justify-between flex-col-reverse sm:flex-row w-full justify-between">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft />
            Go Back
          </Button>
             <Button onClick={onNext}>
            Continue to Step {currentStep + 1}
             <ArrowRight />
          </Button>
</div>
      </div>
    </div>
  );
}
