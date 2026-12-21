import React from "react";
import type { Metadata } from "next";
import { Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About GymOn | Access Every Gym",
  description:
    "Our mission is to make fitness simple and flexible for everyone, through day-pass entry at local gyms.",
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            About <span className="text-[#00b4d8]">GymOn</span>
          </h1>
          <p className="text-sm font-extrabold uppercase tracking-widest text-[#00b4d8]">
            Access Every Gym
          </p>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Our mission is to make fitness simple and flexible for everyone, through day-pass entry
            at local gyms.
          </p>
        </div>

        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-2xl font-black text-slate-900">Our Vision</h2>
          <p className="text-slate-600 text-base leading-relaxed">
            GymOn connects people with local gyms. Whether you are travelling, staying somewhere for
            a short time, or want to try a gym before joining a membership, GymOn helps you find a
            nearby gym and request a day pass. You train when it suits you and pay only for the days
            you go. Every gym is independent and confirms your visit and the final price directly
            with you.
          </p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#e0f7fc] flex items-center justify-center flex-shrink-0">
            <Target className="w-6 h-6 text-[#00b4d8]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">Freedom &amp; Flexibility</h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              No long-term plans. Pay the gym directly, only for the days you train.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
