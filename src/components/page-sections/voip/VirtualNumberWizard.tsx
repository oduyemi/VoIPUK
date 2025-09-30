"use client";
import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { BackgroundGradients } from "@/components/ui/background-gradients";
import { LocationSelectionStep } from "@/components/page-sections/locations/LocationSelectionStep";
import { NumberSelectionStep } from "@/components/page-sections/numbers/NumberSelectionStep";
import { DeviceSelectionStep } from "@/components/page-sections/devices/DeviceSelectionStep";
import { PlanSelectionStep } from "@/components/page-sections/plan/PlanSelectionStep";
import { ReviewStep } from "@/components/page-sections/review/ReviewStep";
import useUser from "@/hooks/use-user"; 
import { ExtensionSelectionStep } from "@/components/page-sections/extension/ExtensionSelectionStep";
import { SignInDialog } from "@/components/dialogs/signin-dialog";
import { CompleteProfileDialog } from "@/components/dialogs/CompleteProfileDialog";
import { useRouter } from "next/navigation";
import { PackagePlan } from "../plan/Packages";
import StripeTrialDialog from "@/components/dialogs/StripeTrialDialog";
import { calculatePricing } from "@/lib/pricing";

export type VirtualNumberFormData = {
  plan: string;
  planDetails?: PackagePlan;
  country: string;
  destinationType: string;
  areaCode: string;
  numbers: string[];
  deviceType: "softphone" | "hardphone";
  extensionsCount: number;
};

type VirtualNumberWizardProps = {
    initialPlanDetails?: PackagePlan; 
    onComplete?: (data: VirtualNumberFormData) => void;
};

export function VirtualNumberWizard({ 
  initialPlanDetails,
  onComplete = () => {},
}: VirtualNumberWizardProps) {
  const [step, setStep] = useState(1);
  const [showLogin, setShowLogin] = useState(false);
  const [showCompleteProfile, setShowCompleteProfile] = useState(false);
  const [showStripe, setShowStripe] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<PackagePlan | null>(
      initialPlanDetails || null
    );
  
  const router = useRouter();
  const { user, refetchUser } = useUser();
  const profileCompleted = user?.profileCompleted ?? false;

  const methods = useForm<VirtualNumberFormData>({
    defaultValues: {
      country: "",
      destinationType: "",
      areaCode: "",
      numbers: [],
      deviceType: 'softphone',
      plan: "",
    }
  });

const pricing = calculatePricing(methods.getValues());

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const handleDeviceNext = () => {
    if (methods.getValues("deviceType") === "hardphone") {
      router.push("/store");
      return;
    }
    handleNext();
  };

    const handlePlanSelect = (plan: PackagePlan) => {
      setSelectedPlan(plan);
      methods.setValue("plan", plan.id);
      methods.setValue("planDetails", plan);
      handleNext();
    };

  const handleSubmit = () => {
    onComplete(methods.getValues());
  };

   const handleReviewNext = () => {
    if (!user) {
      setShowLogin(true);
    } else if (!profileCompleted) {
      setShowCompleteProfile(true);
    } else {
      setShowCompleteProfile(false);
      handleSubmit();
      setShowStripe(true);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <BackgroundGradients />
      <div className="bg-white">
        <div className="px-6 py-16 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-primary dark:text-secondary sm:text-5xl">
              Get Your Virtual Number
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              Follow these simple steps to get your virtual phone number
            </p>
          </div>
        </div>

        <FormProvider {...methods}>
          {step === 1 && (
            <ExtensionSelectionStep 
              onNext={handleNext} 
              onBack={handleBack}
              currentStep={step} 
              totalSteps={6} 
            />
            )}
            {step === 2 && (
            <LocationSelectionStep 
              onNext={handleNext} 
              onBack={handleBack}
              currentStep={step} 
              totalSteps={6} 
            />
          )}
          {step === 3 && (
            <NumberSelectionStep 
              onNext={handleNext} 
              onBack={handleBack}
              currentStep={step} 
              totalSteps={6} 
            />
          )}
          {step === 4 && (
            <DeviceSelectionStep 
              onNext={handleDeviceNext} 
              onBack={handleBack}
              currentStep={step} 
              totalSteps={6} 
              isTrial={false}
            />
          )}
          {step === 5 && (
            <PlanSelectionStep 
              onBack={handleBack}
              onNext={handleNext} 
              onSelect={handlePlanSelect}
              currentStep={step} 
              totalSteps={6} 
            />
          )}
          {step === 6 && (
            <ReviewStep 
              onBack={handleBack}
              onComplete={handleReviewNext}
              currentStep={step} 
              totalSteps={6} 
              isTrial={false}
              actionText="Proceed To Payment"
              pricing={pricing}
            />
          )}
        </FormProvider>
      </div>

        <SignInDialog
  open={showLogin}
  onOpenChange={(open) => {
    if (!open) {
      setShowLogin(false);
    }
  }}
onSuccess={async () => {
    const session = await refetchUser(); 
    const freshUser = session?.user; 

    if (freshUser?.profileCompleted) {
      setShowCompleteProfile(false);
      setStep(6);
    } else {
      setShowCompleteProfile(true);
    }
  }}
/>

      <StripeTrialDialog
           open={showStripe}
           onOpenChange={setShowStripe}
           planId={selectedPlan?.id || methods.getValues("plan")}
           planName={selectedPlan?.name || methods.getValues("planDetails")?.name || "Unknown Plan"}
           subtotal={pricing.subtotal}
           vat={pricing.vat}
           total={pricing.total}
         />
      
    <CompleteProfileDialog
  onComplete={() => {
    setShowCompleteProfile(false);
    setStep(6);
  }}
  open={showCompleteProfile}
  onClose={() => setShowCompleteProfile(false)}
/>
</div>
  );
}