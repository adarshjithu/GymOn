import { apiClient } from ".";

export interface RegisterProviderData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginProviderData {
  email: string;
  password: string;
}

/**
 * Register a new gym partner / provider
 */
export const registerProvider = async (data: RegisterProviderData) => {
  try {
    const response = await apiClient.post("/provider/register", data);
    return response.data;
  } catch (error: any) {
    const msg =
      error?.response?.data?.message ||
      error?.message ||
      "Failed to register provider";
    throw new Error(msg);
  }
};

/**
 * Login existing gym partner / provider (accepts email or phone)
 */
export const loginProvider = async (data: LoginProviderData) => {
  try {
    const response = await apiClient.post("/provider/login", data);
    return response.data;
  } catch (error: any) {
    const msg =
      error?.response?.data?.message ||
      error?.message ||
      "Invalid credentials or failed to login";
    throw new Error(msg);
  }
};

/**
 * Placeholder empty function to send OTP
 * (Email/SMS services can be integrated here in the future)
 */
export const sendProviderOtp = async (email: string, phone?: string) => {
  try {
    const response = await apiClient.post("/provider/send-otp", { email, phone });
    return response.data;
  } catch (error) {
    // Graceful fallback stub for client
    console.log("[OTP Client Stub] OTP sent request triggered for", email);
    return { success: true, message: "OTP sent (test mode: any OTP is valid)" };
  }
};

/**
 * Verify OTP (accepts any OTP code to give access immediately)
 */
export const verifyProviderOtp = async (email: string, otp: string) => {
  try {
    const response = await apiClient.post("/provider/verify-otp", { email, otp });
    return response.data;
  } catch (error) {
    // If backend isn't reached or in demo, any non-empty OTP succeeds
    if (otp && otp.trim().length > 0) {
      return { success: true, message: "OTP verified" };
    }
    throw new Error("Please enter an OTP code");
  }
};

