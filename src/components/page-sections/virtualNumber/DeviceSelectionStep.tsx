"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Phone, Smartphone } from "lucide-react";
import { motion } from "framer-motion";


const BRAND_ACCENT = "#e65d0f";

const devices = [
  {
    key: "softphone",
    icon: Smartphone,
    title: "Use Softphone",
    description: "Connect via mobile or desktop app.",
    color: "indigo",
  },
  {
    key: "hardphone",
    icon: Phone,
    title: "Use VoIP Hardware",
    description: "Choose a device from our store.",
    color: "emerald",
  },
];

export function DeviceSelectionStep({
  onSelect,
  onBack,
  currentStep,
  totalSteps,
}: {
  onSelect: (device: string) => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
}) {
  const router = useRouter();

  const handleSelect = (key: string) => {
    if (key === "hardphone") {
      // Redirect to store page with filter query
      router.push("/store?imageFilter=with-image");
    } else {
      onSelect(key);
    }
  };

  return (
    <div
      className="
        max-w-xl mx-auto px-6 py-16 
        bg-gradient-to-tr from-transparent/80 via-white/70 to-white/80 
        dark:from-gray-900/80 dark:via-gray-900/70 dark:to-gray-900/80 
        rounded-3xl shadow-l backdrop-blur-md
        transition-colors duration-500 mb-12
      "
    >
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl font-semibold text-center mb-8 tracking-tight
          text-gray-900 dark:text-gray-100"
      >
        Step {currentStep} of {totalSteps}: Choose Your Device
      </motion.h3>

      <div className="grid gap-10">
        {devices.map(({ key, icon: Icon, title, description, color }) => (
          <motion.div
            key={key}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              cursor-pointer rounded-3xl 
              bg-white/40 dark:bg-gray-800/40
              border border-gray-200 dark:border-gray-700
              shadow-lg hover:shadow-[0_10px_20px_rgba(99,102,241,0.3)]
              backdrop-blur-md
              transition-all duration-300
              focus:outline-none focus:ring-4
              focus:ring-indigo-400 dark:focus:ring-indigo-500
              "
            onClick={() => handleSelect(key)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(key);
              }
            }}
          >
            <CardContent className="p-8 flex items-center gap-8">
              <motion.div
                className={`text-${color}-600 dark:text-${color}-400 w-12 h-12 flex items-center justify-center`}
                whileHover={{ scale: 1.2, color: `var(--tw-color-${color}-700)` }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Icon className="w-10 h-10" />
              </motion.div>

              <div className="flex flex-col">
                <motion.h4
                  className="text-2xl font-semibold text-gray-900 dark:text-gray-100 relative cursor-pointer"
                  whileHover={{ color: `var(--tw-color-${color}-600)` }}
                  transition={{ duration: 0.3 }}
                >
                  {title}
                  <motion.span
                    layoutId="underline"
                    className={`block h-[2px] bg-${color}-600 dark:bg-${color}-400 rounded-full mt-1 w-0 origin-left`}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.h4>
                <p className="mt-1 text-gray-600 dark:text-gray-400 text-sm max-w-md">
                  {description}
                </p>
              </div>
            </CardContent>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-start pt-14">
        <Button
          variant="ghost"
          onClick={onBack}
          className="
            px-8 py-3 rounded-full
            text-white dark:text-indigo-400
            border border-[#010156] dark:border-indigo-700
            hover:bg-indigo-50 dark:hover:bg-indigo-900
            transition-colors duration-300
          "
        >
          Back
        </Button>
      </div>
    </div>
  );
}
