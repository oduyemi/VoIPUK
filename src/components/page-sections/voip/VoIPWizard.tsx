"use client";
import { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useRouter } from "next/navigation";
import { BackgroundGradients } from "@/components/ui/background-gradients";
import { PlanSelectionStep } from "@/components/page-sections/plan/PlanSelectionStep";
import { LocationSelectionStep } from "@/components/page-sections/locations/LocationSelectionStep";
import { NumberSelectionStep } from "@/components/page-sections/numbers/NumberSelectionStep";
import { DeviceSelectionStep } from "@/components/page-sections/devices/DeviceSelectionStep";
import { ExtensionSelectionStep } from "@/components/page-sections/extension/ExtensionSelectionStep";
import { ReviewStep } from "@/components/page-sections/review/ReviewStep";
import { PackagePlan } from "../plan/Packages";
import { CompleteProfileDialog } from "@/components/dialogs/CompleteProfileDialog";
import { SignInDialog } from "@/components/dialogs/signin-dialog";
import useUser from "@/hooks/use-user";
import StripeTrialDialog from "@/components/dialogs/StripeTrialDialog";
import { calculatePricing } from "@/lib/pricing";

export type FreeTrialFormData = {
  plan: string;
  planDetails?: PackagePlan;
  country: string;
  destinationType: string;
  areaCode: string;
  numbers: string[];
  deviceType: "softphone" | "hardphone";
  extensionsCount: number;
};

type VoIPWizardProps = {
  initialPlan?: string;
  initialPlanDetails?: PackagePlan; 
  isTrial?: boolean;
  onComplete?: (data: FreeTrialFormData) => void;
};

export function VoIPWizard({
  initialPlan = "",
  initialPlanDetails,
  isTrial = true,
  onComplete = () => {},
}: VoIPWizardProps) {
  const [step, setStep] = useState(initialPlan ? 2 : 1);
  const [showLogin, setShowLogin] = useState(false);
  const [showCompleteProfile, setShowCompleteProfile] = useState(false);
  const [showStripe, setShowStripe] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PackagePlan | null>(
    initialPlanDetails || null
  );

  const router = useRouter();
  const { user, refetchUser } = useUser();
  const profileCompleted = user?.profileCompleted ?? false;
  
  const methods = useForm<FreeTrialFormData>({
    defaultValues: {
      plan: initialPlan,
      country: "UK",
      destinationType: "",
      areaCode: "",
      numbers: [],
      deviceType: "softphone",
      extensionsCount: 1,
      planDetails: initialPlanDetails,
    },
  });

  // Watch for form changes to calculate pricing
  const formValues = methods.watch();
  const pricing = calculatePricing(formValues);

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
            <h2 className="mt-4 text-3xl pt-3 font-bold tracking-tight text-primary dark:text-secondary sm:text-5xl">
              {isTrial ? "Start Your Free Trial" : "Get Started"}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              {isTrial
                ? "Try our VoIP service free for 14 days with no commitment"
                : "Complete your subscription to start using our VoIP service"}
            </p>
          </div>
        </div>

        <FormProvider {...methods}>
          {step === 1 && (
            <PlanSelectionStep
              currentStep={step}
              totalSteps={6}
              onSelect={handlePlanSelect}
              onNext={handleNext}
            />
          )}
          {step === 2 && (
            <ExtensionSelectionStep
              currentStep={step}
              totalSteps={6}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}
          {step === 3 && (
            <LocationSelectionStep
              currentStep={step}
              totalSteps={6}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}
          {step === 4 && (
            <NumberSelectionStep
              currentStep={step}
              totalSteps={6}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}
          {step === 5 && (
            <DeviceSelectionStep
              currentStep={step}
              totalSteps={6}
              onNext={handleDeviceNext}
              onBack={handleBack}
              isTrial={isTrial}
            />
          )}
          {step === 6 && (
            <ReviewStep
              currentStep={step}
              totalSteps={6}
              onBack={handleBack}
              onComplete={handleReviewNext}
              isTrial={isTrial}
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
