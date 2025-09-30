"use client";
import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { BackgroundGradients } from "@/components/ui/background-gradients";
import { motion } from "framer-motion";
import { PlanSelectionStep } from "@/components/page-sections/plan/PlanSelectionStep";
import type { FreeTrialFormData } from "@/components/page-sections/voip/VoIPWizard";
import useUser from "@/hooks/use-user";



export default function GetStarted() {
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const { user } = useUser();
  const methods = useForm<FreeTrialFormData>();

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    setStep(2); // Move to Step 2
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <BackgroundGradients />
      <div className="bg-background">
        <div className="px-6 py-16 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            {/* Subheading */}
            <motion.p
              className="text-xs font-semibold uppercase tracking-wide text-secondary dark:text-accent"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Get Started
            </motion.p>

            {/* Heading */}
            <motion.h2
              className="mt-2 text-4xl font-bold tracking-tight text-primary dark:text-secondary sm:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Choose a VoIP Plan Built <br /> for Your Business.
            </motion.h2>

            {/* Description */}
            <motion.p
              className="mx-auto mt-4 max-w-xl text-base text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Whether you&apos;re launching a startup, managing remote teams, or expanding across
              regions, LinkOrg VoIP helps you stay connected with powerful, cost-effective
              plans tailored to your scale. No hassle — just straightforward communication
              solutions.
            </motion.p>
          </div>
        </div>

        {/* Form context applied to step components */}
        <FormProvider {...methods}>
          {step === 1 && (
            <PlanSelectionStep
              onSelect={handlePlanSelect}
              currentStep={1}
              totalSteps={5}
            />
          )}

        {/* Step 2+ placeholder */}
        {step === 2 && (
          <div className="text-center py-10">
            {/* Replace with Step 2 component */}
            <p className="text-muted-foreground">Step 2</p> 
            {/* add location form */}
          </div>
        )}
        </FormProvider>
      </div>
    </div>
  );
}
