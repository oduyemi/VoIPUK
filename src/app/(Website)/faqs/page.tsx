"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircleQuestion } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import useUser from "@/hooks/use-user";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      duration: 0.6,
      stiffness: 100,
      damping: 15,
    },
  },
};

const FaqPage = () => {
  const { user } = useUser();
  const router = useRouter();
  const faqs = [
    {
      question: "What is VoIP?",
      answer:
        "Voice over Internet Protocol is a convenient, affordable means for businesses and individuals to use the internet to conduct telephone calls, and represents a more cost-effective alternative to traditional PSTN.",
    },
    {
      question: "What is PBXware?",
      answer:
        "PBXware is a scalable solution enabling advanced management of business telecommunications. From routing to conferencing, it consolidates multiple features into one system.",
    },
    {
      question: "How do I set up VoIP?",
      answer:
        "You'll need a stable broadband internet connection and a wired Ethernet router. The setup depends on your call volume and hardware budget.",
    },
    {
      question: "How secure is VoIP?",
      answer:
        "VoIP employs standard encryption protocols like SSL and VPN for secure communications.",
    },
    {
      question: "Can I use VoIP with a regular telephone?",
      answer:
        "Yes, by using an Analog Telephone Adapter (ATA) to convert analog signals into digital VoIP data.",
    },
    {
      question: "Does VoIP work on dial-up?",
      answer:
        "Technically yes, but broadband is highly recommended for call quality and reliability.",
    },
    {
      question:
        "What are the benefits of using LinkOrg Networks' VoIP solutions?",
      answer:
        "Lower costs, call forwarding, video conferencing, multi-device sync, and advanced features make it a modern alternative.",
    },
    {
      question: "Can your VoIP services integrate with our IT infrastructure?",
      answer:
        "Yes, integration is seamless and minimizes downtime during deployment.",
    },
    {
      question: "How scalable are your VoIP systems?",
      answer:
        "Highly scalable — easily add users, extensions, and features as your business grows.",
    },
    {
      question: "Do you offer call encryption?",
      answer:
        "Yes, all communications are encrypted end-to-end for maximum privacy.",
    },
    {
      question: "Are your VoIP solutions remote-worker friendly?",
      answer:
        "Absolutely — our solutions support teams in multiple locations with seamless communication.",
    },
    {
      question: "What is DID?",
      answer:
        "Direct Inward Dialing allows direct calls to specific VoIP lines, improving business accessibility.",
    },
    {
      question: "What are SIP phones?",
      answer:
        "They are VoIP-capable phones that connect directly to the internet to place and receive calls.",
    },
    {
      question: "What is Business SIP Trunking?",
      answer:
        "It enables telecommunications over IP networks, offering flexibility, cost-efficiency, and disaster recovery options.",
    },
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center bg-background px-4 md:px-8">
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={containerVariants}
        className="container mx-auto w-full max-w-4xl py-24"
      >
        {/* Header */}
        <motion.div variants={contentVariants} className="mb-10 text-center">
          <div className="mb-2 flex justify-center">
            <MessageCircleQuestion className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-primary dark:text-secondary">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Find answers to common questions about our VoIP services and how
            LinkOrg Networks can support your communication needs.
          </p>
        </motion.div>

        {/* FAQ List */}
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <motion.div key={index} variants={contentVariants}>
              <AccordionItem
                value={`item-${index}`}
                className={`border-t ${index === faqs.length - 1 ? "border-b" : ""}`}
              >
                <AccordionTrigger className="py-5 text-base font-medium hover:no-underline transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <motion.div
          variants={contentVariants}
          className="mt-16 flex flex-col items-center text-center"
        >
          <h3 className="mb-2 text-lg font-semibold text-foreground">
            Still have questions?
          </h3>
          <p className="mb-4 text-muted-foreground">
            We&apos;re happy to assist you with anything else.
          </p>
          <Button variant="default" onClick={() => router.push("/contact")}>
            Contact Support
          </Button>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default FaqPage;
