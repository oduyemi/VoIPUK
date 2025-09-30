"use server";
import { redirect } from "next/navigation";
import { appLogger } from "@/lib/logger";
import axios from "axios";


interface SessionData {
  valid: boolean;
  user?: any;
}

interface SessionResponse {
  user: {
    _id: string;
    email: string;
    fullName: string;
    accessLevel: string;
    tenantCode: string;
    isSubscribed: boolean
  };
}



// Constants
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.linkorgvoip.com/v2/auth";
const API_USER_BASE = process.env.NEXT_PUBLIC_API_USER_URL || "https://api.linkorgvoip.com/v2/users";

// const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1/auth";
// const API_USER_BASE = process.env.NEXT_PUBLIC_API_USER_URL || "http://localhost:4000/api/v1/users";

const defaultFetchOpts = {
  credentials: "include" as const,
  headers: {
    "Content-Type": "application/json",
  },
};

// Types
interface UserProfile {
  _id: string;
  email: string;
  fullName: string;
  accessLevel: string;
  tenantCode: string;
  isSubscribed: boolean
}

interface Address {
  _id: string;
  // Add address fields
}

// Utility function for API calls
async function fetchAPI<T>(url: string, options: RequestInit): Promise<T> {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData?.error || "Request failed");
    }

    return await response.json();
  } catch (error) {
    appLogger.error(`API request failed to ${url}:`, error);
    throw error;
  }
}

// ========== Authentication Actions ==========
export const initiateGoogleAuth = async () => {
  try {
    redirect(`${API_BASE}/google`);
  } catch (error) {
    appLogger.error("Google auth initiation failed:", error);
    throw new Error("Failed to initiate Google authentication");
  }
};

export const handleGoogleCallback = async (code: string) => {
  return fetchAPI(`${API_BASE}/google/callback`, {
    method: "POST",
    ...defaultFetchOpts,
    credentials: "include",
    body: JSON.stringify({ code }),
  });
};

export const updateUserCredentials = async (email: string, password: string) => {
  return fetchAPI(`${API_BASE}/update-credentials`, {
    method: "POST",
    ...defaultFetchOpts,
    body: JSON.stringify({ email, password }),
    credentials: "include",
  });
};


export const registerUser = async (formData: FormData) => {
  const rawData = {
    email: formData.get('email'),
    fullName: formData.get('fullName'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  };

  try {
    const response = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(rawData),
      credentials: 'include',
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Registration failed');
    }

    return { 
      success: true, 
      user: data.user,
      redirectTo: '/dashboard' 
    };
  } catch (error) {
    console.error('Registration error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Registration failed' 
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
  const res = await axios.post(`${API_BASE}/login`, { email, password });
  const { token, user } = res.data;

  const normalizedUser = {
    ...user,
    _id: user.id,
  };

  return { user: normalizedUser, token }; 
};


export async function signOut() {
  try {
    await fetchAPI(`${API_BASE}/logout`, {
      method: "POST",
      credentials: "include",
    });
    redirect("/");
  } catch (error) {
    appLogger.error("Logout failed:", error);
    throw new Error("Logout failed");
  }
}


export const getUserProfile = async (id: string): Promise<UserProfile> => {
  return fetchAPI(`${API_USER_BASE}/${id}`, {
    method: "GET",
    ...defaultFetchOpts,
    credentials: "include",
  });
};

export const updateUserProfile = async (id: string, data: Partial<UserProfile>) => {
  return fetchAPI(`${API_USER_BASE}/${id}`, {
    method: "PATCH",
    ...defaultFetchOpts,
    body: JSON.stringify(data),
  });
};

export const createUserProfile = async (data: Omit<UserProfile, 'id'>) => {
  return fetchAPI(`${API_USER_BASE}`, {
    method: "POST",
    ...defaultFetchOpts,
    credentials: "include",
    body: JSON.stringify(data),
  });
};

// ========== Address Actions ==========
export const getAddresses = async (userId: string): Promise<Address[]> => {
  return fetchAPI(`${API_USER_BASE}/addresses/${userId}`, {
    method: "GET",
    ...defaultFetchOpts,
    credentials: "include",
  });
};

// export const createAddress = async (data: Omit<Address, 'id'>) => {
//   return fetchAPI(`${API_USER_BASE}/addresses`, {
//     method: "POST",
//     ...defaultFetchOpts,
//     credentials: "include",
//     body: JSON.stringify(data),
//   });
// };

export const updateAddress = async (addressId: string, data: Partial<Address>) => {
  return fetchAPI(`${API_USER_BASE}/addresses/${addressId}`, {
    method: "PATCH",
    ...defaultFetchOpts,
    body: JSON.stringify(data),
  });
};

export const deleteAddress = async (addressId: string) => {
  return fetchAPI(`${API_USER_BASE}/addresses/${addressId}`, {
    method: "DELETE",
    ...defaultFetchOpts,
  });
};