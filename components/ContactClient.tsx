"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { PublicContactInfo } from "@/app/api/server/contactApis";
import { getPublicContactInfo, submitContactMessage } from "@/app/api/client/contactApi";

interface ContactClientProps {
  initialContactInfo: PublicContactInfo | null;
}

export default function ContactClient({ initialContactInfo }: ContactClientProps) {
  const [contactInfo, setContactInfo] = useState<PublicContactInfo | null>(initialContactInfo);
  const [loadingInfo, setLoadingInfo] = useState<boolean>(!initialContactInfo);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const fetchInfo = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoadingInfo(true);
      const data = await getPublicContactInfo();
      if (data) {
        setContactInfo(data);
      }
    } catch {
      // Keep existing state if silent sync fails
    } finally {
      if (!silent) setLoadingInfo(false);
    }
  }, []);

  useEffect(() => {
    fetchInfo(Boolean(initialContactInfo));
  }, [fetchInfo, initialContactInfo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(null);
    setSubmitError(null);

    if (!name.trim()) {
      setSubmitError("Please enter your name.");
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setSubmitError("Please enter a valid email address.");
      return;
    }
    if (!message.trim()) {
      setSubmitError("Please enter your message.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setSubmitSuccess(
        res?.message || "Thank you for contacting GYM ON! Our support team will get back to you soon."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch (err: any) {
      setSubmitError(err?.message || "Unable to send your message right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Contact <span className="text-[#00b4d8]">GYM ON</span>
          </h1>
          <p className="text-slate-600 text-base">
            Have a question or need assistance? Reach out to our support team.
          </p>
        </div>

        {/* Dynamic Contact Info Cards */}
        {loadingInfo ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-28"
              />
            ))}
          </div>
        ) : contactInfo ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-2">
              <Mail className="w-6 h-6 text-[#00b4d8] mx-auto" />
              <h4 className="font-bold text-slate-900">Email Us</h4>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-xs text-slate-500 hover:text-[#00b4d8] transition-colors block break-all"
              >
                {contactInfo.email}
              </a>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-2">
              <Phone className="w-6 h-6 text-[#00b4d8] mx-auto" />
              <h4 className="font-bold text-slate-900">Call Us</h4>
              <a
                href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
                className="text-xs text-slate-500 hover:text-[#00b4d8] transition-colors block"
              >
                {contactInfo.phone}
              </a>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-2">
              <MapPin className="w-6 h-6 text-[#00b4d8] mx-auto" />
              <h4 className="font-bold text-slate-900">Location</h4>
              <p className="text-xs text-slate-500">{contactInfo.location}</p>
            </div>
          </div>
        ) : null}

        {/* Dynamic Send Message Form */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg max-w-xl mx-auto space-y-5">
          <h2 className="text-2xl font-black text-slate-900 text-center">Send Message</h2>

          {submitSuccess && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{submitSuccess}</span>
            </div>
          )}

          {submitError && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] text-sm"
              />
            </div>
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] text-sm"
              />
            </div>
            <div>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your Message..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#00b4d8] hover:bg-[#0096b4] disabled:opacity-70 text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-[#00b4d8]/25 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
