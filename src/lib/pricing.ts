import { FreeTrialFormData } from "@/components/page-sections/voip/VoIPWizard";

export function calculatePricing(formData: FreeTrialFormData) {
  const planPrice = formData.planDetails?.price ?? 0;
  const extensionsCount = formData.extensionsCount && formData.extensionsCount > 0 
    ? formData.extensionsCount : 1; // default is 1
  const numbersCount = formData.numbers?.length ?? 0;
  // base price = plan price * number of extensions
  const basePrice = planPrice * extensionsCount;
  // £1.50 for each extra number beyond the first
  const additionalNumbersCost = Math.max(0, numbersCount - 1) * 1.5;
  const subtotal = basePrice + additionalNumbersCost;
  const vat = subtotal * 0.2; // 20%
  const total = subtotal + vat;

  return {
    subtotal,
    vat,
    total,
    basePrice,
    additionalNumbersCost,
    extensionsCount,
    numbersCount,
  };
}
