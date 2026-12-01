import { apiClient } from ".";
import type { PublicFaq } from "@/app/api/server/faqApis";

export const getPublicFaqs = async (): Promise<PublicFaq[]> => {
  const response = await apiClient.get("customer/faqs", {
    headers: {
      "Cache-Control": "no-cache",
    },
  });

  const rawList = Array.isArray(response?.data?.data)
    ? response.data.data
    : Array.isArray(response?.data)
    ? response.data
    : [];

  return rawList
    .filter((faq: any) => faq && faq.isActive !== false && faq.question && faq.answer)
    .map((faq: any) => ({
      _id: faq._id ? String(faq._id) : faq.id ? String(faq.id) : undefined,
      id: faq.id ? String(faq.id) : faq._id ? String(faq._id) : undefined,
      question: String(faq.question),
      answer: String(faq.answer),
      isActive: faq.isActive !== false,
      createdAt: faq.createdAt ? String(faq.createdAt) : undefined,
      updatedAt: faq.updatedAt ? String(faq.updatedAt) : undefined,
    }));
};
