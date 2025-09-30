"use client";
import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { handleGoogleCallback } from "@/actions/auth.actions";

export default function GoogleCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if (error) {
      console.error("Google OAuth error:", error);
      router.push("/auth/error?source=google");
      return;
    }

    if (!code) {
      console.error("Missing authorization code");
      router.push("/auth/error");
      return;
    }

    const authenticateWithAPI = async () => {
      try {
        await handleGoogleCallback(code);
        router.push("/dashboard");
      } catch (error) {
        console.error("OAuth callback failed:", error);
        router.push("/auth/error");
      }
    };

    authenticateWithAPI();
  }, [searchParams, router]);

  return <div className="flex items-center justify-center min-h-screen">
    <p>Completing Google sign-in...</p>
  </div>;
}