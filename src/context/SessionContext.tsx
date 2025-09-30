"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { validateSession } from "@/components/dialogs/loginUser";
import { SessionData, User } from "@/types/session";

interface SessionContextType {
  session: SessionData | null;
  loading: boolean;
  user: User | null;
  setUser: (user: User | null) => void;
  token: string | null;
  setToken: (token: string | null) => void;
  refetchSession: () => Promise<SessionData>; 
}

const SessionContext = createContext<SessionContextType>({
  session: null,
  loading: true,
  user: null,
  setUser: () => {},
  token: null,
  setToken: () => {},
  refetchSession: async () => ({ valid: false, user: null }), 
});

export const SessionProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<SessionData>({ valid: false, user: null });
  const [token, setTokenState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refetchSession = async () => {
    try {
      const data = await validateSession();
      setSession(data);
      return data; 
    } catch (error) {
      console.error("Failed to refetch session:", error);
      return { valid: false, user: null };
    }
  };

  useEffect(() => {
    const initializeSession = async () => {
      try {
        const localToken = localStorage.getItem("token");
        const localUser = localStorage.getItem("user");

        if (localToken) setTokenState(localToken);
        if (localUser) {
          try {
            const parsedUser = JSON.parse(localUser);
            setSession({ valid: false, user: parsedUser }); 
          } catch (e) {
            console.error("Failed to parse local user", e);
            localStorage.removeItem("user");
          }
        }

        await refetchSession();
      } catch (error) {
        console.error("Session initialization failed:", error);
      } finally {
        setLoading(false);
      }
    };

    initializeSession();

    const interval = setInterval(refetchSession, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const setUser = (user: User | null) => {
    if (user) {
      const userToStore = {
        ...user,
        id: undefined 
      };
      localStorage.setItem("user", JSON.stringify(userToStore));
      setSession({ valid: true, user });
    } else {
      localStorage.removeItem("user");
      setSession({ valid: false, user: null });
    }
  };

  const setToken = (newToken: string | null) => {
    if (newToken) {
      localStorage.setItem("token", newToken);
    } else {
      localStorage.removeItem("token");
    }
    setTokenState(newToken);
  };

  return (
    <SessionContext.Provider value={{
      session,
      loading,
      user: session.user,
      token,
      setUser,
      setToken,
      refetchSession,
    }}>
      {children}
    </SessionContext.Provider>
  );
};
export const useSession = () => useContext(SessionContext);