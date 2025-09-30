"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PackagePlans, PackagePlan } from "./Packages";
import { VoIPWizard } from "../voip/VoIPWizard";
import { FreeTrialFormData } from "@/components/page-sections/voip/VoIPWizard";
import { useForm, FormProvider } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

export const PricingTables: React.FC<{ redirectOnSelect?: boolean }> = ({ redirectOnSelect }) => {
  const methods = useForm<FreeTrialFormData>({
    defaultValues: {
      plan: "",
      planDetails: undefined,
      country: "UK",
      destinationType: "",
      areaCode: "",
      numbers: [],
      deviceType: "softphone",
      extensionsCount: 1,
    },
  });
  const router = useRouter();
    const searchParams = useSearchParams();
  const planFromUrl = searchParams.get("plan");

  React.useEffect(() => {
    if (planFromUrl) {
      const plan = PackagePlans.find(p => p.id === planFromUrl);
      if (plan) handleGetStarted(plan);
    }
  }, [planFromUrl]);

  const [selectedPlan, setSelectedPlan] = React.useState<PackagePlan | null>(null);
  const [showWizard, setShowWizard] = React.useState(false);


  const handleGetStarted = (plan: PackagePlan) => {
    if (redirectOnSelect) {
      router.push(`/packages?plan=${plan.id}`);
      return;
    }

    // fallback: inline wizard mode
    setSelectedPlan(plan);
    methods.setValue("plan", plan.id);
    methods.setValue("planDetails", plan);
    setShowWizard(true);
  };

  if (showWizard && selectedPlan) {
    return (
      <FormProvider {...methods}>
        <VoIPWizard
          initialPlan={selectedPlan.id}
          initialPlanDetails={selectedPlan}
          isTrial={false}
          onComplete={(data) => {
            console.log("Subscription completed:", data);
          }}
        />
      </FormProvider>
    );
  }

  return (
    <div className="relative w-full bg-transparent px-4 mt-[-100px] md:px-8">
      <main className="container mx-auto flex max-w-7xl flex-col items-center justify-center gap-8 py-16">
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PackagePlans.map((plan, index) => {
            const isMostPopular = plan.name.toLowerCase() === "basic";
            return (
              <motion.div
                key={plan.name}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                custom={index}
                whileHover={{ scale: 1.03 }}
                className={`relative flex flex-col justify-between rounded-xl border bg-transparent p-6 shadow-md transition-all dark:bg-muted ${
                  isMostPopular
                    ? "border-primary shadow-xl ring-1 ring-primary dark:border-secondary dark:ring-secondary"
                    : "border-border dark:border-accent/40"
                }`}
              >
                {isMostPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white shadow-md dark:bg-secondary dark:text-secondary-foreground">
                    Most Popular
                  </div>
                )}

                <div className="mb-6 space-y-2 text-center">
                  <h3 className="text-xl font-semibold text-primary dark:text-secondary">
                    {plan.name}
                  </h3>
                  <div className="text-4xl font-bold">
                    £{plan.price}
                    <span className="text-sm text-muted-foreground">+ VAT</span>
                  </div>
                  <div className="text-sm text-muted-foreground">Per Month</div>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                <div className="flex-1">
                  <h4 className="text-md mb-3 font-semibold text-primary dark:text-secondary">
                    Features
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {plan.features.map((feature) => (
                      <li key={feature.label} className="flex items-start gap-2">
                        <span className="w-4 font-bold text-green-600">
                          {feature.value ? "✓" : ""}
                        </span>
                        <span className={feature.value ? "" : "line-through opacity-40"}>
                          {feature.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  onClick={() => handleGetStarted(plan)}
                  className={`mt-6 w-full ${
                    isMostPopular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-secondary dark:text-secondary-foreground dark:hover:bg-secondary/90"
                      : ""
                  }`}
                  variant={isMostPopular ? "default" : "outline"}
                >
                  Get Started
                </Button>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
};