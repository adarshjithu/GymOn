"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronDown, Search, HelpCircle, RefreshCw } from "lucide-react";
import type { PublicFaq } from "@/app/api/server/faqApis";
import { getPublicFaqs } from "@/app/api/client/faqApi";

interface FaqAccordionProps {
  faqs: PublicFaq[];
}

export default function FaqAccordion({ faqs: initialFaqs }: FaqAccordionProps) {
  const [faqs, setFaqs] = useState<PublicFaq[]>(initialFaqs || []);
  const [loading, setLoading] = useState<boolean>(!initialFaqs || initialFaqs.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(
    initialFaqs && initialFaqs.length > 0 ? 0 : null
  );
  const [searchQuery, setSearchQuery] = useState("");

  const fetchFaqs = useCallback(async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
      }
      setError(null);
      const data = await getPublicFaqs();
      setFaqs(data);
      if (data.length > 0) {
        setOpenIndex((prev) => (prev === null ? 0 : prev));
      }
    } catch (err) {
      if (!silent) {
        setError("Unable to load FAQs from the server right now.");
      }
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const hasInitial = Boolean(initialFaqs && initialFaqs.length > 0);
    fetchFaqs(hasInitial);
  }, [fetchFaqs, initialFaqs]);

  const filteredFaqs = faqs.filter((faq) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-12 bg-white border border-slate-200 rounded-2xl animate-pulse" />
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 animate-pulse"
          >
            <div className="h-5 bg-slate-200 rounded w-3/4" />
            <div className="h-4 bg-slate-100 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (error && faqs.length === 0) {
    return (
      <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 mx-auto flex items-center justify-center">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-extrabold text-slate-900">Could not load FAQs</h3>
        <p className="text-slate-500 text-sm max-w-md mx-auto">{error}</p>
        <button
          type="button"
          onClick={() => fetchFaqs(false)}
          className="inline-flex items-center gap-2 bg-[#00b4d8] hover:bg-[#0096b4] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  if (faqs.length === 0) {
    return (
      <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-extrabold text-slate-900">No FAQs available yet</h3>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          Check back soon or reach out to our support team if you have any questions about GYM ON.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setOpenIndex(0);
          }}
          placeholder="Search questions about day passes, gym timings, bookings..."
          className="w-full bg-white border border-slate-200 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:border-[#00b4d8] focus:ring-2 focus:ring-[#00b4d8]/20 transition-all"
        />
      </div>

      {/* Accordion Items */}
      {filteredFaqs.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center text-sm text-slate-500">
          No FAQs matched &ldquo;{searchQuery}&rdquo;. Try a different keyword.
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.id || faq._id || idx}
                className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? "border-[#00b4d8]/50 shadow-md shadow-[#00b4d8]/5"
                    : "border-slate-200 shadow-sm hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#00b4d8] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 border-t border-slate-100">
                    <p className="text-slate-600 text-sm leading-relaxed pt-3.5 whitespace-pre-line">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
