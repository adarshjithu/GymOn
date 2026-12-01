import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | GYM ON",
  description:
    "Learn how GYM ON collects, uses, and protects your personal information when you discover gyms, book day passes, or partner with us.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] mx-auto flex items-center justify-center">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Privacy <span className="text-[#00b4d8]">Policy</span>
          </h1>
          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            Your privacy matters to us. This Privacy Policy explains how GYM ON collects, uses, and safeguards your information.
          </p>
          <p className="text-xs font-semibold text-slate-400">
            Last Updated: December 2026
          </p>
        </div>

        {/* Policy Content */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-8 text-slate-600 text-sm sm:text-base leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">1. Information We Collect</h2>
            <p>
              When you use GYM ON to search for gyms, submit a day-pass entry request, contact support, or register as a gym partner, we may collect:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>
                <strong className="text-slate-800">Personal &amp; Contact Information:</strong> Your name, email address, and mobile/WhatsApp number when you submit a visit request, contact form, or partner registration.
              </li>
              <li>
                <strong className="text-slate-800">Location Data:</strong> Approximate or GPS location (only when permitted by your browser) to display nearby verified gyms and calculate distances.
              </li>
              <li>
                <strong className="text-slate-800">Partner Account Information:</strong> Business contact details, gym profiles, pricing, operating hours, and facility photos submitted by gym owners.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">2. How We Use Your Information</h2>
            <p>We use the collected information solely to provide and improve GYM ON services, including:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>Connecting you with partner gyms and forwarding your day-pass or visit requests.</li>
              <li>Showing accurate nearby gym listings, pricing, and availability.</li>
              <li>Responding to your enquiries, support messages, and feedback.</li>
              <li>Verifying and managing partner gym accounts and maintaining platform security.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">3. Sharing of Information</h2>
            <p>
              We do not sell or rent your personal information to third parties. When you submit a day-pass enquiry or entry request for a specific gym, your provided name, preferred visit date, and contact number are shared with that partner gym solely to coordinate your workout visit.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">4. Data Security &amp; Retention</h2>
            <p>
              We implement industry-standard security measures to protect your data against unauthorized access, alteration, or disclosure. Passwords for partner accounts are securely hashed, and we retain contact and booking records only as long as necessary to deliver our services or comply with legal obligations.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">5. Cookies &amp; Browser Storage</h2>
            <p>
              GYM ON uses essential session cookies and browser storage to maintain authenticated partner sessions and enhance browsing performance. You can control cookie preferences through your browser settings at any time.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">6. Your Rights &amp; Choices</h2>
            <p>
              You may request access to, correction of, or deletion of your personal information held by GYM ON. You may also disable location permissions in your browser at any time and continue searching gyms manually by city or area.
            </p>
          </section>

          <section className="space-y-2.5 pt-2 border-t border-slate-100">
            <h2 className="text-xl font-black text-slate-900">7. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or how your data is handled, please reach out to our team through our{" "}
              <Link href="/contact" className="text-[#00b4d8] font-bold hover:underline">
                Contact Page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
