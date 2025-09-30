"use client";
import { VoIPWizard } from "@/components/page-sections/voip/VoIPWizard";
import useUser from "@/hooks/use-user";


export default function FreeTrialPage() {
  const { user } = useUser();
  return (
    <VoIPWizard
      isTrial={true}
      onComplete={(data) => {
        console.log("Trial started:", data);
        // Handle trial signup
      }}
    />
  );
}