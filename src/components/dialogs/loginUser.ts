import axios from "axios";
import { SessionData } from "@/types/session";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.linkorgvoip.com/v2/auth"
// const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1/auth";


export const registerUser = async (formData: FormData) => {
  const rawData = {
    email: formData.get("email"),
    fullName: formData.get("fullName"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    phone: formData.get("phone") || undefined, 
  };

  try {
    const res = await axios.post(`${API_BASE}/register`, rawData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return {
      success: true,
      user: res.data.user,
    };
  } catch (error: any) {
    console.error('Axios registration error:', error);

    return {
      success: false,
      error: error.response?.data?.error || error.message || 'Registration failed',
    };
  }
};


export const loginUser = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  try {
    const res = await axios.post(`${API_BASE}/login`, { email, password });

    const user = res.data.user;
    const token = user.token;

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

      } catch (err) {
        console.error("localStorage error:", err);
      }
    } else {
      console.warn("❌ Not running in client");
    }

    return { user, token };
  } catch (err) {
    console.error("Login failed:", err);
    throw err;
  }
};


export const signOut = async () => {
  try {

    await axios.post(`${process.env.NEXT_PUBLIC_API_BASE}/logout`, {}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    
    return true;
  } catch (error) {
    console.error("Logout API error:", error);
    return true;
  }
  return true;
};


export const validateSession = async (): Promise<SessionData> => {
  try {
    if (typeof window === "undefined") return { valid: false, user: null };

    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    if (!token || !userString) return { valid: false, user: null };

    const user = JSON.parse(userString);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/validate-session`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });
    

    if (!res.ok) {
      if (res.status === 401) {
        return { valid: false, user: null };
      }
      throw new Error(`Request failed with status: ${res.status}`);
    }

    const data = await res.json();

    return {
      valid: true,
      user: data.user,
    };
  } catch (error) {
    console.error("🚨 validateSession failed:", error);
    throw error;
  }
};

