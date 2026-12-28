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
    <section className="relative bg-[#090d16] pt-24 sm:pt-24 md:pt-20 pb-6 sm:pb-8 md:pb-10 overflow-hidden min-h-[100svh] md:min-h-[620px] lg:min-h-[700px] xl:min-h-[760px] flex flex-col justify-between">
      {/* Responsive Background Gym Banner Images */}
      <picture className="absolute inset-0 pointer-events-none">
        <source media="(min-width: 768px)" srcSet="/banner_desktop.png" />
        <img
          src="/banner_mobile.png"
          alt="GYM ON Banner"
          className="w-full h-full object-cover object-[center_top] opacity-100"
        />
      </picture>

      {/* Subtle Gradient Overlays for Text Contrast */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040a14]/70 via-[#040a14]/25 to-transparent pointer-events-none md:hidden" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040a14]/55 via-[#040a14]/15 to-transparent md:from-[#090d16]/75 md:via-[#090d16]/25 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#040a14]/70 via-[#040a14]/25 to-transparent pointer-events-none md:hidden" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00b4d8]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto pt-10 sm:pt-12 md:pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content */}
          <div className="lg:col-span-8 space-y-3.5 sm:space-y-5 md:space-y-6">
            <div className="relative inline-block">
              <div
                aria-hidden="true"
                className="md:hidden absolute -inset-x-3 -inset-y-2 rounded-2xl bg-[#040a14]/45 blur-lg pointer-events-none"
              />
              <h1 className="relative text-[2.2rem] min-[390px]:text-[2.4rem] sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08] md:leading-[1.12] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                Find the Perfect <br />
                <span className="text-white">Gym Near You</span>
              </h1>
            </div>

            <p className="text-white/95 md:text-slate-200 text-[13.5px] min-[390px]:text-[14.5px] sm:text-lg max-w-[330px] sm:max-w-xl font-medium md:font-normal leading-[1.4] md:leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
              Search nearby gyms, compare day-pass prices, and request entry in minutes.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="pt-2.5 sm:pt-2">
              <div className="bg-white p-2 sm:pl-4 rounded-2xl sm:rounded-xl shadow-[0_14px_38px_rgba(0,0,0,0.45)] flex flex-col sm:flex-row items-center gap-2 max-w-xl border border-white/60 sm:border-slate-100">
                <div className="flex items-center gap-2.5 sm:gap-3 w-full px-2 sm:px-0 py-1.5 sm:py-0">
                  <Search className="w-5 h-5 sm:w-4 sm:h-4 text-slate-400 flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setHasUserTyped(true);
                    }}
                    placeholder="Search by area, landmark or gym name"
                    className="w-full text-slate-800 placeholder:text-slate-400 text-[14px] sm:text-sm font-normal bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#14d9ff] hover:bg-[#00c4eb] md:bg-[#00b4d8] md:hover:bg-[#0096b4] active:scale-[0.98] text-[#050b14] md:text-white font-extrabold px-6 py-3 rounded-xl sm:rounded-lg transition-all uppercase tracking-wide sm:tracking-wider text-[14.5px] sm:text-xs whitespace-nowrap shadow-md shadow-[#00b4d8]/25 cursor-pointer"
                >
                  FIND GYMS
                </button>
              </div>
            </form>

            {/* Location Pill Bar */}
            <div className="flex flex-nowrap sm:flex-wrap items-center justify-between min-[410px]:justify-start gap-1.5 min-[390px]:gap-2.5 sm:gap-3 text-[10.5px] min-[375px]:text-[11.5px] min-[400px]:text-[12px] sm:text-xs font-medium sm:font-semibold pt-0.5 sm:pt-1">
              <button
                type="button"
                onClick={handleGetCurrentLocation}
                className="flex items-center gap-1 min-[390px]:gap-1.5 text-[#1de0ff] md:text-[#00b4d8] hover:text-[#5ae8ff] transition-colors cursor-pointer group drop-shadow-sm bg-[#06121e]/55 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none px-2 min-[390px]:px-2.5 py-1.5 md:p-0 rounded-full whitespace-nowrap"
              >
                <Target className={`w-3.5 h-3.5 min-[390px]:w-4 min-[390px]:h-4 text-[#1de0ff] md:text-[#00b4d8] group-hover:scale-110 transition-transform flex-shrink-0 ${isLocating ? 'animate-spin' : ''}`} />
                <span className="underline underline-offset-[3px]">Use My Current Location</span>
              </button>

              <div className="flex items-center gap-1 min-[390px]:gap-1.5 bg-[#0a1624]/85 md:bg-[#131b2a]/90 backdrop-blur-md border border-white/10 md:border-slate-800/80 text-white md:text-slate-300 px-2.5 min-[390px]:px-3 py-1.5 md:py-1 rounded-full shadow-md whitespace-nowrap">
                <MapPin className="w-3.5 h-3.5 text-[#1de0ff] md:text-[#00b4d8] flex-shrink-0" />
                <span>Near: <strong className="text-white font-semibold">{location}</strong></span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Glassmorphism Feature Bar */}
      <div className="max-w-[1400px] mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10 w-full mt-8 sm:mt-10 md:mt-14">
        <div className="bg-[#0b1824]/80 md:bg-[#09121e]/60 backdrop-blur-md border border-white/15 md:border-white/20 rounded-2xl shadow-2xl px-1 py-3 sm:px-6 sm:py-5">
          <div className="grid grid-cols-5 divide-x divide-white/25 items-start md:items-center">
            {/* Day Pass Access */}
            <div className="flex flex-col items-center justify-center text-center px-0.5 min-[390px]:px-1 sm:px-3 gap-1.5 md:gap-2">
              <CalendarDays className="w-5 h-5 md:w-6 md:h-6 text-[#12dcff] md:text-[#00d2ff]" strokeWidth={2} />
              <span className="text-[9.5px] min-[375px]:text-[10px] min-[400px]:text-[10.5px] sm:text-xs md:text-sm font-medium md:font-semibold text-white leading-[1.2] md:leading-snug">
                Day Pass
                <br />
                Access
              </span>
            </div>

            {/* No Monthly Membership */}
            <div className="flex flex-col items-center justify-center text-center px-0.5 min-[390px]:px-1 sm:px-3 gap-1.5 md:gap-2">
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-[#12dcff] md:text-[#00d2ff]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="10.5" cy="11.5" r="7.5" />
                <circle cx="10.5" cy="9" r="2.5" />
                <path d="M6.3 17a4.6 4.6 0 0 1 6.7-1" />
                <path d="m16.5 14.5 4 4" />
                <path d="m20.5 14.5-4 4" />
              </svg>
              <span className="text-[9.5px] min-[375px]:text-[10px] min-[400px]:text-[10.5px] sm:text-xs md:text-sm font-medium md:font-semibold text-white leading-[1.2] md:leading-snug">
                No Monthly
                <br />
                Membership
              </span>
            </div>

            {/* Pay at the Gym */}
            <div className="flex flex-col items-center justify-center text-center px-0.5 min-[390px]:px-1 sm:px-3 gap-1.5 md:gap-2">
              <Wallet className="w-5 h-5 md:w-6 md:h-6 text-[#12dcff] md:text-[#00d2ff]" strokeWidth={2} />
              <span className="text-[9.5px] min-[375px]:text-[10px] min-[400px]:text-[10.5px] sm:text-xs md:text-sm font-medium md:font-semibold text-white leading-[1.2] md:leading-snug">
                Pay at
                <br />
                the Gym
              </span>
            </div>

            {/* Gyms Near You */}
            <div className="flex flex-col items-center justify-center text-center px-0.5 min-[390px]:px-1 sm:px-3 gap-1.5 md:gap-2">
              <MapPin className="w-5 h-5 md:w-6 md:h-6 text-[#12dcff] md:text-[#00d2ff]" strokeWidth={2} />
              <span className="text-[9.5px] min-[375px]:text-[10px] min-[400px]:text-[10.5px] sm:text-xs md:text-sm font-medium md:font-semibold text-white leading-[1.2] md:leading-snug">
                Gyms
                <br />
                Near You
              </span>
            </div>

            {/* No User Login */}
            <div className="flex flex-col items-center justify-center text-center px-0.5 min-[390px]:px-1 sm:px-3 gap-1.5 md:gap-2">
              <UserX className="w-5 h-5 md:w-6 md:h-6 text-[#12dcff] md:text-[#00d2ff]" strokeWidth={2} />
              <span className="text-[9.5px] min-[375px]:text-[10px] min-[400px]:text-[10.5px] sm:text-xs md:text-sm font-medium md:font-semibold text-white leading-[1.2] md:leading-snug">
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
