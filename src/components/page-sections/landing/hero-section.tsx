"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { GetNumberDialog } from "@/components/dialogs/get-number-dialog";
import HeroImg1 from "@/images/hero-img-1.jpg";
import HeroImg2 from "@/images/hero-img-2.jpg";
import HeroImg3 from "@/images/hero-img-3.jpg";
import Voip from "@/images/voip.jpg";
import Image from "next/image";
import { ShoppingCart } from 'lucide-react';
import { Play } from 'lucide-react';


const placeholderColors = [
  "bg-zinc-200",
  "bg-zinc-300",
  "bg-zinc-400",
  "bg-zinc-200",
  "bg-zinc-300",
  "bg-zinc-400",
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const topLeftVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.2,
      type: "spring",
      stiffness: 70,
      damping: 20,
      mass: 1,
      duration: 0.8,
    },
  },
};

const bottomLeftVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.4,
      type: "spring",
      stiffness: 70,
      damping: 20,
      mass: 1,
      duration: 0.8,
    },
  },
};

const topRightVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.6,
      type: "spring",
      stiffness: 70,
      damping: 20,
      mass: 1,
      duration: 0.8,
    },
  },
};

const bottomRightVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.8,
      type: "spring",
      stiffness: 70,
      damping: 20,
      mass: 1,
      duration: 0.8,
    },
  },
};

const contentVariants = {
  hidden: { opacity: 0, x: -5 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      duration: 0.4,
      stiffness: 150,
      damping: 20,
    },
  },
};

export const HeroSection = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const router = useRouter();
  return (
    <section className="relative w-full px-4 py-14 pt-24 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        {/* ~ =================================== ~ */}
        {/* -- Content section */}
        {/* ~ =================================== ~ */}
        <motion.div
          className="-mt-6 flex w-full flex-col gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* ~ ======= Title and subtitle ======= ~ */}
          <div className="space-y-4">
            <motion.span
              variants={contentVariants}
              className="mt-5 inline-block text-xs font-semibold uppercase tracking-wider text-secondary dark:text-accent sm:text-sm"
            >
              LinkOrg VoIP
            </motion.span>
            <h1 className="leading-wide text-2xl font-bold tracking-normal text-primary dark:text-secondary text-center sm:text-4xl sm:text-left">
              Empower your business with reliable and innovative VoIP solutions
            </h1>
            {/* <p className="max-w-lg text-muted-foreground mt-5">
              LinkorgVoip provides advanced &apos;Voice over Internet Protocol&apos; 
              (VoIP) services to help you make and receive calls seamlessly across 
              diverse work environments. <br /> Stay connected, boost collaboration, 
              and save costs — all with unmatched reliability and support.
            </p> */}
            <motion.p
              className="mt-3 text-base text-foreground/90"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Your business deserves a VoIP system built on trust, security and
              performance. With bank grade encryption, SOC 2 type II
              certification and a 99.99% uptime guarantee we ensure your calls,
              data and communications remain protected and uninterrupted.
            </motion.p>
          </div>

          {/* ~ ======= Search and action section ======= ~ */}
<motion.div variants={contentVariants} className="space-y-6">
  <div className="flex flex-col w-full max-w-lg gap-4 sm:flex-row">
    <Button
      size="lg"
      className="w-full sm:flex-1 shadow-sm transition-all duration-200 hover:shadow-md"
      onClick={() => {
        router.push("/store?imageFilter=with-image");
      }}
    >
       <ShoppingCart />
      Buy VoIP Hardware
    </Button>
    <Button
      size="lg"
      variant="outline"
      onClick={() => router.push("/packages")}
      className="w-full sm:flex-1 transition-all duration-200 hover:shadow-sm"
    >
         <Play />
      Get Started
    </Button>
  </div>
</motion.div>

          </motion.div>

        {/* ~ =================================== ~ */}
        {/* -- Images section */}
        {/* ~ =================================== ~ */}
        <div className="relative mt-3 hidden w-full md:block">
          <motion.div
            className="flex gap-5 px-4"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {/* ~ ======= Left column ======= ~ */}
            <div className="flex w-1/2 flex-col space-y-5">
              <motion.div
                variants={topLeftVariants}
                className={cn(
                  "group relative h-[250px] w-full overflow-hidden rounded-lg border border-border shadow-xl ring-2 ring-secondary ring-offset-2 dark:ring-accent dark:ring-offset-0",
                  placeholderColors[0],
                )}
              >
                <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary/10 to-secondary/10" />
                <Image
                  src={HeroImg1}
                  fill
                  priority
                  alt="Hero Image 1"
                  className="object-cover object-top"
                />
              </motion.div>
              <motion.div
                variants={bottomLeftVariants}
                className={cn(
                  "group relative h-[300px] w-full overflow-hidden rounded-lg border border-border shadow-lg ring-4 ring-primary ring-offset-2 dark:ring-primary dark:ring-offset-1",
                  placeholderColors[1],
                )}
              >
                <div className="absolute inset-0 z-10 bg-gradient-to-tr from-primary/10 to-secondary/10" />
                <Image
                  src={HeroImg2}
                  fill
                  priority
                  alt="Hero Image 2"
                  className="object-cover"
                />
              </motion.div>
            </div>

            {/* ~ ======= right column ======= ~ */}
            <div className="mt-16 flex w-1/2 flex-col space-y-5">
              <motion.div
                variants={topRightVariants}
                className={cn(
                  "group relative h-[350px] w-full overflow-hidden rounded-lg border border-border shadow-lg ring-4 ring-primary ring-offset-2 dark:ring-primary dark:ring-offset-1",
                  placeholderColors[3],
                )}
              >
                <div className="absolute inset-0 z-10 bg-gradient-to-bl from-primary/10 to-secondary/10" />
                <Image
                  src={Voip}
                  fill
                  priority
                  alt="Hero Image 4"
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                variants={bottomRightVariants}
                className={cn(
                  "group relative h-[250px] w-full overflow-hidden rounded-lg border border-border shadow-2xl ring-4 ring-secondary ring-offset-2 dark:ring-accent dark:ring-offset-0",
                  placeholderColors[4],
                )}
              >
                <div className="absolute inset-0 z-10 bg-gradient-to-tl from-primary/10 to-secondary/10" />
                <Image
                  src={HeroImg3}
                  fill
                  priority
                  alt="Hero Image 1"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <GetNumberDialog open={dialogOpen} setOpen={setDialogOpen} />
    </section>
  );
};
