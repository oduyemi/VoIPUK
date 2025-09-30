"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { PricingTables } from "../plan/PricingTables";

/* ~ =================================== ~ */
/* -- Component for the packages CTA section -- */
/* ~ =================================== ~ */
const PackagesCTA = () => {
  const router = useRouter();
  return (
    <div className="bg-background">
      <div className="px-6 py-16 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* ~ ======= Label ======= ~ */}
          <motion.p
            className="text-xs font-semibold uppercase tracking-wide text-secondary dark:text-accent"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We offer
          </motion.p>
          {/* ~ ======= Title ======= ~ */}
          <motion.h2
            className="leading-wider mt-2 border-none text-4xl font-bold tracking-tight text-primary dark:text-secondary sm:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            The Perfect Package <br /> for Your Business.
          </motion.h2>

          {/* ~ ======= Description ======= ~ */}
          <motion.p
            className="mx-auto mt-4 max-w-xl text-base text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            From small businesses to enterprise solutions, we offer flexible
            VoIP packages tailored to your communication needs. Start exploring
            our packages today.
          </motion.p>
        </div>
      </div>
      <PricingTables redirectOnSelect />
    </div>
  );
};

export default PackagesCTA;

