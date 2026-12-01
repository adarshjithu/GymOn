"use client";

import React from "react";
import Link from "next/link";
import { Store, ArrowLeft } from "lucide-react";
import ProviderAuthCard from "@/components/ProviderAuthCard";

export default function ProviderRegisterPage() {
  return (
    <div className="bg-[#070a13] min-h-screen py-16 text-white flex flex-col justify-center items-center px-4">
      <div className="max-w-xl w-full space-y-6">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between">
          <Link
            href="/provider/login"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Provider Login</span>
          </Link>

          <div className="inline-flex items-center gap-1.5 bg-[#00b4d8]/15 border border-[#00b4d8]/30 text-[#00b4d8] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Store className="w-3.5 h-3.5" />
            <span>Gym Partner Portal</span>
          </div>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Register as Partner
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-sm mx-auto">
            Create your gym partner account to list your fitness club on GYM ON.
          </p>
        </div>

        {/* Embedded Provider Auth Card */}
        <ProviderAuthCard initialMode="register" />

        <div className="text-center text-xs text-slate-500 pt-2">
          <span>Already have a partner account? </span>
          <Link href="/provider/login" className="text-[#00b4d8] font-bold hover:underline">
            Partner Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

