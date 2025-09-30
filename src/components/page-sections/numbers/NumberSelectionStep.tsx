import { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FreeTrialFormData } from "../voip/VoIPWizard";
import { ArrowRight } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';

interface NumberSelectionStepProps {
  onNext: () => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
}

const BRAND_ACCENT = "#e65d0f";
const PAID_LABEL_COLOR = "#FF7F33";

export function NumberSelectionStep({
  onNext,
  onBack,
  currentStep,
  totalSteps,
}: NumberSelectionStepProps) {
  const { setValue, watch } = useFormContext<FreeTrialFormData>();
  const selectedNumbers: string[] = watch("numbers") || [];

  const availableNumbers = [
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

  const hasSelection = selectedNumbers.length > 0;

  const handleCheck = (number: string, checked: boolean) => {
    if (checked) {
      setValue("numbers", [...selectedNumbers, number]);
    } else {
      setValue("numbers", selectedNumbers.filter((n) => n !== number));
    }
  };

  const NumberTile = ({ number }: { number: string }) => {
    const checked = selectedNumbers.includes(number);
    const isFirstSelection = selectedNumbers.length === 0;
    const isFree = checked || isFirstSelection;

    return (
      <div 
        className="flex flex-col items-center bg-gray-100 rounded-md p-2 shadow-sm text-center" 
        style={{ 
          minHeight: "48px",
          border: checked ? "1px solid #FF7F33" : "none" 
        }}
      >
         <div className="flex items-center justify-start w-full mb-1">
        <div className="flex flex-col items-center justify-start w-full mb-1">
          <span className="text-sm font-semibold flex-1 text-left color-#FF7F33">{number}</span>
        
        <div 
          className="text-xs mt-2" 
          style={{ 
            color: PAID_LABEL_COLOR,
            fontWeight: isFree ? "normal" : "bold"
          }}
        >
          {isFree ? "Included in plan" : "add line for £1.50"}
        </div>
         </div>

            <Checkbox
            id={`chk-${number}`}
            checked={checked}
            onCheckedChange={(val) => handleCheck(number, !!val)}
          />
      </div>
      </div>
        
    );
  };

  // Calculate total monthly cost
  const additionalNumbersCost = hasSelection ? (selectedNumbers.length - 1) * 1.5 : 0;

  return (
    <div className="w-full px-2 pb-12">
      <div className="relative mb-8 max-w-4xl mx-auto">
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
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

      <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Select Phone Numbers</h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[420px] overflow-y-auto pr-4">
          {availableNumbers.map((num) => (
            <NumberTile key={num} number={num} />
          ))}
        </div>

        <div className="text-sm text-gray-700 text-center mt-3">
            {hasSelection 
              ? `Total additional monthly cost: £${additionalNumbersCost.toFixed(2)}` 
              : "First number is included in your plan. Additional numbers cost £1.50 each."}
          </div>
        <div className="flex w-full mt-5 gap-4 justify-between flex-col-reverse sm:flex-row w-full justify-between">
                  <Button onClick={onBack} variant="outline">
                    <ArrowLeft />
                    Go Back
                  </Button>
                     <Button 
                     onClick={onNext}
                     disabled={selectedNumbers.length === 0}
                     >
                    Continue to Step {currentStep + 1}
                     <ArrowRight />
                  </Button>
        </div>
      </div>
    </div>
  );
}