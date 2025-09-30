"use server";
import { appLogger } from "@/lib/logger";

// Constants
const API_BASE = process.env.NEXT_PUBLIC_API_USER_URL || "https://api.linkorgvoip.com/v2/users";

const defaultFetchOpts = {
  credentials: "include" as const,
  headers: {
    "Content-Type": "application/json",
  },
};

// Types
interface User {
  _id: string;
  email: string;
  fullName: string;
  accessLevel: string;
  tenantCode: string;
  isSubscribed: boolean;
  phone?: string;
  profilePicture?: string;
  createdAt?: string;
  lastLogin?: string;
  // Add other user fields
}

// interface Profile {
//   id: string;
//   // Add profile fields
// }

// interface Address {
//   id: string;
//   // Add address fields
// }

interface SessionData {
  valid: boolean;
  user?: User;
}

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

// Utility function for API calls
async function fetchAPI<T>(url: string, options: RequestInit): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        error: errorData?.error || `Request failed with status ${response.status}`
      };
    }

    const data = await response.json();
    return { data };
  } catch (error) {
    appLogger.error(`API request failed to ${url}:`, error);
    return {
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
}

// Session Validation
export async function validateSession(): Promise<SessionData> {
  const { data, error } = await fetchAPI<{ user: User }>(
    `${API_BASE}/validate-session`,
    { credentials: "include" }
  );

  if (error || !data) {
    appLogger.error("Session validation failed:", error);
    return { valid: false };
  }

  return {
    valid: true,
    user: data.user
  };
}

// ~ =============================================>
// ~ ======= Get User Profile -->
// ~ =============================================>
export const getUserProfile = async (id: string) => {
  try {
    const response = await fetch(`http://102.208.115.194:4000//api/v1/users/user/${id}`, {
      method: "GET",
      ...defaultFetchOpts,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Failed to fetch profile");
    }

    return await response.json();
  } catch (error) {
    appLogger.error("Failed to get user profile:", error);
    throw error;
  }
};

// ~ =============================================>
// ~ ======= Update User Profile -->
// ~ =============================================>
export const updateUserProfile = async (userId: string, data: any) => {
  try {
    const response = await fetch(`${API_BASE}/profile/${userId}`, {
      method: "PATCH",
      ...defaultFetchOpts,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Failed to update profile");
    }

    return await response.json();
  } catch (error) {
    appLogger.error("Failed to update profile:", error);
    throw error;
  }
};

// ~ =============================================>
// ~ ======= Create User Profile -->
// ~ =============================================>
export const createUserProfile = async (data: any) => {
  try {
    const response = await fetch(`http://102.208.115.194:4000/users/${data}`, {
      method: "POST",
      ...defaultFetchOpts,
      body: JSON.stringify(data),
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Failed to create profile");
    }

    return await response.json();
  } catch (error) {
    appLogger.error("Failed to create profile:", error);
    throw error;
  }
};

// ~ =============================================>
// ~ ======= Address Actions -->
// ~ =============================================>
export const getAddresses = async (userId: string) => {
  try {
    const response = await fetch(`${API_BASE}/addresses/${userId}`, {
      method: "GET",
      ...defaultFetchOpts,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Failed to fetch addresses");
    }

    return await response.json();
  } catch (error) {
    appLogger.error("Failed to get addresses:", error);
    throw error;
  }
};

export const createAddress = async (data: any) => {
  try {
    const response = await fetch(`${API_BASE}/addresses`, {
      method: "POST",
      ...defaultFetchOpts,
      credentials: "include",
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Failed to create address");
    }

    return await response.json();
  } catch (error) {
    appLogger.error("Failed to create address:", error);
    throw error;
  }
};

export const updateAddress = async (addressId: string, data: any) => {
  try {
    const response = await fetch(`${API_BASE}/addresses/${addressId}`, {
      method: "PATCH",
      ...defaultFetchOpts,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Failed to update address");
    }

    return await response.json();
  } catch (error) {
    appLogger.error("Failed to update address:", error);
    throw error;
  }
};

export const deleteAddress = async (addressId: string) => {
  try {
    const response = await fetch(`${API_BASE}/addresses/${addressId}`, {
      method: "DELETE",
      ...defaultFetchOpts,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Failed to delete address");
    }

    return await response.json();
  } catch (error) {
    appLogger.error("Failed to delete address:", error);
    throw error;
  }
};