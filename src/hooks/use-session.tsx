// hooks/useSession.ts
"use client";

import { useEffect, useState } from "react";
import { validateSession } from "@/components/dialogs/loginUser";

export const useSession = () => {
  const [session, setSession] = useState<{
    valid: boolean;
    user: any | null;
  }>({ valid: false, user: null });

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const result = await validateSession();
        setSession(result);
      } catch (err) {
        console.error("Failed to validate session", err);
      }
    };

    fetchSession();
  }, []);

  return session;
};
