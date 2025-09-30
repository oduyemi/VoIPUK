"use client";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AuthErrorPage() {
  const router = useRouter();

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-background px-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="text-center max-w-md w-full space-y-6">
        <div className="flex justify-center">
          <div className="bg-red-100 text-red-600 p-4 rounded-full">
            <AlertTriangle className="w-8 h-8" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground">Authentication Error</h1>
        <p className="text-sm text-muted-foreground">
          Something went wrong while verifying your identity. This might be due to an expired session or invalid credentials.
        </p>

        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={() => router.back()}>
            Try Again
          </Button>
          <Button onClick={() => router.push("/")}>Go to Homepage</Button>
        </div>
      </div>
    </motion.div>
  );
}
