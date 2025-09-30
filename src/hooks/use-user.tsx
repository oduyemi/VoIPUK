"use client";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useSession } from "@/context/SessionContext";
import { signOut as signOutAction } from "@/components/dialogs/loginUser";

const useUser = () => {
  const { 
    user, 
    setUser, 
    token, 
    setToken, 
    refetchSession,
    loading: sessionLoading 
  } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();


const signOut = async () => {
  try {
    await signOutAction(); 
    
    // Client-side cleanup
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    
    setUser(null);
    setToken(null);
    queryClient.clear();
    router.push("/");
    
    window.location.reload();
    
  } catch (error) {
    toast.error("Error signing out");
    console.error("Sign out error:", error);
    
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    setUser(null);
    setToken(null);
    router.push("/");
  }
};

  return {
    user,
    token,
    isLoading: sessionLoading,
    signOut,
    refetchUser: refetchSession,
  };
};

export default useUser;