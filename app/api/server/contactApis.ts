import { apiServer } from ".";

export interface PublicContactInfo {
  id?: string;
  email: string;
  phone: string;
  location: string;
  updatedAt?: string;
}

export const getPublicContactInfo = async (): Promise<PublicContactInfo | null> => {
  try {
    const response = await apiServer.get("/customer/contact-info", {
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
  } catch (error) {
    console.warn("Could not pre-fetch contact info on server:", error);
    return null;
  }
};
