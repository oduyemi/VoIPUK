"use client";
import { VirtualNumberWizard } from "@/components/page-sections/voip/VirtualNumberWizard";
import useUser from "@/hooks/use-user";

export default function VirtualNumberPage() {
  return (
    <VirtualNumberWizard 
      onComplete={(data) => {
        console.log("Virtual number created:", data);
        // Handle virtual number creation
      }}
    />
  );
}