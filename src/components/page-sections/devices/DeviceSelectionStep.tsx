import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FreeTrialFormData } from "@/components/page-sections/voip/VoIPWizard";
import { ArrowRight } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';


interface DeviceSelectionStepProps {
   onNext: () => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
  isTrial?: boolean;
}

const BRAND_ACCENT = "#e65d0f";

export function DeviceSelectionStep({
  onNext,
  onBack,
  currentStep,
  totalSteps,
  isTrial
}: DeviceSelectionStepProps) {
  const { control, watch } = useFormContext<FreeTrialFormData>();
  const deviceType = watch("deviceType") || "softphone";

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
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Choose Your Device</h3>
        
        <FormField
          control={control}
          name="deviceType"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="flex flex-col space-y-6 "
                >
                  <div className="border rounded-lg p-4 hover:border-primary transition-colors">
                    <FormItem className="flex items-center space-x-4" color="#e65d0f">
                      <FormControl>
                        <RadioGroupItem value="softphone" />
                      </FormControl>
                      <div className="flex-1">
                        <FormLabel className="font-semibold text-lg">Softphone</FormLabel>
                        <p className="text-muted-foreground mt-2">
                          Use our mobile or desktop app. No additional hardware needed.
                        </p>
                        <div className="mt-4 flex space-x-2">
                          <div className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                            Free
                          </div>
                          <div className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                            Instant Setup
                          </div>
                        </div>
                      </div>
                    </FormItem>
                  </div>

                  {/* <div className="border rounded-lg p-4 hover:border-primary transition-colors">
                    <FormItem className="flex items-center space-x-4">
                      <FormControl>
                        <RadioGroupItem value="hardphone" />
                      </FormControl>
                      <div className="flex-1">
                        <FormLabel className="font-semibold text-lg">Hard Phone</FormLabel>
                        <p className="text-muted-foreground mt-2">
                          Physical VoIP phone that provides a traditional desk phone experience.
                        </p>
                        <div className="mt-4 flex space-x-2">
                          <div className="bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full">
                            Hardware Required
                          </div>
                          <div className="bg-yellow-100 text-yellow-800 text-xs px-3 py-1 rounded-full">
                            Ships in 3-5 days
                          </div>
                        </div>
                      </div>
                    </FormItem>
                  </div> */}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="mt-8 flex justify-between">
          <div className="flex items-start">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p className="text-gray-600">
              {isTrial
                ? `Your 14-day free trial includes all features.`
                : `Your subscription includes all features shown. Cancel anytime.`}
            </p>
          </div>
        </div>
        <div className="flex w-full mt-5 gap-4 justify-between flex-col-reverse sm:flex-row w-full justify-between">
                  <Button onClick={onBack} variant="outline">
                    <ArrowLeft />
                    Go Back
                  </Button>
                     <Button onClick={onNext}>
                   {deviceType === 'softphone' 
              ? `Continue to Step ${currentStep + 1}` 
              : 'Go to Store'}
                     <ArrowRight />
                  </Button>
        </div>
      </div>
    </div>
  );
}