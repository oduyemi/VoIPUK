"use client";
import React from "react";
import { GridPattern } from "@/components/magicui/grid-pattern";
import { motion } from "framer-motion";import Packages1 from "@/images/packages1.jpg"
import Packages2 from "@/images/packages2.jpg"
import { PricingTables } from "@/components/page-sections/plan/PricingTables";
import { useRouter } from "next/navigation";
import FeaturesSection from "@/components/page-sections/landing/features-section";


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};


const PackagesPage: React.FC = () => {
  const sliderImages = [Packages1, Packages2];
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
    React.useState<boolean>(false);
  

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 5000); // change every 5 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center bg-background px-4 md:px-8">
      {/* ======= Background Pattern =======  */}
      <div className="absolute inset-0 -z-10 h-full w-full">
        <GridPattern
          width={80}
          height={80}
          x={-1}
          y={-1}
          strokeDasharray="4 4"
          className="absolute inset-0 h-full w-full fill-neutral-50 stroke-neutral-900/[0.1] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,white_20%,white_80%,transparent)] dark:stroke-neutral-100/[0.1]"
        />
      </div>
      <motion.header
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="container mx-auto flex h-max w-full max-w-7xl flex-col items-center justify-center gap-16 py-32"
      >
        {/* ~ ======= Header Content ======= ~ */}
        <motion.div variants={itemVariants} className="text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-secondary dark:text-accent">
            VoIP Packages
          </span>
        <h1 className="mb-0 text-4xl font-bold tracking-tight text-primary dark:text-secondary sm:text-5xl">
          Compare Plans & Features
        </h1>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
          Review and compare all our VoIP plans side 
          by side. See what&apos;s included at each 
          level — from essential features for individuals 
          to powerful tools for growing teams and enterprises.
        </p>
        </motion.div>
        </motion.header>
        <PricingTables/>
      <FeaturesSection/>  
    </div>
  );
};

export default PackagesPage;

