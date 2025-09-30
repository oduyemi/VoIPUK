"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AuthErrorPage() {
  const router = useRouter();
  const reason = useSearchParams().get("reason") ?? "unauthorized";

  return (
    <div className="flex items-center justify-center h-screen bg-background px-4">
      <div className="max-w-md w-full text-center bg-card rounded-2xl p-8 shadow-xl">
        <div className="flex justify-center mb-4 text-red-600">
          <AlertTriangle className="w-12 h-12" />
        </div>
        <h1 className="text-2xl font-semibold mb-2">Access Denied</h1>
        <p className="text-muted-foreground mb-6">
          {reason === "unauthorized"
            ? "You must be logged in to access this page."
            : "Something went wrong. Please try again later."}
        </p>
        <Button onClick={() => router.push("/")} variant="default">
          Go to Homepage
        </Button>
      </div>
    </div>
  );
}
