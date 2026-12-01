import React from "react";
import { HelpCircle } from "lucide-react";
import { getPublicFaqs } from "@/app/api/server/faqApis";
import FaqAccordion from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

export default async function FAQPage() {
  const faqs = await getPublicFaqs();

  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] mx-auto flex items-center justify-center">
            <HelpCircle className="w-7 h-7" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Frequently Asked <span className="text-[#00b4d8]">Questions</span>
          </h1>
          <p className="text-slate-600 text-base">
            Everything you need to know about GYM ON day passes, gym schedules, and partner gyms.
          </p>
        </div>

        <FaqAccordion faqs={faqs} />
      </div>
    </div>
  );
}
