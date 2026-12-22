"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Target, MapPin, CalendarDays, Wallet, UserX } from "lucide-react";

export default function Hero({ onSearch }: { onSearch?: (query: string) => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [hasUserTyped, setHasUserTyped] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [location, setLocation] = useState("Kochi, Kerala");
  const router = useRouter();

  // Debounce search input typing to automatically trigger search only after user types
  useEffect(() => {
    if (!hasUserTyped) return;

    const timer = setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent("gymon:search-changed", {
          detail: { query: searchQuery.trim() },
        })
      );
    }, 350);

    return () => clearTimeout(timer);
  }, [searchQuery, hasUserTyped]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
    const q = searchQuery || "Kakkanad, Kochi";
    router.push(`/gyms?q=${encodeURIComponent(q)}`);
  };


  const handleGetCurrentLocation = () => {
    if (typeof window !== "undefined" && "geolocation" in navigator) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation("Current Location");
          setIsLocating(false);

          // Dispatch custom event so FeaturedGyms (and other listeners) instantly update
          window.dispatchEvent(
            new CustomEvent("gymon:location-changed", {
              detail: { latitude, longitude },
            })
          );
        },
        (error) => {
          console.warn("Geolocation position denied or unavailable:", error);
          setIsLocating(false);
          setLocation("Kochi, Kerala");
        },
        { timeout: 8000 }
      );
    }
  };


  return (
    <section className="relative bg-[#090d16] pt-14 sm:pt-20 pb-8 sm:pb-10 overflow-hidden min-h-[540px] md:min-h-[620px] lg:min-h-[700px] xl:min-h-[760px] flex flex-col justify-between">
      {/* Responsive Background Gym Banner Images */}
      <picture className="absolute inset-0 pointer-events-none">
        <source media="(min-width: 768px)" srcSet="/banner_desktop.png" />
        <img
          src="/banner_mobile.png"
          alt="GYM ON Banner"
          className="w-full h-full object-cover object-[center_20%] md:object-top opacity-100"
        />
      </picture>

      {/* Subtle Gradient Overlay for Text Contrast on the Left */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090d16]/75 via-[#090d16]/25 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00b4d8]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content */}
          <div className="lg:col-span-8 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.12] drop-shadow-md">
              Find the Perfect <br />
              <span className="text-white">Gym Near You</span>
            </h1>

            <p className="text-slate-200 text-base sm:text-lg max-w-xl font-normal leading-relaxed drop-shadow-sm">
              Search nearby gyms, compare day-pass prices, and request entry in minutes.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="pt-2">
              <div className="bg-white p-2 pl-4 rounded-xl shadow-2xl flex flex-col sm:flex-row items-center gap-2 max-w-xl border border-slate-100">
                <div className="flex items-center gap-3 w-full">
                  <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setHasUserTyped(true);
                    }}
                    placeholder="Search by area, landmark or gym name"
                    className="w-full text-slate-800 placeholder:text-slate-400 text-sm font-normal bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#00b4d8] hover:bg-[#0096b4] active:scale-[0.98] text-white font-extrabold px-6 py-3 rounded-lg transition-all uppercase tracking-wider text-xs whitespace-nowrap shadow-md shadow-[#00b4d8]/20"
                >
                  FIND GYMS
                </button>
              </div>
            </form>

            {/* Location Pill Bar */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold pt-1">
              <button
                type="button"
                onClick={handleGetCurrentLocation}
                className="flex items-center gap-1.5 text-[#00b4d8] hover:text-[#38bdf8] transition-colors cursor-pointer group drop-shadow-sm"
              >
                <Target className={`w-4 h-4 text-[#00b4d8] group-hover:scale-110 transition-transform ${isLocating ? 'animate-spin' : ''}`} />
                <span className="underline underline-offset-2">Use My Current Location</span>
              </button>

              <div className="flex items-center gap-1 bg-[#131b2a]/90 backdrop-blur-md border border-slate-800/80 text-slate-300 text-xs px-3 py-1 rounded-full shadow-md">
                <MapPin className="w-3.5 h-3.5 text-[#00b4d8]" />
                <span>Near: <strong className="text-white font-semibold">{location}</strong></span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Glassmorphism Feature Bar */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mt-10 md:mt-14">
        <div className="bg-[#09121e]/60 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl px-4 py-4 sm:px-6 sm:py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-5 gap-x-3 md:gap-0 md:divide-x md:divide-white/25 items-center">
            {/* Day Pass Access */}
            <div className="flex flex-col items-center justify-center text-center px-3 gap-2">
              <CalendarDays className="w-6 h-6 text-[#00d2ff]" strokeWidth={2} />
              <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                Day Pass
                <br />
                Access
              </span>
            </div>

            {/* No Monthly Membership */}
            <div className="flex flex-col items-center justify-center text-center px-3 gap-2">
              <svg
                className="w-6 h-6 text-[#00d2ff]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9.5" cy="7.5" r="3" />
                <path d="M4 18.5c0-3 2.5-5 5.5-5 1.1 0 2.1.3 2.9.8" />
                <path d="m15.5 14.5 4 4" />
                <path d="m19.5 14.5-4 4" />
              </svg>
              <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                No Monthly
                <br />
                Membership
              </span>
            </div>

            {/* Pay at the Gym */}
            <div className="flex flex-col items-center justify-center text-center px-3 gap-2">
              <Wallet className="w-6 h-6 text-[#00d2ff]" strokeWidth={2} />
              <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                Pay at
                <br />
                the Gym
              </span>
            </div>

            {/* Gyms Near You */}
            <div className="flex flex-col items-center justify-center text-center px-3 gap-2">
              <MapPin className="w-6 h-6 text-[#00d2ff]" strokeWidth={2} />
              <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                Gyms
                <br />
                Near You
              </span>
            </div>

            {/* No User Login */}
            <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center text-center px-3 gap-2">
              <UserX className="w-6 h-6 text-[#00d2ff]" strokeWidth={2} />
              <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                No User
                <br />
                Login
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
