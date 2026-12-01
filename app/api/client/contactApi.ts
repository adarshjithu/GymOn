import { apiClient } from ".";
import type { PublicContactInfo } from "@/app/api/server/contactApis";

export interface SubmitContactPayload {
  name: string;
  email: string;
  message: string;
}

export const getPublicContactInfo = async (): Promise<PublicContactInfo | null> => {
  const response = await apiClient.get("customer/contact-info", {
    headers: {
      "Cache-Control": "no-cache",
    },
  });
  const data = response?.data?.data;
  if (!data) return null;

  return {
    id: data.id ? String(data.id) : undefined,
    email: String(data.email || ""),
    phone: String(data.phone || ""),
    location: String(data.location || ""),
    updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
  };
};

export const submitContactMessage = async (payload: SubmitContactPayload) => {
  try {
    const response = await apiClient.post("customer/contacts", payload);
    return response.data;
  } catch (error: any) {
    const msg =
      error?.response?.data?.message ||
      error?.message ||
      "Failed to send your message. Please try again.";
    throw new Error(msg);
  }
};
