"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { FreeTrialFormData } from "@/components/page-sections/voip/VoIPWizard";
import { PackagePlans, PackagePlan } from "./Packages";
import { ArrowRight } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';

const BRAND_ACCENT = "#e65d0f";

interface PlanSelectionStepProps {
  onNext?: () => void;
  onBack?: () => void;
  currentStep?: number;
  totalSteps?: number;
  onSelect?: (plan: PackagePlan) => void;
}

export function PlanSelectionStep({
  onNext,
  onBack,
  onSelect,
  currentStep = 1,
  totalSteps = 5,
}: PlanSelectionStepProps) {
  const { setValue, watch } = useFormContext<FreeTrialFormData>();
  const [selected, setSelected] = useState<string | null>(watch("plan") || null);

  const handleSelect = (plan: PackagePlan) => {
    setSelected(plan.id);
    setValue("plan", plan.id);
    setValue("planDetails", plan); // keep full plan in form if needed
    if (onSelect) onSelect(plan);
  };

  return (
    <div className="w-full px-6 pb-12">
      {/* Progress Bar */}
      <div className="relative mb-10 max-w-4xl mx-auto">
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full transition-all duration-500 rounded-full"
            style={{
              width: `${(currentStep / totalSteps) * 100}%`,
              backgroundColor: BRAND_ACCENT,
            }}
          />
        </div>
        <div className="text-sm text-muted-foreground text-center mt-2">
          Step {currentStep} of {totalSteps}
        </div>
      </div>

      {/* Plan Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PackagePlans.map((plan) => {
          const isSelected = selected === plan.id;
          return (
            <div
              key={plan.id}
              onClick={() => handleSelect(plan)}
              className={`relative cursor-pointer rounded-2xl border-2 p-6 transition-all duration-300 transform hover:scale-[1.03] ${
                isSelected
                  ? "border-[3px] ring-[2px] border-[#010156] ring-[#e65d0f] bg-[#f9f9ff] shadow-md"
                  : "border-gray-200 bg-white hover:shadow-lg"
              }`}
            >
              {isSelected && (
                <CheckCircle2
                  className="absolute top-4 right-4 text-[#e65d0f]"
                  size={22}
                />
              )}
              <h3 className="text-xl font-bold text-[#010156]">{plan.name}</h3>
              <div className="text-sm mt-1">
                <span className="text-[#e65d0f] font-medium">
                  £{plan.price} + VAT
                </span>{" "}
                <span className="text-gray-500 italic">per user</span>
              </div>
              <p className="mt-2 text-sm text-gray-600">{plan.description}</p>
              <ul className="mt-4 space-y-1 text-sm text-gray-700">
                {plan.features.map(
                  (f, i) =>
                    f.value && (
                      <li key={i} className="text-xs">
                        • {f.label}
                      </li>
                    )
                )}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex w-full mt-5 gap-4 justify-between flex-col-reverse sm:flex-row w-full justify-between">
                <Button onClick={onBack} variant="outline" className="opacity-0">
                  <ArrowLeft />
                  Go Back
                </Button>
                   <Button 
                   onClick={onNext}
                    disabled={selected === null}
                   >
                  Continue to Step {currentStep + 1}
                   <ArrowRight />
                </Button>
      </div>
    </div>
  );
}
