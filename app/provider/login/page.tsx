"use client";

import React from "react";
import ProviderAuthCard from "@/components/ProviderAuthCard";

export default function ProviderLoginPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Partner Portal <span className="text-[#00b4d8]">Sign In</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Enter your partner credentials to manage your gym listing and day pass entries.
          </p>
        </div>

        <ProviderAuthCard initialMode="login" hideLoginHeading />
      </div>
    </div>
  );
}
